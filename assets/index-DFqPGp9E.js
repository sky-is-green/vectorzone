(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const vg="modulepreload",_g=function(n,e){return new URL(n,e).href},Zd={},Gp=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let l=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(t.map(d=>{if(d=_g(d,i),d in Zd)return;Zd[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const v=o[m];if(v.href===d&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":vg,f||(h.as="script"),h.crossOrigin="",h.href=d,c&&h.setAttribute("nonce",c),document.head.appendChild(h),f)return new Promise((m,v)=>{h.addEventListener("load",m),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const id="180",Mg=0,jd=1,Sg=2,Vp=1,yg=2,yi=3,$i=0,dn=1,ln=2,Ri=0,gr=1,yo=2,Jd=3,Qd=4,Eg=5,ls=100,Tg=101,bg=102,Ag=103,Rg=104,Cg=200,wg=201,Pg=202,Lg=203,Nl=204,Fl=205,Dg=206,Ig=207,zg=208,kg=209,Ug=210,Ng=211,Fg=212,Hg=213,Og=214,Hl=0,Ol=1,Bl=2,br=3,Gl=4,Vl=5,Wl=6,Xl=7,Wp=0,Bg=1,Gg=2,Yi=0,Vg=1,Wg=2,Xg=3,qg=4,Yg=5,Kg=6,$g=7,Xp=300,Ar=301,Rr=302,ql=303,Yl=304,bc=306,Kl=1e3,fs=1001,$l=1002,Pn=1003,Zg=1004,qo=1005,di=1006,Hc=1007,hs=1008,ti=1009,qp=1010,Yp=1011,Eo=1012,sd=1013,Rs=1014,Ai=1015,Ci=1016,rd=1017,od=1018,To=1020,Kp=35902,$p=35899,Zp=1021,jp=1022,Zn=1023,bo=1026,Ao=1027,Jp=1028,ad=1029,Qp=1030,cd=1031,ld=1033,Ba=33776,Ga=33777,Va=33778,Wa=33779,Zl=35840,jl=35841,Jl=35842,Ql=35843,eu=36196,tu=37492,nu=37496,iu=37808,su=37809,ru=37810,ou=37811,au=37812,cu=37813,lu=37814,uu=37815,du=37816,fu=37817,hu=37818,pu=37819,mu=37820,gu=37821,xu=36492,vu=36494,_u=36495,Mu=36283,Su=36284,yu=36285,Eu=36286,jg=3200,Jg=3201,Qg=0,ex=1,Wi="",Rn="srgb",Cr="srgb-linear",oc="linear",Mt="srgb",ks=7680,ef=519,tx=512,nx=513,ix=514,em=515,sx=516,rx=517,ox=518,ax=519,Tu=35044,tf=35048,nf="300 es",fi=2e3,ac=2001;class kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sf=1234567;const po=Math.PI/180,Ro=180/Math.PI;function wi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function ud(n,e){return(n%e+e)%e}function cx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function lx(n,e,t){return n!==e?(t-n)/(e-n):0}function mo(n,e,t){return(1-t)*n+t*e}function ux(n,e,t,i){return mo(n,e,1-Math.exp(-t*i))}function dx(n,e=1){return e-Math.abs(ud(n,e*2)-e)}function fx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function hx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function px(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mx(n,e){return n+Math.random()*(e-n)}function gx(n){return n*(.5-Math.random())}function xx(n){n!==void 0&&(sf=n);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vx(n){return n*po}function _x(n){return n*Ro}function Mx(n){return(n&n-1)===0&&n!==0}function Sx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ex(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),h=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*d,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*d,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*d,a*l);break;case"XZX":n.set(a*d,c*m,c*h,a*l);break;case"YXY":n.set(c*h,a*d,c*m,a*l);break;case"ZYZ":n.set(c*m,c*h,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Tx={DEG2RAD:po,RAD2DEG:Ro,generateUUID:wi,clamp:Je,euclideanModulo:ud,mapLinear:cx,inverseLerp:lx,lerp:mo,damp:ux,pingpong:dx,smoothstep:fx,smootherstep:hx,randInt:px,randFloat:mx,randFloatSpread:gx,seededRandom:xx,degToRad:vx,radToDeg:_x,isPowerOfTwo:Mx,ceilPowerOfTwo:Sx,floorPowerOfTwo:yx,setQuaternionFromProperEuler:Ex,normalize:vt,denormalize:$n};class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Is{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],h=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=h,e[t+2]=m,e[t+3]=v;return}if(f!==v||c!==u||l!==h||d!==m){let g=1-a;const p=c*u+l*h+d*m+f*v,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),C=Math.atan2(A,p*y);g=Math.sin(g*C)/A,a=Math.sin(a*C)/A}const M=a*y;if(c=c*g+u*M,l=l*g+h*M,d=d*g+m*M,f=f*g+v*M,g===1-a){const A=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=A,l*=A,d*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],d=i[s+3],f=r[o],u=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+d*f+c*h-l*u,e[t+1]=c*m+d*u+l*f-a*h,e[t+2]=l*m+d*h+a*u-c*f,e[t+3]=d*m-a*f-c*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(s/2),f=a(r/2),u=c(i/2),h=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*d*f+l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f-u*h*m;break;case"YXZ":this._x=u*d*f+l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f+u*h*m;break;case"ZXY":this._x=u*d*f-l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f-u*h*m;break;case"ZYX":this._x=u*d*f-l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f+u*h*m;break;case"YZX":this._x=u*d*f+l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f-u*h*m;break;case"XZY":this._x=u*d*f-l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f+u*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],d=t[6],f=t[10],u=i+a+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(d-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-s*a,this._w=o*d-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),f=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,i=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),d=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*d,this.y=i+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oc=new H,rf=new Is;class tt{constructor(e,t,i,s,r,o,a,c,l){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],f=i[7],u=i[2],h=i[5],m=i[8],v=s[0],g=s[3],p=s[6],y=s[1],S=s[4],M=s[7],A=s[2],C=s[5],D=s[8];return r[0]=o*v+a*y+c*A,r[3]=o*g+a*S+c*C,r[6]=o*p+a*M+c*D,r[1]=l*v+d*y+f*A,r[4]=l*g+d*S+f*C,r[7]=l*p+d*M+f*D,r[2]=u*v+h*y+m*A,r[5]=u*g+h*S+m*C,r[8]=u*p+h*M+m*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-i*r*d+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=d*o-a*l,u=a*c-d*r,h=l*r-o*c,m=t*f+i*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(s*l-d*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bc=new tt;function tm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bx(){const n=cc("canvas");return n.style.display="block",n}const of={};function Co(n){n in of||(of[n]=!0,console.warn(n))}function Ax(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const af=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rx(){const n={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?oc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cr]:{primaries:e,whitePoint:i,transfer:oc,toXYZ:af,fromXYZ:cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:af,fromXYZ:cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const ft=Rx();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Us;class Cx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=cc("canvas")),Us.width=e.width,Us.height=e.height;const s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pi(t[i]/255)*255):t[i]=Pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wx=0;class dd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gc(s[o].image)):r.push(Gc(s[o]))}else r=Gc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Px=0;const Vc=new H;class nn extends kr{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=fs,s=fs,r=di,o=hs,a=Zn,c=ti,l=nn.DEFAULT_ANISOTROPY,d=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=wi(),this.name="",this.source=new dd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kl:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case $l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kl:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case $l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Xp;nn.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,s=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],d=c[4],f=c[8],u=c[1],h=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,M=(h+1)/2,A=(p+1)/2,C=(d+u)/4,D=(f+v)/4,z=(m+g)/4;return S>M&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=C/i,r=D/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=C/s,r=z/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=D/r,s=z/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lx extends kr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new nn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new dd(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Lx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class nm extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dx extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Ko.subVectors(this.max,Gr),Ns.subVectors(e.a,Gr),Fs.subVectors(e.b,Gr),Hs.subVectors(e.c,Gr),Ii.subVectors(Fs,Ns),zi.subVectors(Hs,Fs),ts.subVectors(Ns,Hs);let t=[0,-Ii.z,Ii.y,0,-zi.z,zi.y,0,-ts.z,ts.y,Ii.z,0,-Ii.x,zi.z,0,-zi.x,ts.z,0,-ts.x,-Ii.y,Ii.x,0,-zi.y,zi.x,0,-ts.y,ts.x,0];return!Wc(t,Ns,Fs,Hs,Ko)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,Ns,Fs,Hs,Ko))?!1:($o.crossVectors(Ii,zi),t=[$o.x,$o.y,$o.z],Wc(t,Ns,Fs,Hs,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new H,new H,new H,new H,new H,new H,new H,new H],Wn=new H,Yo=new Ji,Ns=new H,Fs=new H,Hs=new H,Ii=new H,zi=new H,ts=new H,Gr=new H,Ko=new H,$o=new H,ns=new H;function Wc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ns.fromArray(n,r);const a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),d=i.dot(ns);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const Ix=new Ji,Vr=new H,Xc=new H;class Ur{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ix.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const t=Vr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Xc)),this.expandByPoint(Vr.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xi=new H,qc=new H,Zo=new H,ki=new H,Yc=new H,jo=new H,Kc=new H;class fd{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qc.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(qc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Zo),a=ki.dot(this.direction),c=-ki.dot(Zo),l=ki.lengthSq(),d=Math.abs(1-o*o);let f,u,h,m;if(d>0)if(f=o*c-a,u=o*a-c,m=r*d,f>=0)if(u>=-m)if(u<=m){const v=1/d;f*=v,u*=v,h=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),h=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qc).addScaledVector(Zo,u),h}intersectSphere(e,t){xi.subVectors(e.center,this.origin);const i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,s,r){Yc.subVectors(t,e),jo.subVectors(i,e),Kc.crossVectors(Yc,jo);let o=this.direction.dot(Kc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);const c=a*this.direction.dot(jo.crossVectors(ki,jo));if(c<0)return null;const l=a*this.direction.dot(Yc.cross(ki));if(l<0||c+l>o)return null;const d=-a*ki.dot(Kc);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,s,r,o,a,c,l,d,f,u,h,m,v,g){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,d,f,u,h,m,v,g)}set(e,t,i,s,r,o,a,c,l,d,f,u,h,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,h=o*f,m=a*d,v=a*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=h+m*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=m+h*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*d,h=c*f,m=l*d,v=l*f;t[0]=u+v*a,t[4]=m*a-h,t[8]=o*l,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=h*a-m,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*d,h=c*f,m=l*d,v=l*f;t[0]=u-v*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*d,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*d,h=o*f,m=a*d,v=a*f;t[0]=c*d,t[4]=m*l-h,t[8]=u*l+v,t[1]=c*f,t[5]=v*l+u,t[9]=h*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,h=o*l,m=a*c,v=a*l;t[0]=c*d,t[4]=v-u*f,t[8]=m*f+h,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=h*f+m,t[10]=u-v*f}else if(e.order==="XZY"){const u=o*c,h=o*l,m=a*c,v=a*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=u*f+v,t[5]=o*d,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*d,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zx,e,kx)}lookAt(e,t,i){const s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ui.crossVectors(i,_n),Ui.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ui.crossVectors(i,_n)),Ui.normalize(),Jo.crossVectors(_n,Ui),s[0]=Ui.x,s[4]=Jo.x,s[8]=_n.x,s[1]=Ui.y,s[5]=Jo.y,s[9]=_n.y,s[2]=Ui.z,s[6]=Jo.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],f=i[5],u=i[9],h=i[13],m=i[2],v=i[6],g=i[10],p=i[14],y=i[3],S=i[7],M=i[11],A=i[15],C=s[0],D=s[4],z=s[8],T=s[12],E=s[1],k=s[5],F=s[9],w=s[13],I=s[2],G=s[6],W=s[10],te=s[14],X=s[3],K=s[7],j=s[11],ne=s[15];return r[0]=o*C+a*E+c*I+l*X,r[4]=o*D+a*k+c*G+l*K,r[8]=o*z+a*F+c*W+l*j,r[12]=o*T+a*w+c*te+l*ne,r[1]=d*C+f*E+u*I+h*X,r[5]=d*D+f*k+u*G+h*K,r[9]=d*z+f*F+u*W+h*j,r[13]=d*T+f*w+u*te+h*ne,r[2]=m*C+v*E+g*I+p*X,r[6]=m*D+v*k+g*G+p*K,r[10]=m*z+v*F+g*W+p*j,r[14]=m*T+v*w+g*te+p*ne,r[3]=y*C+S*E+M*I+A*X,r[7]=y*D+S*k+M*G+A*K,r[11]=y*z+S*F+M*W+A*j,r[15]=y*T+S*w+M*te+A*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],d=e[2],f=e[6],u=e[10],h=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*h-i*c*h)+v*(+t*c*h-t*l*u+r*o*u-s*o*h+s*l*d-r*c*d)+g*(+t*l*f-t*a*h-r*o*f+i*o*h+r*a*d-i*l*d)+p*(-s*a*d-t*c*f+t*a*u+s*o*f-i*o*u+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=e[9],u=e[10],h=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=f*g*l-v*u*l+v*c*h-a*g*h-f*c*p+a*u*p,S=m*u*l-d*g*l-m*c*h+o*g*h+d*c*p-o*u*p,M=d*v*l-m*f*l+m*a*h-o*v*h-d*a*p+o*f*p,A=m*f*c-d*v*c-m*a*u+o*v*u+d*a*g-o*f*g,C=t*y+i*S+s*M+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/C;return e[0]=y*D,e[1]=(v*u*r-f*g*r-v*s*h+i*g*h+f*s*p-i*u*p)*D,e[2]=(a*g*r-v*c*r+v*s*l-i*g*l-a*s*p+i*c*p)*D,e[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*h-i*c*h)*D,e[4]=S*D,e[5]=(d*g*r-m*u*r+m*s*h-t*g*h-d*s*p+t*u*p)*D,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*D,e[7]=(o*u*r-d*c*r+d*s*l-t*u*l-o*s*h+t*c*h)*D,e[8]=M*D,e[9]=(m*f*r-d*v*r-m*i*h+t*v*h+d*i*p-t*f*p)*D,e[10]=(o*v*r-m*a*r+m*i*l-t*v*l-o*i*p+t*a*p)*D,e[11]=(d*a*r-o*f*r-d*i*l+t*f*l+o*i*h-t*a*h)*D,e[12]=A*D,e[13]=(d*v*s-m*f*s+m*i*u-t*v*u-d*i*g+t*f*g)*D,e[14]=(m*a*s-o*v*s-m*i*c+t*v*c+o*i*g-t*a*g)*D,e[15]=(o*f*s-d*a*s+d*i*c-t*f*c-o*i*u+t*a*u)*D,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+i,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,d=o+o,f=a+a,u=r*l,h=r*d,m=r*f,v=o*d,g=o*f,p=a*f,y=c*l,S=c*d,M=c*f,A=i.x,C=i.y,D=i.z;return s[0]=(1-(v+p))*A,s[1]=(h+M)*A,s[2]=(m-S)*A,s[3]=0,s[4]=(h-M)*C,s[5]=(1-(u+p))*C,s[6]=(g+y)*C,s[7]=0,s[8]=(m+S)*D,s[9]=(g-y)*D,s[10]=(1-(u+v))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Os.set(s[0],s[1],s[2]).length();const o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);const l=1/r,d=1/o,f=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=d,Xn.elements[5]*=d,Xn.elements[6]*=d,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,t.setFromRotationMatrix(Xn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=fi,c=!1){const l=this.elements,d=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),h=(i+s)/(i-s);let m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===fi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ac)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=fi,c=!1){const l=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),h=-(i+s)/(i-s);let m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===fi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ac)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Os=new H,Xn=new It,zx=new H(0,0,0),kx=new H(1,1,1),Ui=new H,Jo=new H,_n=new H,lf=new It,uf=new Is;class ni{constructor(e=0,t=0,i=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class hd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ux=0;const df=new H,Bs=new Is,vi=new It,Qo=new H,Wr=new H,Nx=new H,Fx=new Is,ff=new H(1,0,0),hf=new H(0,1,0),pf=new H(0,0,1),mf={type:"added"},Hx={type:"removed"},Gs={type:"childadded",child:null},$c={type:"childremoved",child:null};class fn extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new H,t=new ni,i=new Is,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new tt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(ff,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(pf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ff,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qo.copy(e):Qo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Wr,Qo,this.up):vi.lookAt(Qo,Wr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(vi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mf),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hx),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mf),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Fx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}fn.DEFAULT_UP=new H(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new H,_i=new H,Zc=new H,Mi=new H,Vs=new H,Ws=new H,gf=new H,jc=new H,Jc=new H,Qc=new H,el=new At,tl=new At,nl=new At;class Gn{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),_i.subVectors(i,t),Zc.subVectors(e,t);const o=qn.dot(qn),a=qn.dot(_i),c=qn.dot(Zc),l=_i.dot(_i),d=_i.dot(Zc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,h=(l*c-a*d)*u,m=(o*d-a*c)*u;return r.set(1-h-m,m,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,i),nl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(el,r.x),o.addScaledVector(tl,r.y),o.addScaledVector(nl,r.z),o}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),_i.subVectors(e,t),qn.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),qn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Vs.subVectors(s,i),Ws.subVectors(r,i),jc.subVectors(e,i);const c=Vs.dot(jc),l=Ws.dot(jc);if(c<=0&&l<=0)return t.copy(i);Jc.subVectors(e,s);const d=Vs.dot(Jc),f=Ws.dot(Jc);if(d>=0&&f<=d)return t.copy(s);const u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(Vs,o);Qc.subVectors(e,r);const h=Vs.dot(Qc),m=Ws.dot(Qc);if(m>=0&&h<=m)return t.copy(r);const v=h*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Ws,a);const g=d*m-h*f;if(g<=0&&f-d>=0&&h-m>=0)return gf.subVectors(r,s),a=(f-d)/(f-d+(h-m)),t.copy(s).addScaledVector(gf,a);const p=1/(g+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(Vs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ea={h:0,s:0,l:0};function il(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=ud(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=il(o,r,e+1/3),this.g=il(o,r,e),this.b=il(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=im[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return ft.workingToColorSpace(en.copy(this),e),Math.round(Je(en.r*255,0,255))*65536+Math.round(Je(en.g*255,0,255))*256+Math.round(Je(en.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(en.copy(this),t);const i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const d=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Rn){ft.workingToColorSpace(en.copy(this),e);const t=en.r,i=en.g,s=en.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ea);const i=mo(Ni.h,ea.h,t),s=mo(Ni.s,ea.s,t),r=mo(Ni.l,ea.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new je;je.NAMES=im;let Ox=0;class Nr extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=gr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nl&&(i.blendSrc=this.blendSrc),this.blendDst!==Fl&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ef&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vn extends Nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new H,ta=new Ie;let Bx=0;class Dn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}}class sm extends Dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class rm extends Dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Dn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Gx=0;const kn=new It,sl=new fn,Xs=new H,Mn=new Ji,Xr=new Ji,qt=new H;class pt extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?rm:sm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Mn.min,Xr.min),Mn.expandByPoint(qt),qt.addVectors(Mn.max,Xr.max),Mn.expandByPoint(qt)):(Mn.expandByPoint(Xr.min),Mn.expandByPoint(Xr.max))}Mn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)qt.fromBufferAttribute(a,l),c&&(Xs.fromBufferAttribute(e,l),qt.add(Xs)),s=Math.max(s,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<i.count;z++)a[z]=new H,c[z]=new H;const l=new H,d=new H,f=new H,u=new Ie,h=new Ie,m=new Ie,v=new H,g=new H;function p(z,T,E){l.fromBufferAttribute(i,z),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(r,z),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),d.sub(l),f.sub(l),h.sub(u),m.sub(u);const k=1/(h.x*m.y-m.x*h.y);isFinite(k)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(k),g.copy(f).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(k),a[z].add(v),a[T].add(v),a[E].add(v),c[z].add(g),c[T].add(g),c[E].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let z=0,T=y.length;z<T;++z){const E=y[z],k=E.start,F=E.count;for(let w=k,I=k+F;w<I;w+=3)p(e.getX(w+0),e.getX(w+1),e.getX(w+2))}const S=new H,M=new H,A=new H,C=new H;function D(z){A.fromBufferAttribute(s,z),C.copy(A);const T=a[z];S.copy(T),S.sub(A.multiplyScalar(A.dot(T))).normalize(),M.crossVectors(C,T);const k=M.dot(c[z])<0?-1:1;o.setXYZW(z,S.x,S.y,S.z,k)}for(let z=0,T=y.length;z<T;++z){const E=y[z],k=E.start,F=E.count;for(let w=k,I=k+F;w<I;w+=3)D(e.getX(w+0)),D(e.getX(w+1)),D(e.getX(w+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,d=new H,f=new H;if(e)for(let u=0,h=e.count;u<h;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(d),c.add(d),l.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){const l=a.array,d=a.itemSize,f=a.normalized,u=new l.constructor(c.length*d);let h=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[h++]}return new Dn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let d=0,f=l.length;d<f;d++){const u=l[d],h=e(u,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){const h=l[f];d.push(h.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],f=r[l];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,d=o.length;l<d;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xf=new It,is=new fd,na=new Ur,vf=new H,ia=new H,sa=new H,ra=new H,rl=new H,oa=new H,_f=new H,aa=new H;class Nt extends fn{constructor(e=new pt,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=a[c],f=r[c];d!==0&&(rl.fromBufferAttribute(f,e),o?oa.addScaledVector(rl,d):oa.addScaledVector(rl.sub(t),d))}t.add(oa)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(na.containsPoint(is.origin)===!1&&(is.intersectSphere(na,vf)===null||is.origin.distanceToSquared(vf)>(e.far-e.near)**2))&&(xf.copy(r).invert(),is.copy(e.ray).applyMatrix4(xf),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],y=Math.max(g.start,h.start),S=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let M=y,A=S;M<A;M+=3){const C=a.getX(M),D=a.getX(M+1),z=a.getX(M+2);s=ca(this,p,e,i,l,d,f,C,D,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const y=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=ca(this,o,e,i,l,d,f,y,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],y=Math.max(g.start,h.start),S=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let M=y,A=S;M<A;M+=3){const C=M,D=M+1,z=M+2;s=ca(this,p,e,i,l,d,f,C,D,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const y=g,S=g+1,M=g+2;s=ca(this,o,e,i,l,d,f,y,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Vx(n,e,t,i,s,r,o,a){let c;if(e.side===dn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===$i,a),c===null)return null;aa.copy(a),aa.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(aa);return l<t.near||l>t.far?null:{distance:l,point:aa.clone(),object:n}}function ca(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,ia),n.getVertexPosition(c,sa),n.getVertexPosition(l,ra);const d=Vx(n,e,t,i,ia,sa,ra,_f);if(d){const f=new H;Gn.getBarycoord(_f,ia,sa,ra,f),s&&(d.uv=Gn.getInterpolatedAttribute(s,a,c,l,f,new Ie)),r&&(d.uv1=Gn.getInterpolatedAttribute(r,a,c,l,f,new Ie)),o&&(d.normal=Gn.getInterpolatedAttribute(o,a,c,l,f,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new H,materialIndex:0};Gn.getNormal(ia,sa,ra,u.normal),d.face=u,d.barycoord=f}return d}class ko extends pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],d=[],f=[];let u=0,h=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function m(v,g,p,y,S,M,A,C,D,z,T){const E=M/D,k=A/z,F=M/2,w=A/2,I=C/2,G=D+1,W=z+1;let te=0,X=0;const K=new H;for(let j=0;j<W;j++){const ne=j*k-w;for(let ye=0;ye<G;ye++){const ze=ye*E-F;K[v]=ze*y,K[g]=ne*S,K[p]=I,l.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[p]=C>0?1:-1,d.push(K.x,K.y,K.z),f.push(ye/D),f.push(1-j/z),te+=1}}for(let j=0;j<z;j++)for(let ne=0;ne<D;ne++){const ye=u+ne+G*j,ze=u+ne+G*(j+1),qe=u+(ne+1)+G*(j+1),ke=u+(ne+1)+G*j;c.push(ye,ze,ke),c.push(ze,qe,ke),X+=6}a.addGroup(h,X,T),h+=X,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function wr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){const e={};for(let t=0;t<n.length;t++){const i=wr(n[t]);for(const s in i)e[s]=i[s]}return e}function Wx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function om(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Pr={clone:wr,merge:on};var Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends Nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=Wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class am extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new H,Mf=new Ie,Sf=new Ie;class On extends am{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(po*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qs=-90,Ys=1;class Yx extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(qs,Ys,e,t);s.layers=this.layers,this.add(s);const r=new On(qs,Ys,e,t);r.layers=this.layers,this.add(r);const o=new On(qs,Ys,e,t);o.layers=this.layers,this.add(o);const a=new On(qs,Ys,e,t);a.layers=this.layers,this.add(a);const c=new On(qs,Ys,e,t);c.layers=this.layers,this.add(c);const l=new On(qs,Ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ac)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(f,u,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class cm extends nn{constructor(e=[],t=Ar,i,s,r,o,a,c,l,d){super(e,t,i,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kx extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new cm(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ko(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Ri});r.uniforms.tEquirect.value=t;const o=new Nt(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=di),new Yx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class ps extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $x={type:"move"};class ol{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,m=.005;l.inputState.pinching&&u>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($x)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ps;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class pd{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=i}clone(){return new pd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Zx extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class lm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new H;class hi{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class um extends Nr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ks;const qr=new H,$s=new H,Zs=new H,js=new Ie,Yr=new Ie,dm=new It,la=new H,Kr=new H,ua=new H,yf=new Ie,al=new Ie,Ef=new Ie;class jx extends fn{constructor(e=new um){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lm(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new hi(i,3,0,!1)),Ks.setAttribute("uv",new hi(i,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new Ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Zs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;da(la.set(-.5,-.5,0),Zs,o,$s,s,r),da(Kr.set(.5,-.5,0),Zs,o,$s,s,r),da(ua.set(.5,.5,0),Zs,o,$s,s,r),yf.set(0,0),al.set(1,0),Ef.set(1,1);let a=e.ray.intersectTriangle(la,Kr,ua,!1,qr);if(a===null&&(da(Kr.set(-.5,.5,0),Zs,o,$s,s,r),al.set(0,1),a=e.ray.intersectTriangle(la,ua,Kr,!1,qr),a===null))return;const c=e.ray.origin.distanceTo(qr);c<e.near||c>e.far||t.push({distance:c,point:qr.clone(),uv:Gn.getInterpolation(qr,la,Kr,ua,yf,al,Ef,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function da(n,e,t,i,s,r){js.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Yr.x=r*js.x-s*js.y,Yr.y=s*js.x+r*js.y):Yr.copy(js),n.copy(e),n.x+=Yr.x,n.y+=Yr.y,n.applyMatrix4(dm)}const cl=new H,Jx=new H,Qx=new tt;class Gi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=cl.subVectors(i,t).cross(Jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Qx.getNormalMatrix(e),s=this.coplanarPoint(cl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new Ur,ev=new Ie(.5,.5),fa=new H;class fm{constructor(e=new Gi,t=new Gi,i=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],f=r[5],u=r[6],h=r[7],m=r[8],v=r[9],g=r[10],p=r[11],y=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-o,h-d,p-m,A-y).normalize(),s[1].setComponents(l+o,h+d,p+m,A+y).normalize(),s[2].setComponents(l+a,h+f,p+v,A+S).normalize(),s[3].setComponents(l-a,h-f,p-v,A-S).normalize(),i)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,h-u,p-g,A-M).normalize();else if(s[4].setComponents(l-c,h-u,p-g,A-M).normalize(),t===fi)s[5].setComponents(l+c,h+u,p+g,A+M).normalize();else if(t===ac)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);const t=ev.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class md extends Nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const lc=new H,uc=new H,Tf=new It,$r=new fd,ha=new Ur,ll=new H,bf=new H;class tv extends fn{constructor(e=new pt,t=new md){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),uc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=lc.distanceTo(uc);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;Tf.copy(s).invert(),$r.copy(e.ray).applyMatrix4(Tf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=h,g=m-1;v<g;v+=l){const p=d.getX(v),y=d.getX(v+1),S=pa(this,e,$r,c,p,y,v);S&&t.push(S)}if(this.isLineLoop){const v=d.getX(m-1),g=d.getX(h),p=pa(this,e,$r,c,v,g,m-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=h,g=m-1;v<g;v+=l){const p=pa(this,e,$r,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=pa(this,e,$r,c,m-1,h,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pa(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(lc.fromBufferAttribute(a,s),uc.fromBufferAttribute(a,r),t.distanceSqToSegment(lc,uc,ll,bf)>i)return;ll.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ll);if(!(l<e.near||l>e.far))return{distance:l,point:bf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Af=new H,Rf=new H;class hm extends tv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Af.fromBufferAttribute(t,s),Rf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Af.distanceTo(Rf);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cf extends nn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Pn,this.minFilter=Pn,this.generateMipmaps=!1,this.needsUpdate=!0}}class nv extends nn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pm extends nn{constructor(e,t,i=Rs,s,r,o,a=Pn,c=Pn,l,d=bo,f=1){if(d!==bo&&d!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class mm extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gd extends pt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],h=[];let m=0;const v=[],g=i/2;let p=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function y(){const M=new H,A=new H;let C=0;const D=(t-e)/i;for(let z=0;z<=r;z++){const T=[],E=z/r,k=E*(t-e)+e;for(let F=0;F<=s;F++){const w=F/s,I=w*c+a,G=Math.sin(I),W=Math.cos(I);A.x=k*G,A.y=-E*i+g,A.z=k*W,f.push(A.x,A.y,A.z),M.set(G,D,W).normalize(),u.push(M.x,M.y,M.z),h.push(w,1-E),T.push(m++)}v.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){const E=v[T][z],k=v[T+1][z],F=v[T+1][z+1],w=v[T][z+1];(e>0||T!==0)&&(d.push(E,k,w),C+=3),(t>0||T!==r-1)&&(d.push(k,F,w),C+=3)}l.addGroup(p,C,0),p+=C}function S(M){const A=m,C=new Ie,D=new H;let z=0;const T=M===!0?e:t,E=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*E,0),u.push(0,E,0),h.push(.5,.5),m++;const k=m;for(let F=0;F<=s;F++){const I=F/s*c+a,G=Math.cos(I),W=Math.sin(I);D.x=T*W,D.y=g*E,D.z=T*G,f.push(D.x,D.y,D.z),u.push(0,E,0),C.x=G*.5+.5,C.y=W*.5*E+.5,h.push(C.x,C.y),m++}for(let F=0;F<s;F++){const w=A+F,I=k+F;M===!0?d.push(I,I+1,w):d.push(I+1,I,w),z+=3}l.addGroup(p,z,M===!0?1:2),p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xd extends gd{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new xd(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uo extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,d=c+1,f=e/a,u=t/c,h=[],m=[],v=[],g=[];for(let p=0;p<d;p++){const y=p*u-o;for(let S=0;S<l;S++){const M=S*f-r;m.push(M,-y,0),v.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const S=y+l*p,M=y+l*(p+1),A=y+1+l*(p+1),C=y+1+l*p;h.push(S,M,C),h.push(M,A,C)}this.setIndex(h),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uo(e.width,e.height,e.widthSegments,e.heightSegments)}}class vd extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const d=[],f=new H,u=new H,h=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const y=[],S=p/i;let M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const C=A/t;f.x=-e*Math.cos(s+C*r)*Math.sin(o+S*a),f.y=e*Math.cos(o+S*a),f.z=e*Math.sin(s+C*r)*Math.sin(o+S*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(C+M,1-S),y.push(l++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const S=d[p][y+1],M=d[p][y],A=d[p+1][y],C=d[p+1][y+1];(p!==0||o>0)&&h.push(S,M,C),(p!==i-1||c<Math.PI)&&h.push(M,A,C)}this.setIndex(h),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class iv extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new H,r=new H;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){const f=c[l],u=f.start,h=f.count;for(let m=u,v=u+h;m<v;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),y=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,y),wf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const d=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),wf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ct(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function wf(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class sv extends Nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rv extends Nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gm extends am{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ov extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class av extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class cv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class bu extends lm{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Pf=new It;class lv{constructor(e,t,i=0,s=1/0){this.ray=new fd(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new hd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(e,t=!0,i=[]){return Au(e,this,i,t),i.sort(Lf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Au(e[s],this,i,t);return i.sort(Lf),i}}function Lf(n,e){return n.distance-e.distance}function Au(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Au(r[o],e,t,!0)}}const Df=new H,ma=new H,Js=new H,Qs=new H,ul=new H,uv=new H,dv=new H;class fv{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Df.subVectors(e,this.start),ma.subVectors(this.end,this.start);const i=ma.dot(ma);let r=ma.dot(Df)/i;return t&&(r=Je(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=uv,i=dv){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,l=this.end,d=e.end;Js.subVectors(l,a),Qs.subVectors(d,c),ul.subVectors(a,c);const f=Js.dot(Js),u=Qs.dot(Qs),h=Qs.dot(ul);if(f<=s&&u<=s)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(f<=s)r=0,o=h/u,o=Je(o,0,1);else{const m=Js.dot(ul);if(u<=s)o=0,r=Je(-m/f,0,1);else{const v=Js.dot(Qs),g=f*u-v*v;g!==0?r=Je((v*h-m*u)/g,0,1):r=0,o=(v*r+h)/u,o<0?(o=0,r=Je(-m/f,0,1)):o>1&&(o=1,r=Je((v-m)/f,0,1))}}return t.copy(a).add(Js.multiplyScalar(r)),i.copy(c).add(Qs.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class hv extends hm{constructor(e=10,t=10,i=4473924,s=8947848){i=new je(i),s=new je(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,h=0,m=-a;u<=t;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);const v=u===r?i:s;v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3}const d=new pt;d.setAttribute("position",new ct(c,3)),d.setAttribute("color",new ct(l,3));const f=new md({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function If(n,e,t,i){const s=pv(i);switch(t){case Zp:return n*e;case Jp:return n*e/s.components*s.byteLength;case ad:return n*e/s.components*s.byteLength;case Qp:return n*e*2/s.components*s.byteLength;case cd:return n*e*2/s.components*s.byteLength;case jp:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case ld:return n*e*4/s.components*s.byteLength;case Ba:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:case Ql:return Math.max(n,16)*Math.max(e,8)/4;case Zl:case Jl:return Math.max(n,8)*Math.max(e,8)/2;case eu:case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xu:case vu:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mu:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yu:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pv(n){switch(n){case ti:case qp:return{byteLength:1,components:1};case Eo:case Yp:case Ci:return{byteLength:2,components:1};case rd:case od:return{byteLength:2,components:4};case Rs:case sd:case Ai:return{byteLength:4,components:1};case Kp:case $p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:id}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=id);function xm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function mv(n){const e=new WeakMap;function t(a,c){const l=a.array,d=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,d),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const d=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,d);else{f.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<f.length;h++){const m=f[u],v=f[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let h=0,m=f.length;h<m;h++){const v=f[h];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xv=`#ifdef USE_ALPHAHASH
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
#endif`,vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_v=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yv=`#ifdef USE_AOMAP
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
#endif`,Ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tv=`#ifdef USE_BATCHING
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
#endif`,bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Pv=`#ifdef USE_BUMPMAP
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
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hv=`#define PI 3.141592653589793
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
} // validated`,Ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bv=`vec3 transformedNormal = objectNormal;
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
#endif`,Gv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,jv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i_=`#ifdef USE_GRADIENTMAP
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
}`,s_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a_=`uniform bool receiveShadow;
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
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,l_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,p_=`struct PhysicalMaterial {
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
}`,m_=`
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,A_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`#ifdef USE_MORPHTARGETS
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
#endif`,D_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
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
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eM=`float getShadowMask() {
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
}`,tM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nM=`#ifdef USE_SKINNING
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
#endif`,iM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,rM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,uM=`#ifdef USE_TRANSMISSION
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gM=`uniform sampler2D t2D;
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SM=`#include <common>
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
}`,yM=`#if DEPTH_PACKING == 3200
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
}`,EM=`#define DISTANCE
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
}`,TM=`#define DISTANCE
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`uniform float scale;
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
}`,CM=`uniform vec3 diffuse;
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
}`,wM=`#include <common>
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
}`,PM=`uniform vec3 diffuse;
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
}`,LM=`#define LAMBERT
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
}`,DM=`#define LAMBERT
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
}`,IM=`#define MATCAP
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
}`,zM=`#define MATCAP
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
}`,kM=`#define NORMAL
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
}`,UM=`#define NORMAL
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
}`,NM=`#define PHONG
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
}`,FM=`#define PHONG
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
}`,HM=`#define STANDARD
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
}`,OM=`#define STANDARD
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
}`,BM=`#define TOON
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
}`,GM=`#define TOON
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
}`,VM=`uniform float size;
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,qM=`uniform vec3 color;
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
}`,YM=`uniform float rotation;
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
}`,KM=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:gv,alphahash_pars_fragment:xv,alphamap_fragment:vv,alphamap_pars_fragment:_v,alphatest_fragment:Mv,alphatest_pars_fragment:Sv,aomap_fragment:yv,aomap_pars_fragment:Ev,batching_pars_vertex:Tv,batching_vertex:bv,begin_vertex:Av,beginnormal_vertex:Rv,bsdfs:Cv,iridescence_fragment:wv,bumpmap_pars_fragment:Pv,clipping_planes_fragment:Lv,clipping_planes_pars_fragment:Dv,clipping_planes_pars_vertex:Iv,clipping_planes_vertex:zv,color_fragment:kv,color_pars_fragment:Uv,color_pars_vertex:Nv,color_vertex:Fv,common:Hv,cube_uv_reflection_fragment:Ov,defaultnormal_vertex:Bv,displacementmap_pars_vertex:Gv,displacementmap_vertex:Vv,emissivemap_fragment:Wv,emissivemap_pars_fragment:Xv,colorspace_fragment:qv,colorspace_pars_fragment:Yv,envmap_fragment:Kv,envmap_common_pars_fragment:$v,envmap_pars_fragment:Zv,envmap_pars_vertex:jv,envmap_physical_pars_fragment:c_,envmap_vertex:Jv,fog_vertex:Qv,fog_pars_vertex:e_,fog_fragment:t_,fog_pars_fragment:n_,gradientmap_pars_fragment:i_,lightmap_pars_fragment:s_,lights_lambert_fragment:r_,lights_lambert_pars_fragment:o_,lights_pars_begin:a_,lights_toon_fragment:l_,lights_toon_pars_fragment:u_,lights_phong_fragment:d_,lights_phong_pars_fragment:f_,lights_physical_fragment:h_,lights_physical_pars_fragment:p_,lights_fragment_begin:m_,lights_fragment_maps:g_,lights_fragment_end:x_,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:__,logdepthbuf_pars_vertex:M_,logdepthbuf_vertex:S_,map_fragment:y_,map_pars_fragment:E_,map_particle_fragment:T_,map_particle_pars_fragment:b_,metalnessmap_fragment:A_,metalnessmap_pars_fragment:R_,morphinstance_vertex:C_,morphcolor_vertex:w_,morphnormal_vertex:P_,morphtarget_pars_vertex:L_,morphtarget_vertex:D_,normal_fragment_begin:I_,normal_fragment_maps:z_,normal_pars_fragment:k_,normal_pars_vertex:U_,normal_vertex:N_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:G_,opaque_fragment:V_,packing:W_,premultiplied_alpha_fragment:X_,project_vertex:q_,dithering_fragment:Y_,dithering_pars_fragment:K_,roughnessmap_fragment:$_,roughnessmap_pars_fragment:Z_,shadowmap_pars_fragment:j_,shadowmap_pars_vertex:J_,shadowmap_vertex:Q_,shadowmask_pars_fragment:eM,skinbase_vertex:tM,skinning_pars_vertex:nM,skinning_vertex:iM,skinnormal_vertex:sM,specularmap_fragment:rM,specularmap_pars_fragment:oM,tonemapping_fragment:aM,tonemapping_pars_fragment:cM,transmission_fragment:lM,transmission_pars_fragment:uM,uv_pars_fragment:dM,uv_pars_vertex:fM,uv_vertex:hM,worldpos_vertex:pM,background_vert:mM,background_frag:gM,backgroundCube_vert:xM,backgroundCube_frag:vM,cube_vert:_M,cube_frag:MM,depth_vert:SM,depth_frag:yM,distanceRGBA_vert:EM,distanceRGBA_frag:TM,equirect_vert:bM,equirect_frag:AM,linedashed_vert:RM,linedashed_frag:CM,meshbasic_vert:wM,meshbasic_frag:PM,meshlambert_vert:LM,meshlambert_frag:DM,meshmatcap_vert:IM,meshmatcap_frag:zM,meshnormal_vert:kM,meshnormal_frag:UM,meshphong_vert:NM,meshphong_frag:FM,meshphysical_vert:HM,meshphysical_frag:OM,meshtoon_vert:BM,meshtoon_frag:GM,points_vert:VM,points_frag:WM,shadow_vert:XM,shadow_frag:qM,sprite_vert:YM,sprite_frag:KM},ge={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},gn={basic:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new je(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:on([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:on([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new je(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:on([ge.points,ge.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:on([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:on([ge.common,ge.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:on([ge.sprite,ge.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:on([ge.common,ge.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:on([ge.lights,ge.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};gn.physical={uniforms:on([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const ga={r:0,b:0,g:0},rs=new ni,$M=new It;function ZM(n,e,t,i,s,r,o){const a=new je(0);let c=r===!0?0:1,l,d,f=null,u=0,h=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function v(S){let M=!1;const A=m(S);A===null?p(a,c):A&&A.isColor&&(p(A,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,M){const A=m(M);A&&(A.isCubeTexture||A.mapping===bc)?(d===void 0&&(d=new Nt(new ko(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:wr(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,D,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),rs.copy(M.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4($M.makeRotationFromEuler(rs)),d.material.toneMapped=ft.getTransfer(A.colorSpace)!==Mt,(f!==A||u!==A.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,f=A,u=A.version,h=n.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Nt(new Uo(2,2),new un({name:"BackgroundMaterial",uniforms:wr(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||u!==A.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=A,u=A.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(ga,om(n)),i.buffers.color.setClear(ga.r,ga.g,ga.b,M,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:g,dispose:y}}function jM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(E,k,F,w,I){let G=!1;const W=f(w,F,k);r!==W&&(r=W,l(r.object)),G=h(E,w,F,I),G&&m(E,w,F,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(E,k,F,w),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function d(E){return n.deleteVertexArray(E)}function f(E,k,F){const w=F.wireframe===!0;let I=i[E.id];I===void 0&&(I={},i[E.id]=I);let G=I[k.id];G===void 0&&(G={},I[k.id]=G);let W=G[w];return W===void 0&&(W=u(c()),G[w]=W),W}function u(E){const k=[],F=[],w=[];for(let I=0;I<t;I++)k[I]=0,F[I]=0,w[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:w,object:E,attributes:{},index:null}}function h(E,k,F,w){const I=r.attributes,G=k.attributes;let W=0;const te=F.getAttributes();for(const X in te)if(te[X].location>=0){const j=I[X];let ne=G[X];if(ne===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(ne=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(ne=E.instanceColor)),j===void 0||j.attribute!==ne||ne&&j.data!==ne.data)return!0;W++}return r.attributesNum!==W||r.index!==w}function m(E,k,F,w){const I={},G=k.attributes;let W=0;const te=F.getAttributes();for(const X in te)if(te[X].location>=0){let j=G[X];j===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));const ne={};ne.attribute=j,j&&j.data&&(ne.data=j.data),I[X]=ne,W++}r.attributes=I,r.attributesNum=W,r.index=w}function v(){const E=r.newAttributes;for(let k=0,F=E.length;k<F;k++)E[k]=0}function g(E){p(E,0)}function p(E,k){const F=r.newAttributes,w=r.enabledAttributes,I=r.attributeDivisors;F[E]=1,w[E]===0&&(n.enableVertexAttribArray(E),w[E]=1),I[E]!==k&&(n.vertexAttribDivisor(E,k),I[E]=k)}function y(){const E=r.newAttributes,k=r.enabledAttributes;for(let F=0,w=k.length;F<w;F++)k[F]!==E[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function S(E,k,F,w,I,G,W){W===!0?n.vertexAttribIPointer(E,k,F,I,G):n.vertexAttribPointer(E,k,F,w,I,G)}function M(E,k,F,w){v();const I=w.attributes,G=F.getAttributes(),W=k.defaultAttributeValues;for(const te in G){const X=G[te];if(X.location>=0){let K=I[te];if(K===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),K!==void 0){const j=K.normalized,ne=K.itemSize,ye=e.get(K);if(ye===void 0)continue;const ze=ye.buffer,qe=ye.type,ke=ye.bytesPerElement,J=qe===n.INT||qe===n.UNSIGNED_INT||K.gpuType===sd;if(K.isInterleavedBufferAttribute){const se=K.data,_e=se.stride,Fe=K.offset;if(se.isInstancedInterleavedBuffer){for(let Ee=0;Ee<X.locationSize;Ee++)p(X.location+Ee,se.meshPerAttribute);E.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ee=0;Ee<X.locationSize;Ee++)g(X.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let Ee=0;Ee<X.locationSize;Ee++)S(X.location+Ee,ne/X.locationSize,qe,j,_e*ke,(Fe+ne/X.locationSize*Ee)*ke,J)}else{if(K.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)p(X.location+se,K.meshPerAttribute);E.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let se=0;se<X.locationSize;se++)g(X.location+se);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let se=0;se<X.locationSize;se++)S(X.location+se,ne/X.locationSize,qe,j,ne*ke,ne/X.locationSize*se*ke,J)}}else if(W!==void 0){const j=W[te];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(X.location,j);break;case 3:n.vertexAttrib3fv(X.location,j);break;case 4:n.vertexAttrib4fv(X.location,j);break;default:n.vertexAttrib1fv(X.location,j)}}}}y()}function A(){z();for(const E in i){const k=i[E];for(const F in k){const w=k[F];for(const I in w)d(w[I].object),delete w[I];delete k[F]}delete i[E]}}function C(E){if(i[E.id]===void 0)return;const k=i[E.id];for(const F in k){const w=k[F];for(const I in w)d(w[I].object),delete w[I];delete k[F]}delete i[E.id]}function D(E){for(const k in i){const F=i[k];if(F[E.id]===void 0)continue;const w=F[E.id];for(const I in w)d(w[I].object),delete w[I];delete F[E.id]}}function z(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function JM(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function o(l,d,f){f!==0&&(n.drawArraysInstanced(i,l,d,f),t.update(d,i,f))}function a(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,f);let h=0;for(let m=0;m<f;m++)h+=d[m];t.update(h,i,1)}function c(l,d,f,u){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],d[m],u[m]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,d,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=d[v]*u[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function QM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Zn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const z=D===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==ti&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ai&&!z)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:A,maxSamples:C}}function eS(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Gi,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||i!==0||s;return s=u,i=f.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,h){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?d(null):l();else{const y=r?0:i,S=y*4;let M=p.clippingState||null;c.value=M,M=d(m,u,S,h);for(let A=0;A!==S;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,h,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=h+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=h;S!==v;++S,M+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function tS(n){let e=new WeakMap;function t(o,a){return a===ql?o.mapping=Ar:a===Yl&&(o.mapping=Rr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ql||a===Yl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Kx(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const ar=4,zf=[.125,.215,.35,.446,.526,.582],us=20,dl=new gm,kf=new je;let fl=null,hl=0,pl=0,ml=!1;const cs=(1+Math.sqrt(5))/2,er=1/cs,Uf=[new H(-cs,er,0),new H(cs,er,0),new H(-er,0,cs),new H(er,0,cs),new H(0,cs,-er),new H(0,cs,er),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],nS=new H;class Nf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=nS}=r;fl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fl,hl,pl),this._renderer.xr.enabled=ml,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Ci,format:Zn,colorSpace:Cr,depthBuffer:!1},s=Ff(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iS(r)),this._blurMaterial=sS(r,e,t)}return s}_compileMaterial(e){const t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,i,s,r){const c=new On(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(kf),f.toneMapping=Yi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new Vn({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Nt(new ko,v);let p=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(kf),p=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[S],r.y,r.z)):M===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[S]));const A=this._cubeSize;xa(s,M*A,S>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ar||e.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;xa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,dl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uf[(s-r-1)%Uf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Nt(this._lodPlanes[s],l),u=l.uniforms,h=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*us-1),v=r/m,g=isFinite(r)?1+Math.floor(d*v):us;g>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${us}`);const p=[];let y=0;for(let D=0;D<us;++D){const z=D/v,T=Math.exp(-z*z/2);p.push(T),D===0?y+=T:D<g&&(y+=2*T)}for(let D=0;D<p.length;D++)p[D]=p[D]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-i;const M=this._sizeLods[s],A=3*M*(s>S-ar?s-S+ar:0),C=4*(this._cubeSize-M);xa(t,A,C,3*M,2*M),c.setRenderTarget(t),c.render(f,dl)}}function iS(n){const e=[],t=[],i=[];let s=n;const r=n-ar+1+zf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ar?c=zf[o-n+ar-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],h=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*h),S=new Float32Array(g*m*h),M=new Float32Array(p*m*h);for(let C=0;C<h;C++){const D=C%3*2/3-1,z=C>2?0:-1,T=[D,z,0,D+2/3,z,0,D+2/3,z+1,0,D,z,0,D+2/3,z+1,0,D,z+1,0];y.set(T,v*m*C),S.set(u,g*m*C);const E=[C,C,C,C,C,C];M.set(E,p*m*C)}const A=new pt;A.setAttribute("position",new Dn(y,v)),A.setAttribute("uv",new Dn(S,g)),A.setAttribute("faceIndex",new Dn(M,p)),e.push(A),s>ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ff(n,e,t){const i=new Ln(n,e,t);return i.texture.mapping=bc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function sS(n,e,t){const i=new Float32Array(us),s=new H(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_d(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Hf(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_d(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Of(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function _d(){return`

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
	`}function rS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ql||c===Yl,d=c===Ar||c===Rr;if(l||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Nf(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return l&&h&&h.height>0||d&&h&&s(h)?(t===null&&(t=new Nf(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function oS(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function aS(n,e,t,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const h=r.get(u);h&&(e.remove(h),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){const u=f.attributes;for(const h in u)e.update(u[h],n.ARRAY_BUFFER)}function l(f){const u=[],h=f.index,m=f.attributes.position;let v=0;if(h!==null){const y=h.array;v=h.version;for(let S=0,M=y.length;S<M;S+=3){const A=y[S+0],C=y[S+1],D=y[S+2];u.push(A,C,C,D,D,A)}}else if(m!==void 0){const y=m.array;v=m.version;for(let S=0,M=y.length/3-1;S<M;S+=3){const A=S+0,C=S+1,D=S+2;u.push(A,C,C,D,D,A)}}else return;const g=new(tm(u)?rm:sm)(u,1);g.version=v;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function d(f){const u=r.get(f);if(u){const h=f.index;h!==null&&u.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function cS(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,h){n.drawElements(i,h,r,u*o),t.update(h,i,1)}function l(u,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,u*o,m),t.update(h,i,m))}function d(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,i,1)}function f(u,h,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,h[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,u,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=h[y]*v[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function lS(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function uS(n,e,t){const i=new WeakMap,s=new At;function r(o,a,c){const l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let T=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;h===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let M=a.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const C=new Float32Array(M*A*4*f),D=new nm(C,M,A,f);D.type=Ai,D.needsUpdate=!0;const z=S*4;for(let E=0;E<f;E++){const k=g[E],F=p[E],w=y[E],I=M*A*4*E;for(let G=0;G<k.count;G++){const W=G*z;h===!0&&(s.fromBufferAttribute(k,G),C[I+W+0]=s.x,C[I+W+1]=s.y,C[I+W+2]=s.z,C[I+W+3]=0),m===!0&&(s.fromBufferAttribute(F,G),C[I+W+4]=s.x,C[I+W+5]=s.y,C[I+W+6]=s.z,C[I+W+7]=0),v===!0&&(s.fromBufferAttribute(w,G),C[I+W+8]=s.x,C[I+W+9]=s.y,C[I+W+10]=s.z,C[I+W+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:D,size:new Ie(M,A)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const m=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function dS(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const vm=new nn,Bf=new pm(1,1),_m=new nm,Mm=new Dx,Sm=new cm,Gf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function Fr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function pS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function mS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function gS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),Xt(t,i)}}function xS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Xf.set(i),n.uniformMatrix3fv(this.addr,!1,Xf),Xt(t,i)}}function vS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Wf.set(i),n.uniformMatrix4fv(this.addr,!1,Wf),Xt(t,i)}}function _S(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function MS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function SS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function yS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function ES(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function TS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function bS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function AS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function RS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Bf.compareFunction=em,r=Bf):r=vm,t.setTexture2D(e||r,s)}function CS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mm,s)}function wS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Sm,s)}function PS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_m,s)}function LS(n){switch(n){case 5126:return fS;case 35664:return hS;case 35665:return pS;case 35666:return mS;case 35674:return gS;case 35675:return xS;case 35676:return vS;case 5124:case 35670:return _S;case 35667:case 35671:return MS;case 35668:case 35672:return SS;case 35669:case 35673:return yS;case 5125:return ES;case 36294:return TS;case 36295:return bS;case 36296:return AS;case 35678:case 36198:case 36298:case 36306:case 35682:return RS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return wS;case 36289:case 36303:case 36311:case 36292:return PS}}function DS(n,e){n.uniform1fv(this.addr,e)}function IS(n,e){const t=Fr(e,this.size,2);n.uniform2fv(this.addr,t)}function zS(n,e){const t=Fr(e,this.size,3);n.uniform3fv(this.addr,t)}function kS(n,e){const t=Fr(e,this.size,4);n.uniform4fv(this.addr,t)}function US(n,e){const t=Fr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function NS(n,e){const t=Fr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function FS(n,e){const t=Fr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function HS(n,e){n.uniform1iv(this.addr,e)}function OS(n,e){n.uniform2iv(this.addr,e)}function BS(n,e){n.uniform3iv(this.addr,e)}function GS(n,e){n.uniform4iv(this.addr,e)}function VS(n,e){n.uniform1uiv(this.addr,e)}function WS(n,e){n.uniform2uiv(this.addr,e)}function XS(n,e){n.uniform3uiv(this.addr,e)}function qS(n,e){n.uniform4uiv(this.addr,e)}function YS(n,e,t){const i=this.cache,s=e.length,r=Ac(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vm,r[o])}function KS(n,e,t){const i=this.cache,s=e.length,r=Ac(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mm,r[o])}function $S(n,e,t){const i=this.cache,s=e.length,r=Ac(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Sm,r[o])}function ZS(n,e,t){const i=this.cache,s=e.length,r=Ac(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_m,r[o])}function jS(n){switch(n){case 5126:return DS;case 35664:return IS;case 35665:return zS;case 35666:return kS;case 35674:return US;case 35675:return NS;case 35676:return FS;case 5124:case 35670:return HS;case 35667:case 35671:return OS;case 35668:case 35672:return BS;case 35669:case 35673:return GS;case 5125:return VS;case 36294:return WS;case 36295:return XS;case 36296:return qS;case 35678:case 36198:case 36298:case 36306:case 35682:return YS;case 35679:case 36299:case 36307:return KS;case 35680:case 36300:case 36308:case 36293:return $S;case 36289:case 36303:case 36311:case 36292:return ZS}}class JS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=LS(t.type)}}class QS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jS(t.type)}}class ey{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const gl=/(\w+)(\])?(\[|\.)?/g;function Yf(n,e){n.seq.push(e),n.map[e.id]=e}function ty(n,e,t){const i=n.name,s=i.length;for(gl.lastIndex=0;;){const r=gl.exec(i),o=gl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yf(t,l===void 0?new JS(a,n,e):new QS(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new ey(a),Yf(t,f)),t=f}}}class Xa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ty(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Kf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ny=37297;let iy=0;function sy(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const $f=new tt;function ry(n){ft._getMatrix($f,ft.workingColorSpace,n);const e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case oc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sy(n.getShaderSource(e),a)}else return r}function oy(n,e){const t=ry(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ay(n,e){let t;switch(e){case Vg:t="Linear";break;case Wg:t="Reinhard";break;case Xg:t="Cineon";break;case qg:t="ACESFilmic";break;case Kg:t="AgX";break;case $g:t="Neutral";break;case Yg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const va=new H;function cy(){ft.getLuminanceCoefficients(va);const n=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function uy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ao(n){return n!==""}function jf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(n){return n.replace(fy,py)}const hy=new Map;function py(n,e){let t=nt[e];if(t===void 0){const i=hy.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ru(t)}const my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(n){return n.replace(my,gy)}function gy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function xy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===yg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function vy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ar:case Rr:e="ENVMAP_TYPE_CUBE";break;case bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _y(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Rr&&(e="ENVMAP_MODE_REFRACTION"),e}function My(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wp:e="ENVMAP_BLENDING_MULTIPLY";break;case Bg:e="ENVMAP_BLENDING_MIX";break;case Gg:e="ENVMAP_BLENDING_ADD";break}return e}function Sy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yy(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=xy(t),l=vy(t),d=_y(t),f=My(t),u=Sy(t),h=ly(t),m=uy(r),v=s.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ao).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ao).join(`
`),p.length>0&&(p+=`
`)):(g=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,oy("linearToOutputTexel",t.outputColorSpace),cy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),o=Ru(o),o=jf(o,t),o=Jf(o,t),a=Ru(a),a=jf(a,t),a=Jf(a,t),o=Qf(o),a=Qf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=y+g+o,M=y+p+a,A=Kf(s,s.VERTEX_SHADER,S),C=Kf(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function D(k){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(v)||"",w=s.getShaderInfoLog(A)||"",I=s.getShaderInfoLog(C)||"",G=F.trim(),W=w.trim(),te=I.trim();let X=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,C);else{const j=Zf(s,A,"vertex"),ne=Zf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+G+`
`+j+`
`+ne)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||te==="")&&(K=!1);K&&(k.diagnostics={runnable:X,programLog:G,vertexShader:{log:W,prefix:g},fragmentShader:{log:te,prefix:p}})}s.deleteShader(A),s.deleteShader(C),z=new Xa(s,v),T=dy(s,v)}let z;this.getUniforms=function(){return z===void 0&&D(this),z};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,ny)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=C,this}let Ey=0;class Ty{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new by(e),t.set(e,i)),i}}class by{constructor(e){this.id=Ey++,this.code=e,this.usedTimes=0}}function Ay(n,e,t,i,s,r,o){const a=new hd,c=new Ty,l=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let h=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,E,k,F,w){const I=F.fog,G=w.geometry,W=T.isMeshStandardMaterial?F.environment:null,te=(T.isMeshStandardMaterial?t:e).get(T.envMap||W),X=te&&te.mapping===bc?te.image.height:null,K=m[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));const j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ne=j!==void 0?j.length:0;let ye=0;G.morphAttributes.position!==void 0&&(ye=1),G.morphAttributes.normal!==void 0&&(ye=2),G.morphAttributes.color!==void 0&&(ye=3);let ze,qe,ke,J;if(K){const gt=gn[K];ze=gt.vertexShader,qe=gt.fragmentShader}else ze=T.vertexShader,qe=T.fragmentShader,c.update(T),ke=c.getVertexShaderID(T),J=c.getFragmentShaderID(T);const se=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Fe=w.isInstancedMesh===!0,Ee=w.isBatchedMesh===!0,Ke=!!T.map,zt=!!T.matcap,U=!!te,mt=!!T.aoMap,Oe=!!T.lightMap,Ue=!!T.bumpMap,x=!!T.normalMap,P=!!T.displacementMap,L=!!T.emissiveMap,Y=!!T.metalnessMap,ie=!!T.roughnessMap,ae=T.anisotropy>0,R=T.clearcoat>0,_=T.dispersion>0,B=T.iridescence>0,Q=T.sheen>0,oe=T.transmission>0,ee=ae&&!!T.anisotropyMap,we=R&&!!T.clearcoatMap,pe=R&&!!T.clearcoatNormalMap,Pe=R&&!!T.clearcoatRoughnessMap,Le=B&&!!T.iridescenceMap,ue=B&&!!T.iridescenceThicknessMap,Me=Q&&!!T.sheenColorMap,Ve=Q&&!!T.sheenRoughnessMap,De=!!T.specularMap,xe=!!T.specularColorMap,Qe=!!T.specularIntensityMap,O=oe&&!!T.transmissionMap,de=oe&&!!T.thicknessMap,me=!!T.gradientMap,be=!!T.alphaMap,ce=T.alphaTest>0,re=!!T.alphaHash,Ce=!!T.extensions;let $e=Yi;T.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&($e=n.toneMapping);const Et={shaderID:K,shaderType:T.type,shaderName:T.name,vertexShader:ze,fragmentShader:qe,defines:T.defines,customVertexShaderID:ke,customFragmentShaderID:J,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:Ee,batchingColor:Ee&&w._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&w.instanceColor!==null,instancingMorph:Fe&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Cr,alphaToCoverage:!!T.alphaToCoverage,map:Ke,matcap:zt,envMap:U,envMapMode:U&&te.mapping,envMapCubeUVHeight:X,aoMap:mt,lightMap:Oe,bumpMap:Ue,normalMap:x,displacementMap:u&&P,emissiveMap:L,normalMapObjectSpace:x&&T.normalMapType===ex,normalMapTangentSpace:x&&T.normalMapType===Qg,metalnessMap:Y,roughnessMap:ie,anisotropy:ae,anisotropyMap:ee,clearcoat:R,clearcoatMap:we,clearcoatNormalMap:pe,clearcoatRoughnessMap:Pe,dispersion:_,iridescence:B,iridescenceMap:Le,iridescenceThicknessMap:ue,sheen:Q,sheenColorMap:Me,sheenRoughnessMap:Ve,specularMap:De,specularColorMap:xe,specularIntensityMap:Qe,transmission:oe,transmissionMap:O,thicknessMap:de,gradientMap:me,opaque:T.transparent===!1&&T.blending===gr&&T.alphaToCoverage===!1,alphaMap:be,alphaTest:ce,alphaHash:re,combine:T.combine,mapUv:Ke&&v(T.map.channel),aoMapUv:mt&&v(T.aoMap.channel),lightMapUv:Oe&&v(T.lightMap.channel),bumpMapUv:Ue&&v(T.bumpMap.channel),normalMapUv:x&&v(T.normalMap.channel),displacementMapUv:P&&v(T.displacementMap.channel),emissiveMapUv:L&&v(T.emissiveMap.channel),metalnessMapUv:Y&&v(T.metalnessMap.channel),roughnessMapUv:ie&&v(T.roughnessMap.channel),anisotropyMapUv:ee&&v(T.anisotropyMap.channel),clearcoatMapUv:we&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&v(T.sheenRoughnessMap.channel),specularMapUv:De&&v(T.specularMap.channel),specularColorMapUv:xe&&v(T.specularColorMap.channel),specularIntensityMapUv:Qe&&v(T.specularIntensityMap.channel),transmissionMapUv:O&&v(T.transmissionMap.channel),thicknessMapUv:de&&v(T.thicknessMap.channel),alphaMapUv:be&&v(T.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(x||ae),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!G.attributes.uv&&(Ke||be),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:w.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ye,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Ke&&T.map.isVideoTexture===!0&&ft.getTransfer(T.map.colorSpace)===Mt,decodeVideoTextureEmissive:L&&T.emissiveMap.isVideoTexture===!0&&ft.getTransfer(T.emissiveMap.colorSpace)===Mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ln,flipSided:T.side===dn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ce&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&T.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const k in T.defines)E.push(k),E.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(y(E,T),S(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function y(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function S(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){const E=m[T.type];let k;if(E){const F=gn[E];k=Pr.clone(F.uniforms)}else k=T.uniforms;return k}function A(T,E){let k;for(let F=0,w=d.length;F<w;F++){const I=d[F];if(I.cacheKey===E){k=I,++k.usedTimes;break}}return k===void 0&&(k=new yy(n,E,T,r),d.push(k)),k}function C(T){if(--T.usedTimes===0){const E=d.indexOf(T);d[E]=d[d.length-1],d.pop(),T.destroy()}}function D(T){c.remove(T)}function z(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:C,releaseShaderCache:D,programs:d,dispose:z}}function Ry(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function th(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,h,m,v,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:h,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=h,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,u,h,m,v,g){const p=o(f,u,h,m,v,g);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(f,u,h,m,v,g){const p=o(f,u,h,m,v,g);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||Cy),i.length>1&&i.sort(u||th),s.length>1&&s.sort(u||th)}function d(){for(let f=e,u=n.length;f<u;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function wy(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new nh,n.set(i,[o])):s>=r.length?(o=new nh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Py(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new je};break;case"SpotLight":t={position:new H,direction:new H,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Ly(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Dy=0;function Iy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zy(n){const e=new Py,t=Ly(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);const s=new H,r=new It,o=new It;function a(l){let d=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,m=0,v=0,g=0,p=0,y=0,S=0,M=0,A=0,C=0,D=0;l.sort(Iy);for(let T=0,E=l.length;T<E;T++){const k=l[T],F=k.color,w=k.intensity,I=k.distance,G=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=F.r*w,f+=F.g*w,u+=F.b*w;else if(k.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(k.sh.coefficients[W],w);D++}else if(k.isDirectionalLight){const W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const te=k.shadow,X=t.get(k);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,i.directionalShadow[h]=X,i.directionalShadowMap[h]=G,i.directionalShadowMatrix[h]=k.shadow.matrix,y++}i.directional[h]=W,h++}else if(k.isSpotLight){const W=e.get(k);W.position.setFromMatrixPosition(k.matrixWorld),W.color.copy(F).multiplyScalar(w),W.distance=I,W.coneCos=Math.cos(k.angle),W.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),W.decay=k.decay,i.spot[v]=W;const te=k.shadow;if(k.map&&(i.spotLightMap[A]=k.map,A++,te.updateMatrices(k),k.castShadow&&C++),i.spotLightMatrix[v]=te.matrix,k.castShadow){const X=t.get(k);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=G,M++}v++}else if(k.isRectAreaLight){const W=e.get(k);W.color.copy(F).multiplyScalar(w),W.halfWidth.set(k.width*.5,0,0),W.halfHeight.set(0,k.height*.5,0),i.rectArea[g]=W,g++}else if(k.isPointLight){const W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),W.distance=k.distance,W.decay=k.decay,k.castShadow){const te=k.shadow,X=t.get(k);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=k.shadow.matrix,S++}i.point[m]=W,m++}else if(k.isHemisphereLight){const W=e.get(k);W.skyColor.copy(k.color).multiplyScalar(w),W.groundColor.copy(k.groundColor).multiplyScalar(w),i.hemi[p]=W,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const z=i.hash;(z.directionalLength!==h||z.pointLength!==m||z.spotLength!==v||z.rectAreaLength!==g||z.hemiLength!==p||z.numDirectionalShadows!==y||z.numPointShadows!==S||z.numSpotShadows!==M||z.numSpotMaps!==A||z.numLightProbes!==D)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+A-C,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=D,z.directionalLength=h,z.pointLength=m,z.spotLength=v,z.rectAreaLength=g,z.hemiLength=p,z.numDirectionalShadows=y,z.numPointShadows=S,z.numSpotShadows=M,z.numSpotMaps=A,z.numLightProbes=D,i.version=Dy++)}function c(l,d){let f=0,u=0,h=0,m=0,v=0;const g=d.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const S=l[p];if(S.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(S.isSpotLight){const M=i.spot[h];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(S.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function ih(n){const e=new zy(n),t=[],i=[];function s(d){l.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ky(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new ih(n),e.set(s,[a])):r>=o.length?(a=new ih(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`;function Fy(n,e,t){let i=new fm;const s=new Ie,r=new Ie,o=new At,a=new sv({depthPacking:Jg}),c=new rv,l={},d=t.maxTextureSize,f={[$i]:dn,[dn]:$i,[ln]:ln},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Uy,fragmentShader:Ny}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const m=new pt;m.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vp;let p=this.type;this.render=function(C,D,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const T=n.getRenderTarget(),E=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ri),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const w=p!==yi&&this.type===yi,I=p===yi&&this.type!==yi;for(let G=0,W=C.length;G<W;G++){const te=C[G],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const K=X.getFrameExtents();if(s.multiply(K),r.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/K.x),s.x=r.x*K.x,X.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/K.y),s.y=r.y*K.y,X.mapSize.y=r.y)),X.map===null||w===!0||I===!0){const ne=this.type!==yi?{minFilter:Pn,magFilter:Pn}:{};X.map!==null&&X.map.dispose(),X.map=new Ln(s.x,s.y,ne),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const j=X.getViewportCount();for(let ne=0;ne<j;ne++){const ye=X.getViewport(ne);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),F.viewport(o),X.updateMatrices(te,ne),i=X.getFrustum(),M(D,z,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===yi&&y(X,z),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,E,k)};function y(C,D){const z=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ln(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(D,null,z,u,v,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(D,null,z,h,v,null)}function S(C,D,z,T){let E=null;const k=z.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(k!==void 0)E=k;else if(E=z.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const F=E.uuid,w=D.uuid;let I=l[F];I===void 0&&(I={},l[F]=I);let G=I[w];G===void 0&&(G=E.clone(),I[w]=G,D.addEventListener("dispose",A)),E=G}if(E.visible=D.visible,E.wireframe=D.wireframe,T===yi?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:f[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const F=n.properties.get(E);F.light=z}return E}function M(C,D,z,T,E){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&E===yi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,C.matrixWorld);const w=e.update(C),I=C.material;if(Array.isArray(I)){const G=w.groups;for(let W=0,te=G.length;W<te;W++){const X=G[W],K=I[X.materialIndex];if(K&&K.visible){const j=S(C,K,T,E);C.onBeforeShadow(n,C,D,z,w,j,X),n.renderBufferDirect(z,null,w,j,C,X),C.onAfterShadow(n,C,D,z,w,j,X)}}}else if(I.visible){const G=S(C,I,T,E);C.onBeforeShadow(n,C,D,z,w,G,null),n.renderBufferDirect(z,null,w,G,C,null),C.onAfterShadow(n,C,D,z,w,G,null)}}const F=C.children;for(let w=0,I=F.length;w<I;w++)M(F[w],D,z,T,E)}function A(C){C.target.removeEventListener("dispose",A);for(const z in l){const T=l[z],E=C.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const Hy={[Hl]:Ol,[Bl]:Wl,[Gl]:Xl,[br]:Vl,[Ol]:Hl,[Wl]:Bl,[Xl]:Gl,[Vl]:br};function Oy(n,e){function t(){let O=!1;const de=new At;let me=null;const be=new At(0,0,0,0);return{setMask:function(ce){me!==ce&&!O&&(n.colorMask(ce,ce,ce,ce),me=ce)},setLocked:function(ce){O=ce},setClear:function(ce,re,Ce,$e,Et){Et===!0&&(ce*=$e,re*=$e,Ce*=$e),de.set(ce,re,Ce,$e),be.equals(de)===!1&&(n.clearColor(ce,re,Ce,$e),be.copy(de))},reset:function(){O=!1,me=null,be.set(-1,0,0,0)}}}function i(){let O=!1,de=!1,me=null,be=null,ce=null;return{setReversed:function(re){if(de!==re){const Ce=e.get("EXT_clip_control");re?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),de=re;const $e=ce;ce=null,this.setClear($e)}},getReversed:function(){return de},setTest:function(re){re?se(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(re){me!==re&&!O&&(n.depthMask(re),me=re)},setFunc:function(re){if(de&&(re=Hy[re]),be!==re){switch(re){case Hl:n.depthFunc(n.NEVER);break;case Ol:n.depthFunc(n.ALWAYS);break;case Bl:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case Gl:n.depthFunc(n.EQUAL);break;case Vl:n.depthFunc(n.GEQUAL);break;case Wl:n.depthFunc(n.GREATER);break;case Xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=re}},setLocked:function(re){O=re},setClear:function(re){ce!==re&&(de&&(re=1-re),n.clearDepth(re),ce=re)},reset:function(){O=!1,me=null,be=null,ce=null,de=!1}}}function s(){let O=!1,de=null,me=null,be=null,ce=null,re=null,Ce=null,$e=null,Et=null;return{setTest:function(gt){O||(gt?se(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(gt){de!==gt&&!O&&(n.stencilMask(gt),de=gt)},setFunc:function(gt,mi,ii){(me!==gt||be!==mi||ce!==ii)&&(n.stencilFunc(gt,mi,ii),me=gt,be=mi,ce=ii)},setOp:function(gt,mi,ii){(re!==gt||Ce!==mi||$e!==ii)&&(n.stencilOp(gt,mi,ii),re=gt,Ce=mi,$e=ii)},setLocked:function(gt){O=gt},setClear:function(gt){Et!==gt&&(n.clearStencil(gt),Et=gt)},reset:function(){O=!1,de=null,me=null,be=null,ce=null,re=null,Ce=null,$e=null,Et=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let d={},f={},u=new WeakMap,h=[],m=null,v=!1,g=null,p=null,y=null,S=null,M=null,A=null,C=null,D=new je(0,0,0),z=0,T=!1,E=null,k=null,F=null,w=null,I=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,te=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=te>=2);let K=null,j={};const ne=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),ze=new At().fromArray(ne),qe=new At().fromArray(ye);function ke(O,de,me,be){const ce=new Uint8Array(4),re=n.createTexture();n.bindTexture(O,re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<me;Ce++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(de+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return re}const J={};J[n.TEXTURE_2D]=ke(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(br),Ue(!1),x(jd),se(n.CULL_FACE),mt(Ri);function se(O){d[O]!==!0&&(n.enable(O),d[O]=!0)}function _e(O){d[O]!==!1&&(n.disable(O),d[O]=!1)}function Fe(O,de){return f[O]!==de?(n.bindFramebuffer(O,de),f[O]=de,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=de),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Ee(O,de){let me=h,be=!1;if(O){me=u.get(de),me===void 0&&(me=[],u.set(de,me));const ce=O.textures;if(me.length!==ce.length||me[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ce=ce.length;re<Ce;re++)me[re]=n.COLOR_ATTACHMENT0+re;me.length=ce.length,be=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,be=!0);be&&n.drawBuffers(me)}function Ke(O){return m!==O?(n.useProgram(O),m=O,!0):!1}const zt={[ls]:n.FUNC_ADD,[Tg]:n.FUNC_SUBTRACT,[bg]:n.FUNC_REVERSE_SUBTRACT};zt[Ag]=n.MIN,zt[Rg]=n.MAX;const U={[Cg]:n.ZERO,[wg]:n.ONE,[Pg]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[Ug]:n.SRC_ALPHA_SATURATE,[zg]:n.DST_COLOR,[Dg]:n.DST_ALPHA,[Lg]:n.ONE_MINUS_SRC_COLOR,[Fl]:n.ONE_MINUS_SRC_ALPHA,[kg]:n.ONE_MINUS_DST_COLOR,[Ig]:n.ONE_MINUS_DST_ALPHA,[Ng]:n.CONSTANT_COLOR,[Fg]:n.ONE_MINUS_CONSTANT_COLOR,[Hg]:n.CONSTANT_ALPHA,[Og]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(O,de,me,be,ce,re,Ce,$e,Et,gt){if(O===Ri){v===!0&&(_e(n.BLEND),v=!1);return}if(v===!1&&(se(n.BLEND),v=!0),O!==Eg){if(O!==g||gt!==T){if((p!==ls||M!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,M=ls),gt)switch(O){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yo:n.blendFunc(n.ONE,n.ONE);break;case Jd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,S=null,A=null,C=null,D.set(0,0,0),z=0,g=O,T=gt}return}ce=ce||de,re=re||me,Ce=Ce||be,(de!==p||ce!==M)&&(n.blendEquationSeparate(zt[de],zt[ce]),p=de,M=ce),(me!==y||be!==S||re!==A||Ce!==C)&&(n.blendFuncSeparate(U[me],U[be],U[re],U[Ce]),y=me,S=be,A=re,C=Ce),($e.equals(D)===!1||Et!==z)&&(n.blendColor($e.r,$e.g,$e.b,Et),D.copy($e),z=Et),g=O,T=!1}function Oe(O,de){O.side===ln?_e(n.CULL_FACE):se(n.CULL_FACE);let me=O.side===dn;de&&(me=!me),Ue(me),O.blending===gr&&O.transparent===!1?mt(Ri):mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const be=O.stencilWrite;a.setTest(be),be&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),L(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(O){E!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),E=O)}function x(O){O!==Mg?(se(n.CULL_FACE),O!==k&&(O===jd?n.cullFace(n.BACK):O===Sg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),k=O}function P(O){O!==F&&(W&&n.lineWidth(O),F=O)}function L(O,de,me){O?(se(n.POLYGON_OFFSET_FILL),(w!==de||I!==me)&&(n.polygonOffset(de,me),w=de,I=me)):_e(n.POLYGON_OFFSET_FILL)}function Y(O){O?se(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function ie(O){O===void 0&&(O=n.TEXTURE0+G-1),K!==O&&(n.activeTexture(O),K=O)}function ae(O,de,me){me===void 0&&(K===null?me=n.TEXTURE0+G-1:me=K);let be=j[me];be===void 0&&(be={type:void 0,texture:void 0},j[me]=be),(be.type!==O||be.texture!==de)&&(K!==me&&(n.activeTexture(me),K=me),n.bindTexture(O,de||J[O]),be.type=O,be.texture=de)}function R(){const O=j[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(O){ze.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ze.copy(O))}function Ve(O){qe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),qe.copy(O))}function De(O,de){let me=l.get(de);me===void 0&&(me=new WeakMap,l.set(de,me));let be=me.get(O);be===void 0&&(be=n.getUniformBlockIndex(de,O.name),me.set(O,be))}function xe(O,de){const be=l.get(de).get(O);c.get(de)!==be&&(n.uniformBlockBinding(de,be,O.__bindingPointIndex),c.set(de,be))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},K=null,j={},f={},u=new WeakMap,h=[],m=null,v=!1,g=null,p=null,y=null,S=null,M=null,A=null,C=null,D=new je(0,0,0),z=0,T=!1,E=null,k=null,F=null,w=null,I=null,ze.set(0,0,n.canvas.width,n.canvas.height),qe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:_e,bindFramebuffer:Fe,drawBuffers:Ee,useProgram:Ke,setBlending:mt,setMaterial:Oe,setFlipSided:Ue,setCullFace:x,setLineWidth:P,setPolygonOffset:L,setScissorTest:Y,activeTexture:ie,bindTexture:ae,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:B,texImage2D:Le,texImage3D:ue,updateUBOMapping:De,uniformBlockBinding:xe,texStorage2D:pe,texStorage3D:Pe,texSubImage2D:Q,texSubImage3D:oe,compressedTexSubImage2D:ee,compressedTexSubImage3D:we,scissor:Me,viewport:Ve,reset:Qe}}function By(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,d=new WeakMap;let f;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,_){return h?new OffscreenCanvas(R,_):cc("canvas")}function v(R,_,B){let Q=1;const oe=ae(R);if((oe.width>B||oe.height>B)&&(Q=B/Math.max(oe.width,oe.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ee=Math.floor(Q*oe.width),we=Math.floor(Q*oe.height);f===void 0&&(f=m(ee,we));const pe=_?m(ee,we):f;return pe.width=ee,pe.height=we,pe.getContext("2d").drawImage(R,0,0,ee,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+we+")."),pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,_,B,Q,oe=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ee=_;if(_===n.RED&&(B===n.FLOAT&&(ee=n.R32F),B===n.HALF_FLOAT&&(ee=n.R16F),B===n.UNSIGNED_BYTE&&(ee=n.R8)),_===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(ee=n.R8UI),B===n.UNSIGNED_SHORT&&(ee=n.R16UI),B===n.UNSIGNED_INT&&(ee=n.R32UI),B===n.BYTE&&(ee=n.R8I),B===n.SHORT&&(ee=n.R16I),B===n.INT&&(ee=n.R32I)),_===n.RG&&(B===n.FLOAT&&(ee=n.RG32F),B===n.HALF_FLOAT&&(ee=n.RG16F),B===n.UNSIGNED_BYTE&&(ee=n.RG8)),_===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(ee=n.RG8UI),B===n.UNSIGNED_SHORT&&(ee=n.RG16UI),B===n.UNSIGNED_INT&&(ee=n.RG32UI),B===n.BYTE&&(ee=n.RG8I),B===n.SHORT&&(ee=n.RG16I),B===n.INT&&(ee=n.RG32I)),_===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),B===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),B===n.UNSIGNED_INT&&(ee=n.RGB32UI),B===n.BYTE&&(ee=n.RGB8I),B===n.SHORT&&(ee=n.RGB16I),B===n.INT&&(ee=n.RGB32I)),_===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),B===n.UNSIGNED_INT&&(ee=n.RGBA32UI),B===n.BYTE&&(ee=n.RGBA8I),B===n.SHORT&&(ee=n.RGBA16I),B===n.INT&&(ee=n.RGBA32I)),_===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),_===n.RGBA){const we=oe?oc:ft.getTransfer(Q);B===n.FLOAT&&(ee=n.RGBA32F),B===n.HALF_FLOAT&&(ee=n.RGBA16F),B===n.UNSIGNED_BYTE&&(ee=we===Mt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(R,_){let B;return R?_===null||_===Rs||_===To?B=n.DEPTH24_STENCIL8:_===Ai?B=n.DEPTH32F_STENCIL8:_===Eo&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Rs||_===To?B=n.DEPTH_COMPONENT24:_===Ai?B=n.DEPTH_COMPONENT32F:_===Eo&&(B=n.DEPTH_COMPONENT16),B}function A(R,_){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==di?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function C(R){const _=R.target;_.removeEventListener("dispose",C),z(_),_.isVideoTexture&&d.delete(_)}function D(R){const _=R.target;_.removeEventListener("dispose",D),E(_)}function z(R){const _=i.get(R);if(_.__webglInit===void 0)return;const B=R.source,Q=u.get(B);if(Q){const oe=Q[_.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(R),Object.keys(Q).length===0&&u.delete(B)}i.remove(R)}function T(R){const _=i.get(R);n.deleteTexture(_.__webglTexture);const B=R.source,Q=u.get(B);delete Q[_.__cacheKey],o.memory.textures--}function E(R){const _=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let oe=0;oe<_.__webglFramebuffer[Q].length;oe++)n.deleteFramebuffer(_.__webglFramebuffer[Q][oe]);else n.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const B=R.textures;for(let Q=0,oe=B.length;Q<oe;Q++){const ee=i.get(B[Q]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(B[Q])}i.remove(R)}let k=0;function F(){k=0}function w(){const R=k;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function I(R){const _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function G(R,_){const B=i.get(R);if(R.isVideoTexture&&Y(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,R,_);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+_)}function W(R,_){const B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){J(B,R,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+_)}function te(R,_){const B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){J(B,R,_);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+_)}function X(R,_){const B=i.get(R);if(R.version>0&&B.__version!==R.version){se(B,R,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+_)}const K={[Kl]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[$l]:n.MIRRORED_REPEAT},j={[Pn]:n.NEAREST,[Zg]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Hc]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},ne={[tx]:n.NEVER,[ax]:n.ALWAYS,[nx]:n.LESS,[em]:n.LEQUAL,[ix]:n.EQUAL,[ox]:n.GEQUAL,[sx]:n.GREATER,[rx]:n.NOTEQUAL};function ye(R,_){if(_.type===Ai&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===di||_.magFilter===Hc||_.magFilter===qo||_.magFilter===hs||_.minFilter===di||_.minFilter===Hc||_.minFilter===qo||_.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,K[_.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,K[_.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,K[_.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,j[_.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,j[_.minFilter]),_.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ne[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Pn||_.minFilter!==qo&&_.minFilter!==hs||_.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ze(R,_){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",C));const Q=_.source;let oe=u.get(Q);oe===void 0&&(oe={},u.set(Q,oe));const ee=I(_);if(ee!==R.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),oe[ee].usedTimes++;const we=oe[R.__cacheKey];we!==void 0&&(oe[R.__cacheKey].usedTimes--,we.usedTimes===0&&T(_)),R.__cacheKey=ee,R.__webglTexture=oe[ee].texture}return B}function qe(R,_,B){return Math.floor(Math.floor(R/B)/_)}function ke(R,_,B,Q){const ee=R.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,B,Q,_.data);else{ee.sort((ue,Me)=>ue.start-Me.start);let we=0;for(let ue=1;ue<ee.length;ue++){const Me=ee[we],Ve=ee[ue],De=Me.start+Me.count,xe=qe(Ve.start,_.width,4),Qe=qe(Me.start,_.width,4);Ve.start<=De+1&&xe===Qe&&qe(Ve.start+Ve.count-1,_.width,4)===xe?Me.count=Math.max(Me.count,Ve.start+Ve.count-Me.start):(++we,ee[we]=Ve)}ee.length=we+1;const pe=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ue=0,Me=ee.length;ue<Me;ue++){const Ve=ee[ue],De=Math.floor(Ve.start/4),xe=Math.ceil(Ve.count/4),Qe=De%_.width,O=Math.floor(De/_.width),de=xe,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Qe,O,de,me,B,Q,_.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function J(R,_,B){let Q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=n.TEXTURE_3D);const oe=ze(R,_),ee=_.source;t.bindTexture(Q,R.__webglTexture,n.TEXTURE0+B);const we=i.get(ee);if(ee.version!==we.__version||oe===!0){t.activeTexture(n.TEXTURE0+B);const pe=ft.getPrimaries(ft.workingColorSpace),Pe=_.colorSpace===Wi?null:ft.getPrimaries(_.colorSpace),Le=_.colorSpace===Wi||pe===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ue=v(_.image,!1,s.maxTextureSize);ue=ie(_,ue);const Me=r.convert(_.format,_.colorSpace),Ve=r.convert(_.type);let De=S(_.internalFormat,Me,Ve,_.colorSpace,_.isVideoTexture);ye(Q,_);let xe;const Qe=_.mipmaps,O=_.isVideoTexture!==!0,de=we.__version===void 0||oe===!0,me=ee.dataReady,be=A(_,ue);if(_.isDepthTexture)De=M(_.format===Ao,_.type),de&&(O?t.texStorage2D(n.TEXTURE_2D,1,De,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,De,ue.width,ue.height,0,Me,Ve,null));else if(_.isDataTexture)if(Qe.length>0){O&&de&&t.texStorage2D(n.TEXTURE_2D,be,De,Qe[0].width,Qe[0].height);for(let ce=0,re=Qe.length;ce<re;ce++)xe=Qe[ce],O?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,Ve,xe.data):t.texImage2D(n.TEXTURE_2D,ce,De,xe.width,xe.height,0,Me,Ve,xe.data);_.generateMipmaps=!1}else O?(de&&t.texStorage2D(n.TEXTURE_2D,be,De,ue.width,ue.height),me&&ke(_,ue,Me,Ve)):t.texImage2D(n.TEXTURE_2D,0,De,ue.width,ue.height,0,Me,Ve,ue.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){O&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,De,Qe[0].width,Qe[0].height,ue.depth);for(let ce=0,re=Qe.length;ce<re;ce++)if(xe=Qe[ce],_.format!==Zn)if(Me!==null)if(O){if(me)if(_.layerUpdates.size>0){const Ce=If(xe.width,xe.height,_.format,_.type);for(const $e of _.layerUpdates){const Et=xe.data.subarray($e*Ce/xe.data.BYTES_PER_ELEMENT,($e+1)*Ce/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,$e,xe.width,xe.height,1,Me,Et)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ue.depth,Me,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,De,xe.width,xe.height,ue.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ue.depth,Me,Ve,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,De,xe.width,xe.height,ue.depth,0,Me,Ve,xe.data)}else{O&&de&&t.texStorage2D(n.TEXTURE_2D,be,De,Qe[0].width,Qe[0].height);for(let ce=0,re=Qe.length;ce<re;ce++)xe=Qe[ce],_.format!==Zn?Me!==null?O?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,Ve,xe.data):t.texImage2D(n.TEXTURE_2D,ce,De,xe.width,xe.height,0,Me,Ve,xe.data)}else if(_.isDataArrayTexture)if(O){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,De,ue.width,ue.height,ue.depth),me)if(_.layerUpdates.size>0){const ce=If(ue.width,ue.height,_.format,_.type);for(const re of _.layerUpdates){const Ce=ue.data.subarray(re*ce/ue.data.BYTES_PER_ELEMENT,(re+1)*ce/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,ue.width,ue.height,1,Me,Ve,Ce)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Me,Ve,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ue.width,ue.height,ue.depth,0,Me,Ve,ue.data);else if(_.isData3DTexture)O?(de&&t.texStorage3D(n.TEXTURE_3D,be,De,ue.width,ue.height,ue.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Me,Ve,ue.data)):t.texImage3D(n.TEXTURE_3D,0,De,ue.width,ue.height,ue.depth,0,Me,Ve,ue.data);else if(_.isFramebufferTexture){if(de)if(O)t.texStorage2D(n.TEXTURE_2D,be,De,ue.width,ue.height);else{let ce=ue.width,re=ue.height;for(let Ce=0;Ce<be;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,De,ce,re,0,Me,Ve,null),ce>>=1,re>>=1}}else if(Qe.length>0){if(O&&de){const ce=ae(Qe[0]);t.texStorage2D(n.TEXTURE_2D,be,De,ce.width,ce.height)}for(let ce=0,re=Qe.length;ce<re;ce++)xe=Qe[ce],O?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Me,Ve,xe):t.texImage2D(n.TEXTURE_2D,ce,De,Me,Ve,xe);_.generateMipmaps=!1}else if(O){if(de){const ce=ae(ue);t.texStorage2D(n.TEXTURE_2D,be,De,ce.width,ce.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ve,ue)}else t.texImage2D(n.TEXTURE_2D,0,De,Me,Ve,ue);g(_)&&p(Q),we.__version=ee.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function se(R,_,B){if(_.image.length!==6)return;const Q=ze(R,_),oe=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);const ee=i.get(oe);if(oe.version!==ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+B);const we=ft.getPrimaries(ft.workingColorSpace),pe=_.colorSpace===Wi?null:ft.getPrimaries(_.colorSpace),Pe=_.colorSpace===Wi||we===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Le=_.isCompressedTexture||_.image[0].isCompressedTexture,ue=_.image[0]&&_.image[0].isDataTexture,Me=[];for(let re=0;re<6;re++)!Le&&!ue?Me[re]=v(_.image[re],!0,s.maxCubemapSize):Me[re]=ue?_.image[re].image:_.image[re],Me[re]=ie(_,Me[re]);const Ve=Me[0],De=r.convert(_.format,_.colorSpace),xe=r.convert(_.type),Qe=S(_.internalFormat,De,xe,_.colorSpace),O=_.isVideoTexture!==!0,de=ee.__version===void 0||Q===!0,me=oe.dataReady;let be=A(_,Ve);ye(n.TEXTURE_CUBE_MAP,_);let ce;if(Le){O&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Qe,Ve.width,Ve.height);for(let re=0;re<6;re++){ce=Me[re].mipmaps;for(let Ce=0;Ce<ce.length;Ce++){const $e=ce[Ce];_.format!==Zn?De!==null?O?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,$e.width,$e.height,De,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,Qe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,$e.width,$e.height,De,xe,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,Qe,$e.width,$e.height,0,De,xe,$e.data)}}}else{if(ce=_.mipmaps,O&&de){ce.length>0&&be++;const re=ae(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Qe,re.width,re.height)}for(let re=0;re<6;re++)if(ue){O?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Me[re].width,Me[re].height,De,xe,Me[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Qe,Me[re].width,Me[re].height,0,De,xe,Me[re].data);for(let Ce=0;Ce<ce.length;Ce++){const Et=ce[Ce].image[re].image;O?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,Et.width,Et.height,De,xe,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,Qe,Et.width,Et.height,0,De,xe,Et.data)}}else{O?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,De,xe,Me[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Qe,De,xe,Me[re]);for(let Ce=0;Ce<ce.length;Ce++){const $e=ce[Ce];O?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,De,xe,$e.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,Qe,De,xe,$e.image[re])}}}g(_)&&p(n.TEXTURE_CUBE_MAP),ee.__version=oe.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function _e(R,_,B,Q,oe,ee){const we=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),Pe=S(B.internalFormat,we,pe,B.colorSpace),Le=i.get(_),ue=i.get(B);if(ue.__renderTarget=_,!Le.__hasExternalTextures){const Me=Math.max(1,_.width>>ee),Ve=Math.max(1,_.height>>ee);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,Pe,Me,Ve,_.depth,0,we,pe,null):t.texImage2D(oe,ee,Pe,Me,Ve,0,we,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),L(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,oe,ue.__webglTexture,0,P(_)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,oe,ue.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(R,_,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),_.depthBuffer){const Q=_.depthTexture,oe=Q&&Q.isDepthTexture?Q.type:null,ee=M(_.stencilBuffer,oe),we=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=P(_);L(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,ee,_.width,_.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ee,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ee,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,R)}else{const Q=_.textures;for(let oe=0;oe<Q.length;oe++){const ee=Q[oe],we=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),Pe=S(ee.internalFormat,we,pe,ee.colorSpace),Le=P(_);B&&L(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Pe,_.width,_.height):L(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Pe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G(_.depthTexture,0);const oe=Q.__webglTexture,ee=P(_);if(_.depthTexture.format===bo)L(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(_.depthTexture.format===Ao)L(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ke(R){const _=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){const oe=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",oe)};Q.addEventListener("dispose",oe),_.__depthDisposeCallback=oe}_.__boundDepthTexture=Q}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Q=R.texture.mipmaps;Q&&Q.length>0?Ee(_.__webglFramebuffer[0],R):Ee(_.__webglFramebuffer,R)}else if(B){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=n.createRenderbuffer(),Fe(_.__webglDepthbuffer[Q],R,!1);else{const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ee)}}else{const Q=R.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Fe(_.__webglDepthbuffer,R,!1);else{const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(R,_,B){const Q=i.get(R);_!==void 0&&_e(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ke(R)}function U(R){const _=R.texture,B=i.get(R),Q=i.get(_);R.addEventListener("dispose",D);const oe=R.textures,ee=R.isWebGLCubeRenderTarget===!0,we=oe.length>1;if(we||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=_.version,o.memory.textures++),ee){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let Pe=0;Pe<_.mipmaps.length;Pe++)B.__webglFramebuffer[pe][Pe]=n.createFramebuffer()}else B.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<_.mipmaps.length;pe++)B.__webglFramebuffer[pe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(we)for(let pe=0,Pe=oe.length;pe<Pe;pe++){const Le=i.get(oe[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&L(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<oe.length;pe++){const Pe=oe[pe];B.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);const Le=r.convert(Pe.format,Pe.colorSpace),ue=r.convert(Pe.type),Me=S(Pe.internalFormat,Le,ue,Pe.colorSpace,R.isXRRenderTarget===!0),Ve=P(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ye(n.TEXTURE_CUBE_MAP,_);for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Pe=0;Pe<_.mipmaps.length;Pe++)_e(B.__webglFramebuffer[pe][Pe],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Pe);else _e(B.__webglFramebuffer[pe],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let pe=0,Pe=oe.length;pe<Pe;pe++){const Le=oe[pe],ue=i.get(Le);let Me=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ue.__webglTexture),ye(Me,Le),_e(B.__webglFramebuffer,R,Le,n.COLOR_ATTACHMENT0+pe,Me,0),g(Le)&&p(Me)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Q.__webglTexture),ye(pe,_),_.mipmaps&&_.mipmaps.length>0)for(let Pe=0;Pe<_.mipmaps.length;Pe++)_e(B.__webglFramebuffer[Pe],R,_,n.COLOR_ATTACHMENT0,pe,Pe);else _e(B.__webglFramebuffer,R,_,n.COLOR_ATTACHMENT0,pe,0);g(_)&&p(pe),t.unbindTexture()}R.depthBuffer&&Ke(R)}function mt(R){const _=R.textures;for(let B=0,Q=_.length;B<Q;B++){const oe=_[B];if(g(oe)){const ee=y(R),we=i.get(oe).__webglTexture;t.bindTexture(ee,we),p(ee),t.unbindTexture()}}}const Oe=[],Ue=[];function x(R){if(R.samples>0){if(L(R)===!1){const _=R.textures,B=R.width,Q=R.height;let oe=n.COLOR_BUFFER_BIT;const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(R),pe=_.length>1;if(pe)for(let Le=0;Le<_.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const Pe=R.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Le=0;Le<_.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Le]);const ue=i.get(_[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,B,Q,0,0,B,Q,oe,n.NEAREST),c===!0&&(Oe.length=0,Ue.length=0,Oe.push(n.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Oe.push(ee),Ue.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<_.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,we.__webglColorRenderbuffer[Le]);const ue=i.get(_[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const _=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function P(R){return Math.min(s.maxSamples,R.samples)}function L(R){const _=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Y(R){const _=o.render.frame;d.get(R)!==_&&(d.set(R,_),R.update())}function ie(R,_){const B=R.colorSpace,Q=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Cr&&B!==Wi&&(ft.getTransfer(B)===Mt?(Q!==Zn||oe!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=w,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=zt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=x,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=L}function Gy(n,e){function t(i,s=Wi){let r;const o=ft.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===rd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===od)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$p)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qp)return n.BYTE;if(i===Yp)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===sd)return n.INT;if(i===Rs)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===Ci)return n.HALF_FLOAT;if(i===Zp)return n.ALPHA;if(i===jp)return n.RGB;if(i===Zn)return n.RGBA;if(i===bo)return n.DEPTH_COMPONENT;if(i===Ao)return n.DEPTH_STENCIL;if(i===Jp)return n.RED;if(i===ad)return n.RED_INTEGER;if(i===Qp)return n.RG;if(i===cd)return n.RG_INTEGER;if(i===ld)return n.RGBA_INTEGER;if(i===Ba||i===Ga||i===Va||i===Wa)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===jl||i===Jl||i===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eu||i===tu||i===nu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eu||i===tu)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===iu||i===su||i===ru||i===ou||i===au||i===cu||i===lu||i===uu||i===du||i===fu||i===hu||i===pu||i===mu||i===gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===iu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===su)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===au)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===du)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xu||i===vu||i===_u)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xu)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mu||i===Su||i===yu||i===Eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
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

}`;class Xy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new mm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new un({vertexShader:Vy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Uo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qy extends kr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,u=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Xy,p={},y=t.getContextAttributes();let S=null,M=null;const A=[],C=[],D=new Ie;let z=null;const T=new On;T.viewport=new At;const E=new On;E.viewport=new At;const k=[T,E],F=new av;let w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=A[J];return se===void 0&&(se=new ol,A[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=A[J];return se===void 0&&(se=new ol,A[J]=se),se.getGripSpace()},this.getHand=function(J){let se=A[J];return se===void 0&&(se=new ol,A[J]=se),se.getHandSpace()};function G(J){const se=C.indexOf(J.inputSource);if(se===-1)return;const _e=A[se];_e!==void 0&&(_e.update(J.inputSource,J.frame,l||o),_e.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",te);for(let J=0;J<A.length;J++){const se=C[J];se!==null&&(C[J]=null,A[J].disconnect(se))}w=null,I=null,g.reset();for(const J in p)delete p[J];e.setRenderTarget(S),h=null,u=null,f=null,s=null,M=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(z),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(D),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Fe=null,Ee=null;y.depth&&(Ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Ao:bo,Fe=y.stencil?To:Rs);const Ke={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Ln(u.textureWidth,u.textureHeight,{format:Zn,type:ti,depthTexture:new pm(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Ln(h.framebufferWidth,h.framebufferHeight,{format:Zn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(J){for(let se=0;se<J.removed.length;se++){const _e=J.removed[se],Fe=C.indexOf(_e);Fe>=0&&(C[Fe]=null,A[Fe].disconnect(_e))}for(let se=0;se<J.added.length;se++){const _e=J.added[se];let Fe=C.indexOf(_e);if(Fe===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=C.length){C.push(_e),Fe=Ke;break}else if(C[Ke]===null){C[Ke]=_e,Fe=Ke;break}if(Fe===-1)break}const Ee=A[Fe];Ee&&Ee.connect(_e)}}const X=new H,K=new H;function j(J,se,_e){X.setFromMatrixPosition(se.matrixWorld),K.setFromMatrixPosition(_e.matrixWorld);const Fe=X.distanceTo(K),Ee=se.projectionMatrix.elements,Ke=_e.projectionMatrix.elements,zt=Ee[14]/(Ee[10]-1),U=Ee[14]/(Ee[10]+1),mt=(Ee[9]+1)/Ee[5],Oe=(Ee[9]-1)/Ee[5],Ue=(Ee[8]-1)/Ee[0],x=(Ke[8]+1)/Ke[0],P=zt*Ue,L=zt*x,Y=Fe/(-Ue+x),ie=Y*-Ue;if(se.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ie),J.translateZ(Y),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ee[10]===-1)J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const ae=zt+Y,R=U+Y,_=P-ie,B=L+(Fe-ie),Q=mt*U/R*ae,oe=Oe*U/R*ae;J.projectionMatrix.makePerspective(_,B,Q,oe,ae,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ne(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let se=J.near,_e=J.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),F.near=E.near=T.near=se,F.far=E.far=T.far=_e,(w!==F.near||I!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),w=F.near,I=F.far),F.layers.mask=J.layers.mask|6,T.layers.mask=F.layers.mask&3,E.layers.mask=F.layers.mask&5;const Fe=J.parent,Ee=F.cameras;ne(F,Fe);for(let Ke=0;Ke<Ee.length;Ke++)ne(Ee[Ke],Fe);Ee.length===2?j(F,T,E):F.projectionMatrix.copy(T.projectionMatrix),ye(J,F,Fe)};function ye(J,se,_e){_e===null?J.matrix.copy(se.matrixWorld):(J.matrix.copy(_e.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ro*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(J){return p[J]};let ze=null;function qe(J,se){if(d=se.getViewerPose(l||o),m=se,d!==null){const _e=d.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Fe=!1;_e.length!==F.cameras.length&&(F.cameras.length=0,Fe=!0);for(let U=0;U<_e.length;U++){const mt=_e[U];let Oe=null;if(h!==null)Oe=h.getViewport(mt);else{const x=f.getViewSubImage(u,mt);Oe=x.viewport,U===0&&(e.setRenderTargetTextures(M,x.colorTexture,x.depthStencilTexture),e.setRenderTarget(M))}let Ue=k[U];Ue===void 0&&(Ue=new On,Ue.layers.enable(U),Ue.viewport=new At,k[U]=Ue),Ue.matrix.fromArray(mt.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(mt.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),U===0&&(F.matrix.copy(Ue.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Fe===!0&&F.cameras.push(Ue)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const U=f.getDepthInformation(_e[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let U=0;U<_e.length;U++){const mt=_e[U].camera;if(mt){let Oe=p[mt];Oe||(Oe=new mm,p[mt]=Oe);const Ue=f.getCameraImage(mt);Oe.sourceTexture=Ue}}}}for(let _e=0;_e<A.length;_e++){const Fe=C[_e],Ee=A[_e];Fe!==null&&Ee!==void 0&&Ee.update(Fe,se,l||o)}ze&&ze(J,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}const ke=new xm;ke.setAnimationLoop(qe),this.setAnimationLoop=function(J){ze=J},this.dispose=function(){}}}const os=new ni,Yy=new It;function Ky(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,om(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&h(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),S=y.envMap,M=y.envMapRotation;S&&(g.envMap.value=S,os.copy(M),os.x*=-1,os.y*=-1,os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(os)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $y(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){const M=S.program;i.uniformBlockBinding(y,M)}function l(y,S){let M=s[y.id];M===void 0&&(m(y),M=d(y),s[y.id]=M,y.addEventListener("dispose",g));const A=S.program;i.updateUBOMapping(y,A);const C=e.render.frame;r[y.id]!==C&&(u(y),r[y.id]=C)}function d(y){const S=f();y.__bindingPointIndex=S;const M=n.createBuffer(),A=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const S=s[y.id],M=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let C=0,D=M.length;C<D;C++){const z=Array.isArray(M[C])?M[C]:[M[C]];for(let T=0,E=z.length;T<E;T++){const k=z[T];if(h(k,C,T,A)===!0){const F=k.__offset,w=Array.isArray(k.value)?k.value:[k.value];let I=0;for(let G=0;G<w.length;G++){const W=w[G],te=v(W);typeof W=="number"||typeof W=="boolean"?(k.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,F+I,k.__data)):W.isMatrix3?(k.__data[0]=W.elements[0],k.__data[1]=W.elements[1],k.__data[2]=W.elements[2],k.__data[3]=0,k.__data[4]=W.elements[3],k.__data[5]=W.elements[4],k.__data[6]=W.elements[5],k.__data[7]=0,k.__data[8]=W.elements[6],k.__data[9]=W.elements[7],k.__data[10]=W.elements[8],k.__data[11]=0):(W.toArray(k.__data,I),I+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,M,A){const C=y.value,D=S+"_"+M;if(A[D]===void 0)return typeof C=="number"||typeof C=="boolean"?A[D]=C:A[D]=C.clone(),!0;{const z=A[D];if(typeof C=="number"||typeof C=="boolean"){if(z!==C)return A[D]=C,!0}else if(z.equals(C)===!1)return z.copy(C),!0}return!1}function m(y){const S=y.uniforms;let M=0;const A=16;for(let D=0,z=S.length;D<z;D++){const T=Array.isArray(S[D])?S[D]:[S[D]];for(let E=0,k=T.length;E<k;E++){const F=T[E],w=Array.isArray(F.value)?F.value:[F.value];for(let I=0,G=w.length;I<G;I++){const W=w[I],te=v(W),X=M%A,K=X%te.boundary,j=X+K;M+=K,j!==0&&A-j<te.storage&&(M+=A-j),F.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=te.storage}}}const C=M%A;return C>0&&(M+=A-C),y.__size=M,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){const S=y.target;S.removeEventListener("dispose",g);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Zy{constructor(e={}){const{canvas:t=bx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let A=!1;this._outputColorSpace=Rn;let C=0,D=0,z=null,T=-1,E=null;const k=new At,F=new At;let w=null;const I=new je(0);let G=0,W=t.width,te=t.height,X=1,K=null,j=null;const ne=new At(0,0,W,te),ye=new At(0,0,W,te);let ze=!1;const qe=new fm;let ke=!1,J=!1;const se=new It,_e=new H,Fe=new At,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function zt(){return z===null?X:1}let U=i;function mt(b,V){return t.getContext(b,V)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${id}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ce,!1),U===null){const V="webgl2";if(U=mt(V,b),U===null)throw mt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Oe,Ue,x,P,L,Y,ie,ae,R,_,B,Q,oe,ee,we,pe,Pe,Le,ue,Me,Ve,De,xe,Qe;function O(){Oe=new oS(U),Oe.init(),De=new Gy(U,Oe),Ue=new QM(U,Oe,e,De),x=new Oy(U,Oe),Ue.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),P=new lS(U),L=new Ry,Y=new By(U,Oe,x,L,Ue,De,P),ie=new tS(M),ae=new rS(M),R=new mv(U),xe=new jM(U,R),_=new aS(U,R,P,xe),B=new dS(U,_,R,P),ue=new uS(U,Ue,Y),pe=new eS(L),Q=new Ay(M,ie,ae,Oe,Ue,xe,pe),oe=new Ky(M,L),ee=new wy,we=new ky(Oe),Le=new ZM(M,ie,ae,x,B,h,c),Pe=new Fy(M,B,Ue),Qe=new $y(U,P,Ue,x),Me=new JM(U,Oe,P),Ve=new cS(U,Oe,P),P.programs=Q.programs,M.capabilities=Ue,M.extensions=Oe,M.properties=L,M.renderLists=ee,M.shadowMap=Pe,M.state=x,M.info=P}O();const de=new qy(M,U);this.xr=de,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=Oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(W,te,!1))},this.getSize=function(b){return b.set(W,te)},this.setSize=function(b,V,$=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,te=V,t.width=Math.floor(b*X),t.height=Math.floor(V*X),$===!0&&(t.style.width=b+"px",t.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(W*X,te*X).floor()},this.setDrawingBufferSize=function(b,V,$){W=b,te=V,X=$,t.width=Math.floor(b*$),t.height=Math.floor(V*$),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,V,$,Z){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,V,$,Z),x.viewport(k.copy(ne).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(ye)},this.setScissor=function(b,V,$,Z){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,V,$,Z),x.scissor(F.copy(ye).multiplyScalar(X).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(b){x.setScissorTest(ze=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){j=b},this.getClearColor=function(b){return b.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,$=!0){let Z=0;if(b){let q=!1;if(z!==null){const le=z.texture.format;q=le===ld||le===cd||le===ad}if(q){const le=z.texture.type,ve=le===ti||le===Rs||le===Eo||le===To||le===rd||le===od,Re=Le.getClearColor(),Te=Le.getClearAlpha(),Ge=Re.r,We=Re.g,Ne=Re.b;ve?(m[0]=Ge,m[1]=We,m[2]=Ne,m[3]=Te,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=Ge,v[1]=We,v[2]=Ne,v[3]=Te,U.clearBufferiv(U.COLOR,0,v))}else Z|=U.COLOR_BUFFER_BIT}V&&(Z|=U.DEPTH_BUFFER_BIT),$&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Le.dispose(),ee.dispose(),we.dispose(),L.dispose(),ie.dispose(),ae.dispose(),B.dispose(),xe.dispose(),Qe.dispose(),Q.dispose(),de.dispose(),de.removeEventListener("sessionstart",ii),de.removeEventListener("sessionend",Wd),Qi.stop()};function me(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=P.autoReset,V=Pe.enabled,$=Pe.autoUpdate,Z=Pe.needsUpdate,q=Pe.type;O(),P.autoReset=b,Pe.enabled=V,Pe.autoUpdate=$,Pe.needsUpdate=Z,Pe.type=q}function ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function re(b){const V=b.target;V.removeEventListener("dispose",re),Ce(V)}function Ce(b){$e(b),L.remove(b)}function $e(b){const V=L.get(b).programs;V!==void 0&&(V.forEach(function($){Q.releaseProgram($)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,$,Z,q,le){V===null&&(V=Ee);const ve=q.isMesh&&q.matrixWorld.determinant()<0,Re=fg(b,V,$,Z,q);x.setMaterial(Z,ve);let Te=$.index,Ge=1;if(Z.wireframe===!0){if(Te=_.getWireframeAttribute($),Te===void 0)return;Ge=2}const We=$.drawRange,Ne=$.attributes.position;let ot=We.start*Ge,_t=(We.start+We.count)*Ge;le!==null&&(ot=Math.max(ot,le.start*Ge),_t=Math.min(_t,(le.start+le.count)*Ge)),Te!==null?(ot=Math.max(ot,0),_t=Math.min(_t,Te.count)):Ne!=null&&(ot=Math.max(ot,0),_t=Math.min(_t,Ne.count));const kt=_t-ot;if(kt<0||kt===1/0)return;xe.setup(q,Z,Re,$,Te);let Rt,St=Me;if(Te!==null&&(Rt=R.get(Te),St=Ve,St.setIndex(Rt)),q.isMesh)Z.wireframe===!0?(x.setLineWidth(Z.wireframeLinewidth*zt()),St.setMode(U.LINES)):St.setMode(U.TRIANGLES);else if(q.isLine){let He=Z.linewidth;He===void 0&&(He=1),x.setLineWidth(He*zt()),q.isLineSegments?St.setMode(U.LINES):q.isLineLoop?St.setMode(U.LINE_LOOP):St.setMode(U.LINE_STRIP)}else q.isPoints?St.setMode(U.POINTS):q.isSprite&&St.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))St.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const He=q._multiDrawStarts,Lt=q._multiDrawCounts,lt=q._multiDrawCount,xn=Te?R.get(Te).bytesPerElement:1,zs=L.get(Z).currentProgram.getUniforms();for(let vn=0;vn<lt;vn++)zs.setValue(U,"_gl_DrawID",vn),St.render(He[vn]/xn,Lt[vn])}else if(q.isInstancedMesh)St.renderInstances(ot,kt,q.count);else if($.isInstancedBufferGeometry){const He=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,He);St.renderInstances(ot,kt,Lt)}else St.render(ot,kt)};function Et(b,V,$){b.transparent===!0&&b.side===ln&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,Xo(b,V,$),b.side=$i,b.needsUpdate=!0,Xo(b,V,$),b.side=ln):Xo(b,V,$)}this.compile=function(b,V,$=null){$===null&&($=b),p=we.get($),p.init(V),S.push(p),$.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),b!==$&&b.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const Z=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const le=q.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){const Re=le[ve];Et(Re,$,q),Z.add(Re)}else Et(le,$,q),Z.add(le)}),p=S.pop(),Z},this.compileAsync=function(b,V,$=null){const Z=this.compile(b,V,$);return new Promise(q=>{function le(){if(Z.forEach(function(ve){L.get(ve).currentProgram.isReady()&&Z.delete(ve)}),Z.size===0){q(b);return}setTimeout(le,10)}Oe.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let gt=null;function mi(b){gt&&gt(b)}function ii(){Qi.stop()}function Wd(){Qi.start()}const Qi=new xm;Qi.setAnimationLoop(mi),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(b){gt=b,de.setAnimationLoop(b),b===null?Qi.stop():Qi.start()},de.addEventListener("sessionstart",ii),de.addEventListener("sessionend",Wd),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(V),V=de.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,V,z),p=we.get(b,S.length),p.init(V),S.push(p),se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),qe.setFromProjectionMatrix(se,fi,V.reversedDepth),J=this.localClippingEnabled,ke=pe.init(this.clippingPlanes,J),g=ee.get(b,y.length),g.init(),y.push(g),de.enabled===!0&&de.isPresenting===!0){const le=M.xr.getDepthSensingMesh();le!==null&&Nc(le,V,-1/0,M.sortObjects)}Nc(b,V,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(K,j),Ke=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ke&&Le.addToRenderList(g,b),this.info.render.frame++,ke===!0&&pe.beginShadows();const $=p.state.shadowsArray;Pe.render($,b,V),ke===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,q=g.transmissive;if(p.setupLights(),V.isArrayCamera){const le=V.cameras;if(q.length>0)for(let ve=0,Re=le.length;ve<Re;ve++){const Te=le[ve];qd(Z,q,b,Te)}Ke&&Le.render(b);for(let ve=0,Re=le.length;ve<Re;ve++){const Te=le[ve];Xd(g,b,Te,Te.viewport)}}else q.length>0&&qd(Z,q,b,V),Ke&&Le.render(b),Xd(g,b,V);z!==null&&D===0&&(Y.updateMultisampleRenderTarget(z),Y.updateRenderTargetMipmap(z)),b.isScene===!0&&b.onAfterRender(M,b,V),xe.resetDefaultState(),T=-1,E=null,S.pop(),S.length>0?(p=S[S.length-1],ke===!0&&pe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Nc(b,V,$,Z){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||qe.intersectsSprite(b)){Z&&Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(se);const ve=B.update(b),Re=b.material;Re.visible&&g.push(b,ve,Re,$,Fe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||qe.intersectsObject(b))){const ve=B.update(b),Re=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fe.copy(b.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Fe.copy(ve.boundingSphere.center)),Fe.applyMatrix4(b.matrixWorld).applyMatrix4(se)),Array.isArray(Re)){const Te=ve.groups;for(let Ge=0,We=Te.length;Ge<We;Ge++){const Ne=Te[Ge],ot=Re[Ne.materialIndex];ot&&ot.visible&&g.push(b,ve,ot,$,Fe.z,Ne)}}else Re.visible&&g.push(b,ve,Re,$,Fe.z,null)}}const le=b.children;for(let ve=0,Re=le.length;ve<Re;ve++)Nc(le[ve],V,$,Z)}function Xd(b,V,$,Z){const q=b.opaque,le=b.transmissive,ve=b.transparent;p.setupLightsView($),ke===!0&&pe.setGlobalState(M.clippingPlanes,$),Z&&x.viewport(k.copy(Z)),q.length>0&&Wo(q,V,$),le.length>0&&Wo(le,V,$),ve.length>0&&Wo(ve,V,$),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function qd(b,V,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Ln(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Ci:ti,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const le=p.state.transmissionRenderTarget[Z.id],ve=Z.viewport||k;le.setSize(ve.z*M.transmissionResolutionScale,ve.w*M.transmissionResolutionScale);const Re=M.getRenderTarget(),Te=M.getActiveCubeFace(),Ge=M.getActiveMipmapLevel();M.setRenderTarget(le),M.getClearColor(I),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),Ke&&Le.render($);const We=M.toneMapping;M.toneMapping=Yi;const Ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ke===!0&&pe.setGlobalState(M.clippingPlanes,Z),Wo(b,$,Z),Y.updateMultisampleRenderTarget(le),Y.updateRenderTargetMipmap(le),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let _t=0,kt=V.length;_t<kt;_t++){const Rt=V[_t],St=Rt.object,He=Rt.geometry,Lt=Rt.material,lt=Rt.group;if(Lt.side===ln&&St.layers.test(Z.layers)){const xn=Lt.side;Lt.side=dn,Lt.needsUpdate=!0,Yd(St,$,Z,He,Lt,lt),Lt.side=xn,Lt.needsUpdate=!0,ot=!0}}ot===!0&&(Y.updateMultisampleRenderTarget(le),Y.updateRenderTargetMipmap(le))}M.setRenderTarget(Re,Te,Ge),M.setClearColor(I,G),Ne!==void 0&&(Z.viewport=Ne),M.toneMapping=We}function Wo(b,V,$){const Z=V.isScene===!0?V.overrideMaterial:null;for(let q=0,le=b.length;q<le;q++){const ve=b[q],Re=ve.object,Te=ve.geometry,Ge=ve.group;let We=ve.material;We.allowOverride===!0&&Z!==null&&(We=Z),Re.layers.test($.layers)&&Yd(Re,V,$,Te,We,Ge)}}function Yd(b,V,$,Z,q,le){b.onBeforeRender(M,V,$,Z,q,le),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(M,V,$,Z,b,le),q.transparent===!0&&q.side===ln&&q.forceSinglePass===!1?(q.side=dn,q.needsUpdate=!0,M.renderBufferDirect($,V,Z,q,b,le),q.side=$i,q.needsUpdate=!0,M.renderBufferDirect($,V,Z,q,b,le),q.side=ln):M.renderBufferDirect($,V,Z,q,b,le),b.onAfterRender(M,V,$,Z,q,le)}function Xo(b,V,$){V.isScene!==!0&&(V=Ee);const Z=L.get(b),q=p.state.lights,le=p.state.shadowsArray,ve=q.state.version,Re=Q.getParameters(b,q.state,le,V,$),Te=Q.getProgramCacheKey(Re);let Ge=Z.programs;Z.environment=b.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(b.isMeshStandardMaterial?ae:ie).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",re),Ge=new Map,Z.programs=Ge);let We=Ge.get(Te);if(We!==void 0){if(Z.currentProgram===We&&Z.lightsStateVersion===ve)return $d(b,Re),We}else Re.uniforms=Q.getUniforms(b),b.onBeforeCompile(Re,M),We=Q.acquireProgram(Re,Te),Ge.set(Te,We),Z.uniforms=Re.uniforms;const Ne=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=pe.uniform),$d(b,Re),Z.needsLights=pg(b),Z.lightsStateVersion=ve,Z.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.lightProbe.value=q.state.probe,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.directionalShadowMap.value=q.state.directionalShadowMap,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotShadowMap.value=q.state.spotShadowMap,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMap.value=q.state.pointShadowMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=We,Z.uniformsList=null,We}function Kd(b){if(b.uniformsList===null){const V=b.currentProgram.getUniforms();b.uniformsList=Xa.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function $d(b,V){const $=L.get(b);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function fg(b,V,$,Z,q){V.isScene!==!0&&(V=Ee),Y.resetTextureUnits();const le=V.fog,ve=Z.isMeshStandardMaterial?V.environment:null,Re=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Cr,Te=(Z.isMeshStandardMaterial?ae:ie).get(Z.envMap||ve),Ge=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,We=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!$.morphAttributes.position,ot=!!$.morphAttributes.normal,_t=!!$.morphAttributes.color;let kt=Yi;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(kt=M.toneMapping);const Rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=Rt!==void 0?Rt.length:0,He=L.get(Z),Lt=p.state.lights;if(ke===!0&&(J===!0||b!==E)){const sn=b===E&&Z.id===T;pe.setState(Z,b,sn)}let lt=!1;Z.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Lt.state.version||He.outputColorSpace!==Re||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==Te||Z.fog===!0&&He.fog!==le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==We||He.morphTargets!==Ne||He.morphNormals!==ot||He.morphColors!==_t||He.toneMapping!==kt||He.morphTargetsCount!==St)&&(lt=!0):(lt=!0,He.__version=Z.version);let xn=He.currentProgram;lt===!0&&(xn=Xo(Z,V,q));let zs=!1,vn=!1,Br=!1;const Dt=xn.getUniforms(),In=He.uniforms;if(x.useProgram(xn.program)&&(zs=!0,vn=!0,Br=!0),Z.id!==T&&(T=Z.id,vn=!0),zs||E!==b){x.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Dt.setValue(U,"projectionMatrix",b.projectionMatrix),Dt.setValue(U,"viewMatrix",b.matrixWorldInverse);const hn=Dt.map.cameraPosition;hn!==void 0&&hn.setValue(U,_e.setFromMatrixPosition(b.matrixWorld)),Ue.logarithmicDepthBuffer&&Dt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Dt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,vn=!0,Br=!0)}if(q.isSkinnedMesh){Dt.setOptional(U,q,"bindMatrix"),Dt.setOptional(U,q,"bindMatrixInverse");const sn=q.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Dt.setValue(U,"boneTexture",sn.boneTexture,Y))}q.isBatchedMesh&&(Dt.setOptional(U,q,"batchingTexture"),Dt.setValue(U,"batchingTexture",q._matricesTexture,Y),Dt.setOptional(U,q,"batchingIdTexture"),Dt.setValue(U,"batchingIdTexture",q._indirectTexture,Y),Dt.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Dt.setValue(U,"batchingColorTexture",q._colorsTexture,Y));const zn=$.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ue.update(q,$,xn),(vn||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,Dt.setValue(U,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(In.envMap.value=Te,In.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(In.envMapIntensity.value=V.environmentIntensity),vn&&(Dt.setValue(U,"toneMappingExposure",M.toneMappingExposure),He.needsLights&&hg(In,Br),le&&Z.fog===!0&&oe.refreshFogUniforms(In,le),oe.refreshMaterialUniforms(In,Z,X,te,p.state.transmissionRenderTarget[b.id]),Xa.upload(U,Kd(He),In,Y)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Xa.upload(U,Kd(He),In,Y),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Dt.setValue(U,"center",q.center),Dt.setValue(U,"modelViewMatrix",q.modelViewMatrix),Dt.setValue(U,"normalMatrix",q.normalMatrix),Dt.setValue(U,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const sn=Z.uniformsGroups;for(let hn=0,Fc=sn.length;hn<Fc;hn++){const es=sn[hn];Qe.update(es,xn),Qe.bind(es,xn)}}return xn}function hg(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function pg(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(b,V,$){const Z=L.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),L.get(b.texture).__webglTexture=V,L.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){const $=L.get(b);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};const mg=U.createFramebuffer();this.setRenderTarget=function(b,V=0,$=0){z=b,C=V,D=$;let Z=!0,q=null,le=!1,ve=!1;if(b){const Te=L.get(b);if(Te.__useDefaultFramebuffer!==void 0)x.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Te.__webglFramebuffer===void 0)Y.setupRenderTarget(b);else if(Te.__hasExternalTextures)Y.rebindTextures(b,L.get(b.texture).__webglTexture,L.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ne=b.depthTexture;if(Te.__boundDepthTexture!==Ne){if(Ne!==null&&L.has(Ne)&&(b.width!==Ne.image.width||b.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ve=!0);const We=L.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[V])?q=We[V][$]:q=We[V],le=!0):b.samples>0&&Y.useMultisampledRTT(b)===!1?q=L.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[$]:q=We,k.copy(b.viewport),F.copy(b.scissor),w=b.scissorTest}else k.copy(ne).multiplyScalar(X).floor(),F.copy(ye).multiplyScalar(X).floor(),w=ze;if($!==0&&(q=mg),x.bindFramebuffer(U.FRAMEBUFFER,q)&&Z&&x.drawBuffers(b,q),x.viewport(k),x.scissor(F),x.setScissorTest(w),le){const Te=L.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Te.__webglTexture,$)}else if(ve){const Te=V;for(let Ge=0;Ge<b.textures.length;Ge++){const We=L.get(b.textures[Ge]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ge,We.__webglTexture,$,Te)}}else if(b!==null&&$!==0){const Te=L.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,$)}T=-1},this.readRenderTargetPixels=function(b,V,$,Z,q,le,ve,Re=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=L.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){x.bindFramebuffer(U.FRAMEBUFFER,Te);try{const Ge=b.textures[Re],We=Ge.format,Ne=Ge.type;if(!Ue.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-Z&&$>=0&&$<=b.height-q&&(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re),U.readPixels(V,$,Z,q,De.convert(We),De.convert(Ne),le))}finally{const Ge=z!==null?L.get(z).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,V,$,Z,q,le,ve,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=L.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te)if(V>=0&&V<=b.width-Z&&$>=0&&$<=b.height-q){x.bindFramebuffer(U.FRAMEBUFFER,Te);const Ge=b.textures[Re],We=Ge.format,Ne=Ge.type;if(!Ue.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re),U.readPixels(V,$,Z,q,De.convert(We),De.convert(Ne),0);const _t=z!==null?L.get(z).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,_t);const kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ax(U,kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.deleteBuffer(ot),U.deleteSync(kt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,$=0){const Z=Math.pow(2,-$),q=Math.floor(b.image.width*Z),le=Math.floor(b.image.height*Z),ve=V!==null?V.x:0,Re=V!==null?V.y:0;Y.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,ve,Re,q,le),x.unbindTexture()};const gg=U.createFramebuffer(),xg=U.createFramebuffer();this.copyTextureToTexture=function(b,V,$=null,Z=null,q=0,le=null){le===null&&(q!==0?(Co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=q,q=0):le=0);let ve,Re,Te,Ge,We,Ne,ot,_t,kt;const Rt=b.isCompressedTexture?b.mipmaps[le]:b.image;if($!==null)ve=$.max.x-$.min.x,Re=$.max.y-$.min.y,Te=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,We=$.min.y,Ne=$.isBox3?$.min.z:0;else{const zn=Math.pow(2,-q);ve=Math.floor(Rt.width*zn),Re=Math.floor(Rt.height*zn),b.isDataArrayTexture?Te=Rt.depth:b.isData3DTexture?Te=Math.floor(Rt.depth*zn):Te=1,Ge=0,We=0,Ne=0}Z!==null?(ot=Z.x,_t=Z.y,kt=Z.z):(ot=0,_t=0,kt=0);const St=De.convert(V.format),He=De.convert(V.type);let Lt;V.isData3DTexture?(Y.setTexture3D(V,0),Lt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Y.setTexture2DArray(V,0),Lt=U.TEXTURE_2D_ARRAY):(Y.setTexture2D(V,0),Lt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);const lt=U.getParameter(U.UNPACK_ROW_LENGTH),xn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),zs=U.getParameter(U.UNPACK_SKIP_PIXELS),vn=U.getParameter(U.UNPACK_SKIP_ROWS),Br=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Rt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ne);const Dt=b.isDataArrayTexture||b.isData3DTexture,In=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){const zn=L.get(b),sn=L.get(V),hn=L.get(zn.__renderTarget),Fc=L.get(sn.__renderTarget);x.bindFramebuffer(U.READ_FRAMEBUFFER,hn.__webglFramebuffer),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fc.__webglFramebuffer);for(let es=0;es<Te;es++)Dt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,L.get(b).__webglTexture,q,Ne+es),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,L.get(V).__webglTexture,le,kt+es)),U.blitFramebuffer(Ge,We,ve,Re,ot,_t,ve,Re,U.DEPTH_BUFFER_BIT,U.NEAREST);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||L.has(b)){const zn=L.get(b),sn=L.get(V);x.bindFramebuffer(U.READ_FRAMEBUFFER,gg),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,xg);for(let hn=0;hn<Te;hn++)Dt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zn.__webglTexture,q,Ne+hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zn.__webglTexture,q),In?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,sn.__webglTexture,le,kt+hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,sn.__webglTexture,le),q!==0?U.blitFramebuffer(Ge,We,ve,Re,ot,_t,ve,Re,U.COLOR_BUFFER_BIT,U.NEAREST):In?U.copyTexSubImage3D(Lt,le,ot,_t,kt+hn,Ge,We,ve,Re):U.copyTexSubImage2D(Lt,le,ot,_t,Ge,We,ve,Re);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else In?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Lt,le,ot,_t,kt,ve,Re,Te,St,He,Rt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,le,ot,_t,kt,ve,Re,Te,St,Rt.data):U.texSubImage3D(Lt,le,ot,_t,kt,ve,Re,Te,St,He,Rt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,le,ot,_t,ve,Re,St,He,Rt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,le,ot,_t,Rt.width,Rt.height,St,Rt.data):U.texSubImage2D(U.TEXTURE_2D,le,ot,_t,ve,Re,St,He,Rt);U.pixelStorei(U.UNPACK_ROW_LENGTH,lt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zs),U.pixelStorei(U.UNPACK_SKIP_ROWS,vn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Br),le===0&&V.generateMipmaps&&U.generateMipmap(Lt),x.unbindTexture()},this.initRenderTarget=function(b){L.get(b).__webglFramebuffer===void 0&&Y.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Y.setTextureCube(b,0):b.isData3DTexture?Y.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Y.setTexture2DArray(b,0):Y.setTexture2D(b,0),x.unbindTexture()},this.resetState=function(){C=0,D=0,z=null,x.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const sh=new Ji,_a=new H;class Md extends ov{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ct(e,3)),this.setAttribute("uv",new ct(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new bu(t,6,1);return this.setAttribute("instanceStart",new hi(i,3,0)),this.setAttribute("instanceEnd",new hi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new bu(t,6,1);return this.setAttribute("instanceColorStart",new hi(i,3,0)),this.setAttribute("instanceColorEnd",new hi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new iv(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),sh.setFromBufferAttribute(t),this.boundingBox.union(sh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)_a.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(_a)),_a.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_a));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ie(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};gn.line={uniforms:Pr.merge([ge.common,ge.fog,ge.line]),vertexShader:`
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
		`};class ym extends un{constructor(e){super({type:"LineMaterial",uniforms:Pr.clone(gn.line.uniforms),vertexShader:gn.line.vertexShader,fragmentShader:gn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const xl=new At,rh=new H,oh=new H,$t=new At,Zt=new At,si=new At,vl=new H,_l=new It,jt=new fv,ah=new H,Ma=new Ji,Sa=new Ur,ri=new At;let li,Es;function ch(n,e,t){return ri.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),ri.multiplyScalar(1/ri.w),ri.x=Es/t.width,ri.y=Es/t.height,ri.applyMatrix4(n.projectionMatrixInverse),ri.multiplyScalar(1/ri.w),Math.abs(Math.max(ri.x,ri.y))}function jy(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){jt.start.fromBufferAttribute(s,a),jt.end.fromBufferAttribute(r,a),jt.applyMatrix4(t);const l=new H,d=new H;li.distanceSqToSegment(jt.start,jt.end,d,l),d.distanceTo(l)<Es*.5&&e.push({point:d,pointOnLine:l,distance:li.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Jy(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,d=Math.min(a.instanceCount,c.count),f=-e.near;li.at(1,si),si.w=1,si.applyMatrix4(e.matrixWorldInverse),si.applyMatrix4(i),si.multiplyScalar(1/si.w),si.x*=r.x/2,si.y*=r.y/2,si.z=0,vl.copy(si),_l.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,h=d;u<h;u++){if($t.fromBufferAttribute(c,u),Zt.fromBufferAttribute(l,u),$t.w=1,Zt.w=1,$t.applyMatrix4(_l),Zt.applyMatrix4(_l),$t.z>f&&Zt.z>f)continue;if($t.z>f){const S=$t.z-Zt.z,M=($t.z-f)/S;$t.lerp(Zt,M)}else if(Zt.z>f){const S=Zt.z-$t.z,M=(Zt.z-f)/S;Zt.lerp($t,M)}$t.applyMatrix4(i),Zt.applyMatrix4(i),$t.multiplyScalar(1/$t.w),Zt.multiplyScalar(1/Zt.w),$t.x*=r.x/2,$t.y*=r.y/2,Zt.x*=r.x/2,Zt.y*=r.y/2,jt.start.copy($t),jt.start.z=0,jt.end.copy(Zt),jt.end.z=0;const v=jt.closestPointToPointParameter(vl,!0);jt.at(v,ah);const g=Tx.lerp($t.z,Zt.z,v),p=g>=-1&&g<=1,y=vl.distanceTo(ah)<Es*.5;if(p&&y){jt.start.fromBufferAttribute(c,u),jt.end.fromBufferAttribute(l,u),jt.start.applyMatrix4(o),jt.end.applyMatrix4(o);const S=new H,M=new H;li.distanceSqToSegment(jt.start,jt.end,M,S),t.push({point:M,pointOnLine:S,distance:li.origin.distanceTo(M),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Em extends Nt{constructor(e=new Md,t=new ym({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)rh.fromBufferAttribute(t,o),oh.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+rh.distanceTo(oh);const r=new bu(s,2,1);return e.setAttribute("instanceDistanceStart",new hi(r,1,0)),e.setAttribute("instanceDistanceEnd",new hi(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;li=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;Es=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Sa.copy(a.boundingSphere).applyMatrix4(o);let l;if(i)l=Es*.5;else{const f=Math.max(s.near,Sa.distanceToPoint(li.origin));l=ch(s,f,c.resolution)}if(Sa.radius+=l,li.intersectsSphere(Sa)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ma.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=Es*.5;else{const f=Math.max(s.near,Ma.distanceToPoint(li.origin));d=ch(s,f,c.resolution)}Ma.expandByScalar(d),li.intersectsBox(Ma)!==!1&&(i?jy(this,t):Jy(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(xl),this.material.uniforms.resolution.value.set(xl.z,xl.w))}}const Tm=[];function ht(n,e,t={}){const i=new ym({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1,alphaToCoverage:!0});return i.userData.baseWidth=e,Tm.push(i),i}function bm(n){return n.attributes.position.array}function go(n,e){const t=new Md,i=bm(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new Em(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Jt(n,e){const t=new Md;t.setPositions(n);const i=new Em(t,e);return i.frustumCulled=!1,i}function Sd(n,e){const t=bm(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function Zr(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function Am(n,e,t=1){for(const i of Tm)i.resolution.set(n,e),i.linewidth=i.userData.baseWidth*t}const Qy=["mines","scanner","shield","caltrops"],Rc=["mines","caltrops","scanner","shield"],eE=3,Rm=90,tE=60,nE=3600,iE=1.6,Cm=2.2,wm=3,sE=2,Pm=120,rE=2.2,oE=1800,aE=2,cE=5,lE=.97,uE=1,dE=1800,fE=90,hE=90,pE=1,mE=3,gE=1200,xE=6,vE=2,lh=5.5;function _E(n){return n==="mines"?eE:n==="caltrops"?sE:n==="scanner"?uE:n==="shield"?pE:0}function ME(n){return n==="mines"?Rm:n==="caltrops"?Pm:0}function Lr(n){return{id:n,charges:_E(n),cooldownUntil:0}}const Lm=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function Dm(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const he=.3,Cc={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},SE={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},yE={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function yd(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function Ed(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function Td(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Vt(n,e,t,i){return Ed(n,e,t,i)?n.cells[Td(n,e,t,i)]:null}function Cs(n,e,t,i,s){Ed(n,e,t,i)&&(n.cells[Td(n,e,t,i)]=s,n.rev++)}function bd(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function xt(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=yd({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let c=0;c<i;c++){const l=yE[a[c]??"."];l&&(s.cells[Td(s,c,r,o)]={type:l,hp:Cc[l]})}}return s.rev=1,s}function Bn(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function Ad(n,e){return{hull:Bn(n,"hull")+Bn(e,"hull"),core:Bn(n,"core"),tread:Bn(n,"tread"),gun:Bn(e,"gun"),engine:Bn(n,"engine")}}function Ml(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function dc(n){if(n.systems)return n.systems;const e=Ml(Bn(n.hull,"tread"),n.maxHp.tread),t=Ml(Bn(n.hull,"engine"),n.maxHp.engine),i=Ml(Bn(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function EE(n){return Math.max(0,Math.min(1,n))}function TE(n){return Math.max(0,Math.min(1,n))}function bE(n){return .3+.7*Math.max(0,Math.min(1,n))}function AE(n){return .4+.6*Math.max(0,Math.min(1,n))}function RE(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const Ti=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),Cu=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],wu=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],Im=-.09,zm=1.05,CE=1.4,Ei=(n,e,t)=>n<e?e:n>t?t:n;function km(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=SE[o.type]);const i=90/Math.sqrt(t),s=bd(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*Ei(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function cr(n,e,t,i,s=0,r=n===0){const o=xt(Cu),a=xt(wu);return{id:n,team:s,hull:o,turret:a,hullBlueprint:xt(Cu),turretBlueprint:xt(wu),x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:km(o,a),maxHp:Ad(o,a),turretPivot:{x:0,y:o.size.y*he,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r,variant:"player"}}const wE=Cu,PE=wu,LE=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],DE=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function Rd(n,e,t,i,s,r=1,o=!1){const a=e==="slow"?wE:LE,c=e==="slow"?PE:DE,l=xt(a),d=xt(c),f=km(l,d),u=e==="super",h=u?1.8:1;return f.topSpeed*=h,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:n,team:r,hull:l,turret:d,hullBlueprint:xt(a),turretBlueprint:xt(c),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:Ad(l,d),turretPivot:{x:0,y:l.size.y*he,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:u,human:o,variant:e}}function Um(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function wc(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function Hr(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),c=e[0]*o+r*a,l=-e[0]*a+r*o;return Um(n,[c+n.turretPivot.x,s+n.turretPivot.y,l+n.turretPivot.z])}function Nm(n,e){const t=wc(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),c=i*o-r*a,l=i*a+r*o,d=Math.cos(n.gunPitch),f=Math.sin(n.gunPitch);return[c,s*d-l*f,s*f+l*d]}function Pu(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function Fm(n,e,t,i){const s=dc(n),r=Ei(e.throttle,-1,1)*n.stats.topSpeed*EE(s.drive),o=n.stats.accel*bE(s.drive)*t;n.speed+=Ei(r-n.speed,-o,o),n.heading+=Ei(e.turn,-1,1)*n.stats.turnRate*TE(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=Ei(n.x,-a,a),n.z=Ei(n.z,-a,a),n.turretYaw+=Ei(e.turretYaw,-1,1)*n.stats.turretSlew*AE(s.weapon)*t,n.gunPitch=Ei(n.gunPitch+Ei(e.gunPitch,-1,1)*CE*t,Im,zm)}const uh=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],dh=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function Hm(n,e,t,i,s){const r=xt(uh),o=xt(dh);return{id:n,team:e,hull:r,turret:o,hullBlueprint:xt(uh),turretBlueprint:xt(dh),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:Ad(r,o),turretPivot:{x:0,y:r.size.y*he,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const vr=17,Sl=5;function IE(n,e,t){const i=(vr-1)/2;for(let s=0;s<vr;s++)for(let r=0;r<vr;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&Cs(n,r,e,s,{type:"hull",hp:Cc.hull})}}function zE(){const n=yd({x:vr,y:40,z:vr}),e=Math.floor((vr-Sl)/2);for(let t=e;t<e+Sl;t++)for(let i=e;i<e+Sl;i++)for(let s=0;s<=18;s++)Cs(n,i,s,t,{type:"hull",hp:Cc.hull});for(let t=14;t<40;t++){const i=(t-14)/25;IE(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function kE(n){return zE()}const Om=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],UE=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],NE=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],FE=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],HE=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],OE=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),BE=Array.from({length:12},()=>Array(40).fill("HHH")),GE=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],VE=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],WE=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],XE=[["HH.","HHH",".HH"],["HH.",".H.","..."]],qE=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],YE=[["H"],["H"],["H"],["G"]],KE=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]],$E=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),ZE=Array.from({length:12},()=>Array(60).fill("HHH")),jE=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),JE=Array.from({length:12},()=>Array(100).fill("HHH"));function QE(n){switch(n){case"mazeWallX":return xt($E);case"mazeWallZ":return xt(ZE);case"mazeWallX30":return xt(jE);case"mazeWallZ30":return xt(JE);case"wall":return xt(UE);case"wallZ":return xt(NE);case"wallLong":return xt(FE);case"wallZLong":return xt(HE);case"baseWallX":return xt(OE);case"baseWallZ":return xt(BE);case"bunker":return xt(GE);case"tower":return xt(VE);case"depot":return xt(WE);case"rocks":return xt(XE);case"scan":return xt(qE);case"beacon":return xt(KE);case"pylon":return xt(YE);case"pine":return kE()}}function Bt(n,e,t,i,s,r=!1){return{id:n,kind:e,grid:QE(e),x:t,z:i,owner:s,indestructible:r}}[Bt(100,"wall",-20,-35),Bt(101,"wall",35,55),Bt(102,"bunker",-55,40),Bt(103,"tower",70,-70),Bt(104,"depot",15,-55),Bt(105,"scan",-40,-80),Bt(106,"pylon",-6,70),Bt(107,"pylon",6,70),...Om.map((n,e)=>Bt(200+e,n.kind,n.x,n.z))];function Bm(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Vt(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const e1=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function qa(n,e,t,i=1/0){if(e.length===0){const f=[];for(let u=0;u<n.size.z;u++)for(let h=0;h<n.size.y;h++)for(let m=0;m<n.size.x;m++){const v=Vt(n,m,h,u);v&&(f.length<i&&(f.push([m,h,u]),t&&t.push(v.type)),Cs(n,m,h,u,null))}return f}const s=n.size.x,r=n.size.y,o=n.size.z,a=new Uint8Array(s*r*o),c=(f,u,h)=>f+u*s+h*s*r,l=[];for(const f of e){const u=f[0],h=f[1],m=f[2];if(u<0||h<0||m<0||u>=s||h>=r||m>=o)continue;const v=c(u,h,m);a[v]||(a[v]=1,l.push(v))}for(;l.length;){const f=l.pop(),u=f%s,h=Math.floor(f/s)%r,m=Math.floor(f/(s*r));for(const v of e1){const g=u+v[0],p=h+v[1],y=m+v[2];if(g<0||p<0||y<0||g>=s||p>=r||y>=o)continue;const S=c(g,p,y);a[S]||!n.cells[S]||(a[S]=1,l.push(S))}}const d=[];for(let f=0;f<o;f++)for(let u=0;u<r;u++)for(let h=0;h<s;h++){const m=c(h,u,f);!n.cells[m]||a[m]||(d.length<i&&(d.push([h,u,f]),t&&t.push(n.cells[m].type)),Cs(n,h,u,f,null))}return d}function wo(n,e,t,i,s=!1){const r=he,o=[e[0]/r+n.size.x/2,e[1]/r,e[2]/r+n.size.z/2],a=[t[0]/r,t[1]/r,t[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let c=0,l=i;for(let p=0;p<3;p++){const S=p===0?n.size.x:p===1?n.size.y:n.size.z;if(Math.abs(a[p])<1e-12){if(o[p]<0||o[p]>S)return[];continue}let M=(0-o[p])/a[p],A=(S-o[p])/a[p];if(M>A&&([M,A]=[A,M]),M>c&&(c=M),A<l&&(l=A),c>l)return[]}if(l<0)return[];const d=Math.min(i,l),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],h=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],m=[0,1,2].map(p=>a[p]===0?1/0:((u[p]>0?f[p]+1:f[p])-o[p])/a[p]),v=[];let g=0;for(let p=0;p<1024&&!(g>d||Ed(n,f[0],f[1],f[2])&&Vt(n,f[0],f[1],f[2])&&(v.push({cell:[f[0],f[1],f[2]],t:g}),s));p++){const y=m[0]<=m[1]?m[0]<=m[2]?0:2:m[1]<=m[2]?1:2;g=m[y],f[y]+=u[y],m[y]+=h[y]}return v}const Gm=120,Vm=.9,t1=6,n1=1,Wm=2.5,Xm=3,qm=400,i1=72,Ya=4096,fc=36e3,Ym=7200,s1=45,r1={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},Km=7,o1=6,yl=4,Ts=9,Po=6.5,a1=7,fh=100,hh=12,c1=6,l1=2400,u1=3,d1=8,$m=600,f1=8,h1=8,p1=180,m1=60,g1=5;function Lu(n){const e=Math.max(0,Math.min(n,g1));return p1+e*m1}const x1=30,Zm=150,v1=300,Du=180,_1=120;function ms(n,e){const t=e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id;return e.alive&&n.tick-e.spawnTick>=_1&&!t}function Cd(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function jm(n,e,t=Du){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function ws(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(c=>!c))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(wo(o.grid,a,r,s,!0).length)return!1}return!0}function M1(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(d=>!d))continue;const c=[e[0]-a.x,e[1],e[2]-a.z],l=wo(a.grid,c,t,r,!0);l.length&&l[0].t<r&&(r=l[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const c of["hull","turret"]){const l=c==="hull"?a.hull:a.turret,d=c==="hull"?wc:Nm,f=d(a,e),u=S1(d(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),f),h=wo(l,f,u,r,!0);h.length&&h[0].t<r&&(r=h[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const S1=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function jr(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function Jm(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>Du&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const c=a.source==="gunfire"||a.source==="ping"?Du:v1;n.tick-a.tick>c&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!ms(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=x1?jr(n,s,o,"proximity"):i&&a<=Zm&&ws(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&jr(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!ms(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;jr(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],c=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*c,a[1]-s.dir[1]*c,a[2]-s.dir[2]*c)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),Cd(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&ms(n,o)&&jr(n,r,o,"ping");if(n.tick%hE===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=n.mode==="tdm"?n.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of n.tanks)if(ms(n,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>fE))for(const c of o)c.id===a.id||!t(c,a)||jr(n,c,a,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function Qm(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=t.stages[0],s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=1+n.rng.next()*6,c=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),l=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let d=!0;for(const f of n.structures){if(!f.grid.cells.some(m=>m))continue;const u=f.grid.size.x*he/2+2.5,h=f.grid.size.z*he/2+2.5;if(Math.abs(c-f.x)<u&&Math.abs(l-f.z)<h){d=!1;break}}if(d&&!n.tanks.some(f=>f.alive&&Math.hypot(f.x-c,f.z-l)<4))return{x:c,z:l,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const e0=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function t0(n){let e=null,t=-1/0;for(const s of n.spawns){let r=!0;for(const a of n.structures){if(!a.grid.cells.some(d=>d))continue;const c=a.grid.size.x*he/2+3,l=a.grid.size.z*he/2+3;if(Math.abs(s.x-a.x)<c&&Math.abs(s.z-a.z)<l){r=!1;break}}if(!r)continue;for(const a of n.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of n.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of n.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>t&&(t=o,e={x:s.x,z:s.z,heading:s.heading})}const i=n.spawns[0]??{x:0,z:0,heading:0};return e??i}function Li(n,e){if(e.untilTick!==void 0&&n.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function y1(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],c=n.az-e[2],l=(a*r-c*s)/o,d=(a*t[2]-c*t[0])/o;return l<0||l>i||d<0||d>1?null:l}function E1(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const c=n.ax+s*a,l=n.az+r*a,d=e-c,f=t-l,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const h=(i-u)/u;return{x:d*h,z:f*h}}const Zi={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function Pc(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const at=(n,e,t)=>n<e?e:n>t?t:n,co=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Xi=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},wt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ka=n=>n.id*37%9-4,Qn=2.4,gs=24,oi=Math.ceil(380/gs),ph=new WeakMap;function No(n){const e=ph.get(n);if(e&&e.tick===n.tick)return e.list;const t=n.structures.filter(i=>i.grid.cells.some(s=>s));return ph.set(n,{tick:n.tick,list:t}),t}const mh=new WeakMap;function T1(n){const e=mh.get(n);if(e&&e.tick===n.tick)return e.buckets;const t=Array.from({length:oi*oi},()=>[]);for(const i of No(n)){const s=i.grid.size.x*he/2+Qn,r=i.grid.size.z*he/2+Qn,o=at(Math.floor((i.x-s+190)/gs),0,oi-1),a=at(Math.floor((i.x+s+190)/gs),0,oi-1),c=at(Math.floor((i.z-r+190)/gs),0,oi-1),l=at(Math.floor((i.z+r+190)/gs),0,oi-1);for(let d=c;d<=l;d++)for(let f=o;f<=a;f++)t[d*oi+f].push(i)}return mh.set(n,{tick:n.tick,buckets:t}),t}function wd(n,e,t,i,s){if(Math.abs(t)>n.arenaHalf-s||Math.abs(i)>n.arenaHalf-s)return!0;const r=s===Qn?T1(n)[at(Math.floor((i+190)/gs),0,oi-1)*oi+at(Math.floor((t+190)/gs),0,oi-1)]:e;for(const o of r){const a=o.grid.size.x*he/2+s,c=o.grid.size.z*he/2+s;if(Math.abs(t-o.x)<a&&Math.abs(i-o.z)<c)return!0}return!1}function n0(n,e,t,i=Qn){return wd(n,No(n),e,t,i)}function Ps(n,e,t,i=Qn,s=No(n)){const r=wt(e,t),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const c=a/o;if(wd(n,s,e.x+(t.x-e.x)*c,e.z+(t.z-e.z)*c,i))return!1}return!0}function b1(n,e,t,i){const s=i.x-t.x,r=i.z-t.z,o=Math.hypot(s,r);if(o<.001)return i;const a=Ka(e)*1.1,c={x:i.x+-r/o*a,z:i.z+s/o*a};return Ps(n,t,c)?c:i}function A1(n,e){let t=0;for(const i of n.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=Xi(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(t+=a>0?-.35:.35)}return at(t,-.5,.5)}function gh(n,e,t,i,s){const r=co(e,t),o=No(n);if(Ps(n,e,t,Qn,o)){const d=Xi(r+A1(n,e)-e.heading);s.turn=Math.abs(d)<.025?0:at(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const c=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of c){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(wd(n,o,u.x,u.z,Qn)||!Ps(n,e,u,Qn,o))continue;const h=Math.abs(d)*1.4-Math.cos(Xi(f-r))*.5;(!a||h<a.score)&&(a={angle:f,score:h})}if(!a){const d=Xi(r+Math.PI-e.heading);s.turn=at(d*1.6,-1,1),s.throttle=-.35;return}const l=Xi(a.angle-e.heading);s.turn=Math.abs(l)<.025?0:at(l*1.6,-1,1),s.throttle=Math.abs(l)>1.1?Math.min(i*.7,.2):i*.75}function R1(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const h=n.tanks.find(g=>g.id===f);if(!h||!ms(n,h))continue;const m=wt(e,h)<=Zm&&ws(n,[e.x,1.2,e.z],[h.x,1.2,h.z]),v=m?wt(e,h):wt(e,u);t.kind==="turret"&&v>Zi.turret.range[1]||s.push({id:f,k:u,target:h,visual:m,distance:v})}const r=s.find(f=>f.id===t.targetId),o=s.filter(f=>f.visual),a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const c=new Set(jm(n,e.id));if(c.size>1){t.debug.outnumbered=!0;const f=s.filter(m=>c.has(m.id)),u=f.filter(m=>m.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(m=>m.id===r.id)){const m=[...u].sort((g,p)=>g.distance-p.distance)[0],v=n.tick-t.lastTargetSwitchTick<60;return!m||v||m.distance+12>=r.distance?r:m}const h=[...u.length?u:f].sort((m,v)=>m.distance-v.distance)[0];if(h)return h}t.debug.outnumbered=!1;const l=f=>n.tanks.find(u=>u.id===f)?.human===!0;if(t.playerTracker){const f=s.find(u=>l(u.id));if(f)return f}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(f=>!l(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const Tn=4,bn=-190,it=Math.ceil((190-bn)/Tn),xh=new WeakMap;function C1(n){const e=xh.get(n);if(e&&n.tick-e.tick<60)return e.blocked;const t=new Uint8Array(it*it),i=No(n),s=n.arenaHalf-Qn;for(let r=0;r<it;r++){const o=bn+(r+.5)*Tn,a=Math.abs(o)>s;for(let c=0;c<it;c++){const l=bn+(c+.5)*Tn;(a||Math.abs(l)>s)&&(t[r*it+c]=1)}}for(const r of i){const o=r.grid.size.x*he/2+Qn,a=r.grid.size.z*he/2+Qn,c=at(Math.floor((r.x-o-bn)/Tn),0,it-1),l=at(Math.floor((r.x+o-bn)/Tn),0,it-1),d=at(Math.floor((r.z-a-bn)/Tn),0,it-1),f=at(Math.floor((r.z+a-bn)/Tn),0,it-1);for(let u=d;u<=f;u++){const h=bn+(u+.5)*Tn;if(!(Math.abs(h-r.z)>=a))for(let m=c;m<=l;m++){const v=bn+(m+.5)*Tn;Math.abs(v-r.x)<o&&(t[u*it+m]=1)}}}return xh.set(n,{tick:n.tick,blocked:t}),t}function vh(n,e){const t=at(Math.floor((n-bn)/Tn),0,it-1);return at(Math.floor((e-bn)/Tn),0,it-1)*it+t}function _h(n,e){if(!n[e])return e;const t=e%it,i=Math.floor(e/it);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=t+o,c=i+r;if(a<0||c<0||a>=it||c>=it)continue;const l=c*it+a;if(!n[l])return l}return null}const w1=new Float32Array(it*it),P1=new Float32Array(it*it),L1=new Int32Array(it*it),D1=new Uint8Array(it*it);let I1=[];function z1(n,e,t){const i=C1(n),s=_h(i,vh(e.x,e.z)),r=_h(i,vh(t.x,t.z));if(s===null||r===null)return[];if(s===r)return[t];const o=w1.fill(1/0),a=P1.fill(1/0),c=L1.fill(-1),l=D1.fill(0),d=I1;d.length=0;const f=r%it,u=Math.floor(r/it),h=p=>{const y=Math.abs(p%it-f),S=Math.abs(Math.floor(p/it)-u);return Math.max(y,S)+.4142*Math.min(y,S)},m=p=>{d.push(p);let y=d.length-1;for(;y>0;){const S=y-1>>1;if(a[d[S]]<=a[d[y]])break;[d[S],d[y]]=[d[y],d[S]],y=S}},v=()=>{const p=d[0],y=d.pop();if(d.length){d[0]=y;let S=0;for(;;){const M=S*2+1,A=M+1;let C=S;if(M<d.length&&a[d[M]]<a[d[C]]&&(C=M),A<d.length&&a[d[A]]<a[d[C]]&&(C=A),C===S)break;[d[S],d[C]]=[d[C],d[S]],S=C}}return p};o[s]=0,a[s]=h(s),m(s);let g=0;for(;d.length&&g++<18e3;){const p=v();if(l[p])continue;if(l[p]=1,p===r){const M=[];for(let z=p;z!==-1;z=c[z])M.push(z);M.reverse();const A=M.map(z=>({x:bn+(z%it+.5)*Tn,z:bn+(Math.floor(z/it)+.5)*Tn})),C=[];let D=0;for(;D<A.length-1;){let z=D+1;const T=Math.min(A.length-1,D+12);for(let E=T;E>D;E--)if(Ps(n,A[D],A[E])){z=E;break}C.push(A[z]),D=z}return C}const y=p%it,S=Math.floor(p/it);for(let M=-1;M<=1;M++)for(let A=-1;A<=1;A++){if(A===0&&M===0)continue;const C=y+A,D=S+M;if(C<0||D<0||C>=it||D>=it)continue;const z=D*it+C;if(i[z]||l[z]||A!==0&&M!==0&&(i[S*it+C]||i[D*it+y]))continue;const T=A!==0&&M!==0?1.4142:1;o[p]+T>=o[z]||(c[z]=p,o[z]=o[p]+T,a[z]=o[z]+h(z),m(z))}}return[]}function k1(n,e,t,i,s,r){if((!t.path.length||n.tick-t.pathTick>15)&&Ps(n,e,i)){t.path=[],t.pathGoal=null,gh(n,e,i,s,r);return}for((!t.pathGoal||wt(t.pathGoal,i)>4||n.tick-t.pathTick>120)&&(t.path=z1(n,e,i),t.pathGoal={x:i.x,z:i.z},t.pathTick=n.tick);t.path.length&&wt(e,t.path[0])<2.5;)t.path.shift();gh(n,e,b1(n,e,e,t.path[0]??i),s,r)}function Iu(n,e){let t={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=n.rng.next()*Math.PI*2,r=45+n.rng.next()*65;if(t={x:at(e.x+Math.sin(s)*r,-190,190),z:at(e.z+Math.cos(s)*r,-190,190)},!n0(n,t.x,t.z)&&Ps(n,e,t))break}return t}function U1(n,e){let t={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=n.rng.next()*Math.PI*2,r=18+n.rng.next()*22;if(t={x:at(e.x+Math.sin(s)*r,-190,190),z:at(e.z+Math.cos(s)*r,-190,190)},!n0(n,t.x,t.z))break}return t}function N1(n){const e=n.kind==="pine",t=(e?1.5:n.grid.size.x*he)/2+2.2,i=(e?1.5:n.grid.size.z*he)/2+2.2,s=at(Math.ceil(n.grid.size.x*he/4),2,4),r=at(Math.ceil(n.grid.size.z*he/4),2,4),o=[];for(let a=0;a<=s;a++){const c=-t+2*t*a/s;o.push({x:n.x+c,z:n.z-i},{x:n.x+c,z:n.z+i})}for(let a=1;a<r;a++){const c=-i+2*i*a/r;o.push({x:n.x-t,z:n.z+c},{x:n.x+t,z:n.z+c})}return o.map(a=>({x:at(a.x,-190,190),z:at(a.z,-190,190)}))}function i0(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*he/2+1.7,r=i.grid.size.z*he/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function Mh(n,e,t){return!ws(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function F1(n,e,t){for(const[i,s]of n.brains){if(i===e.id||s.coverStructureId!==t)continue;const r=n.tanks.find(o=>o.id===i);if(r?.alive&&(n.mode!=="tdm"||r.team===e.team))return!0}return!1}function H1(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,c=1/0;for(const l of n.structures)if(!(!l.grid.cells.some(d=>d)||wt(e,l)>55||F1(n,e,l.id)))for(const d of N1(l)){const f=wt(e,d),u=wt(t,d);if(f>45||u<i[0]-15||u>i[1]+15||i0(n,d,l.id)||!ws(n,[d.x,1.2,d.z],[t.x,.45,t.z])||!Mh(n,d,t))continue;const h=o.filter(v=>Mh(n,d,v)).length,m=f+Math.abs(u-r)*.7-h*4;m<c&&(c=m,a={x:d.x,z:d.z,structureId:l.id})}return a}function O1(n,e,t){const s=Zi[e.kind].turretShotChance*(n.tanks.find(r=>r.id===t)?.human?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function Sh(n,e,t){return n.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(wt(e,t)*24)))}function B1(n){const{x:e,y:t,z:i}=n.grid.size;for(let s=0;s<t;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Vt(n.grid,o,s,r))return{x:n.x+(o-e/2+.5)*he,z:n.z+(r-i/2+.5)*he,y:(s+.5)*he};return{x:n.x,z:n.z,y:1.2}}function G1(n,e){if(n.mode!=="tdm"||e.team<0||e.team>1)return null;const t=n.teamOrders.get(e.team);if(t?.order==="follow"){const c=n.tanks.find(l=>l.id===t.sourceId&&l.alive);if(c){const l=Ka(e)*1.4,d=9;return{x:at(c.x-Math.sin(c.heading)*d+Math.cos(c.heading)*l,-190,190),z:at(c.z-Math.cos(c.heading)*d-Math.sin(c.heading)*l,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(t?.order==="defend"){const c=n.bases.find(d=>d.team===e.team),l=c?n.captures.find(d=>d.baseTeam===c.team):void 0;if(c&&l&&l.stage<c.stages.length){const d=c.stages[l.stage];return{x:d.x,z:d.z+Ka(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=n.bases.find(c=>c.team!==e.team);if(!i)return null;const s=n.captures.find(c=>c.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=n.fences.find(c=>c.kind==="gate"&&c.passTeam===i.team);if(o&&Li(n,o)){const c=[o.pylonA,o.pylonB].map(l=>n.structures.find(d=>d.id===l)).filter(l=>!!l&&l.grid.cells.some(Boolean));if(c.length){const l=c.sort((m,v)=>wt(e,m)-wt(e,v))[0],d=-l.x,f=-l.z,u=Math.hypot(d,f)||1,h=12;return{x:l.x+d/u*h,z:l.z+f/u*h,holdRadius:2.5,siegeId:l.id,aim:B1(l)}}}const a=Ka(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function yh(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function s0(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return tr(n,e,t,i);e.nextThink=n.tick+Zi[e.kind].thinkTicks;const s=wt(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Zi[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const f=n.rng.next()*Math.PI*2;let u={x:at(t.x+Math.sin(f)*30,-190,190),z:at(t.z+Math.cos(f)*30,-190,190)};for(let h=0;h<12&&(i0(n,u,-1)||!Ps(n,t,u));h++){const m=n.rng.next()*Math.PI*2;u={x:at(t.x+Math.sin(m)*30,-190,190),z:at(t.z+Math.cos(m)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:G1(n,t);const r=n.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=R1(n,t,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&n.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],tr(n,e,t,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||wt(t,e.patrolGoal)<8)&&(e.patrolGoal=Iu(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,tr(n,e,t,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const c=o.target,l=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&O1(n,e,c.id);const u=wt(t,c)/Gm*(n.accurateAi?1:e.kind==="super"?.85:.65),h=c.x+Math.sin(c.heading)*c.speed*u,m=c.z+Math.cos(c.heading)*c.speed*u;return yh(e,h,m,e.aimY,e.aim?.35:1),e.debug.intent=[h,m,e.aimY],tr(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:l.x,z:l.z},e.searchUntilTick=n.tick+Sh(n,t,l),e.investigateGoal={x:l.x,z:l.z},e.reposition=null):(e.searchCenter={x:l.x,z:l.z},e.searchUntilTick=Math.max(e.searchUntilTick,n.tick+Sh(n,t,l)),(!e.investigateGoal||wt(t,e.investigateGoal)<6)&&(e.investigateGoal=U1(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Iu(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],tr(n,e,t,i)):(yh(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],tr(n,e,t,i))}function V1(n,e){const t=n.awareness.get(e.id);return t?jm(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function tr(n,e,t,i){const s=W1(n,e,t,i);return e.lastThrottle=s.throttle,s}function W1(n,e,t,i){const s=Zi[e.kind];e.debug.leash=!1;const r=n.tanks.find(y=>y.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,c=bd(t.turret,"gun")===0,l=V1(n,t),d=l.length>1,f=n.threats.get(t.id),u=f!==void 0&&n.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let h=null,m=0;const v=n.mode==="tdm"?n.teamOrders.get(t.team)?.order:void 0,g=(v==="follow"||v==="defend")&&e.mode==="engage"?e.objective:null,p=!!g&&wt(t,g)>(v==="follow"?20:18);if(e.debug.leash=p,c)h=e.aim??e.investigateGoal??e.patrolGoal,m=1;else if(e.avoidGoal)h=e.avoidGoal,m=.8,wt(t,h)<3&&(e.avoidGoal=null);else if(p&&g)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,h=g,m=.95;else if(d){if(e.fleeGoal=null,h=null,i.throttle=-.8,r){const y=Xi(co(t,r)-t.heading);i.turn=Math.abs(y)>1.2?at(y*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,h=wt(t,e.objective)<=e.objective.holdRadius?null:e.objective,m=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||wt(t,e.patrolGoal)<8)&&(e.patrolGoal=Iu(n,t)),h=e.patrolGoal,m=.85;else if(e.mode==="investigate")e.fleeGoal=null,h=e.investigateGoal,m=.95;else if(e.mode==="reposition")e.fleeGoal=null,h=e.reposition,m=.75,h&&wt(t,h)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const y=wt(t,r);if(e.coverStructureId!==null&&!n.structures.some(M=>M.id===e.coverStructureId&&M.grid.cells.some(A=>A))||n.tick>=e.nextCoverSeekTick){const M=H1(n,t,r,s.range,l);e.coverGoal=M?{x:M.x,z:M.z}:null,e.coverStructureId=M?.structureId??null,e.nextCoverSeekTick=n.tick+(u?45:90)}if(u&&y<s.range[1]+20&&(!e.coverGoal||wt(t,e.coverGoal)>18))h=null,i.throttle=-.8,i.turn=0;else if(y<s.range[0])e.coverGoal=null,h=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&wt(t,e.coverGoal)<3)h=e.coverGoal,m=0;else if(e.coverGoal)h=e.coverGoal,m=.55;else if(y>s.range[1])e.coverGoal=null,h=r,m=.95;else if(e.coverGoal)h=e.coverGoal,m=.45;else{e.orbitAngle===null&&(e.orbitAngle=co(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const M=(s.range[0]+s.range[1])/2;h={x:at(r.x+Math.sin(e.orbitAngle)*M,-190,190),z:at(r.z+Math.cos(e.orbitAngle)*M,-190,190)},m=u?.5:.35}}if(h&&k1(n,t,e,h,m,i),c||e.mode==="patrol"&&(i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,!a))return i;if(e.aim){const y=Xi(co(t,e.aim)-t.heading),S=Xi(y-t.turretYaw);i.turretYaw=Math.abs(S)<.015?0:at(S*3,-1,1);const M=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),A=t.turretPivot.y+he,C=Math.atan2(e.aim.y-A,M);i.gunPitch=at((C-t.gunPitch)*3,-1,1);const D=s.range[1]+(e.kind==="turret"?0:40),z=!!r&&e.debug.los&&ws(n,[t.x,1.2,t.z],[r.x,1.2,r.z]);let T=!1;if(a&&o){const E=t.x-o.x,k=t.z-o.z,F=Math.hypot(E,k)||1,w=[o.x+E/F*1.2,o.y,o.z+k/F*1.2];T=ws(n,[t.x,1.2,t.z],w)}if((z||T)&&Math.abs(S)<.1&&M<D&&t.cooldown===0){const E=1+M/100+(r?r.speed*Math.abs(Math.sin(r.heading-co(t,r)))/10:0),k=e.shotsAtContact===0?2:1,F=n.accurateAi?0:a?s.err*.2:s.err*E*k;e.debug.err=F,F>0&&(t.turretYaw+=(n.rng.next()-.5)*2*F),i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function X1(n=fc){return{state:"dormant",untilTick:n-Ym,nextBomb:0,bombsLeft:0}}function q1(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<n.matchTicks-Ym))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:Km,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function Y1(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:c1+n.rng.next()*2,markerRadius:Km,untilTick:n.tick+l1}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(Bt(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(Bt(n.nextId++,"rocks",s,r))}}const Eh=3,Th=4,xo={slow:100,missile:250,super:500,bomber:1e3,block:5},r0=7200,bh=90,K1=4,$1=1200,Z1=3e3,Ah=280,Rh=240,j1=.45,ya=1/60,Ea={player:2,light:1,super:6,bomber:5},Di=(n,e,t)=>n<e?e:n>t?t:n,Dr=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function zu(n,e,t){const i=Di(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return Dr([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function o0(n){const e=n.tanks.filter(t=>t.human&&t.alive);return e.length<=1?e[0]??n.tanks.find(t=>t.human):e[Math.floor(n.rng.next()*e.length)]}function J1(n,e){for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=Di(e.x+Math.sin(s)*r,-190,190),a=Di(e.z+Math.cos(s)*r,-190,190);let c=!0;for(const l of n.structures){if(!l.grid.cells.some(u=>u))continue;const d=l.grid.size.x*he/2+5,f=l.grid.size.z*he/2+5;if(Math.abs(o-l.x)<d&&Math.abs(a-l.z)<f){c=!1;break}}if(c&&n.tanks.every(l=>!l.alive||Math.hypot(l.x-o,l.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function lr(n,e,t=1,i){const s=o0(n)??n.tanks[0];let r;if(n.mode==="tdm")r=Qm(n,t);else if(n.ffaEdgeSpawns)r=t0(n);else{const l=J1(n,s);r={...l,heading:Math.atan2(s.x-l.x,s.z-l.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=Rd(n.nextId++,e,r.x,r.z,o,t);a.spawnTick=n.tick,n.tanks.push(a);const c=Pc(e);if(c.nextThink=a.id*13%Zi[e].thinkTicks,n.brains.set(a.id,c),e==="slow"){const l=["scanner","mines","shield"][(a.id-1)%3];n.abilities.set(a.id,Lr(l))}else e==="super"&&n.abilities.set(a.id,Lr("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),n.nextSuperVolleyTick=n.tick+480)}function Q1(n){const e=n.tanks.filter(s=>!s.human&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function eT(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.human?Ea.player:i==="super"?Ea.super:Ea.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:Ea.bomber,pos:[...n.bomber.pos]}),e}function tT(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function Pd(n,e={}){const t=eT(n);if(!t.length&&!e.target)return;const i=t.filter(p=>p.kind==="tank"&&n.tanks.find(y=>y.id===p.id)?.human===!0),s=i.length?i[Math.floor(n.rng.next()*i.length)]:void 0,r=e.target??(s&&n.rng.next()<.55?s:tT(n,t)),o=n.rng.next()*Math.PI*2,a=e.small?20+n.rng.next()*4:18+n.rng.next()*6,c=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,l=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[Di(l.x+Math.sin(o)*c,-250,250),a,Di(l.z+Math.cos(o)*c,-250,250)],f=e.small?!0:n.rng.next()<.6,u=e.speed??[14,18],h=u[0]+n.rng.next()*(u[1]-u[0]),m=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),v=Di(Math.ceil(m/h*60*1.6)+240,$1,Z1),g=n.nextId++;n.missiles.push({id:g,pos:d,dir:Dr([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:h,age:0,maxAge:v,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&n.tanks.find(p=>p.id===r.id)?.human&&n.events.push({kind:"missileLock",id:g,pos:d,targetId:r.id})}function Ch(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)Pd(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function wh(n,e){return n.tanks.filter(t=>t.alive&&!t.human&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function nT(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<Eh;t++)lr(n,"slow",0);for(let t=0;t<Th;t++)lr(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;wh(n,0)<Eh&&n.tick>=n.aiRespawnTick[0]&&(lr(n,"slow",0),n.aiRespawnTick[0]=n.tick+90,e=!0),wh(n,1)<Th&&n.tick>=n.aiRespawnTick[1]&&(lr(n,"slow",1),n.aiRespawnTick[1]=n.tick+90,e=!0),e&&(n.nextSpawnTick=n.tick+90)}function iT(n){if(n.mode==="tdm"){nT(n),Lh(n),Ph(n),Dh(n),Ih(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<K1&&n.tick>=n.nextSpawnTick&&n.tick>=n.aiRespawnTick[1];)lr(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(lr(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),Q1(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(Pd(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=o0(n)??n.tanks.find(m=>m.alive)??n.tanks[0],a=o.x,c=o.z,d=Math.hypot(a,c)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,c),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,h=o.z-f[2]*205;n.bomber={id:n.nextId++,pos:[u,15,h],dir:f,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+r0,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[u,15,h]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?Ch(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?Ch(n,o):n.nextSuperVolleyTick=n.tick+120}}Lh(n),Ph(n),Dh(n),Ih(n)}function sT(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function ku(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=Di(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function rT(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?Hr(i,[0,he,i.turret.size.z/2*he+.15]):null}function oT(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||t.pointDefense!==!0||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function aT(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/Rh,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const l=Dr([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=l[0]*d*.9,r[1]+=d*.35,r[2]+=l[2]*d*.9}const c=Dr([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:c,speed:Rh,life:j1,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:c,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function cT(n,e){if(oT(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=rT(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){aT(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function Ph(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=ya;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*ya,e.pos[1]+=e.dir[1]*e.speed*ya,e.pos[2]+=e.dir[2]*e.speed*ya,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&ku(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function lT(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const c of n.structures){if(!c.grid.cells.some(f=>f))continue;const l=[e[0]-c.x,e[1],e[2]-c.z],d=wo(c.grid,l,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function Lh(n){for(const e of n.missiles){if(!e.alive||(e.age++,cT(n,e),!e.alive))continue;const t=sT(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const c=Dr([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=zu(e.dir,c,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const c=Dr([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=zu(e.dir,c,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=lT(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&ku([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&ku(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>Ah||Math.abs(e.pos[2])>Ah)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function Dh(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+bh,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:n.tick}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+s1};if(e.playerControlled){const i=n.bomberCommand??Ti(),s=Math.atan2(e.dir[0],e.dir[2])+Di(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*Di(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(bh/60);n.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks.find(s=>s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=zu(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function Ih(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor",r=t.kind==="artillery";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i||r?t.radius:s?4:t.radius,damage:i?o1:r?a1:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:t.ownerId??null}),(t.kind==="volcano"||t.kind==="meteor")&&Y1(n,t.x,t.z,t.kind)}}}const uT={missile:3,supertank:5,bomber:7,artillery:9};function zh(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const kh=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],dT=()=>({n:!1,e:!1,s:!1,w:!1}),fT=n=>(n.n?1:0)+(n.e?1:0)+(n.s?1:0)+(n.w?1:0);function a0(n=7,e=334542){if(n<2)throw new Error("maze needs at least 2 cells per side");const t=Dm(e),i=Array.from({length:n*n},dT),s=(c,l)=>l*n+c,r=(c,l)=>c>=0&&l>=0&&c<n&&l<n,o=new Uint8Array(n*n),a=[s(0,0)];for(o[0]=1;a.length;){const c=a[a.length-1],l=c%n,d=Math.floor(c/n),f=kh.filter(m=>r(l+m.dc,d+m.dr)&&!o[s(l+m.dc,d+m.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(t.next()*f.length)],h=s(l+u.dc,d+u.dr);i[c][u.from]=!0,i[h][u.to]=!0,o[h]=1,a.push(h)}for(;;){const c=i.findIndex(m=>fT(m)<=1);if(c<0)break;const l=c%n,d=Math.floor(c/n),f=kh.filter(m=>r(l+m.dc,d+m.dr)&&!i[c][m.from]);if(!f.length)break;const u=f[Math.floor(t.next()*f.length)],h=s(l+u.dc,d+u.dr);i[c][u.from]=!0,i[h][u.to]=!0}return{n,cells:i}}const Ld=a0(7),hT=a0(7,1217),pT=()=>Om.map(n=>({kind:n.kind,x:n.x,z:n.z})),mT=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Lc=18,c0=30,Dc=Ld.n,l0=Dc*Lc/2,gT=Dc*c0/2,u0=(n,e=Lc)=>(n-(Dc-1)/2)*e,xT=(n,e=Lc)=>(n+.5-(Dc-1)/2)*e,Uu=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],vT=[{side:"w",index:3},{side:"e",index:3}],Uh=n=>{const e=Ld.n-1;return n.side==="w"?{c:0,r:n.index}:n.side==="e"?{c:e,r:n.index}:n.side==="s"?{c:n.index,r:0}:{c:n.index,r:e}},_T=n=>{const e=l0+12,t=u0(n.index);return n.side==="w"?{x:-e,z:t,heading:Math.PI/2}:n.side==="e"?{x:e,z:t,heading:-Math.PI/2}:n.side==="s"?{x:t,z:-e,heading:0}:{x:t,z:e,heading:Math.PI}},MT=Uu.map(_T),Nh=n=>{const e=[],t=(m,v,g)=>{e.push({kind:m,x:v,z:g,indestructible:!0})},i=n==="ffa"?Ld:hT,s=i.n,r=n==="ffa"?Lc:c0,o=n==="ffa"?l0:gT,a=n==="ffa"?"mazeWallX":"mazeWallX30",c=n==="ffa"?"mazeWallZ":"mazeWallZ30",l=m=>u0(m,r),d=m=>xT(m,r),f=n==="ffa"?Uu:vT,u=new Set(f.map(m=>{const{c:v,r:g}=Uh(m);return`${v},${g}`})),h=(m,v)=>u.has(`${m},${v}`);for(let m=0;m<s;m++)for(let v=0;v<s;v++){const g=i.cells[m*s+v];v<s-1&&!g.e&&t(c,d(v),l(m)),m<s-1&&!g.n&&t(a,l(v),d(m)),v===0&&!g.w&&!h(v,m)&&t(c,-o,l(m)),v===s-1&&!g.e&&!h(v,m)&&t(c,o,l(m)),m===0&&!g.s&&!h(v,m)&&t(a,l(v),-o),m===s-1&&!g.n&&!h(v,m)&&t(a,l(v),o)}if(n==="ffa")for(const m of Uu){const{c:v,r:g}=Uh(m);if(m.side==="w"||m.side==="e"){const p=m.side==="w"?-1:1,y=l(g);t(a,p*(o+9),y-9),t(a,p*(o+9),y+9),t(c,p*(o+18),y)}else{const p=m.side==="s"?-1:1,y=l(v);t(c,y-9,p*(o+9)),t(c,y+9,p*(o+9)),t(a,y,p*(o+18))}}else for(const m of[-1,1])t(a,m*(o+15),-12),t(a,m*(o+15),12);return e},ST=()=>{const n=[];for(let e=-60;e<=60;e+=30)for(let t=-60;t<=60;t+=30)e===0&&t===0||n.push({kind:"pine",x:e,z:t});for(const e of[-150,150])for(const t of[-150,150])n.push({kind:"pine",x:e,z:t});return n},Nu={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...pT(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:ST(),fences:[mT(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},maze:{id:"maze",label:"MAZE",placements:Nh("ffa"),tdmPlacements:Nh("tdm"),fences:[],sky:{storm:!1,meteors:!1,volcano:!1},spawns:MT}},d0=["classic","battleground","maze"],yT=420,ET=9e3;function TT(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+yT,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+ET+Math.floor(n.rng.next()*3e3)}}const $a=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],El=$a.map(n=>({...n,x:-n.x})),bT=[{team:0,x:$a[0].x,z:0,radius:$a[0].radius,stages:$a,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:El[0].x,z:0,radius:El[0].radius,stages:El,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],f0=60,cn=1/f0,Fh=30,Tl=4;function AT(n,e,t,i=3){for(const s of n.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*he/2+i,o=s.grid.size.z*he/2+i;if(Math.abs(e-s.x)<r&&Math.abs(t-s.z)<o)return!0}return!1}function RT(n){for(const t of n.bases){const i=t.team===0?-1:1,s=-i,r=t.stages,o=r[0],a=r[r.length-1],c=12,l=36,d=a.x+i*12,f=a.x-i*12;for(let p=-30;p<=30;p+=12)n.structures.push(Bt(n.nextId++,"baseWallZ",d,p));for(const p of[-l,l])for(const y of[6,18])n.structures.push(Bt(n.nextId++,"baseWallX",d+s*y,p));for(const p of[-30,-18,18,30])n.structures.push(Bt(n.nextId++,"baseWallZ",f,p));for(const p of[-c,c])for(const y of[6,18,30,42])n.structures.push(Bt(n.nextId++,"baseWallX",f+s*y,p));const u=o.x-i*16,h=Bt(n.nextId++,"pylon",u,-c),m=Bt(n.nextId++,"pylon",u,c);n.structures.push(h,m),n.fences.push({id:n.nextId++,ax:u,az:-c,bx:u,bz:c,pylonA:h.id,pylonB:m.id,height:3,kind:"gate",charges:300,passTeam:t.team});const v=(p,y,S)=>{const M=n.nextId++,A=Hm(M,t.team,y,S,s*Math.PI/2);A.defenseStage=p,A.defenseBaseTeam=t.team,A.dormant=p>0,n.tanks.push(A);const C=Pc("turret");C.nextThink=M*7%Zi.turret.thinkTicks,n.brains.set(M,C)},g=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let p=0;p<g.length;p++)for(const y of g[p])v(p,y.x,y.z);for(let p=0;p<r.length;p++){const y=r[p];if(y.drones<=0)continue;const S=y.x+i*9.5,M=y.z;for(let A=0;A<y.drones;A++){const C=(A+.5)/Math.max(1,y.drones)*Math.PI*2;n.drones.push({id:n.nextId++,team:t.team,baseTeam:t.team,stage:p,x:S+i*Math.sin(C)*.7,y:1.2,z:M+Math.cos(C)*.7,dirX:i*Math.sin(C),dirZ:Math.cos(C),hp:3,alive:!0,active:!1,cooldown:0,angle:C*i,orbitDir:A%2===0?1:-1,targetId:null})}}}}const CT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],wT=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],PT=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],LT=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],DT=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],IT=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],h0=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],p0=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],zT=[...h0,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],kT=[...p0,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function UT(n,e,t){const i=e==="battleground",s=i&&t==="ffa",r=!i&&t==="ffa",o=e==="classic"&&t==="tdm",a=s?zT:i?h0:o?DT:r?PT:CT,c=s?kT:i?p0:o?IT:r?LT:wT,l=i?5:4,d=(f,u,h)=>t!=="ffa"||e0.every(m=>Math.hypot(f-m.x,u-m.z)>h);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<l;u++){const h=u/l*Math.PI*2;n.mines.push({id:n.nextId++,owner:-1,x:f.x+Math.sin(h)*2.2,z:f.z+Math.cos(h)*2.2,armedTick:0,untilTick:fc+600,armed:!0})}for(const f of c)d(f.x,f.z,28)&&n.caltrops.push({id:n.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:fc+600})}function NT(n){const e=n.bases;for(let t=0;t<28;t++)for(let i=0;i<40;i++){const s=(n.rng.next()*2-1)*185,r=(n.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,c=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<c&&Math.abs(r)<44})&&!n.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!AT(n,s,r,3)){n.structures.push(Bt(n.nextId++,"pine",s,r));break}}}function bl(n,e="classic",t="mines",i="ffa",s={}){const r=Nu[e],o=Math.max(60,Math.floor(s.matchTicks??fc)),a=r.spawns??e0.map(A=>({x:A.x,z:A.z,heading:Math.atan2(-A.x,-A.z)})),c=Math.max(1,Math.min(a.length,Math.floor(s.humanCount??1))),l=c>1,d=i==="tdm"&&e==="classic",f=i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||l),u=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,h=d?u.filter(A=>A.kind==="pine"):u,m=i==="tdm"?bT.map(A=>({...A})):[],v=m[0],g=a[0],p=v?v.spawnX:f?g.x:0,y=v?v.spawnZ:f?g.z:0,S=v?Math.atan2(v.stages[0].x-v.spawnX,v.stages[0].z-v.spawnZ):f?g.heading:0,M={seed:n,mapId:e,matchTicks:o,spawns:a,teamOrders:new Map,mode:i,tick:0,rng:Dm(n),arenaHalf:200,ffaEdgeSpawns:f,tanks:Array.from({length:c},(A,C)=>{if(i==="tdm"){if(c===1)return cr(0,p,y,S,0,!0);const z=C%2,T=m[z],E=Math.floor(C/2),k=Math.max(-195,Math.min(195,T.spawnX+(z===0?-1:1)*E*5)),F=T.spawnZ+(E===0?0:(E%2===0?1:-1)*Math.ceil(E/2)*5);return cr(C,k,F,z===0?Math.PI/2:-Math.PI/2,z,!0)}if(C===0)return cr(0,p,y,S,0,!0);const D=a[C];return cr(C,D.x,D.z,D.heading,0,!0)}),players:new Map,multiplayer:l,accurateAi:!1,bases:m,structures:h.map((A,C)=>Bt(100+C,A.kind,A.x,A.z,void 0,A.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:c},(A,C)=>[C,Lr(t)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:d?[]:r.fences.map(A=>({...A})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:X1(o),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:zh(),captures:m.map(A=>({baseTeam:A.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:r0,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const A of M.tanks)A.human&&M.players.set(A.id,{tankId:A.id,human:!0,score:0,lives:3,streak:0,powerups:A.id===0?M.powerups:zh(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&RT(M),s.denseForest&&e==="classic"&&NT(M),e!=="maze"&&(d||e==="battleground"||i==="ffa"&&f)&&UT(M,e,i),M}function hc(n,e){return e==null?!1:n.tanks.find(t=>t.id===e)?.human===!0}function FT(n,e,t){return n.mode==="ffa"?e.id!==t.id:e.team!==t.team}function _r(n,e){return e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id}function m0(n,e){return e===0?n.powerups:n.players.get(e)?.powerups}function g0(n,e){return e===0?n.playerStreak:n.players.get(e)?.streak??0}function x0(n,e,t){const i=n.players.get(e);i&&(i.streak=t),e===0&&(n.playerStreak=t)}function HT(n,e){return e===0?n.score:n.players.get(e)?.score??0}function Fu(n,e,t){const i=n.players.get(e);i&&(i.score+=t),e===0&&(n.score+=t)}function OT(n,e){return e===0?n.lives:n.players.get(e)?.lives??0}function BT(n,e,t){const i=n.players.get(e);i&&(i.lives=t),e===0&&(n.lives=t)}function GT(n,e){return e===0?n.respawnTick:n.players.get(e)?.respawnTick??0}function Hu(n,e,t){const i=n.players.get(e);i&&(i.respawnTick=t),e===0&&(n.respawnTick=t)}function Hh(n,e){return e===0?n.nextLifeAt:n.players.get(e)?.nextLifeAt??1e4}function VT(n,e,t){const i=n.players.get(e);i&&(i.nextLifeAt=t),e===0&&(n.nextLifeAt=t)}function Za(n,e){return e===0?n.artilleryAim:n.players.get(e)?.artilleryAim??null}function pc(n,e,t){const i=n.players.get(e);i&&(i.artilleryAim=t),e===0&&(n.artilleryAim=t)}function Oh(n,e){return e===0?n.artilleryWatchUntil:n.players.get(e)?.artilleryWatchUntil??0}function v0(n,e,t){const i=n.players.get(e);i&&(i.artilleryWatchUntil=t),e===0&&(n.artilleryWatchUntil=t)}function WT(n,e,t,i,s){const r=n.bounds;if(r.r=Math.hypot(e.size.x*he/2,e.size.y*he/2,e.size.z*he/2)+he/2,r.cy=e.size.y*he/2,s)r.cx=s.x,r.cz=s.z;else if(i==="turret"&&t){const o=Hr(t,[0,0,0]);r.cx=o[0],r.cy=o[1],r.cz=o[2]}else r.cx=t.x,r.cz=t.z}const Bh=new WeakMap;function Dd(n){const e=Bh.get(n);if(e&&e.tick===n.tick&&e.structureCount===n.structures.length)return e.ctxs;const t=e?.ctxs??[];let i=0;const s=(r,o,a,c)=>{let l=t[i];l||(l={g:r,bounds:{cx:0,cy:0,cz:0,r:0}},t[i]=l),l.g=r,l.tank=o,l.part=a,l.structure=c,WT(l,r,o,a,c),i++};for(const r of n.structures)s(r.grid,void 0,void 0,r);for(const r of n.tanks)r.alive&&(s(r.hull,r,"hull"),s(r.turret,r,"turret"));return t.length=i,Bh.set(n,{tick:n.tick,structureCount:n.structures.length,ctxs:t}),t}function XT(n,e,t,i,s,r,o){const a=i-n,c=s-e,l=r-t,d=n-o.cx,f=e-o.cy,u=t-o.cz,h=a*a+c*c+l*l;let m=h>1e-9?-(d*a+f*c+u*l)/h:0;m=m<0?0:m>1?1:m;const v=d+a*m,g=f+c*m,p=u+l*m;return v*v+g*g+p*p<=o.r*o.r}function qT(n,e){return[(e[0]-n.size.x/2+.5)*he,(e[1]+.5)*he,(e[2]-n.size.z/2+.5)*he]}function Fo(n,e){const t=qT(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?Hr(n.tank,t):Um(n.tank,t)}const lo=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],_0=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],ja=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],YT=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function M0(n){return n.tank?"metal":n.structure?.kind==="pine"?"wood":"stone"}function KT(n){return n.tank?"tank":n.structure?"structure":"ground"}function Id(n,e,t,i,s,r="shell"){const o=Vt(e.g,t[0],t[1],t[2]);if(!o)return;const a=Fo(e,t);Cs(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),Cd(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s,material:M0(e)}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:Wm,damage:Xm,source:"ammo",by:s});for(const c of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const l=[t[0]+c[0],t[1]+c[1],t[2]+c[2]],d=Vt(e.g,l[0],l[1],l[2]);d&&(d.hp-=n1*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),d.hp<=0&&Id(n,e,l,i,s,r))}}function Ho(n,e,t,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&_r(n,e.tank))return;const a=Vt(e.g,t[0],t[1],t[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),Cd(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&Id(n,e,t,s,r,o))}function Gh(n,e,t,i,s,r,o){const a=t-n,c=i-e,l=a*a+c*c,d=l>1e-9?Math.max(0,Math.min(1,((s-n)*a+(r-e)*c)/l)):1,f=n+a*d,u=e+c*d;return Math.hypot(s-f,r-u)<=o}function $T(n,e){const t=Gm*cn,i=Dd(n);for(const r of n.shells){if(!r.alive||r.spawnedTick===n.tick)continue;let o=1/0,a=null;for(const m of n.fences){if(!Li(n,m)||m.owner===r.owner||m.passTeam!==void 0&&n.tanks.find(p=>p.id===r.owner)?.team===m.passTeam)continue;const v=y1(m,r.pos,r.dir,t);v!==null&&v<o&&(o=v,a=m)}const c=r.pos[0]+r.dir[0]*t,l=r.pos[2]+r.dir[2]*t;let d=!1;if(r.pos[1]<1.5)for(let m=0;m<n.mines.length;m++){const v=n.mines[m];if(Gh(r.pos[0],r.pos[2],c,l,v.x,v.z,.85)){n.mines.splice(m,1),n.pendingExplosions.push({pos:[v.x,.4,v.z],radius:Cm,damage:wm,source:"mine",by:v.owner<0?null:v.owner}),r.alive=!1,n.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(!d&&r.pos[1]<.9)for(let m=0;m<n.caltrops.length;m++){const v=n.caltrops[m];if(Gh(r.pos[0],r.pos[2],c,l,v.x,v.z,v.radius)){n.caltrops.splice(m,1),n.pendingExplosions.push({pos:[v.x,.4,v.z],radius:3,damage:6,source:"caltrops",by:v.owner<0?null:v.owner}),r.alive=!1,n.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(d)continue;const f=[],u=r.pos[1]+r.dir[1]*t;for(const m of i){if(m.tank&&m.tank.id===r.owner||m.bounds&&!XT(r.pos[0],r.pos[1],r.pos[2],c,u,l,m.bounds))continue;let v,g;if(m.structure)v=[r.pos[0]-m.structure.x,r.pos[1],r.pos[2]-m.structure.z],g=r.dir;else{const p=m.part==="turret"?Nm:wc;v=p(m.tank,r.pos),g=_0(p(m.tank,lo(r.pos,r.dir)),v)}for(const p of wo(m.g,v,g,t))f.push({t:p.t,ctx:m,cell:p.cell})}if(f.sort((m,v)=>m.t-v.t),r.hitTanks||(r.hitTanks=[]),o!==1/0&&a&&(!f.length||o<=f[0].t)&&a){r.pos=lo(r.pos,ja(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,n.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}for(const m of f){if(!r.alive||a&&Li(n,a)&&m.t>=o)break;const v=Vt(m.ctx.g,m.cell[0],m.cell[1],m.cell[2]);if(!v)continue;const g=Fo(m.ctx,m.cell);if(m.ctx.tank&&(n.lastHitBy.set(m.ctx.tank.id,r.owner),n.lastHitSource.set(m.ctx.tank.id,"shell"),r.hitTanks.includes(m.ctx.tank.id)||(r.hitTanks.push(m.ctx.tank.id),n.events.push({kind:"tankHit",id:m.ctx.tank.id,pos:g,by:r.owner}))),m.ctx.structure?.indestructible){r.alive=!1,n.events.push({kind:"shellImpact",pos:g,surface:"structure"});break}const p=r1[v.type];if(r.budget<p){Ho(n,m.ctx,m.cell,1,e,r.owner),r.alive=!1,n.events.push({kind:"shellImpact",pos:g,surface:KT(m.ctx)});break}r.budget-=p,Id(n,m.ctx,m.cell,e,r.owner)}if(r.alive){if(o!==1/0&&a&&Li(n,a)&&o<t){r.pos=lo(r.pos,ja(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,n.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}r.pos=lo(r.pos,ja(r.dir,t)),r.pos[1]<0?(r.alive=!1,n.events.push({kind:"shellImpact",pos:[r.pos[0],0,r.pos[2]],surface:"ground"})):(Math.abs(r.pos[0])>n.arenaHalf||Math.abs(r.pos[2])>n.arenaHalf)&&(r.alive=!1)}}let s=0;for(const r of n.shells)r.alive&&(n.shells[s++]=r);n.shells.length=s}function ZT(n,e){const t=Dd(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t)if(!(s.tank&&!s.tank.alive)){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Vt(s.g,a,o,r))continue;const c=[a,o,r];YT(Fo(s,c),i.pos)<=i.radius&&Ho(n,s,c,i.damage,e,i.by??null,i.source)}}}}function vo(n,e,t,i){if(!t.length)return;const s=t.map(a=>Fo(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+i1,cells:t.map((a,c)=>({off:_0(s[c],r),type:i[c]??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id,pos:[...r],material:M0(e)})}function jT(n,e){const t=new Set,i=Dd(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=[],c=Bm(s,o);if(c.length===0){const l=qa(s,[],a,Ya);if(vo(n,r,l,a),r.tank&&r.part==="hull"){r.tank.alive=!1;const d=n.lastHitBy.get(r.tank.id)??null,f=d===null?void 0:n.tanks.find(h=>h.id===d);if(n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:d,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),n.mode==="tdm"&&f&&f.team!==r.tank.team&&(n.teamScores[f.team]+=1),d!==null&&hc(n,d)&&f&&FT(n,f,r.tank)&&(b0(n,d),!r.tank.human)){const h=n.brains.get(r.tank.id);Fu(n,d,h?.kind==="super"?xo.super:xo.slow)}r.tank.human?R0(n,r.tank):A0(n,r.tank);const u=i.find(h=>h.tank===r.tank&&h.part==="turret");if(u&&!t.has(u.g)){t.add(u.g);const h=[],m=qa(u.g,[],h,Ya);vo(n,u,m,h)}}}else{const l=qa(s,c,a,Ya);l.length&&vo(n,r,l,a)}}}function JT(n,e){for(const t of n.tanks)if(t.alive){if(t.selfDestructTick===null){if(bd(t.turret,"gun")>0)continue;t.selfDestructTick=n.tick+$m,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(!(n.tick<t.selfDestructTick)){n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:f1,damage:h1,source:"selfDestruct"});for(const[i,s]of[[t.hull,"hull"],[t.turret,"turret"]]){const r={g:i,tank:t,part:s},o=[],a=qa(i,[],o,Ya);vo(n,r,a,o),e.set(i,r)}t.alive=!1,n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),t.human?R0(n,t):A0(n,t)}}}function QT(n){let e=0,t=!1;for(let i=0;i<n.chunks.length;i++){const s=n.chunks[i];if(s.vel[1]-=9.8*cn,s.pos=lo(s.pos,ja(s.vel,cn)),s.angle+=s.spin*cn,s.pos[1]>.2&&n.tick<s.settleTick){n.chunks[e++]=s;continue}t=!0;for(const r of s.cells)n.rubble.push({x:s.pos[0]+r.off[0],z:s.pos[2]+r.off[2],type:r.type,born:n.tick})}if(t){for(n.chunks.length=e;n.rubble.length>qm;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function S0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.filter(s=>s.owner>=0).length>=12)return;t.charges--,t.cooldownUntil=n.tick+Rm;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+tE,untilTick:n.tick+nE,armed:!1})}function eb(n){if(n.tick%60===0)for(const e of n.tanks){if(e.human||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i)continue;if(t.id==="scanner"){if(n.structures.some(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||n.tick%600!==0)continue;E0(n,e);continue}if(i.targetId===null)continue;const s=n.tanks.find(c=>c.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=n.threats.get(e.id),a=o!==void 0&&n.tick-o.tick<120;if(t.id==="shield"){if(!a&&i.mode!=="engage")continue;T0(n,e)}else if(t.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;y0(n,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;S0(n,e)}}}function y0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+Pm;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:rE,untilTick:n.tick+oE})}function E0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||t.charges<=0||n.tick<t.cooldownUntil||n.structures.filter(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean)).length>=2)return;t.charges--,t.cooldownUntil=n.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=Bt(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+dE,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function T0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||t.charges<=0||n.tick<t.cooldownUntil)return;t.charges--,t.cooldownUntil=n.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*lh)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*lh)),o=xE/2,a=Math.cos(i)*o,c=-Math.sin(i)*o,l=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+c)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-c));n.fences.push({id:n.nextId++,ax:l,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:vE,owner:e.id,kind:"shield",charges:mE,untilTick:n.tick+gE})}function Ta(n,e,t){const i=m0(n,e);if(!i||i[t])return;const s=g0(n,e);s===uT[t]&&(t==="artillery"&&n.artilleryUsed||(i[t]=!0,n.events.push({kind:"powerupEarned",powerup:t,streak:s,owner:e})))}function b0(n,e){const t=n.players.get(e);t&&(t.kills++,x0(n,e,g0(n,e)+1),Ta(n,e,"missile"),Ta(n,e,"supertank"),Ta(n,e,"bomber"),Ta(n,e,"artillery"))}function A0(n,e){e.team<0||e.team>1||e.stationary||n.brains.get(e.id)?.kind==="slow"&&(n.aiDeaths[e.team]++,n.aiRespawnTick[e.team]=Math.max(n.aiRespawnTick[e.team],n.tick+Lu(n.aiDeaths[e.team])))}function R0(n,e){const t=n.players.get(e.id);if(!t)return;if(t.deaths++,x0(n,e.id,0),pc(n,e.id,null),v0(n,e.id,0),n.mode==="tdm"||n.multiplayer){Hu(n,e.id,n.tick+Lu(t.deaths));return}const i=OT(n,e.id)-1;BT(n,e.id,i),i<=0?n.phase="over":Hu(n,e.id,n.tick+Lu(t.deaths))}function tb(n,e,t){const i=m0(n,e.id);if(!i||!i[t]||!e.alive)return!1;if(t==="artillery")return n.artilleryUsed||Za(n,e.id)?!1:(n.artilleryUsed=!0,i.artillery=!1,pc(n,e.id,{x:e.x,z:e.z}),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=n.tanks.filter(o=>o.alive&&o.id!==e.id&&(n.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(t==="missile"){if(!r)return!1;Pd(n,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(t==="supertank"){const o=Rd(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=n.tanks.findIndex(c=>c.id===e.id);a>=0&&(n.tanks[a]=o),n.abilities.set(e.id,Lr(n.abilities.get(e.id)?.id??"mines"))}else{if(n.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),c=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));n.bomber={id:n.nextId++,pos:[a,22,c],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:n.tick+1500}}return i[t]=!1,n.events.push({kind:"powerupUsed",powerup:t,owner:e.id}),!0}function nb(n,e,t,i){const s=n.arenaHalf-(Ts+Po),r=Math.max(-s,Math.min(s,t)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<yl;a++){const c=a/yl*Math.PI*2,l=r+Math.sin(c)*Ts,d=o+Math.cos(c)*Ts;n.telegraphs.push({x:l,z:d,impactTick:n.tick+fh+a*hh,radius:Po,kind:"artillery",ownerId:e}),n.events.push({kind:"bombTelegraph",pos:[l,0,d]})}v0(n,e,n.tick+fh+hh*(yl-1)+30),n.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function ib(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const s of n.caltrops){if(n.tick>=s.untilTick)continue;const r=n.tanks.find(o=>o.id===s.owner);for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-s.x,o.z-s.z)>s.radius||n.mode==="tdm"&&r&&o.team===r.team||(o.speed*=lE,!t))continue;const a=[];for(let c=0;c<o.hull.size.z;c++)for(let l=0;l<o.hull.size.y;l++)for(let d=0;d<o.hull.size.x;d++)Vt(o.hull,d,l,c)?.type==="tread"&&a.push([d,l,c]);if(a.length)for(let c=0;c<cE&&a.length;c++){const l=a.splice(Math.floor(n.rng.next()*a.length),1)[0];Ho(n,{g:o.hull,tank:o,part:"hull"},l,aE,e,s.owner<0?null:s.owner,"caltrops")}}}let i=0;for(const s of n.caltrops)n.tick<s.untilTick&&(n.caltrops[i++]=s);n.caltrops.length=i}function sb(n){let e=0;for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!ms(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=iE){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:Cm,damage:wm,source:"mine",by:t.owner<0?null:t.owner}):n.mines[e++]=t}n.mines.length=e}function rb(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(e>=Tl)break;if(!i)continue;const s=Cc[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<Tl){const t=[[n.hull,n.hullBlueprint],[n.turret,n.turretBlueprint]];for(const[i,s]of t)for(let r=0;r<i.cells.length&&e<Tl;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(n.systems=void 0)}function ob(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||_r(n,t)||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||rb(t);for(const e of n.bases){const t=n.captures.find(o=>o.baseTeam===e.team);if(!t||t.stage>=e.stages.length)continue;const i=e.stages[t.stage];let s=0,r=0;for(const o of n.tanks)o.alive&&(_r(n,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(t.attackers=s,t.defenders=r,s>0&&r===0?t.progress+=cn/Fh*(1+.7*(s-1)):r>0&&(t.progress-=cn/(Fh*2)),t.progress=Math.max(0,Math.min(1,t.progress)),t.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(t.stage+=1,t.progress=0,n.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:t.stage,stages:e.stages.length}),t.stage>=e.stages.length&&(n.matchWinner=o,n.phase="over",n.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):t.progress=0}}}function ab(n,e){const t=n.droneShots;let i=0;for(let r=0;r<t.length;r++){const o=t[r];if(o.life-=1,o.pos[0]+=o.dir[0]*o.speed/60,o.pos[1]+=o.dir[1]*o.speed/60,o.pos[2]+=o.dir[2]*o.speed/60,o.life<=0)continue;let a=!1;for(const c of n.tanks){if(!c.alive||c.team===o.team||_r(n,c)||Math.hypot(c.x-o.pos[0],1-o.pos[1],c.z-o.pos[2])>1.8)continue;const l={g:c.hull,tank:c,part:"hull"},d=[];for(let f=0;f<c.hull.size.z;f++)for(let u=0;u<c.hull.size.y;u++)for(let h=0;h<c.hull.size.x;h++)Vt(c.hull,h,u,f)&&d.push([h,u,f]);if(d.length){const f=d[Math.floor(n.rng.next()*d.length)];Ho(n,l,f,2,e,null,"drone")}n.events.push({kind:"explosion",pos:[...o.pos],radius:.5,damage:0,source:"airburst"}),a=!0;break}a||(t[i++]=o)}t.length=i;for(const r of n.drones)if(r.alive){for(const o of n.shells)if(o.alive&&!(Math.hypot(o.pos[0]-r.x,o.pos[1]-r.y,o.pos[2]-r.z)>2.4)){if(o.alive=!1,r.hp-=1,r.hp<=0){r.alive=!1;const a=n.tanks.find(c=>c.id===o.owner);a&&a.team!==r.team&&(n.teamScores[a.team]+=1),o.owner!==void 0&&hc(n,o.owner)&&a&&a.team!==r.team&&b0(n,o.owner),n.events.push({kind:"droneKilled",id:r.id,team:r.team,by:o.owner,pos:[r.x,r.y,r.z]}),n.events.push({kind:"explosion",pos:[r.x,r.y,r.z],radius:2,damage:0,source:"airburst"})}break}}for(const r of n.drones){if(!r.alive)continue;const o=n.bases.find(S=>S.team===r.baseTeam),a=n.captures.find(S=>S.baseTeam===r.baseTeam);if(!o||!a)continue;if(!r.active){if(a.stage<r.stage||!o.stages[r.stage]||!n.tanks.some(A=>A.alive&&A.team!==r.baseTeam&&!_r(n,A)&&Math.hypot(A.x-o.x,A.z-o.z)<=62))continue;r.active=!0,r.cooldown=n.tick+30,n.events.push({kind:"droneLaunched",id:r.id,team:r.team,pos:[r.x,r.y,r.z]})}let c=null,l=25;for(const S of n.tanks){if(!S.alive||S.team===r.baseTeam||!ms(n,S)||_r(n,S))continue;const M=Math.hypot(S.x-r.x,S.z-r.z);M>=l||ws(n,[r.x,r.y,r.z],[S.x,1.2,S.z])&&(l=M,c=S)}r.targetId=c?.id??null,r.angle+=r.orbitDir*.45/60;const d=o.stages[Math.min(r.stage,o.stages.length-1)],f=c??d,u=c?26:16,h=f.x+Math.sin(r.angle)*u,m=f.z+Math.cos(r.angle)*u,v=h-r.x,g=m-r.z,p=Math.hypot(v,g),y=Math.min(p,14/60);if(p>1e-6&&(r.dirX=v/p,r.dirZ=g/p,r.x+=r.dirX*y,r.z+=r.dirZ*y),r.x=Math.max(-190,Math.min(190,r.x)),r.z=Math.max(-190,Math.min(190,r.z)),r.y+=((c?9:8)-r.y)*.05,c&&n.tick>=r.cooldown&&l<=25){const S=Math.hypot(c.x-r.x,1.2-r.y,c.z-r.z)||1;n.droneShots.push({id:n.nextId++,droneId:r.id,team:r.team,pos:[r.x,r.y,r.z],dir:[(c.x-r.x)/S,(1.2-r.y)/S,(c.z-r.z)/S],speed:60,life:90}),r.cooldown=n.tick+90+Math.floor(n.rng.next()*60)}}let s=0;for(const r of n.drones)r.alive&&(n.drones[s++]=r);n.drones.length=s}function C0(n){return n.kind==="baseWallX"||n.kind==="baseWallZ"}function Vh(n){return Math.max(n.hull.size.x,n.hull.size.z)*he*.45}function cb(n){for(let e=0;e<n.tanks.length;e++){const t=n.tanks[e];if(t.alive)for(let i=e+1;i<n.tanks.length;i++){const s=n.tanks[i];if(!s.alive||t.stationary&&s.stationary)continue;const r=Vh(t),o=Vh(s),a=r+o;let c=s.x-t.x,l=s.z-t.z,d=Math.hypot(c,l);if(d>=a)continue;if(d<1e-5){const g=(t.id*37+s.id*91)%360*(Math.PI/180);c=Math.sin(g),l=Math.cos(g),d=1}const f=c/d,u=l/d,h=a-d,m=t.stationary?0:s.stationary?1:.5,v=s.stationary?0:t.stationary?1:.5;t.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.x-f*h*m)),t.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.z-u*h*m)),s.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.x+f*h*v)),s.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.z+u*h*v))}}}function lb(n,e){const t=e.hull.size.x*he/2,i=e.hull.size.z*he/2,s=Math.hypot(t,i)*.9,r=he/2,o=e.hull.size.y*he,a=Math.sin(e.heading),c=Math.cos(e.heading);for(let l=0;l<6;l++){let d=0,f=0,u=0;for(const m of n.structures){if(!C0(m)&&!m.indestructible||!m.grid.cells.some(A=>A))continue;const v=m.grid.size.x*he/2,g=m.grid.size.z*he/2;if(e.x<m.x-v-s||e.x>m.x+v+s||e.z<m.z-g-s||e.z>m.z+g+s)continue;const p=Math.max(0,Math.floor((e.x-s-m.x)/he+m.grid.size.x/2)),y=Math.min(m.grid.size.x-1,Math.floor((e.x+s-m.x)/he+m.grid.size.x/2)),S=Math.max(0,Math.floor((e.z-s-m.z)/he+m.grid.size.z/2)),M=Math.min(m.grid.size.z-1,Math.floor((e.z+s-m.z)/he+m.grid.size.z/2));for(let A=S;A<=M;A++)for(let C=p;C<=y;C++){let D=!1;for(let X=0;X<m.grid.size.y&&X*he<o;X++)if(Vt(m.grid,C,X,A)){D=!0;break}if(!D)continue;const z=m.x+(C-m.grid.size.x/2+.5)*he,T=m.z+(A-m.grid.size.z/2+.5)*he,E=Math.max(z-r,Math.min(e.x,z+r)),k=Math.max(T-r,Math.min(e.z,T+r)),F=e.x-E,w=e.z-k,I=Math.hypot(F,w);if(I>=s)continue;let G,W,te;if(I>1e-6)G=F/I,W=w/I,te=s-I;else{const X=r+s-Math.abs(e.x-z),K=r+s-Math.abs(e.z-T);X<K?(G=e.x>=z?1:-1,W=0,te=X):(G=0,W=e.z>=T?1:-1,te=K)}te>d&&(d=te,f=G,u=W)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+c*u<-.995&&(e.speed*=.5)}}function w0(n,e=[]){if(n.events.length=0,n.phase==="over")return;n.tick+=1;const t=new Map;if(n.mode==="tdm")for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(n.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:n.tick}),n.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(n.phase==="play")for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.human||r.alive)continue;const o=GT(n,r.id);if(o<=0||n.tick<o)continue;const a=e[r.id];if(n.mode!=="tdm"&&!a?.firePressed)continue;let c,l,d;if(n.mode==="tdm"){const u=Qm(n,r.team);c=u.x,l=u.z,d=u.heading}else if(n.ffaEdgeSpawns){const u=t0(n);c=u.x,l=u.z,d=u.heading}else{const u=n.rng.next()*Math.PI*2;c=Math.sin(u)*120,l=Math.cos(u)*120,d=n.rng.next()*Math.PI*2}const f=cr(r.id,c,l,d,r.team,!0);f.spawnTick=n.tick,n.tanks[s]=f,n.abilities.set(r.id,Lr(n.abilities.get(r.id)?.id??"mines")),Hu(n,r.id,0)}if(n.mode==="tdm")for(const s of n.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=n.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=n.tick+90)}for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=n.bomber?.playerControlled===!0&&n.bomber.owner===s.id,a=Za(n,s.id)!==null||n.tick<Oh(n,s.id);r?.powerup&&!o&&!a&&tb(n,s,r.powerup)}for(const s of n.tanks){if(!s.human)continue;const r=Za(n,s.id);if(!r)continue;const o=e[s.id]??Ti();if(!s.alive||o.artilleryCancel){pc(n,s.id,null);continue}if(o.artilleryAim){const a=n.arenaHalf-(Ts+Po);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(nb(n,s.id,r.x,r.z),pc(n,s.id,null))}const i=n.bomber?.playerControlled===!0?n.bomber.owner:void 0;n.bomberCommand=i!==void 0?e[i]??Ti():null;for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&n.tick<r.warmupUntil)continue;const o=n.brains.get(r.id),a=n.bomber?.playerControlled===!0&&n.bomber.owner===r.id,c=Za(n,r.id)!==null||n.tick<Oh(n,r.id),l=r.human?a||c?Ti():e[r.id]??Ti():o?s0(n,o,r):Ti();if(r.human&&l.selfDestruct&&r.selfDestructTick===null&&dc(r).drive<=0&&(r.selfDestructTick=n.tick+$m,n.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),l.deployPressed){const d=n.abilities.get(r.id);d?.id==="caltrops"?y0(n,r):d?.id==="scanner"?E0(n,r):d?.id==="shield"?T0(n,r):S0(n,r)}if(Fm(r,l,cn,n.arenaHalf),r.cooldown=Math.max(0,r.cooldown-cn),l.fire&&r.cooldown===0&&Bm(r.turret,"turret").length>0){const d=l.aimDir??Pu(r),f=Hr(r,[0,he,r.turret.size.z/2*he+.15]);n.shells.push({id:n.nextId++,owner:r.id,pos:f,dir:d,budget:t1,alive:!0,spawnedTick:n.tick});const u=n.brains.get(r.id)?.kind,h=u?Zi[u].cooldown:null,m=RE(dc(r).weapon);r.cooldown=(h?h[0]+n.rng.next()*(h[1]-h[0]):Vm)*m*r.stats.fireRateMul,n.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if($T(n,t),iT(n),q1(n),TT(n),eb(n),sb(n),n.tick%600===0){for(const s of n.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){n.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}ZT(n,t),cb(n);for(const s of n.tanks)s.alive&&lb(n,s);for(const s of n.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*he/2,o=s.hull.size.z*he/2,a=Math.hypot(r,o)+he,c=s.hull.size.y*he;for(const l of n.structures){if(C0(l)||l.indestructible)continue;const d=l.grid.size.x*he/2+a,f=l.grid.size.z*he/2+a;if(Math.abs(s.x-l.x)>d||Math.abs(s.z-l.z)>f)continue;const u=s.x-l.x,h=s.z-l.z,m=Math.max(0,Math.floor((u-a)/he+l.grid.size.x/2)),v=Math.min(l.grid.size.x-1,Math.ceil((u+a)/he+l.grid.size.x/2)),g=Math.max(0,Math.floor((h-a)/he+l.grid.size.z/2)),p=Math.min(l.grid.size.z-1,Math.ceil((h+a)/he+l.grid.size.z/2)),y=[];for(let C=g;C<=p;C++)for(let D=m;D<=v;D++)for(let z=0;z<l.grid.size.y&&!(z*he>=c);z++){if(!Vt(l.grid,D,z,C))continue;const T=l.x+(D-l.grid.size.x/2+.5)*he,E=l.z+(C-l.grid.size.z/2+.5)*he,k=wc(s,[T,0,E]);Math.abs(k[0])<=r+he*.5&&Math.abs(k[2])<=o+he*.5&&y.push([D,z,C])}if(!y.length)continue;const S={g:l.grid,structure:l},M=[],A=[];for(const C of y){const D=Vt(l.grid,C[0],C[1],C[2]);D?.type==="ammo"?n.pendingExplosions.push({pos:Fo(S,C),radius:Wm,damage:Xm,source:"ammo",by:s.id}):(A.push(C),M.push(D?.type??"hull")),Cs(l.grid,C[0],C[1],C[2],null)}t.set(l.grid,S),vo(n,S,A,M),s.speed*=.85}for(const l of n.fences){if(!Li(n,l)||l.owner===s.id||l.passTeam!==void 0&&s.team===l.passTeam)continue;const d=E1(l,s.x,s.z,s.hull.size.z*he/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(n.tick%30===0){for(const r of n.lavaPools)if(!(n.tick>=r.untilTick))for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-r.x,o.z-r.z)>r.radius)continue;const a=[];for(let c=0;c<o.hull.size.z;c++)for(let l=0;l<o.hull.size.y;l++)for(let d=0;d<o.hull.size.x;d++)Vt(o.hull,d,l,c)&&a.push([d,l,c]);if(a.length)for(let c=0;c<d1&&a.length;c++){const l=a.splice(Math.floor(n.rng.next()*a.length),1)[0];Ho(n,{g:o.hull,tank:o,part:"hull"},l,u1,t,null,"volcano")}}let s=0;for(const r of n.lavaPools)n.tick<r.untilTick&&(n.lavaPools[s++]=r);n.lavaPools.length=s}ib(n,t),ab(n,t),jT(n,t),JT(n,t),QT(n),Jm(n),n.mode==="tdm"&&ob(n);for(const s of n.events)s.kind==="blockDestroyed"&&s.by!==null&&hc(n,s.by)?Fu(n,s.by,xo.block):s.kind==="kill"&&s.by!==null&&hc(n,s.by)&&Fu(n,s.by,s.what==="bomber"?xo.bomber:xo.missile);for(const s of n.tanks)if(s.human)for(;HT(n,s.id)>=Hh(n,s.id);){const r=n.players.get(s.id);r&&r.lives++,s.id===0&&n.lives++,VT(n,s.id,Hh(n,s.id)+1e4)}for(;n.rubble.length>qm;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=n.matchTicks&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const ub=5;function db(n){const e=n.toUpperCase();let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0||42}const M2=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],fb=["missile","supertank","bomber","artillery"];function ba(n){return typeof n!="number"||!Number.isFinite(n)?0:Math.max(-1,Math.min(1,n))}function as(n){return n===!0}function S2(n){const e=fb.includes(n.powerup)?n.powerup:void 0,t=n.artilleryAim,i=t&&Number.isFinite(t.x)&&Number.isFinite(t.z)?{x:t.x,z:t.z}:void 0,s=n.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:ba(n.throttle),turn:ba(n.turn),turretYaw:ba(n.turretYaw),gunPitch:ba(n.gunPitch),fire:as(n.fire),firePressed:as(n.firePressed),deploy:as(n.deploy),deployPressed:as(n.deployPressed),selfDestruct:as(n.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:as(n.artilleryFire),artilleryCancel:as(n.artilleryCancel),aiOrder:n.aiOrder==="follow"||n.aiOrder==="capture"||n.aiOrder==="defend"?n.aiOrder:void 0,aimDir:r}}const hb=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class pb{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,c=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],l=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(l)*d,160+e()*80,Math.cos(l)*d],u=hb([f[0]-c[0],f[1]-c[1],f[2]-c[2]]),h=85+e()*35;this.shells.push({pos:c,dir:u,speed:h,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const Yt=(n,e,t)=>n<e?e:n>t?t:n,mb=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);class gb{ctx=null;master=null;sfx=null;noiseBuffer=null;reverbSend=null;masterValue;sfxValue;hidden=!1;listener=null;localEngine=null;localTread=null;localServo=null;localRepair=null;volcano=null;storm=null;bomber=null;gateHum=null;enemyEngines=new Map;droneLoops=new Map;missileLoops=new Map;lastAt=new Map;blockPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};chunkPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};shellPrev=new Map;flybyDone=new Set;liveFences=new Map;fencesSeeded=!1;selfDestructBeep=0;hoverAt=0;duckUntil=0;constructor(e,t){this.masterValue=Yt(e,0,1),this.sfxValue=Yt(t,0,1)}get started(){return this.ctx!==null}unlock(){if(this.ctx){if(this.hidden)return;this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t;try{t=new e({latencyHint:"interactive"})}catch{return}this.ctx=t;const i=t.createGain(),s=t.createGain(),r=t.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=8,r.ratio.value=12,r.attack.value=.003,r.release.value=.25,i.connect(r),r.connect(t.destination),s.connect(i),this.master=i,this.sfx=s;const o=Math.floor(t.sampleRate*2),a=t.createBuffer(1,o,t.sampleRate),c=a.getChannelData(0);for(let l=0;l<o;l++)c[l]=Math.random()*2-1;this.noiseBuffer=a,this.applyVolumes(),this.buildReverb(t),this.buildContinuousLoops(),t.state==="suspended"&&t.resume()}setVolumes(e,t){this.masterValue=Yt(e,0,1),this.sfxValue=Yt(t,0,1),this.applyVolumes()}setHidden(e){this.hidden=e,this.ctx&&(e?this.ctx.state==="running"&&this.ctx.suspend():this.ctx.state==="suspended"&&this.ctx.resume())}applyVolumes(){if(!this.ctx||!this.master||!this.sfx)return;const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.masterValue,e,.04),this.sfx.gain.setTargetAtTime(this.sfxValue,e,.04)}now(){return this.ctx?.currentTime??0}can(e,t){const i=this.now()*1e3,s=this.lastAt.get(e)??-1/0;return i-s<t?!1:(this.lastAt.set(e,i),!0)}buildReverb(e){if(!this.master)return;const i=Math.floor(e.sampleRate*1.5),s=e.createBuffer(2,i,e.sampleRate);for(let c=0;c<2;c++){const l=s.getChannelData(c);let d=0;for(let f=0;f<i;f++){const u=f/i,h=Math.random()*2-1;d=d*.55+h*.45,l[f]=d*Math.pow(1-u,2.6)*(c===0?.92:1)}}const r=e.createConvolver();r.buffer=s;const o=e.createGain();o.gain.value=.5;const a=e.createGain();a.gain.value=1,a.connect(r),r.connect(o),o.connect(this.master),this.reverbSend=a}distanceTo(e){const t=this.listener;return t?Math.hypot(e[0]-t.x,e[1]-t.y,e[2]-t.z):0}panner(e,t=12,i=260,s="HRTF"){const o=this.ctx.createPanner();return o.panningModel=s,o.distanceModel="inverse",o.refDistance=t,o.maxDistance=i,o.rolloffFactor=1.25,typeof o.positionX<"u"?(o.positionX.value=e[0],o.positionY.value=e[1],o.positionZ.value=e[2]):o.setPosition(e[0],e[1],e[2]),o}route(e,t={}){const i=this.ctx,s=this.sfx;if(!i||!s)return[];const r=[];let o=e,a=e;if(t.pos){if(t.air!==!1){const l=this.distanceTo(t.pos);if(l>14){const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=Yt(17e3*Math.exp(-l/85),600,17e3),d.Q.value=.4,o.connect(d),o=d,r.push(d)}}const c=this.panner(t.pos,t.ref??12,t.max??260,t.model??"HRTF");if(t.coneDir){const l=t.coneDir;typeof c.orientationX<"u"?(c.orientationX.value=l[0],c.orientationY.value=l[1],c.orientationZ.value=l[2]):c.setOrientation(l[0],l[1],l[2]),c.coneInnerAngle=70,c.coneOuterAngle=165,c.coneOuterGain=.3}o.connect(c),c.connect(s),a=c,r.push(c)}else o.connect(s);if(t.reverb&&this.reverbSend){const c=i.createGain();c.gain.value=t.reverb,a.connect(c),c.connect(this.reverbSend),r.push(c)}return r}tone(e,t,i,s={}){const r=this.ctx;if(!r||i<=0||this.hidden||s.pos&&this.distanceTo(s.pos)>(s.max??260)*1.1)return;const o=r.currentTime,a=Math.max(.004,s.attack??.008),c=r.createOscillator();c.type=s.type??"sine",c.frequency.setValueAtTime(Math.max(20,e),o),s.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s.endFreq),o+t);const l=r.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(i,o+a),l.gain.exponentialRampToValueAtTime(1e-4,o+t);let d=l;if(c.connect(l),s.filter){const u=r.createBiquadFilter();u.type=s.filter.type,u.frequency.value=s.filter.freq,u.Q.value=s.filter.q??.7,l.connect(u),d=u}const f=this.route(d,{pos:s.pos,ref:s.ref??12,max:s.max??260,air:s.air,coneDir:s.cone,reverb:s.reverb});c.start(o),c.stop(o+t+.03),c.onended=()=>{try{c.disconnect(),l.disconnect(),d.disconnect();for(const u of f)u.disconnect()}catch{}}}noiseBurst(e,t,i){const s=this.ctx,r=this.noiseBuffer;if(!s||!r||t<=0||this.hidden||i.pos&&this.distanceTo(i.pos)>(i.max??260)*1.1)return;const o=s.currentTime,a=s.createBufferSource();a.buffer=r,a.loop=!0;const c=s.createBiquadFilter();c.type=i.type??"lowpass",c.frequency.setValueAtTime(Math.max(40,i.freq),o),i.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(40,i.endFreq),o+e),c.Q.value=i.q??.8;const l=s.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(t,o+.006),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(c).connect(l);const d=this.route(l,{pos:i.pos,ref:i.ref??12,max:i.max??260,model:i.model??"HRTF",air:i.air,coneDir:i.cone,reverb:i.reverb});a.start(o),a.stop(o+e+.03),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect();for(const f of d)f.disconnect()}catch{}}}buildContinuousLoops(){!this.ctx||!this.sfx||!this.noiseBuffer||(this.localEngine=this.createEngineLoop(),this.localTread=this.createNoiseLoop("bandpass",700,.8,0),this.localServo=this.createServoLoop(),this.localRepair=this.createServoLoop(160),this.volcano=this.createNoiseLoop("lowpass",95,.7,0),this.storm=this.createNoiseLoop("highpass",1300,.9,0),this.gateHum=this.createNoiseLoop("bandpass",105,12,0,[0,1.2,0]),this.setLoopGain(this.localEngine,0),this.setLoopGain(this.localTread,0),this.setLoopGain(this.localServo,0),this.setLoopGain(this.localRepair,0),this.setLoopGain(this.volcano,0),this.setLoopGain(this.storm,0),this.setLoopGain(this.gateHum,0))}createEngineLoop(e){const t=this.ctx,i=t.createOscillator();i.type="sawtooth",i.frequency.value=52;const s=t.createOscillator();s.type="triangle",s.frequency.value=79,s.detune.value=9;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=260,r.Q.value=.9;const o=t.createGain();o.gain.value=0,i.connect(r),s.connect(r),r.connect(o);let a;return e?(a=this.panner(e,9,110,"HRTF"),o.connect(a),a.connect(this.sfx)):o.connect(this.sfx),i.start(),s.start(),{a:i,b:s,filter:r,gain:o,panner:a}}createNoiseLoop(e,t,i,s,r){const o=this.ctx,a=o.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;const c=o.createBiquadFilter();c.type=e,c.frequency.value=t,c.Q.value=i;const l=o.createGain();l.gain.value=s,a.connect(c).connect(l);let d;return r?(d=this.panner(r,10,100),l.connect(d),d.connect(this.sfx)):l.connect(this.sfx),a.start(),{source:a,filter:c,gain:l,panner:d}}createServoLoop(e=420){const t=this.ctx,i=t.createOscillator();i.type="triangle",i.frequency.value=e;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=e,s.Q.value=3;const r=t.createGain();return r.gain.value=0,i.connect(s).connect(r).connect(this.sfx),i.start(),{osc:i,filter:s,gain:r}}setLoopGain(e,t){!this.ctx||!e||e.gain.gain.setTargetAtTime(t,this.ctx.currentTime,.06)}createRotorLoop(e){const t=this.ctx,i=t.createOscillator();i.type="sawtooth",i.frequency.value=185;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=760,s.Q.value=1.7;const r=t.createGain();r.gain.value=.5;const o=t.createOscillator();o.type="square",o.frequency.value=21;const a=t.createGain();a.gain.value=.46,o.connect(a),a.connect(r.gain),i.connect(s),s.connect(r);const c=t.createGain();c.gain.value=0,r.connect(c);const l=this.panner(e,7,150);return c.connect(l),l.connect(this.sfx),i.start(),o.start(),{osc:i,lfo:o,lfoGain:a,filter:s,gain:c,panner:l}}killRotor(e){try{e.osc.stop(),e.lfo.stop(),e.osc.disconnect(),e.lfo.disconnect(),e.lfoGain.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}createMissileLoop(e){const t=this.ctx,i=t.createBufferSource();i.buffer=this.noiseBuffer,i.loop=!0;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1100,s.Q.value=.9;const r=t.createOscillator();r.type="sawtooth",r.frequency.value=120;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=520,o.Q.value=1.1;const a=t.createGain();a.gain.value=0,i.connect(s).connect(a),r.connect(o).connect(a);const c=this.panner(e,14,220);return a.connect(c),c.connect(this.sfx),i.start(),r.start(),{noise:i,osc:r,noiseFilter:s,oscFilter:o,gain:a,panner:c,prevDist:0}}killMissile(e){try{e.noise.stop(),e.osc.stop(),e.noise.disconnect(),e.osc.disconnect(),e.noiseFilter.disconnect(),e.oscFilter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}setPannerPos(e,t,i=.03){const s=this.now();typeof e.positionX<"u"?(e.positionX.setTargetAtTime(t[0],s,i),e.positionY.setTargetAtTime(t[1],s,i),e.positionZ.setTargetAtTime(t[2],s,i)):e.setPosition(t[0],t[1],t[2])}killEngine(e){try{e.a.stop(),e.b.stop(),e.a.disconnect(),e.b.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner?.disconnect()}catch{}}updateListener(e){this.listener=e;const t=this.ctx;if(!t)return;const i=t.listener;if(typeof i.positionX<"u"){const s=t.currentTime;i.positionX.setTargetAtTime(e.x,s,.01),i.positionY.setTargetAtTime(e.y,s,.01),i.positionZ.setTargetAtTime(e.z,s,.01),i.forwardX.setTargetAtTime(e.fx,s,.01),i.forwardY.setTargetAtTime(e.fy,s,.01),i.forwardZ.setTargetAtTime(e.fz,s,.01),i.upX.setTargetAtTime(e.ux,s,.01),i.upY.setTargetAtTime(e.uy,s,.01),i.upZ.setTargetAtTime(e.uz,s,.01)}else i.setPosition(e.x,e.y,e.z),i.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz)}update(e,t){if(!this.ctx)return;this.updateListener(t.listener);const{active:i,localAttached:s,local:r,command:o,world:a}=t,c=this.ctx.currentTime,l=Yt(Math.abs(r.speed)/Math.max(8,r.stats.topSpeed),0,1),d=i&&s&&r.alive&&a.bomber?.playerControlled!==!0;if(this.flushBlocks(),this.flushChunks(),this.updateFences(a),this.updateShellFlybys(e,a,i),s&&i&&r.selfDestructTick!==null&&r.selfDestructTick!==void 0){const u=Math.max(0,Math.ceil((r.selfDestructTick-a.tick)/60));u>0&&u!==this.selfDestructBeep&&(this.selfDestructBeep=u,this.tone(520+(10-Math.min(10,u))*38,.09,.03,{type:"square"}))}else this.selfDestructBeep=0;if(this.localEngine){const u=Yt(Math.abs(o.throttle),0,1),h=34+l*52+u*6;this.localEngine.a.frequency.setTargetAtTime(h,c,.08),this.localEngine.b.frequency.setTargetAtTime(h*1.5+2,c,.08),this.localEngine.filter.frequency.setTargetAtTime(180+l*520+u*220,c,.08),this.setLoopGain(this.localEngine,d?.018+l*.03+u*.01:0)}if(this.localTread){const u=Yt(Math.abs(r.speed)/Math.max(8,r.stats.topSpeed),0,1),h=Yt(Math.abs(o.turn),0,1);this.localTread.filter.frequency.setTargetAtTime(420+u*720,c,.08),this.setLoopGain(this.localTread,d?u*.018+h*.012:0)}if(this.localServo){const u=Yt(Math.abs(o.turretYaw),0,1),h=Yt(Math.abs(o.gunPitch),0,1);this.localServo.osc.frequency.setTargetAtTime(430+u*280+h*90,c,.04),this.localServo.filter.frequency.setTargetAtTime(500+u*380,c,.04),this.setLoopGain(this.localServo,d?u*.012+h*.007:0)}if(this.localRepair){const u=a.bases.find(m=>m.team===r.team),h=a.mode==="tdm"&&d&&!!u&&Math.hypot(r.x-u.repairX,r.z-u.repairZ)<=u.repairRadius;if(this.setLoopGain(this.localRepair,h?.012:0),h&&(this.localRepair.osc.frequency.setTargetAtTime(155,c,.2),this.can("repair",240))){const m=[u.repairX,.3,u.repairZ];this.noiseBurst(.06,.022,{type:"highpass",freq:2600,endFreq:1200,pos:m,ref:4,max:30,air:!1}),this.tone(980,.05,.012,{type:"sine",endFreq:1320,pos:m,ref:4,max:30,air:!1})}}const f=[];if(i)for(const u of a.tanks){if(!u.alive||u.stationary||s&&u.id===r.id)continue;const h=mb(u,r);if(!(h>110))if(f.length<4)f.push({id:u.id,tank:u,dist:h});else{let m=0;for(let v=1;v<f.length;v++)f[v].dist>f[m].dist&&(m=v);h<f[m].dist&&(f[m]={id:u.id,tank:u,dist:h})}}for(const[u,h]of this.enemyEngines)f.some(m=>m.id===u)||(this.killEngine(h),this.enemyEngines.delete(u));for(const u of f){let h=this.enemyEngines.get(u.id);h||(h=this.createEngineLoop([u.tank.x,.8,u.tank.z]),this.enemyEngines.set(u.id,h)),h.panner&&(typeof h.panner.positionX<"u"?(h.panner.positionX.setTargetAtTime(u.tank.x,c,.03),h.panner.positionY.setTargetAtTime(.8,c,.03),h.panner.positionZ.setTargetAtTime(u.tank.z,c,.03)):h.panner.setPosition(u.tank.x,.8,u.tank.z));const m=Yt(Math.abs(u.tank.speed)/Math.max(8,u.tank.stats.topSpeed),0,1);h.a.frequency.setTargetAtTime(36+m*50,c,.1),h.b.frequency.setTargetAtTime(60+m*72,c,.1),h.filter.frequency.setTargetAtTime(220+m*380,c,.1),this.setLoopGain(h,.022+m*.02)}if(this.updateDrones(i,a),this.updateMissiles(i,e,a),this.updateGateHum(i,a),a.bomber?.alive&&i){const u=a.bomber;this.bomber||(this.bomber=this.createMissileLoop([u.pos[0],u.pos[1],u.pos[2]])),this.setPannerPos(this.bomber.panner,u.pos);const h=Math.abs(u.speed);this.bomber.osc.frequency.setTargetAtTime(60+h*.85,c,.1),this.bomber.oscFilter.frequency.setTargetAtTime(380,c,.1),this.bomber.osc.detune.setTargetAtTime(0,c,.1),this.bomber.noiseFilter.frequency.setTargetAtTime(700+h*5,c,.1),this.bomber.noise.playbackRate.setTargetAtTime(Yt(.55+h/110,.55,1.4),c,.1),this.setLoopGain(this.bomber,u.playerControlled?.02:.038)}else this.bomber&&this.setLoopGain(this.bomber,0);if(this.volcano){const u=a.volcano.state,h=c<this.duckUntil?.45:1,m=u==="erupt"?.055:u==="rumble"?.03:u==="cooldown"?.012:.006;this.setLoopGain(this.volcano,i?m*h:0)}if(this.storm){const u=c<this.duckUntil?.45:1;this.setLoopGain(this.storm,i&&a.stormUntil>a.tick?.022*u:0)}}updateDrones(e,t){const i=this.listener;if(!i)return;const s=this.now(),r=[];if(e)for(const o of t.drones){if(!o.alive||!o.active)continue;const a=Math.hypot(o.x-i.x,o.y-i.y,o.z-i.z);if(!(a>130))if(r.length<3)r.push({id:o.id,x:o.x,y:o.y,z:o.z,dist:a});else{let c=0;for(let l=1;l<r.length;l++)r[l].dist>r[c].dist&&(c=l);a<r[c].dist&&(r[c]={id:o.id,x:o.x,y:o.y,z:o.z,dist:a})}}for(const[o,a]of this.droneLoops)r.some(c=>c.id===o)||(this.killRotor(a),this.droneLoops.delete(o));for(const o of r){let a=this.droneLoops.get(o.id);a||(a=this.createRotorLoop([o.x,o.y,o.z]),this.droneLoops.set(o.id,a)),this.setPannerPos(a.panner,[o.x,o.y,o.z]),a.osc.frequency.setTargetAtTime(168+o.id%6*7,s,.1),a.filter.frequency.setTargetAtTime(700+80/(1+o.dist*.02),s,.1),this.setLoopGain(a,.013)}}updateMissiles(e,t,i){const s=this.listener;if(!s)return;const r=this.now(),o=[];if(e)for(const a of i.missiles){if(!a.alive)continue;const c=Math.hypot(a.pos[0]-s.x,a.pos[1]-s.y,a.pos[2]-s.z);if(!(c>170))if(o.length<3)o.push({id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:c});else{let l=0;for(let d=1;d<o.length;d++)o[d].dist>o[l].dist&&(l=d);c<o[l].dist&&(o[l]={id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:c})}}for(const[a,c]of this.missileLoops)o.some(l=>l.id===a)||(this.killMissile(c),this.missileLoops.delete(a));for(const a of o){let c=this.missileLoops.get(a.id);c||(c=this.createMissileLoop([a.x,a.y,a.z]),c.prevDist=a.dist,this.missileLoops.set(a.id,c)),this.setPannerPos(c.panner,[a.x,a.y,a.z]);const l=(a.dist-c.prevDist)/Math.max(t,1/240);c.prevDist=a.dist;const d=Yt(-l*4.5,-480,620);c.osc.detune.setTargetAtTime(d,r,.05),c.osc.frequency.setTargetAtTime(92+a.speed*1.1,r,.08),c.noise.playbackRate.setTargetAtTime(Yt(.65+a.speed/80,.65,1.7),r,.08),c.noiseFilter.frequency.setTargetAtTime(900+a.speed*7,r,.08),this.setLoopGain(c,.03)}}updateGateHum(e,t){const i=this.gateHum;if(!i?.panner)return;const s=this.listener;if(!s||!e){this.setLoopGain(i,0);return}let r=null;for(const o of t.fences){if(o.kind==="shield"||!Li(t,o))continue;const a=(o.ax+o.bx)/2,c=(o.az+o.bz)/2,l=Math.hypot(a-s.x,c-s.z);(!r||l<r.dist)&&(r={x:a,z:c,dist:l})}if(!r||r.dist>90){this.setLoopGain(i,0);return}this.setPannerPos(i.panner,[r.x,1.2,r.z]),i.filter.frequency.setTargetAtTime(96+(1-r.dist/90)*26,this.now(),.12),this.setLoopGain(i,this.now()<this.duckUntil?.009:.02)}updateFences(e){const t=new Set;for(const i of e.fences){t.add(i.id);const s=Li(e,i),r=this.liveFences.get(i.id);if(this.liveFences.set(i.id,s),!this.fencesSeeded)continue;const o=[(i.ax+i.bx)/2,1.2,(i.az+i.bz)/2];r===!0&&!s?this.fenceBreak(o,i.kind==="shield"):r===void 0&&s&&i.kind==="shield"&&this.shieldDeploy(o)}for(const i of this.liveFences.keys())t.has(i)||this.liveFences.delete(i);this.fencesSeeded=!0}updateShellFlybys(e,t,i){const s=this.listener,r=new Set;for(const o of t.shells){r.add(o.id);const a=this.shellPrev.get(o.id);if(this.shellPrev.set(o.id,[o.pos[0],o.pos[1],o.pos[2]]),!s||!i||!a||this.flybyDone.has(o.id))continue;const c=o.pos[0]-a[0],l=o.pos[1]-a[1],d=o.pos[2]-a[2],f=c*c+l*l+d*d;if(f<.01)continue;const u=Yt(((s.x-a[0])*c+(s.y-a[1])*l+(s.z-a[2])*d)/f,0,1),h=a[0]+c*u,m=a[1]+l*u,v=a[2]+d*u,g=Math.hypot(h-s.x,m-s.y,v-s.z);g>3&&g<16&&(this.flybyDone.add(o.id),this.shellWhizz([h,m,v],g))}for(const o of this.shellPrev.keys())r.has(o)||this.shellPrev.delete(o);for(const o of this.flybyDone)r.has(o)||this.flybyDone.delete(o)}flushBlocks(){const e=this.blockPending;if(e.n===0||!this.can("crunch",40))return;const t=e.n,i=[e.x/t,e.y/t,e.z/t],s=Math.min(.15,.022+t*.006),r=e.wood/t,o=e.stone/t,a=e.metal/t;r>.2&&(this.noiseBurst(.11,s*(.65+r*.35),{type:"bandpass",freq:1050,endFreq:260,q:1.1,pos:i}),this.tone(128,.1,s*.35,{type:"triangle",endFreq:82,pos:i})),o>.2&&this.noiseBurst(.1,s*(.75+o*.25),{type:"lowpass",freq:680,endFreq:150,pos:i}),a>.2&&(this.noiseBurst(.08,s*(.55+a*.3),{type:"highpass",freq:2200,endFreq:650,pos:i}),this.tone(760+a*260,.13,s*.42,{type:"sine",endFreq:430,pos:i,reverb:.12})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}flushChunks(){const e=this.chunkPending;if(e.n===0||!this.can("chunk",110))return;const t=e.n,i=[e.x/t,e.y/t,e.z/t],s=Math.min(.13,.02+t*.009),r=e.wood/t,o=e.stone/t,a=e.metal/t;r>.2&&(this.noiseBurst(.35,s,{type:"bandpass",freq:620,endFreq:150,q:.8,pos:i,reverb:.2}),this.tone(112,.28,s*.4,{type:"triangle",endFreq:64,pos:i})),o>.2&&this.noiseBurst(.3,s*.9,{type:"lowpass",freq:420,endFreq:90,pos:i,reverb:.28}),a>.2&&(this.noiseBurst(.24,s*.8,{type:"bandpass",freq:1700,endFreq:480,q:1,pos:i,reverb:.2}),this.tone(640,.3,s*.35,{type:"sine",endFreq:260,pos:i})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}shellWhizz(e,t){const i=Yt(1-t/16,0,1);this.noiseBurst(.12,.025+i*.07,{type:"highpass",freq:2800,endFreq:650,pos:e,ref:2.5,max:50,air:!1}),this.tone(1750,.11,.012+i*.02,{type:"sine",endFreq:880,pos:e,ref:2.5,max:50,air:!1})}fenceBreak(e,t){this.noiseBurst(.32,t?.07:.09,{type:"bandpass",freq:1700,endFreq:220,q:.9,pos:e,reverb:.28}),this.tone(t?280:150,.42,t?.055:.07,{type:"sawtooth",endFreq:42,pos:e,filter:{type:"lowpass",freq:700}}),t||this.noiseBurst(.8,.06,{type:"lowpass",freq:320,endFreq:60,pos:e,reverb:.35})}shieldDeploy(e){this.tone(130,.38,.045,{type:"sawtooth",endFreq:560,pos:e}),this.noiseBurst(.35,.035,{type:"bandpass",freq:500,endFreq:2400,q:.7,pos:e})}event(e,t,i,s,r=!0){if(this.ctx)switch(e.kind){case"fire":this.cannon(e.pos,r&&e.owner===t,e.dir);break;case"defenseFire":this.tone(1150,.045,.035,{type:"square",endFreq:720,pos:e.pos});break;case"defenseVolley":this.beepSequence([880,1040,1280],.035,.025);break;case"shellImpact":this.impact(e.pos,e.surface);break;case"tankHit":this.tankHit(e.pos,r&&e.id===t);break;case"blockDestroyed":{const o=this.blockPending;o.n++,o.x+=e.pos[0],o.y+=e.pos[1],o.z+=e.pos[2],e.material==="wood"?o.wood++:e.material==="stone"?o.stone++:o.metal++;break}case"explosion":this.explosion(e.pos,e.source,e.radius);break;case"tankKilled":this.explosion(e.pos,"tank",5),r&&e.id===t&&this.deathTone();break;case"selfDestructArmed":r&&e.id===t?this.warningBeeps(3):this.tone(620,.12,.03,{type:"square",pos:e.pos});break;case"kill":e.what==="missile"?(this.noiseBurst(.16,.07,{type:"highpass",freq:2600,endFreq:700,reverb:.2}),this.tone(150,.2,.05,{type:"sine",endFreq:48})):(this.noiseBurst(.5,.08,{type:"lowpass",freq:900,endFreq:120,reverb:.4}),this.tone(70,.55,.05,{type:"sine",endFreq:30}));break;case"scanPing":this.ping(e.pos,e.owner===void 0||r&&e.owner===t);break;case"bomberInbound":this.siren(e.pos);break;case"superSpawn":this.superHorn(e.pos);break;case"volcanoRumble":this.noiseBurst(2.2,.05,{freq:70,type:"lowpass",max:800,reverb:.5}),this.tone(33,2.4,.035,{endFreq:24,type:"sine",reverb:.4});break;case"volcanoErupt":this.explosion([0,3,0],"volcano",30),this.noiseBurst(3.5,.08,{freq:55,type:"lowpass",max:1e3,reverb:.7});break;case"ionStorm":this.stormBurst();break;case"meteorInbound":this.tone(1400,.7,.045,{endFreq:280,type:"sine",pos:e.pos,max:400,reverb:.25});break;case"missileLock":r&&e.targetId===t?this.warningBeeps(2):this.tone(980,.08,.018,{type:"square",pos:e.pos});break;case"matchEnd":s===i?this.cadence([392,523,659,784],.16,.09):s===null?this.cadence([330,294,247],.18,.07):this.cadence([330,277,220],.18,.07);break;case"bombTelegraph":this.tone(900,.6,.03,{endFreq:220,type:"sine",pos:e.pos,max:350,reverb:.15});break;case"powerupEarned":{const o=e.powerup==="artillery"?[440,554,659,880]:e.powerup==="supertank"?[220,330,440]:e.powerup==="bomber"?[330,392,494]:[392,523,659];this.cadence(o,.09,r&&e.owner===t?.07:.03);break}case"powerupUsed":e.powerup==="missile"?this.missileLaunch([0,1,0]):e.powerup==="supertank"?this.superHorn([0,1,0]):e.powerup==="bomber"&&this.siren([0,10,0]);break;case"artilleryCalled":this.siren(e.pos);break;case"baseCaptured":this.cadence(e.team===i?[392,523,659,784]:[330,277,220],.18,.08);break;case"baseStageCaptured":this.cadence(e.team===i?[392,523,659]:[330,294,247],.12,.06);break;case"droneLaunched":this.tone(260,.18,.035,{type:"sawtooth",endFreq:520,pos:e.pos}),this.noiseBurst(.25,.025,{type:"bandpass",freq:900,endFreq:1800,pos:e.pos});break;case"droneKilled":this.noiseBurst(.12,.07,{type:"bandpass",freq:1400,endFreq:500,pos:e.pos}),this.tone(180,.22,.025,{type:"sawtooth",endFreq:60,pos:e.pos});break;case"aiOrder":e.team===i&&this.beepSequence(e.order==="defend"?[330,330]:[520,660],.06,.03);break;case"chunkDetached":{if(!e.pos)break;const o=this.chunkPending;o.n++,o.x+=e.pos[0],o.y+=e.pos[1],o.z+=e.pos[2],e.material==="wood"?o.wood++:e.material==="stone"?o.stone++:o.metal++;break}}}ui(e){if(this.ctx)switch(e){case"click":this.tone(760,.045,.025,{type:"square"});break;case"hover":{const t=this.now()*1e3;if(t-this.hoverAt<55)return;this.hoverAt=t,this.tone(1040,.025,.012,{type:"sine"});break}case"select":this.beepSequence([620,880],.04,.025);break;case"error":this.beepSequence([220,196],.09,.04);break;case"ready":this.beepSequence([520,660],.05,.025);break;case"countdown":this.tone(660,.08,.03,{type:"square"});break;case"start":this.cadence([392,523,659],.1,.05);break;case"win":this.cadence([392,523,659,784],.16,.08);break;case"lose":this.cadence([330,277,220],.18,.07);break;case"join":this.beepSequence([440,528,660],.045,.024);break;case"leave":this.beepSequence([440,370,294],.055,.02);break}}cannon(e,t,i){const s=t?void 0:e,r=t?void 0:i;this.noiseBurst(.13,t?.22:.09,{type:"lowpass",freq:2400,endFreq:500,pos:s,ref:18,cone:r,reverb:t?.12:.22}),this.tone(t?92:80,.18,t?.18:.07,{type:"sine",endFreq:42,pos:s,ref:18,cone:r}),this.noiseBurst(.035,t?.06:.025,{type:"highpass",freq:1800,pos:s,ref:18,cone:r})}impact(e,t){if(this.can("impact",22)){if(t==="fence"){this.noiseBurst(.1,.06,{type:"highpass",freq:3200,endFreq:900,pos:e,reverb:.15}),this.tone(1450,.12,.03,{type:"sawtooth",endFreq:420,pos:e});return}if(t==="tank"){this.noiseBurst(.06,.03,{type:"bandpass",freq:900,endFreq:260,pos:e});return}if(t==="structure"){this.noiseBurst(.09,.07,{type:"lowpass",freq:900,endFreq:220,pos:e}),this.tone(220,.08,.03,{endFreq:90,pos:e});return}this.noiseBurst(.08,.05,{type:"lowpass",freq:1100,endFreq:260,pos:e}),this.tone(150,.07,.02,{endFreq:70,pos:e})}}tankHit(e,t){if(!this.can("tankHit",55))return;const i=t?.16:.13;this.noiseBurst(.22,i,{type:"bandpass",freq:1900,endFreq:260,q:.9,pos:e,reverb:.22}),this.tone(t?72:82,.28,i*.9,{type:"sine",endFreq:32,pos:e,reverb:.18}),this.tone(430,.36,i*.42,{type:"triangle",endFreq:130,pos:e,filter:{type:"lowpass",freq:1500},reverb:.15}),this.noiseBurst(.1,i*.65,{type:"highpass",freq:2800,endFreq:900,pos:e}),this.noiseBurst(.35,i*.5,{type:"lowpass",freq:320,endFreq:55,pos:e,reverb:.25}),t&&this.tone(65,.5,.05,{type:"sawtooth",endFreq:30,pos:e,reverb:.2})}explosion(e,t,i){const s=t==="volcano"||t==="meteor"||t==="artillery"||t==="bomb"||t==="selfDestruct",r=t==="airburst"||t==="drone"||t==="caltrops",o=t==="mine",a=t==="caltrops"||t==="drone";s&&(this.duckUntil=Math.max(this.duckUntil,this.now()+1.2));const c=s?1.1:r?.22:.55,l=Yt((s?.16:r?.07:.11)+i*.004,.05,.22);this.noiseBurst(c,l,{type:s?"lowpass":a?"highpass":"lowpass",freq:s?480:o?600:a?2600:1500,endFreq:s?60:o?90:a?700:180,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.5:o?.12:.2}),this.tone(s?46:o?55:72,c*.9,l*.7,{type:"sine",endFreq:22,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.4:0}),(t==="ammo"||t==="volcano")&&this.noiseBurst(c*1.2,l*.45,{type:"lowpass",freq:300,endFreq:80,pos:e,reverb:.35}),a&&this.noiseBurst(.18,l*.25,{type:"bandpass",freq:2200,endFreq:700,pos:e})}missileLaunch(e){this.noiseBurst(.45,.055,{type:"bandpass",freq:900,endFreq:240,pos:e,max:400,reverb:.2}),this.tone(160,.5,.035,{type:"sawtooth",endFreq:70,pos:e,max:400})}siren(e){const t=this.ctx;if(!t)return;const i=t.currentTime;for(let s=0;s<4;s++){const r=i+s*.18,o=t.createOscillator();o.type="square",o.frequency.value=s%2?660:440;const a=t.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.045,r+.01),a.gain.exponentialRampToValueAtTime(1e-4,r+.16),o.connect(a);const c=this.route(a,{pos:e,ref:10,max:300});o.start(r),o.stop(r+.17),o.onended=()=>{try{o.disconnect(),a.disconnect();for(const l of c)l.disconnect()}catch{}}}}superHorn(e){this.tone(70,.7,.07,{type:"sawtooth",endFreq:52,pos:e,filter:{type:"lowpass",freq:300},reverb:.25}),this.tone(105,.7,.045,{type:"triangle",endFreq:78,pos:e})}ping(e,t){this.tone(t?980:760,.12,t?.04:.025,{type:"sine",endFreq:560,pos:t?void 0:e})}warningBeeps(e){const t=Array.from({length:e},(i,s)=>s%2?760:620);this.beepSequence(t,.08,.035)}beepSequence(e,t,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const c=r+a*t,l=s.createOscillator(),d=s.createGain();l.type="square",l.frequency.value=o,d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(i,c+.006),d.gain.exponentialRampToValueAtTime(1e-4,c+t*.8),l.connect(d).connect(this.sfx),l.start(c),l.stop(c+t),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}}})}cadence(e,t,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const c=r+a*t,l=s.createOscillator(),d=s.createGain();l.type=a===e.length-1?"sine":"triangle",l.frequency.value=o,d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(i,c+.008),d.gain.exponentialRampToValueAtTime(1e-4,c+t*1.6),l.connect(d).connect(this.sfx),l.start(c),l.stop(c+t*1.8),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}}})}deathTone(){this.cadence([196,147,98],.22,.07),this.noiseBurst(.7,.08,{type:"lowpass",freq:260,endFreq:60})}stormBurst(){this.noiseBurst(.8,.035,{type:"highpass",freq:1500,endFreq:700}),this.tone(180,.6,.025,{type:"sawtooth",endFreq:90})}}function xb(n,e){return new gb(n,e)}const vb=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function zd(n,e,t="cells",i=!1){const s=[],r=new Map,o=he,a=p=>(p-n.size.x/2)*o,c=p=>p*o,l=p=>(p-n.size.z/2)*o,d=(p,y,S,M)=>[a(y+p[0]),c(S+p[1]),l(M+p[2])],f=128,u=f*f*f,h=(p,y,S)=>(p*f+y)*f+S;for(let p=e.z0;p<=e.z1;p++)for(let y=e.y0;y<=e.y1;y++)for(let S=e.x0;S<=e.x1;S++)if(Vt(n,S,y,p))for(const{d:M,corners:A}of vb){if(Vt(n,S+M[0],y+M[1],p+M[2]))continue;const C=A.map(D=>d(D,S,y,p));if(!i)for(const D of[0,1,2,0,2,3])s.push(...C[D]);for(let D=0;D<4;D++){const z=A[D],T=A[(D+1)%4];if(t==="silhouette"){const K=z[0]!==T[0]?0:z[1]!==T[1]?1:2,j=M[0]!==0?0:M[1]!==0?1:2,ne=3-K-j,ye=[0,0,0];if(ye[ne]=z[ne]===1?1:-1,Vt(n,S+ye[0],y+ye[1],p+ye[2])&&!Vt(n,S+ye[0]+M[0],y+ye[1]+M[1],p+ye[2]+M[2]))continue}const E=S+z[0],k=y+z[1],F=p+z[2],w=S+T[0],I=y+T[1],G=p+T[2],W=h(E,k,F),te=h(w,I,G),X=W<te?W*u+te:te*u+W;r.has(X)||r.set(X,[a(E),c(k),l(F),a(w),c(I),l(G)])}}const m=new pt;m.setAttribute("position",new ct(s,3));const v=[];for(const p of r.values())v.push(...p);const g=new pt;return g.setAttribute("position",new ct(v,3)),{faces:m,edges:g}}function kd(n,e="cells",t=!1){return zd(n,{x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},e,t)}const _o=[200,140,90,50,30],_b=_o[0],Mb=4e3;function Sb(n,e){const t=_o.indexOf(n),i=t<0?0:t,s=Math.max(0,Math.min(_o.length-1,i+(e?1:-1)));return _o[s]}function yb(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),c=-(n*o+e*r)*(s/i);const l=Math.hypot(a,c),d=l>s;return d&&(a*=s/l,c*=s/l),{x:a,y:c,clamped:d}}function Wh(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function Ud(n,e){return n+e}function Hi(n,e=0){return e-n}function Eb(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function Tb(n,e,t){return t-Math.atan2(n,e)}const Fn=58,P0=12,Xh=P0+Fn*2+18,bb=62,qh=[16729139,16723245,13840175,12986408,12000284];function Ab(n,e=255,t=!1){return"#"+(t?16723245:qh[Math.abs(n)%qh.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function Rb(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function Cb(n){return .35+.65*(.5+.5*Math.sin(n/120))}function wb(n,e){return n&&e>0}function Pb(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{n.width=window.innerWidth,n.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(c){const l=document.createElement("div");for(l.className="alert",l.textContent=c,t.append(l),setTimeout(()=>l.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function o(c,l,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(c+Math.sin(d)*f,l-Math.cos(d)*f),e.lineTo(c+Math.sin(d+2.55)*f*.75,l-Math.cos(d+2.55)*f*.75),e.lineTo(c+Math.sin(d-2.55)*f*.75,l-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(c){const l=n.width,d=n.height;e.clearRect(0,0,l,d);const f=c.palette,u=f.hud,h=c.directorFree?0:Ud(c.heading,c.turretYaw);c.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",l/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",l/2,60),e.shadowBlur=0,e.textAlign="left");const m=l/2,v=P0+Fn;e.save(),e.beginPath(),e.arc(m,v,Fn+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(m,v,Fn,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(m,v,Fn*30/c.radarRange,0,Math.PI*2),e.stroke();const g=Hi(h,h),p=Wh(g,Fn);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(m,v),e.lineTo(m+p.x,v+p.y),e.stroke();const y=(w,I)=>{const G=yb(w-c.x,I-c.z,h,c.radarRange,Fn-3);return{x:m+G.x,y:v+G.y}},S=c.team===0?"#39ff6b":"#ff4433",M=c.team===0?"#ff4433":"#39ff6b";if(c.storm){e.fillStyle=u+"66";for(let w=0;w<60;w++){const I=Math.random()*Math.PI*2,G=Math.random()*Fn;e.fillRect(m+Math.sin(I)*G,v-Math.cos(I)*G,1.5,1.5)}}else{for(const w of c.bases){if(Math.hypot(w.x-c.x,w.z-c.z)>c.radarRange)continue;const I=y(w.x,w.z),G=w.team===c.team?S:M;e.fillStyle=G+"22",e.fillRect(I.x-4,I.y-4,8,8),e.strokeStyle=G+"cc",e.lineWidth=2,e.strokeRect(I.x-4,I.y-4,8,8)}for(const w of c.allies){const I=y(w.x,w.z),G=Hi(w.heading,h),W=Hi(w.heading+w.turretYaw,h);o(I.x,I.y,G,w.super?8.5:6,S),e.strokeStyle=S+"cc",e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(I.x+Math.sin(W)*11,I.y-Math.cos(W)*11),e.stroke()}if(c.known)for(const[w,I]of c.known){const G=y(I.x,I.z),W=c.tick-I.tick,te=I.source==="gunfire"||I.source==="ping"?Math.max(0,1-W/180):1,X=Math.floor(te*255),K=c.superIds.has(w),j=c.contactColors.get(w),ne=j!==void 0?`#${j.toString(16).padStart(6,"0")}${X.toString(16).padStart(2,"0")}`:Ab(w,X,K),ye=c.tankHeadings.get(w)??I.heading,ze=c.tankTurrets.get(w)??I.turretYaw??0;o(G.x,G.y,Hi(ye,h),K?8.5:6,ne);const qe=Hi(ye+ze,h);e.strokeStyle=ne,e.beginPath(),e.moveTo(G.x,G.y),e.lineTo(G.x+Math.sin(qe)*11,G.y-Math.cos(qe)*11),e.stroke()}e.fillStyle="#35e0ff";for(const w of c.scanners){const I=y(w.x,w.z);e.beginPath(),e.moveTo(I.x,I.y-6),e.lineTo(I.x+6,I.y),e.lineTo(I.x,I.y+6),e.lineTo(I.x-6,I.y),e.closePath(),e.fill()}if(c.scanPulses.length){e.save(),e.beginPath(),e.arc(m,v,Fn,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const w of c.scanPulses){const I=y(w.x,w.z),G=Math.max(0,Math.min(1,w.progress));e.strokeStyle=`rgba(53,224,255,${(1-G).toFixed(3)})`,e.beginPath(),e.arc(I.x,I.y,5+G*26,0,Math.PI*2),e.stroke()}e.restore()}if(!c.directorFree){for(const w of c.mineBlips){const I=y(w.x,w.z);e.fillStyle=w.armed?f.worldCss:f.worldCss+"55",e.fillRect(I.x-2.5,I.y-2.5,5,5)}for(const w of c.caltropBlips){const I=y(w.x,w.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(I.x-3,I.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const w of c.shieldLines){const I=y(w.ax,w.az),G=y(w.bx,w.bz);e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(G.x,G.y),e.stroke()}}for(const w of c.missiles){const I=y(w.x,w.z),G=(w.targeted?7+Math.sin(c.tick*.4)*2:5)*w.scale,W=w.owned?f.worldCss:"#ff4433";o(I.x,I.y,Hi(w.heading,h),G,W)}if(c.bomber&&c.bomberBlip){const w=y(c.bomber.x,c.bomber.z);o(w.x,w.y,Hi(c.bomber.heading,h),8,c.bomberRun?f.worldCss:"#ff4433")}}if(c.threatBearing){const w=c.threatBearing.angle,I=Fn-5,G=m+Math.sin(w)*I,W=v-Math.cos(w)*I,te=Math.max(0,Math.min(1,c.threatBearing.progress)),X=te<.55?1:Math.max(0,(1-te)/.45),K=11+Math.sin(c.now/110)*2;o(G,W,w,K+4,`rgba(0,0,0,${(X*.75).toFixed(3)})`),o(G,W,w,K,`rgba(255,204,0,${X.toFixed(3)})`)}o(m,v,Hi(c.heading,h),8,f.worldCss);const A=Wh(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(m,v),e.lineTo(m+A.x,v+A.y),e.stroke(),e.font="13px monospace",e.textAlign="left",c.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(c.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(c.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(c.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${c.lives}`,12,52));const C=Math.floor(c.secondsLeft/60),D=Math.floor(c.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(C).padStart(2,"0")}:${String(D).padStart(2,"0")}`,m-Fn-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(c.radarRange)}M`,m-Fn-14,48),c.mode==="tdm"&&c.squadOrder&&(e.textAlign="left",e.fillStyle=S,e.fillText(`SQUAD · ${c.squadOrder==="follow"?"FOLLOW ME":c.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const z=c.mode==="tdm"?c.captures.filter(w=>w.progress>0||w.attackers>0):[];if(z.length){e.font="bold 11px monospace",e.textAlign="center";let w=Xh;for(const I of z){const G=I.baseTeam===c.team,W=I.attackers>0&&I.defenders>0,te=W?"#ffaa33":G?M:S,X=G?W?"BASE CONTESTED":"BASE UNDER ATTACK":W?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=te,e.fillText(`${X} · STAGE ${Math.min(I.stage+1,3)}/3 · ${Math.round(I.progress*100)}%`,l/2,w),e.fillStyle=te+"33",e.fillRect(l/2-120,w+5,240,5),e.fillStyle=te,e.fillRect(l/2-120,w+5,240*I.progress,5),w+=24}e.textAlign="left"}const T=`${Xh+z.length*24+8}px`;if(t.style.top!==T&&(t.style.top=T),c.alive&&!c.bomberRun&&!c.directorFree){const w=c.aim?Math.max(24,Math.min(l-24,c.aim.x*l)):l/2,I=c.aim?Math.max(24,Math.min(d-54,c.aim.y*d)):d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(w-10,I),e.lineTo(w-4,I),e.moveTo(w+4,I),e.lineTo(w+10,I),e.moveTo(w,I-10),e.lineTo(w,I-4),e.moveTo(w,I+4),e.lineTo(w,I+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(w,I,15,-Math.PI/2,-Math.PI/2+Math.PI*2*c.cooldownFrac),e.stroke();const G=I-c.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(w-6,G),e.lineTo(w+6,G),e.stroke(),c.aim){const W=c.aim.moon?"MOON · 384,400 km":c.aim.hit?`${Math.round(c.aim.distance)}m`:"---";e.font="bold 11px monospace",e.textAlign="left",e.textBaseline="top";const te=e.measureText(W).width;let X=w+20;X+te>l-8&&(X=w-20-te),e.fillStyle="rgba(0,0,0,0.6)",e.fillRect(X-2,I+14,te+4,14),e.fillStyle=c.aim.moon?f.hud:f.worldCss+"dd",e.fillText(W,X,I+15),e.textBaseline="alphabetic",e.textAlign="left"}if(c.threatBearing){const W=Math.max(0,Math.min(1,c.threatBearing.progress)),te=W<.55?1:Math.max(0,(1-W)/.45),X=c.threatBearing.angle,K=27,j=w+Math.sin(X)*K,ne=I-Math.cos(X)*K,ye=w+Math.sin(X)*(K-8),ze=I-Math.cos(X)*(K-8),qe=Math.cos(X)*6,ke=Math.sin(X)*6;e.strokeStyle=`rgba(0,0,0,${(te*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(ye+qe,ze+ke),e.lineTo(j,ne),e.lineTo(ye-qe,ze-ke),e.stroke(),e.strokeStyle=`rgba(255,204,0,${te.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(ye+qe,ze+ke),e.lineTo(j,ne),e.lineTo(ye-qe,ze-ke),e.stroke()}}if(c.deathcam){const w=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const I=e.measureText(c.deathcam).width;e.fillStyle=u+"20",e.fillRect(l/2-I/2-16,w-22,I+32,32),e.fillStyle=u,e.fillText(c.deathcam,l/2,w),e.textAlign="left"}if(c.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",l/2,d*.28),c.bomberSecondsLeft!==null){const w=Math.max(0,Math.ceil(c.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=w<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${w}s`,l/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",l/2,d*.28+38),e.textAlign="left"}if(c.alive&&c.missileLocks>0){const w=d*.82,I=Cb(c.now),G=Rb(c.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const W=e.measureText(G).width;e.fillStyle=u+Math.floor(I*32).toString(16).padStart(2,"0"),e.fillRect(l/2-W/2-16,w-22,W+32,32),e.strokeStyle=u+Math.floor(I*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(l/2-W/2-16,w-22,W+32,32),e.fillStyle=u+Math.floor(I*255).toString(16).padStart(2,"0"),e.fillText(G,l/2,w),e.textAlign="left"}if(c.alive&&wb(c.pointDefense,c.missileLocks)){const w=.7+.3*(.5+.5*Math.sin(c.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(w*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",l/2,d*.82+30),e.textAlign="left"}const E=d*.68,k=w=>{e.font="bold 13px monospace",e.textAlign="center";const I=e.measureText(w).width;e.fillStyle=u+"18",e.fillRect(l/2-I/2-12,E-19,I+24,28),e.fillStyle=u,e.fillText(w,l/2,E),e.textAlign="left"};if(c.spectator?k(c.respawnReady?`SPECTATING ${c.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${c.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(c.spectator.secondsLeft)}s`):c.respawnReady&&k("PRESS SPACE TO RESPAWN"),c.alive&&!c.bomberRun&&!c.directorFree&&c.status.drive<=0){const w=c.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(c.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==w&&(i.textContent=w),i.style.display="block"}else i.style.display="none";if(c.alive&&!c.directorFree&&c.selfDestructSeconds!==null&&c.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(c.selfDestructSeconds)}s`,l/2,d-96),e.textAlign="left"),!c.directorFree){const w=[["HULL",c.status.hull],["CORE",c.status.core],["DRIVE",c.status.drive],["WEAPON",c.status.weapon]],I=50,G=78,W=c.mobile?62:d-78;e.font="10px monospace",w.forEach(([te,X],K)=>{const j=W+K*14;e.fillStyle=u+"cc",e.fillText(te,12,j+4),e.fillStyle=u+"22",e.fillRect(I,j-3,G,7),e.fillStyle=X<.35?u:f.worldCss,e.fillRect(I,j-3,G*X,7),e.strokeStyle=u+"77",e.strokeRect(I+.5,j-2.5,G-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(X*100)}%`,I+G+7,j+4)})}if(!c.mobile&&!c.directorFree){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${c.streak}`,l-12,d-108);const w=[];if(c.powerups.missile&&w.push("1 MISSILE"),c.powerups.supertank&&w.push("2 SUPERTANK"),c.powerups.bomber&&w.push("3 BOMBER"),c.powerups.artillery&&w.push("4 ARTILLERY"),w.length&&(e.fillStyle="#ffaa33",e.fillText(w.join(" · "),l-12,d-94)),e.textAlign="left",c.ability){const I=c.ability.charges>0&&c.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=I?u:u+"77";const G=c.ability.charges<=0?" · EMPTY":c.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${c.ability.code} ×${c.ability.charges}${G}`,l-12,d-80),e.textAlign="left"}}c.repairing&&!c.directorFree&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",l/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",c.killfeed.slice(-4).forEach((w,I)=>{const G=c.now-w.born,W=Math.max(0,1-G/6e3);e.fillStyle=u+Math.floor(W*220).toString(16).padStart(2,"0"),e.fillText(w.text,l-12,bb+I*14)}),e.textAlign="left"}return{canvas:n,selfDestructButton:i,draw:a,alert:r}}function Lb(n,e){return(n?1:0)-(e?1:0)}function Db(n,e){return(n?1:0)-(e?1:0)}function Yh(n,e,t,i=3.2,s=9){const o=(e===0||n!==0&&Math.sign(e)!==Math.sign(n)?s:i)*Math.max(0,Math.min(t,.1));return n+Math.max(-o,Math.min(o,e-n))}const En=new Set;let Kh=!1,$h=!1,Zh=!1,jh=!1,Mr=!1,Sr=!1,xs=null,yr=null,Ic=!1;const tn={throttle:0,turn:0,turretYaw:0,gunPitch:0};let mc=!1,gc=!1,Jr=0,Qr=0;const Ib=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyG","KeyH"]);function zb(n){const e=n.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||Ib.has(n.code)&&(n.preventDefault(),En.add(n.code),n.repeat||(n.code==="Space"?Mr=!0:n.code==="KeyE"?Sr=!0:n.code==="Digit1"?xs="missile":n.code==="Digit2"?xs="supertank":n.code==="Digit3"?xs="bomber":n.code==="Digit4"?xs="artillery":n.code==="KeyB"?Ic=!0:n.code==="KeyF"?yr="follow":n.code==="KeyG"?yr="capture":n.code==="KeyH"&&(yr="defend")))}function kb(n){En.delete(n.code)}function Ub(){En.clear(),tn.throttle=0,tn.turn=0,tn.turretYaw=0,tn.gunPitch=0,mc=!1,gc=!1}function Aa(n){const e=t=>Math.max(-1,Math.min(1,t));n.throttle!==void 0&&(tn.throttle=e(n.throttle)),n.turn!==void 0&&(tn.turn=e(n.turn)),n.turretYaw!==void 0&&(tn.turretYaw=e(n.turretYaw)),n.gunPitch!==void 0&&(tn.gunPitch=e(n.gunPitch))}function Ra(n,e){n==="fire"?(e&&!mc&&(Mr=!0),mc=e):(e&&!gc&&(Sr=!0),gc=e)}function Nb(){window.addEventListener("keydown",zb),window.addEventListener("keyup",kb),window.addEventListener("blur",Ub)}function Fb(){Ic=!0}function L0(n=1/60){const e=Ti();e.throttle=(En.has("KeyW")?1:0)-(En.has("KeyS")?1:0),e.turn=Db(En.has("KeyA"),En.has("KeyD"));const t=Lb(En.has("ArrowLeft"),En.has("ArrowRight")),i=(En.has("ArrowUp")?1:0)-(En.has("ArrowDown")?1:0);Jr=Yh(Jr,t,n),Qr=Yh(Qr,i,n),e.turretYaw=Jr,e.gunPitch=Qr,(tn.throttle!==0||tn.turn!==0||tn.turretYaw!==0||tn.gunPitch!==0)&&(e.throttle=tn.throttle,e.turn=tn.turn,e.turretYaw=tn.turretYaw,e.gunPitch=tn.gunPitch,Jr=e.turretYaw,Qr=e.gunPitch);const s=En.has("Space")||mc;s&&!Kh&&(Mr=!0),Kh=s,e.fire=s;const r=En.has("KeyE")||gc;r&&!$h&&(Sr=!0),$h=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const c=v=>Math.abs(v)>.15?v:0,l=c(a.axes[0]??0),d=c(a.axes[1]??0),f=c(a.axes[2]??0),u=c(a.axes[3]??0),h=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,m=!!a.buttons[2]?.pressed;if(h&&!Zh&&(Mr=!0),m&&!jh&&(Sr=!0),Zh=h,jh=m,l||d||f||u||h||m){e.throttle=-d,e.turn=-l,e.turretYaw=-f,e.gunPitch=-u,Jr=e.turretYaw,Qr=e.gunPitch,e.fire=h,e.deploy=m;break}}return e.firePressed=Mr,e.deployPressed=Sr,xs&&(e.powerup=xs),Ic&&(e.selfDestruct=!0),yr&&(e.aiOrder=yr),e}function Ls(n){Mr=!1,Sr=!1,xs=null,yr=null,Ic=!1,n&&(n.firePressed=!1,n.deployPressed=!1,n.powerup=void 0,n.selfDestruct=!1,n.aiOrder=void 0)}const jn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class Hb{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new pt;i.setAttribute("position",new Dn(this.pos,3).setUsage(tf)),i.setAttribute("color",new Dn(this.col,3).setUsage(tf));const s=new md({vertexColors:!0,blending:yo,depthWrite:!1,transparent:!0,fog:t});this.object=new hm(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,c,l,d,f=.5,u=0,h=0,m=0){const v=this.cursor++%this.max*15,g=this.p;g[v]=e,g[v+1]=t,g[v+2]=i,g[v+3]=s,g[v+4]=r,g[v+5]=o,g[v+6]=a,g[v+7]=a,g[v+8]=f,g[v+9]=c,g[v+10]=l,g[v+11]=d,g[v+12]=u,g[v+13]=h,g[v+14]=m}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],c=t[s+14];o===0&&a===0&&c===0&&(o=t[s+3],a=t[s+4],c=t[s+5]);const l=Math.hypot(o,a,c)||1,d=t[s+8]/l;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*d,this.pos[r+4]=t[s+1]-a*d,this.pos[r+5]=t[s+2]-c*d;const f=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*f,this.col[r+1]=this.col[r+4]=t[s+10]*f,this.col[r+2]=this.col[r+5]=t[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const Ja={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Oo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ob=new gm(-1,1,1,-1,0,1);class Bb extends pt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const Gb=new Bb;class D0{constructor(e){this._mesh=new Nt(Gb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ob)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ou extends Oo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pr.clone(e.uniforms),this.material=new un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new D0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jh extends Oo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Vb extends Oo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Wb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ie);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ou(Ja),this.copyPass.material.blending=Ri,this.clock=new cv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Jh!==void 0&&(o instanceof Jh?i=!0:o instanceof Vb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Xb extends Oo{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new je}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const qb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ir extends Oo{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:Ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Ln(r,o,{type:Ci});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Ln(r,o,{type:Ci});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=qb;this.highPassUniforms=Pr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pr.clone(Ja.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader,blending:yo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new Vn,this._fsQuad=new D0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ir.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ir.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new un({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ir.BlurDirectionX=new Ie(1,0);Ir.BlurDirectionY=new Ie(0,1);const Yb={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ie(1/1024,1/512)}},vertexShader:`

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

		}`},Kb={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new Ie(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function $b(n,e,t){const i=n.getDrawingBufferSize(new Ie),s=new Ln(i.x,i.y,{type:ti,samples:8}),r=new Wb(n,s);r.addPass(new Xb(e,t));const o=new Ir(new Ie(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Ou(Yb);a.uniforms.resolution.value.set(1/i.x,1/i.y),r.addPass(a);const c=new Ou(Kb);c.uniforms.uRes.value.set(i.x,i.y),r.addPass(c);let l=new Cf(i.x,i.y);return c.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:c,render(d){c.uniforms.uTime.value=d,r.render(),n.copyFramebufferToTexture(l)},resize(d,f){r.setSize(d,f);const u=n.getDrawingBufferSize(new Ie);c.uniforms.uRes.value.set(u.x,u.y),a.uniforms.resolution.value.set(1/u.x,1/u.y),l.dispose(),l=new Cf(u.x,u.y),c.uniforms.tPrev.value=l}}}const Qh=1931834,nr=Math.PI*2,Bu=-350,Gu=210,Vu=-520,I0=14;function Zb(n){const e=(K,j)=>new hv(400,80,K,j),t=new vd(900,32,16);t.setAttribute("color",new ct(new Float32Array(t.attributes.position.count*3),3));const i=new Vn({vertexColors:!0,side:dn,depthWrite:!1,depthTest:!1,fog:!1}),s=new Nt(t,i);s.renderOrder=-100,s.frustumCulled=!1,n.add(s);const r=(K,j)=>{const ne=t.attributes.position,ye=t.attributes.color,ze=new je(K),qe=new je(j),ke=new je;for(let J=0;J<ne.count;J++){const se=Math.max(0,Math.min(1,ne.getY(J)/900));ke.copy(qe).lerp(ze,Math.pow(se,.55)),ye.setXYZ(J,ke.r,ke.g,ke.b)}ye.needsUpdate=!0};r(198405,726800);const o=new Vn({color:593418}),a=new Nt(new Uo(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,n.add(a);const c=[],l=256;for(let K=0;K<l;K++){const j=K/l*nr,ne=14+22*Math.abs(Math.sin(j*3.1))+12*Math.abs(Math.sin(j*7.3+1.7))+6*Math.sin(j*13.7);c.push(Math.sin(j)*620,ne,Math.cos(j)*620)}new pt().setAttribute("position",new ct(c,3));const f=[];for(let K=0;K<l;K++){const j=K*3,ne=(K+1)%l*3;f.push(c[j],c[j+1],c[j+2],c[ne],c[ne+1],c[ne+2])}const u=ht(Qh,1.1,{fog:!1});n.add(Jt(f,u));const h=[];for(let K=0;K<l;K++){const j=K*3,ne=(K+1)%l*3;h.push(c[j],-2,c[j+2],c[ne],-2,c[ne+2],c[ne],c[ne+1],c[ne+2],c[j],-2,c[j+2],c[ne],c[ne+1],c[ne+2],c[j],c[j+1],c[j+2])}const m=new pt;m.setAttribute("position",new ct(h,3));const v=new Vn({color:1055251,side:ln,fog:!1}),g=new Nt(m,v);n.add(g);const p=.9,y=Math.sin(p)*620,S=Math.cos(p)*620,M=[[0,95],[22,64],[44,40],[64,24],[76,15]],A=10,C=[];for(const[K,j]of M)for(let ne=0;ne<A;ne++){const ye=ne/A*nr,ze=(ne+1)/A*nr;C.push(y+Math.sin(ye)*j,K,S+Math.cos(ye)*j,y+Math.sin(ze)*j,K,S+Math.cos(ze)*j)}const D=[];for(let K=0;K<M.length-1;K++){const[j,ne]=M[K],[ye,ze]=M[K+1];for(let qe=0;qe<A;qe++){const ke=qe/A*nr,J=(qe+1)/A*nr,se=[y+Math.sin(ke)*ne,j,S+Math.cos(ke)*ne],_e=[y+Math.sin(J)*ne,j,S+Math.cos(J)*ne],Fe=[y+Math.sin(J)*ze,ye,S+Math.cos(J)*ze],Ee=[y+Math.sin(ke)*ze,ye,S+Math.cos(ke)*ze];D.push(...se,..._e,...Fe,...se,...Fe,...Ee)}}for(let K=0;K<A;K++){const j=K/A*nr;for(let ne=0;ne<M.length-1;ne++){const[ye,ze]=M[ne],[qe,ke]=M[ne+1];C.push(y+Math.sin(j)*ze,ye,S+Math.cos(j)*ze,y+Math.sin(j)*ke,qe,S+Math.cos(j)*ke)}}const z=new pt;z.setAttribute("position",new ct(D,3));const T=new Vn({color:1445643,side:ln,fog:!1});n.add(new Nt(z,T));const E=ht(Qh,1.2,{fog:!1});n.add(Jt(C,E));const k=new H(y,78,S),F=[],w=Bu,I=Gu,G=Vu,W=I0;for(let K=0;K<=40;K++){const j=Math.PI*.25+K/40*Math.PI*1.5;F.push(w+Math.cos(j)*W,I+Math.sin(j)*W,G)}for(let K=40;K>=0;K--){const j=Math.PI*.25+K/40*Math.PI*1.5;F.push(w+6+Math.cos(j)*W*.92,I+Math.sin(j)*W*.92,G)}const te=[];for(let K=0;K<F.length/3-1;K++){const j=K*3,ne=j+3;te.push(F[j],F[j+1],F[j+2],F[ne],F[ne+1],F[ne+2])}const X=ht(10485696,1.2,{fog:!1});return n.add(Jt(te,X)),{crater:k,mountainMat:u,mountainFaceMat:v,volcanoMat:E,volcanoFaceMat:T,moonMat:X,setSky:r,groundMat:o,makeGrid:e}}function jb(n){const e=[],t=[],i=he;for(const o of n){const a=o.x-i/2,c=o.x+i/2,l=0,d=i,f=o.z-i/2,u=o.z+i/2,h=[[a,l,f],[c,l,f],[c,l,u],[a,l,u],[a,d,f],[c,d,f],[c,d,u],[a,d,u]],m=[[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const v of m)for(const g of[0,1,2,0,2,3])e.push(...h[v[g]]);for(let v=0;v<4;v++)t.push(...h[4+v],...h[4+(v+1)%4]);for(let v=0;v<4;v++)t.push(...h[v],...h[4+v])}const s=new pt;s.setAttribute("position",new ct(e,3));const r=new pt;return r.setAttribute("position",new ct(t,3)),{faces:s,edges:r}}function Jb(n){const e=he/2;if(n.length>96){let s=1/0,r=1/0,o=1/0,a=-1/0,c=-1/0,l=-1/0;const d=[];for(const{off:h}of n){const m=Math.round(h[0]/he),v=Math.round(h[1]/he),g=Math.round(h[2]/he);d.push([m,v,g]),s=Math.min(s,m),a=Math.max(a,m),r=Math.min(r,v),c=Math.max(c,v),o=Math.min(o,g),l=Math.max(l,g)}const f=yd({x:a-s+1,y:c-r+1,z:l-o+1});for(let h=0;h<n.length;h++){const[m,v,g]=d[h];Cs(f,m-s,v-r,g-o,{type:n[h].type??"hull",hp:1})}const u=kd(f,"silhouette",!0);return u.faces.dispose(),u.edges.translate((s-.5+f.size.x/2)*he,(r-.5)*he,(o-.5+f.size.z/2)*he),u.edges}const t=[];for(const{off:s}of n){const[r,o,a]=s,c=[[r-e,o-e,a-e],[r+e,o-e,a-e],[r+e,o-e,a+e],[r-e,o-e,a+e],[r-e,o+e,a-e],[r+e,o+e,a-e],[r+e,o+e,a+e],[r-e,o+e,a+e]],l=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of l)t.push(...c[d],...c[f])}const i=new pt;return i.setAttribute("position",new ct(t,3)),i}const Vi={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,startChase:!1,mouseAim:!1,mouseSens:1,accurateAi:!1,volMaster:.8,volSfx:.8},z0="vectorzone-settings";function Qb(n){const e={...Vi,...n??{}};return Qy.includes(e.ability)||(e.ability=Vi.ability),Rc.includes(e.ability)||(e.ability=Vi.ability),d0.includes(e.map)||(e.map=Vi.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),Number.isFinite(e.mouseSens)||(e.mouseSens=Vi.mouseSens),e.mouseSens=Math.max(.4,Math.min(2,e.mouseSens)),typeof e.startChase!="boolean"&&(e.startChase=Vi.startChase),e}function eA(){try{const n=localStorage.getItem(z0);return n?Qb(JSON.parse(n)):{...Vi}}catch{return{...Vi}}}function Er(n){try{localStorage.setItem(z0,JSON.stringify(n))}catch{}}function tA(n,e,t,i=!1){const s=document.createElement("div");s.id="panel";const r=()=>{Er(n),t(n)},o=(E,k)=>{const F=document.createElement("label");F.className="row";const w=document.createElement("span");w.textContent=E,F.append(w,k),s.append(F)},a=document.createElement("button"),c=()=>{a.textContent=e[n.palette%e.length]};c(),a.onclick=()=>{n.palette=(n.palette+1)%e.length,c(),r()},o("phosphor",a);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,r()},o("wireframe",l);const d=document.createElement("input");d.type="checkbox",d.checked=n.safe,d.onchange=()=>{n.safe=d.checked,r()},o("safe mode",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="2",f.step="0.1",f.value=String(n.bloom),f.oninput=()=>{n.bloom=Number(f.value),r()},o("bloom",f);const u=document.createElement("input");u.type="range",u.min="0",u.max="1",u.step="0.1",u.value=String(n.crt),u.oninput=()=>{n.crt=Number(u.value),r()},o("crt",u);const h=document.createElement("input");h.type="checkbox",h.checked=n.shake,h.onchange=()=>{n.shake=h.checked,r()},o("shake",h);const m=document.createElement("input");m.type="range",m.min="50",m.max="90",m.step="5",m.value=String(n.fov),m.oninput=()=>{n.fov=Number(m.value),r()},o("fov",m);const v=document.createElement("input");v.type="range",v.min="0.5",v.max="1",v.step="0.25",v.value=String(n.res),v.oninput=()=>{n.res=Number(v.value),r()},o("res",v);const g=document.createElement("button");g.type="button",g.id="setting-fullscreen";const p=()=>{g.textContent=document.fullscreenElement?"EXIT":"ENTER"};typeof document.documentElement.requestFullscreen!="function"?(g.textContent="N/A",g.disabled=!0):(g.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})},document.addEventListener("fullscreenchange",p),p()),o("fullscreen",g);const y=document.createElement("input");if(y.type="checkbox",y.checked=n.devMode,y.onchange=()=>{n.devMode=y.checked,r()},o("dev mode",y),i){const E=document.createElement("input");E.type="checkbox",E.id="setting-director",E.checked=n.director,E.onchange=()=>{n.director=E.checked,r()},o("director cam",E);const k=document.createElement("input");k.type="checkbox",k.id="setting-director-first",k.checked=n.directorFirstPerson,k.onchange=()=>{n.directorFirstPerson=k.checked,r()},o("director 1P",k)}const S=document.createElement("input");S.type="checkbox",S.id="setting-ui",S.checked=n.showUi,S.onchange=()=>{n.showUi=S.checked,r()},o("ui",S);const M=document.createElement("input");M.type="checkbox",M.id="setting-mouse-aim",M.checked=n.mouseAim;const A=document.createElement("input");A.type="range",A.min="0.4",A.max="2",A.step="0.1",A.value=String(n.mouseSens),A.disabled=!n.mouseAim,A.oninput=()=>{n.mouseSens=Number(A.value),r()},M.onchange=()=>{n.mouseAim=M.checked,A.disabled=!n.mouseAim,r()},o("mouse aim (slower)",M),o("mouse sens",A);const C=document.createElement("input");C.type="checkbox",C.id="setting-start-chase",C.checked=n.startChase,C.onchange=()=>{n.startChase=C.checked,r()},o("start in chase",C);const D=document.createElement("input");D.type="checkbox",D.id="setting-accurate-ai",D.checked=n.accurateAi,D.onchange=()=>{n.accurateAi=D.checked,r()},o("accurate ai",D);const z=document.createElement("input");z.type="range",z.min="0",z.max="1",z.step="0.1",z.value=String(n.volMaster),z.oninput=()=>{n.volMaster=Number(z.value),r()},o("vol",z);const T=document.createElement("input");return T.type="range",T.min="0",T.max="1",T.step="0.1",T.value=String(n.volSfx),T.oninput=()=>{n.volSfx=Number(T.value),r()},o("sfx",T),s}function nA(n,e,t,i){const s=document.createElement("div");s.id="start-menu";const r=document.createElement("div");r.className="menu-panel",s.append(r);const o=document.createElement("h1");o.textContent="VECTORZONE";const a=document.createElement("p");a.className="menu-sub",a.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",r.append(o,a);const c=document.createElement("div");c.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const d=document.createElement("button");d.type="button",d.className="mode-card",d.textContent="TDM";const f=()=>{l.classList.toggle("active",n.mode==="ffa"),d.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),f())},d.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),f())},f(),c.append(l,d),r.append(c);const u=document.createElement("div");u.className="mode-row map-row";const h=new Map,m=()=>{for(const[P,L]of h)L.classList.toggle("active",n.map===P)};for(const P of d0){const L=document.createElement("button");L.type="button",L.className="mode-card",L.textContent=Nu[P].label,L.onclick=()=>{n.map!==P&&(n.map=P,e(n),m())},h.set(P,L),u.append(L)}m(),r.append(u);const v=document.createElement("div");v.className="ability-grid";const g=new Map;for(const P of Lm){const L=Rc.includes(P.id),Y=document.createElement("button");Y.type="button",Y.className="ability-card",Y.disabled=!L;const ie=document.createElement("strong");ie.textContent=L?P.code:`${P.code}·LOCK`;const ae=document.createElement("span");ae.textContent=P.label;const R=document.createElement("small");R.textContent=L?P.description:`${P.description} Coming soon.`,Y.append(ie,ae,R),Y.onclick=()=>{if(L){n.ability=P.id,e(n);for(const[_,B]of g)B.classList.toggle("selected",_===P.id)}},g.set(P.id,Y),v.append(Y)}r.append(v);const p=document.createElement("div");p.className="mp-block";const y=document.createElement("div");y.className="mp-head",y.textContent="ONLINE MULTIPLAYER · WEBRTC";const S=document.createElement("div");S.className="mp-row",S.style.gridTemplateColumns="1fr 1fr 0.7fr";const M=(P,L,Y,ie=S)=>{const ae=document.createElement("label"),R=document.createElement("span");R.textContent=P;const _=document.createElement("input");return _.type="text",_.value=L,_.placeholder=Y,_.spellcheck=!1,ae.append(R,_),ie.append(ae),_};let A="PILOT";try{A=localStorage.getItem("vectorzone-mp-name")||A}catch{}const C=M("JOIN CODE","","ABCDE");C.maxLength=8;const D=M("NAME",A,"PILOT"),z=document.createElement("label"),T=document.createElement("span");T.textContent="PLAYERS";const E=document.createElement("select");for(let P=2;P<=8;P++){const L=document.createElement("option");L.value=String(P),L.textContent=String(P),E.append(L)}E.value="2",z.append(T,E),S.append(z);const k=document.createElement("div");k.className="mp-row",k.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const F=(P,L,Y)=>{const ie=document.createElement("label"),ae=document.createElement("span");ae.textContent=P;const R=document.createElement("select");for(const[_,B]of L){const Q=document.createElement("option");Q.value=_,Q.textContent=B,R.append(Q)}return R.value=Y,ie.append(ae,R),k.append(ie),R},w=F("MODE",[["ffa","FFA"],["tdm","TDM"]],"ffa"),I=F("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),G=F("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let W="",te="",X="";try{W=localStorage.getItem("vectorzone-turn")||"",te=localStorage.getItem("vectorzone-turn-user")||"",X=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const K=document.createElement("details");K.className="mp-turn";const j=document.createElement("summary");j.textContent="TURN / RELAY (OPTIONAL)";const ne=document.createElement("div");ne.className="mp-row",ne.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const ye=M("TURN URL",W,"turns:turn.example.com:5349?transport=tcp",ne),ze=M("USER",te,"vz",ne),qe=M("PASS",X,"secret",ne),ke=document.createElement("p");ke.className="mp-note",ke.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",K.append(j,ne,ke);const J=document.createElement("div");J.className="mp-actions";const se=document.createElement("button");se.type="button",se.className="mp-join",se.textContent="HOST ONLINE";const _e=document.createElement("button");_e.type="button",_e.className="mp-join",_e.textContent="JOIN ONLINE";const Fe=()=>D.value.trim().slice(0,24)||"PILOT",Ee=(P,L)=>{const Y=Fe();try{localStorage.setItem("vectorzone-mp-name",Y)}catch{}const ie=new URL(window.location.href);ie.search="",ie.searchParams.set("webrtc",P),ie.searchParams.set("code",L),ie.searchParams.set("name",Y),ie.searchParams.set("players",E.value),ie.searchParams.set("mode",w.value),ie.searchParams.set("map",I.value),ie.searchParams.set("ability",G.value);const ae=ye.value.trim(),R=ze.value.trim(),_=qe.value;if(ae&&R&&_){ie.searchParams.set("turn",ae),ie.searchParams.set("turnUser",R),ie.searchParams.set("turnPass",_);try{localStorage.setItem("vectorzone-turn",ae),localStorage.setItem("vectorzone-turn-user",R),localStorage.setItem("vectorzone-turn-pass",_)}catch{}}return ie.toString()};se.onclick=()=>{const P="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let L="";for(let Y=0;Y<5;Y++)L+=P[Math.floor(Math.random()*P.length)];window.location.assign(Ee("host",L))},_e.onclick=()=>{const P=C.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(P.length<4){C.focus();return}window.location.assign(Ee("join",P))},J.append(se,_e);const Ke=document.createElement("p");Ke.className="mp-note",Ke.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",p.append(y,S,k,J,Ke,K),r.append(p);const zt=document.createElement("p");zt.className="menu-hint",zt.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",r.append(zt);const U=document.createElement("div");U.className="menu-footer";const mt=document.createElement("span");mt.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${Nu[n.map].label}`;const Oe=document.createElement("button");Oe.type="button",Oe.id="start-match",Oe.textContent="START MATCH",Oe.onclick=t;const Ue=document.createElement("button");Ue.type="button",Ue.id="menu-options",Ue.textContent="OPTIONS",Ue.onclick=i;const x=document.createElement("div");x.className="menu-actions",x.append(Ue,Oe),U.append(mt,x),r.append(U);for(const[P,L]of g)L.classList.toggle("selected",P===n.ability);return s}function Un(n,e,t){return n+(e-n)*t}function ep(n,e,t){const i=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+i*t}function iA(n){let e;return n.kind==="turret"?(e=Hm(n.id,n.team,n.x,n.z,n.heading),e.dormant=!1):n.kind==="player"?e=cr(n.id,n.x,n.z,n.heading,n.team,!0):e=Rd(n.id,n.kind,n.x,n.z,n.heading,n.team,n.human),e.spawnTick=-1e3,e}function Al(n,e){e.reset&&(n.size.x=e.reset.size[0],n.size.y=e.reset.size[1],n.size.z=e.reset.size[2],n.cells=e.reset.cells.map(t=>t?{type:t.type,hp:t.hp}:null),n.rev++)}function sA(n,e){if(e.kind==="tank"){const i=n.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){Al(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let t=n.structures.find(i=>i.id===e.id);if(!t&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};Al(i,e),t={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},n.structures.push(t);return}if(t){if(e.reset){Al(t.grid,e);return}for(const i of e.changes??[])t.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:t.grid.cells[i.index];t.grid.rev++}}function rA(n,e,t={}){const i=t.previous??null,s=t.alpha??1,r=t.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;n.tick=e.tick,n.phase=e.phase,n.teamScores=[e.teamScores[0],e.teamScores[1]],n.matchWinner=e.matchWinner,n.stormUntil=e.stormUntil,n.volcano.state=e.volcanoState,n.captures=e.captures.map(u=>({...u}));const a=new Map,c=new Set;for(const u of e.tanks){c.add(u.id),a.set(u.id,u.kind);let h=n.tanks.find(y=>y.id===u.id);const m=h?h.mpKind:void 0,v=h!==void 0&&!h.alive&&u.alive;if(!h||m!==u.kind||v){h=iA(u),h.mpKind=u.kind,!u.human&&u.kind!=="player"&&n.brains.set(u.id,Pc(u.kind));const y=n.tanks.findIndex(S=>S.id===u.id);y>=0?n.tanks[y]=h:n.tanks.push(h)}const g=o?.get(u.id),p=g&&g.alive&&u.alive&&u.id!==r?s:1;h.x=g?Un(g.x,u.x,p):u.x,h.z=g?Un(g.z,u.z,p):u.z,h.heading=g?ep(g.heading,u.heading,p):u.heading,h.speed=u.speed,h.turretYaw=g?ep(g.turretYaw,u.turretYaw,p):u.turretYaw,h.gunPitch=g?Un(g.gunPitch,u.gunPitch,p):u.gunPitch,h.alive=u.alive}n.tanks=n.tanks.filter(u=>c.has(u.id));const l=i?new Map(i.missiles.map(u=>[u.id,u])):null;n.missiles=e.missiles.map(u=>{const h=l?.get(u.id),m=h?Un(h.x,u.x,s):u.x,v=h?Un(h.y,u.y,s):u.y,g=h?Un(h.z,u.z,s):u.z;return{id:u.id,pos:[m,v,g],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;n.shells=e.shells.map(u=>{const h=d?.get(u.id);return{id:u.id,owner:u.owner,pos:h?[Un(h.x,u.x,s),Un(h.y,u.y,s),Un(h.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(n.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(n.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),n.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),n.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),n.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),n.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;n.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[Un(f.x,e.bomber.x,s),Un(f.y,e.bomber.y,s),Un(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,n.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?n.abilities.set(u.id,{...u.ability}):n.abilities.delete(u.id);for(const u of e.gridDeltas)sA(n,u);n.events=e.events,Jm(n);for(const u of e.players)u.threat?n.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):n.threats.delete(u.id),u.lastHitSource?n.lastHitSource.set(u.id,u.lastHitSource):n.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class y2{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const t=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=t,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==ub){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,t=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:t}}sendCommand(e){if(!this.connected)return;const t=this.pendingCommand,i={...e,firePressed:e.firePressed||t?.firePressed===!0,deployPressed:e.deployPressed||t?.deployPressed===!0,selfDestruct:e.selfDestruct||t?.selfDestruct===!0,artilleryFire:e.artilleryFire||t?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||t?.artilleryCancel===!0,powerup:e.powerup??t?.powerup,aiOrder:e.aiOrder??t?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function tp(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function oA(n){const e=dc(n);return{hull:tp(Bn(n.hull,"hull")+Bn(n.turret,"hull"),n.maxHp.hull),core:tp(Bn(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function k0(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function aA(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function cA(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function lA(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function uA(n){return n<5?(1-n/5)*.18:0}const dA=900,fA=1400,hA=2200;function pA(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="artillery"?"ARTILLERY":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.source==="drone"?"BASE DRONE":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function mA(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function gA(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?dA:hA))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=fA))return{...n,stage:"spectator",startedAt:e};return n}const Nd=3800939,st=new Zy({antialias:!0});st.setPixelRatio(Math.min(window.devicePixelRatio,2));st.setSize(window.innerWidth,window.innerHeight);st.info.autoReset=!1;document.body.appendChild(st.domElement);const et=new Zx;et.background=new je(0);et.fog=new pd(0,60,260);const uo=et.fog,Be=new On(60,window.innerWidth/window.innerHeight,.1,2e3),Ca=new H,wa=new H,eo=new H,dt={x:.5,y:.5,distance:0,hit:!1,moon:!1,active:!1,missFrames:0,moonFrames:0};function xA(n,e){const t=Bu-n[0],i=Gu-n[1],s=Vu-n[2],r=t*e[0]+i*e[1]+s*e[2];if(r<=0)return!1;const o=n[0]+e[0]*r-Bu,a=n[1]+e[1]*r-Gu,c=n[2]+e[2]*r-Vu,l=I0+5;return o*o+a*a+c*c<=l*l}const Mo=document.getElementById("stats"),Fd=new Vn({color:0,side:ln}),Lo=ht(Nd,2.7),Qa=ht(3800939,2.7),to=ht(16729139,2.7),vA=ht(1534772,2.4),_A=ht(8002070,2.4),U0=ht(Nd,1.6),N0=ht(Nd,2),MA=ht(16755251,2.8,{fog:!1}),SA=new Vn({color:16739115,fog:!1,depthWrite:!1}),yA=ht(16729139,2),EA=ht(3531007,2),Se=eA(),Kt=xb(Se.volMaster,Se.volSfx),Pt=new URLSearchParams(window.location.search);let zc=Pt.get("perf")==="1";const bt=Pt.get("demo")==="1"||Pt.get("ai")==="1",TA=Math.max(1,Math.min(10,Number(Pt.get("minutes")??5)||5)),bA=Math.round(TA*60*f0),AA=Pt.get("seed")?Math.abs(Math.floor(Number(Pt.get("seed"))||0))>>>0:11827170,F0=n=>n==="maze"?"maze":n==="battleground"?"battleground":"classic",RA=F0(Pt.get("map")),CA=Pt.get("mode")==="tdm"?"tdm":"ffa";bt&&(Se.map=RA,Se.mode=CA,Se.ability="mines",Se.director=!0,Se.directorFirstPerson=!1);const pi=Pt.get("webrtc"),Jn=(Pt.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),H0=!bt&&(pi==="host"||pi==="join")&&Jn.length>=4,Do=Jn||"LOBBY",vs=Pt.get("mode")==="tdm"?"tdm":"ffa",_s=Math.max(2,Math.min(8,Number(Pt.get("players")??2)||2)),Ms=F0(Pt.get("map")),Pa=Pt.get("ability"),Ss=Pa==="scanner"||Pa==="shield"||Pa==="caltrops"?Pa:"mines",np=(Pt.get("turn")??"").split(",").map(n=>n.trim()).filter(Boolean),ip=Pt.get("turnUser")??"",sp=Pt.get("turnPass")??"",wA=np.length&&ip&&sp?{urls:np,username:ip,credential:sp}:void 0,O0=Pt.get("seed")?Math.abs(Math.floor(Number(Pt.get("seed"))||0))>>>0:db(Jn||Do),PA=(Pt.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),LA=(()=>{try{const n="vectorzone-peer-token";let e=sessionStorage.getItem(n);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(n,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),N=H0?bl(O0,Ms,Ss,vs,{humanCount:_s,ffaEdgeSpawns:vs==="ffa"}):bt?bl(AA,Se.map,Se.ability,Se.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:bA}):bl(11827170,Se.map,Se.ability,Se.mode,{denseForest:Se.map==="classic",ffaEdgeSpawns:!0});if(bt&&Se.mode==="ffa"){N.lives=999;const n=N.players.get(0);n&&(n.lives=999)}const rp=bt?Pc("slow"):null;let fe=N.tanks[0],Ze=0,Xe=null,Nn=null,ds=null,ci=null,La=null,op=new Set,no=-1,an=null,ec=!1,Hn=new Map,Ot=null,fo=0,ap=-1,xc=null,Wu=!1;const rr=new Map;function Xu(n){return Hr(n,[0,he,n.turret.size.z/2*he+.15])}function DA(){if(!xc)return null;const n=Xu(fe),e={...fe,...xc},t=Xu(e);return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}let cp="",Tr=null,bs="",io="",yn=null,wn=null,qu=null,so=null,lp=0,Rl=!1;function Yu(n){Ot={x:n.x,z:n.z,heading:n.heading,speed:n.speed,turretYaw:n.turretYaw,gunPitch:n.gunPitch},fo=0}function vc(n,e){return Math.atan2(Math.sin(n-e),Math.cos(n-e))}let qi=1;const Ct={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Gt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},up={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Ye={x:0,y:0,z:0},Yn=n=>n,mn=(n,e)=>n+(e-n)*qi,dp=(n,e)=>n+vc(e,n)*qi;function IA(n){for(const e of n.tanks){if(!e.alive)continue;const t=Yn(e);t._px=e.x,t._pz=e.z,t._ph=e.heading,t._pt=e.turretYaw,t._pg=e.gunPitch}for(const e of n.shells){const t=Yn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}for(const e of n.defenseShots){const t=Yn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}for(const e of n.missiles){const t=Yn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}if(n.bomber){const e=Yn(n.bomber);e._px=n.bomber.pos[0],e._py=n.bomber.pos[1],e._pz=n.bomber.pos[2]}for(const e of n.drones){const t=Yn(e);t._px=e.x,t._py=e.y,t._pz=e.z}for(const e of n.chunks){const t=Yn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2],t._pa=e.angle}}function ir(n,e){const t=Yn(n);if(Xe||t._px===void 0||qi>=1){e.x=n.x,e.z=n.z,e.heading=n.heading,e.turretYaw=n.turretYaw,e.gunPitch=n.gunPitch;return}e.x=mn(t._px,n.x),e.z=mn(t._pz,n.z),e.heading=dp(t._ph,n.heading),e.turretYaw=dp(t._pt,n.turretYaw),e.gunPitch=mn(t._pg,n.gunPitch)}function ro(n,e){const t=Yn(n);if(Xe||t._px===void 0||qi>=1){e.x=n.pos[0],e.y=n.pos[1],e.z=n.pos[2];return}e.x=mn(t._px,n.pos[0]),e.y=mn(t._py,n.pos[1]),e.z=mn(t._pz,n.pos[2])}function zA(n,e){if(!e.alive){Yu(e);return}const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=vc(e.heading,n.heading),o=vc(e.turretYaw,n.turretYaw),a=e.gunPitch-n.gunPitch;if(s>5||Math.abs(r)>1.2){Yu(e);return}(s>.6||Math.abs(r)>.3)&&(n.x+=t*.35,n.z+=i*.35,n.heading+=r*.35,n.speed+=(e.speed-n.speed)*.35),Math.abs(o)>.25&&(n.turretYaw+=o*.35),Math.abs(a)>.15&&(n.gunPitch+=a*.35)}function B0(){if(!ci)return;if(Wu){ci.textContent="RECONNECTING…",no=-1;return}if(!ds){ci.textContent="CONNECTING…",no=-1;return}if(ds.countdownEndsAt){const t=Math.max(0,ds.countdownEndsAt-Date.now()),i=Math.ceil(t/1e3);i>0&&i<=3&&i!==no&&(no=i,Kt.ui("countdown")),ci.textContent=t>0?`STARTING IN ${(t/1e3).toFixed(1)}S`:"STARTING…";return}no=-1;const n=ds.players.length;if(n<2){ci.textContent="WAITING FOR PLAYERS";return}const e=ds.ready.length;ci.textContent=e<n?`${e} / ${n} READY`:"READY"}async function kA(){const n=`webrtc|${Jn}|${_s}|${Ms}|${Ss}`;if(cp===n&&Tr){yn&&(yn.src=Tr);return}if(io!==n){io=n,yn&&(yn.classList.add("mp-qr-loading"),yn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Jn),e.searchParams.set("players",String(_s)),e.searchParams.set("mode",vs),e.searchParams.set("map",Ms),e.searchParams.set("ability",Ss);for(const s of["turn","turnUser","turnPass","relay"]){const r=Pt.get(s);r&&e.searchParams.set(s,r)}bs=e.toString(),qu&&(qu.value=bs);const{renderJoinQr:t}=await Gp(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=t(bs);if(io!==n)return;cp=n,Tr=i,yn&&(yn.src=i,yn.alt=`JOIN ${Jn}`,yn.classList.remove("mp-qr-loading")),wn&&(wn.textContent=`SCAN TO JOIN · ${Jn}`)}catch{wn&&(wn.textContent="QR UNAVAILABLE"),yn&&(yn.classList.remove("mp-qr-loading"),yn.alt="QR UNAVAILABLE")}finally{io===n&&(io="")}}}async function UA(){if(!Tr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(Tr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),wn&&(wn.textContent="QR IMAGE COPIED");return}}catch{}const n=document.createElement("a");n.href=Tr,n.download=`vectorzone-${Do}.png`,n.click(),wn&&(wn.textContent="QR IMAGE DOWNLOADED")}async function NA(){if(bs)try{await navigator.clipboard.writeText(bs),wn&&(wn.textContent="JOIN LINK COPIED")}catch{wn&&(wn.textContent=bs)}}function FA(){if(!an)return;const n=[...Hn.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);an.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${Do}`;const t=document.createElement("div");t.className="mp-score-head",t.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of n){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===Ze?`${s.name} (YOU)`:s.name;const c=document.createElement("span");c.textContent=String(s.score).padStart(6,"0");const l=document.createElement("span");l.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,c,l,d,f),i.append(r)}an.append(e,t,i)}let fp=new Map,ai=null,hp=null,ut=null,tc=null;function ur(n,e=Lo,t="silhouette"){const i=kd(n,t),s=new Nt(i.faces,Fd),r=go(i.edges,e),o=new ps;return o.add(s,r),{group:o,mesh:s,lines:r,rev:n.rev,grid:n,edgeStyle:t}}const As=[];let zr=1/0;function Da(n,e,t=""){if(n.rev===e.rev&&n.grid===e||zr<=0)return;const i=performance.now(),s=kd(e,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Sd(n.lines,s.edges),n.rev=e.rev,n.grid=e,kc++,zr-=performance.now()-i,zc&&(As.push({label:t,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),As.length>300&&As.shift())}function HA(n){const e={x0:0,y0:0,z0:0,x1:n.x-1,y1:n.y-1,z1:n.z-1},t=Math.max(n.x,n.y,n.z);if(t<24)return[e];const i=Math.floor(t/2),s={...e},r={...e};return n.x===t?(s.x1=i-1,r.x0=i):n.y===t?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function G0(n,e){let t=2166136261,i=!1;const s=n.size.x,r=n.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const c=a*s+o*s*r;for(let l=e.x0;l<=e.x1;l++){const d=c+l;n.cells[d]&&(i=!0,t=Math.imul(t^d+1,16777619))}}return{sig:t|0,hasCells:i}}function OA(n,e,t,i){const s=zd(n,e,i),r=new Nt(s.faces,Fd),o=go(s.edges,t),a=new ps;a.add(r,o);const c=G0(n,e);return a.visible=c.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:c.sig,edgeStyle:i}}function V0(n,e,t=!1,i="cells"){const s=new ps,r={x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},o=(t?[r]:HA(n.size)).map(a=>{const c=OA(n,a,e,i);return s.add(c.group),c});return{group:s,chunks:o,rev:n.rev,grid:n}}function BA(n,e,t){kc++,zc&&(As.push({label:n,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-t,t}),As.length>300&&As.shift())}function GA(n,e,t){if(zr<=0)return;const i=performance.now(),s=zd(e,n.bounds,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Sd(n.lines,s.edges),zr-=performance.now()-i,BA(t,n.bounds,i)}function VA(n,e,t){if(!(n.rev===e.rev&&n.grid===e)){for(const i of n.chunks){if(zr<=0)return;const s=G0(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(GA(i,e,t),i.sig=s.sig)}n.rev=e.rev,n.grid=e}}const _c=N.mode==="tdm"?Qa:Lo,dr=ur(fe.hull,_c),pn=ur(fe.turret,_c),pp=new Map;function mp(n){let e=pp.get(n);return e||(e=ht(n,2.4),pp.set(n,e)),e}pn.group.position.set(fe.turretPivot.x,fe.turretPivot.y,fe.turretPivot.z);pn.group.rotation.order="YXZ";dr.group.add(pn.group);et.add(dr.group);let kc=0;const Ku=new Map,W0=n=>n==="depot"?yA:n==="scan"||n==="beacon"?EA:U0,X0=n=>n==="rocks"?"cells":"silhouette";for(const n of N.structures){const e=V0(n.grid,W0(n.kind),n.indestructible===!0,X0(n.kind));e.group.position.set(n.x,0,n.z),et.add(e.group),Ku.set(n.id,e)}const q0=new Vn({color:0,side:ln}),Hd=ht(1931834,1.2);let Mc=new Nt(new pt,q0),Sc=Jt(new Float32Array(6),Hd);Mc.frustumCulled=!1;Sc.frustumCulled=!1;et.add(Mc,Sc);let gp=-1,xp=0;const Ia=new Map,vp=ht(3800939,1.4,{transparent:!0,opacity:.4}),_p=ht(16755251,2),WA=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),za=new Map,Cl=new Map,Mp=ht(3800939,1.2,{transparent:!0,opacity:.6}),Sp=ht(3531007,1.5,{transparent:!0,opacity:.55}),Y0=ht(16726831,3.6,{transparent:!0,opacity:.8}),K0=new Vn({color:16726831,transparent:!0,opacity:.12,side:ln,depthWrite:!1,fog:!1}),$u=Jt(new Float32Array(6),Y0),fr=new Nt(new pt,K0);fr.frustumCulled=!1;et.add($u,fr);let yp="",wl=0;const $0=ht(16758861,2,{transparent:!0,opacity:.85,fog:!1}),Z0=new Vn({color:16758861,transparent:!0,opacity:.02,side:ln,depthWrite:!1,fog:!1}),Zu=Jt(new Float32Array(6),$0),hr=new Nt(new pt,Z0);hr.frustumCulled=!1;et.add(Zu,hr);let Ep="";const Tp=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},XA=ht(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),qA=ht(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),YA=ht(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),KA=ht(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of N.bases){const e=[];for(const r of n.stages){const o=r.radius;for(let a=0;a<48;a++){const c=a/48*Math.PI*2,l=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o,r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o)}}const t=n.stages[n.stages.length-1];e.push(t.x,.08,t.z,t.x,12,t.z),e.push(t.x-1,12,t.z,t.x+1,12,t.z),e.push(t.x,12,t.z-1,t.x,12,t.z+1),et.add(Jt(new Float32Array(e),n.team===0?XA:qA));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),et.add(Jt(new Float32Array(i),n.team===0?YA:KA))}let Sn=0;const Oi=new Float32Array(432),j0=ht(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),yc=Jt(Oi,j0);yc.visible=!1;et.add(yc);let Pl=0;const ho=new Map,ka=new Map,Ua=new Map,$A=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let Si=null;const ZA=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),jA=ht(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),pr=Jt(ZA,jA);pr.visible=!1;et.add(pr);const JA=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),QA=ht(16755251,2.2,{fog:!1}),Na=new Map,e2=Ts+Po,t2=340,n2=(()=>{const n=[],e=(t,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,c=(o+1)/r*Math.PI*2;n.push(t+Math.sin(a)*s,0,i+Math.cos(a)*s,t+Math.sin(c)*s,0,i+Math.cos(c)*s)}};e(0,0,e2,48);for(let t=0;t<4;t++){const i=t/4*Math.PI*2;e(Math.sin(i)*Ts,Math.cos(i)*Ts,Po,20)}return n.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(n)})(),J0=ht(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),mr=Jt(n2,J0);mr.visible=!1;et.add(mr);const Cn={x:0,y:0,has:!1,click:!1,cancel:!1};st.domElement.addEventListener("pointermove",n=>{Cn.x=n.clientX/window.innerWidth*2-1,Cn.y=-(n.clientY/window.innerHeight)*2+1,Cn.has=!0});st.domElement.addEventListener("pointerdown",n=>{n.button===0&&(Cn.click=!0)});window.addEventListener("keydown",n=>{n.code==="Escape"&&(Cn.cancel=!0)});let Ll=!1;const bp=new lv,Ap=new Ie,i2=new Gi(new H(0,1,0),0),Dl=new H;let Io=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(Io=!Io)});const Rp=new Float32Array(4096),Ec=Jt(new Float32Array(6),ht(16729139,1,{transparent:!0,opacity:.7}));Ec.visible=!1;et.add(Ec);const Q0=ht(1931834,.9,{transparent:!0,opacity:.5}),Ht=new Float32Array(18),nc=Jt(Ht,Q0);et.add(nc);const Tt=Pb();Tt.selfDestructButton.addEventListener("click",Fb);let Cp=-1e9;const sr=[];let wp=!1;const Bi=[],Pp=Math.ceil(Mb/1e3*60);function eg(){if(!fe.alive)return null;const n=N.threats.get(Ze);if(!n||n.from===Ze)return null;const e=N.tick-n.tick;if(e<0||e>Pp)return null;const t=N.lastHitSource.get(Ze);if(t!=="shell"&&t!=="missile"&&t!=="bomb")return null;const i=N.tanks.find(a=>a.id===n.from),s=N.awareness.get(Ze)?.get(n.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:Tb(r-fe.x,o-fe.z,Ud(fe.heading,fe.turretYaw)),progress:e/Pp}}const tg="vectorzone-scores";function s2(){try{return JSON.parse(localStorage.getItem(tg)??"[]")}catch{return[]}}function r2(){const n=jn[Se.palette%jn.length],e=document.createElement("div");if(e.id="gameover",Xe&&N.mode==="tdm"){const r=N.teamScores[0],o=N.teamScores[1],a=N.matchWinner!==null,c=a?N.matchWinner:r>o?0:o>r?1:-1;e.style.color=c===1?"#ff4433":"#39ff6b";const l=document.createElement("h1");l.textContent=a?`${c===0?"GREEN":"RED"} CAPTURED ${c===0?"RED":"GREEN"} BASE`:c===0?"GREEN TEAM WINS":c===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(l,d),pi==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>Xe?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(Xe){const r=[...Hn.values()].sort((l,d)=>d.score-l.score||d.kills-l.kills||l.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),c=document.createElement("tr");for(const l of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=l,c.append(d)}a.append(c);for(const l of r){const d=document.createElement("tr");l.id===Ze&&(d.className="me");const f=document.createElement("td");f.textContent=l.id===Ze?`${l.name} (YOU)`:l.name;const u=document.createElement("td");u.textContent=String(l.score).padStart(6,"0");const h=document.createElement("td");h.textContent=`${l.kills} / ${l.deaths}`;const m=document.createElement("td");m.textContent=l.streak>0?`x${l.streak}`:"—",d.append(f,u,h,m),a.append(d)}if(e.append(a),pi==="host"){const l=document.createElement("button");l.type="button",l.textContent="REMATCH",l.onclick=()=>Xe?.rematch(),e.append(l)}else{const l=document.createElement("p");l.className="hint",l.textContent="WAITING FOR HOST TO REMATCH",e.append(l)}document.body.append(e);return}if(N.mode==="tdm"){const r=N.teamScores[0],o=N.teamScores[1],a=N.matchWinner!==null,c=a?N.matchWinner:r>o?0:o>r?1:-1;e.style.color=c===1?"#ff4433":"#39ff6b";const l=a?`${c===0?"GREEN":"RED"} CAPTURED ${c===0?"RED":"GREEN"} BASE`:c===0?"GREEN TEAM WINS":c===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${l}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=s2();t.push({score:N.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem(tg,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=N.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(N.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===N.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code!=="KeyR"||N.phase!=="over"||(Xe?pi==="host"&&Xe.rematch():location.reload())});function o2(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new pt;return e.setAttribute("position",new ct(n,3)),e}const ng=new xd(.28,1.4,4);ng.rotateX(Math.PI/2);function a2(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new nv(n);return t.colorSpace=Rn,t}const c2=new um({map:a2(),transparent:!0,fog:!1,depthWrite:!1,blending:yo});function l2(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new pt;return e.setAttribute("position",new ct(n,3)),e}const Fa=new H(0,fe.turret.size.y*he+.25,-.9),Lp=new Is().setFromAxisAngle(new H(0,1,0),Math.PI);Nb();window.addEventListener("pointerdown",()=>Kt.unlock(),{passive:!0});window.addEventListener("keydown",()=>Kt.unlock());document.addEventListener("click",n=>{n.target instanceof Element&&n.target.closest("button")&&Kt.ui("click")});document.addEventListener("pointerover",n=>{const e=n.target instanceof Element?n.target.closest("button"):null;e&&!e.disabled&&Kt.ui("hover")},{passive:!0});document.addEventListener("change",n=>{n.target instanceof HTMLSelectElement&&Kt.ui("select")});document.addEventListener("visibilitychange",()=>Kt.setHidden(document.hidden));const ji=document.createElement("div");ji.id="touch-controls";ji.hidden=!0;const ju=Pt.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,ig=[];let Ju=null;const Dp=n=>{const e=document.createElement("div");e.className=`touch-stick touch-${n}`;const t=document.createElement("div");t.className="touch-knob",e.append(t);let i=!1,s=-1;const r=c=>{const l=e.getBoundingClientRect(),d=Math.max(1,l.width/2);let f=(c.clientX-(l.left+d))/d,u=(c.clientY-(l.top+d))/d;const h=Math.hypot(f,u);h>1&&(f/=h,u/=h);const m=.12;f=Math.abs(f)<m?0:f,u=Math.abs(u)<m?0:u,t.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,Aa(n==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,t.style.transform="translate(0, 0)",Aa(n==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),i=!0,s=c.pointerId;try{e.setPointerCapture(c.pointerId)}catch{}r(c)}),e.addEventListener("pointermove",c=>{!i||c.pointerId!==s||(c.preventDefault(),r(c))});const a=c=>{c.pointerId===s&&(c.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},Qu=(n,e,t,i)=>{const s=document.createElement("button");s.type="button",s.textContent=n,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}t()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},oo=(n,e,t="")=>Qu(n,t,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(ju){document.body.classList.add("touch");const n=Dp("drive"),e=Dp("aim"),t=document.createElement("div");t.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let v=1;v<=4;v++){const g=oo(i[v-1],`Digit${v}`,"touch-power");g.title=`${v}: ${i[v-1]}`,ig.push(g),t.append(g)}const s=document.createElement("div");s.className="touch-cluster",s.append(t,n);const r=Qu("FIRE","touch-fire",()=>Ra("fire",!0),()=>Ra("fire",!1)),o=Qu("DEPLOY","touch-deploy",()=>Ra("deploy",!0),()=>Ra("deploy",!1));Ju=o;const a=oo("VIEW","KeyC","touch-view"),c=document.createElement("div");c.className="touch-action-row",c.append(o,a);const l=document.createElement("button");l.type="button",l.className="touch-menu",l.textContent="MENU",l.title="Pause / options",l.onclick=()=>Uc("pause");const d=document.createElement("button");d.type="button",d.className="touch-fullscreen",d.textContent="⛶",d.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(d.textContent="HOME",d.title="Add to Home Screen for fullscreen",d.onclick=()=>Tt.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):d.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const f=document.createElement("div");f.className="touch-top-row",f.append(l,d);const u=document.createElement("div");u.className="touch-orders",u.hidden=N.mode!=="tdm",u.append(oo("FOLLOW","KeyF","touch-order"),oo("CAPTURE","KeyG","touch-order"),oo("DEFEND","KeyH","touch-order"));const h=document.createElement("div");h.className="touch-cluster",h.append(f,c,r,e),ji.append(s,u,h),document.body.append(ji);const m=document.createElement("div");m.id="rotate-hint",m.textContent="ROTATE TO LANDSCAPE",document.body.append(m)}const An=Zb(et);let or=An.makeGrid(jn[0].gridCenter,jn[0].grid);et.add(or);const Ut=new Hb(1024,!1);et.add(Ut.object);let Il=0;const ui=$b(st,et,Be),Ae={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},ic=new pb;let Ip=Se.map,zp=Se.mode,kp=Se.ability,bi=Se.startChase,Up=Se.startChase,yt=!1,Np=null;function Od(n){if(n.map!==Ip){Ip=n.map,Er(n),location.reload();return}if(n.mode!==zp){zp=n.mode,Er(n),location.reload();return}if(n.ability!==kp){kp=n.ability,!yt&&Rc.includes(n.ability)&&N.abilities.set(0,Lr(n.ability)),Er(n);return}const e=jn[n.palette%jn.length];n.startChase!==Up&&(Up=n.startChase,bi=n.startChase),N.accurateAi=n.accurateAi||bt&&n.director,Kt.setVolumes(n.volMaster,n.volSfx),Be.fov=n.fov,Be.updateProjectionMatrix(),st.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),st.setSize(window.innerWidth,window.innerHeight),ui.resize(window.innerWidth,window.innerHeight);const t=st.getDrawingBufferSize(new Ie);Am(t.x,t.y,st.getPixelRatio()),Lo.color.setHex(e.world),U0.color.setHex(e.world),N0.color.setHex(e.world),Hd.color.setHex(e.rubble),Q0.color.setHex(e.dim),An.mountainMat.color.setHex(e.dim),An.volcanoMat.color.setHex(e.dim),An.moonMat.color.setHex(e.moon),An.setSky(e.skyTop,e.skyHorizon),An.groundMat.color.setHex(e.ground),An.mountainFaceMat.color.setHex(e.mountain),An.volcanoFaceMat.color.setHex(e.volcano),uo.color.setHex(e.skyHorizon),et.background.setHex(e.skyTop),et.remove(or),or.geometry.dispose(),or.material.dispose(),or=An.makeGrid(e.gridCenter,e.grid),et.add(or);const i=new je(e.world);Ae.tracer=[i.r*.7+.2,i.g*.7+.2,i.b*.7+.2],Ae.spark=[i.r*.4,i.g*.9,i.b*.5],Ae.hazard=e.hazard,Ae.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const s=new je(e.dim);Ae.smoke=[s.r*.6,s.g*.6,s.b*.6],Mo.style.color=e.hud,Mo.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,ui.bloom.strength=n.bloom;const r=ui.crt.uniforms;r.uScan.value=.22*n.crt,r.uVignette.value=.6*n.crt,r.uBarrel.value=.06*n.crt,r.uPersist.value=n.safe?0:.3*n.crt,r.uRoll.value=n.safe?0:.08*n.crt,r.uSafe.value=n.safe?1:0,Fd.visible=!n.wireframe,q0.visible=!n.wireframe,!n.mouseAim&&!(bt&&n.director&&!n.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),Mo.style.display=n.showUi&&n.devMode?"":"none",Io=n.devMode,zc=n.devMode||Pt.get("perf")==="1",ag()}const Or=document.createElement("div");Or.id="pause-menu";Or.hidden=!0;const Bd=document.createElement("div");Bd.className="pause-panel";const sg=document.createElement("h2"),Gd=document.createElement("p");Gd.className="pause-sub";const u2=tA(Se,jn.map(n=>n.label),Od,bt),Vd=document.createElement("div");Vd.className="pause-actions";const Bo=document.createElement("button");Bo.type="button";Bo.textContent="RESUME";const Go=document.createElement("button");Go.type="button";Go.textContent="MAIN MENU";const Vo=document.createElement("button");Vo.type="button";Vo.textContent="BACK";Vd.append(Bo,Go,Vo);Bd.append(sg,Gd,u2,Vd);Or.append(Bd);document.body.append(Or);let ei=!1,rg="pause",og=0;function d2(){const n=yt&&N.phase==="play",e=rg==="options";sg.textContent=e?"OPTIONS":Xe?"MENU":"PAUSED",Gd.textContent=e?"SETTINGS":Xe?"MULTIPLAYER · GAME CONTINUES":"SIMULATION PAUSED",Bo.hidden=e||!n,Go.hidden=e||!n,Vo.hidden=!e}function Uc(n="pause"){n==="pause"&&(!yt||N.phase!=="play")||(rg=n,ei=!0,og=performance.now(),Or.hidden=!1,d2(),window.dispatchEvent(new Event("blur")),Ls(),Cn.cancel=!0,document.pointerLockElement&&document.exitPointerLock(),Xe||(Kn=0,Ds=performance.now()))}function Ki(){ei&&(ei=!1,Or.hidden=!0,Ls(),window.dispatchEvent(new Event("blur")),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Kn=0,Ds=performance.now())}Bo.onclick=Ki;Vo.onclick=Ki;Go.onclick=()=>{const n=new URL(window.location.href);n.search="",window.location.assign(n.toString())};let zl=!1;document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===st.domElement){zl=!0;return}zl&&(zl=!1,yt&&N.phase==="play"&&!ei&&Uc("pause"))});window.addEventListener("keydown",n=>{if(n.code==="Escape"){if(document.pointerLockElement===st.domElement){document.exitPointerLock();return}if(N.artilleryAim!==null){Cn.cancel=!0;return}if(!yt){ei&&Ki();return}if(N.phase==="play"){if(ei){performance.now()-og>250&&Ki();return}n.preventDefault(),Uc("pause")}}});Od(Se);let ed=!1;const rt={active:!1,pos:new H,yaw:0,pitch:0,keys:new Set,dragging:!1},f2=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let Tc=0,zo=0,sc=!1;const Fp=.0022,Ha=.6;function h2(){rt.active=!0,rt.pos.copy(Be.position);const n=new ni().setFromQuaternion(Be.quaternion,"YXZ");rt.yaw=n.y,rt.pitch=n.x}function p2(n){if(ei)return;rt.active||h2();const e=(rt.keys.has("ShiftLeft")||rt.keys.has("ShiftRight")?70:22)*n,t=new Is().setFromEuler(new ni(rt.pitch,rt.yaw,0,"YXZ")),i=new H(0,0,-1).applyQuaternion(t).normalize(),s=new H(1,0,0).applyAxisAngle(new H(0,1,0),rt.yaw);rt.keys.has("KeyW")&&rt.pos.addScaledVector(i,e),rt.keys.has("KeyS")&&rt.pos.addScaledVector(i,-e),rt.keys.has("KeyD")&&rt.pos.addScaledVector(s,e),rt.keys.has("KeyA")&&rt.pos.addScaledVector(s,-e),rt.keys.has("KeyE")&&(rt.pos.y+=e),rt.keys.has("KeyQ")&&(rt.pos.y-=e),Be.position.copy(rt.pos),Be.quaternion.copy(t)}function Hp(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);Be.position.set(n.x-Math.sin(e)*12.5,3.8,n.z-Math.cos(e)*12.5),Be.lookAt(Be.position.x+Math.sin(e)*t,Be.position.y+Math.sin(n.gunPitch),Be.position.z+Math.cos(e)*t)}function ag(){const n=bt&&Se.director&&(!Se.directorFirstPerson||!fe.alive),e=Se.showUi;Tt.canvas&&(Tt.canvas.style.display=e?"":"none");const t=document.getElementById("alerts");t&&(t.style.display=e?"":"none"),Tt.selfDestructButton&&(Tt.selfDestructButton.style.display=e?"":"none"),typeof ji<"u"&&(ji.hidden=!e||!yt||N.phase==="over"||n||ei),Mo.style.display=e&&Se.devMode?"":"none"}function cg(){const n=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),t=document.getElementById("setting-ui");n&&(n.checked=Se.director),e&&(e.checked=Se.directorFirstPerson),t&&(t.checked=Se.showUi)}function m2(){Se.showUi=!Se.showUi,Er(Se),cg(),ag()}function g2(){!bt||!Se.director||(Se.directorFirstPerson=!Se.directorFirstPerson,Er(Se),cg(),Se.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function x2(n){const t=n.target?.tagName;return t==="INPUT"||t==="SELECT"||t==="TEXTAREA"}window.addEventListener("keydown",n=>{if(!x2(n)){if(n.code==="KeyU"){m2();return}if(n.code==="KeyV"){g2();return}bt&&Se.director&&!Se.directorFirstPerson&&f2.has(n.code)&&(rt.keys.add(n.code),n.preventDefault())}});window.addEventListener("keyup",n=>{rt.keys.delete(n.code)});window.addEventListener("blur",()=>rt.keys.clear());st.domElement.addEventListener("click",()=>{if(bt){if(!Se.director||Se.directorFirstPerson)return;st.domElement.requestPointerLock?.();return}!Se.mouseAim||!yt||N.artilleryAim!==null||N.bomber?.playerControlled||st.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===st.domElement&&(Tc=fe.heading+fe.turretYaw,zo=fe.gunPitch,sc=!0)});document.addEventListener("mousemove",n=>{!Se.mouseAim||bt||document.pointerLockElement===st.domElement&&(Tc-=n.movementX*Fp*Se.mouseSens,zo=Math.max(Im,Math.min(zm,zo-n.movementY*Fp*Se.mouseSens)))});st.domElement.addEventListener("pointerdown",n=>{if(!(!bt||!Se.director||Se.directorFirstPerson)){rt.dragging=!0;try{st.domElement.setPointerCapture(n.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{rt.dragging=!1});st.domElement.addEventListener("pointermove",n=>{if(!bt||!Se.director||Se.directorFirstPerson||!rt.dragging||document.pointerLockElement===st.domElement)return;const e=.0025;rt.yaw-=n.movementX*e,rt.pitch=Math.max(-1.5,Math.min(1.5,rt.pitch-n.movementY*e))});document.addEventListener("mousemove",n=>{if(!bt||!Se.director||Se.directorFirstPerson||document.pointerLockElement!==st.domElement)return;const e=.0022;rt.yaw-=n.movementX*e,rt.pitch=Math.max(-1.5,Math.min(1.5,rt.pitch-n.movementY*e))});const lg="vectorzone-radar-range";let ys=_b;try{const n=Number(localStorage.getItem(lg));_o.some(e=>e===n)&&(ys=n)}catch{}function td(n){const e=Sb(ys,n);if(e!==ys){ys=e;try{localStorage.setItem(lg,String(ys))}catch{}}}window.addEventListener("wheel",n=>{!yt||n.ctrlKey||n.metaKey||n.deltaY===0||(n.preventDefault(),td(n.deltaY<0))},{passive:!1});window.addEventListener("keydown",n=>{yt&&(n.code==="BracketLeft"?td(!1):n.code==="BracketRight"&&td(!0))});window.addEventListener("keydown",n=>{n.code==="KeyC"&&(N.bomber?.playerControlled?ed=!ed:bi=!bi),!fe.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(ai=aA(k0(N.tanks,Ze),ai,n.code==="ArrowRight"?1:-1))});function kl(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;Ut.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Ae.scorch[0],Ae.scorch[1],Ae.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const rc={cam:null},ug=4e3,So=[];function v2(n){So.push(n),So.length>ug&&So.shift()}const _2={samples:So,limit:ug,reset:()=>{So.length=0}};window.__vz={world:N,renderer:st,debug:rc,perf:_2,hud:Tt,audio:Kt,get radarRange(){return ys},get threatBearing(){return eg()},get killfeed(){return Bi},get mpShellOffsets(){return rr},get mpPrediction(){return Ot},get mpAuthTank(){return xc},get chase(){return bi},get aimReticle(){return dt.active?{...dt}:null},get mpSession(){return Xe},get mpPlayers(){return Hn},get enemyBodies(){return ho},get rebuildLog(){return As},aa:ic,camera:Be,turretObj:pn.group,step:(n,e)=>{for(let t=0;t<e;t++)w0(N,n)},get rebuilds(){return kc},get spectatorId(){return ai},get deathStage(){return ut?.stage??null},get deathLabel(){return tc},post:ui,scene:et,command:L0,sample:n=>{const t=st.getDrawingBufferSize(new Ie),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){ui.composer.renderToScreen=!1,ui.composer.render();const a=new Uint8Array(9216*4);return st.readRenderTargetPixels(ui.composer.readBuffer,i,s,96,96,a),ui.composer.renderToScreen=!0,Op(a,96)}const r=new Ln(t.x,t.y,{type:ti});st.setRenderTarget(r),st.render(et,Be);const o=new Uint8Array(9216*4);return st.readRenderTargetPixels(r,i,s,96,96,o),st.setRenderTarget(null),r.dispose(),Op(o,96)}};function Op(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=(a*e+c)*4,d=n[l]+n[l+1]+n[l+2];s[a]+=d,d>60&&(t++,i[0]+=n[l],i[1]+=n[l+1],i[2]+=n[l+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,c)=>a+c,0)/e,o=s.reduce((a,c)=>a+(c-r)*(c-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let Kn=0,Ds=performance.now(),Ul=0,Oa=0,Bp=0;const nd=nA(Se,Od,()=>{Kt.unlock(),Kt.ui("start"),Ki(),yt=!0,Ls(),Kn=0,Ds=performance.now(),nd.remove()},()=>Uc("options"));if(bt)yt=!0,Ls(),Kn=0,Ds=performance.now(),nd.remove();else if(!H0)document.body.append(nd);else{const n=document.createElement("div");n.id="mp-connect",n.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(n),an=document.createElement("div"),an.id="mp-scoreboard",an.hidden=!0,document.body.append(an),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),ec=!0,an&&(an.hidden=!yt))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),ec=!1,an&&(an.hidden=!0))}),window.addEventListener("blur",()=>{ec=!1,an&&(an.hidden=!0)});const e=(i,s="")=>{ds=i,n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${Do}`;const a=document.createElement("p");a.className="mp-lobby-sub";const c=i?.mode??vs,l=i?.map??Ms,d=i?.ability??Ss,f=i?.capacity??_s;a.textContent=`${f} PLAYER ${c.toUpperCase()} · ${l.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const g of i.players){const p=document.createElement("li"),y=document.createElement("i");y.style.background=`#${g.color.toString(16).padStart(6,"0")}`;const S=document.createElement("span");S.textContent=g.id===Ze?`${g.name} (YOU)`:g.name;const M=document.createElement("span");M.className="mp-ready-mark",M.textContent=i.ready.includes(g.id)?"READY":"—",p.append(y,S,M),u.append(p)}else{const g=document.createElement("li");g.textContent=s||"WAITING FOR PLAYERS",u.append(g)}const h=document.createElement("p");h.className="mp-lobby-status",h.textContent="CONNECTING…",ci=h;const m=document.createElement("div");if(m.className="mp-lobby-ready",i&&i.players.some(g=>g.id===Ze)){const g=i.ready.includes(Ze),p=document.createElement("button");p.type="button",p.textContent=g?"CANCEL READY":"READY",p.onclick=()=>Xe?.setReady(!g),m.append(p)}const v=()=>{const g=document.createElement("div");g.className="mp-lobby-qr";const p=document.createElement("img");p.width=190,p.height=190,p.alt="BUILDING QR…",p.className="mp-qr-loading",yn=p;const y=document.createElement("p");y.className="mp-qr-note",y.textContent="SCAN TO JOIN",wn=y;const S=document.createElement("input");S.type="text",S.readOnly=!0,S.className="mp-qr-link",S.placeholder="BUILDING JOIN LINK…",S.value=bs,qu=S;const M=document.createElement("div");M.className="mp-qr-actions";const A=document.createElement("button");A.type="button",A.textContent="COPY QR",A.onclick=()=>{UA()};const C=document.createElement("button");return C.type="button",C.textContent="COPY LINK",C.onclick=()=>{NA()},M.append(A,C),g.append(p,y,S,M),g};if(pi==="host"){const g=document.createElement("div");g.className="mp-host-settings";const p=document.createElement("p");p.className="mp-qr-note",p.textContent="HOST SETTINGS",g.append(p);const y=document.createElement("div");y.className="mp-host-setting-row";const S=(G,W,te)=>{const X=document.createElement("label"),K=document.createElement("span");K.textContent=G;const j=document.createElement("select");for(const[ne,ye]of W){const ze=document.createElement("option");ze.value=ne,ze.textContent=ye,j.append(ze)}return j.value=te,X.append(K,j),y.append(X),j},M=S("MODE",[["ffa","FFA"],["tdm","TDM"]],i?.mode??vs),A=S("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??Ms),C=S("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??Ss),D=Math.max(2,i?.players.length??2),z=S("PLAYERS",Array.from({length:9-D},(G,W)=>{const te=W+D;return[String(te),String(te)]}),String(Math.max(D,i?.capacity??_s))),T=document.createElement("button");T.type="button",T.textContent="APPLY & RESTART LOBBY",T.onclick=()=>{Xe?.rehost({mode:M.value==="tdm"?"tdm":"ffa",map:A.value==="maze"?"maze":A.value==="classic"?"classic":"battleground",ability:C.value,players:Number(z.value)})};const E=document.createElement("p");E.className="mp-qr-note",E.textContent="Changing settings restarts the lobby and clears ready state.",g.append(y,T,E);const k=document.createElement("div");k.className="mp-lobby-code";const F=document.createElement("p");F.className="mp-qr-note",F.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const w=document.createElement("input");w.type="text",w.readOnly=!0,w.className="mp-online-code",w.value=Jn;const I=document.createElement("button");I.type="button",I.textContent="COPY CODE",I.onclick=()=>{navigator.clipboard.writeText(Jn).then(()=>{F.textContent="JOIN CODE COPIED"}).catch(()=>{w.select()})},k.append(F,w,I),r.append(o,a,u,g,m,k,v(),h),kA()}else r.append(o,a,u,m,h);n.append(r),B0()};e(null,`CONNECTING TO ${Do}…`);const t=i=>{Xe=i,i.onWelcome=s=>{Wu=!1,Ze=s,fe=N.tanks.find(r=>r.id===s)??N.tanks[0],e(Xe?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(pi==="join"&&(s.mode!==vs||s.map!==Ms||s.ability!==Ss||s.capacity!==_s)){const a=new URL(window.location.href);a.searchParams.set("players",String(s.capacity)),a.searchParams.set("mode",s.mode),a.searchParams.set("map",s.map),a.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(a.toString()),120);return}const r=new Set(s.players.map(a=>a.id));if(La){for(const a of r)La.has(a)||Kt.ui("join");for(const a of La)r.has(a)||Kt.ui("leave")}La=r;const o=new Set(s.ready);for(const a of o)op.has(a)||Kt.ui("ready");op=o,e(s)},i.onStarted=()=>{ds=null,ci=null,Ki(),Kt.unlock(),Kt.ui("start"),yt=!0,Ls(),Kn=0,Ds=performance.now(),n.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{Ki(),n.isConnected||document.body.append(n),n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,n.append(r)},i.onClose=s=>{Ki(),s&&(Wu=!0,Ot=null,yt=!1,n.isConnected||document.body.append(n),e(null,"CONNECTION LOST"),ci&&(ci.textContent="RECONNECTING…"))}};{n.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=pi==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Jn}…`,n.append(i),Gp(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-FLKaNz69.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Jn,name:PA,players:_s,map:Ms,ability:Ss,mode:vs,seed:O0,relayOnly:Pt.get("relay")==="1",turn:wA,token:LA};t(pi==="host"?new s(o):new r(o))}).catch(()=>{n.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",n.append(s)})}}function dg(n){requestAnimationFrame(dg);const e=performance.now(),t=Math.min((n-Ds)/1e3,.25);Ds=n,Kn+=t;const i=bt&&Se.director&&(!Se.directorFirstPerson||!fe.alive),s=!i,r=ei&&!Xe&&yt&&N.phase==="play";(!bt||!Se.director)&&rt.active&&(rt.active=!1,rt.keys.clear());let o=L0(t);if(bt){const x=o.aiOrder,P=N.tanks.find(L=>L.id===Ze);P?.alive&&rp?o=s0(N,rp,P):o={...Ti(),firePressed:!0},x&&(o.aiOrder=x)}if(ei&&(o=Ti()),fe.alive||(sc=!1),Se.mouseAim&&!bt&&yt&&fe.alive&&!N.artilleryAim&&!N.bomber?.playerControlled&&document.pointerLockElement===st.domElement){sc||(Tc=fe.heading+fe.turretYaw,zo=fe.gunPitch,sc=!0);const x=vc(Tc,fe.heading+fe.turretYaw),P=zo-fe.gunPitch;o.turretYaw=Math.max(-Ha,Math.min(Ha,x*2.6)),o.gunPitch=Math.max(-Ha,Math.min(Ha,P*2.6))}if(document.pointerLockElement===st.domElement&&(N.artilleryAim!==null||N.bomber?.playerControlled||N.phase==="over")&&document.exitPointerLock(),pi==="host"&&yt&&(document.hidden?Rl=!0:Rl&&(Rl=!1,Tt.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),ji&&(ji.hidden=!Se.showUi||!yt||N.phase==="over"||i||ei),ju){const x=Xe?Nn?.powerups:N.powerups;if(x){const L=[x.missile,x.supertank,x.bomber,x.artillery];ig.forEach((Y,ie)=>{Y.disabled=!L[ie],Y.classList.toggle("ready",L[ie])})}const P=N.abilities.get(Ze);Ju&&(Ju.textContent=P?`DEPLOY ${P.charges}`:"DEPLOY")}Xe&&!yt&&B0(),Xe&&an&&ec&&yt&&(an.hidden=!1,FA()),yt&&N.artilleryAim&&Ll&&(Ap.set(Cn.x,Cn.y),bp.setFromCamera(Ap,Be),bp.ray.intersectPlane(i2,Dl)&&(o.artilleryAim={x:Dl.x,z:Dl.z}),Cn.click&&(o.artilleryFire=!0),Cn.cancel&&(o.artilleryCancel=!0));const a=[];let c=0,l=0;if(Xe){if(yt){const x=Xe.consume();if(x){fp=rA(N,x.snapshot,{previous:x.previous,alpha:x.alpha,localTankId:Ze}),Hn=new Map(x.snapshot.players.map(ae=>[ae.id,ae])),Nn=Hn.get(Ze)??null;const P=Nn?.color;N.mode==="tdm"?_c.color.setHex(fe.team===0?3800939:16729139):P!==void 0&&_c.color.setHex(P),N.artilleryAim=Nn?.artilleryAim??null,N.artilleryWatchUntil=Nn?.artilleryWatchUntil??0;const L=x.snapshot.tanks.find(ae=>ae.id===Ze);xc=L??null;const Y=N.artilleryAim!==null||N.tick<N.artilleryWatchUntil;if(!L||!L.alive||Y||N.bomber?.playerControlled===!0)Ot=null;else if(Ot?x.snapshot.tick!==ap&&zA(Ot,L):Yu(L),ap=x.snapshot.tick,Ot){for(fo=Math.min(fo+t,cn*4);fo>=cn;){const ae={...fe,...Ot};Fm(ae,o,cn,N.arenaHalf),Ot.x=ae.x,Ot.z=ae.z,Ot.heading=ae.heading,Ot.speed=ae.speed,Ot.turretYaw=ae.turretYaw,Ot.gunPitch=ae.gunPitch,fo-=cn}fe.x=Ot.x,fe.z=Ot.z,fe.heading=Ot.heading,fe.speed=Ot.speed,fe.turretYaw=Ot.turretYaw,fe.gunPitch=Ot.gunPitch}const ie=new Set(N.shells.map(ae=>ae.id));for(const ae of rr.keys())ie.has(ae)||rr.delete(ae);for(const ae of N.shells)if(ae.owner===Ze&&!rr.has(ae.id)){const R=DA();R&&rr.set(ae.id,R)}a.push(...x.events),l=1}}yt&&Xe.connected&&(o.aimDir=Pu(fe),Xe.sendCommand(o),Ls(o)),yt&&performance.now()-lp>2e3&&(lp=performance.now(),Xe.connectionInfo().then(x=>{so=x})),Kn=0}else if(yt&&N.phase!=="over"&&!r){if(!bt&&N.tick>0){const x=Ct.heading+Ct.turretYaw,P=Math.cos(Ct.gunPitch);o.aimDir=[P*Math.sin(x),Math.sin(Ct.gunPitch),P*Math.cos(x)]}for(;Kn>=cn;){const x=performance.now();Xe||IA(N),w0(N,[o]),Ls(o),c+=performance.now()-x,a.push(...N.events),Kn-=cn,l++}Xe||(qi=Math.max(0,Math.min(1,Kn/cn)))}else Kn=0,qi=1;(l>0||N.artilleryAim===null)&&(Cn.click=!1,Cn.cancel=!1);const d=performance.now();zr=4,fe=N.tanks.find(x=>x.id===Ze)??N.tanks[0],ir(fe,Ct),fe.alive&&(ut=null,tc=null),Da(dr,fe.hull,"player-hull"),Da(pn,fe.turret,"player-turret");const f=N.volcano.state,u=f==="erupt"?50:f==="rumble"?18:f==="cooldown"?10:3;for(Il+=t;Il>=1/u;){Il-=1/u;const x=f==="erupt",P=x?45:f==="rumble"?28:12,L=x&&Math.random()<.4;Ut.spawn(An.crater.x+(Math.random()-.5)*P,An.crater.y+(Math.random()-.5)*8,An.crater.z+(Math.random()-.5)*P,(Math.random()-.5)*(x?12:4)+(x?6:0),(x?16:6)+Math.random()*(x?14:5),(Math.random()-.5)*(x?12:4),(x?10:5)+Math.random()*(x?8:4),L?Ae.hazard[0]:Ae.smoke[0]*1.4,L?Ae.hazard[1]:Ae.smoke[1]*1.4,L?Ae.hazard[2]:Ae.smoke[2]*1.4,(x?12:f==="rumble"?6:2.5)+Math.random()*(x?18:5))}if(An.volcanoMat.color.setHex(f==="erupt"?16739115:f==="rumble"?9062944:jn[Se.palette%jn.length].dim),yt&&N.phase==="play")for(const x of ic.update(t,Math.random,Ud(fe.heading,fe.turretYaw)))if(x.kind==="tracer")Ut.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*80,x.dir[1]*80,x.dir[2]*80,.18,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],7);else{for(let P=0;P<10;P++){const L=Math.random()*Math.PI*2,Y=(Math.random()-.5)*2,ie=Math.hypot(Math.sin(L),Y,Math.cos(L))||1;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(L)/ie,Y/ie,Math.cos(L)/ie)}for(let P=0;P<24;P++){const L=Math.random()*Math.PI*2,Y=(Math.random()-.5)*2,ie=12+Math.random()*10;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(L)*ie,Y*ie,Math.cos(L)*ie,1+Math.random()*.6,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],1.5+Math.random()*1.5)}}else ic.clear();Ut.update(t);const h=N.bomber?.playerControlled?N.bomber:null,m=h?h.pos[0]:Ct.x,v=h?h.pos[2]:Ct.z,g=bt&&Se.director||N.artilleryAim!==null||N.tick<N.artilleryWatchUntil,p=g?1/0:260,y=h?300:p,S=h?320:p,M=y+(g?0:28),A=S+(g?0:32);dr.group.visible=fe.alive&&!N.bomber?.playerControlled;let C=0;for(const x of N.structures){let P=Ku.get(x.id);P||(P=V0(x.grid,W0(x.kind),x.indestructible===!0,X0(x.kind)),P.group.position.set(x.x,0,x.z),et.add(P.group),Ku.set(x.id,P)),VA(P,x.grid,`${x.kind}#${x.id}`);const L=Math.hypot(x.x-m,x.z-v),Y=P.shown??!1;P.shown=Y?L<M:L<y,P.group.visible=P.shown,P.group.visible&&C++}if(N.rubbleRev!==gp&&n>=xp){gp=N.rubbleRev,xp=n+120;const x=jb(N.rubble);Mc.geometry.dispose(),Sc.geometry.dispose(),Mc.geometry=x.faces,Sd(Sc,x.edges),kc++}for(const x of N.chunks){let P=Ia.get(x.id);P||(P=go(Jb(x.cells),Hd),Ia.set(x.id,P),et.add(P));const L=Yn(x);!Xe&&L._px!==void 0&&qi<1?(Ye.x=mn(L._px,x.pos[0]),Ye.y=mn(L._py,x.pos[1]),Ye.z=mn(L._pz,x.pos[2]),P.position.set(Ye.x,Ye.y,Ye.z),P.rotation.set(mn(L._pa,x.angle)*.7,mn(L._pa,x.angle),0)):(P.position.set(x.pos[0],x.pos[1],x.pos[2]),P.rotation.set(x.angle*.7,x.angle,0))}for(const[x,P]of Ia)N.chunks.some(L=>L.id===x)||(et.remove(P),P.geometry.dispose(),Ia.delete(x));for(const x of N.mines){let P=za.get(x.id);if(!P){const L=Jt(WA,x.armed?_p:vp);et.add(L),P={lines:L,armed:x.armed},za.set(x.id,P)}P.armed!==x.armed&&(P.armed=x.armed,P.lines.material=x.armed?_p:vp),P.lines.position.set(x.x,0,x.z),P.lines.visible=x.armed||Math.floor(N.tick/8)%2===0}for(const[x,P]of za)N.mines.some(L=>L.id===x)||(et.remove(P.lines),P.lines.geometry.dispose(),za.delete(x));for(const x of N.shells){const P=rr.get(x.id),L=P?.[0]??0,Y=P?.[1]??0,ie=P?.[2]??0;ro(x,Ye),Ut.spawn(Ye.x+L,Ye.y+Y,Ye.z+ie,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],2.5)}for(const x of N.droneShots)Ut.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*45,x.dir[1]*45,x.dir[2]*45,.06,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],2);for(const x of N.tanks){if(x.id===Ze)continue;let P=ho.get(x.id);if(!P){if(x.stationary){const ie=ht(x.team===0?3800939:16729139,2.4),ae=x.team===0?vA:_A,R=x.dormant?ae:ie;P={hull:ur(x.hull,R),turret:ur(x.turret,R),turretMats:{active:ie,dim:ae}}}else{const ie=Xe&&x.human?Hn.get(x.id)?.color:void 0,ae=Xe?ie!==void 0?mp(ie):to:N.mode==="tdm"?x.team===0?Qa:to:Lo;P={hull:ur(x.hull,ae),turret:ur(x.turret,ae)}}P.turret.group.position.set(x.turretPivot.x,x.turretPivot.y,x.turretPivot.z),P.turret.group.rotation.order="YXZ",P.hull.group.add(P.turret.group),et.add(P.hull.group),ho.set(x.id,P)}if(Da(P.hull,x.hull,`tank${x.id}-hull`),Da(P.turret,x.turret,`tank${x.id}-turret`),!P.turretMats){const ie=Xe&&x.human?Hn.get(x.id)?.color:void 0,ae=N.mode==="tdm"?x.team===fe.team?Qa:to:Xe?ie!==void 0?mp(ie):to:Lo;P.hull.lines.material!==ae&&(P.hull.lines.material=ae,P.turret.lines.material=ae)}if(P.turretMats){const ie=!x.dormant&&x.warmupUntil!==void 0&&N.tick<x.warmupUntil,ae=Math.floor(N.tick/5)%2===0,R=x.dormant||ie&&!ae?P.turretMats.dim:P.turretMats.active;P.hull.lines.material!==R&&(P.hull.lines.material=R,P.turret.lines.material=R)}ir(x,Gt);const L=Math.hypot(Gt.x-m,Gt.z-v),Y=P.shown??!1;P.shown=x.alive&&(Y?L<A:L<S),P.hull.group.visible=P.shown,P.hull.group.position.set(Gt.x,0,Gt.z),P.hull.group.rotation.y=Gt.heading,P.turret.group.rotation.y=Gt.turretYaw,P.turret.group.rotation.x=-Gt.gunPitch}for(const[x,P]of ho)N.tanks.some(L=>L.id===x)||(et.remove(P.hull.group),ho.delete(x));for(const x of N.missiles){let P=ka.get(x.id);if(!P){P=go(o2(),MA);const Y=new Nt(ng,SA);Y.position.z=.25,P.add(Y);const ie=new jx(c2);ie.scale.set(1.6,1.6,1.6),P.add(ie),ka.set(x.id,P),et.add(P)}ro(x,Ye),P.position.set(Ye.x,Ye.y,Ye.z),P.scale.setScalar(x.scale);const L=new H(x.dir[0],x.dir[1],x.dir[2]).normalize();P.quaternion.setFromUnitVectors(new H(0,0,1),L);for(let Y=0;Y<2;Y++){const ie=(2.2+Y*.8)*x.scale;Ut.spawn(Ye.x-L.x*ie,Ye.y-L.y*ie,Ye.z-L.z*ie,-L.x*2+(Math.random()-.5),Math.random()-.5,-L.z*2+(Math.random()-.5),.45+Y*.15,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],1.3*x.scale,L.x,L.y,L.z)}}for(const[x,P]of ka)N.missiles.some(L=>L.id===x)||(et.remove(P),P.geometry.dispose(),ka.delete(x));for(const x of N.defenseShots)ro(x,Ye),Ut.spawn(Ye.x,Ye.y,Ye.z,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],1.3);N.bomber?(Si||(Si=go(l2(),N0),et.add(Si)),ro(N.bomber,Ye),Si.position.set(Ye.x,Ye.y,Ye.z),Si.rotation.y=Math.atan2(N.bomber.dir[0],N.bomber.dir[2])):Si&&(et.remove(Si),Si.geometry.dispose(),Si=null),N.bomber?.playerControlled&&N.bomberAim?(pr.visible=!0,pr.position.set(N.bomberAim.x,.1,N.bomberAim.z),pr.rotation.y=Math.atan2(N.bomber.dir[0],N.bomber.dir[2])):pr.visible=!1,N.artilleryAim?(mr.visible=!0,mr.position.set(N.artilleryAim.x,.15,N.artilleryAim.z),mr.rotation.y=n/4e3,J0.opacity=.55+.45*(.5+.5*Math.sin(n/160))):mr.visible=!1;for(const x of N.drones){if(!x.active||!x.alive)continue;let P=Ua.get(x.id);P||(P=Jt($A,x.team===0?Qa:to),et.add(P),Ua.set(x.id,P));const L=Yn(x);!Xe&&L._px!==void 0&&qi<1?(Ye.x=mn(L._px,x.x),Ye.y=mn(L._py,x.y),Ye.z=mn(L._pz,x.z)):(Ye.x=x.x,Ye.y=x.y,Ye.z=x.z),P.position.set(Ye.x,Ye.y+Math.sin(n/180+x.id)*.25,Ye.z),P.rotation.y=Math.atan2(x.dirX,x.dirZ)}for(const[x,P]of Ua){const L=N.drones.find(Y=>Y.id===x);L&&L.active&&L.alive||(et.remove(P),P.geometry.dispose(),Ua.delete(x))}const D=new Set;for(const x of N.telegraphs){const P=.5+.5*Math.sin(n/90),L=x.kind==="volcano"?32:x.kind==="artillery"?24:16;for(let Y=0;Y<L;Y++){const ie=Y/L*Math.PI*2;Ut.spawn(x.x+Math.sin(ie)*x.radius,.05,x.z+Math.cos(ie)*x.radius,0,0,0,.12,Ae.hazard[0]*P,Ae.hazard[1]*P,Ae.hazard[2]*P,x.kind==="volcano"?1.2:x.kind==="artillery"?.9:.5,Math.cos(ie),0,-Math.sin(ie))}if(x.kind==="volcano"||x.kind==="meteor"||x.kind==="artillery"){const ie=1-Math.max(0,x.impactTick-N.tick)/90,ae=85*(1-ie)*(1-ie)+1;for(let R=0;R<7;R++)Ut.spawn(x.x+Math.sin(R*.7+n/200)*.5,ae+R*1.4,x.z+Math.cos(R*.7+n/200)*.5,-1.5,-22,-1.5,.25,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],2.2)}if(x.kind==="bomb"){const Y=`${x.impactTick}:${x.x.toFixed(2)}:${x.z.toFixed(2)}`;D.add(Y);let ie=Na.get(Y);ie||(ie=Jt(JA,QA),et.add(ie),Na.set(Y,ie));const ae=x.startTick??x.impactTick-90,R=Math.max(1,x.impactTick-ae),_=Math.max(0,Math.min(1,(N.tick-ae)/R)),B=x.sx??x.x,Q=x.sy??22,oe=x.sz??x.z,ee=B+(x.x-B)*_,we=oe+(x.z-oe)*_,pe=Q*(1-_*_)+.25;ie.position.set(ee,pe,we),ie.rotation.set(n/90+x.x,n/140+x.z,n/110),Ut.spawn(ee,pe+.15,we,0,-3,0,.12,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.7)}}for(const[x,P]of Na)D.has(x)||(et.remove(P),P.geometry.dispose(),Na.delete(x));for(const x of N.fences){const P=Li(N,x);let L=Cl.get(x.id);if(P&&!L){const Y=[],ie=Math.hypot(x.bx-x.ax,x.bz-x.az),ae=Math.max(2,Math.floor(ie/.6));for(let R=0;R<=ae;R++){const _=R/ae,B=x.ax+(x.bx-x.ax)*_,Q=x.az+(x.bz-x.az)*_;Y.push(B,0,Q,B,x.height,Q)}Y.push(x.ax,x.height,x.az,x.bx,x.height,x.bz),Y.push(x.ax,.05,x.az,x.bx,.05,x.bz),L=Jt(Y,x.kind==="gate"?Sp:Mp),Cl.set(x.id,L),et.add(L)}else!P&&L&&(et.remove(L),L.geometry.dispose(),Cl.delete(x.id))}const z=.45+.25*Math.sin(n/180);Mp.opacity=z,Sp.opacity=z;const T=N.stormUntil>N.tick;if(yc.visible=T,T){let x=0;for(let P=0;P<3;P++)for(let L=0;L<24;L++){const Y=L/24*Math.PI*2,ie=(L+1)/24*Math.PI*2,ae=130+P*18+Math.sin(Y*3+n/400+P)*10,R=130+P*18+Math.sin(ie*3+n/400+P)*10;Oi[x++]=Math.sin(Y)*520,Oi[x++]=ae,Oi[x++]=Math.cos(Y)*520,Oi[x++]=Math.sin(ie)*520,Oi[x++]=R,Oi[x++]=Math.cos(ie)*520}Zr(yc,Oi),j0.opacity=.3+.25*Math.sin(n/300)}if(N.sky.meteors)for(Pl+=t;Pl>.35;){Pl-=.35;const x=Math.random()*Math.PI*2;Ut.spawn(Math.sin(x)*400,150+Math.random()*60,Math.cos(x)*400,-Math.sin(x)*60-20,-35,-Math.cos(x)*60,1.2,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],6)}Sn*=Math.exp(-t*6);const E=N.lavaPools.map(x=>`${x.x.toFixed(1)},${x.z.toFixed(1)},${x.markerRadius.toFixed(1)},${x.untilTick}`).join("|");if(E!==yp){yp=E;const x=[],P=[];for(const L of N.lavaPools){const Y=L.markerRadius;for(let ie=0;ie<32;ie++){const ae=ie/32*Math.PI*2,R=(ie+1)/32*Math.PI*2;x.push(L.x+Math.sin(ae)*Y,.07,L.z+Math.cos(ae)*Y,L.x+Math.sin(R)*Y,.07,L.z+Math.cos(R)*Y),P.push(L.x,.03,L.z,L.x+Math.sin(ae)*Y,.03,L.z+Math.cos(ae)*Y,L.x+Math.sin(R)*Y,.03,L.z+Math.cos(R)*Y)}}Zr($u,x.length?x:new Float32Array(6)),$u.visible=N.lavaPools.length>0,fr.geometry.dispose(),fr.geometry=new pt,fr.geometry.setAttribute("position",new ct(P,3)),fr.visible=P.length>0}for(Y0.opacity=.65+.35*(.5+.5*Math.sin(n/180)),K0.opacity=.1+.06*(.5+.5*Math.sin(n/180)),wl+=t;wl>.12&&N.lavaPools.length;){wl-=.12;const x=N.lavaPools[Math.floor(Math.random()*N.lavaPools.length)];Ut.spawn(x.x+(Math.random()-.5)*x.radius,.1,x.z+(Math.random()-.5)*x.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.7)}const k=N.caltrops.map(x=>`${x.id}:${x.x.toFixed(1)}:${x.z.toFixed(1)}`).join("|");if(k!==Ep){Ep=k;const x=[],P=[];for(const L of N.caltrops){const Y=L.radius;for(let ie=0;ie<16;ie+=2){const ae=ie/16*Math.PI*2,R=(ie+1)/16*Math.PI*2;x.push(L.x+Math.sin(ae)*Y,.09,L.z+Math.cos(ae)*Y,L.x+Math.sin(R)*Y,.09,L.z+Math.cos(R)*Y)}for(let ie=0;ie<16;ie++){const ae=ie/16*Math.PI*2,R=(ie+1)/16*Math.PI*2;P.push(L.x,.03,L.z,L.x+Math.sin(ae)*Y,.03,L.z+Math.cos(ae)*Y,L.x+Math.sin(R)*Y,.03,L.z+Math.cos(R)*Y)}for(let ie=0;ie<24;ie++){const ae=Tp(L.id*31+ie)*Math.PI*2,R=Math.sqrt(Tp(L.id*57+ie+7))*Y*.82,_=L.x+Math.sin(ae)*R,B=L.z+Math.cos(ae)*R;x.push(_-.26,.16,B,_+.26,.16,B,_,.16,B-.26,_,.16,B+.26,_,.02,B,_,.46,B,_-.2,.04,B,_+.2,.34,B,_+.2,.04,B,_-.2,.34,B,_,.04,B-.2,_,.34,B+.2,_,.04,B+.2,_,.34,B-.2)}}Zr(Zu,x.length?x:new Float32Array(6)),Zu.visible=N.caltrops.length>0,hr.geometry.dispose(),hr.geometry=new pt,hr.geometry.setAttribute("position",new ct(P,3)),hr.visible=P.length>0}if($0.opacity=.8+.2*(.5+.5*Math.sin(n/220)),Z0.opacity=.04+.03*(.5+.5*Math.sin(n/220)),Ec.visible=Io,Io){let x=0;const P=(...L)=>{for(const Y of L)Rp[x++]=Y};for(const L of N.tanks){const Y=N.brains.get(L.id);if(!(!Y||!L.alive)&&(Y.debug.intent&&P(L.x,1.4,L.z,Y.debug.intent[0],1.4,Y.debug.intent[2]),Y.aim)){const ie=L.heading+L.turretYaw,ae=Y.debug.err||.05;for(const R of[-1,1])P(L.x,1.4,L.z,L.x+Math.sin(ie+ae*R)*20,1.4,L.z+Math.cos(ie+ae*R)*20)}}Zr(Ec,Rp.subarray(0,x))}for(const x of a){if(Kt.event(x,Ze,fe.team,N.matchWinner,s),x.kind==="superSpawn")Tt.alert("SUPERTANK INBOUND");else if(x.kind==="bomberInbound")Tt.alert("BOMBER RUN");else if(x.kind==="volcanoRumble")Tt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(x.kind==="volcanoErupt")Tt.alert("ERUPTION");else if(x.kind==="matchEnd")Tt.alert("MATCH COMPLETE");else if(x.kind==="kill"&&x.what==="bomber")Tt.alert("BOMBER DOWN");else if(x.kind==="scanPing")x.owner===void 0?(Tt.alert("SCAN PING"),x.pos&&sr.push({x:x.pos[0],z:x.pos[2],born:n})):x.owner===Ze&&x.pos&&sr.push({x:x.pos[0],z:x.pos[2],born:n});else if(x.kind==="powerupEarned"){const P=x.powerup==="missile"?"MISSILE STRIKE [1]":x.powerup==="supertank"?"SUPERTANK [2]":x.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";Tt.alert(`${P} READY`)}else if(x.kind==="powerupUsed"&&x.powerup!=="artillery"){const P=x.powerup==="missile"?"MISSILE AWAY":x.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Tt.alert(P)}else x.kind==="baseCaptured"?Tt.alert(`${x.team===0?"GREEN":"RED"} CAPTURED THE ${x.baseTeam===0?"GREEN":"RED"} BASE`):x.kind==="baseStageCaptured"?Tt.alert(`${x.team===0?"GREEN":"RED"} TOOK ${x.baseTeam===0?"GREEN":"RED"} BASE STAGE ${x.stage}/${x.stages}`):x.kind==="droneLaunched"?Tt.alert(x.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):x.kind==="aiOrder"&&x.team===fe.team?(Np=x.order,Tt.alert(x.order==="follow"?"SQUAD: FOLLOW ME":x.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):x.kind==="ionStorm"?Tt.alert("ION STORM — RADAR DOWN"):x.kind==="meteorInbound"?Tt.alert("METEOR INBOUND"):x.kind==="missileLock"||(x.kind==="selfDestructArmed"&&x.id===Ze?Tt.alert("SELF-DESTRUCT ARMED — 10s"):x.kind==="bombTelegraph"?Cp=n:x.kind==="artilleryCalled"&&Tt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(x.kind==="fire"&&x.owner===Ze&&(Sn=Math.min(.35,Sn+.035)),x.kind==="explosion"){const P=Math.hypot(x.pos[0]-fe.x,x.pos[2]-fe.z);Sn=Math.min(1,Sn+lA(P,x.radius,x.source))}if(x.kind==="tankKilled"&&x.id===Ze&&(Sn=Math.min(.8,Sn+.3)),x.kind==="tankKilled"){if(x.id===Ze){hp=x.by,ut=mA(n,x.pos,x.by,N.bomber?.id??null),tc=`KILLED BY: ${pA({by:x.by,cause:x.cause,source:x.source,killerKind:x.by===null?void 0:N.brains.get(x.by)?.kind})}`,ai=null;const P=x.by!==null?Hn.get(x.by)?.name:null;Bi.push({text:x.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":x.by===null?"THE ZONE KILLED YOU":P?`${P} KILLED YOU`:"ENEMY KILLED YOU",born:n})}else if(x.cause==="selfDestruct")Bi.push({text:"ENEMY SELF-DESTRUCTED",born:n});else if(x.by===Ze){const P=Hn.get(x.id)?.name;Bi.push({text:P?`YOU KILLED ${P}`:`YOU KILLED ${N.brains.get(x.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n})}else if(Xe){const P=x.by!==null?Hn.get(x.by)?.name:null,L=Hn.get(x.id)?.name;P?Bi.push({text:`${P} KILLED ${L??"TANK"}`,born:n}):L&&Bi.push({text:`${L} DESTROYED`,born:n})}}else x.kind==="kill"&&x.by===Ze&&Bi.push({text:x.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n});if(x.kind==="blockDestroyed"&&x.by!==Ze&&Math.hypot(x.pos[0]-fe.x,x.pos[2]-fe.z)<4&&(Sn=Math.min(.5,Sn+uA(Math.hypot(x.pos[0]-fe.x,x.pos[2]-fe.z)))),x.kind==="fire"){const P=x.owner===Ze?Xu(fe):null,L=P?.[0]??x.pos[0],Y=P?.[1]??x.pos[1],ie=P?.[2]??x.pos[2];for(let ae=0;ae<8;ae++)Ut.spawn(L,Y,ie,x.dir[0]*12+(Math.random()-.5)*6,x.dir[1]*12+(Math.random()-.5)*6,x.dir[2]*12+(Math.random()-.5)*6,.15,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],.6)}else if(x.kind==="blockDestroyed")for(let P=0;P<6;P++)Ut.spawn(x.pos[0],x.pos[1],x.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Ae.spark[0],Ae.spark[1],Ae.spark[2],.4);else if(x.kind==="shellImpact"){kl(x.pos[0],x.pos[2],1.2);for(let P=0;P<10;P++)Ut.spawn(x.pos[0],x.pos[1]+.1,x.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Ae.spark[0],Ae.spark[1],Ae.spark[2],.4)}else if(x.kind==="explosion"){x.pos[1]<5&&kl(x.pos[0],x.pos[2],x.radius);for(let P=0;P<40;P++){const L=Math.random()*Math.PI*2,Y=4+Math.random()*8;Ut.spawn(x.pos[0],x.pos[1]+.2,x.pos[2],Math.sin(L)*Y,Math.random()*9,Math.cos(L)*Y,.7,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.8)}}else if(x.kind==="tankKilled"){kl(x.pos[0],x.pos[2],2.5);for(let P=0;P<60;P++){const L=Math.random()*Math.PI*2,Y=3+Math.random()*10;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(L)*Y,Math.random()*12,Math.cos(L)*Y,1,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.9)}}}const F=fe.alive||Xe?[]:k0(N.tanks,Ze);if(!fe.alive&&ut){const x=ut.stage,P=ut.killerId,L=P!==null&&(N.bomber?.alive===!0&&N.bomber.id===P||F.some(Y=>Y.id===P));ut=gA(ut,n,L),x==="explosion"&&ut.stage==="killer"&&!ut.focusPos&&(ut={...ut,focusPos:[Be.position.x,Be.position.y,Be.position.z]})}const w=!ut||ut.stage==="spectator";fe.alive?ai=null:w&&F.length&&(ai===null?ai=F.find(x=>x.id===hp)?.id??F[0].id:F.some(x=>x.id===ai)||(ai=F[0].id));const I=w?F.find(x=>x.id===ai)??null:null;N.phase==="over"&&!wp&&w&&(wp=!0,r2()),dr.group.position.set(Ct.x,0,Ct.z),dr.group.rotation.y=Ct.heading,pn.group.position.set(fe.turretPivot.x,fe.turretPivot.y,fe.turretPivot.z),pn.group.rotation.y=Ct.turretYaw,pn.group.rotation.x=-Ct.gunPitch;const G=N.artilleryAim!==null||N.tick<N.artilleryWatchUntil;if(uo.near=G?300:60,uo.far=G?900:260,Ll=!1,bt&&Se.director&&(!Se.directorFirstPerson||!fe.alive))p2(t),uo.near=300,uo.far=1200;else if(bt&&Se.director&&Se.directorFirstPerson)Fa.set(0,fe.turret.size.y*he+.25,-.9),pn.group.updateWorldMatrix(!0,!1),Be.position.copy(Fa).applyMatrix4(pn.group.matrixWorld),Be.quaternion.setFromRotationMatrix(pn.group.matrixWorld).multiply(Lp);else if(rc.cam)Be.position.set(...rc.cam.p),Be.lookAt(...rc.cam.l);else if(G)Ll=!0,Be.position.set(0,t2,.01),Be.lookAt(0,0,0);else if(!Xe&&ut?.stage==="explosion"){const P=(n-ut.startedAt)/1e3*.25;Be.position.set(ut.pos[0]+Math.sin(P)*7,ut.pos[1]+3.5,ut.pos[2]+Math.cos(P)*7),Be.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!Xe&&ut?.stage==="killer"){ut.focusPos&&Be.position.set(...ut.focusPos);const x=ut.killerId,P=N.bomber?.alive&&N.bomber.id===x?N.bomber:null,L=N.tanks.find(Y=>Y.alive&&Y.id===x);P?Be.lookAt(P.pos[0],P.pos[1],P.pos[2]):L?(ir(L,Gt),Be.lookAt(Gt.x,1.2,Gt.z)):Be.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!fe.alive&&I)ir(I,up),Hp(up);else if(!fe.alive)Be.position.set(Ct.x+6,4,Ct.z+6),Be.lookAt(Ct.x,1,Ct.z);else if(N.bomber?.playerControlled){const x=N.bomber;ro(x,Ye),ed&&N.bomberAim?(Be.position.set(Ye.x-x.dir[0]*1.5,Ye.y-4,Ye.z-x.dir[2]*1.5),Be.lookAt(N.bomberAim.x,.3,N.bomberAim.z)):(Be.position.set(Ye.x-x.dir[0]*18,Ye.y+6,Ye.z-x.dir[2]*18),Be.lookAt(Ye.x+x.dir[0]*20,Ye.y-2,Ye.z+x.dir[2]*20))}else bi?Hp(Ct):(Fa.set(0,fe.turret.size.y*he+.25,-.9),pn.group.updateWorldMatrix(!0,!1),Be.position.copy(Fa).applyMatrix4(pn.group.matrixWorld),Be.quaternion.setFromRotationMatrix(pn.group.matrixWorld).multiply(Lp));Se.shake&&!r&&!(bt&&Se.director&&!Se.directorFirstPerson)&&Sn>.001&&ut?.stage!=="killer"&&(Be.position.x+=(Math.random()-.5)*Sn,Be.position.y+=(Math.random()-.5)*Sn,Be.position.z+=(Math.random()-.5)*Sn),Be.getWorldDirection(Ca),wa.set(0,1,0).applyQuaternion(Be.quaternion),Kt.update(t,{active:yt&&N.phase==="play"&&!r,localAttached:s,local:fe,command:o,world:N,listener:{x:Be.position.x,y:Be.position.y,z:Be.position.z,fx:Ca.x,fy:Ca.y,fz:Ca.z,ux:wa.x,uy:wa.y,uz:wa.z}});const W=performance.now()-d;st.info.reset();const te=performance.now();ui.render(n/1e3);const X=performance.now()-te,K=st.info.render.calls,j=st.info.render.triangles;let ne=null;const ye=performance.now();if(fe.alive&&!i){const x=Pu(fe),P=Hr(fe,[0,he,fe.turret.size.z/2*he+.15]),L=M1(N,P,x,400,0);Ht[0]=P[0],Ht[1]=P[1],Ht[2]=P[2],Ht[3]=L.pos[0],Ht[4]=L.pos[1],Ht[5]=L.pos[2];const Y=.5;Ht[6]=L.pos[0]-Y,Ht[7]=L.pos[1],Ht[8]=L.pos[2],Ht[9]=L.pos[0]+Y,Ht[10]=L.pos[1],Ht[11]=L.pos[2],Ht[12]=L.pos[0],Ht[13]=L.pos[1],Ht[14]=L.pos[2]-Y,Ht[15]=L.pos[0],Ht[16]=L.pos[1],Ht[17]=L.pos[2]+Y,Zr(nc,Ht),nc.visible=!0,!G&&!N.bomber?.playerControlled&&(Be.updateMatrixWorld(),eo.set(L.pos[0],L.pos[1],L.pos[2]).project(Be),eo.z>-1&&eo.z<1&&(ne={x:eo.x*.5+.5,y:.5-eo.y*.5,distance:Math.hypot(L.pos[0]-P[0],L.pos[1]-P[1],L.pos[2]-P[2]),hit:L.hit!=="max",moon:L.hit==="max"&&xA(P,x)}))}else nc.visible=!1;if(ne){if(!dt.active)dt.x=ne.x,dt.y=ne.y,dt.distance=ne.distance,dt.hit=ne.hit,dt.moon=ne.moon,dt.missFrames=0,dt.moonFrames=0,dt.active=!0;else{const x=1-Math.exp(-t/(bi?.11:.04)),P=1-Math.exp(-t/(bi?.3:.12));dt.x+=(ne.x-dt.x)*x,dt.y+=(ne.y-dt.y)*x,dt.distance+=(ne.distance-dt.distance)*P,ne.hit?(dt.hit=!0,dt.missFrames=0):++dt.missFrames>(bi?6:2)&&(dt.hit=!1),ne.moon?(dt.moon=!0,dt.moonFrames=6):dt.moonFrames>0?dt.moonFrames--:dt.moon=!1}ne={x:dt.x,y:dt.y,distance:dt.distance,hit:dt.hit,moon:dt.moon}}else dt.active=!1;const ze=performance.now()-ye,qe=performance.now(),ke=new Set,J=new Map,se=new Map;for(const x of N.tanks)ir(x,Gt),J.set(x.id,Gt.heading),se.set(x.id,Gt.turretYaw),(N.brains.get(x.id)?.kind==="super"||x.variant==="super")&&ke.add(x.id);const _e=N.structures.filter(x=>(x.kind==="scan"||x.kind==="beacon"&&x.owner===Ze)&&x.grid.cells.some(P=>P)).map(x=>({x:x.x,z:x.z}));for(;sr.length&&n-sr[0].born>=1200;)sr.shift();const Fe=sr.map(x=>({x:x.x,z:x.z,progress:Eb(n,x.born)})).filter(x=>x.progress!==null),Ee=N.abilities.get(Ze),Ke=N.bases.find(x=>x.team===fe.team),zt=N.mode==="tdm"&&fe.alive&&Ke!==void 0&&Math.hypot(fe.x-Ke.repairX,fe.z-Ke.repairZ)<=Ke.repairRadius,U=N.mode==="tdm"?N.tanks.filter(x=>x.id!==Ze&&x.alive&&x.team===fe.team).map(x=>(ir(x,Gt),{id:x.id,x:Gt.x,z:Gt.z,heading:Gt.heading,turretYaw:Gt.turretYaw,super:N.brains.get(x.id)?.kind==="super"})):[],mt=Ee?Lm.find(x=>x.id===Ee.id):void 0,Oe=Ee&&mt&&Rc.includes(Ee.id)?{code:mt.code,charges:Ee.charges,cooldownFrac:Ee.cooldownUntil<=N.tick?1:1-(Ee.cooldownUntil-N.tick)/Math.max(1,ME(Ee.id))}:null;Tt.draw({tick:N.tick,heading:Ct.heading,turretYaw:Ct.turretYaw,x:Ct.x,z:Ct.z,radarRange:ys,known:N.awareness.get(Ze),contactColors:Xe?new Map([...Hn.values()].filter(x=>x.id!==Ze).map(x=>[x.id,N.mode==="tdm"?fe.team===0?16729139:3800939:x.color])):new Map,tankHeadings:J,tankTurrets:se,missiles:N.missiles.map(x=>({id:x.id,x:x.pos[0],z:x.pos[2],heading:Math.atan2(x.dir[0],x.dir[2]),targeted:x.targetId===Ze,scale:x.scale,mode:x.mode,owner:x.owner,owned:x.owner===Ze})),missileLocks:N.missiles.filter(x=>x.alive&&x.targetId===Ze).length,pointDefense:fe.pointDefense===!0,scanners:_e,scanPulses:Fe,bomber:N.bomber?{x:N.bomber.pos[0],z:N.bomber.pos[2],heading:Math.atan2(N.bomber.dir[0],N.bomber.dir[2])}:null,bomberBlip:N.bomber?.playerControlled===!0||n-Cp<3e3,superIds:ke,storm:N.stormUntil>N.tick,score:Xe?Nn?.score??0:N.score,lives:Xe?Nn?.lives??0:N.lives,mode:N.mode,team:fe.team,teamScores:N.teamScores,allies:U,bases:N.bases.flatMap(x=>x.stages.map(P=>({team:x.team,x:P.x,z:P.z,radius:P.radius}))),captures:N.captures,squadOrder:Np,repairing:zt,cooldownFrac:1-Math.min(1,fe.cooldown/(Vm*fe.stats.fireRateMul)),secondsLeft:Math.max(0,(N.matchTicks-N.tick)/60),palette:jn[Se.palette%jn.length],alive:fe.alive,status:fp.get(Ze)??oA(fe),killfeed:Bi,threatBearing:eg(),elevation:Ct.gunPitch,aim:ne,directorFree:i,selfDestructSeconds:Xe||fe.selfDestructTick===null?null:Math.max(0,(fe.selfDestructTick-N.tick)/60),spectator:!Xe&&I?{label:cA(I,N.brains.get(I.id)?.kind),secondsLeft:Math.max(0,(N.respawnTick-N.tick)/60)}:null,deathcam:!Xe&&ut&&ut.stage!=="spectator"?tc:null,respawnReady:Xe?!fe.alive&&Nn!==null&&Nn.respawnTick>0&&N.tick>=Nn.respawnTick:w&&!fe.alive&&N.respawnTick>0&&N.tick>=N.respawnTick,ability:Oe,mineBlips:N.mines.filter(x=>x.owner===Ze).map(x=>({x:x.x,z:x.z,armed:x.armed})),caltropBlips:N.caltrops.filter(x=>x.owner===Ze).map(x=>({x:x.x,z:x.z})),shieldLines:N.fences.filter(x=>x.owner===Ze&&Li(N,x)).map(x=>({ax:x.ax,az:x.az,bx:x.bx,bz:x.bz})),streak:Xe?Nn?.streak??0:N.playerStreak,powerups:Xe?Nn?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:N.powerups,artilleryAim:N.artilleryAim!==null,bomberRun:N.bomber?.playerControlled===!0,bomberSecondsLeft:N.bomber?.playerControlled===!0?Math.max(0,((N.bomber.runUntilTick??N.tick)-N.tick)/60):null,now:n,mobile:ju});const Ue=performance.now()-qe;if(zc&&v2({t:n,total:performance.now()-e,sim:c,sync:W,render:X,trace:ze,hud:Ue,calls:K,tris:j,structs:N.structures.length,visibleStructs:C,tanks:N.tanks.length,shells:N.shells.length,drones:N.drones.filter(x=>x.alive&&x.active).length,x:Ct.x,z:Ct.z,tick:N.tick}),Ul++,Oa+=t,Oa>=.5&&(Bp=Math.round(Ul/Oa),Ul=0,Oa=0),Se.devMode){const x=so?` · ${so.relay?"RELAY":"DIRECT"}${so.rttMs!==null?` ${so.rttMs}ms`:""}`:"";Mo.textContent=`FPS ${Bp} · calls ${st.info.render.calls} · tick ${N.tick} · v ${fe.speed.toFixed(1)} m/s · aa ${ic.activeCount} · ${Se.mode}/${Se.ability} · ${bi?"chase":"scope"} [C]${x}`}}requestAnimationFrame(dg);window.addEventListener("resize",()=>{Be.aspect=window.innerWidth/window.innerHeight,Be.updateProjectionMatrix(),st.setSize(window.innerWidth,window.innerHeight),ui.resize(window.innerWidth,window.innerHeight);const n=st.getDrawingBufferSize(new Ie);Am(n.x,n.y,st.getPixelRatio())});export{y2 as M,M2 as P,w0 as a,Bn as b,bl as c,ub as d,Li as f,Ti as n,S2 as s,dc as t};
