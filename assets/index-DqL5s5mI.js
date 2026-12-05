(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const rg="modulepreload",og=function(n,e){return new URL(n,e).href},Vd={},zp=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(d=>{if(d=og(d,i),d in Vd)return;Vd[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const v=o[m];if(v.href===d&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":rg,f||(h.as="script"),h.crossOrigin="",h.href=d,l&&h.setAttribute("nonce",l),document.head.appendChild(h),f)return new Promise((m,v)=>{h.addEventListener("load",m),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const ju="180",ag=0,Wd=1,lg=2,kp=1,cg=2,Mi=3,qi=0,dn=1,cn=2,Ti=0,fr=1,_o=2,Xd=3,qd=4,ug=5,os=100,dg=101,fg=102,hg=103,pg=104,mg=200,gg=201,xg=202,vg=203,Dc=204,Ic=205,_g=206,Mg=207,Sg=208,yg=209,Eg=210,Tg=211,bg=212,Ag=213,Rg=214,zc=0,kc=1,Uc=2,Sr=3,Nc=4,Fc=5,Hc=6,Oc=7,Up=0,Cg=1,wg=2,Xi=0,Pg=1,Lg=2,Dg=3,Ig=4,zg=5,kg=6,Ug=7,Np=300,yr=301,Er=302,Bc=303,Gc=304,El=306,Vc=1e3,cs=1001,Wc=1002,wn=1003,Ng=1004,Go=1005,ci=1006,kl=1007,us=1008,Qn=1009,Fp=1010,Hp=1011,Mo=1012,Ju=1013,Ts=1014,Ei=1015,bi=1016,Qu=1017,ed=1018,So=1020,Op=35902,Bp=35899,Gp=1021,Vp=1022,$n=1023,yo=1026,Eo=1027,Wp=1028,td=1029,Xp=1030,nd=1031,id=1033,Na=33776,Fa=33777,Ha=33778,Oa=33779,Xc=35840,qc=35841,Yc=35842,Kc=35843,$c=36196,Zc=37492,jc=37496,Jc=37808,Qc=37809,eu=37810,tu=37811,nu=37812,iu=37813,su=37814,ru=37815,ou=37816,au=37817,lu=37818,cu=37819,uu=37820,du=37821,fu=36492,hu=36494,pu=36495,mu=36283,gu=36284,xu=36285,vu=36286,Fg=3200,Hg=3201,Og=0,Bg=1,Oi="",Rn="srgb",Tr="srgb-linear",nl="linear",Mt="srgb",Ps=7680,Yd=519,Gg=512,Vg=513,Wg=514,qp=515,Xg=516,qg=517,Yg=518,Kg=519,_u=35044,Kd=35048,$d="300 es",ui=2e3,il=2001;class Ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zd=1234567;const uo=Math.PI/180,To=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function sd(n,e){return(n%e+e)%e}function $g(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Zg(n,e,t){return n!==e?(t-n)/(e-n):0}function fo(n,e,t){return(1-t)*n+t*e}function jg(n,e,t,i){return fo(n,e,1-Math.exp(-t*i))}function Jg(n,e=1){return e-Math.abs(sd(n,e*2)-e)}function Qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ex(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function tx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function nx(n,e){return n+Math.random()*(e-n)}function ix(n){return n*(.5-Math.random())}function sx(n){n!==void 0&&(Zd=n);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rx(n){return n*uo}function ox(n){return n*To}function ax(n){return(n&n-1)===0&&n!==0}function lx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ux(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),h=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*d,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*d,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*d,a*c);break;case"XZX":n.set(a*d,l*m,l*h,a*c);break;case"YXY":n.set(l*h,a*d,l*m,a*c);break;case"ZYZ":n.set(l*m,l*h,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const dx={DEG2RAD:uo,RAD2DEG:To,generateUUID:Ai,clamp:Je,euclideanModulo:sd,mapLinear:$g,inverseLerp:Zg,lerp:fo,damp:jg,pingpong:Jg,smoothstep:Qg,smootherstep:ex,randInt:tx,randFloat:nx,randFloatSpread:ix,seededRandom:sx,degToRad:rx,radToDeg:ox,isPowerOfTwo:ax,ceilPowerOfTwo:lx,floorPowerOfTwo:cx,setQuaternionFromProperEuler:ux,normalize:vt,denormalize:Kn};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Cs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],h=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=h,e[t+2]=m,e[t+3]=v;return}if(f!==v||l!==u||c!==h||d!==m){let g=1-a;const p=l*u+c*h+d*m+f*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const A=Math.sqrt(M),R=Math.atan2(A,p*S);g=Math.sin(g*R)/A,a=Math.sin(a*R)/A}const _=a*S;if(l=l*g+u*_,c=c*g+h*_,d=d*g+m*_,f=f*g+v*_,g===1-a){const A=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=A,c*=A,d*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[o],u=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+d*f+l*h-c*u,e[t+1]=l*m+d*u+c*f-a*h,e[t+2]=c*m+d*h+a*u-l*f,e[t+3]=d*m-a*f-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),f=a(r/2),u=l(i/2),h=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*d*f+c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f-u*h*m;break;case"YXZ":this._x=u*d*f+c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f+u*h*m;break;case"ZXY":this._x=u*d*f-c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f-u*h*m;break;case"ZYX":this._x=u*d*f-c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f+u*h*m;break;case"YZX":this._x=u*d*f+c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f-u*h*m;break;case"XZY":this._x=u*d*f-c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f+u*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=i+a+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(d-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),f=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),d=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*d,this.y=i+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ul=new F,jd=new Cs;class nt{constructor(e,t,i,s,r,o,a,l,c){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],f=i[7],u=i[2],h=i[5],m=i[8],v=s[0],g=s[3],p=s[6],S=s[1],M=s[4],_=s[7],A=s[2],R=s[5],L=s[8];return r[0]=o*v+a*S+l*A,r[3]=o*g+a*M+l*R,r[6]=o*p+a*_+l*L,r[1]=c*v+d*S+f*A,r[4]=c*g+d*M+f*R,r[7]=c*p+d*_+f*L,r[2]=u*v+h*S+m*A,r[5]=u*g+h*M+m*R,r[8]=u*p+h*_+m*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*r,h=c*r-o*l,m=t*f+i*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(s*c-d*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nl=new nt;function Yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fx(){const n=sl("canvas");return n.style.display="block",n}const Jd={};function bo(n){n in Jd||(Jd[n]=!0,console.warn(n))}function hx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Qd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function px(){const n={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?nl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tr]:{primaries:e,whitePoint:i,transfer:nl,toXYZ:Qd,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Qd,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const ht=px();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class mx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=sl("canvas")),Ls.width=e.width,Ls.height=e.height;const s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gx=0;class rd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fl(s[o].image)):r.push(Fl(s[o]))}else r=Fl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xx=0;const Hl=new F;class nn extends Ir{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=cs,s=cs,r=ci,o=us,a=$n,l=Qn,c=nn.DEFAULT_ANISOTROPY,d=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Ai(),this.name="",this.source=new rd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vc:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case Wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vc:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case Wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Np;nn.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,i=0,s=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],h=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(h+1)/2,A=(p+1)/2,R=(d+u)/4,L=(f+v)/4,I=(m+g)/4;return M>_&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=L/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=R/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=L/r,s=I/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-v)/S,this.z=(u-d)/S,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vx extends Ir{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new nn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new rd(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends vx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Kp extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _x extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Wo.subVectors(this.max,Hr),Ds.subVectors(e.a,Hr),Is.subVectors(e.b,Hr),zs.subVectors(e.c,Hr),Pi.subVectors(Is,Ds),Li.subVectors(zs,Is),Ji.subVectors(Ds,zs);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Ji.z,Ji.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Ji.z,0,-Ji.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Ji.y,Ji.x,0];return!Ol(t,Ds,Is,zs,Wo)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,Ds,Is,zs,Wo))?!1:(Xo.crossVectors(Pi,Li),t=[Xo.x,Xo.y,Xo.z],Ol(t,Ds,Is,zs,Wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new F,new F,new F,new F,new F,new F,new F,new F],Vn=new F,Vo=new $i,Ds=new F,Is=new F,zs=new F,Pi=new F,Li=new F,Ji=new F,Hr=new F,Wo=new F,Xo=new F,Qi=new F;function Ol(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Qi.fromArray(n,r);const a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),d=i.dot(Qi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Mx=new $i,Or=new F,Bl=new F;class zr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Mx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);const t=Or.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Or,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(Bl)),this.expandByPoint(Or.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mi=new F,Gl=new F,qo=new F,Di=new F,Vl=new F,Yo=new F,Wl=new F;class od{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Gl.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Gl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(qo),a=Di.dot(this.direction),l=-Di.dot(qo),c=Di.lengthSq(),d=Math.abs(1-o*o);let f,u,h,m;if(d>0)if(f=o*l-a,u=o*a-l,m=r*d,f>=0)if(u>=-m)if(u<=m){const v=1/d;f*=v,u*=v,h=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gl).addScaledVector(qo,u),h}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const i=mi.dot(this.direction),s=mi.dot(mi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,s,r){Vl.subVectors(t,e),Yo.subVectors(i,e),Wl.crossVectors(Vl,Yo);let o=this.direction.dot(Wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);const l=a*this.direction.dot(Yo.crossVectors(Di,Yo));if(l<0)return null;const c=a*this.direction.dot(Vl.cross(Di));if(c<0||l+c>o)return null;const d=-a*Di.dot(Wl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,i,s,r,o,a,l,c,d,f,u,h,m,v,g){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,d,f,u,h,m,v,g)}set(e,t,i,s,r,o,a,l,c,d,f,u,h,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,h=o*f,m=a*d,v=a*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=h+m*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,h=l*f,m=c*d,v=c*f;t[0]=u+v*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=h*a-m,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,h=l*f,m=c*d,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*d,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,h=o*f,m=a*d,v=a*f;t[0]=l*d,t[4]=m*c-h,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,h=o*c,m=a*l,v=a*c;t[0]=l*d,t[4]=v-u*f,t[8]=m*f+h,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=h*f+m,t[10]=u-v*f}else if(e.order==="XZY"){const u=o*l,h=o*c,m=a*l,v=a*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+v,t[5]=o*d,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*d,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sx,e,yx)}lookAt(e,t,i){const s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ii.crossVectors(i,_n),Ii.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ii.crossVectors(i,_n)),Ii.normalize(),Ko.crossVectors(_n,Ii),s[0]=Ii.x,s[4]=Ko.x,s[8]=_n.x,s[1]=Ii.y,s[5]=Ko.y,s[9]=_n.y,s[2]=Ii.z,s[6]=Ko.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],f=i[5],u=i[9],h=i[13],m=i[2],v=i[6],g=i[10],p=i[14],S=i[3],M=i[7],_=i[11],A=i[15],R=s[0],L=s[4],I=s[8],T=s[12],E=s[1],z=s[5],O=s[9],Y=s[13],K=s[2],ee=s[6],$=s[10],U=s[14],P=s[3],B=s[7],X=s[11],re=s[15];return r[0]=o*R+a*E+l*K+c*P,r[4]=o*L+a*z+l*ee+c*B,r[8]=o*I+a*O+l*$+c*X,r[12]=o*T+a*Y+l*U+c*re,r[1]=d*R+f*E+u*K+h*P,r[5]=d*L+f*z+u*ee+h*B,r[9]=d*I+f*O+u*$+h*X,r[13]=d*T+f*Y+u*U+h*re,r[2]=m*R+v*E+g*K+p*P,r[6]=m*L+v*z+g*ee+p*B,r[10]=m*I+v*O+g*$+p*X,r[14]=m*T+v*Y+g*U+p*re,r[3]=S*R+M*E+_*K+A*P,r[7]=S*L+M*z+_*ee+A*B,r[11]=S*I+M*O+_*$+A*X,r[15]=S*T+M*Y+_*U+A*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],h=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*h-i*l*h)+v*(+t*l*h-t*c*u+r*o*u-s*o*h+s*c*d-r*l*d)+g*(+t*c*f-t*a*h-r*o*f+i*o*h+r*a*d-i*c*d)+p*(-s*a*d-t*l*f+t*a*u+s*o*f-i*o*u+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],h=e[11],m=e[12],v=e[13],g=e[14],p=e[15],S=f*g*c-v*u*c+v*l*h-a*g*h-f*l*p+a*u*p,M=m*u*c-d*g*c-m*l*h+o*g*h+d*l*p-o*u*p,_=d*v*c-m*f*c+m*a*h-o*v*h-d*a*p+o*f*p,A=m*f*l-d*v*l-m*a*u+o*v*u+d*a*g-o*f*g,R=t*S+i*M+s*_+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return e[0]=S*L,e[1]=(v*u*r-f*g*r-v*s*h+i*g*h+f*s*p-i*u*p)*L,e[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*p+i*l*p)*L,e[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*h-i*l*h)*L,e[4]=M*L,e[5]=(d*g*r-m*u*r+m*s*h-t*g*h-d*s*p+t*u*p)*L,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*L,e[7]=(o*u*r-d*l*r+d*s*c-t*u*c-o*s*h+t*l*h)*L,e[8]=_*L,e[9]=(m*f*r-d*v*r-m*i*h+t*v*h+d*i*p-t*f*p)*L,e[10]=(o*v*r-m*a*r+m*i*c-t*v*c-o*i*p+t*a*p)*L,e[11]=(d*a*r-o*f*r-d*i*c+t*f*c+o*i*h-t*a*h)*L,e[12]=A*L,e[13]=(d*v*s-m*f*s+m*i*u-t*v*u-d*i*g+t*f*g)*L,e[14]=(m*a*s-o*v*s-m*i*l+t*v*l+o*i*g-t*a*g)*L,e[15]=(o*f*s-d*a*s+d*i*l-t*f*l-o*i*u+t*a*u)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,f=a+a,u=r*c,h=r*d,m=r*f,v=o*d,g=o*f,p=a*f,S=l*c,M=l*d,_=l*f,A=i.x,R=i.y,L=i.z;return s[0]=(1-(v+p))*A,s[1]=(h+_)*A,s[2]=(m-M)*A,s[3]=0,s[4]=(h-_)*R,s[5]=(1-(u+p))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(m+M)*L,s[9]=(g-S)*L,s[10]=(1-(u+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ks.set(s[0],s[1],s[2]).length();const o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);const c=1/r,d=1/o,f=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=d,Wn.elements[5]*=d,Wn.elements[6]*=d,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,t.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ui,l=!1){const c=this.elements,d=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),h=(i+s)/(i-s);let m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===ui)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===il)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ui,l=!1){const c=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),h=-(i+s)/(i-s);let m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===ui)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===il)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ks=new F,Wn=new Dt,Sx=new F(0,0,0),yx=new F(1,1,1),Ii=new F,Ko=new F,_n=new F,tf=new Dt,nf=new Cs;class ei{constructor(e=0,t=0,i=0,s=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class ad{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ex=0;const sf=new F,Us=new Cs,gi=new Dt,$o=new F,Br=new F,Tx=new F,bx=new Cs,rf=new F(1,0,0),of=new F(0,1,0),af=new F(0,0,1),lf={type:"added"},Ax={type:"removed"},Ns={type:"childadded",child:null},Xl={type:"childremoved",child:null};class fn extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new F,t=new ei,i=new Cs,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new nt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ad,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$o.copy(e):$o.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Br,$o,this.up):gi.lookAt($o,Br,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(gi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ax),Xl.child=e,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,bx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}fn.DEFAULT_UP=new F(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new F,xi=new F,ql=new F,vi=new F,Fs=new F,Hs=new F,cf=new F,Yl=new F,Kl=new F,$l=new F,Zl=new Tt,jl=new Tt,Jl=new Tt;class Bn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),xi.subVectors(i,t),ql.subVectors(e,t);const o=Xn.dot(Xn),a=Xn.dot(xi),l=Xn.dot(ql),c=xi.dot(xi),d=xi.dot(ql),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,h=(c*l-a*d)*u,m=(o*d-a*l)*u;return r.set(1-h-m,m,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Zl.setScalar(0),jl.setScalar(0),Jl.setScalar(0),Zl.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,i),Jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zl,r.x),o.addScaledVector(jl,r.y),o.addScaledVector(Jl,r.z),o}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),xi.subVectors(e,t),Xn.cross(xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Xn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Bn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Fs.subVectors(s,i),Hs.subVectors(r,i),Yl.subVectors(e,i);const l=Fs.dot(Yl),c=Hs.dot(Yl);if(l<=0&&c<=0)return t.copy(i);Kl.subVectors(e,s);const d=Fs.dot(Kl),f=Hs.dot(Kl);if(d>=0&&f<=d)return t.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Fs,o);$l.subVectors(e,r);const h=Fs.dot($l),m=Hs.dot($l);if(m>=0&&h<=m)return t.copy(r);const v=h*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Hs,a);const g=d*m-h*f;if(g<=0&&f-d>=0&&h-m>=0)return cf.subVectors(r,s),a=(f-d)/(f-d+(h-m)),t.copy(s).addScaledVector(cf,a);const p=1/(g+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(Fs,o).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function Ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=sd(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ql(o,r,e+1/3),this.g=Ql(o,r,e),this.b=Ql(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return ht.workingToColorSpace(en.copy(this),e),Math.round(Je(en.r*255,0,255))*65536+Math.round(Je(en.g*255,0,255))*256+Math.round(Je(en.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(en.copy(this),t);const i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Rn){ht.workingToColorSpace(en.copy(this),e);const t=en.r,i=en.g,s=en.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Zo);const i=fo(zi.h,Zo.h,t),s=fo(zi.s,Zo.s,t),r=fo(zi.l,Zo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ze;Ze.NAMES=$p;let Rx=0;class kr extends Ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=fr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Ic,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gn extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new F,jo=new Ne;let Cx=0;class Ln{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_u,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_u&&(e.usage=this.usage),e}}class Zp extends Ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class jp extends Ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Ln{constructor(e,t,i){super(new Float32Array(e),t,i)}}let wx=0;const zn=new Dt,ec=new fn,Os=new F,Mn=new $i,Gr=new $i,qt=new F;class mt extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yp(e)?jp:Zp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Mn.min,Gr.min),Mn.expandByPoint(qt),qt.addVectors(Mn.max,Gr.max),Mn.expandByPoint(qt)):(Mn.expandByPoint(Gr.min),Mn.expandByPoint(Gr.max))}Mn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)qt.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(e,c),qt.add(Os)),s=Math.max(s,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new F,l[I]=new F;const c=new F,d=new F,f=new F,u=new Ne,h=new Ne,m=new Ne,v=new F,g=new F;function p(I,T,E){c.fromBufferAttribute(i,I),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(r,I),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),d.sub(c),f.sub(c),h.sub(u),m.sub(u);const z=1/(h.x*m.y-m.x*h.y);isFinite(z)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(z),g.copy(f).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(z),a[I].add(v),a[T].add(v),a[E].add(v),l[I].add(g),l[T].add(g),l[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,T=S.length;I<T;++I){const E=S[I],z=E.start,O=E.count;for(let Y=z,K=z+O;Y<K;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const M=new F,_=new F,A=new F,R=new F;function L(I){A.fromBufferAttribute(s,I),R.copy(A);const T=a[I];M.copy(T),M.sub(A.multiplyScalar(A.dot(T))).normalize(),_.crossVectors(R,T);const z=_.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,z)}for(let I=0,T=S.length;I<T;++I){const E=S[I],z=E.start,O=E.count;for(let Y=z,K=z+O;Y<K;Y+=3)L(e.getX(Y+0)),L(e.getX(Y+1)),L(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,d=new F,f=new F;if(e)for(let u=0,h=e.count;u<h;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d);let h=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*d;for(let p=0;p<d;p++)u[m++]=c[h++]}return new Ln(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const u=c[d],h=e(u,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const h=c[f];d.push(h.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],f=r[c];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uf=new Dt,es=new od,Jo=new zr,df=new F,Qo=new F,ea=new F,ta=new F,tc=new F,na=new F,ff=new F,ia=new F;class Nt extends fn{constructor(e=new mt,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(tc.fromBufferAttribute(f,e),o?na.addScaledVector(tc,d):na.addScaledVector(tc.sub(t),d))}t.add(na)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Jo.containsPoint(es.origin)===!1&&(es.intersectSphere(Jo,df)===null||es.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(uf.copy(r).invert(),es.copy(e.ray).applyMatrix4(uf),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],S=Math.max(g.start,h.start),M=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let _=S,A=M;_<A;_+=3){const R=a.getX(_),L=a.getX(_+1),I=a.getX(_+2);s=sa(this,p,e,i,c,d,f,R,L,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const S=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);s=sa(this,o,e,i,c,d,f,S,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],S=Math.max(g.start,h.start),M=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=S,A=M;_<A;_+=3){const R=_,L=_+1,I=_+2;s=sa(this,p,e,i,c,d,f,R,L,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const S=g,M=g+1,_=g+2;s=sa(this,o,e,i,c,d,f,S,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Px(n,e,t,i,s,r,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===qi,a),l===null)return null;ia.copy(a),ia.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:n}}function sa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Qo),n.getVertexPosition(l,ea),n.getVertexPosition(c,ta);const d=Px(n,e,t,i,Qo,ea,ta,ff);if(d){const f=new F;Bn.getBarycoord(ff,Qo,ea,ta,f),s&&(d.uv=Bn.getInterpolatedAttribute(s,a,l,c,f,new Ne)),r&&(d.uv1=Bn.getInterpolatedAttribute(r,a,l,c,f,new Ne)),o&&(d.normal=Bn.getInterpolatedAttribute(o,a,l,c,f,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};Bn.getNormal(Qo,ea,ta,u.normal),d.face=u,d.barycoord=f}return d}class zo extends mt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let u=0,h=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function m(v,g,p,S,M,_,A,R,L,I,T){const E=_/L,z=A/I,O=_/2,Y=A/2,K=R/2,ee=L+1,$=I+1;let U=0,P=0;const B=new F;for(let X=0;X<$;X++){const re=X*z-Y;for(let me=0;me<ee;me++){const we=me*E-O;B[v]=we*S,B[g]=re*M,B[p]=K,c.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[p]=R>0?1:-1,d.push(B.x,B.y,B.z),f.push(me/L),f.push(1-X/I),U+=1}}for(let X=0;X<I;X++)for(let re=0;re<L;re++){const me=u+re+ee*X,we=u+re+ee*(X+1),Xe=u+(re+1)+ee*(X+1),Fe=u+(re+1)+ee*X;l.push(me,we,Fe),l.push(we,Xe,Fe),P+=6}a.addGroup(h,P,T),h+=P,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function br(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){const e={};for(let t=0;t<n.length;t++){const i=br(n[t]);for(const s in i)e[s]=i[s]}return e}function Lx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Ar={clone:br,merge:on};var Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Lx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Qp extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new F,hf=new Ne,pf=new Ne;class Hn extends Qp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,hf,pf),t.subVectors(pf,hf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bs=-90,Gs=1;class zx extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn(Bs,Gs,e,t);s.layers=this.layers,this.add(s);const r=new Hn(Bs,Gs,e,t);r.layers=this.layers,this.add(r);const o=new Hn(Bs,Gs,e,t);o.layers=this.layers,this.add(o);const a=new Hn(Bs,Gs,e,t);a.layers=this.layers,this.add(a);const l=new Hn(Bs,Gs,e,t);l.layers=this.layers,this.add(l);const c=new Hn(Bs,Gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(f,u,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class em extends nn{constructor(e=[],t=yr,i,s,r,o,a,l,c,d){super(e,t,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kx extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new em(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zo(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Ti});r.uniforms.tEquirect.value=t;const o=new Nt(s,r),a=t.minFilter;return t.minFilter===us&&(t.minFilter=ci),new zx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class ds extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ux={type:"move"};class nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&u>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ds;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ld{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new ld(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Nx extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class tm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new F;class di{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new di(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nm extends kr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Vs;const Vr=new F,Ws=new F,Xs=new F,qs=new Ne,Wr=new Ne,im=new Dt,ra=new F,Xr=new F,oa=new F,mf=new Ne,ic=new Ne,gf=new Ne;class Fx extends fn{constructor(e=new nm){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new mt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tm(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new di(i,3,0,!1)),Vs.setAttribute("uv",new di(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new Ne(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),im.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;aa(ra.set(-.5,-.5,0),Xs,o,Ws,s,r),aa(Xr.set(.5,-.5,0),Xs,o,Ws,s,r),aa(oa.set(.5,.5,0),Xs,o,Ws,s,r),mf.set(0,0),ic.set(1,0),gf.set(1,1);let a=e.ray.intersectTriangle(ra,Xr,oa,!1,Vr);if(a===null&&(aa(Xr.set(-.5,.5,0),Xs,o,Ws,s,r),ic.set(0,1),a=e.ray.intersectTriangle(ra,oa,Xr,!1,Vr),a===null))return;const l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:Bn.getInterpolation(Vr,ra,Xr,oa,mf,ic,gf,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function aa(n,e,t,i,s,r){qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wr.x=r*qs.x-s*qs.y,Wr.y=s*qs.x+r*qs.y):Wr.copy(qs),n.copy(e),n.x+=Wr.x,n.y+=Wr.y,n.applyMatrix4(im)}const sc=new F,Hx=new F,Ox=new nt;class Hi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=sc.subVectors(i,t).cross(Hx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(sc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ox.getNormalMatrix(e),s=this.coplanarPoint(sc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new zr,Bx=new Ne(.5,.5),la=new F;class sm{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],h=r[7],m=r[8],v=r[9],g=r[10],p=r[11],S=r[12],M=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-o,h-d,p-m,A-S).normalize(),s[1].setComponents(c+o,h+d,p+m,A+S).normalize(),s[2].setComponents(c+a,h+f,p+v,A+M).normalize(),s[3].setComponents(c-a,h-f,p-v,A-M).normalize(),i)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,h-u,p-g,A-_).normalize();else if(s[4].setComponents(c-l,h-u,p-g,A-_).normalize(),t===ui)s[5].setComponents(c+l,h+u,p+g,A+_).normalize();else if(t===il)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=Bx.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cd extends kr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const rl=new F,ol=new F,xf=new Dt,qr=new od,ca=new zr,rc=new F,vf=new F;class Gx extends fn{constructor(e=new mt,t=new cd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)rl.fromBufferAttribute(t,s-1),ol.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=rl.distanceTo(ol);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;xf.copy(s).invert(),qr.copy(e.ray).applyMatrix4(xf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=h,g=m-1;v<g;v+=c){const p=d.getX(v),S=d.getX(v+1),M=ua(this,e,qr,l,p,S,v);M&&t.push(M)}if(this.isLineLoop){const v=d.getX(m-1),g=d.getX(h),p=ua(this,e,qr,l,v,g,m-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=h,g=m-1;v<g;v+=c){const p=ua(this,e,qr,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=ua(this,e,qr,l,m-1,h,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ua(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(rl.fromBufferAttribute(a,s),ol.fromBufferAttribute(a,r),t.distanceSqToSegment(rl,ol,rc,vf)>i)return;rc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(rc);if(!(c<e.near||c>e.far))return{distance:c,point:vf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const _f=new F,Mf=new F;class rm extends Gx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)_f.fromBufferAttribute(t,s),Mf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+_f.distanceTo(Mf);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sf extends nn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=wn,this.minFilter=wn,this.generateMipmaps=!1,this.needsUpdate=!0}}class Vx extends nn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class om extends nn{constructor(e,t,i=Ts,s,r,o,a=wn,l=wn,c,d=yo,f=1){if(d!==yo&&d!==Eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class am extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ud extends mt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],h=[];let m=0;const v=[],g=i/2;let p=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function S(){const _=new F,A=new F;let R=0;const L=(t-e)/i;for(let I=0;I<=r;I++){const T=[],E=I/r,z=E*(t-e)+e;for(let O=0;O<=s;O++){const Y=O/s,K=Y*l+a,ee=Math.sin(K),$=Math.cos(K);A.x=z*ee,A.y=-E*i+g,A.z=z*$,f.push(A.x,A.y,A.z),_.set(ee,L,$).normalize(),u.push(_.x,_.y,_.z),h.push(Y,1-E),T.push(m++)}v.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){const E=v[T][I],z=v[T+1][I],O=v[T+1][I+1],Y=v[T][I+1];(e>0||T!==0)&&(d.push(E,z,Y),R+=3),(t>0||T!==r-1)&&(d.push(z,O,Y),R+=3)}c.addGroup(p,R,0),p+=R}function M(_){const A=m,R=new Ne,L=new F;let I=0;const T=_===!0?e:t,E=_===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*E,0),u.push(0,E,0),h.push(.5,.5),m++;const z=m;for(let O=0;O<=s;O++){const K=O/s*l+a,ee=Math.cos(K),$=Math.sin(K);L.x=T*$,L.y=g*E,L.z=T*ee,f.push(L.x,L.y,L.z),u.push(0,E,0),R.x=ee*.5+.5,R.y=$*.5*E+.5,h.push(R.x,R.y),m++}for(let O=0;O<s;O++){const Y=A+O,K=z+O;_===!0?d.push(K,K+1,Y):d.push(K+1,K,Y),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ud(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dd extends ud{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new dd(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ko extends mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,f=e/a,u=t/l,h=[],m=[],v=[],g=[];for(let p=0;p<d;p++){const S=p*u-o;for(let M=0;M<c;M++){const _=M*f-r;m.push(_,-S,0),v.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const M=S+c*p,_=S+c*(p+1),A=S+1+c*(p+1),R=S+1+c*p;h.push(M,_,R),h.push(_,A,R)}this.setIndex(h),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.width,e.height,e.widthSegments,e.heightSegments)}}class fd extends mt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],f=new F,u=new F,h=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const S=[],M=p/i;let _=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const R=A/t;f.x=-e*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+R*r)*Math.sin(o+M*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(R+_,1-M),S.push(c++)}d.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const M=d[p][S+1],_=d[p][S],A=d[p+1][S],R=d[p+1][S+1];(p!==0||o>0)&&h.push(M,_,R),(p!==i-1||l<Math.PI)&&h.push(_,A,R)}this.setIndex(h),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wx extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new F,r=new F;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const f=l[c],u=f.start,h=f.count;for(let m=u,v=u+h;m<v;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),S=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,S),yf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),yf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ct(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function yf(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class Xx extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qx extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class lm extends Qp{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yx extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Kx extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class $x{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Mu extends tm{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Ef=new Dt;class Zx{constructor(e,t,i=0,s=1/0){this.ray=new od(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ad,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ef),this}intersectObject(e,t=!0,i=[]){return Su(e,this,i,t),i.sort(Tf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Su(e[s],this,i,t);return i.sort(Tf),i}}function Tf(n,e){return n.distance-e.distance}function Su(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Su(r[o],e,t,!0)}}const bf=new F,da=new F,Ys=new F,Ks=new F,oc=new F,jx=new F,Jx=new F;class Qx{constructor(e=new F,t=new F){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){bf.subVectors(e,this.start),da.subVectors(this.end,this.start);const i=da.dot(da);let r=da.dot(bf)/i;return t&&(r=Je(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=jx,i=Jx){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,d=e.end;Ys.subVectors(c,a),Ks.subVectors(d,l),oc.subVectors(a,l);const f=Ys.dot(Ys),u=Ks.dot(Ks),h=Ks.dot(oc);if(f<=s&&u<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=s)r=0,o=h/u,o=Je(o,0,1);else{const m=Ys.dot(oc);if(u<=s)o=0,r=Je(-m/f,0,1);else{const v=Ys.dot(Ks),g=f*u-v*v;g!==0?r=Je((v*h-m*u)/g,0,1):r=0,o=(v*r+h)/u,o<0?(o=0,r=Je(-m/f,0,1)):o>1&&(o=1,r=Je((v-m)/f,0,1))}}return t.copy(a).add(Ys.multiplyScalar(r)),i.copy(l).add(Ks.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class ev extends rm{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ze(i),s=new Ze(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,h=0,m=-a;u<=t;u++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);const v=u===r?i:s;v.toArray(c,h),h+=3,v.toArray(c,h),h+=3,v.toArray(c,h),h+=3,v.toArray(c,h),h+=3}const d=new mt;d.setAttribute("position",new ct(l,3)),d.setAttribute("color",new ct(c,3));const f=new cd({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Af(n,e,t,i){const s=tv(i);switch(t){case Gp:return n*e;case Wp:return n*e/s.components*s.byteLength;case td:return n*e/s.components*s.byteLength;case Xp:return n*e*2/s.components*s.byteLength;case nd:return n*e*2/s.components*s.byteLength;case Vp:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case id:return n*e*4/s.components*s.byteLength;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:case Kc:return Math.max(n,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(n,8)*Math.max(e,8)/2;case $c:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fu:case hu:case pu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mu:case gu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xu:case vu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tv(n){switch(n){case Qn:case Fp:return{byteLength:1,components:1};case Mo:case Hp:case bi:return{byteLength:2,components:1};case Qu:case ed:return{byteLength:2,components:4};case Ts:case Ju:case Ei:return{byteLength:4,components:1};case Op:case Bp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ju}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ju);function cm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nv(n){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const d=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,d);else{f.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<f.length;h++){const m=f[u],v=f[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let h=0,m=f.length;h<m;h++){const v=f[h];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sv=`#ifdef USE_ALPHAHASH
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
#endif`,rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cv=`#ifdef USE_AOMAP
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
#endif`,uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dv=`#ifdef USE_BATCHING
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
#endif`,fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gv=`#ifdef USE_IRIDESCENCE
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
#endif`,xv=`#ifdef USE_BUMPMAP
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
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,Rv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cv=`vec3 transformedNormal = objectNormal;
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
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",zv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wv=`#ifdef USE_GRADIENTMAP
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
}`,Xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kv=`uniform bool receiveShadow;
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
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`struct PhysicalMaterial {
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I_=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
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
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iM=`uniform sampler2D t2D;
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`#include <common>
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
}`,cM=`#if DEPTH_PACKING == 3200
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
}`,uM=`#define DISTANCE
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
}`,dM=`#define DISTANCE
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
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`uniform float scale;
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#include <common>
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
}`,xM=`uniform vec3 diffuse;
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
}`,vM=`#define LAMBERT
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
}`,_M=`#define LAMBERT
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
}`,MM=`#define MATCAP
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
}`,SM=`#define MATCAP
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
}`,yM=`#define NORMAL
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
}`,EM=`#define NORMAL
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
}`,TM=`#define PHONG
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
}`,bM=`#define PHONG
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
}`,AM=`#define STANDARD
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
}`,RM=`#define STANDARD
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
}`,CM=`#define TOON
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
}`,wM=`#define TOON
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
}`,PM=`uniform float size;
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
}`,LM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,IM=`uniform vec3 color;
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
}`,zM=`uniform float rotation;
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
}`,kM=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:iv,alphahash_pars_fragment:sv,alphamap_fragment:rv,alphamap_pars_fragment:ov,alphatest_fragment:av,alphatest_pars_fragment:lv,aomap_fragment:cv,aomap_pars_fragment:uv,batching_pars_vertex:dv,batching_vertex:fv,begin_vertex:hv,beginnormal_vertex:pv,bsdfs:mv,iridescence_fragment:gv,bumpmap_pars_fragment:xv,clipping_planes_fragment:vv,clipping_planes_pars_fragment:_v,clipping_planes_pars_vertex:Mv,clipping_planes_vertex:Sv,color_fragment:yv,color_pars_fragment:Ev,color_pars_vertex:Tv,color_vertex:bv,common:Av,cube_uv_reflection_fragment:Rv,defaultnormal_vertex:Cv,displacementmap_pars_vertex:wv,displacementmap_vertex:Pv,emissivemap_fragment:Lv,emissivemap_pars_fragment:Dv,colorspace_fragment:Iv,colorspace_pars_fragment:zv,envmap_fragment:kv,envmap_common_pars_fragment:Uv,envmap_pars_fragment:Nv,envmap_pars_vertex:Fv,envmap_physical_pars_fragment:$v,envmap_vertex:Hv,fog_vertex:Ov,fog_pars_vertex:Bv,fog_fragment:Gv,fog_pars_fragment:Vv,gradientmap_pars_fragment:Wv,lightmap_pars_fragment:Xv,lights_lambert_fragment:qv,lights_lambert_pars_fragment:Yv,lights_pars_begin:Kv,lights_toon_fragment:Zv,lights_toon_pars_fragment:jv,lights_phong_fragment:Jv,lights_phong_pars_fragment:Qv,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:u_,map_particle_fragment:d_,map_particle_pars_fragment:f_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:x_,morphtarget_pars_vertex:v_,morphtarget_vertex:__,normal_fragment_begin:M_,normal_fragment_maps:S_,normal_pars_fragment:y_,normal_pars_vertex:E_,normal_vertex:T_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:w_,opaque_fragment:P_,packing:L_,premultiplied_alpha_fragment:D_,project_vertex:I_,dithering_fragment:z_,dithering_pars_fragment:k_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:H_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:G_,skinning_pars_vertex:V_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:K_,tonemapping_pars_fragment:$_,transmission_fragment:Z_,transmission_pars_fragment:j_,uv_pars_fragment:J_,uv_pars_vertex:Q_,uv_vertex:eM,worldpos_vertex:tM,background_vert:nM,background_frag:iM,backgroundCube_vert:sM,backgroundCube_frag:rM,cube_vert:oM,cube_frag:aM,depth_vert:lM,depth_frag:cM,distanceRGBA_vert:uM,distanceRGBA_frag:dM,equirect_vert:fM,equirect_frag:hM,linedashed_vert:pM,linedashed_frag:mM,meshbasic_vert:gM,meshbasic_frag:xM,meshlambert_vert:vM,meshlambert_frag:_M,meshmatcap_vert:MM,meshmatcap_frag:SM,meshnormal_vert:yM,meshnormal_frag:EM,meshphong_vert:TM,meshphong_frag:bM,meshphysical_vert:AM,meshphysical_frag:RM,meshtoon_vert:CM,meshtoon_frag:wM,points_vert:PM,points_frag:LM,shadow_vert:DM,shadow_frag:IM,sprite_vert:zM,sprite_frag:kM},ve={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},gn={basic:{uniforms:on([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:on([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ze(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:on([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:on([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:on([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:on([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:on([ve.points,ve.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:on([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:on([ve.common,ve.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:on([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:on([ve.sprite,ve.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:on([ve.common,ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:on([ve.lights,ve.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};gn.physical={uniforms:on([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const fa={r:0,b:0,g:0},ns=new ei,UM=new Dt;function NM(n,e,t,i,s,r,o){const a=new Ze(0);let l=r===!0?0:1,c,d,f=null,u=0,h=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1;const A=m(M);A===null?p(a,l):A&&A.isColor&&(p(A,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,_){const A=m(_);A&&(A.isCubeTexture||A.mapping===El)?(d===void 0&&(d=new Nt(new zo(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:br(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ns.copy(_.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(UM.makeRotationFromEuler(ns)),d.material.toneMapped=ht.getTransfer(A.colorSpace)!==Mt,(f!==A||u!==A.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,f=A,u=A.version,h=n.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Nt(new ko(2,2),new un({name:"BackgroundMaterial",uniforms:br(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ht.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||u!==A.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=A,u=A.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(fa,Jp(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,_,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:g,dispose:S}}function FM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(E,z,O,Y,K){let ee=!1;const $=f(Y,O,z);r!==$&&(r=$,c(r.object)),ee=h(E,Y,O,K),ee&&m(E,Y,O,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,_(E,z,O,Y),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function d(E){return n.deleteVertexArray(E)}function f(E,z,O){const Y=O.wireframe===!0;let K=i[E.id];K===void 0&&(K={},i[E.id]=K);let ee=K[z.id];ee===void 0&&(ee={},K[z.id]=ee);let $=ee[Y];return $===void 0&&($=u(l()),ee[Y]=$),$}function u(E){const z=[],O=[],Y=[];for(let K=0;K<t;K++)z[K]=0,O[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:Y,object:E,attributes:{},index:null}}function h(E,z,O,Y){const K=r.attributes,ee=z.attributes;let $=0;const U=O.getAttributes();for(const P in U)if(U[P].location>=0){const X=K[P];let re=ee[P];if(re===void 0&&(P==="instanceMatrix"&&E.instanceMatrix&&(re=E.instanceMatrix),P==="instanceColor"&&E.instanceColor&&(re=E.instanceColor)),X===void 0||X.attribute!==re||re&&X.data!==re.data)return!0;$++}return r.attributesNum!==$||r.index!==Y}function m(E,z,O,Y){const K={},ee=z.attributes;let $=0;const U=O.getAttributes();for(const P in U)if(U[P].location>=0){let X=ee[P];X===void 0&&(P==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),P==="instanceColor"&&E.instanceColor&&(X=E.instanceColor));const re={};re.attribute=X,X&&X.data&&(re.data=X.data),K[P]=re,$++}r.attributes=K,r.attributesNum=$,r.index=Y}function v(){const E=r.newAttributes;for(let z=0,O=E.length;z<O;z++)E[z]=0}function g(E){p(E,0)}function p(E,z){const O=r.newAttributes,Y=r.enabledAttributes,K=r.attributeDivisors;O[E]=1,Y[E]===0&&(n.enableVertexAttribArray(E),Y[E]=1),K[E]!==z&&(n.vertexAttribDivisor(E,z),K[E]=z)}function S(){const E=r.newAttributes,z=r.enabledAttributes;for(let O=0,Y=z.length;O<Y;O++)z[O]!==E[O]&&(n.disableVertexAttribArray(O),z[O]=0)}function M(E,z,O,Y,K,ee,$){$===!0?n.vertexAttribIPointer(E,z,O,K,ee):n.vertexAttribPointer(E,z,O,Y,K,ee)}function _(E,z,O,Y){v();const K=Y.attributes,ee=O.getAttributes(),$=z.defaultAttributeValues;for(const U in ee){const P=ee[U];if(P.location>=0){let B=K[U];if(B===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(B=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(B=E.instanceColor)),B!==void 0){const X=B.normalized,re=B.itemSize,me=e.get(B);if(me===void 0)continue;const we=me.buffer,Xe=me.type,Fe=me.bytesPerElement,J=Xe===n.INT||Xe===n.UNSIGNED_INT||B.gpuType===Ju;if(B.isInterleavedBufferAttribute){const te=B.data,_e=te.stride,Le=B.offset;if(te.isInstancedInterleavedBuffer){for(let be=0;be<P.locationSize;be++)p(P.location+be,te.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let be=0;be<P.locationSize;be++)g(P.location+be);n.bindBuffer(n.ARRAY_BUFFER,we);for(let be=0;be<P.locationSize;be++)M(P.location+be,re/P.locationSize,Xe,X,_e*Fe,(Le+re/P.locationSize*be)*Fe,J)}else{if(B.isInstancedBufferAttribute){for(let te=0;te<P.locationSize;te++)p(P.location+te,B.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let te=0;te<P.locationSize;te++)g(P.location+te);n.bindBuffer(n.ARRAY_BUFFER,we);for(let te=0;te<P.locationSize;te++)M(P.location+te,re/P.locationSize,Xe,X,re*Fe,re/P.locationSize*te*Fe,J)}}else if($!==void 0){const X=$[U];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(P.location,X);break;case 3:n.vertexAttrib3fv(P.location,X);break;case 4:n.vertexAttrib4fv(P.location,X);break;default:n.vertexAttrib1fv(P.location,X)}}}}S()}function A(){I();for(const E in i){const z=i[E];for(const O in z){const Y=z[O];for(const K in Y)d(Y[K].object),delete Y[K];delete z[O]}delete i[E]}}function R(E){if(i[E.id]===void 0)return;const z=i[E.id];for(const O in z){const Y=z[O];for(const K in Y)d(Y[K].object),delete Y[K];delete z[O]}delete i[E.id]}function L(E){for(const z in i){const O=i[z];if(O[E.id]===void 0)continue;const Y=O[E.id];for(const K in Y)d(Y[K].object),delete Y[K];delete O[E.id]}}function I(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function HM(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,f){f!==0&&(n.drawArraysInstanced(i,c,d,f),t.update(d,i,f))}function a(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let h=0;for(let m=0;m<f;m++)h+=d[m];t.update(h,i,1)}function l(c,d,f,u){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)o(c[m],d[m],u[m]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=d[v]*u[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function OM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==$n&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const I=L===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Qn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ei&&!I)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function BM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Hi,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||i!==0||s;return s=u,i=f.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,h){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?d(null):c();else{const S=r?0:i,M=S*4;let _=p.clippingState||null;l.value=_,_=d(m,u,M,h);for(let A=0;A!==M;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,h,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=h+v*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=h;M!==v;++M,_+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function GM(n){let e=new WeakMap;function t(o,a){return a===Bc?o.mapping=yr:a===Gc&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Bc||a===Gc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kx(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const nr=4,Rf=[.125,.215,.35,.446,.526,.582],as=20,ac=new lm,Cf=new Ze;let lc=null,cc=0,uc=0,dc=!1;const rs=(1+Math.sqrt(5))/2,$s=1/rs,wf=[new F(-rs,$s,0),new F(rs,$s,0),new F(-$s,0,rs),new F($s,0,rs),new F(0,rs,-$s),new F(0,rs,$s),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],VM=new F;class Pf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=VM}=r;lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lc,cc,uc),this._renderer.xr.enabled=dc,e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:bi,format:$n,colorSpace:Tr,depthBuffer:!1},s=Lf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=WM(r)),this._blurMaterial=XM(r,e,t)}return s}_compileMaterial(e){const t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,ac)}_sceneToCubeUV(e,t,i,s,r){const l=new Hn(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(Cf),f.toneMapping=Xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new Gn({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Nt(new zo,v);let p=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,p=!0):(v.color.copy(Cf),p=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));const A=this._cubeSize;ha(s,_*A,M>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===yr||e.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ha(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ac)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wf[(s-r-1)%wf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Nt(this._lodPlanes[s],c),u=c.uniforms,h=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*as-1),v=r/m,g=isFinite(r)?1+Math.floor(d*v):as;g>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);const p=[];let S=0;for(let L=0;L<as;++L){const I=L/v,T=Math.exp(-I*I/2);p.push(T),L===0?S+=T:L<g&&(S+=2*T)}for(let L=0;L<p.length;L++)p[L]=p[L]/S;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const _=this._sizeLods[s],A=3*_*(s>M-nr?s-M+nr:0),R=4*(this._cubeSize-_);ha(t,A,R,3*_,2*_),l.setRenderTarget(t),l.render(f,ac)}}function WM(n){const e=[],t=[],i=[];let s=n;const r=n-nr+1+Rf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-nr?l=Rf[o-n+nr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],h=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*h),M=new Float32Array(g*m*h),_=new Float32Array(p*m*h);for(let R=0;R<h;R++){const L=R%3*2/3-1,I=R>2?0:-1,T=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];S.set(T,v*m*R),M.set(u,g*m*R);const E=[R,R,R,R,R,R];_.set(E,p*m*R)}const A=new mt;A.setAttribute("position",new Ln(S,v)),A.setAttribute("uv",new Ln(M,g)),A.setAttribute("faceIndex",new Ln(_,p)),e.push(A),s>nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lf(n,e,t){const i=new Pn(n,e,t);return i.texture.mapping=El,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ha(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function XM(n,e,t){const i=new Float32Array(as),s=new F(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Df(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function If(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function qM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Bc||l===Gc,d=l===yr||l===Er;if(c||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Pf(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||d&&h&&s(h)?(t===null&&(t=new Pf(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function YM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&bo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function KM(n,e,t,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const h=r.get(u);h&&(e.remove(h),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const h in u)e.update(u[h],n.ARRAY_BUFFER)}function c(f){const u=[],h=f.index,m=f.attributes.position;let v=0;if(h!==null){const S=h.array;v=h.version;for(let M=0,_=S.length;M<_;M+=3){const A=S[M+0],R=S[M+1],L=S[M+2];u.push(A,R,R,L,L,A)}}else if(m!==void 0){const S=m.array;v=m.version;for(let M=0,_=S.length/3-1;M<_;M+=3){const A=M+0,R=M+1,L=M+2;u.push(A,R,R,L,L,A)}}else return;const g=new(Yp(u)?jp:Zp)(u,1);g.version=v;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function d(f){const u=r.get(f);if(u){const h=f.index;h!==null&&u.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function $M(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*o),t.update(h,i,1)}function c(u,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,u*o,m),t.update(h,i,m))}function d(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,i,1)}function f(u,h,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,h[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,u,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=h[S]*v[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function ZM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jM(n,e,t){const i=new WeakMap,s=new Tt;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let T=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;h===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const R=new Float32Array(_*A*4*f),L=new Kp(R,_,A,f);L.type=Ei,L.needsUpdate=!0;const I=M*4;for(let E=0;E<f;E++){const z=g[E],O=p[E],Y=S[E],K=_*A*4*E;for(let ee=0;ee<z.count;ee++){const $=ee*I;h===!0&&(s.fromBufferAttribute(z,ee),R[K+$+0]=s.x,R[K+$+1]=s.y,R[K+$+2]=s.z,R[K+$+3]=0),m===!0&&(s.fromBufferAttribute(O,ee),R[K+$+4]=s.x,R[K+$+5]=s.y,R[K+$+6]=s.z,R[K+$+7]=0),v===!0&&(s.fromBufferAttribute(Y,ee),R[K+$+8]=s.x,R[K+$+9]=s.y,R[K+$+10]=s.z,R[K+$+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:L,size:new Ne(_,A)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const m=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function JM(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const um=new nn,zf=new om(1,1),dm=new Kp,fm=new _x,hm=new em,kf=[],Uf=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Hf=new Float32Array(4);function Ur(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function QM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function tS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function nS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function iS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Hf.set(i),n.uniformMatrix2fv(this.addr,!1,Hf),Xt(t,i)}}function sS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Ff.set(i),n.uniformMatrix3fv(this.addr,!1,Ff),Xt(t,i)}}function rS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),Xt(t,i)}}function oS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function lS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function cS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function uS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function fS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function hS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function pS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zf.compareFunction=qp,r=zf):r=um,t.setTexture2D(e||r,s)}function mS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fm,s)}function gS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hm,s)}function xS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dm,s)}function vS(n){switch(n){case 5126:return QM;case 35664:return eS;case 35665:return tS;case 35666:return nS;case 35674:return iS;case 35675:return sS;case 35676:return rS;case 5124:case 35670:return oS;case 35667:case 35671:return aS;case 35668:case 35672:return lS;case 35669:case 35673:return cS;case 5125:return uS;case 36294:return dS;case 36295:return fS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return xS}}function _S(n,e){n.uniform1fv(this.addr,e)}function MS(n,e){const t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function SS(n,e){const t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function yS(n,e){const t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function ES(n,e){const t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function TS(n,e){const t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bS(n,e){const t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function AS(n,e){n.uniform1iv(this.addr,e)}function RS(n,e){n.uniform2iv(this.addr,e)}function CS(n,e){n.uniform3iv(this.addr,e)}function wS(n,e){n.uniform4iv(this.addr,e)}function PS(n,e){n.uniform1uiv(this.addr,e)}function LS(n,e){n.uniform2uiv(this.addr,e)}function DS(n,e){n.uniform3uiv(this.addr,e)}function IS(n,e){n.uniform4uiv(this.addr,e)}function zS(n,e,t){const i=this.cache,s=e.length,r=Tl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||um,r[o])}function kS(n,e,t){const i=this.cache,s=e.length,r=Tl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function US(n,e,t){const i=this.cache,s=e.length,r=Tl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hm,r[o])}function NS(n,e,t){const i=this.cache,s=e.length,r=Tl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dm,r[o])}function FS(n){switch(n){case 5126:return _S;case 35664:return MS;case 35665:return SS;case 35666:return yS;case 35674:return ES;case 35675:return TS;case 35676:return bS;case 5124:case 35670:return AS;case 35667:case 35671:return RS;case 35668:case 35672:return CS;case 35669:case 35673:return wS;case 5125:return PS;case 36294:return LS;case 36295:return DS;case 36296:return IS;case 35678:case 36198:case 36298:case 36306:case 35682:return zS;case 35679:case 36299:case 36307:return kS;case 35680:case 36300:case 36308:case 36293:return US;case 36289:case 36303:case 36311:case 36292:return NS}}class HS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vS(t.type)}}class OS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FS(t.type)}}class BS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const fc=/(\w+)(\])?(\[|\.)?/g;function Of(n,e){n.seq.push(e),n.map[e.id]=e}function GS(n,e,t){const i=n.name,s=i.length;for(fc.lastIndex=0;;){const r=fc.exec(i),o=fc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Of(t,c===void 0?new HS(a,n,e):new OS(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new BS(a),Of(t,f)),t=f}}}class Ba{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);GS(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Bf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const VS=37297;let WS=0;function XS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Gf=new nt;function qS(n){ht._getMatrix(Gf,ht.workingColorSpace,n);const e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case nl:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+XS(n.getShaderSource(e),a)}else return r}function YS(n,e){const t=qS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function KS(n,e){let t;switch(e){case Pg:t="Linear";break;case Lg:t="Reinhard";break;case Dg:t="Cineon";break;case Ig:t="ACESFilmic";break;case kg:t="AgX";break;case Ug:t="Neutral";break;case zg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new F;function $S(){ht.getLuminanceCoefficients(pa);const n=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function jS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function JS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function so(n){return n!==""}function Wf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(QS,ty)}const ey=new Map;function ty(n,e){let t=it[e];if(t===void 0){const i=ey.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}const ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(n){return n.replace(ny,iy)}function iy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function sy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===cg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function ry(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case Er:e="ENVMAP_TYPE_CUBE";break;case El:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function ay(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Up:e="ENVMAP_BLENDING_MULTIPLY";break;case Cg:e="ENVMAP_BLENDING_MIX";break;case wg:e="ENVMAP_BLENDING_ADD";break}return e}function ly(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cy(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=sy(t),c=ry(t),d=oy(t),f=ay(t),u=ly(t),h=ZS(t),m=jS(r),v=s.createProgram();let g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(so).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(so).join(`
`),p.length>0&&(p+=`
`)):(g=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?it.tonemapping_pars_fragment:"",t.toneMapping!==Xi?KS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,YS("linearToOutputTexel",t.outputColorSpace),$S(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=yu(o),o=Wf(o,t),o=Xf(o,t),a=yu(a),a=Wf(a,t),a=Xf(a,t),o=qf(o),a=qf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===$d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+g+o,_=S+p+a,A=Bf(s,s.VERTEX_SHADER,M),R=Bf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(z){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(v)||"",Y=s.getShaderInfoLog(A)||"",K=s.getShaderInfoLog(R)||"",ee=O.trim(),$=Y.trim(),U=K.trim();let P=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,R);else{const X=Vf(s,A,"vertex"),re=Vf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ee+`
`+X+`
`+re)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):($===""||U==="")&&(B=!1);B&&(z.diagnostics={runnable:P,programLog:ee,vertexShader:{log:$,prefix:g},fragmentShader:{log:U,prefix:p}})}s.deleteShader(A),s.deleteShader(R),I=new Ba(s,v),T=JS(s,v)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,VS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}let uy=0;class dy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fy(e),t.set(e,i)),i}}class fy{constructor(e){this.id=uy++,this.code=e,this.usedTimes=0}}function hy(n,e,t,i,s,r,o){const a=new ad,l=new dy,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let h=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,E,z,O,Y){const K=O.fog,ee=Y.geometry,$=T.isMeshStandardMaterial?O.environment:null,U=(T.isMeshStandardMaterial?t:e).get(T.envMap||$),P=U&&U.mapping===El?U.image.height:null,B=m[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));const X=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,re=X!==void 0?X.length:0;let me=0;ee.morphAttributes.position!==void 0&&(me=1),ee.morphAttributes.normal!==void 0&&(me=2),ee.morphAttributes.color!==void 0&&(me=3);let we,Xe,Fe,J;if(B){const gt=gn[B];we=gt.vertexShader,Xe=gt.fragmentShader}else we=T.vertexShader,Xe=T.fragmentShader,l.update(T),Fe=l.getVertexShaderID(T),J=l.getFragmentShaderID(T);const te=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Le=Y.isInstancedMesh===!0,be=Y.isBatchedMesh===!0,Qe=!!T.map,It=!!T.matcap,k=!!U,x=!!T.aoMap,C=!!T.lightMap,D=!!T.bumpMap,W=!!T.normalMap,ne=!!T.displacementMap,Q=!!T.emissiveMap,le=!!T.metalnessMap,ke=!!T.roughnessMap,qe=T.anisotropy>0,w=T.clearcoat>0,y=T.dispersion>0,q=T.iridescence>0,se=T.sheen>0,ae=T.transmission>0,ie=qe&&!!T.anisotropyMap,Ue=w&&!!T.clearcoatMap,ge=w&&!!T.clearcoatNormalMap,De=w&&!!T.clearcoatRoughnessMap,Ie=q&&!!T.iridescenceMap,de=q&&!!T.iridescenceThicknessMap,ye=se&&!!T.sheenColorMap,Ve=se&&!!T.sheenRoughnessMap,ze=!!T.specularMap,Me=!!T.specularColorMap,et=!!T.specularIntensityMap,H=ae&&!!T.transmissionMap,fe=ae&&!!T.thicknessMap,xe=!!T.gradientMap,Ae=!!T.alphaMap,ce=T.alphaTest>0,oe=!!T.alphaHash,Pe=!!T.extensions;let Ke=Xi;T.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ke=n.toneMapping);const yt={shaderID:B,shaderType:T.type,shaderName:T.name,vertexShader:we,fragmentShader:Xe,defines:T.defines,customVertexShaderID:Fe,customFragmentShaderID:J,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:be,batchingColor:be&&Y._colorsTexture!==null,instancing:Le,instancingColor:Le&&Y.instanceColor!==null,instancingMorph:Le&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Tr,alphaToCoverage:!!T.alphaToCoverage,map:Qe,matcap:It,envMap:k,envMapMode:k&&U.mapping,envMapCubeUVHeight:P,aoMap:x,lightMap:C,bumpMap:D,normalMap:W,displacementMap:u&&ne,emissiveMap:Q,normalMapObjectSpace:W&&T.normalMapType===Bg,normalMapTangentSpace:W&&T.normalMapType===Og,metalnessMap:le,roughnessMap:ke,anisotropy:qe,anisotropyMap:ie,clearcoat:w,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:De,dispersion:y,iridescence:q,iridescenceMap:Ie,iridescenceThicknessMap:de,sheen:se,sheenColorMap:ye,sheenRoughnessMap:Ve,specularMap:ze,specularColorMap:Me,specularIntensityMap:et,transmission:ae,transmissionMap:H,thicknessMap:fe,gradientMap:xe,opaque:T.transparent===!1&&T.blending===fr&&T.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:oe,combine:T.combine,mapUv:Qe&&v(T.map.channel),aoMapUv:x&&v(T.aoMap.channel),lightMapUv:C&&v(T.lightMap.channel),bumpMapUv:D&&v(T.bumpMap.channel),normalMapUv:W&&v(T.normalMap.channel),displacementMapUv:ne&&v(T.displacementMap.channel),emissiveMapUv:Q&&v(T.emissiveMap.channel),metalnessMapUv:le&&v(T.metalnessMap.channel),roughnessMapUv:ke&&v(T.roughnessMap.channel),anisotropyMapUv:ie&&v(T.anisotropyMap.channel),clearcoatMapUv:Ue&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&v(T.sheenRoughnessMap.channel),specularMapUv:ze&&v(T.specularMap.channel),specularColorMapUv:Me&&v(T.specularColorMap.channel),specularIntensityMapUv:et&&v(T.specularIntensityMap.channel),transmissionMapUv:H&&v(T.transmissionMap.channel),thicknessMapUv:fe&&v(T.thicknessMap.channel),alphaMapUv:Ae&&v(T.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(W||qe),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ee.attributes.uv&&(Qe||Ae),fog:!!K,useFog:T.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:Y.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Qe&&T.map.isVideoTexture===!0&&ht.getTransfer(T.map.colorSpace)===Mt,decodeVideoTextureEmissive:Q&&T.emissiveMap.isVideoTexture===!0&&ht.getTransfer(T.emissiveMap.colorSpace)===Mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===cn,flipSided:T.side===dn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function p(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const z in T.defines)E.push(z),E.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(S(E,T),M(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function S(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function M(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){const E=m[T.type];let z;if(E){const O=gn[E];z=Ar.clone(O.uniforms)}else z=T.uniforms;return z}function A(T,E){let z;for(let O=0,Y=d.length;O<Y;O++){const K=d[O];if(K.cacheKey===E){z=K,++z.usedTimes;break}}return z===void 0&&(z=new cy(n,E,T,r),d.push(z)),z}function R(T){if(--T.usedTimes===0){const E=d.indexOf(T);d[E]=d[d.length-1],d.pop(),T.destroy()}}function L(T){l.remove(T)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:L,programs:d,dispose:I}}function py(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function my(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $f(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,h,m,v,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:h,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=h,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,u,h,m,v,g){const p=o(f,u,h,m,v,g);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function l(f,u,h,m,v,g){const p=o(f,u,h,m,v,g);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||my),i.length>1&&i.sort(u||Kf),s.length>1&&s.sort(u||Kf)}function d(){for(let f=e,u=n.length;f<u;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function gy(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new $f,n.set(i,[o])):s>=r.length?(o=new $f,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ze};break;case"SpotLight":t={position:new F,direction:new F,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function vy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let _y=0;function My(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Sy(n){const e=new xy,t=vy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new Dt,o=new Dt;function a(c){let d=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,m=0,v=0,g=0,p=0,S=0,M=0,_=0,A=0,R=0,L=0;c.sort(My);for(let T=0,E=c.length;T<E;T++){const z=c[T],O=z.color,Y=z.intensity,K=z.distance,ee=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=O.r*Y,f+=O.g*Y,u+=O.b*Y;else if(z.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(z.sh.coefficients[$],Y);L++}else if(z.isDirectionalLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const U=z.shadow,P=t.get(z);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,i.directionalShadow[h]=P,i.directionalShadowMap[h]=ee,i.directionalShadowMatrix[h]=z.shadow.matrix,S++}i.directional[h]=$,h++}else if(z.isSpotLight){const $=e.get(z);$.position.setFromMatrixPosition(z.matrixWorld),$.color.copy(O).multiplyScalar(Y),$.distance=K,$.coneCos=Math.cos(z.angle),$.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),$.decay=z.decay,i.spot[v]=$;const U=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,U.updateMatrices(z),z.castShadow&&R++),i.spotLightMatrix[v]=U.matrix,z.castShadow){const P=t.get(z);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,i.spotShadow[v]=P,i.spotShadowMap[v]=ee,_++}v++}else if(z.isRectAreaLight){const $=e.get(z);$.color.copy(O).multiplyScalar(Y),$.halfWidth.set(z.width*.5,0,0),$.halfHeight.set(0,z.height*.5,0),i.rectArea[g]=$,g++}else if(z.isPointLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),$.distance=z.distance,$.decay=z.decay,z.castShadow){const U=z.shadow,P=t.get(z);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,P.shadowCameraNear=U.camera.near,P.shadowCameraFar=U.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=ee,i.pointShadowMatrix[m]=z.shadow.matrix,M++}i.point[m]=$,m++}else if(z.isHemisphereLight){const $=e.get(z);$.skyColor.copy(z.color).multiplyScalar(Y),$.groundColor.copy(z.groundColor).multiplyScalar(Y),i.hemi[p]=$,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==h||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==_||I.numSpotMaps!==A||I.numLightProbes!==L)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,I.directionalLength=h,I.pointLength=m,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=_,I.numSpotMaps=A,I.numLightProbes=L,i.version=_y++)}function l(c,d){let f=0,u=0,h=0,m=0,v=0;const g=d.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const M=c[p];if(M.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(M.isSpotLight){const _=i.spot[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(M.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function Zf(n){const e=new Sy(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yy(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Zf(n),e.set(s,[a])):r>=o.length?(a=new Zf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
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
}`;function by(n,e,t){let i=new sm;const s=new Ne,r=new Ne,o=new Tt,a=new Xx({depthPacking:Hg}),l=new qx,c={},d=t.maxTextureSize,f={[qi]:dn,[dn]:qi,[cn]:cn},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Ey,fragmentShader:Ty}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const m=new mt;m.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kp;let p=this.type;this.render=function(R,L,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const T=n.getRenderTarget(),E=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ti),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const Y=p!==Mi&&this.type===Mi,K=p===Mi&&this.type!==Mi;for(let ee=0,$=R.length;ee<$;ee++){const U=R[ee],P=U.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const B=P.getFrameExtents();if(s.multiply(B),r.copy(P.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/B.x),s.x=r.x*B.x,P.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/B.y),s.y=r.y*B.y,P.mapSize.y=r.y)),P.map===null||Y===!0||K===!0){const re=this.type!==Mi?{minFilter:wn,magFilter:wn}:{};P.map!==null&&P.map.dispose(),P.map=new Pn(s.x,s.y,re),P.map.texture.name=U.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();const X=P.getViewportCount();for(let re=0;re<X;re++){const me=P.getViewport(re);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),O.viewport(o),P.updateMatrices(U,re),i=P.getFrustum(),_(L,I,P.camera,U,this.type)}P.isPointLightShadow!==!0&&this.type===Mi&&S(P,I),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,E,z)};function S(R,L){const I=e.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Pn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,I,u,v,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,I,h,v,null)}function M(R,L,I,T){let E=null;const z=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)E=z;else if(E=I.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const O=E.uuid,Y=L.uuid;let K=c[O];K===void 0&&(K={},c[O]=K);let ee=K[Y];ee===void 0&&(ee=E.clone(),K[Y]=ee,L.addEventListener("dispose",A)),E=ee}if(E.visible=L.visible,E.wireframe=L.wireframe,T===Mi?E.side=L.shadowSide!==null?L.shadowSide:L.side:E.side=L.shadowSide!==null?L.shadowSide:f[L.side],E.alphaMap=L.alphaMap,E.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,E.map=L.map,E.clipShadows=L.clipShadows,E.clippingPlanes=L.clippingPlanes,E.clipIntersection=L.clipIntersection,E.displacementMap=L.displacementMap,E.displacementScale=L.displacementScale,E.displacementBias=L.displacementBias,E.wireframeLinewidth=L.wireframeLinewidth,E.linewidth=L.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const O=n.properties.get(E);O.light=I}return E}function _(R,L,I,T,E){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===Mi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const Y=e.update(R),K=R.material;if(Array.isArray(K)){const ee=Y.groups;for(let $=0,U=ee.length;$<U;$++){const P=ee[$],B=K[P.materialIndex];if(B&&B.visible){const X=M(R,B,T,E);R.onBeforeShadow(n,R,L,I,Y,X,P),n.renderBufferDirect(I,null,Y,X,R,P),R.onAfterShadow(n,R,L,I,Y,X,P)}}}else if(K.visible){const ee=M(R,K,T,E);R.onBeforeShadow(n,R,L,I,Y,ee,null),n.renderBufferDirect(I,null,Y,ee,R,null),R.onAfterShadow(n,R,L,I,Y,ee,null)}}const O=R.children;for(let Y=0,K=O.length;Y<K;Y++)_(O[Y],L,I,T,E)}function A(R){R.target.removeEventListener("dispose",A);for(const I in c){const T=c[I],E=R.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const Ay={[zc]:kc,[Uc]:Hc,[Nc]:Oc,[Sr]:Fc,[kc]:zc,[Hc]:Uc,[Oc]:Nc,[Fc]:Sr};function Ry(n,e){function t(){let H=!1;const fe=new Tt;let xe=null;const Ae=new Tt(0,0,0,0);return{setMask:function(ce){xe!==ce&&!H&&(n.colorMask(ce,ce,ce,ce),xe=ce)},setLocked:function(ce){H=ce},setClear:function(ce,oe,Pe,Ke,yt){yt===!0&&(ce*=Ke,oe*=Ke,Pe*=Ke),fe.set(ce,oe,Pe,Ke),Ae.equals(fe)===!1&&(n.clearColor(ce,oe,Pe,Ke),Ae.copy(fe))},reset:function(){H=!1,xe=null,Ae.set(-1,0,0,0)}}}function i(){let H=!1,fe=!1,xe=null,Ae=null,ce=null;return{setReversed:function(oe){if(fe!==oe){const Pe=e.get("EXT_clip_control");oe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),fe=oe;const Ke=ce;ce=null,this.setClear(Ke)}},getReversed:function(){return fe},setTest:function(oe){oe?te(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(oe){xe!==oe&&!H&&(n.depthMask(oe),xe=oe)},setFunc:function(oe){if(fe&&(oe=Ay[oe]),Ae!==oe){switch(oe){case zc:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case Uc:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Fc:n.depthFunc(n.GEQUAL);break;case Hc:n.depthFunc(n.GREATER);break;case Oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=oe}},setLocked:function(oe){H=oe},setClear:function(oe){ce!==oe&&(fe&&(oe=1-oe),n.clearDepth(oe),ce=oe)},reset:function(){H=!1,xe=null,Ae=null,ce=null,fe=!1}}}function s(){let H=!1,fe=null,xe=null,Ae=null,ce=null,oe=null,Pe=null,Ke=null,yt=null;return{setTest:function(gt){H||(gt?te(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(gt){fe!==gt&&!H&&(n.stencilMask(gt),fe=gt)},setFunc:function(gt,hi,ti){(xe!==gt||Ae!==hi||ce!==ti)&&(n.stencilFunc(gt,hi,ti),xe=gt,Ae=hi,ce=ti)},setOp:function(gt,hi,ti){(oe!==gt||Pe!==hi||Ke!==ti)&&(n.stencilOp(gt,hi,ti),oe=gt,Pe=hi,Ke=ti)},setLocked:function(gt){H=gt},setClear:function(gt){yt!==gt&&(n.clearStencil(gt),yt=gt)},reset:function(){H=!1,fe=null,xe=null,Ae=null,ce=null,oe=null,Pe=null,Ke=null,yt=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,h=[],m=null,v=!1,g=null,p=null,S=null,M=null,_=null,A=null,R=null,L=new Ze(0,0,0),I=0,T=!1,E=null,z=null,O=null,Y=null,K=null;const ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,U=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(P)[1]),$=U>=1):P.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),$=U>=2);let B=null,X={};const re=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),we=new Tt().fromArray(re),Xe=new Tt().fromArray(me);function Fe(H,fe,xe,Ae){const ce=new Uint8Array(4),oe=n.createTexture();n.bindTexture(H,oe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<xe;Pe++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(fe+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return oe}const J={};J[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Sr),D(!1),W(Wd),te(n.CULL_FACE),x(Ti);function te(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function _e(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function Le(H,fe){return f[H]!==fe?(n.bindFramebuffer(H,fe),f[H]=fe,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function be(H,fe){let xe=h,Ae=!1;if(H){xe=u.get(fe),xe===void 0&&(xe=[],u.set(fe,xe));const ce=H.textures;if(xe.length!==ce.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Pe=ce.length;oe<Pe;oe++)xe[oe]=n.COLOR_ATTACHMENT0+oe;xe.length=ce.length,Ae=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(xe)}function Qe(H){return m!==H?(n.useProgram(H),m=H,!0):!1}const It={[os]:n.FUNC_ADD,[dg]:n.FUNC_SUBTRACT,[fg]:n.FUNC_REVERSE_SUBTRACT};It[hg]=n.MIN,It[pg]=n.MAX;const k={[mg]:n.ZERO,[gg]:n.ONE,[xg]:n.SRC_COLOR,[Dc]:n.SRC_ALPHA,[Eg]:n.SRC_ALPHA_SATURATE,[Sg]:n.DST_COLOR,[_g]:n.DST_ALPHA,[vg]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[yg]:n.ONE_MINUS_DST_COLOR,[Mg]:n.ONE_MINUS_DST_ALPHA,[Tg]:n.CONSTANT_COLOR,[bg]:n.ONE_MINUS_CONSTANT_COLOR,[Ag]:n.CONSTANT_ALPHA,[Rg]:n.ONE_MINUS_CONSTANT_ALPHA};function x(H,fe,xe,Ae,ce,oe,Pe,Ke,yt,gt){if(H===Ti){v===!0&&(_e(n.BLEND),v=!1);return}if(v===!1&&(te(n.BLEND),v=!0),H!==ug){if(H!==g||gt!==T){if((p!==os||_!==os)&&(n.blendEquation(n.FUNC_ADD),p=os,_=os),gt)switch(H){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.ONE,n.ONE);break;case Xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}S=null,M=null,A=null,R=null,L.set(0,0,0),I=0,g=H,T=gt}return}ce=ce||fe,oe=oe||xe,Pe=Pe||Ae,(fe!==p||ce!==_)&&(n.blendEquationSeparate(It[fe],It[ce]),p=fe,_=ce),(xe!==S||Ae!==M||oe!==A||Pe!==R)&&(n.blendFuncSeparate(k[xe],k[Ae],k[oe],k[Pe]),S=xe,M=Ae,A=oe,R=Pe),(Ke.equals(L)===!1||yt!==I)&&(n.blendColor(Ke.r,Ke.g,Ke.b,yt),L.copy(Ke),I=yt),g=H,T=!1}function C(H,fe){H.side===cn?_e(n.CULL_FACE):te(n.CULL_FACE);let xe=H.side===dn;fe&&(xe=!xe),D(xe),H.blending===fr&&H.transparent===!1?x(Ti):x(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ae=H.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Q(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function D(H){E!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),E=H)}function W(H){H!==ag?(te(n.CULL_FACE),H!==z&&(H===Wd?n.cullFace(n.BACK):H===lg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),z=H}function ne(H){H!==O&&($&&n.lineWidth(H),O=H)}function Q(H,fe,xe){H?(te(n.POLYGON_OFFSET_FILL),(Y!==fe||K!==xe)&&(n.polygonOffset(fe,xe),Y=fe,K=xe)):_e(n.POLYGON_OFFSET_FILL)}function le(H){H?te(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function ke(H){H===void 0&&(H=n.TEXTURE0+ee-1),B!==H&&(n.activeTexture(H),B=H)}function qe(H,fe,xe){xe===void 0&&(B===null?xe=n.TEXTURE0+ee-1:xe=B);let Ae=X[xe];Ae===void 0&&(Ae={type:void 0,texture:void 0},X[xe]=Ae),(Ae.type!==H||Ae.texture!==fe)&&(B!==xe&&(n.activeTexture(xe),B=xe),n.bindTexture(H,fe||J[H]),Ae.type=H,Ae.texture=fe)}function w(){const H=X[B];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(H){we.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),we.copy(H))}function Ve(H){Xe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Xe.copy(H))}function ze(H,fe){let xe=c.get(fe);xe===void 0&&(xe=new WeakMap,c.set(fe,xe));let Ae=xe.get(H);Ae===void 0&&(Ae=n.getUniformBlockIndex(fe,H.name),xe.set(H,Ae))}function Me(H,fe){const Ae=c.get(fe).get(H);l.get(fe)!==Ae&&(n.uniformBlockBinding(fe,Ae,H.__bindingPointIndex),l.set(fe,Ae))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},B=null,X={},f={},u=new WeakMap,h=[],m=null,v=!1,g=null,p=null,S=null,M=null,_=null,A=null,R=null,L=new Ze(0,0,0),I=0,T=!1,E=null,z=null,O=null,Y=null,K=null,we.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:_e,bindFramebuffer:Le,drawBuffers:be,useProgram:Qe,setBlending:x,setMaterial:C,setFlipSided:D,setCullFace:W,setLineWidth:ne,setPolygonOffset:Q,setScissorTest:le,activeTexture:ke,bindTexture:qe,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:q,texImage2D:Ie,texImage3D:de,updateUBOMapping:ze,uniformBlockBinding:Me,texStorage2D:ge,texStorage3D:De,texSubImage2D:se,texSubImage3D:ae,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ue,scissor:ye,viewport:Ve,reset:et}}function Cy(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,d=new WeakMap;let f;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return h?new OffscreenCanvas(w,y):sl("canvas")}function v(w,y,q){let se=1;const ae=qe(w);if((ae.width>q||ae.height>q)&&(se=q/Math.max(ae.width,ae.height)),se<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ie=Math.floor(se*ae.width),Ue=Math.floor(se*ae.height);f===void 0&&(f=m(ie,Ue));const ge=y?m(ie,Ue):f;return ge.width=ie,ge.height=Ue,ge.getContext("2d").drawImage(w,0,0,ie,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ie+"x"+Ue+")."),ge}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,y,q,se,ae=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie=y;if(y===n.RED&&(q===n.FLOAT&&(ie=n.R32F),q===n.HALF_FLOAT&&(ie=n.R16F),q===n.UNSIGNED_BYTE&&(ie=n.R8)),y===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.R8UI),q===n.UNSIGNED_SHORT&&(ie=n.R16UI),q===n.UNSIGNED_INT&&(ie=n.R32UI),q===n.BYTE&&(ie=n.R8I),q===n.SHORT&&(ie=n.R16I),q===n.INT&&(ie=n.R32I)),y===n.RG&&(q===n.FLOAT&&(ie=n.RG32F),q===n.HALF_FLOAT&&(ie=n.RG16F),q===n.UNSIGNED_BYTE&&(ie=n.RG8)),y===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RG8UI),q===n.UNSIGNED_SHORT&&(ie=n.RG16UI),q===n.UNSIGNED_INT&&(ie=n.RG32UI),q===n.BYTE&&(ie=n.RG8I),q===n.SHORT&&(ie=n.RG16I),q===n.INT&&(ie=n.RG32I)),y===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),q===n.UNSIGNED_INT&&(ie=n.RGB32UI),q===n.BYTE&&(ie=n.RGB8I),q===n.SHORT&&(ie=n.RGB16I),q===n.INT&&(ie=n.RGB32I)),y===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),q===n.UNSIGNED_INT&&(ie=n.RGBA32UI),q===n.BYTE&&(ie=n.RGBA8I),q===n.SHORT&&(ie=n.RGBA16I),q===n.INT&&(ie=n.RGBA32I)),y===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),y===n.RGBA){const Ue=ae?nl:ht.getTransfer(se);q===n.FLOAT&&(ie=n.RGBA32F),q===n.HALF_FLOAT&&(ie=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ie=Ue===Mt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(w,y){let q;return w?y===null||y===Ts||y===So?q=n.DEPTH24_STENCIL8:y===Ei?q=n.DEPTH32F_STENCIL8:y===Mo&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ts||y===So?q=n.DEPTH_COMPONENT24:y===Ei?q=n.DEPTH_COMPONENT32F:y===Mo&&(q=n.DEPTH_COMPONENT16),q}function A(w,y){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==wn&&w.minFilter!==ci?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){const y=w.target;y.removeEventListener("dispose",R),I(y),y.isVideoTexture&&d.delete(y)}function L(w){const y=w.target;y.removeEventListener("dispose",L),E(y)}function I(w){const y=i.get(w);if(y.__webglInit===void 0)return;const q=w.source,se=u.get(q);if(se){const ae=se[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(w),Object.keys(se).length===0&&u.delete(q)}i.remove(w)}function T(w){const y=i.get(w);n.deleteTexture(y.__webglTexture);const q=w.source,se=u.get(q);delete se[y.__cacheKey],o.memory.textures--}function E(w){const y=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let ae=0;ae<y.__webglFramebuffer[se].length;ae++)n.deleteFramebuffer(y.__webglFramebuffer[se][ae]);else n.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)n.deleteFramebuffer(y.__webglFramebuffer[se]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const q=w.textures;for(let se=0,ae=q.length;se<ae;se++){const ie=i.get(q[se]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(q[se])}i.remove(w)}let z=0;function O(){z=0}function Y(){const w=z;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function K(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function ee(w,y){const q=i.get(w);if(w.isVideoTexture&&le(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&q.__version!==w.version){const se=w.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(q,w,y);return}}else w.isExternalTexture&&(q.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+y)}function $(w,y){const q=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&q.__version!==w.version){J(q,w,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+y)}function U(w,y){const q=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&q.__version!==w.version){J(q,w,y);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+y)}function P(w,y){const q=i.get(w);if(w.version>0&&q.__version!==w.version){te(q,w,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+y)}const B={[Vc]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[Wc]:n.MIRRORED_REPEAT},X={[wn]:n.NEAREST,[Ng]:n.NEAREST_MIPMAP_NEAREST,[Go]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},re={[Gg]:n.NEVER,[Kg]:n.ALWAYS,[Vg]:n.LESS,[qp]:n.LEQUAL,[Wg]:n.EQUAL,[Yg]:n.GEQUAL,[Xg]:n.GREATER,[qg]:n.NOTEQUAL};function me(w,y){if(y.type===Ei&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ci||y.magFilter===kl||y.magFilter===Go||y.magFilter===us||y.minFilter===ci||y.minFilter===kl||y.minFilter===Go||y.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,B[y.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,B[y.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,B[y.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,X[y.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,X[y.minFilter]),y.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===wn||y.minFilter!==Go&&y.minFilter!==us||y.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function we(w,y){let q=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",R));const se=y.source;let ae=u.get(se);ae===void 0&&(ae={},u.set(se,ae));const ie=K(y);if(ie!==w.__cacheKey){ae[ie]===void 0&&(ae[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ae[ie].usedTimes++;const Ue=ae[w.__cacheKey];Ue!==void 0&&(ae[w.__cacheKey].usedTimes--,Ue.usedTimes===0&&T(y)),w.__cacheKey=ie,w.__webglTexture=ae[ie].texture}return q}function Xe(w,y,q){return Math.floor(Math.floor(w/q)/y)}function Fe(w,y,q,se){const ie=w.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,q,se,y.data);else{ie.sort((de,ye)=>de.start-ye.start);let Ue=0;for(let de=1;de<ie.length;de++){const ye=ie[Ue],Ve=ie[de],ze=ye.start+ye.count,Me=Xe(Ve.start,y.width,4),et=Xe(ye.start,y.width,4);Ve.start<=ze+1&&Me===et&&Xe(Ve.start+Ve.count-1,y.width,4)===Me?ye.count=Math.max(ye.count,Ve.start+Ve.count-ye.start):(++Ue,ie[Ue]=Ve)}ie.length=Ue+1;const ge=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let de=0,ye=ie.length;de<ye;de++){const Ve=ie[de],ze=Math.floor(Ve.start/4),Me=Math.ceil(Ve.count/4),et=ze%y.width,H=Math.floor(ze/y.width),fe=Me,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,et,H,fe,xe,q,se,y.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function J(w,y,q){let se=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=n.TEXTURE_3D);const ae=we(w,y),ie=y.source;t.bindTexture(se,w.__webglTexture,n.TEXTURE0+q);const Ue=i.get(ie);if(ie.version!==Ue.__version||ae===!0){t.activeTexture(n.TEXTURE0+q);const ge=ht.getPrimaries(ht.workingColorSpace),De=y.colorSpace===Oi?null:ht.getPrimaries(y.colorSpace),Ie=y.colorSpace===Oi||ge===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let de=v(y.image,!1,s.maxTextureSize);de=ke(y,de);const ye=r.convert(y.format,y.colorSpace),Ve=r.convert(y.type);let ze=M(y.internalFormat,ye,Ve,y.colorSpace,y.isVideoTexture);me(se,y);let Me;const et=y.mipmaps,H=y.isVideoTexture!==!0,fe=Ue.__version===void 0||ae===!0,xe=ie.dataReady,Ae=A(y,de);if(y.isDepthTexture)ze=_(y.format===Eo,y.type),fe&&(H?t.texStorage2D(n.TEXTURE_2D,1,ze,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,ze,de.width,de.height,0,ye,Ve,null));else if(y.isDataTexture)if(et.length>0){H&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,ze,et[0].width,et[0].height);for(let ce=0,oe=et.length;ce<oe;ce++)Me=et[ce],H?xe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Me.width,Me.height,ye,Ve,Me.data):t.texImage2D(n.TEXTURE_2D,ce,ze,Me.width,Me.height,0,ye,Ve,Me.data);y.generateMipmaps=!1}else H?(fe&&t.texStorage2D(n.TEXTURE_2D,Ae,ze,de.width,de.height),xe&&Fe(y,de,ye,Ve)):t.texImage2D(n.TEXTURE_2D,0,ze,de.width,de.height,0,ye,Ve,de.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){H&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ze,et[0].width,et[0].height,de.depth);for(let ce=0,oe=et.length;ce<oe;ce++)if(Me=et[ce],y.format!==$n)if(ye!==null)if(H){if(xe)if(y.layerUpdates.size>0){const Pe=Af(Me.width,Me.height,y.format,y.type);for(const Ke of y.layerUpdates){const yt=Me.data.subarray(Ke*Pe/Me.data.BYTES_PER_ELEMENT,(Ke+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Ke,Me.width,Me.height,1,ye,yt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Me.width,Me.height,de.depth,ye,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ze,Me.width,Me.height,de.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Me.width,Me.height,de.depth,ye,Ve,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ze,Me.width,Me.height,de.depth,0,ye,Ve,Me.data)}else{H&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,ze,et[0].width,et[0].height);for(let ce=0,oe=et.length;ce<oe;ce++)Me=et[ce],y.format!==$n?ye!==null?H?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ze,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?xe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Me.width,Me.height,ye,Ve,Me.data):t.texImage2D(n.TEXTURE_2D,ce,ze,Me.width,Me.height,0,ye,Ve,Me.data)}else if(y.isDataArrayTexture)if(H){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ze,de.width,de.height,de.depth),xe)if(y.layerUpdates.size>0){const ce=Af(de.width,de.height,y.format,y.type);for(const oe of y.layerUpdates){const Pe=de.data.subarray(oe*ce/de.data.BYTES_PER_ELEMENT,(oe+1)*ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,de.width,de.height,1,ye,Ve,Pe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ye,Ve,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,de.width,de.height,de.depth,0,ye,Ve,de.data);else if(y.isData3DTexture)H?(fe&&t.texStorage3D(n.TEXTURE_3D,Ae,ze,de.width,de.height,de.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ye,Ve,de.data)):t.texImage3D(n.TEXTURE_3D,0,ze,de.width,de.height,de.depth,0,ye,Ve,de.data);else if(y.isFramebufferTexture){if(fe)if(H)t.texStorage2D(n.TEXTURE_2D,Ae,ze,de.width,de.height);else{let ce=de.width,oe=de.height;for(let Pe=0;Pe<Ae;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,ze,ce,oe,0,ye,Ve,null),ce>>=1,oe>>=1}}else if(et.length>0){if(H&&fe){const ce=qe(et[0]);t.texStorage2D(n.TEXTURE_2D,Ae,ze,ce.width,ce.height)}for(let ce=0,oe=et.length;ce<oe;ce++)Me=et[ce],H?xe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ye,Ve,Me):t.texImage2D(n.TEXTURE_2D,ce,ze,ye,Ve,Me);y.generateMipmaps=!1}else if(H){if(fe){const ce=qe(de);t.texStorage2D(n.TEXTURE_2D,Ae,ze,ce.width,ce.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ve,de)}else t.texImage2D(n.TEXTURE_2D,0,ze,ye,Ve,de);g(y)&&p(se),Ue.__version=ie.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function te(w,y,q){if(y.image.length!==6)return;const se=we(w,y),ae=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+q);const ie=i.get(ae);if(ae.version!==ie.__version||se===!0){t.activeTexture(n.TEXTURE0+q);const Ue=ht.getPrimaries(ht.workingColorSpace),ge=y.colorSpace===Oi?null:ht.getPrimaries(y.colorSpace),De=y.colorSpace===Oi||Ue===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ie=y.isCompressedTexture||y.image[0].isCompressedTexture,de=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let oe=0;oe<6;oe++)!Ie&&!de?ye[oe]=v(y.image[oe],!0,s.maxCubemapSize):ye[oe]=de?y.image[oe].image:y.image[oe],ye[oe]=ke(y,ye[oe]);const Ve=ye[0],ze=r.convert(y.format,y.colorSpace),Me=r.convert(y.type),et=M(y.internalFormat,ze,Me,y.colorSpace),H=y.isVideoTexture!==!0,fe=ie.__version===void 0||se===!0,xe=ae.dataReady;let Ae=A(y,Ve);me(n.TEXTURE_CUBE_MAP,y);let ce;if(Ie){H&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,et,Ve.width,Ve.height);for(let oe=0;oe<6;oe++){ce=ye[oe].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){const Ke=ce[Pe];y.format!==$n?ze!==null?H?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ke.width,Ke.height,ze,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,et,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ke.width,Ke.height,ze,Me,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,et,Ke.width,Ke.height,0,ze,Me,Ke.data)}}}else{if(ce=y.mipmaps,H&&fe){ce.length>0&&Ae++;const oe=qe(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,et,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(de){H?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ye[oe].width,ye[oe].height,ze,Me,ye[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,et,ye[oe].width,ye[oe].height,0,ze,Me,ye[oe].data);for(let Pe=0;Pe<ce.length;Pe++){const yt=ce[Pe].image[oe].image;H?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,yt.width,yt.height,ze,Me,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,et,yt.width,yt.height,0,ze,Me,yt.data)}}else{H?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ze,Me,ye[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,et,ze,Me,ye[oe]);for(let Pe=0;Pe<ce.length;Pe++){const Ke=ce[Pe];H?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,ze,Me,Ke.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,et,ze,Me,Ke.image[oe])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),ie.__version=ae.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function _e(w,y,q,se,ae,ie){const Ue=r.convert(q.format,q.colorSpace),ge=r.convert(q.type),De=M(q.internalFormat,Ue,ge,q.colorSpace),Ie=i.get(y),de=i.get(q);if(de.__renderTarget=y,!Ie.__hasExternalTextures){const ye=Math.max(1,y.width>>ie),Ve=Math.max(1,y.height>>ie);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ie,De,ye,Ve,y.depth,0,Ue,ge,null):t.texImage2D(ae,ie,De,ye,Ve,0,Ue,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ae,de.__webglTexture,0,ne(y)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ae,de.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(w,y,q){if(n.bindRenderbuffer(n.RENDERBUFFER,w),y.depthBuffer){const se=y.depthTexture,ae=se&&se.isDepthTexture?se.type:null,ie=_(y.stencilBuffer,ae),Ue=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=ne(y);Q(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,ie,y.width,y.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ie,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ie,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,w)}else{const se=y.textures;for(let ae=0;ae<se.length;ae++){const ie=se[ae],Ue=r.convert(ie.format,ie.colorSpace),ge=r.convert(ie.type),De=M(ie.internalFormat,Ue,ge,ie.colorSpace),Ie=ne(y);q&&Q(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,De,y.width,y.height):Q(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,De,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,De,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=i.get(y.depthTexture);se.__renderTarget=y,(!se.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ee(y.depthTexture,0);const ae=se.__webglTexture,ie=ne(y);if(y.depthTexture.format===yo)Q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(y.depthTexture.format===Eo)Q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Qe(w){const y=i.get(w),q=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const se=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){const ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",ae)};se.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=se}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const se=w.texture.mipmaps;se&&se.length>0?be(y.__webglFramebuffer[0],w):be(y.__webglFramebuffer,w)}else if(q){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=n.createRenderbuffer(),Le(y.__webglDepthbuffer[se],w,!1);else{const ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ie)}}else{const se=w.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Le(y.__webglDepthbuffer,w,!1);else{const ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(w,y,q){const se=i.get(w);y!==void 0&&_e(se.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Qe(w)}function k(w){const y=w.texture,q=i.get(w),se=i.get(y);w.addEventListener("dispose",L);const ae=w.textures,ie=w.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=y.version,o.memory.textures++),ie){q.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer[ge]=[];for(let De=0;De<y.mipmaps.length;De++)q.__webglFramebuffer[ge][De]=n.createFramebuffer()}else q.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer=[];for(let ge=0;ge<y.mipmaps.length;ge++)q.__webglFramebuffer[ge]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ge=0,De=ae.length;ge<De;ge++){const Ie=i.get(ae[ge]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Q(w)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ge=0;ge<ae.length;ge++){const De=ae[ge];q.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ge]);const Ie=r.convert(De.format,De.colorSpace),de=r.convert(De.type),ye=M(De.internalFormat,Ie,de,De.colorSpace,w.isXRRenderTarget===!0),Ve=ne(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,ye,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,q.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(q.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),me(n.TEXTURE_CUBE_MAP,y);for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0)for(let De=0;De<y.mipmaps.length;De++)_e(q.__webglFramebuffer[ge][De],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De);else _e(q.__webglFramebuffer[ge],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,De=ae.length;ge<De;ge++){const Ie=ae[ge],de=i.get(Ie);let ye=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ye=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,de.__webglTexture),me(ye,Ie),_e(q.__webglFramebuffer,w,Ie,n.COLOR_ATTACHMENT0+ge,ye,0),g(Ie)&&p(ye)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,se.__webglTexture),me(ge,y),y.mipmaps&&y.mipmaps.length>0)for(let De=0;De<y.mipmaps.length;De++)_e(q.__webglFramebuffer[De],w,y,n.COLOR_ATTACHMENT0,ge,De);else _e(q.__webglFramebuffer,w,y,n.COLOR_ATTACHMENT0,ge,0);g(y)&&p(ge),t.unbindTexture()}w.depthBuffer&&Qe(w)}function x(w){const y=w.textures;for(let q=0,se=y.length;q<se;q++){const ae=y[q];if(g(ae)){const ie=S(w),Ue=i.get(ae).__webglTexture;t.bindTexture(ie,Ue),p(ie),t.unbindTexture()}}}const C=[],D=[];function W(w){if(w.samples>0){if(Q(w)===!1){const y=w.textures,q=w.width,se=w.height;let ae=n.COLOR_BUFFER_BIT;const ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(w),ge=y.length>1;if(ge)for(let Ie=0;Ie<y.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const De=w.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ie=0;Ie<y.length;Ie++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);const de=i.get(y[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,q,se,0,0,q,se,ae,n.NEAREST),l===!0&&(C.length=0,D.length=0,C.push(n.COLOR_ATTACHMENT0+Ie),w.depthBuffer&&w.resolveDepthBuffer===!1&&(C.push(ie),D.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,C))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Ie=0;Ie<y.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);const de=i.get(y[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ne(w){return Math.min(s.maxSamples,w.samples)}function Q(w){const y=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function le(w){const y=o.render.frame;d.get(w)!==y&&(d.set(w,y),w.update())}function ke(w,y){const q=w.colorSpace,se=w.format,ae=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||q!==Tr&&q!==Oi&&(ht.getTransfer(q)===Mt?(se!==$n||ae!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),y}function qe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=O,this.setTexture2D=ee,this.setTexture2DArray=$,this.setTexture3D=U,this.setTextureCube=P,this.rebindTextures=It,this.setupRenderTarget=k,this.updateRenderTargetMipmap=x,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Q}function wy(n,e){function t(i,s=Oi){let r;const o=ht.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Qu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ed)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Op)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fp)return n.BYTE;if(i===Hp)return n.SHORT;if(i===Mo)return n.UNSIGNED_SHORT;if(i===Ju)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===Gp)return n.ALPHA;if(i===Vp)return n.RGB;if(i===$n)return n.RGBA;if(i===yo)return n.DEPTH_COMPONENT;if(i===Eo)return n.DEPTH_STENCIL;if(i===Wp)return n.RED;if(i===td)return n.RED_INTEGER;if(i===Xp)return n.RG;if(i===nd)return n.RG_INTEGER;if(i===id)return n.RGBA_INTEGER;if(i===Na||i===Fa||i===Ha||i===Oa)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xc||i===qc||i===Yc||i===Kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$c||i===Zc||i===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$c||i===Zc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===uu||i===du)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===iu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===su)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ru)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ou)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===au)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===du)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fu||i===hu||i===pu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fu)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mu||i===gu||i===xu||i===vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===mu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`;class Dy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new am(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new un({vertexShader:Py,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new ko(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iy extends Ir{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Dy,p={},S=t.getContextAttributes();let M=null,_=null;const A=[],R=[],L=new Ne;let I=null;const T=new Hn;T.viewport=new Tt;const E=new Hn;E.viewport=new Tt;const z=[T,E],O=new Kx;let Y=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=A[J];return te===void 0&&(te=new nc,A[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=A[J];return te===void 0&&(te=new nc,A[J]=te),te.getGripSpace()},this.getHand=function(J){let te=A[J];return te===void 0&&(te=new nc,A[J]=te),te.getHandSpace()};function ee(J){const te=R.indexOf(J.inputSource);if(te===-1)return;const _e=A[te];_e!==void 0&&(_e.update(J.inputSource,J.frame,c||o),_e.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",U);for(let J=0;J<A.length;J++){const te=R[J];te!==null&&(R[J]=null,A[J].disconnect(te))}Y=null,K=null,g.reset();for(const J in p)delete p[J];e.setRenderTarget(M),h=null,u=null,f=null,s=null,_=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",$),s.addEventListener("inputsourceschange",U),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=S.stencil?Eo:yo,Le=S.stencil?So:Ts);const Qe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Pn(u.textureWidth,u.textureHeight,{format:$n,type:Qn,depthTexture:new om(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const _e={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Pn(h.framebufferWidth,h.framebufferHeight,{format:$n,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(J){for(let te=0;te<J.removed.length;te++){const _e=J.removed[te],Le=R.indexOf(_e);Le>=0&&(R[Le]=null,A[Le].disconnect(_e))}for(let te=0;te<J.added.length;te++){const _e=J.added[te];let Le=R.indexOf(_e);if(Le===-1){for(let Qe=0;Qe<A.length;Qe++)if(Qe>=R.length){R.push(_e),Le=Qe;break}else if(R[Qe]===null){R[Qe]=_e,Le=Qe;break}if(Le===-1)break}const be=A[Le];be&&be.connect(_e)}}const P=new F,B=new F;function X(J,te,_e){P.setFromMatrixPosition(te.matrixWorld),B.setFromMatrixPosition(_e.matrixWorld);const Le=P.distanceTo(B),be=te.projectionMatrix.elements,Qe=_e.projectionMatrix.elements,It=be[14]/(be[10]-1),k=be[14]/(be[10]+1),x=(be[9]+1)/be[5],C=(be[9]-1)/be[5],D=(be[8]-1)/be[0],W=(Qe[8]+1)/Qe[0],ne=It*D,Q=It*W,le=Le/(-D+W),ke=le*-D;if(te.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ke),J.translateZ(le),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),be[10]===-1)J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const qe=It+le,w=k+le,y=ne-ke,q=Q+(Le-ke),se=x*k/w*qe,ae=C*k/w*qe;J.projectionMatrix.makePerspective(y,q,se,ae,qe,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function re(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let te=J.near,_e=J.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),O.near=E.near=T.near=te,O.far=E.far=T.far=_e,(Y!==O.near||K!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,K=O.far),O.layers.mask=J.layers.mask|6,T.layers.mask=O.layers.mask&3,E.layers.mask=O.layers.mask&5;const Le=J.parent,be=O.cameras;re(O,Le);for(let Qe=0;Qe<be.length;Qe++)re(be[Qe],Le);be.length===2?X(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),me(J,O,Le)};function me(J,te,_e){_e===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(_e.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=To*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(J){return p[J]};let we=null;function Xe(J,te){if(d=te.getViewerPose(c||o),m=te,d!==null){const _e=d.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Le=!1;_e.length!==O.cameras.length&&(O.cameras.length=0,Le=!0);for(let k=0;k<_e.length;k++){const x=_e[k];let C=null;if(h!==null)C=h.getViewport(x);else{const W=f.getViewSubImage(u,x);C=W.viewport,k===0&&(e.setRenderTargetTextures(_,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(_))}let D=z[k];D===void 0&&(D=new Hn,D.layers.enable(k),D.viewport=new Tt,z[k]=D),D.matrix.fromArray(x.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(x.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(C.x,C.y,C.width,C.height),k===0&&(O.matrix.copy(D.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Le===!0&&O.cameras.push(D)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const k=f.getDepthInformation(_e[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let k=0;k<_e.length;k++){const x=_e[k].camera;if(x){let C=p[x];C||(C=new am,p[x]=C);const D=f.getCameraImage(x);C.sourceTexture=D}}}}for(let _e=0;_e<A.length;_e++){const Le=R[_e],be=A[_e];Le!==null&&be!==void 0&&be.update(Le,te,c||o)}we&&we(J,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}const Fe=new cm;Fe.setAnimationLoop(Xe),this.setAnimationLoop=function(J){we=J},this.dispose=function(){}}}const is=new ei,zy=new Dt;function ky(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Jp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&h(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,S,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=e.get(p),M=S.envMap,_=S.envMapRotation;M&&(g.envMap.value=M,is.copy(_),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),g.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(is)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const _=M.program;i.uniformBlockBinding(S,_)}function c(S,M){let _=s[S.id];_===void 0&&(m(S),_=d(S),s[S.id]=_,S.addEventListener("dispose",g));const A=M.program;i.updateUBOMapping(S,A);const R=e.render.frame;r[S.id]!==R&&(u(S),r[S.id]=R)}function d(S){const M=f();S.__bindingPointIndex=M;const _=n.createBuffer(),A=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const M=s[S.id],_=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,L=_.length;R<L;R++){const I=Array.isArray(_[R])?_[R]:[_[R]];for(let T=0,E=I.length;T<E;T++){const z=I[T];if(h(z,R,T,A)===!0){const O=z.__offset,Y=Array.isArray(z.value)?z.value:[z.value];let K=0;for(let ee=0;ee<Y.length;ee++){const $=Y[ee],U=v($);typeof $=="number"||typeof $=="boolean"?(z.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,O+K,z.__data)):$.isMatrix3?(z.__data[0]=$.elements[0],z.__data[1]=$.elements[1],z.__data[2]=$.elements[2],z.__data[3]=0,z.__data[4]=$.elements[3],z.__data[5]=$.elements[4],z.__data[6]=$.elements[5],z.__data[7]=0,z.__data[8]=$.elements[6],z.__data[9]=$.elements[7],z.__data[10]=$.elements[8],z.__data[11]=0):($.toArray(z.__data,K),K+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,M,_,A){const R=S.value,L=M+"_"+_;if(A[L]===void 0)return typeof R=="number"||typeof R=="boolean"?A[L]=R:A[L]=R.clone(),!0;{const I=A[L];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return A[L]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function m(S){const M=S.uniforms;let _=0;const A=16;for(let L=0,I=M.length;L<I;L++){const T=Array.isArray(M[L])?M[L]:[M[L]];for(let E=0,z=T.length;E<z;E++){const O=T[E],Y=Array.isArray(O.value)?O.value:[O.value];for(let K=0,ee=Y.length;K<ee;K++){const $=Y[K],U=v($),P=_%A,B=P%U.boundary,X=P+B;_+=B,X!==0&&A-X<U.storage&&(_+=A-X),O.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=U.storage}}}const R=_%A;return R>0&&(_+=A-R),S.__size=_,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){const M=S.target;M.removeEventListener("dispose",g);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Ny{constructor(e={}){const{canvas:t=fx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=Rn;let R=0,L=0,I=null,T=-1,E=null;const z=new Tt,O=new Tt;let Y=null;const K=new Ze(0);let ee=0,$=t.width,U=t.height,P=1,B=null,X=null;const re=new Tt(0,0,$,U),me=new Tt(0,0,$,U);let we=!1;const Xe=new sm;let Fe=!1,J=!1;const te=new Dt,_e=new F,Le=new Tt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function It(){return I===null?P:1}let k=i;function x(b,G){return t.getContext(b,G)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ju}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),k===null){const G="webgl2";if(k=x(G,b),k===null)throw x(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let C,D,W,ne,Q,le,ke,qe,w,y,q,se,ae,ie,Ue,ge,De,Ie,de,ye,Ve,ze,Me,et;function H(){C=new YM(k),C.init(),ze=new wy(k,C),D=new OM(k,C,e,ze),W=new Ry(k,C),D.reversedDepthBuffer&&u&&W.buffers.depth.setReversed(!0),ne=new ZM(k),Q=new py,le=new Cy(k,C,W,Q,D,ze,ne),ke=new GM(_),qe=new qM(_),w=new nv(k),Me=new FM(k,w),y=new KM(k,w,ne,Me),q=new JM(k,y,w,ne),de=new jM(k,D,le),ge=new BM(Q),se=new hy(_,ke,qe,C,D,Me,ge),ae=new ky(_,Q),ie=new gy,Ue=new yy(C),Ie=new NM(_,ke,qe,W,q,h,l),De=new by(_,q,D),et=new Uy(k,ne,D,W),ye=new HM(k,C,ne),Ve=new $M(k,C,ne),ne.programs=se.programs,_.capabilities=D,_.extensions=C,_.properties=Q,_.renderLists=ie,_.shadowMap=De,_.state=W,_.info=ne}H();const fe=new Iy(_,k);this.xr=fe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const b=C.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=C.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(b){b!==void 0&&(P=b,this.setSize($,U,!1))},this.getSize=function(b){return b.set($,U)},this.setSize=function(b,G,Z=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,U=G,t.width=Math.floor(b*P),t.height=Math.floor(G*P),Z===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set($*P,U*P).floor()},this.setDrawingBufferSize=function(b,G,Z){$=b,U=G,P=Z,t.width=Math.floor(b*Z),t.height=Math.floor(G*Z),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(re)},this.setViewport=function(b,G,Z,j){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,G,Z,j),W.viewport(z.copy(re).multiplyScalar(P).round())},this.getScissor=function(b){return b.copy(me)},this.setScissor=function(b,G,Z,j){b.isVector4?me.set(b.x,b.y,b.z,b.w):me.set(b,G,Z,j),W.scissor(O.copy(me).multiplyScalar(P).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(b){W.setScissorTest(we=b)},this.setOpaqueSort=function(b){B=b},this.setTransparentSort=function(b){X=b},this.getClearColor=function(b){return b.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,Z=!0){let j=0;if(b){let V=!1;if(I!==null){const ue=I.texture.format;V=ue===id||ue===nd||ue===td}if(V){const ue=I.texture.type,Se=ue===Qn||ue===Ts||ue===Mo||ue===So||ue===Qu||ue===ed,Ce=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Ge=Ce.r,We=Ce.g,He=Ce.b;Se?(m[0]=Ge,m[1]=We,m[2]=He,m[3]=Ee,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=Ge,v[1]=We,v[2]=He,v[3]=Ee,k.clearBufferiv(k.COLOR,0,v))}else j|=k.COLOR_BUFFER_BIT}G&&(j|=k.DEPTH_BUFFER_BIT),Z&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ie.dispose(),ie.dispose(),Ue.dispose(),Q.dispose(),ke.dispose(),qe.dispose(),q.dispose(),Me.dispose(),et.dispose(),se.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ti),fe.removeEventListener("sessionend",Nd),Zi.stop()};function xe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=ne.autoReset,G=De.enabled,Z=De.autoUpdate,j=De.needsUpdate,V=De.type;H(),ne.autoReset=b,De.enabled=G,De.autoUpdate=Z,De.needsUpdate=j,De.type=V}function ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function oe(b){const G=b.target;G.removeEventListener("dispose",oe),Pe(G)}function Pe(b){Ke(b),Q.remove(b)}function Ke(b){const G=Q.get(b).programs;G!==void 0&&(G.forEach(function(Z){se.releaseProgram(Z)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,Z,j,V,ue){G===null&&(G=be);const Se=V.isMesh&&V.matrixWorld.determinant()<0,Ce=Q0(b,G,Z,j,V);W.setMaterial(j,Se);let Ee=Z.index,Ge=1;if(j.wireframe===!0){if(Ee=y.getWireframeAttribute(Z),Ee===void 0)return;Ge=2}const We=Z.drawRange,He=Z.attributes.position;let at=We.start*Ge,_t=(We.start+We.count)*Ge;ue!==null&&(at=Math.max(at,ue.start*Ge),_t=Math.min(_t,(ue.start+ue.count)*Ge)),Ee!==null?(at=Math.max(at,0),_t=Math.min(_t,Ee.count)):He!=null&&(at=Math.max(at,0),_t=Math.min(_t,He.count));const zt=_t-at;if(zt<0||zt===1/0)return;Me.setup(V,j,Ce,Z,Ee);let bt,St=ye;if(Ee!==null&&(bt=w.get(Ee),St=Ve,St.setIndex(bt)),V.isMesh)j.wireframe===!0?(W.setLineWidth(j.wireframeLinewidth*It()),St.setMode(k.LINES)):St.setMode(k.TRIANGLES);else if(V.isLine){let Oe=j.linewidth;Oe===void 0&&(Oe=1),W.setLineWidth(Oe*It()),V.isLineSegments?St.setMode(k.LINES):V.isLineLoop?St.setMode(k.LINE_LOOP):St.setMode(k.LINE_STRIP)}else V.isPoints?St.setMode(k.POINTS):V.isSprite&&St.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))St.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Oe=V._multiDrawStarts,wt=V._multiDrawCounts,ut=V._multiDrawCount,xn=Ee?w.get(Ee).bytesPerElement:1,ws=Q.get(j).currentProgram.getUniforms();for(let vn=0;vn<ut;vn++)ws.setValue(k,"_gl_DrawID",vn),St.render(Oe[vn]/xn,wt[vn])}else if(V.isInstancedMesh)St.renderInstances(at,zt,V.count);else if(Z.isInstancedBufferGeometry){const Oe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,Oe);St.renderInstances(at,zt,wt)}else St.render(at,zt)};function yt(b,G,Z){b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,Bo(b,G,Z),b.side=qi,b.needsUpdate=!0,Bo(b,G,Z),b.side=cn):Bo(b,G,Z)}this.compile=function(b,G,Z=null){Z===null&&(Z=b),p=Ue.get(Z),p.init(G),M.push(p),Z.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),b!==Z&&b.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const j=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ue=V.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){const Ce=ue[Se];yt(Ce,Z,V),j.add(Ce)}else yt(ue,Z,V),j.add(ue)}),p=M.pop(),j},this.compileAsync=function(b,G,Z=null){const j=this.compile(b,G,Z);return new Promise(V=>{function ue(){if(j.forEach(function(Se){Q.get(Se).currentProgram.isReady()&&j.delete(Se)}),j.size===0){V(b);return}setTimeout(ue,10)}C.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let gt=null;function hi(b){gt&&gt(b)}function ti(){Zi.stop()}function Nd(){Zi.start()}const Zi=new cm;Zi.setAnimationLoop(hi),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(b){gt=b,fe.setAnimationLoop(b),b===null?Zi.stop():Zi.start()},fe.addEventListener("sessionstart",ti),fe.addEventListener("sessionend",Nd),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,G,I),p=Ue.get(b,M.length),p.init(G),M.push(p),te.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Xe.setFromProjectionMatrix(te,ui,G.reversedDepth),J=this.localClippingEnabled,Fe=ge.init(this.clippingPlanes,J),g=ie.get(b,S.length),g.init(),S.push(g),fe.enabled===!0&&fe.isPresenting===!0){const ue=_.xr.getDepthSensingMesh();ue!==null&&Il(ue,G,-1/0,_.sortObjects)}Il(b,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(B,X),Qe=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Qe&&Ie.addToRenderList(g,b),this.info.render.frame++,Fe===!0&&ge.beginShadows();const Z=p.state.shadowsArray;De.render(Z,b,G),Fe===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,V=g.transmissive;if(p.setupLights(),G.isArrayCamera){const ue=G.cameras;if(V.length>0)for(let Se=0,Ce=ue.length;Se<Ce;Se++){const Ee=ue[Se];Hd(j,V,b,Ee)}Qe&&Ie.render(b);for(let Se=0,Ce=ue.length;Se<Ce;Se++){const Ee=ue[Se];Fd(g,b,Ee,Ee.viewport)}}else V.length>0&&Hd(j,V,b,G),Qe&&Ie.render(b),Fd(g,b,G);I!==null&&L===0&&(le.updateMultisampleRenderTarget(I),le.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(_,b,G),Me.resetDefaultState(),T=-1,E=null,M.pop(),M.length>0?(p=M[M.length-1],Fe===!0&&ge.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Il(b,G,Z,j){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Xe.intersectsSprite(b)){j&&Le.setFromMatrixPosition(b.matrixWorld).applyMatrix4(te);const Se=q.update(b),Ce=b.material;Ce.visible&&g.push(b,Se,Ce,Z,Le.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Xe.intersectsObject(b))){const Se=q.update(b),Ce=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Le.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Le.copy(Se.boundingSphere.center)),Le.applyMatrix4(b.matrixWorld).applyMatrix4(te)),Array.isArray(Ce)){const Ee=Se.groups;for(let Ge=0,We=Ee.length;Ge<We;Ge++){const He=Ee[Ge],at=Ce[He.materialIndex];at&&at.visible&&g.push(b,Se,at,Z,Le.z,He)}}else Ce.visible&&g.push(b,Se,Ce,Z,Le.z,null)}}const ue=b.children;for(let Se=0,Ce=ue.length;Se<Ce;Se++)Il(ue[Se],G,Z,j)}function Fd(b,G,Z,j){const V=b.opaque,ue=b.transmissive,Se=b.transparent;p.setupLightsView(Z),Fe===!0&&ge.setGlobalState(_.clippingPlanes,Z),j&&W.viewport(z.copy(j)),V.length>0&&Oo(V,G,Z),ue.length>0&&Oo(ue,G,Z),Se.length>0&&Oo(Se,G,Z),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Hd(b,G,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Pn(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?bi:Qn,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const ue=p.state.transmissionRenderTarget[j.id],Se=j.viewport||z;ue.setSize(Se.z*_.transmissionResolutionScale,Se.w*_.transmissionResolutionScale);const Ce=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(ue),_.getClearColor(K),ee=_.getClearAlpha(),ee<1&&_.setClearColor(16777215,.5),_.clear(),Qe&&Ie.render(Z);const We=_.toneMapping;_.toneMapping=Xi;const He=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Fe===!0&&ge.setGlobalState(_.clippingPlanes,j),Oo(b,Z,j),le.updateMultisampleRenderTarget(ue),le.updateRenderTargetMipmap(ue),C.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let _t=0,zt=G.length;_t<zt;_t++){const bt=G[_t],St=bt.object,Oe=bt.geometry,wt=bt.material,ut=bt.group;if(wt.side===cn&&St.layers.test(j.layers)){const xn=wt.side;wt.side=dn,wt.needsUpdate=!0,Od(St,Z,j,Oe,wt,ut),wt.side=xn,wt.needsUpdate=!0,at=!0}}at===!0&&(le.updateMultisampleRenderTarget(ue),le.updateRenderTargetMipmap(ue))}_.setRenderTarget(Ce,Ee,Ge),_.setClearColor(K,ee),He!==void 0&&(j.viewport=He),_.toneMapping=We}function Oo(b,G,Z){const j=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ue=b.length;V<ue;V++){const Se=b[V],Ce=Se.object,Ee=Se.geometry,Ge=Se.group;let We=Se.material;We.allowOverride===!0&&j!==null&&(We=j),Ce.layers.test(Z.layers)&&Od(Ce,G,Z,Ee,We,Ge)}}function Od(b,G,Z,j,V,ue){b.onBeforeRender(_,G,Z,j,V,ue),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(_,G,Z,j,b,ue),V.transparent===!0&&V.side===cn&&V.forceSinglePass===!1?(V.side=dn,V.needsUpdate=!0,_.renderBufferDirect(Z,G,j,V,b,ue),V.side=qi,V.needsUpdate=!0,_.renderBufferDirect(Z,G,j,V,b,ue),V.side=cn):_.renderBufferDirect(Z,G,j,V,b,ue),b.onAfterRender(_,G,Z,j,V,ue)}function Bo(b,G,Z){G.isScene!==!0&&(G=be);const j=Q.get(b),V=p.state.lights,ue=p.state.shadowsArray,Se=V.state.version,Ce=se.getParameters(b,V.state,ue,G,Z),Ee=se.getProgramCacheKey(Ce);let Ge=j.programs;j.environment=b.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(b.isMeshStandardMaterial?qe:ke).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",oe),Ge=new Map,j.programs=Ge);let We=Ge.get(Ee);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===Se)return Gd(b,Ce),We}else Ce.uniforms=se.getUniforms(b),b.onBeforeCompile(Ce,_),We=se.acquireProgram(Ce,Ee),Ge.set(Ee,We),j.uniforms=Ce.uniforms;const He=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(He.clippingPlanes=ge.uniform),Gd(b,Ce),j.needsLights=tg(b),j.lightsStateVersion=Se,j.needsLights&&(He.ambientLightColor.value=V.state.ambient,He.lightProbe.value=V.state.probe,He.directionalLights.value=V.state.directional,He.directionalLightShadows.value=V.state.directionalShadow,He.spotLights.value=V.state.spot,He.spotLightShadows.value=V.state.spotShadow,He.rectAreaLights.value=V.state.rectArea,He.ltc_1.value=V.state.rectAreaLTC1,He.ltc_2.value=V.state.rectAreaLTC2,He.pointLights.value=V.state.point,He.pointLightShadows.value=V.state.pointShadow,He.hemisphereLights.value=V.state.hemi,He.directionalShadowMap.value=V.state.directionalShadowMap,He.directionalShadowMatrix.value=V.state.directionalShadowMatrix,He.spotShadowMap.value=V.state.spotShadowMap,He.spotLightMatrix.value=V.state.spotLightMatrix,He.spotLightMap.value=V.state.spotLightMap,He.pointShadowMap.value=V.state.pointShadowMap,He.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function Bd(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=Ba.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Gd(b,G){const Z=Q.get(b);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function Q0(b,G,Z,j,V){G.isScene!==!0&&(G=be),le.resetTextureUnits();const ue=G.fog,Se=j.isMeshStandardMaterial?G.environment:null,Ce=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Tr,Ee=(j.isMeshStandardMaterial?qe:ke).get(j.envMap||Se),Ge=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,We=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),He=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,_t=!!Z.morphAttributes.color;let zt=Xi;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(zt=_.toneMapping);const bt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,St=bt!==void 0?bt.length:0,Oe=Q.get(j),wt=p.state.lights;if(Fe===!0&&(J===!0||b!==E)){const sn=b===E&&j.id===T;ge.setState(j,b,sn)}let ut=!1;j.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==wt.state.version||Oe.outputColorSpace!==Ce||V.isBatchedMesh&&Oe.batching===!1||!V.isBatchedMesh&&Oe.batching===!0||V.isBatchedMesh&&Oe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Oe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Oe.instancing===!1||!V.isInstancedMesh&&Oe.instancing===!0||V.isSkinnedMesh&&Oe.skinning===!1||!V.isSkinnedMesh&&Oe.skinning===!0||V.isInstancedMesh&&Oe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Oe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Oe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Oe.instancingMorph===!1&&V.morphTexture!==null||Oe.envMap!==Ee||j.fog===!0&&Oe.fog!==ue||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ge.numPlanes||Oe.numIntersection!==ge.numIntersection)||Oe.vertexAlphas!==Ge||Oe.vertexTangents!==We||Oe.morphTargets!==He||Oe.morphNormals!==at||Oe.morphColors!==_t||Oe.toneMapping!==zt||Oe.morphTargetsCount!==St)&&(ut=!0):(ut=!0,Oe.__version=j.version);let xn=Oe.currentProgram;ut===!0&&(xn=Bo(j,G,V));let ws=!1,vn=!1,Fr=!1;const Pt=xn.getUniforms(),Dn=Oe.uniforms;if(W.useProgram(xn.program)&&(ws=!0,vn=!0,Fr=!0),j.id!==T&&(T=j.id,vn=!0),ws||E!==b){W.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Pt.setValue(k,"projectionMatrix",b.projectionMatrix),Pt.setValue(k,"viewMatrix",b.matrixWorldInverse);const hn=Pt.map.cameraPosition;hn!==void 0&&hn.setValue(k,_e.setFromMatrixPosition(b.matrixWorld)),D.logarithmicDepthBuffer&&Pt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Pt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,vn=!0,Fr=!0)}if(V.isSkinnedMesh){Pt.setOptional(k,V,"bindMatrix"),Pt.setOptional(k,V,"bindMatrixInverse");const sn=V.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Pt.setValue(k,"boneTexture",sn.boneTexture,le))}V.isBatchedMesh&&(Pt.setOptional(k,V,"batchingTexture"),Pt.setValue(k,"batchingTexture",V._matricesTexture,le),Pt.setOptional(k,V,"batchingIdTexture"),Pt.setValue(k,"batchingIdTexture",V._indirectTexture,le),Pt.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&Pt.setValue(k,"batchingColorTexture",V._colorsTexture,le));const In=Z.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&de.update(V,Z,xn),(vn||Oe.receiveShadow!==V.receiveShadow)&&(Oe.receiveShadow=V.receiveShadow,Pt.setValue(k,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Dn.envMap.value=Ee,Dn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Dn.envMapIntensity.value=G.environmentIntensity),vn&&(Pt.setValue(k,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&eg(Dn,Fr),ue&&j.fog===!0&&ae.refreshFogUniforms(Dn,ue),ae.refreshMaterialUniforms(Dn,j,P,U,p.state.transmissionRenderTarget[b.id]),Ba.upload(k,Bd(Oe),Dn,le)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ba.upload(k,Bd(Oe),Dn,le),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Pt.setValue(k,"center",V.center),Pt.setValue(k,"modelViewMatrix",V.modelViewMatrix),Pt.setValue(k,"normalMatrix",V.normalMatrix),Pt.setValue(k,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const sn=j.uniformsGroups;for(let hn=0,zl=sn.length;hn<zl;hn++){const ji=sn[hn];et.update(ji,xn),et.bind(ji,xn)}}return xn}function eg(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function tg(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,G,Z){const j=Q.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Q.get(b.texture).__webglTexture=G,Q.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const Z=Q.get(b);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0};const ng=k.createFramebuffer();this.setRenderTarget=function(b,G=0,Z=0){I=b,R=G,L=Z;let j=!0,V=null,ue=!1,Se=!1;if(b){const Ee=Q.get(b);if(Ee.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(k.FRAMEBUFFER,null),j=!1;else if(Ee.__webglFramebuffer===void 0)le.setupRenderTarget(b);else if(Ee.__hasExternalTextures)le.rebindTextures(b,Q.get(b.texture).__webglTexture,Q.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const He=b.depthTexture;if(Ee.__boundDepthTexture!==He){if(He!==null&&Q.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);const We=Q.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[G])?V=We[G][Z]:V=We[G],ue=!0):b.samples>0&&le.useMultisampledRTT(b)===!1?V=Q.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[Z]:V=We,z.copy(b.viewport),O.copy(b.scissor),Y=b.scissorTest}else z.copy(re).multiplyScalar(P).floor(),O.copy(me).multiplyScalar(P).floor(),Y=we;if(Z!==0&&(V=ng),W.bindFramebuffer(k.FRAMEBUFFER,V)&&j&&W.drawBuffers(b,V),W.viewport(z),W.scissor(O),W.setScissorTest(Y),ue){const Ee=Q.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,Z)}else if(Se){const Ee=G;for(let Ge=0;Ge<b.textures.length;Ge++){const We=Q.get(b.textures[Ge]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ge,We.__webglTexture,Z,Ee)}}else if(b!==null&&Z!==0){const Ee=Q.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,Z)}T=-1},this.readRenderTargetPixels=function(b,G,Z,j,V,ue,Se,Ce=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee){W.bindFramebuffer(k.FRAMEBUFFER,Ee);try{const Ge=b.textures[Ce],We=Ge.format,He=Ge.type;if(!D.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-j&&Z>=0&&Z<=b.height-V&&(b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce),k.readPixels(G,Z,j,V,ze.convert(We),ze.convert(He),ue))}finally{const Ge=I!==null?Q.get(I).__webglFramebuffer:null;W.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,G,Z,j,V,ue,Se,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee)if(G>=0&&G<=b.width-j&&Z>=0&&Z<=b.height-V){W.bindFramebuffer(k.FRAMEBUFFER,Ee);const Ge=b.textures[Ce],We=Ge.format,He=Ge.type;if(!D.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.bufferData(k.PIXEL_PACK_BUFFER,ue.byteLength,k.STREAM_READ),b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce),k.readPixels(G,Z,j,V,ze.convert(We),ze.convert(He),0);const _t=I!==null?Q.get(I).__webglFramebuffer:null;W.bindFramebuffer(k.FRAMEBUFFER,_t);const zt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await hx(k,zt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ue),k.deleteBuffer(at),k.deleteSync(zt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,Z=0){const j=Math.pow(2,-Z),V=Math.floor(b.image.width*j),ue=Math.floor(b.image.height*j),Se=G!==null?G.x:0,Ce=G!==null?G.y:0;le.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Se,Ce,V,ue),W.unbindTexture()};const ig=k.createFramebuffer(),sg=k.createFramebuffer();this.copyTextureToTexture=function(b,G,Z=null,j=null,V=0,ue=null){ue===null&&(V!==0?(bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=V,V=0):ue=0);let Se,Ce,Ee,Ge,We,He,at,_t,zt;const bt=b.isCompressedTexture?b.mipmaps[ue]:b.image;if(Z!==null)Se=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,We=Z.min.y,He=Z.isBox3?Z.min.z:0;else{const In=Math.pow(2,-V);Se=Math.floor(bt.width*In),Ce=Math.floor(bt.height*In),b.isDataArrayTexture?Ee=bt.depth:b.isData3DTexture?Ee=Math.floor(bt.depth*In):Ee=1,Ge=0,We=0,He=0}j!==null?(at=j.x,_t=j.y,zt=j.z):(at=0,_t=0,zt=0);const St=ze.convert(G.format),Oe=ze.convert(G.type);let wt;G.isData3DTexture?(le.setTexture3D(G,0),wt=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(le.setTexture2DArray(G,0),wt=k.TEXTURE_2D_ARRAY):(le.setTexture2D(G,0),wt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);const ut=k.getParameter(k.UNPACK_ROW_LENGTH),xn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ws=k.getParameter(k.UNPACK_SKIP_PIXELS),vn=k.getParameter(k.UNPACK_SKIP_ROWS),Fr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,We),k.pixelStorei(k.UNPACK_SKIP_IMAGES,He);const Pt=b.isDataArrayTexture||b.isData3DTexture,Dn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const In=Q.get(b),sn=Q.get(G),hn=Q.get(In.__renderTarget),zl=Q.get(sn.__renderTarget);W.bindFramebuffer(k.READ_FRAMEBUFFER,hn.__webglFramebuffer),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,zl.__webglFramebuffer);for(let ji=0;ji<Ee;ji++)Pt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Q.get(b).__webglTexture,V,He+ji),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Q.get(G).__webglTexture,ue,zt+ji)),k.blitFramebuffer(Ge,We,Se,Ce,at,_t,Se,Ce,k.DEPTH_BUFFER_BIT,k.NEAREST);W.bindFramebuffer(k.READ_FRAMEBUFFER,null),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Q.has(b)){const In=Q.get(b),sn=Q.get(G);W.bindFramebuffer(k.READ_FRAMEBUFFER,ig),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,sg);for(let hn=0;hn<Ee;hn++)Pt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,In.__webglTexture,V,He+hn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,In.__webglTexture,V),Dn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,sn.__webglTexture,ue,zt+hn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,sn.__webglTexture,ue),V!==0?k.blitFramebuffer(Ge,We,Se,Ce,at,_t,Se,Ce,k.COLOR_BUFFER_BIT,k.NEAREST):Dn?k.copyTexSubImage3D(wt,ue,at,_t,zt+hn,Ge,We,Se,Ce):k.copyTexSubImage2D(wt,ue,at,_t,Ge,We,Se,Ce);W.bindFramebuffer(k.READ_FRAMEBUFFER,null),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Dn?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(wt,ue,at,_t,zt,Se,Ce,Ee,St,Oe,bt.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(wt,ue,at,_t,zt,Se,Ce,Ee,St,bt.data):k.texSubImage3D(wt,ue,at,_t,zt,Se,Ce,Ee,St,Oe,bt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ue,at,_t,Se,Ce,St,Oe,bt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ue,at,_t,bt.width,bt.height,St,bt.data):k.texSubImage2D(k.TEXTURE_2D,ue,at,_t,Se,Ce,St,Oe,bt);k.pixelStorei(k.UNPACK_ROW_LENGTH,ut),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ws),k.pixelStorei(k.UNPACK_SKIP_ROWS,vn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Fr),ue===0&&G.generateMipmaps&&k.generateMipmap(wt),W.unbindTexture()},this.initRenderTarget=function(b){Q.get(b).__webglFramebuffer===void 0&&le.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?le.setTextureCube(b,0):b.isData3DTexture?le.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?le.setTexture2DArray(b,0):le.setTexture2D(b,0),W.unbindTexture()},this.resetState=function(){R=0,L=0,I=null,W.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const jf=new $i,ma=new F;class pd extends Yx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ct(e,3)),this.setAttribute("uv",new ct(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Mu(t,6,1);return this.setAttribute("instanceStart",new di(i,3,0)),this.setAttribute("instanceEnd",new di(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Mu(t,6,1);return this.setAttribute("instanceColorStart",new di(i,3,0)),this.setAttribute("instanceColorEnd",new di(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Wx(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),jf.setFromBufferAttribute(t),this.boundingBox.union(jf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ma.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ma)),ma.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ma));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ne(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};gn.line={uniforms:Ar.merge([ve.common,ve.fog,ve.line]),vertexShader:`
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
		`};class pm extends un{constructor(e){super({type:"LineMaterial",uniforms:Ar.clone(gn.line.uniforms),vertexShader:gn.line.vertexShader,fragmentShader:gn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const hc=new Tt,Jf=new F,Qf=new F,$t=new Tt,Zt=new Tt,ni=new Tt,pc=new F,mc=new Dt,jt=new Qx,eh=new F,ga=new $i,xa=new zr,ii=new Tt;let ai,Ms;function th(n,e,t){return ii.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),ii.multiplyScalar(1/ii.w),ii.x=Ms/t.width,ii.y=Ms/t.height,ii.applyMatrix4(n.projectionMatrixInverse),ii.multiplyScalar(1/ii.w),Math.abs(Math.max(ii.x,ii.y))}function Fy(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){jt.start.fromBufferAttribute(s,a),jt.end.fromBufferAttribute(r,a),jt.applyMatrix4(t);const c=new F,d=new F;ai.distanceSqToSegment(jt.start,jt.end,d,c),d.distanceTo(c)<Ms*.5&&e.push({point:d,pointOnLine:c,distance:ai.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Hy(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),f=-e.near;ai.at(1,ni),ni.w=1,ni.applyMatrix4(e.matrixWorldInverse),ni.applyMatrix4(i),ni.multiplyScalar(1/ni.w),ni.x*=r.x/2,ni.y*=r.y/2,ni.z=0,pc.copy(ni),mc.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,h=d;u<h;u++){if($t.fromBufferAttribute(l,u),Zt.fromBufferAttribute(c,u),$t.w=1,Zt.w=1,$t.applyMatrix4(mc),Zt.applyMatrix4(mc),$t.z>f&&Zt.z>f)continue;if($t.z>f){const M=$t.z-Zt.z,_=($t.z-f)/M;$t.lerp(Zt,_)}else if(Zt.z>f){const M=Zt.z-$t.z,_=(Zt.z-f)/M;Zt.lerp($t,_)}$t.applyMatrix4(i),Zt.applyMatrix4(i),$t.multiplyScalar(1/$t.w),Zt.multiplyScalar(1/Zt.w),$t.x*=r.x/2,$t.y*=r.y/2,Zt.x*=r.x/2,Zt.y*=r.y/2,jt.start.copy($t),jt.start.z=0,jt.end.copy(Zt),jt.end.z=0;const v=jt.closestPointToPointParameter(pc,!0);jt.at(v,eh);const g=dx.lerp($t.z,Zt.z,v),p=g>=-1&&g<=1,S=pc.distanceTo(eh)<Ms*.5;if(p&&S){jt.start.fromBufferAttribute(l,u),jt.end.fromBufferAttribute(c,u),jt.start.applyMatrix4(o),jt.end.applyMatrix4(o);const M=new F,_=new F;ai.distanceSqToSegment(jt.start,jt.end,_,M),t.push({point:_,pointOnLine:M,distance:ai.origin.distanceTo(_),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class mm extends Nt{constructor(e=new pd,t=new pm({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Jf.fromBufferAttribute(t,o),Qf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Jf.distanceTo(Qf);const r=new Mu(s,2,1);return e.setAttribute("instanceDistanceStart",new di(r,1,0)),e.setAttribute("instanceDistanceEnd",new di(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ai=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;Ms=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),xa.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=Ms*.5;else{const f=Math.max(s.near,xa.distanceToPoint(ai.origin));c=th(s,f,l.resolution)}if(xa.radius+=c,ai.intersectsSphere(xa)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ga.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=Ms*.5;else{const f=Math.max(s.near,ga.distanceToPoint(ai.origin));d=th(s,f,l.resolution)}ga.expandByScalar(d),ai.intersectsBox(ga)!==!1&&(i?Fy(this,t):Hy(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(hc),this.material.uniforms.resolution.value.set(hc.z,hc.w))}}const gm=[];function pt(n,e,t={}){const i=new pm({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1,alphaToCoverage:!0});return i.userData.baseWidth=e,gm.push(i),i}function xm(n){return n.attributes.position.array}function ho(n,e){const t=new pd,i=xm(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new mm(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Jt(n,e){const t=new pd;t.setPositions(n);const i=new mm(t,e);return i.frustumCulled=!1,i}function md(n,e){const t=xm(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function Yr(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function vm(n,e,t=1){for(const i of gm)i.resolution.set(n,e),i.linewidth=i.userData.baseWidth*t}const Oy=["mines","scanner","shield","caltrops"],Rr=["mines","caltrops","scanner","shield"],By=3,_m=90,Gy=60,Vy=3600,Wy=1.6,Mm=2.2,Sm=3,Xy=2,ym=120,qy=2.2,Yy=1800,Ky=2,$y=5,Zy=.97,jy=1,Jy=1800,Qy=90,e1=90,t1=1,n1=3,i1=1200,s1=6,r1=2,nh=5.5;function o1(n){return n==="mines"?By:n==="caltrops"?Xy:n==="scanner"?jy:n==="shield"?t1:0}function a1(n){return n==="mines"?_m:n==="caltrops"?ym:0}function Cr(n){return{id:n,charges:o1(n),cooldownUntil:0}}const gd=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function Em(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const pe=.3,bl={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},l1={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},c1={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function xd(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function vd(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function _d(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Vt(n,e,t,i){return vd(n,e,t,i)?n.cells[_d(n,e,t,i)]:null}function bs(n,e,t,i,s){vd(n,e,t,i)&&(n.cells[_d(n,e,t,i)]=s,n.rev++)}function Md(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function xt(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=xd({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let l=0;l<i;l++){const c=c1[a[l]??"."];c&&(s.cells[_d(s,l,r,o)]={type:c,hp:bl[c]})}}return s.rev=1,s}function On(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function Sd(n,e){return{hull:On(n,"hull")+On(e,"hull"),core:On(n,"core"),tread:On(n,"tread"),gun:On(e,"gun"),engine:On(n,"engine")}}function gc(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function al(n){if(n.systems)return n.systems;const e=gc(On(n.hull,"tread"),n.maxHp.tread),t=gc(On(n.hull,"engine"),n.maxHp.engine),i=gc(On(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function u1(n){return Math.max(0,Math.min(1,n))}function d1(n){return Math.max(0,Math.min(1,n))}function f1(n){return .3+.7*Math.max(0,Math.min(1,n))}function h1(n){return .4+.6*Math.max(0,Math.min(1,n))}function p1(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const Bi=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),Eu=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],Tu=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],Tm=-.09,bm=1.05,m1=1.4,Si=(n,e,t)=>n<e?e:n>t?t:n;function Am(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=l1[o.type]);const i=90/Math.sqrt(t),s=Md(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*Si(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function ir(n,e,t,i,s=0,r=n===0){const o=xt(Eu),a=xt(Tu);return{id:n,team:s,hull:o,turret:a,hullBlueprint:xt(Eu),turretBlueprint:xt(Tu),x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:Am(o,a),maxHp:Sd(o,a),turretPivot:{x:0,y:o.size.y*pe,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r,variant:"player"}}const g1=Eu,x1=Tu,v1=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],_1=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function yd(n,e,t,i,s,r=1,o=!1){const a=e==="slow"?g1:v1,l=e==="slow"?x1:_1,c=xt(a),d=xt(l),f=Am(c,d),u=e==="super",h=u?1.8:1;return f.topSpeed*=h,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:n,team:r,hull:c,turret:d,hullBlueprint:xt(a),turretBlueprint:xt(l),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:Sd(c,d),turretPivot:{x:0,y:c.size.y*pe,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:u,human:o,variant:e}}function Rm(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function Al(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function Nr(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return Rm(n,[l+n.turretPivot.x,s+n.turretPivot.y,c+n.turretPivot.z])}function Cm(n,e){const t=Al(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=i*o-r*a,c=i*a+r*o,d=Math.cos(n.gunPitch),f=Math.sin(n.gunPitch);return[l,s*d-c*f,s*f+c*d]}function bu(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function wm(n,e,t,i){const s=al(n),r=Si(e.throttle,-1,1)*n.stats.topSpeed*u1(s.drive),o=n.stats.accel*f1(s.drive)*t;n.speed+=Si(r-n.speed,-o,o),n.heading+=Si(e.turn,-1,1)*n.stats.turnRate*d1(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=Si(n.x,-a,a),n.z=Si(n.z,-a,a),n.turretYaw+=Si(e.turretYaw,-1,1)*n.stats.turretSlew*h1(s.weapon)*t,n.gunPitch=Si(n.gunPitch+Si(e.gunPitch,-1,1)*m1*t,Tm,bm)}const ih=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],sh=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function Pm(n,e,t,i,s){const r=xt(ih),o=xt(sh);return{id:n,team:e,hull:r,turret:o,hullBlueprint:xt(ih),turretBlueprint:xt(sh),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:Sd(r,o),turretPivot:{x:0,y:r.size.y*pe,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const pr=17,xc=5;function M1(n,e,t){const i=(pr-1)/2;for(let s=0;s<pr;s++)for(let r=0;r<pr;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&bs(n,r,e,s,{type:"hull",hp:bl.hull})}}function S1(){const n=xd({x:pr,y:40,z:pr}),e=Math.floor((pr-xc)/2);for(let t=e;t<e+xc;t++)for(let i=e;i<e+xc;i++)for(let s=0;s<=18;s++)bs(n,i,s,t,{type:"hull",hp:bl.hull});for(let t=14;t<40;t++){const i=(t-14)/25;M1(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function y1(n){return S1()}const Lm=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],E1=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],T1=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],b1=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],A1=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],R1=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),C1=Array.from({length:12},()=>Array(40).fill("HHH")),w1=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],P1=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],L1=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],D1=[["HH.","HHH",".HH"],["HH.",".H.","..."]],I1=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],z1=[["H"],["H"],["H"],["G"]],k1=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]],U1=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),N1=Array.from({length:12},()=>Array(60).fill("HHH")),F1=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),H1=Array.from({length:12},()=>Array(100).fill("HHH"));function O1(n){switch(n){case"mazeWallX":return xt(U1);case"mazeWallZ":return xt(N1);case"mazeWallX30":return xt(F1);case"mazeWallZ30":return xt(H1);case"wall":return xt(E1);case"wallZ":return xt(T1);case"wallLong":return xt(b1);case"wallZLong":return xt(A1);case"baseWallX":return xt(R1);case"baseWallZ":return xt(C1);case"bunker":return xt(w1);case"tower":return xt(P1);case"depot":return xt(L1);case"rocks":return xt(D1);case"scan":return xt(I1);case"beacon":return xt(k1);case"pylon":return xt(z1);case"pine":return y1()}}function Bt(n,e,t,i,s,r=!1){return{id:n,kind:e,grid:O1(e),x:t,z:i,owner:s,indestructible:r}}[Bt(100,"wall",-20,-35),Bt(101,"wall",35,55),Bt(102,"bunker",-55,40),Bt(103,"tower",70,-70),Bt(104,"depot",15,-55),Bt(105,"scan",-40,-80),Bt(106,"pylon",-6,70),Bt(107,"pylon",6,70),...Lm.map((n,e)=>Bt(200+e,n.kind,n.x,n.z))];function Dm(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Vt(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const B1=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Ga(n,e,t,i=1/0){if(e.length===0){const f=[];for(let u=0;u<n.size.z;u++)for(let h=0;h<n.size.y;h++)for(let m=0;m<n.size.x;m++){const v=Vt(n,m,h,u);v&&(f.length<i&&(f.push([m,h,u]),t&&t.push(v.type)),bs(n,m,h,u,null))}return f}const s=n.size.x,r=n.size.y,o=n.size.z,a=new Uint8Array(s*r*o),l=(f,u,h)=>f+u*s+h*s*r,c=[];for(const f of e){const u=f[0],h=f[1],m=f[2];if(u<0||h<0||m<0||u>=s||h>=r||m>=o)continue;const v=l(u,h,m);a[v]||(a[v]=1,c.push(v))}for(;c.length;){const f=c.pop(),u=f%s,h=Math.floor(f/s)%r,m=Math.floor(f/(s*r));for(const v of B1){const g=u+v[0],p=h+v[1],S=m+v[2];if(g<0||p<0||S<0||g>=s||p>=r||S>=o)continue;const M=l(g,p,S);a[M]||!n.cells[M]||(a[M]=1,c.push(M))}}const d=[];for(let f=0;f<o;f++)for(let u=0;u<r;u++)for(let h=0;h<s;h++){const m=l(h,u,f);!n.cells[m]||a[m]||(d.length<i&&(d.push([h,u,f]),t&&t.push(n.cells[m].type)),bs(n,h,u,f,null))}return d}function Ao(n,e,t,i,s=!1){const r=pe,o=[e[0]/r+n.size.x/2,e[1]/r,e[2]/r+n.size.z/2],a=[t[0]/r,t[1]/r,t[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let l=0,c=i;for(let p=0;p<3;p++){const M=p===0?n.size.x:p===1?n.size.y:n.size.z;if(Math.abs(a[p])<1e-12){if(o[p]<0||o[p]>M)return[];continue}let _=(0-o[p])/a[p],A=(M-o[p])/a[p];if(_>A&&([_,A]=[A,_]),_>l&&(l=_),A<c&&(c=A),l>c)return[]}if(c<0)return[];const d=Math.min(i,c),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],h=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],m=[0,1,2].map(p=>a[p]===0?1/0:((u[p]>0?f[p]+1:f[p])-o[p])/a[p]),v=[];let g=0;for(let p=0;p<1024&&!(g>d||vd(n,f[0],f[1],f[2])&&Vt(n,f[0],f[1],f[2])&&(v.push({cell:[f[0],f[1],f[2]],t:g}),s));p++){const S=m[0]<=m[1]?m[0]<=m[2]?0:2:m[1]<=m[2]?1:2;g=m[S],f[S]+=u[S],m[S]+=h[S]}return v}const Im=120,zm=.9,G1=6,V1=1,km=2.5,Um=3,Nm=400,W1=72,Va=4096,ll=36e3,Fm=7200,X1=45,q1={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},Hm=7,Y1=6,vc=4,Ss=9,Ro=6.5,K1=7,rh=100,oh=12,$1=6,Z1=2400,j1=3,J1=8,Om=600,Q1=8,eE=8,tE=180,nE=60,iE=5;function Au(n){const e=Math.max(0,Math.min(n,iE));return tE+e*nE}const sE=30,Bm=150,rE=300,Ru=180,oE=120;function fs(n,e){const t=e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id;return e.alive&&n.tick-e.spawnTick>=oE&&!t}function Ed(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function Gm(n,e,t=Ru){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function As(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(Ao(o.grid,a,r,s,!0).length)return!1}return!0}function aE(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(d=>!d))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=Ao(a.grid,l,t,r,!0);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,d=l==="hull"?Al:Cm,f=d(a,e),u=lE(d(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),f),h=Ao(c,f,u,r,!0);h.length&&h[0].t<r&&(r=h[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const lE=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function Kr(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function Vm(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>Ru&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?Ru:rE;n.tick-a.tick>l&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!fs(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=sE?Kr(n,s,o,"proximity"):i&&a<=Bm&&As(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&Kr(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!fs(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;Kr(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),Ed(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&fs(n,o)&&Kr(n,r,o,"ping");if(n.tick%e1===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=n.mode==="tdm"?n.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of n.tanks)if(fs(n,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>Qy))for(const l of o)l.id===a.id||!t(l,a)||Kr(n,l,a,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function Wm(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=t.stages[0],s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=1+n.rng.next()*6,l=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let d=!0;for(const f of n.structures){if(!f.grid.cells.some(m=>m))continue;const u=f.grid.size.x*pe/2+2.5,h=f.grid.size.z*pe/2+2.5;if(Math.abs(l-f.x)<u&&Math.abs(c-f.z)<h){d=!1;break}}if(d&&!n.tanks.some(f=>f.alive&&Math.hypot(f.x-l,f.z-c)<4))return{x:l,z:c,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const Xm=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function qm(n){let e=null,t=-1/0;for(const s of n.spawns){let r=!0;for(const a of n.structures){if(!a.grid.cells.some(d=>d))continue;const l=a.grid.size.x*pe/2+3,c=a.grid.size.z*pe/2+3;if(Math.abs(s.x-a.x)<l&&Math.abs(s.z-a.z)<c){r=!1;break}}if(!r)continue;for(const a of n.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of n.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of n.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>t&&(t=o,e={x:s.x,z:s.z,heading:s.heading})}const i=n.spawns[0]??{x:0,z:0,heading:0};return e??i}function Ci(n,e){if(e.untilTick!==void 0&&n.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function cE(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],l=n.az-e[2],c=(a*r-l*s)/o,d=(a*t[2]-l*t[0])/o;return c<0||c>i||d<0||d>1?null:c}function uE(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=n.ax+s*a,c=n.az+r*a,d=e-l,f=t-c,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const h=(i-u)/u;return{x:d*h,z:f*h}}const Yi={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function Rl(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const lt=(n,e,t)=>n<e?e:n>t?t:n,ro=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Vi=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},Rt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Wa=n=>n.id*37%9-4,Jn=2.4,hs=24,si=Math.ceil(380/hs),ah=new WeakMap;function Uo(n){const e=ah.get(n);if(e&&e.tick===n.tick)return e.list;const t=n.structures.filter(i=>i.grid.cells.some(s=>s));return ah.set(n,{tick:n.tick,list:t}),t}const lh=new WeakMap;function dE(n){const e=lh.get(n);if(e&&e.tick===n.tick)return e.buckets;const t=Array.from({length:si*si},()=>[]);for(const i of Uo(n)){const s=i.grid.size.x*pe/2+Jn,r=i.grid.size.z*pe/2+Jn,o=lt(Math.floor((i.x-s+190)/hs),0,si-1),a=lt(Math.floor((i.x+s+190)/hs),0,si-1),l=lt(Math.floor((i.z-r+190)/hs),0,si-1),c=lt(Math.floor((i.z+r+190)/hs),0,si-1);for(let d=l;d<=c;d++)for(let f=o;f<=a;f++)t[d*si+f].push(i)}return lh.set(n,{tick:n.tick,buckets:t}),t}function Td(n,e,t,i,s){if(Math.abs(t)>n.arenaHalf-s||Math.abs(i)>n.arenaHalf-s)return!0;const r=s===Jn?dE(n)[lt(Math.floor((i+190)/hs),0,si-1)*si+lt(Math.floor((t+190)/hs),0,si-1)]:e;for(const o of r){const a=o.grid.size.x*pe/2+s,l=o.grid.size.z*pe/2+s;if(Math.abs(t-o.x)<a&&Math.abs(i-o.z)<l)return!0}return!1}function Ym(n,e,t,i=Jn){return Td(n,Uo(n),e,t,i)}function Rs(n,e,t,i=Jn,s=Uo(n)){const r=Rt(e,t),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const l=a/o;if(Td(n,s,e.x+(t.x-e.x)*l,e.z+(t.z-e.z)*l,i))return!1}return!0}function fE(n,e,t,i){const s=i.x-t.x,r=i.z-t.z,o=Math.hypot(s,r);if(o<.001)return i;const a=Wa(e)*1.1,l={x:i.x+-r/o*a,z:i.z+s/o*a};return Rs(n,t,l)?l:i}function hE(n,e){let t=0;for(const i of n.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=Vi(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(t+=a>0?-.35:.35)}return lt(t,-.5,.5)}function ch(n,e,t,i,s){const r=ro(e,t),o=Uo(n);if(Rs(n,e,t,Jn,o)){const d=Vi(r+hE(n,e)-e.heading);s.turn=Math.abs(d)<.025?0:lt(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const l=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of l){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(Td(n,o,u.x,u.z,Jn)||!Rs(n,e,u,Jn,o))continue;const h=Math.abs(d)*1.4-Math.cos(Vi(f-r))*.5;(!a||h<a.score)&&(a={angle:f,score:h})}if(!a){const d=Vi(r+Math.PI-e.heading);s.turn=lt(d*1.6,-1,1),s.throttle=-.35;return}const c=Vi(a.angle-e.heading);s.turn=Math.abs(c)<.025?0:lt(c*1.6,-1,1),s.throttle=Math.abs(c)>1.1?Math.min(i*.7,.2):i*.75}function pE(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const h=n.tanks.find(g=>g.id===f);if(!h||!fs(n,h))continue;const m=Rt(e,h)<=Bm&&As(n,[e.x,1.2,e.z],[h.x,1.2,h.z]),v=m?Rt(e,h):Rt(e,u);t.kind==="turret"&&v>Yi.turret.range[1]||s.push({id:f,k:u,target:h,visual:m,distance:v})}const r=s.find(f=>f.id===t.targetId),o=s.filter(f=>f.visual),a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const l=new Set(Gm(n,e.id));if(l.size>1){t.debug.outnumbered=!0;const f=s.filter(m=>l.has(m.id)),u=f.filter(m=>m.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(m=>m.id===r.id)){const m=[...u].sort((g,p)=>g.distance-p.distance)[0],v=n.tick-t.lastTargetSwitchTick<60;return!m||v||m.distance+12>=r.distance?r:m}const h=[...u.length?u:f].sort((m,v)=>m.distance-v.distance)[0];if(h)return h}t.debug.outnumbered=!1;const c=f=>n.tanks.find(u=>u.id===f)?.human===!0;if(t.playerTracker){const f=s.find(u=>c(u.id));if(f)return f}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(f=>!c(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const Tn=4,bn=-190,st=Math.ceil((190-bn)/Tn),uh=new WeakMap;function mE(n){const e=uh.get(n);if(e&&n.tick-e.tick<60)return e.blocked;const t=new Uint8Array(st*st),i=Uo(n),s=n.arenaHalf-Jn;for(let r=0;r<st;r++){const o=bn+(r+.5)*Tn,a=Math.abs(o)>s;for(let l=0;l<st;l++){const c=bn+(l+.5)*Tn;(a||Math.abs(c)>s)&&(t[r*st+l]=1)}}for(const r of i){const o=r.grid.size.x*pe/2+Jn,a=r.grid.size.z*pe/2+Jn,l=lt(Math.floor((r.x-o-bn)/Tn),0,st-1),c=lt(Math.floor((r.x+o-bn)/Tn),0,st-1),d=lt(Math.floor((r.z-a-bn)/Tn),0,st-1),f=lt(Math.floor((r.z+a-bn)/Tn),0,st-1);for(let u=d;u<=f;u++){const h=bn+(u+.5)*Tn;if(!(Math.abs(h-r.z)>=a))for(let m=l;m<=c;m++){const v=bn+(m+.5)*Tn;Math.abs(v-r.x)<o&&(t[u*st+m]=1)}}}return uh.set(n,{tick:n.tick,blocked:t}),t}function dh(n,e){const t=lt(Math.floor((n-bn)/Tn),0,st-1);return lt(Math.floor((e-bn)/Tn),0,st-1)*st+t}function fh(n,e){if(!n[e])return e;const t=e%st,i=Math.floor(e/st);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=t+o,l=i+r;if(a<0||l<0||a>=st||l>=st)continue;const c=l*st+a;if(!n[c])return c}return null}const gE=new Float32Array(st*st),xE=new Float32Array(st*st),vE=new Int32Array(st*st),_E=new Uint8Array(st*st);let ME=[];function SE(n,e,t){const i=mE(n),s=fh(i,dh(e.x,e.z)),r=fh(i,dh(t.x,t.z));if(s===null||r===null)return[];if(s===r)return[t];const o=gE.fill(1/0),a=xE.fill(1/0),l=vE.fill(-1),c=_E.fill(0),d=ME;d.length=0;const f=r%st,u=Math.floor(r/st),h=p=>{const S=Math.abs(p%st-f),M=Math.abs(Math.floor(p/st)-u);return Math.max(S,M)+.4142*Math.min(S,M)},m=p=>{d.push(p);let S=d.length-1;for(;S>0;){const M=S-1>>1;if(a[d[M]]<=a[d[S]])break;[d[M],d[S]]=[d[S],d[M]],S=M}},v=()=>{const p=d[0],S=d.pop();if(d.length){d[0]=S;let M=0;for(;;){const _=M*2+1,A=_+1;let R=M;if(_<d.length&&a[d[_]]<a[d[R]]&&(R=_),A<d.length&&a[d[A]]<a[d[R]]&&(R=A),R===M)break;[d[M],d[R]]=[d[R],d[M]],M=R}}return p};o[s]=0,a[s]=h(s),m(s);let g=0;for(;d.length&&g++<18e3;){const p=v();if(c[p])continue;if(c[p]=1,p===r){const _=[];for(let I=p;I!==-1;I=l[I])_.push(I);_.reverse();const A=_.map(I=>({x:bn+(I%st+.5)*Tn,z:bn+(Math.floor(I/st)+.5)*Tn})),R=[];let L=0;for(;L<A.length-1;){let I=L+1;const T=Math.min(A.length-1,L+12);for(let E=T;E>L;E--)if(Rs(n,A[L],A[E])){I=E;break}R.push(A[I]),L=I}return R}const S=p%st,M=Math.floor(p/st);for(let _=-1;_<=1;_++)for(let A=-1;A<=1;A++){if(A===0&&_===0)continue;const R=S+A,L=M+_;if(R<0||L<0||R>=st||L>=st)continue;const I=L*st+R;if(i[I]||c[I]||A!==0&&_!==0&&(i[M*st+R]||i[L*st+S]))continue;const T=A!==0&&_!==0?1.4142:1;o[p]+T>=o[I]||(l[I]=p,o[I]=o[p]+T,a[I]=o[I]+h(I),m(I))}}return[]}function yE(n,e,t,i,s,r){if((!t.path.length||n.tick-t.pathTick>15)&&Rs(n,e,i)){t.path=[],t.pathGoal=null,ch(n,e,i,s,r);return}for((!t.pathGoal||Rt(t.pathGoal,i)>4||n.tick-t.pathTick>120)&&(t.path=SE(n,e,i),t.pathGoal={x:i.x,z:i.z},t.pathTick=n.tick);t.path.length&&Rt(e,t.path[0])<2.5;)t.path.shift();ch(n,e,fE(n,e,e,t.path[0]??i),s,r)}function Cu(n,e){let t={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=n.rng.next()*Math.PI*2,r=45+n.rng.next()*65;if(t={x:lt(e.x+Math.sin(s)*r,-190,190),z:lt(e.z+Math.cos(s)*r,-190,190)},!Ym(n,t.x,t.z)&&Rs(n,e,t))break}return t}function EE(n,e){let t={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=n.rng.next()*Math.PI*2,r=18+n.rng.next()*22;if(t={x:lt(e.x+Math.sin(s)*r,-190,190),z:lt(e.z+Math.cos(s)*r,-190,190)},!Ym(n,t.x,t.z))break}return t}function TE(n){const e=n.kind==="pine",t=(e?1.5:n.grid.size.x*pe)/2+2.2,i=(e?1.5:n.grid.size.z*pe)/2+2.2,s=lt(Math.ceil(n.grid.size.x*pe/4),2,4),r=lt(Math.ceil(n.grid.size.z*pe/4),2,4),o=[];for(let a=0;a<=s;a++){const l=-t+2*t*a/s;o.push({x:n.x+l,z:n.z-i},{x:n.x+l,z:n.z+i})}for(let a=1;a<r;a++){const l=-i+2*i*a/r;o.push({x:n.x-t,z:n.z+l},{x:n.x+t,z:n.z+l})}return o.map(a=>({x:lt(a.x,-190,190),z:lt(a.z,-190,190)}))}function Km(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*pe/2+1.7,r=i.grid.size.z*pe/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function hh(n,e,t){return!As(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function bE(n,e,t){for(const[i,s]of n.brains){if(i===e.id||s.coverStructureId!==t)continue;const r=n.tanks.find(o=>o.id===i);if(r?.alive&&(n.mode!=="tdm"||r.team===e.team))return!0}return!1}function AE(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,l=1/0;for(const c of n.structures)if(!(!c.grid.cells.some(d=>d)||Rt(e,c)>55||bE(n,e,c.id)))for(const d of TE(c)){const f=Rt(e,d),u=Rt(t,d);if(f>45||u<i[0]-15||u>i[1]+15||Km(n,d,c.id)||!As(n,[d.x,1.2,d.z],[t.x,.45,t.z])||!hh(n,d,t))continue;const h=o.filter(v=>hh(n,d,v)).length,m=f+Math.abs(u-r)*.7-h*4;m<l&&(l=m,a={x:d.x,z:d.z,structureId:c.id})}return a}function RE(n,e,t){const s=Yi[e.kind].turretShotChance*(n.tanks.find(r=>r.id===t)?.human?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function ph(n,e,t){return n.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(Rt(e,t)*24)))}function CE(n){const{x:e,y:t,z:i}=n.grid.size;for(let s=0;s<t;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Vt(n.grid,o,s,r))return{x:n.x+(o-e/2+.5)*pe,z:n.z+(r-i/2+.5)*pe,y:(s+.5)*pe};return{x:n.x,z:n.z,y:1.2}}function wE(n,e){if(n.mode!=="tdm"||e.team<0||e.team>1)return null;const t=n.teamOrders.get(e.team);if(t?.order==="follow"){const l=n.tanks.find(c=>c.id===t.sourceId&&c.alive);if(l){const c=Wa(e)*1.4,d=9;return{x:lt(l.x-Math.sin(l.heading)*d+Math.cos(l.heading)*c,-190,190),z:lt(l.z-Math.cos(l.heading)*d-Math.sin(l.heading)*c,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(t?.order==="defend"){const l=n.bases.find(d=>d.team===e.team),c=l?n.captures.find(d=>d.baseTeam===l.team):void 0;if(l&&c&&c.stage<l.stages.length){const d=l.stages[c.stage];return{x:d.x,z:d.z+Wa(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=n.bases.find(l=>l.team!==e.team);if(!i)return null;const s=n.captures.find(l=>l.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=n.fences.find(l=>l.kind==="gate"&&l.passTeam===i.team);if(o&&Ci(n,o)){const l=[o.pylonA,o.pylonB].map(c=>n.structures.find(d=>d.id===c)).filter(c=>!!c&&c.grid.cells.some(Boolean));if(l.length){const c=l.sort((m,v)=>Rt(e,m)-Rt(e,v))[0],d=-c.x,f=-c.z,u=Math.hypot(d,f)||1,h=12;return{x:c.x+d/u*h,z:c.z+f/u*h,holdRadius:2.5,siegeId:c.id,aim:CE(c)}}}const a=Wa(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function mh(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function $m(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return Zs(n,e,t,i);e.nextThink=n.tick+Yi[e.kind].thinkTicks;const s=Rt(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Yi[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const f=n.rng.next()*Math.PI*2;let u={x:lt(t.x+Math.sin(f)*30,-190,190),z:lt(t.z+Math.cos(f)*30,-190,190)};for(let h=0;h<12&&(Km(n,u,-1)||!Rs(n,t,u));h++){const m=n.rng.next()*Math.PI*2;u={x:lt(t.x+Math.sin(m)*30,-190,190),z:lt(t.z+Math.cos(m)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:wE(n,t);const r=n.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=pE(n,t,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&n.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],Zs(n,e,t,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||Rt(t,e.patrolGoal)<8)&&(e.patrolGoal=Cu(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,Zs(n,e,t,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&RE(n,e,l.id);const u=Rt(t,l)/Im*(e.kind==="super"?.85:.65),h=l.x+Math.sin(l.heading)*l.speed*u,m=l.z+Math.cos(l.heading)*l.speed*u;return mh(e,h,m,e.aimY,e.aim?.35:1),e.debug.intent=[h,m,e.aimY],Zs(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=n.tick+ph(n,t,c),e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=Math.max(e.searchUntilTick,n.tick+ph(n,t,c)),(!e.investigateGoal||Rt(t,e.investigateGoal)<6)&&(e.investigateGoal=EE(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Cu(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],Zs(n,e,t,i)):(mh(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],Zs(n,e,t,i))}function PE(n,e){const t=n.awareness.get(e.id);return t?Gm(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function Zs(n,e,t,i){const s=LE(n,e,t,i);return e.lastThrottle=s.throttle,s}function LE(n,e,t,i){const s=Yi[e.kind];e.debug.leash=!1;const r=n.tanks.find(S=>S.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,l=Md(t.turret,"gun")===0,c=PE(n,t),d=c.length>1,f=n.threats.get(t.id),u=f!==void 0&&n.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let h=null,m=0;const v=n.mode==="tdm"?n.teamOrders.get(t.team)?.order:void 0,g=(v==="follow"||v==="defend")&&e.mode==="engage"?e.objective:null,p=!!g&&Rt(t,g)>(v==="follow"?20:18);if(e.debug.leash=p,l)h=e.aim??e.investigateGoal??e.patrolGoal,m=1;else if(e.avoidGoal)h=e.avoidGoal,m=.8,Rt(t,h)<3&&(e.avoidGoal=null);else if(p&&g)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,h=g,m=.95;else if(d){if(e.fleeGoal=null,h=null,i.throttle=-.8,r){const S=Vi(ro(t,r)-t.heading);i.turn=Math.abs(S)>1.2?lt(S*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,h=Rt(t,e.objective)<=e.objective.holdRadius?null:e.objective,m=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||Rt(t,e.patrolGoal)<8)&&(e.patrolGoal=Cu(n,t)),h=e.patrolGoal,m=.85;else if(e.mode==="investigate")e.fleeGoal=null,h=e.investigateGoal,m=.95;else if(e.mode==="reposition")e.fleeGoal=null,h=e.reposition,m=.75,h&&Rt(t,h)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const S=Rt(t,r);if(e.coverStructureId!==null&&!n.structures.some(_=>_.id===e.coverStructureId&&_.grid.cells.some(A=>A))||n.tick>=e.nextCoverSeekTick){const _=AE(n,t,r,s.range,c);e.coverGoal=_?{x:_.x,z:_.z}:null,e.coverStructureId=_?.structureId??null,e.nextCoverSeekTick=n.tick+(u?45:90)}if(u&&S<s.range[1]+20&&(!e.coverGoal||Rt(t,e.coverGoal)>18))h=null,i.throttle=-.8,i.turn=0;else if(S<s.range[0])e.coverGoal=null,h=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&Rt(t,e.coverGoal)<3)h=e.coverGoal,m=0;else if(e.coverGoal)h=e.coverGoal,m=.55;else if(S>s.range[1])e.coverGoal=null,h=r,m=.95;else if(e.coverGoal)h=e.coverGoal,m=.45;else{e.orbitAngle===null&&(e.orbitAngle=ro(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const _=(s.range[0]+s.range[1])/2;h={x:lt(r.x+Math.sin(e.orbitAngle)*_,-190,190),z:lt(r.z+Math.cos(e.orbitAngle)*_,-190,190)},m=u?.5:.35}}if(h&&yE(n,t,e,h,m,i),l||e.mode==="patrol"&&(i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,!a))return i;if(e.aim){const S=Vi(ro(t,e.aim)-t.heading),M=Vi(S-t.turretYaw);i.turretYaw=Math.abs(M)<.015?0:lt(M*3,-1,1);const _=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),A=t.turretPivot.y+pe,R=Math.atan2(e.aim.y-A,_);i.gunPitch=lt((R-t.gunPitch)*3,-1,1);const L=s.range[1]+(e.kind==="turret"?0:40),I=!!r&&e.debug.los&&As(n,[t.x,1.2,t.z],[r.x,1.2,r.z]);let T=!1;if(a&&o){const E=t.x-o.x,z=t.z-o.z,O=Math.hypot(E,z)||1,Y=[o.x+E/O*1.2,o.y,o.z+z/O*1.2];T=As(n,[t.x,1.2,t.z],Y)}if((I||T)&&Math.abs(M)<.1&&_<L&&t.cooldown===0){const E=1+_/100+(r?r.speed*Math.abs(Math.sin(r.heading-ro(t,r)))/10:0),z=e.shotsAtContact===0?2:1,O=a?s.err*.2:s.err*E*z;e.debug.err=O,t.turretYaw+=(n.rng.next()-.5)*2*O,i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function DE(n=ll){return{state:"dormant",untilTick:n-Fm,nextBomb:0,bombsLeft:0}}function IE(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<n.matchTicks-Fm))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:Hm,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function zE(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:$1+n.rng.next()*2,markerRadius:Hm,untilTick:n.tick+Z1}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(Bt(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(Bt(n.nextId++,"rocks",s,r))}}const gh=3,xh=4,po={slow:100,missile:250,super:500,bomber:1e3,block:5},Zm=7200,vh=90,kE=4,UE=1200,NE=3e3,_h=280,Mh=240,FE=.45,va=1/60,_a={player:2,light:1,super:6,bomber:5},wi=(n,e,t)=>n<e?e:n>t?t:n,wr=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function wu(n,e,t){const i=wi(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return wr([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function jm(n){const e=n.tanks.filter(t=>t.human&&t.alive);return e.length<=1?e[0]??n.tanks.find(t=>t.human):e[Math.floor(n.rng.next()*e.length)]}function HE(n,e){for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=wi(e.x+Math.sin(s)*r,-190,190),a=wi(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of n.structures){if(!c.grid.cells.some(u=>u))continue;const d=c.grid.size.x*pe/2+5,f=c.grid.size.z*pe/2+5;if(Math.abs(o-c.x)<d&&Math.abs(a-c.z)<f){l=!1;break}}if(l&&n.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function sr(n,e,t=1,i){const s=jm(n)??n.tanks[0];let r;if(n.mode==="tdm")r=Wm(n,t);else if(n.ffaEdgeSpawns)r=qm(n);else{const c=HE(n,s);r={...c,heading:Math.atan2(s.x-c.x,s.z-c.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=yd(n.nextId++,e,r.x,r.z,o,t);a.spawnTick=n.tick,n.tanks.push(a);const l=Rl(e);if(l.nextThink=a.id*13%Yi[e].thinkTicks,n.brains.set(a.id,l),e==="slow"){const c=["scanner","mines","shield"][(a.id-1)%3];n.abilities.set(a.id,Cr(c))}else e==="super"&&n.abilities.set(a.id,Cr("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),n.nextSuperVolleyTick=n.tick+480)}function OE(n){const e=n.tanks.filter(s=>!s.human&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function BE(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.human?_a.player:i==="super"?_a.super:_a.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:_a.bomber,pos:[...n.bomber.pos]}),e}function GE(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function bd(n,e={}){const t=BE(n);if(!t.length&&!e.target)return;const i=t.filter(p=>p.kind==="tank"&&n.tanks.find(S=>S.id===p.id)?.human===!0),s=i.length?i[Math.floor(n.rng.next()*i.length)]:void 0,r=e.target??(s&&n.rng.next()<.55?s:GE(n,t)),o=n.rng.next()*Math.PI*2,a=e.small?20+n.rng.next()*4:18+n.rng.next()*6,l=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,c=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[wi(c.x+Math.sin(o)*l,-250,250),a,wi(c.z+Math.cos(o)*l,-250,250)],f=e.small?!0:n.rng.next()<.6,u=e.speed??[14,18],h=u[0]+n.rng.next()*(u[1]-u[0]),m=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),v=wi(Math.ceil(m/h*60*1.6)+240,UE,NE),g=n.nextId++;n.missiles.push({id:g,pos:d,dir:wr([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:h,age:0,maxAge:v,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&n.tanks.find(p=>p.id===r.id)?.human&&n.events.push({kind:"missileLock",id:g,pos:d,targetId:r.id})}function Sh(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)bd(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function yh(n,e){return n.tanks.filter(t=>t.alive&&!t.human&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function VE(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<gh;t++)sr(n,"slow",0);for(let t=0;t<xh;t++)sr(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;yh(n,0)<gh&&n.tick>=n.aiRespawnTick[0]&&(sr(n,"slow",0),n.aiRespawnTick[0]=n.tick+90,e=!0),yh(n,1)<xh&&n.tick>=n.aiRespawnTick[1]&&(sr(n,"slow",1),n.aiRespawnTick[1]=n.tick+90,e=!0),e&&(n.nextSpawnTick=n.tick+90)}function WE(n){if(n.mode==="tdm"){VE(n),Th(n),Eh(n),bh(n),Ah(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<kE&&n.tick>=n.nextSpawnTick&&n.tick>=n.aiRespawnTick[1];)sr(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(sr(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),OE(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(bd(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=jm(n)??n.tanks.find(m=>m.alive)??n.tanks[0],a=o.x,l=o.z,d=Math.hypot(a,l)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,l),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,h=o.z-f[2]*205;n.bomber={id:n.nextId++,pos:[u,15,h],dir:f,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+Zm,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[u,15,h]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?Sh(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?Sh(n,o):n.nextSuperVolleyTick=n.tick+120}}Th(n),Eh(n),bh(n),Ah(n)}function XE(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function Pu(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=wi(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function qE(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?Nr(i,[0,pe,i.turret.size.z/2*pe+.15]):null}function YE(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||t.pointDefense!==!0||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function KE(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/Mh,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=wr([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=c[0]*d*.9,r[1]+=d*.35,r[2]+=c[2]*d*.9}const l=wr([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:l,speed:Mh,life:FE,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function $E(n,e){if(YE(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=qE(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){KE(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function Eh(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=va;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*va,e.pos[1]+=e.dir[1]*e.speed*va,e.pos[2]+=e.dir[2]*e.speed*va,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&Pu(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function ZE(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of n.structures){if(!l.grid.cells.some(f=>f))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],d=Ao(l.grid,c,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function Th(n){for(const e of n.missiles){if(!e.alive||(e.age++,$E(n,e),!e.alive))continue;const t=XE(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=wr([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=wu(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=wr([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=wu(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=ZE(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&Pu([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&Pu(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>_h||Math.abs(e.pos[2])>_h)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function bh(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+vh,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:n.tick}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+X1};if(e.playerControlled){const i=n.bomberCommand??Bi(),s=Math.atan2(e.dir[0],e.dir[2])+wi(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*wi(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(vh/60);n.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks.find(s=>s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=wu(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function Ah(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor",r=t.kind==="artillery";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i||r?t.radius:s?4:t.radius,damage:i?Y1:r?K1:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:t.ownerId??null}),(t.kind==="volcano"||t.kind==="meteor")&&zE(n,t.x,t.z,t.kind)}}}const jE={missile:3,supertank:5,bomber:7,artillery:9};function Rh(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const Ch=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],JE=()=>({n:!1,e:!1,s:!1,w:!1}),QE=n=>(n.n?1:0)+(n.e?1:0)+(n.s?1:0)+(n.w?1:0);function Jm(n=7,e=334542){if(n<2)throw new Error("maze needs at least 2 cells per side");const t=Em(e),i=Array.from({length:n*n},JE),s=(l,c)=>c*n+l,r=(l,c)=>l>=0&&c>=0&&l<n&&c<n,o=new Uint8Array(n*n),a=[s(0,0)];for(o[0]=1;a.length;){const l=a[a.length-1],c=l%n,d=Math.floor(l/n),f=Ch.filter(m=>r(c+m.dc,d+m.dr)&&!o[s(c+m.dc,d+m.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(t.next()*f.length)],h=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[h][u.to]=!0,o[h]=1,a.push(h)}for(;;){const l=i.findIndex(m=>QE(m)<=1);if(l<0)break;const c=l%n,d=Math.floor(l/n),f=Ch.filter(m=>r(c+m.dc,d+m.dr)&&!i[l][m.from]);if(!f.length)break;const u=f[Math.floor(t.next()*f.length)],h=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[h][u.to]=!0}return{n,cells:i}}const Ad=Jm(7),eT=Jm(7,1217),tT=()=>Lm.map(n=>({kind:n.kind,x:n.x,z:n.z})),nT=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Cl=18,Qm=30,wl=Ad.n,e0=wl*Cl/2,iT=wl*Qm/2,t0=(n,e=Cl)=>(n-(wl-1)/2)*e,sT=(n,e=Cl)=>(n+.5-(wl-1)/2)*e,Lu=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],rT=[{side:"w",index:3},{side:"e",index:3}],wh=n=>{const e=Ad.n-1;return n.side==="w"?{c:0,r:n.index}:n.side==="e"?{c:e,r:n.index}:n.side==="s"?{c:n.index,r:0}:{c:n.index,r:e}},oT=n=>{const e=e0+12,t=t0(n.index);return n.side==="w"?{x:-e,z:t,heading:Math.PI/2}:n.side==="e"?{x:e,z:t,heading:-Math.PI/2}:n.side==="s"?{x:t,z:-e,heading:0}:{x:t,z:e,heading:Math.PI}},aT=Lu.map(oT),Ph=n=>{const e=[],t=(m,v,g)=>{e.push({kind:m,x:v,z:g,indestructible:!0})},i=n==="ffa"?Ad:eT,s=i.n,r=n==="ffa"?Cl:Qm,o=n==="ffa"?e0:iT,a=n==="ffa"?"mazeWallX":"mazeWallX30",l=n==="ffa"?"mazeWallZ":"mazeWallZ30",c=m=>t0(m,r),d=m=>sT(m,r),f=n==="ffa"?Lu:rT,u=new Set(f.map(m=>{const{c:v,r:g}=wh(m);return`${v},${g}`})),h=(m,v)=>u.has(`${m},${v}`);for(let m=0;m<s;m++)for(let v=0;v<s;v++){const g=i.cells[m*s+v];v<s-1&&!g.e&&t(l,d(v),c(m)),m<s-1&&!g.n&&t(a,c(v),d(m)),v===0&&!g.w&&!h(v,m)&&t(l,-o,c(m)),v===s-1&&!g.e&&!h(v,m)&&t(l,o,c(m)),m===0&&!g.s&&!h(v,m)&&t(a,c(v),-o),m===s-1&&!g.n&&!h(v,m)&&t(a,c(v),o)}if(n==="ffa")for(const m of Lu){const{c:v,r:g}=wh(m);if(m.side==="w"||m.side==="e"){const p=m.side==="w"?-1:1,S=c(g);t(a,p*(o+9),S-9),t(a,p*(o+9),S+9),t(l,p*(o+18),S)}else{const p=m.side==="s"?-1:1,S=c(v);t(l,S-9,p*(o+9)),t(l,S+9,p*(o+9)),t(a,S,p*(o+18))}}else for(const m of[-1,1])t(a,m*(o+15),-12),t(a,m*(o+15),12);return e},lT=()=>{const n=[];for(let e=-60;e<=60;e+=30)for(let t=-60;t<=60;t+=30)e===0&&t===0||n.push({kind:"pine",x:e,z:t});for(const e of[-150,150])for(const t of[-150,150])n.push({kind:"pine",x:e,z:t});return n},cl={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...tT(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:lT(),fences:[nT(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},maze:{id:"maze",label:"MAZE",placements:Ph("ffa"),tdmPlacements:Ph("tdm"),fences:[],sky:{storm:!1,meteors:!1,volcano:!1},spawns:aT}},Rd=["classic","battleground","maze"],cT=420,uT=9e3;function dT(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+cT,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+uT+Math.floor(n.rng.next()*3e3)}}const Xa=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],_c=Xa.map(n=>({...n,x:-n.x})),fT=[{team:0,x:Xa[0].x,z:0,radius:Xa[0].radius,stages:Xa,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:_c[0].x,z:0,radius:_c[0].radius,stages:_c,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],n0=60,ln=1/n0,Lh=30,Mc=4;function hT(n,e,t,i=3){for(const s of n.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*pe/2+i,o=s.grid.size.z*pe/2+i;if(Math.abs(e-s.x)<r&&Math.abs(t-s.z)<o)return!0}return!1}function pT(n){for(const t of n.bases){const i=t.team===0?-1:1,s=-i,r=t.stages,o=r[0],a=r[r.length-1],l=12,c=36,d=a.x+i*12,f=a.x-i*12;for(let p=-30;p<=30;p+=12)n.structures.push(Bt(n.nextId++,"baseWallZ",d,p));for(const p of[-c,c])for(const S of[6,18])n.structures.push(Bt(n.nextId++,"baseWallX",d+s*S,p));for(const p of[-30,-18,18,30])n.structures.push(Bt(n.nextId++,"baseWallZ",f,p));for(const p of[-l,l])for(const S of[6,18,30,42])n.structures.push(Bt(n.nextId++,"baseWallX",f+s*S,p));const u=o.x-i*16,h=Bt(n.nextId++,"pylon",u,-l),m=Bt(n.nextId++,"pylon",u,l);n.structures.push(h,m),n.fences.push({id:n.nextId++,ax:u,az:-l,bx:u,bz:l,pylonA:h.id,pylonB:m.id,height:3,kind:"gate",charges:300,passTeam:t.team});const v=(p,S,M)=>{const _=n.nextId++,A=Pm(_,t.team,S,M,s*Math.PI/2);A.defenseStage=p,A.defenseBaseTeam=t.team,A.dormant=p>0,n.tanks.push(A);const R=Rl("turret");R.nextThink=_*7%Yi.turret.thinkTicks,n.brains.set(_,R)},g=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let p=0;p<g.length;p++)for(const S of g[p])v(p,S.x,S.z);for(let p=0;p<r.length;p++){const S=r[p];if(S.drones<=0)continue;const M=S.x+i*9.5,_=S.z;for(let A=0;A<S.drones;A++){const R=(A+.5)/Math.max(1,S.drones)*Math.PI*2;n.drones.push({id:n.nextId++,team:t.team,baseTeam:t.team,stage:p,x:M+i*Math.sin(R)*.7,y:1.2,z:_+Math.cos(R)*.7,dirX:i*Math.sin(R),dirZ:Math.cos(R),hp:3,alive:!0,active:!1,cooldown:0,angle:R*i,orbitDir:A%2===0?1:-1,targetId:null})}}}}const mT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],gT=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],xT=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],vT=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],_T=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],MT=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],i0=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],s0=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],ST=[...i0,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],yT=[...s0,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function ET(n,e,t){const i=e==="battleground",s=i&&t==="ffa",r=!i&&t==="ffa",o=e==="classic"&&t==="tdm",a=s?ST:i?i0:o?_T:r?xT:mT,l=s?yT:i?s0:o?MT:r?vT:gT,c=i?5:4,d=(f,u,h)=>t!=="ffa"||Xm.every(m=>Math.hypot(f-m.x,u-m.z)>h);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<c;u++){const h=u/c*Math.PI*2;n.mines.push({id:n.nextId++,owner:-1,x:f.x+Math.sin(h)*2.2,z:f.z+Math.cos(h)*2.2,armedTick:0,untilTick:ll+600,armed:!0})}for(const f of l)d(f.x,f.z,28)&&n.caltrops.push({id:n.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:ll+600})}function TT(n){const e=n.bases;for(let t=0;t<28;t++)for(let i=0;i<40;i++){const s=(n.rng.next()*2-1)*185,r=(n.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,l=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<l&&Math.abs(r)<44})&&!n.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!hT(n,s,r,3)){n.structures.push(Bt(n.nextId++,"pine",s,r));break}}}function Sc(n,e="classic",t="mines",i="ffa",s={}){const r=cl[e],o=Math.max(60,Math.floor(s.matchTicks??ll)),a=r.spawns??Xm.map(A=>({x:A.x,z:A.z,heading:Math.atan2(-A.x,-A.z)})),l=Math.max(1,Math.min(a.length,Math.floor(s.humanCount??1))),c=l>1,d=i==="tdm"&&e==="classic",f=i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||c),u=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,h=d?u.filter(A=>A.kind==="pine"):u,m=i==="tdm"?fT.map(A=>({...A})):[],v=m[0],g=a[0],p=v?v.spawnX:f?g.x:0,S=v?v.spawnZ:f?g.z:0,M=v?Math.atan2(v.stages[0].x-v.spawnX,v.stages[0].z-v.spawnZ):f?g.heading:0,_={seed:n,mapId:e,matchTicks:o,spawns:a,teamOrders:new Map,mode:i,tick:0,rng:Em(n),arenaHalf:200,ffaEdgeSpawns:f,tanks:Array.from({length:l},(A,R)=>{if(i==="tdm"){if(l===1)return ir(0,p,S,M,0,!0);const I=R%2,T=m[I],E=Math.floor(R/2),z=Math.max(-195,Math.min(195,T.spawnX+(I===0?-1:1)*E*5)),O=T.spawnZ+(E===0?0:(E%2===0?1:-1)*Math.ceil(E/2)*5);return ir(R,z,O,I===0?Math.PI/2:-Math.PI/2,I,!0)}if(R===0)return ir(0,p,S,M,0,!0);const L=a[R];return ir(R,L.x,L.z,L.heading,0,!0)}),players:new Map,multiplayer:c,bases:m,structures:h.map((A,R)=>Bt(100+R,A.kind,A.x,A.z,void 0,A.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:l},(A,R)=>[R,Cr(t)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:d?[]:r.fences.map(A=>({...A})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:DE(o),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:Rh(),captures:m.map(A=>({baseTeam:A.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:Zm,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const A of _.tanks)A.human&&_.players.set(A.id,{tankId:A.id,human:!0,score:0,lives:3,streak:0,powerups:A.id===0?_.powerups:Rh(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&pT(_),s.denseForest&&e==="classic"&&TT(_),e!=="maze"&&(d||e==="battleground"||i==="ffa"&&f)&&ET(_,e,i),_}function ul(n,e){return e==null?!1:n.tanks.find(t=>t.id===e)?.human===!0}function bT(n,e,t){return n.mode==="ffa"?e.id!==t.id:e.team!==t.team}function mr(n,e){return e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id}function r0(n,e){return e===0?n.powerups:n.players.get(e)?.powerups}function o0(n,e){return e===0?n.playerStreak:n.players.get(e)?.streak??0}function a0(n,e,t){const i=n.players.get(e);i&&(i.streak=t),e===0&&(n.playerStreak=t)}function AT(n,e){return e===0?n.score:n.players.get(e)?.score??0}function Du(n,e,t){const i=n.players.get(e);i&&(i.score+=t),e===0&&(n.score+=t)}function RT(n,e){return e===0?n.lives:n.players.get(e)?.lives??0}function CT(n,e,t){const i=n.players.get(e);i&&(i.lives=t),e===0&&(n.lives=t)}function wT(n,e){return e===0?n.respawnTick:n.players.get(e)?.respawnTick??0}function Iu(n,e,t){const i=n.players.get(e);i&&(i.respawnTick=t),e===0&&(n.respawnTick=t)}function Dh(n,e){return e===0?n.nextLifeAt:n.players.get(e)?.nextLifeAt??1e4}function PT(n,e,t){const i=n.players.get(e);i&&(i.nextLifeAt=t),e===0&&(n.nextLifeAt=t)}function qa(n,e){return e===0?n.artilleryAim:n.players.get(e)?.artilleryAim??null}function dl(n,e,t){const i=n.players.get(e);i&&(i.artilleryAim=t),e===0&&(n.artilleryAim=t)}function Ih(n,e){return e===0?n.artilleryWatchUntil:n.players.get(e)?.artilleryWatchUntil??0}function l0(n,e,t){const i=n.players.get(e);i&&(i.artilleryWatchUntil=t),e===0&&(n.artilleryWatchUntil=t)}function LT(n,e,t,i,s){const r=n.bounds;if(r.r=Math.hypot(e.size.x*pe/2,e.size.y*pe/2,e.size.z*pe/2)+pe/2,r.cy=e.size.y*pe/2,s)r.cx=s.x,r.cz=s.z;else if(i==="turret"&&t){const o=Nr(t,[0,0,0]);r.cx=o[0],r.cy=o[1],r.cz=o[2]}else r.cx=t.x,r.cz=t.z}const zh=new WeakMap;function Cd(n){const e=zh.get(n);if(e&&e.tick===n.tick&&e.structureCount===n.structures.length)return e.ctxs;const t=e?.ctxs??[];let i=0;const s=(r,o,a,l)=>{let c=t[i];c||(c={g:r,bounds:{cx:0,cy:0,cz:0,r:0}},t[i]=c),c.g=r,c.tank=o,c.part=a,c.structure=l,LT(c,r,o,a,l),i++};for(const r of n.structures)s(r.grid,void 0,void 0,r);for(const r of n.tanks)r.alive&&(s(r.hull,r,"hull"),s(r.turret,r,"turret"));return t.length=i,zh.set(n,{tick:n.tick,structureCount:n.structures.length,ctxs:t}),t}function DT(n,e,t,i,s,r,o){const a=i-n,l=s-e,c=r-t,d=n-o.cx,f=e-o.cy,u=t-o.cz,h=a*a+l*l+c*c;let m=h>1e-9?-(d*a+f*l+u*c)/h:0;m=m<0?0:m>1?1:m;const v=d+a*m,g=f+l*m,p=u+c*m;return v*v+g*g+p*p<=o.r*o.r}function IT(n,e){return[(e[0]-n.size.x/2+.5)*pe,(e[1]+.5)*pe,(e[2]-n.size.z/2+.5)*pe]}function No(n,e){const t=IT(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?Nr(n.tank,t):Rm(n.tank,t)}const oo=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],c0=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Ya=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],zT=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function u0(n){return n.tank?"metal":n.structure?.kind==="pine"?"wood":"stone"}function kT(n){return n.tank?"tank":n.structure?"structure":"ground"}function wd(n,e,t,i,s,r="shell"){const o=Vt(e.g,t[0],t[1],t[2]);if(!o)return;const a=No(e,t);bs(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),Ed(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s,material:u0(e)}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:km,damage:Um,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[t[0]+l[0],t[1]+l[1],t[2]+l[2]],d=Vt(e.g,c[0],c[1],c[2]);d&&(d.hp-=V1*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),d.hp<=0&&wd(n,e,c,i,s,r))}}function Fo(n,e,t,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&mr(n,e.tank))return;const a=Vt(e.g,t[0],t[1],t[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),Ed(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&wd(n,e,t,s,r,o))}function kh(n,e,t,i,s,r,o){const a=t-n,l=i-e,c=a*a+l*l,d=c>1e-9?Math.max(0,Math.min(1,((s-n)*a+(r-e)*l)/c)):1,f=n+a*d,u=e+l*d;return Math.hypot(s-f,r-u)<=o}function UT(n,e){const t=Im*ln,i=Cd(n);for(const r of n.shells){if(!r.alive||r.spawnedTick===n.tick)continue;let o=1/0,a=null;for(const m of n.fences){if(!Ci(n,m)||m.owner===r.owner||m.passTeam!==void 0&&n.tanks.find(p=>p.id===r.owner)?.team===m.passTeam)continue;const v=cE(m,r.pos,r.dir,t);v!==null&&v<o&&(o=v,a=m)}const l=r.pos[0]+r.dir[0]*t,c=r.pos[2]+r.dir[2]*t;let d=!1;if(r.pos[1]<1.5)for(let m=0;m<n.mines.length;m++){const v=n.mines[m];if(kh(r.pos[0],r.pos[2],l,c,v.x,v.z,.85)){n.mines.splice(m,1),n.pendingExplosions.push({pos:[v.x,.4,v.z],radius:Mm,damage:Sm,source:"mine",by:v.owner<0?null:v.owner}),r.alive=!1,n.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(!d&&r.pos[1]<.9)for(let m=0;m<n.caltrops.length;m++){const v=n.caltrops[m];if(kh(r.pos[0],r.pos[2],l,c,v.x,v.z,v.radius)){n.caltrops.splice(m,1),n.pendingExplosions.push({pos:[v.x,.4,v.z],radius:3,damage:6,source:"caltrops",by:v.owner<0?null:v.owner}),r.alive=!1,n.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(d)continue;const f=[],u=r.pos[1]+r.dir[1]*t;for(const m of i){if(m.tank&&m.tank.id===r.owner||m.bounds&&!DT(r.pos[0],r.pos[1],r.pos[2],l,u,c,m.bounds))continue;let v,g;if(m.structure)v=[r.pos[0]-m.structure.x,r.pos[1],r.pos[2]-m.structure.z],g=r.dir;else{const p=m.part==="turret"?Cm:Al;v=p(m.tank,r.pos),g=c0(p(m.tank,oo(r.pos,r.dir)),v)}for(const p of Ao(m.g,v,g,t))f.push({t:p.t,ctx:m,cell:p.cell})}if(f.sort((m,v)=>m.t-v.t),r.hitTanks||(r.hitTanks=[]),o!==1/0&&a&&(!f.length||o<=f[0].t)&&a){r.pos=oo(r.pos,Ya(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,n.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}for(const m of f){if(!r.alive||a&&Ci(n,a)&&m.t>=o)break;const v=Vt(m.ctx.g,m.cell[0],m.cell[1],m.cell[2]);if(!v)continue;const g=No(m.ctx,m.cell);if(m.ctx.tank&&(n.lastHitBy.set(m.ctx.tank.id,r.owner),n.lastHitSource.set(m.ctx.tank.id,"shell"),r.hitTanks.includes(m.ctx.tank.id)||(r.hitTanks.push(m.ctx.tank.id),n.events.push({kind:"tankHit",id:m.ctx.tank.id,pos:g,by:r.owner}))),m.ctx.structure?.indestructible){r.alive=!1,n.events.push({kind:"shellImpact",pos:g,surface:"structure"});break}const p=q1[v.type];if(r.budget<p){Fo(n,m.ctx,m.cell,1,e,r.owner),r.alive=!1,n.events.push({kind:"shellImpact",pos:g,surface:kT(m.ctx)});break}r.budget-=p,wd(n,m.ctx,m.cell,e,r.owner)}if(r.alive){if(o!==1/0&&a&&Ci(n,a)&&o<t){r.pos=oo(r.pos,Ya(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,n.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}r.pos=oo(r.pos,Ya(r.dir,t)),r.pos[1]<0?(r.alive=!1,n.events.push({kind:"shellImpact",pos:[r.pos[0],0,r.pos[2]],surface:"ground"})):(Math.abs(r.pos[0])>n.arenaHalf||Math.abs(r.pos[2])>n.arenaHalf)&&(r.alive=!1)}}let s=0;for(const r of n.shells)r.alive&&(n.shells[s++]=r);n.shells.length=s}function NT(n,e){const t=Cd(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t)if(!(s.tank&&!s.tank.alive)){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Vt(s.g,a,o,r))continue;const l=[a,o,r];zT(No(s,l),i.pos)<=i.radius&&Fo(n,s,l,i.damage,e,i.by??null,i.source)}}}}function mo(n,e,t,i){if(!t.length)return;const s=t.map(a=>No(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+W1,cells:t.map((a,l)=>({off:c0(s[l],r),type:i[l]??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id,pos:[...r],material:u0(e)})}function FT(n,e){const t=new Set,i=Cd(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=[],l=Dm(s,o);if(l.length===0){const c=Ga(s,[],a,Va);if(mo(n,r,c,a),r.tank&&r.part==="hull"){r.tank.alive=!1;const d=n.lastHitBy.get(r.tank.id)??null,f=d===null?void 0:n.tanks.find(h=>h.id===d);if(n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:d,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),n.mode==="tdm"&&f&&f.team!==r.tank.team&&(n.teamScores[f.team]+=1),d!==null&&ul(n,d)&&f&&bT(n,f,r.tank)&&(m0(n,d),!r.tank.human)){const h=n.brains.get(r.tank.id);Du(n,d,h?.kind==="super"?po.super:po.slow)}r.tank.human?x0(n,r.tank):g0(n,r.tank);const u=i.find(h=>h.tank===r.tank&&h.part==="turret");if(u&&!t.has(u.g)){t.add(u.g);const h=[],m=Ga(u.g,[],h,Va);mo(n,u,m,h)}}}else{const c=Ga(s,l,a,Va);c.length&&mo(n,r,c,a)}}}function HT(n,e){for(const t of n.tanks)if(t.alive){if(t.selfDestructTick===null){if(Md(t.turret,"gun")>0)continue;t.selfDestructTick=n.tick+Om,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(!(n.tick<t.selfDestructTick)){n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:Q1,damage:eE,source:"selfDestruct"});for(const[i,s]of[[t.hull,"hull"],[t.turret,"turret"]]){const r={g:i,tank:t,part:s},o=[],a=Ga(i,[],o,Va);mo(n,r,a,o),e.set(i,r)}t.alive=!1,n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),t.human?x0(n,t):g0(n,t)}}}function OT(n){let e=0,t=!1;for(let i=0;i<n.chunks.length;i++){const s=n.chunks[i];if(s.vel[1]-=9.8*ln,s.pos=oo(s.pos,Ya(s.vel,ln)),s.angle+=s.spin*ln,s.pos[1]>.2&&n.tick<s.settleTick){n.chunks[e++]=s;continue}t=!0;for(const r of s.cells)n.rubble.push({x:s.pos[0]+r.off[0],z:s.pos[2]+r.off[2],type:r.type,born:n.tick})}if(t){for(n.chunks.length=e;n.rubble.length>Nm;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function d0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.filter(s=>s.owner>=0).length>=12)return;t.charges--,t.cooldownUntil=n.tick+_m;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+Gy,untilTick:n.tick+Vy,armed:!1})}function BT(n){if(n.tick%60===0)for(const e of n.tanks){if(e.human||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i)continue;if(t.id==="scanner"){if(n.structures.some(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||n.tick%600!==0)continue;h0(n,e);continue}if(i.targetId===null)continue;const s=n.tanks.find(l=>l.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=n.threats.get(e.id),a=o!==void 0&&n.tick-o.tick<120;if(t.id==="shield"){if(!a&&i.mode!=="engage")continue;p0(n,e)}else if(t.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;f0(n,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;d0(n,e)}}}function f0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+ym;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:qy,untilTick:n.tick+Yy})}function h0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||t.charges<=0||n.tick<t.cooldownUntil||n.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;t.charges--,t.cooldownUntil=n.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=Bt(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+Jy,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function p0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||t.charges<=0||n.tick<t.cooldownUntil)return;t.charges--,t.cooldownUntil=n.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*nh)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*nh)),o=s1/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+l)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-l));n.fences.push({id:n.nextId++,ax:c,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:r1,owner:e.id,kind:"shield",charges:n1,untilTick:n.tick+i1})}function Ma(n,e,t){const i=r0(n,e);if(!i||i[t])return;const s=o0(n,e);s===jE[t]&&(t==="artillery"&&n.artilleryUsed||(i[t]=!0,n.events.push({kind:"powerupEarned",powerup:t,streak:s,owner:e})))}function m0(n,e){const t=n.players.get(e);t&&(t.kills++,a0(n,e,o0(n,e)+1),Ma(n,e,"missile"),Ma(n,e,"supertank"),Ma(n,e,"bomber"),Ma(n,e,"artillery"))}function g0(n,e){e.team<0||e.team>1||e.stationary||n.brains.get(e.id)?.kind==="slow"&&(n.aiDeaths[e.team]++,n.aiRespawnTick[e.team]=Math.max(n.aiRespawnTick[e.team],n.tick+Au(n.aiDeaths[e.team])))}function x0(n,e){const t=n.players.get(e.id);if(!t)return;if(t.deaths++,a0(n,e.id,0),dl(n,e.id,null),l0(n,e.id,0),n.mode==="tdm"||n.multiplayer){Iu(n,e.id,n.tick+Au(t.deaths));return}const i=RT(n,e.id)-1;CT(n,e.id,i),i<=0?n.phase="over":Iu(n,e.id,n.tick+Au(t.deaths))}function GT(n,e,t){const i=r0(n,e.id);if(!i||!i[t]||!e.alive)return!1;if(t==="artillery")return n.artilleryUsed||qa(n,e.id)?!1:(n.artilleryUsed=!0,i.artillery=!1,dl(n,e.id,{x:e.x,z:e.z}),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=n.tanks.filter(o=>o.alive&&o.id!==e.id&&(n.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(t==="missile"){if(!r)return!1;bd(n,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(t==="supertank"){const o=yd(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=n.tanks.findIndex(l=>l.id===e.id);a>=0&&(n.tanks[a]=o),n.abilities.set(e.id,Cr(n.abilities.get(e.id)?.id??"mines"))}else{if(n.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),l=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));n.bomber={id:n.nextId++,pos:[a,22,l],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:n.tick+1500}}return i[t]=!1,n.events.push({kind:"powerupUsed",powerup:t,owner:e.id}),!0}function VT(n,e,t,i){const s=n.arenaHalf-(Ss+Ro),r=Math.max(-s,Math.min(s,t)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<vc;a++){const l=a/vc*Math.PI*2,c=r+Math.sin(l)*Ss,d=o+Math.cos(l)*Ss;n.telegraphs.push({x:c,z:d,impactTick:n.tick+rh+a*oh,radius:Ro,kind:"artillery",ownerId:e}),n.events.push({kind:"bombTelegraph",pos:[c,0,d]})}l0(n,e,n.tick+rh+oh*(vc-1)+30),n.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function WT(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const s of n.caltrops){if(n.tick>=s.untilTick)continue;const r=n.tanks.find(o=>o.id===s.owner);for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-s.x,o.z-s.z)>s.radius||n.mode==="tdm"&&r&&o.team===r.team||(o.speed*=Zy,!t))continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let d=0;d<o.hull.size.x;d++)Vt(o.hull,d,c,l)?.type==="tread"&&a.push([d,c,l]);if(a.length)for(let l=0;l<$y&&a.length;l++){const c=a.splice(Math.floor(n.rng.next()*a.length),1)[0];Fo(n,{g:o.hull,tank:o,part:"hull"},c,Ky,e,s.owner<0?null:s.owner,"caltrops")}}}let i=0;for(const s of n.caltrops)n.tick<s.untilTick&&(n.caltrops[i++]=s);n.caltrops.length=i}function XT(n){let e=0;for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!fs(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=Wy){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:Mm,damage:Sm,source:"mine",by:t.owner<0?null:t.owner}):n.mines[e++]=t}n.mines.length=e}function qT(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(e>=Mc)break;if(!i)continue;const s=bl[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<Mc){const t=[[n.hull,n.hullBlueprint],[n.turret,n.turretBlueprint]];for(const[i,s]of t)for(let r=0;r<i.cells.length&&e<Mc;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(n.systems=void 0)}function YT(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||mr(n,t)||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||qT(t);for(const e of n.bases){const t=n.captures.find(o=>o.baseTeam===e.team);if(!t||t.stage>=e.stages.length)continue;const i=e.stages[t.stage];let s=0,r=0;for(const o of n.tanks)o.alive&&(mr(n,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(t.attackers=s,t.defenders=r,s>0&&r===0?t.progress+=ln/Lh*(1+.7*(s-1)):r>0&&(t.progress-=ln/(Lh*2)),t.progress=Math.max(0,Math.min(1,t.progress)),t.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(t.stage+=1,t.progress=0,n.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:t.stage,stages:e.stages.length}),t.stage>=e.stages.length&&(n.matchWinner=o,n.phase="over",n.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):t.progress=0}}}function KT(n,e){const t=n.droneShots;let i=0;for(let r=0;r<t.length;r++){const o=t[r];if(o.life-=1,o.pos[0]+=o.dir[0]*o.speed/60,o.pos[1]+=o.dir[1]*o.speed/60,o.pos[2]+=o.dir[2]*o.speed/60,o.life<=0)continue;let a=!1;for(const l of n.tanks){if(!l.alive||l.team===o.team||mr(n,l)||Math.hypot(l.x-o.pos[0],1-o.pos[1],l.z-o.pos[2])>1.8)continue;const c={g:l.hull,tank:l,part:"hull"},d=[];for(let f=0;f<l.hull.size.z;f++)for(let u=0;u<l.hull.size.y;u++)for(let h=0;h<l.hull.size.x;h++)Vt(l.hull,h,u,f)&&d.push([h,u,f]);if(d.length){const f=d[Math.floor(n.rng.next()*d.length)];Fo(n,c,f,2,e,null,"drone")}n.events.push({kind:"explosion",pos:[...o.pos],radius:.5,damage:0,source:"airburst"}),a=!0;break}a||(t[i++]=o)}t.length=i;for(const r of n.drones)if(r.alive){for(const o of n.shells)if(o.alive&&!(Math.hypot(o.pos[0]-r.x,o.pos[1]-r.y,o.pos[2]-r.z)>2.4)){if(o.alive=!1,r.hp-=1,r.hp<=0){r.alive=!1;const a=n.tanks.find(l=>l.id===o.owner);a&&a.team!==r.team&&(n.teamScores[a.team]+=1),o.owner!==void 0&&ul(n,o.owner)&&a&&a.team!==r.team&&m0(n,o.owner),n.events.push({kind:"droneKilled",id:r.id,team:r.team,by:o.owner,pos:[r.x,r.y,r.z]}),n.events.push({kind:"explosion",pos:[r.x,r.y,r.z],radius:2,damage:0,source:"airburst"})}break}}for(const r of n.drones){if(!r.alive)continue;const o=n.bases.find(M=>M.team===r.baseTeam),a=n.captures.find(M=>M.baseTeam===r.baseTeam);if(!o||!a)continue;if(!r.active){if(a.stage<r.stage||!o.stages[r.stage]||!n.tanks.some(A=>A.alive&&A.team!==r.baseTeam&&!mr(n,A)&&Math.hypot(A.x-o.x,A.z-o.z)<=62))continue;r.active=!0,r.cooldown=n.tick+30,n.events.push({kind:"droneLaunched",id:r.id,team:r.team,pos:[r.x,r.y,r.z]})}let l=null,c=25;for(const M of n.tanks){if(!M.alive||M.team===r.baseTeam||!fs(n,M)||mr(n,M))continue;const _=Math.hypot(M.x-r.x,M.z-r.z);_>=c||As(n,[r.x,r.y,r.z],[M.x,1.2,M.z])&&(c=_,l=M)}r.targetId=l?.id??null,r.angle+=r.orbitDir*.45/60;const d=o.stages[Math.min(r.stage,o.stages.length-1)],f=l??d,u=l?26:16,h=f.x+Math.sin(r.angle)*u,m=f.z+Math.cos(r.angle)*u,v=h-r.x,g=m-r.z,p=Math.hypot(v,g),S=Math.min(p,14/60);if(p>1e-6&&(r.dirX=v/p,r.dirZ=g/p,r.x+=r.dirX*S,r.z+=r.dirZ*S),r.x=Math.max(-190,Math.min(190,r.x)),r.z=Math.max(-190,Math.min(190,r.z)),r.y+=((l?9:8)-r.y)*.05,l&&n.tick>=r.cooldown&&c<=25){const M=Math.hypot(l.x-r.x,1.2-r.y,l.z-r.z)||1;n.droneShots.push({id:n.nextId++,droneId:r.id,team:r.team,pos:[r.x,r.y,r.z],dir:[(l.x-r.x)/M,(1.2-r.y)/M,(l.z-r.z)/M],speed:60,life:90}),r.cooldown=n.tick+90+Math.floor(n.rng.next()*60)}}let s=0;for(const r of n.drones)r.alive&&(n.drones[s++]=r);n.drones.length=s}function v0(n){return n.kind==="baseWallX"||n.kind==="baseWallZ"}function Uh(n){return Math.max(n.hull.size.x,n.hull.size.z)*pe*.45}function $T(n){for(let e=0;e<n.tanks.length;e++){const t=n.tanks[e];if(t.alive)for(let i=e+1;i<n.tanks.length;i++){const s=n.tanks[i];if(!s.alive||t.stationary&&s.stationary)continue;const r=Uh(t),o=Uh(s),a=r+o;let l=s.x-t.x,c=s.z-t.z,d=Math.hypot(l,c);if(d>=a)continue;if(d<1e-5){const g=(t.id*37+s.id*91)%360*(Math.PI/180);l=Math.sin(g),c=Math.cos(g),d=1}const f=l/d,u=c/d,h=a-d,m=t.stationary?0:s.stationary?1:.5,v=s.stationary?0:t.stationary?1:.5;t.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.x-f*h*m)),t.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.z-u*h*m)),s.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.x+f*h*v)),s.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.z+u*h*v))}}}function ZT(n,e){const t=e.hull.size.x*pe/2,i=e.hull.size.z*pe/2,s=Math.hypot(t,i)*.9,r=pe/2,o=e.hull.size.y*pe,a=Math.sin(e.heading),l=Math.cos(e.heading);for(let c=0;c<6;c++){let d=0,f=0,u=0;for(const m of n.structures){if(!v0(m)&&!m.indestructible||!m.grid.cells.some(A=>A))continue;const v=m.grid.size.x*pe/2,g=m.grid.size.z*pe/2;if(e.x<m.x-v-s||e.x>m.x+v+s||e.z<m.z-g-s||e.z>m.z+g+s)continue;const p=Math.max(0,Math.floor((e.x-s-m.x)/pe+m.grid.size.x/2)),S=Math.min(m.grid.size.x-1,Math.floor((e.x+s-m.x)/pe+m.grid.size.x/2)),M=Math.max(0,Math.floor((e.z-s-m.z)/pe+m.grid.size.z/2)),_=Math.min(m.grid.size.z-1,Math.floor((e.z+s-m.z)/pe+m.grid.size.z/2));for(let A=M;A<=_;A++)for(let R=p;R<=S;R++){let L=!1;for(let P=0;P<m.grid.size.y&&P*pe<o;P++)if(Vt(m.grid,R,P,A)){L=!0;break}if(!L)continue;const I=m.x+(R-m.grid.size.x/2+.5)*pe,T=m.z+(A-m.grid.size.z/2+.5)*pe,E=Math.max(I-r,Math.min(e.x,I+r)),z=Math.max(T-r,Math.min(e.z,T+r)),O=e.x-E,Y=e.z-z,K=Math.hypot(O,Y);if(K>=s)continue;let ee,$,U;if(K>1e-6)ee=O/K,$=Y/K,U=s-K;else{const P=r+s-Math.abs(e.x-I),B=r+s-Math.abs(e.z-T);P<B?(ee=e.x>=I?1:-1,$=0,U=P):(ee=0,$=e.z>=T?1:-1,U=B)}U>d&&(d=U,f=ee,u=$)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+l*u<-.995&&(e.speed*=.5)}}function _0(n,e=[]){if(n.events.length=0,n.phase==="over")return;n.tick+=1;const t=new Map;if(n.mode==="tdm")for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(n.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:n.tick}),n.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(n.phase==="play")for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.human||r.alive)continue;const o=wT(n,r.id);if(o<=0||n.tick<o)continue;const a=e[r.id];if(n.mode!=="tdm"&&!a?.firePressed)continue;let l,c,d;if(n.mode==="tdm"){const u=Wm(n,r.team);l=u.x,c=u.z,d=u.heading}else if(n.ffaEdgeSpawns){const u=qm(n);l=u.x,c=u.z,d=u.heading}else{const u=n.rng.next()*Math.PI*2;l=Math.sin(u)*120,c=Math.cos(u)*120,d=n.rng.next()*Math.PI*2}const f=ir(r.id,l,c,d,r.team,!0);f.spawnTick=n.tick,n.tanks[s]=f,n.abilities.set(r.id,Cr(n.abilities.get(r.id)?.id??"mines")),Iu(n,r.id,0)}if(n.mode==="tdm")for(const s of n.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=n.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=n.tick+90)}for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=n.bomber?.playerControlled===!0&&n.bomber.owner===s.id,a=qa(n,s.id)!==null||n.tick<Ih(n,s.id);r?.powerup&&!o&&!a&&GT(n,s,r.powerup)}for(const s of n.tanks){if(!s.human)continue;const r=qa(n,s.id);if(!r)continue;const o=e[s.id]??Bi();if(!s.alive||o.artilleryCancel){dl(n,s.id,null);continue}if(o.artilleryAim){const a=n.arenaHalf-(Ss+Ro);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(VT(n,s.id,r.x,r.z),dl(n,s.id,null))}const i=n.bomber?.playerControlled===!0?n.bomber.owner:void 0;n.bomberCommand=i!==void 0?e[i]??Bi():null;for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&n.tick<r.warmupUntil)continue;const o=n.brains.get(r.id),a=n.bomber?.playerControlled===!0&&n.bomber.owner===r.id,l=qa(n,r.id)!==null||n.tick<Ih(n,r.id),c=r.human?a||l?Bi():e[r.id]??Bi():o?$m(n,o,r):Bi();if(r.human&&c.selfDestruct&&r.selfDestructTick===null&&al(r).drive<=0&&(r.selfDestructTick=n.tick+Om,n.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),c.deployPressed){const d=n.abilities.get(r.id);d?.id==="caltrops"?f0(n,r):d?.id==="scanner"?h0(n,r):d?.id==="shield"?p0(n,r):d0(n,r)}if(wm(r,c,ln,n.arenaHalf),r.cooldown=Math.max(0,r.cooldown-ln),c.fire&&r.cooldown===0&&Dm(r.turret,"turret").length>0){const d=c.aimDir??bu(r),f=Nr(r,[0,pe,r.turret.size.z/2*pe+.15]);n.shells.push({id:n.nextId++,owner:r.id,pos:f,dir:d,budget:G1,alive:!0,spawnedTick:n.tick});const u=n.brains.get(r.id)?.kind,h=u?Yi[u].cooldown:null,m=p1(al(r).weapon);r.cooldown=(h?h[0]+n.rng.next()*(h[1]-h[0]):zm)*m*r.stats.fireRateMul,n.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if(UT(n,t),WE(n),IE(n),dT(n),BT(n),XT(n),n.tick%600===0){for(const s of n.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){n.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}NT(n,t),$T(n);for(const s of n.tanks)s.alive&&ZT(n,s);for(const s of n.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*pe/2,o=s.hull.size.z*pe/2,a=Math.hypot(r,o)+pe,l=s.hull.size.y*pe;for(const c of n.structures){if(v0(c)||c.indestructible)continue;const d=c.grid.size.x*pe/2+a,f=c.grid.size.z*pe/2+a;if(Math.abs(s.x-c.x)>d||Math.abs(s.z-c.z)>f)continue;const u=s.x-c.x,h=s.z-c.z,m=Math.max(0,Math.floor((u-a)/pe+c.grid.size.x/2)),v=Math.min(c.grid.size.x-1,Math.ceil((u+a)/pe+c.grid.size.x/2)),g=Math.max(0,Math.floor((h-a)/pe+c.grid.size.z/2)),p=Math.min(c.grid.size.z-1,Math.ceil((h+a)/pe+c.grid.size.z/2)),S=[];for(let R=g;R<=p;R++)for(let L=m;L<=v;L++)for(let I=0;I<c.grid.size.y&&!(I*pe>=l);I++){if(!Vt(c.grid,L,I,R))continue;const T=c.x+(L-c.grid.size.x/2+.5)*pe,E=c.z+(R-c.grid.size.z/2+.5)*pe,z=Al(s,[T,0,E]);Math.abs(z[0])<=r+pe*.5&&Math.abs(z[2])<=o+pe*.5&&S.push([L,I,R])}if(!S.length)continue;const M={g:c.grid,structure:c},_=[],A=[];for(const R of S){const L=Vt(c.grid,R[0],R[1],R[2]);L?.type==="ammo"?n.pendingExplosions.push({pos:No(M,R),radius:km,damage:Um,source:"ammo",by:s.id}):(A.push(R),_.push(L?.type??"hull")),bs(c.grid,R[0],R[1],R[2],null)}t.set(c.grid,M),mo(n,M,A,_),s.speed*=.85}for(const c of n.fences){if(!Ci(n,c)||c.owner===s.id||c.passTeam!==void 0&&s.team===c.passTeam)continue;const d=uE(c,s.x,s.z,s.hull.size.z*pe/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(n.tick%30===0){for(const r of n.lavaPools)if(!(n.tick>=r.untilTick))for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-r.x,o.z-r.z)>r.radius)continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let d=0;d<o.hull.size.x;d++)Vt(o.hull,d,c,l)&&a.push([d,c,l]);if(a.length)for(let l=0;l<J1&&a.length;l++){const c=a.splice(Math.floor(n.rng.next()*a.length),1)[0];Fo(n,{g:o.hull,tank:o,part:"hull"},c,j1,t,null,"volcano")}}let s=0;for(const r of n.lavaPools)n.tick<r.untilTick&&(n.lavaPools[s++]=r);n.lavaPools.length=s}WT(n,t),KT(n,t),FT(n,t),HT(n,t),OT(n),Vm(n),n.mode==="tdm"&&YT(n);for(const s of n.events)s.kind==="blockDestroyed"&&s.by!==null&&ul(n,s.by)?Du(n,s.by,po.block):s.kind==="kill"&&s.by!==null&&ul(n,s.by)&&Du(n,s.by,s.what==="bomber"?po.bomber:po.missile);for(const s of n.tanks)if(s.human)for(;AT(n,s.id)>=Dh(n,s.id);){const r=n.players.get(s.id);r&&r.lives++,s.id===0&&n.lives++,PT(n,s.id,Dh(n,s.id)+1e4)}for(;n.rubble.length>Nm;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=n.matchTicks&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const jT=5;function JT(n){const e=n.toUpperCase();let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0||42}const r2=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],QT=["missile","supertank","bomber","artillery"];function Sa(n){return typeof n!="number"||!Number.isFinite(n)?0:Math.max(-1,Math.min(1,n))}function ss(n){return n===!0}function o2(n){const e=QT.includes(n.powerup)?n.powerup:void 0,t=n.artilleryAim,i=t&&Number.isFinite(t.x)&&Number.isFinite(t.z)?{x:t.x,z:t.z}:void 0,s=n.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:Sa(n.throttle),turn:Sa(n.turn),turretYaw:Sa(n.turretYaw),gunPitch:Sa(n.gunPitch),fire:ss(n.fire),firePressed:ss(n.firePressed),deploy:ss(n.deploy),deployPressed:ss(n.deployPressed),selfDestruct:ss(n.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:ss(n.artilleryFire),artilleryCancel:ss(n.artilleryCancel),aiOrder:n.aiOrder==="follow"||n.aiOrder==="capture"||n.aiOrder==="defend"?n.aiOrder:void 0,aimDir:r}}const eb=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class tb{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(c)*d,160+e()*80,Math.cos(c)*d],u=eb([f[0]-l[0],f[1]-l[1],f[2]-l[2]]),h=85+e()*35;this.shells.push({pos:l,dir:u,speed:h,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const Yt=(n,e,t)=>n<e?e:n>t?t:n,nb=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);class ib{ctx=null;master=null;sfx=null;noiseBuffer=null;reverbSend=null;masterValue;sfxValue;hidden=!1;listener=null;localEngine=null;localTread=null;localServo=null;localRepair=null;volcano=null;storm=null;bomber=null;gateHum=null;enemyEngines=new Map;droneLoops=new Map;missileLoops=new Map;lastAt=new Map;blockPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};chunkPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};shellPrev=new Map;flybyDone=new Set;liveFences=new Map;fencesSeeded=!1;selfDestructBeep=0;hoverAt=0;duckUntil=0;constructor(e,t){this.masterValue=Yt(e,0,1),this.sfxValue=Yt(t,0,1)}get started(){return this.ctx!==null}unlock(){if(this.ctx){if(this.hidden)return;this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t;try{t=new e({latencyHint:"interactive"})}catch{return}this.ctx=t;const i=t.createGain(),s=t.createGain(),r=t.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=8,r.ratio.value=12,r.attack.value=.003,r.release.value=.25,i.connect(r),r.connect(t.destination),s.connect(i),this.master=i,this.sfx=s;const o=Math.floor(t.sampleRate*2),a=t.createBuffer(1,o,t.sampleRate),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a,this.applyVolumes(),this.buildReverb(t),this.buildContinuousLoops(),t.state==="suspended"&&t.resume()}setVolumes(e,t){this.masterValue=Yt(e,0,1),this.sfxValue=Yt(t,0,1),this.applyVolumes()}setHidden(e){this.hidden=e,this.ctx&&(e?this.ctx.state==="running"&&this.ctx.suspend():this.ctx.state==="suspended"&&this.ctx.resume())}applyVolumes(){if(!this.ctx||!this.master||!this.sfx)return;const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.masterValue,e,.04),this.sfx.gain.setTargetAtTime(this.sfxValue,e,.04)}now(){return this.ctx?.currentTime??0}can(e,t){const i=this.now()*1e3,s=this.lastAt.get(e)??-1/0;return i-s<t?!1:(this.lastAt.set(e,i),!0)}buildReverb(e){if(!this.master)return;const i=Math.floor(e.sampleRate*1.5),s=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){const c=s.getChannelData(l);let d=0;for(let f=0;f<i;f++){const u=f/i,h=Math.random()*2-1;d=d*.55+h*.45,c[f]=d*Math.pow(1-u,2.6)*(l===0?.92:1)}}const r=e.createConvolver();r.buffer=s;const o=e.createGain();o.gain.value=.5;const a=e.createGain();a.gain.value=1,a.connect(r),r.connect(o),o.connect(this.master),this.reverbSend=a}distanceTo(e){const t=this.listener;return t?Math.hypot(e[0]-t.x,e[1]-t.y,e[2]-t.z):0}panner(e,t=12,i=260,s="HRTF"){const o=this.ctx.createPanner();return o.panningModel=s,o.distanceModel="inverse",o.refDistance=t,o.maxDistance=i,o.rolloffFactor=1.25,typeof o.positionX<"u"?(o.positionX.value=e[0],o.positionY.value=e[1],o.positionZ.value=e[2]):o.setPosition(e[0],e[1],e[2]),o}route(e,t={}){const i=this.ctx,s=this.sfx;if(!i||!s)return[];const r=[];let o=e,a=e;if(t.pos){if(t.air!==!1){const c=this.distanceTo(t.pos);if(c>14){const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=Yt(17e3*Math.exp(-c/85),600,17e3),d.Q.value=.4,o.connect(d),o=d,r.push(d)}}const l=this.panner(t.pos,t.ref??12,t.max??260,t.model??"HRTF");if(t.coneDir){const c=t.coneDir;typeof l.orientationX<"u"?(l.orientationX.value=c[0],l.orientationY.value=c[1],l.orientationZ.value=c[2]):l.setOrientation(c[0],c[1],c[2]),l.coneInnerAngle=70,l.coneOuterAngle=165,l.coneOuterGain=.3}o.connect(l),l.connect(s),a=l,r.push(l)}else o.connect(s);if(t.reverb&&this.reverbSend){const l=i.createGain();l.gain.value=t.reverb,a.connect(l),l.connect(this.reverbSend),r.push(l)}return r}tone(e,t,i,s={}){const r=this.ctx;if(!r||i<=0||this.hidden||s.pos&&this.distanceTo(s.pos)>(s.max??260)*1.1)return;const o=r.currentTime,a=Math.max(.004,s.attack??.008),l=r.createOscillator();l.type=s.type??"sine",l.frequency.setValueAtTime(Math.max(20,e),o),s.endFreq!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(20,s.endFreq),o+t);const c=r.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+a),c.gain.exponentialRampToValueAtTime(1e-4,o+t);let d=c;if(l.connect(c),s.filter){const u=r.createBiquadFilter();u.type=s.filter.type,u.frequency.value=s.filter.freq,u.Q.value=s.filter.q??.7,c.connect(u),d=u}const f=this.route(d,{pos:s.pos,ref:s.ref??12,max:s.max??260,air:s.air,coneDir:s.cone,reverb:s.reverb});l.start(o),l.stop(o+t+.03),l.onended=()=>{try{l.disconnect(),c.disconnect(),d.disconnect();for(const u of f)u.disconnect()}catch{}}}noiseBurst(e,t,i){const s=this.ctx,r=this.noiseBuffer;if(!s||!r||t<=0||this.hidden||i.pos&&this.distanceTo(i.pos)>(i.max??260)*1.1)return;const o=s.currentTime,a=s.createBufferSource();a.buffer=r,a.loop=!0;const l=s.createBiquadFilter();l.type=i.type??"lowpass",l.frequency.setValueAtTime(Math.max(40,i.freq),o),i.endFreq!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(40,i.endFreq),o+e),l.Q.value=i.q??.8;const c=s.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(t,o+.006),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l).connect(c);const d=this.route(c,{pos:i.pos,ref:i.ref??12,max:i.max??260,model:i.model??"HRTF",air:i.air,coneDir:i.cone,reverb:i.reverb});a.start(o),a.stop(o+e+.03),a.onended=()=>{try{a.disconnect(),l.disconnect(),c.disconnect();for(const f of d)f.disconnect()}catch{}}}buildContinuousLoops(){!this.ctx||!this.sfx||!this.noiseBuffer||(this.localEngine=this.createEngineLoop(),this.localTread=this.createNoiseLoop("bandpass",700,.8,0),this.localServo=this.createServoLoop(),this.localRepair=this.createServoLoop(160),this.volcano=this.createNoiseLoop("lowpass",95,.7,0),this.storm=this.createNoiseLoop("highpass",1300,.9,0),this.gateHum=this.createNoiseLoop("bandpass",105,12,0,[0,1.2,0]),this.setLoopGain(this.localEngine,0),this.setLoopGain(this.localTread,0),this.setLoopGain(this.localServo,0),this.setLoopGain(this.localRepair,0),this.setLoopGain(this.volcano,0),this.setLoopGain(this.storm,0),this.setLoopGain(this.gateHum,0))}createEngineLoop(e){const t=this.ctx,i=t.createOscillator();i.type="sawtooth",i.frequency.value=52;const s=t.createOscillator();s.type="triangle",s.frequency.value=79,s.detune.value=9;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=260,r.Q.value=.9;const o=t.createGain();o.gain.value=0,i.connect(r),s.connect(r),r.connect(o);let a;return e?(a=this.panner(e,9,110,"HRTF"),o.connect(a),a.connect(this.sfx)):o.connect(this.sfx),i.start(),s.start(),{a:i,b:s,filter:r,gain:o,panner:a}}createNoiseLoop(e,t,i,s,r){const o=this.ctx,a=o.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;const l=o.createBiquadFilter();l.type=e,l.frequency.value=t,l.Q.value=i;const c=o.createGain();c.gain.value=s,a.connect(l).connect(c);let d;return r?(d=this.panner(r,10,100),c.connect(d),d.connect(this.sfx)):c.connect(this.sfx),a.start(),{source:a,filter:l,gain:c,panner:d}}createServoLoop(e=420){const t=this.ctx,i=t.createOscillator();i.type="triangle",i.frequency.value=e;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=e,s.Q.value=3;const r=t.createGain();return r.gain.value=0,i.connect(s).connect(r).connect(this.sfx),i.start(),{osc:i,filter:s,gain:r}}setLoopGain(e,t){!this.ctx||!e||e.gain.gain.setTargetAtTime(t,this.ctx.currentTime,.06)}createRotorLoop(e){const t=this.ctx,i=t.createOscillator();i.type="sawtooth",i.frequency.value=185;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=760,s.Q.value=1.7;const r=t.createGain();r.gain.value=.5;const o=t.createOscillator();o.type="square",o.frequency.value=21;const a=t.createGain();a.gain.value=.46,o.connect(a),a.connect(r.gain),i.connect(s),s.connect(r);const l=t.createGain();l.gain.value=0,r.connect(l);const c=this.panner(e,7,150);return l.connect(c),c.connect(this.sfx),i.start(),o.start(),{osc:i,lfo:o,lfoGain:a,filter:s,gain:l,panner:c}}killRotor(e){try{e.osc.stop(),e.lfo.stop(),e.osc.disconnect(),e.lfo.disconnect(),e.lfoGain.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}createMissileLoop(e){const t=this.ctx,i=t.createBufferSource();i.buffer=this.noiseBuffer,i.loop=!0;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1100,s.Q.value=.9;const r=t.createOscillator();r.type="sawtooth",r.frequency.value=120;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=520,o.Q.value=1.1;const a=t.createGain();a.gain.value=0,i.connect(s).connect(a),r.connect(o).connect(a);const l=this.panner(e,14,220);return a.connect(l),l.connect(this.sfx),i.start(),r.start(),{noise:i,osc:r,noiseFilter:s,oscFilter:o,gain:a,panner:l,prevDist:0}}killMissile(e){try{e.noise.stop(),e.osc.stop(),e.noise.disconnect(),e.osc.disconnect(),e.noiseFilter.disconnect(),e.oscFilter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}setPannerPos(e,t,i=.03){const s=this.now();typeof e.positionX<"u"?(e.positionX.setTargetAtTime(t[0],s,i),e.positionY.setTargetAtTime(t[1],s,i),e.positionZ.setTargetAtTime(t[2],s,i)):e.setPosition(t[0],t[1],t[2])}killEngine(e){try{e.a.stop(),e.b.stop(),e.a.disconnect(),e.b.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner?.disconnect()}catch{}}updateListener(e){this.listener=e;const t=this.ctx;if(!t)return;const i=t.listener;if(typeof i.positionX<"u"){const s=t.currentTime;i.positionX.setTargetAtTime(e.x,s,.01),i.positionY.setTargetAtTime(e.y,s,.01),i.positionZ.setTargetAtTime(e.z,s,.01),i.forwardX.setTargetAtTime(e.fx,s,.01),i.forwardY.setTargetAtTime(e.fy,s,.01),i.forwardZ.setTargetAtTime(e.fz,s,.01),i.upX.setTargetAtTime(e.ux,s,.01),i.upY.setTargetAtTime(e.uy,s,.01),i.upZ.setTargetAtTime(e.uz,s,.01)}else i.setPosition(e.x,e.y,e.z),i.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz)}update(e,t){if(!this.ctx)return;this.updateListener(t.listener);const{active:i,local:s,command:r,world:o}=t,a=this.ctx.currentTime,l=Yt(Math.abs(s.speed)/Math.max(8,s.stats.topSpeed),0,1),c=i&&s.alive&&o.bomber?.playerControlled!==!0;if(this.flushBlocks(),this.flushChunks(),this.updateFences(o),this.updateShellFlybys(e,o,i),i&&s.selfDestructTick!==null&&s.selfDestructTick!==void 0){const f=Math.max(0,Math.ceil((s.selfDestructTick-o.tick)/60));f>0&&f!==this.selfDestructBeep&&(this.selfDestructBeep=f,this.tone(520+(10-Math.min(10,f))*38,.09,.03,{type:"square"}))}else this.selfDestructBeep=0;if(this.localEngine){const f=Yt(Math.abs(r.throttle),0,1),u=34+l*52+f*6;this.localEngine.a.frequency.setTargetAtTime(u,a,.08),this.localEngine.b.frequency.setTargetAtTime(u*1.5+2,a,.08),this.localEngine.filter.frequency.setTargetAtTime(180+l*520+f*220,a,.08),this.setLoopGain(this.localEngine,c?.018+l*.03+f*.01:0)}if(this.localTread){const f=Yt(Math.abs(s.speed)/Math.max(8,s.stats.topSpeed),0,1),u=Yt(Math.abs(r.turn),0,1);this.localTread.filter.frequency.setTargetAtTime(420+f*720,a,.08),this.setLoopGain(this.localTread,c?f*.018+u*.012:0)}if(this.localServo){const f=Yt(Math.abs(r.turretYaw),0,1),u=Yt(Math.abs(r.gunPitch),0,1);this.localServo.osc.frequency.setTargetAtTime(430+f*280+u*90,a,.04),this.localServo.filter.frequency.setTargetAtTime(500+f*380,a,.04),this.setLoopGain(this.localServo,c?f*.012+u*.007:0)}if(this.localRepair){const f=o.bases.find(h=>h.team===s.team),u=o.mode==="tdm"&&c&&!!f&&Math.hypot(s.x-f.repairX,s.z-f.repairZ)<=f.repairRadius;if(this.setLoopGain(this.localRepair,u?.012:0),u&&(this.localRepair.osc.frequency.setTargetAtTime(155,a,.2),this.can("repair",240))){const h=[f.repairX,.3,f.repairZ];this.noiseBurst(.06,.022,{type:"highpass",freq:2600,endFreq:1200,pos:h,ref:4,max:30,air:!1}),this.tone(980,.05,.012,{type:"sine",endFreq:1320,pos:h,ref:4,max:30,air:!1})}}const d=[];if(i)for(const f of o.tanks){if(!f.alive||f.stationary||f.id===s.id)continue;const u=nb(f,s);if(!(u>110))if(d.length<4)d.push({id:f.id,tank:f,dist:u});else{let h=0;for(let m=1;m<d.length;m++)d[m].dist>d[h].dist&&(h=m);u<d[h].dist&&(d[h]={id:f.id,tank:f,dist:u})}}for(const[f,u]of this.enemyEngines)d.some(h=>h.id===f)||(this.killEngine(u),this.enemyEngines.delete(f));for(const f of d){let u=this.enemyEngines.get(f.id);u||(u=this.createEngineLoop([f.tank.x,.8,f.tank.z]),this.enemyEngines.set(f.id,u)),u.panner&&(typeof u.panner.positionX<"u"?(u.panner.positionX.setTargetAtTime(f.tank.x,a,.03),u.panner.positionY.setTargetAtTime(.8,a,.03),u.panner.positionZ.setTargetAtTime(f.tank.z,a,.03)):u.panner.setPosition(f.tank.x,.8,f.tank.z));const h=Yt(Math.abs(f.tank.speed)/Math.max(8,f.tank.stats.topSpeed),0,1);u.a.frequency.setTargetAtTime(36+h*50,a,.1),u.b.frequency.setTargetAtTime(60+h*72,a,.1),u.filter.frequency.setTargetAtTime(220+h*380,a,.1),this.setLoopGain(u,.022+h*.02)}if(this.updateDrones(i,o),this.updateMissiles(i,e,o),this.updateGateHum(i,o),o.bomber?.alive&&i){const f=o.bomber;this.bomber||(this.bomber=this.createMissileLoop([f.pos[0],f.pos[1],f.pos[2]])),this.setPannerPos(this.bomber.panner,f.pos);const u=Math.abs(f.speed);this.bomber.osc.frequency.setTargetAtTime(60+u*.85,a,.1),this.bomber.oscFilter.frequency.setTargetAtTime(380,a,.1),this.bomber.osc.detune.setTargetAtTime(0,a,.1),this.bomber.noiseFilter.frequency.setTargetAtTime(700+u*5,a,.1),this.bomber.noise.playbackRate.setTargetAtTime(Yt(.55+u/110,.55,1.4),a,.1),this.setLoopGain(this.bomber,f.playerControlled?.02:.038)}else this.bomber&&this.setLoopGain(this.bomber,0);if(this.volcano){const f=o.volcano.state,u=a<this.duckUntil?.45:1,h=f==="erupt"?.055:f==="rumble"?.03:f==="cooldown"?.012:.006;this.setLoopGain(this.volcano,i?h*u:0)}if(this.storm){const f=a<this.duckUntil?.45:1;this.setLoopGain(this.storm,i&&o.stormUntil>o.tick?.022*f:0)}}updateDrones(e,t){const i=this.listener;if(!i)return;const s=this.now(),r=[];if(e)for(const o of t.drones){if(!o.alive||!o.active)continue;const a=Math.hypot(o.x-i.x,o.y-i.y,o.z-i.z);if(!(a>130))if(r.length<3)r.push({id:o.id,x:o.x,y:o.y,z:o.z,dist:a});else{let l=0;for(let c=1;c<r.length;c++)r[c].dist>r[l].dist&&(l=c);a<r[l].dist&&(r[l]={id:o.id,x:o.x,y:o.y,z:o.z,dist:a})}}for(const[o,a]of this.droneLoops)r.some(l=>l.id===o)||(this.killRotor(a),this.droneLoops.delete(o));for(const o of r){let a=this.droneLoops.get(o.id);a||(a=this.createRotorLoop([o.x,o.y,o.z]),this.droneLoops.set(o.id,a)),this.setPannerPos(a.panner,[o.x,o.y,o.z]),a.osc.frequency.setTargetAtTime(168+o.id%6*7,s,.1),a.filter.frequency.setTargetAtTime(700+80/(1+o.dist*.02),s,.1),this.setLoopGain(a,.013)}}updateMissiles(e,t,i){const s=this.listener;if(!s)return;const r=this.now(),o=[];if(e)for(const a of i.missiles){if(!a.alive)continue;const l=Math.hypot(a.pos[0]-s.x,a.pos[1]-s.y,a.pos[2]-s.z);if(!(l>170))if(o.length<3)o.push({id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:l});else{let c=0;for(let d=1;d<o.length;d++)o[d].dist>o[c].dist&&(c=d);l<o[c].dist&&(o[c]={id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:l})}}for(const[a,l]of this.missileLoops)o.some(c=>c.id===a)||(this.killMissile(l),this.missileLoops.delete(a));for(const a of o){let l=this.missileLoops.get(a.id);l||(l=this.createMissileLoop([a.x,a.y,a.z]),l.prevDist=a.dist,this.missileLoops.set(a.id,l)),this.setPannerPos(l.panner,[a.x,a.y,a.z]);const c=(a.dist-l.prevDist)/Math.max(t,1/240);l.prevDist=a.dist;const d=Yt(-c*4.5,-480,620);l.osc.detune.setTargetAtTime(d,r,.05),l.osc.frequency.setTargetAtTime(92+a.speed*1.1,r,.08),l.noise.playbackRate.setTargetAtTime(Yt(.65+a.speed/80,.65,1.7),r,.08),l.noiseFilter.frequency.setTargetAtTime(900+a.speed*7,r,.08),this.setLoopGain(l,.03)}}updateGateHum(e,t){const i=this.gateHum;if(!i?.panner)return;const s=this.listener;if(!s||!e){this.setLoopGain(i,0);return}let r=null;for(const o of t.fences){if(o.kind==="shield"||!Ci(t,o))continue;const a=(o.ax+o.bx)/2,l=(o.az+o.bz)/2,c=Math.hypot(a-s.x,l-s.z);(!r||c<r.dist)&&(r={x:a,z:l,dist:c})}if(!r||r.dist>90){this.setLoopGain(i,0);return}this.setPannerPos(i.panner,[r.x,1.2,r.z]),i.filter.frequency.setTargetAtTime(96+(1-r.dist/90)*26,this.now(),.12),this.setLoopGain(i,this.now()<this.duckUntil?.009:.02)}updateFences(e){const t=new Set;for(const i of e.fences){t.add(i.id);const s=Ci(e,i),r=this.liveFences.get(i.id);if(this.liveFences.set(i.id,s),!this.fencesSeeded)continue;const o=[(i.ax+i.bx)/2,1.2,(i.az+i.bz)/2];r===!0&&!s?this.fenceBreak(o,i.kind==="shield"):r===void 0&&s&&i.kind==="shield"&&this.shieldDeploy(o)}for(const i of this.liveFences.keys())t.has(i)||this.liveFences.delete(i);this.fencesSeeded=!0}updateShellFlybys(e,t,i){const s=this.listener,r=new Set;for(const o of t.shells){r.add(o.id);const a=this.shellPrev.get(o.id);if(this.shellPrev.set(o.id,[o.pos[0],o.pos[1],o.pos[2]]),!s||!i||!a||this.flybyDone.has(o.id))continue;const l=o.pos[0]-a[0],c=o.pos[1]-a[1],d=o.pos[2]-a[2],f=l*l+c*c+d*d;if(f<.01)continue;const u=Yt(((s.x-a[0])*l+(s.y-a[1])*c+(s.z-a[2])*d)/f,0,1),h=a[0]+l*u,m=a[1]+c*u,v=a[2]+d*u,g=Math.hypot(h-s.x,m-s.y,v-s.z);g>3&&g<16&&(this.flybyDone.add(o.id),this.shellWhizz([h,m,v],g))}for(const o of this.shellPrev.keys())r.has(o)||this.shellPrev.delete(o);for(const o of this.flybyDone)r.has(o)||this.flybyDone.delete(o)}flushBlocks(){const e=this.blockPending;if(e.n===0||!this.can("crunch",40))return;const t=e.n,i=[e.x/t,e.y/t,e.z/t],s=Math.min(.15,.022+t*.006),r=e.wood/t,o=e.stone/t,a=e.metal/t;r>.2&&(this.noiseBurst(.11,s*(.65+r*.35),{type:"bandpass",freq:1050,endFreq:260,q:1.1,pos:i}),this.tone(128,.1,s*.35,{type:"triangle",endFreq:82,pos:i})),o>.2&&this.noiseBurst(.1,s*(.75+o*.25),{type:"lowpass",freq:680,endFreq:150,pos:i}),a>.2&&(this.noiseBurst(.08,s*(.55+a*.3),{type:"highpass",freq:2200,endFreq:650,pos:i}),this.tone(760+a*260,.13,s*.42,{type:"sine",endFreq:430,pos:i,reverb:.12})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}flushChunks(){const e=this.chunkPending;if(e.n===0||!this.can("chunk",110))return;const t=e.n,i=[e.x/t,e.y/t,e.z/t],s=Math.min(.13,.02+t*.009),r=e.wood/t,o=e.stone/t,a=e.metal/t;r>.2&&(this.noiseBurst(.35,s,{type:"bandpass",freq:620,endFreq:150,q:.8,pos:i,reverb:.2}),this.tone(112,.28,s*.4,{type:"triangle",endFreq:64,pos:i})),o>.2&&this.noiseBurst(.3,s*.9,{type:"lowpass",freq:420,endFreq:90,pos:i,reverb:.28}),a>.2&&(this.noiseBurst(.24,s*.8,{type:"bandpass",freq:1700,endFreq:480,q:1,pos:i,reverb:.2}),this.tone(640,.3,s*.35,{type:"sine",endFreq:260,pos:i})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}shellWhizz(e,t){const i=Yt(1-t/16,0,1);this.noiseBurst(.12,.025+i*.07,{type:"highpass",freq:2800,endFreq:650,pos:e,ref:2.5,max:50,air:!1}),this.tone(1750,.11,.012+i*.02,{type:"sine",endFreq:880,pos:e,ref:2.5,max:50,air:!1})}fenceBreak(e,t){this.noiseBurst(.32,t?.07:.09,{type:"bandpass",freq:1700,endFreq:220,q:.9,pos:e,reverb:.28}),this.tone(t?280:150,.42,t?.055:.07,{type:"sawtooth",endFreq:42,pos:e,filter:{type:"lowpass",freq:700}}),t||this.noiseBurst(.8,.06,{type:"lowpass",freq:320,endFreq:60,pos:e,reverb:.35})}shieldDeploy(e){this.tone(130,.38,.045,{type:"sawtooth",endFreq:560,pos:e}),this.noiseBurst(.35,.035,{type:"bandpass",freq:500,endFreq:2400,q:.7,pos:e})}event(e,t,i,s){if(this.ctx)switch(e.kind){case"fire":this.cannon(e.pos,e.owner===t,e.dir);break;case"defenseFire":this.tone(1150,.045,.035,{type:"square",endFreq:720,pos:e.pos});break;case"defenseVolley":this.beepSequence([880,1040,1280],.035,.025);break;case"shellImpact":this.impact(e.pos,e.surface);break;case"tankHit":this.tankHit(e.pos,e.id===t);break;case"blockDestroyed":{const r=this.blockPending;r.n++,r.x+=e.pos[0],r.y+=e.pos[1],r.z+=e.pos[2],e.material==="wood"?r.wood++:e.material==="stone"?r.stone++:r.metal++;break}case"explosion":this.explosion(e.pos,e.source,e.radius);break;case"tankKilled":this.explosion(e.pos,"tank",5),e.id===t&&this.deathTone();break;case"selfDestructArmed":e.id===t?this.warningBeeps(3):this.tone(620,.12,.03,{type:"square",pos:e.pos});break;case"kill":e.what==="missile"?(this.noiseBurst(.16,.07,{type:"highpass",freq:2600,endFreq:700,reverb:.2}),this.tone(150,.2,.05,{type:"sine",endFreq:48})):(this.noiseBurst(.5,.08,{type:"lowpass",freq:900,endFreq:120,reverb:.4}),this.tone(70,.55,.05,{type:"sine",endFreq:30}));break;case"scanPing":this.ping(e.pos,e.owner===void 0||e.owner===t);break;case"bomberInbound":this.siren(e.pos);break;case"superSpawn":this.superHorn(e.pos);break;case"volcanoRumble":this.noiseBurst(2.2,.05,{freq:70,type:"lowpass",max:800,reverb:.5}),this.tone(33,2.4,.035,{endFreq:24,type:"sine",reverb:.4});break;case"volcanoErupt":this.explosion([0,3,0],"volcano",30),this.noiseBurst(3.5,.08,{freq:55,type:"lowpass",max:1e3,reverb:.7});break;case"ionStorm":this.stormBurst();break;case"meteorInbound":this.tone(1400,.7,.045,{endFreq:280,type:"sine",pos:e.pos,max:400,reverb:.25});break;case"missileLock":e.targetId===t?this.warningBeeps(2):this.tone(980,.08,.018,{type:"square",pos:e.pos});break;case"matchEnd":s===i?this.cadence([392,523,659,784],.16,.09):s===null?this.cadence([330,294,247],.18,.07):this.cadence([330,277,220],.18,.07);break;case"bombTelegraph":this.tone(900,.6,.03,{endFreq:220,type:"sine",pos:e.pos,max:350,reverb:.15});break;case"powerupEarned":{const r=e.powerup==="artillery"?[440,554,659,880]:e.powerup==="supertank"?[220,330,440]:e.powerup==="bomber"?[330,392,494]:[392,523,659];this.cadence(r,.09,e.owner===t?.07:.03);break}case"powerupUsed":e.powerup==="missile"?this.missileLaunch([0,1,0]):e.powerup==="supertank"?this.superHorn([0,1,0]):e.powerup==="bomber"&&this.siren([0,10,0]);break;case"artilleryCalled":this.siren(e.pos);break;case"baseCaptured":this.cadence(e.team===i?[392,523,659,784]:[330,277,220],.18,.08);break;case"baseStageCaptured":this.cadence(e.team===i?[392,523,659]:[330,294,247],.12,.06);break;case"droneLaunched":this.tone(260,.18,.035,{type:"sawtooth",endFreq:520,pos:e.pos}),this.noiseBurst(.25,.025,{type:"bandpass",freq:900,endFreq:1800,pos:e.pos});break;case"droneKilled":this.noiseBurst(.12,.07,{type:"bandpass",freq:1400,endFreq:500,pos:e.pos}),this.tone(180,.22,.025,{type:"sawtooth",endFreq:60,pos:e.pos});break;case"aiOrder":e.team===i&&this.beepSequence(e.order==="defend"?[330,330]:[520,660],.06,.03);break;case"chunkDetached":{if(!e.pos)break;const r=this.chunkPending;r.n++,r.x+=e.pos[0],r.y+=e.pos[1],r.z+=e.pos[2],e.material==="wood"?r.wood++:e.material==="stone"?r.stone++:r.metal++;break}}}ui(e){if(this.ctx)switch(e){case"click":this.tone(760,.045,.025,{type:"square"});break;case"hover":{const t=this.now()*1e3;if(t-this.hoverAt<55)return;this.hoverAt=t,this.tone(1040,.025,.012,{type:"sine"});break}case"select":this.beepSequence([620,880],.04,.025);break;case"error":this.beepSequence([220,196],.09,.04);break;case"ready":this.beepSequence([520,660],.05,.025);break;case"countdown":this.tone(660,.08,.03,{type:"square"});break;case"start":this.cadence([392,523,659],.1,.05);break;case"win":this.cadence([392,523,659,784],.16,.08);break;case"lose":this.cadence([330,277,220],.18,.07);break;case"join":this.beepSequence([440,528,660],.045,.024);break;case"leave":this.beepSequence([440,370,294],.055,.02);break}}cannon(e,t,i){const s=t?void 0:e,r=t?void 0:i;this.noiseBurst(.13,t?.22:.09,{type:"lowpass",freq:2400,endFreq:500,pos:s,ref:18,cone:r,reverb:t?.12:.22}),this.tone(t?92:80,.18,t?.18:.07,{type:"sine",endFreq:42,pos:s,ref:18,cone:r}),this.noiseBurst(.035,t?.06:.025,{type:"highpass",freq:1800,pos:s,ref:18,cone:r})}impact(e,t){if(this.can("impact",22)){if(t==="fence"){this.noiseBurst(.1,.06,{type:"highpass",freq:3200,endFreq:900,pos:e,reverb:.15}),this.tone(1450,.12,.03,{type:"sawtooth",endFreq:420,pos:e});return}if(t==="tank"){this.noiseBurst(.06,.03,{type:"bandpass",freq:900,endFreq:260,pos:e});return}if(t==="structure"){this.noiseBurst(.09,.07,{type:"lowpass",freq:900,endFreq:220,pos:e}),this.tone(220,.08,.03,{endFreq:90,pos:e});return}this.noiseBurst(.08,.05,{type:"lowpass",freq:1100,endFreq:260,pos:e}),this.tone(150,.07,.02,{endFreq:70,pos:e})}}tankHit(e,t){if(!this.can("tankHit",55))return;const i=t?.16:.13;this.noiseBurst(.22,i,{type:"bandpass",freq:1900,endFreq:260,q:.9,pos:e,reverb:.22}),this.tone(t?72:82,.28,i*.9,{type:"sine",endFreq:32,pos:e,reverb:.18}),this.tone(430,.36,i*.42,{type:"triangle",endFreq:130,pos:e,filter:{type:"lowpass",freq:1500},reverb:.15}),this.noiseBurst(.1,i*.65,{type:"highpass",freq:2800,endFreq:900,pos:e}),this.noiseBurst(.35,i*.5,{type:"lowpass",freq:320,endFreq:55,pos:e,reverb:.25}),t&&this.tone(65,.5,.05,{type:"sawtooth",endFreq:30,pos:e,reverb:.2})}explosion(e,t,i){const s=t==="volcano"||t==="meteor"||t==="artillery"||t==="bomb"||t==="selfDestruct",r=t==="airburst"||t==="drone"||t==="caltrops",o=t==="mine",a=t==="caltrops"||t==="drone";s&&(this.duckUntil=Math.max(this.duckUntil,this.now()+1.2));const l=s?1.1:r?.22:.55,c=Yt((s?.16:r?.07:.11)+i*.004,.05,.22);this.noiseBurst(l,c,{type:s?"lowpass":a?"highpass":"lowpass",freq:s?480:o?600:a?2600:1500,endFreq:s?60:o?90:a?700:180,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.5:o?.12:.2}),this.tone(s?46:o?55:72,l*.9,c*.7,{type:"sine",endFreq:22,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.4:0}),(t==="ammo"||t==="volcano")&&this.noiseBurst(l*1.2,c*.45,{type:"lowpass",freq:300,endFreq:80,pos:e,reverb:.35}),a&&this.noiseBurst(.18,c*.25,{type:"bandpass",freq:2200,endFreq:700,pos:e})}missileLaunch(e){this.noiseBurst(.45,.055,{type:"bandpass",freq:900,endFreq:240,pos:e,max:400,reverb:.2}),this.tone(160,.5,.035,{type:"sawtooth",endFreq:70,pos:e,max:400})}siren(e){const t=this.ctx;if(!t)return;const i=t.currentTime;for(let s=0;s<4;s++){const r=i+s*.18,o=t.createOscillator();o.type="square",o.frequency.value=s%2?660:440;const a=t.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.045,r+.01),a.gain.exponentialRampToValueAtTime(1e-4,r+.16),o.connect(a);const l=this.route(a,{pos:e,ref:10,max:300});o.start(r),o.stop(r+.17),o.onended=()=>{try{o.disconnect(),a.disconnect();for(const c of l)c.disconnect()}catch{}}}}superHorn(e){this.tone(70,.7,.07,{type:"sawtooth",endFreq:52,pos:e,filter:{type:"lowpass",freq:300},reverb:.25}),this.tone(105,.7,.045,{type:"triangle",endFreq:78,pos:e})}ping(e,t){this.tone(t?980:760,.12,t?.04:.025,{type:"sine",endFreq:560,pos:t?void 0:e})}warningBeeps(e){const t=Array.from({length:e},(i,s)=>s%2?760:620);this.beepSequence(t,.08,.035)}beepSequence(e,t,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const l=r+a*t,c=s.createOscillator(),d=s.createGain();c.type="square",c.frequency.value=o,d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(i,l+.006),d.gain.exponentialRampToValueAtTime(1e-4,l+t*.8),c.connect(d).connect(this.sfx),c.start(l),c.stop(l+t),c.onended=()=>{try{c.disconnect(),d.disconnect()}catch{}}})}cadence(e,t,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const l=r+a*t,c=s.createOscillator(),d=s.createGain();c.type=a===e.length-1?"sine":"triangle",c.frequency.value=o,d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(i,l+.008),d.gain.exponentialRampToValueAtTime(1e-4,l+t*1.6),c.connect(d).connect(this.sfx),c.start(l),c.stop(l+t*1.8),c.onended=()=>{try{c.disconnect(),d.disconnect()}catch{}}})}deathTone(){this.cadence([196,147,98],.22,.07),this.noiseBurst(.7,.08,{type:"lowpass",freq:260,endFreq:60})}stormBurst(){this.noiseBurst(.8,.035,{type:"highpass",freq:1500,endFreq:700}),this.tone(180,.6,.025,{type:"sawtooth",endFreq:90})}}function sb(n,e){return new ib(n,e)}const rb=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function Pd(n,e,t="cells",i=!1){const s=[],r=new Map,o=pe,a=p=>(p-n.size.x/2)*o,l=p=>p*o,c=p=>(p-n.size.z/2)*o,d=(p,S,M,_)=>[a(S+p[0]),l(M+p[1]),c(_+p[2])],f=128,u=f*f*f,h=(p,S,M)=>(p*f+S)*f+M;for(let p=e.z0;p<=e.z1;p++)for(let S=e.y0;S<=e.y1;S++)for(let M=e.x0;M<=e.x1;M++)if(Vt(n,M,S,p))for(const{d:_,corners:A}of rb){if(Vt(n,M+_[0],S+_[1],p+_[2]))continue;const R=A.map(L=>d(L,M,S,p));if(!i)for(const L of[0,1,2,0,2,3])s.push(...R[L]);for(let L=0;L<4;L++){const I=A[L],T=A[(L+1)%4];if(t==="silhouette"){const B=I[0]!==T[0]?0:I[1]!==T[1]?1:2,X=_[0]!==0?0:_[1]!==0?1:2,re=3-B-X,me=[0,0,0];if(me[re]=I[re]===1?1:-1,Vt(n,M+me[0],S+me[1],p+me[2])&&!Vt(n,M+me[0]+_[0],S+me[1]+_[1],p+me[2]+_[2]))continue}const E=M+I[0],z=S+I[1],O=p+I[2],Y=M+T[0],K=S+T[1],ee=p+T[2],$=h(E,z,O),U=h(Y,K,ee),P=$<U?$*u+U:U*u+$;r.has(P)||r.set(P,[a(E),l(z),c(O),a(Y),l(K),c(ee)])}}const m=new mt;m.setAttribute("position",new ct(s,3));const v=[];for(const p of r.values())v.push(...p);const g=new mt;return g.setAttribute("position",new ct(v,3)),{faces:m,edges:g}}function Ld(n,e="cells",t=!1){return Pd(n,{x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},e,t)}const go=[200,140,90,50,30],ob=go[0],ab=4e3;function lb(n,e){const t=go.indexOf(n),i=t<0?0:t,s=Math.max(0,Math.min(go.length-1,i+(e?1:-1)));return go[s]}function cb(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),l=-(n*o+e*r)*(s/i);const c=Math.hypot(a,l),d=c>s;return d&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:d}}function Nh(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function Dd(n,e){return n+e}function Ui(n,e=0){return e-n}function ub(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function db(n,e,t){return t-Math.atan2(n,e)}const Nn=58,M0=12,Fh=M0+Nn*2+18,fb=62,Hh=[16729139,16723245,13840175,12986408,12000284];function hb(n,e=255,t=!1){return"#"+(t?16723245:Hh[Math.abs(n)%Hh.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function pb(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function mb(n){return .35+.65*(.5+.5*Math.sin(n/120))}function gb(n,e){return n&&e>0}function xb(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{n.width=window.innerWidth,n.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(l){const c=document.createElement("div");for(c.className="alert",c.textContent=l,t.append(c),setTimeout(()=>c.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function o(l,c,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(l+Math.sin(d)*f,c-Math.cos(d)*f),e.lineTo(l+Math.sin(d+2.55)*f*.75,c-Math.cos(d+2.55)*f*.75),e.lineTo(l+Math.sin(d-2.55)*f*.75,c-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(l){const c=n.width,d=n.height;e.clearRect(0,0,c,d);const f=l.palette,u=f.hud,h=Dd(l.heading,l.turretYaw);l.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",c/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",c/2,60),e.shadowBlur=0,e.textAlign="left");const m=c/2,v=M0+Nn;e.save(),e.beginPath(),e.arc(m,v,Nn+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(m,v,Nn,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(m,v,Nn*30/l.radarRange,0,Math.PI*2),e.stroke();const g=Ui(h,h),p=Nh(g,Nn);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(m,v),e.lineTo(m+p.x,v+p.y),e.stroke();const S=(U,P)=>{const B=cb(U-l.x,P-l.z,h,l.radarRange,Nn-3);return{x:m+B.x,y:v+B.y}},M=l.team===0?"#39ff6b":"#ff4433",_=l.team===0?"#ff4433":"#39ff6b";if(l.storm){e.fillStyle=u+"66";for(let U=0;U<60;U++){const P=Math.random()*Math.PI*2,B=Math.random()*Nn;e.fillRect(m+Math.sin(P)*B,v-Math.cos(P)*B,1.5,1.5)}}else{for(const U of l.bases){if(Math.hypot(U.x-l.x,U.z-l.z)>l.radarRange)continue;const P=S(U.x,U.z),B=U.team===l.team?M:_;e.fillStyle=B+"22",e.fillRect(P.x-4,P.y-4,8,8),e.strokeStyle=B+"cc",e.lineWidth=2,e.strokeRect(P.x-4,P.y-4,8,8)}for(const U of l.allies){const P=S(U.x,U.z),B=Ui(U.heading,h),X=Ui(U.heading+U.turretYaw,h);o(P.x,P.y,B,U.super?8.5:6,M),e.strokeStyle=M+"cc",e.beginPath(),e.moveTo(P.x,P.y),e.lineTo(P.x+Math.sin(X)*11,P.y-Math.cos(X)*11),e.stroke()}if(l.known)for(const[U,P]of l.known){const B=S(P.x,P.z),X=l.tick-P.tick,re=P.source==="gunfire"||P.source==="ping"?Math.max(0,1-X/180):1,me=Math.floor(re*255),we=l.superIds.has(U),Xe=l.contactColors.get(U),Fe=Xe!==void 0?`#${Xe.toString(16).padStart(6,"0")}${me.toString(16).padStart(2,"0")}`:hb(U,me,we),J=l.tankHeadings.get(U)??P.heading,te=l.tankTurrets.get(U)??P.turretYaw??0;o(B.x,B.y,Ui(J,h),we?8.5:6,Fe);const _e=Ui(J+te,h);e.strokeStyle=Fe,e.beginPath(),e.moveTo(B.x,B.y),e.lineTo(B.x+Math.sin(_e)*11,B.y-Math.cos(_e)*11),e.stroke()}e.fillStyle="#35e0ff";for(const U of l.scanners){const P=S(U.x,U.z);e.beginPath(),e.moveTo(P.x,P.y-6),e.lineTo(P.x+6,P.y),e.lineTo(P.x,P.y+6),e.lineTo(P.x-6,P.y),e.closePath(),e.fill()}if(l.scanPulses.length){e.save(),e.beginPath(),e.arc(m,v,Nn,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const U of l.scanPulses){const P=S(U.x,U.z),B=Math.max(0,Math.min(1,U.progress));e.strokeStyle=`rgba(53,224,255,${(1-B).toFixed(3)})`,e.beginPath(),e.arc(P.x,P.y,5+B*26,0,Math.PI*2),e.stroke()}e.restore()}for(const U of l.mineBlips){const P=S(U.x,U.z);e.fillStyle=U.armed?f.worldCss:f.worldCss+"55",e.fillRect(P.x-2.5,P.y-2.5,5,5)}for(const U of l.caltropBlips){const P=S(U.x,U.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(P.x-3,P.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const U of l.shieldLines){const P=S(U.ax,U.az),B=S(U.bx,U.bz);e.beginPath(),e.moveTo(P.x,P.y),e.lineTo(B.x,B.y),e.stroke()}for(const U of l.missiles){const P=S(U.x,U.z),B=(U.targeted?7+Math.sin(l.tick*.4)*2:5)*U.scale,X=U.owned?f.worldCss:"#ff4433";o(P.x,P.y,Ui(U.heading,h),B,X)}if(l.bomber&&l.bomberBlip){const U=S(l.bomber.x,l.bomber.z);o(U.x,U.y,Ui(l.bomber.heading,h),8,l.bomberRun?f.worldCss:"#ff4433")}}if(l.threatBearing){const U=l.threatBearing.angle,P=Nn-5,B=m+Math.sin(U)*P,X=v-Math.cos(U)*P,re=Math.max(0,Math.min(1,l.threatBearing.progress)),me=re<.55?1:Math.max(0,(1-re)/.45),we=11+Math.sin(l.now/110)*2;o(B,X,U,we+4,`rgba(0,0,0,${(me*.75).toFixed(3)})`),o(B,X,U,we,`rgba(255,204,0,${me.toFixed(3)})`)}o(m,v,Ui(l.heading,h),8,f.worldCss);const A=Nh(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(m,v),e.lineTo(m+A.x,v+A.y),e.stroke(),e.font="13px monospace",e.textAlign="left",l.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(l.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(l.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(l.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${l.lives}`,12,52));const R=Math.floor(l.secondsLeft/60),L=Math.floor(l.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(R).padStart(2,"0")}:${String(L).padStart(2,"0")}`,m-Nn-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(l.radarRange)}M`,m-Nn-14,48),l.mode==="tdm"&&l.squadOrder&&(e.textAlign="left",e.fillStyle=M,e.fillText(`SQUAD · ${l.squadOrder==="follow"?"FOLLOW ME":l.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const I=l.mode==="tdm"?l.captures.filter(U=>U.progress>0||U.attackers>0):[];if(I.length){e.font="bold 11px monospace",e.textAlign="center";let U=Fh;for(const P of I){const B=P.baseTeam===l.team,X=P.attackers>0&&P.defenders>0,re=X?"#ffaa33":B?_:M,me=B?X?"BASE CONTESTED":"BASE UNDER ATTACK":X?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=re,e.fillText(`${me} · STAGE ${Math.min(P.stage+1,3)}/3 · ${Math.round(P.progress*100)}%`,c/2,U),e.fillStyle=re+"33",e.fillRect(c/2-120,U+5,240,5),e.fillStyle=re,e.fillRect(c/2-120,U+5,240*P.progress,5),U+=24}e.textAlign="left"}const T=`${Fh+I.length*24+8}px`;if(t.style.top!==T&&(t.style.top=T),l.alive&&!l.bomberRun){const U=l.aim?Math.max(24,Math.min(c-24,l.aim.x*c)):c/2,P=l.aim?Math.max(24,Math.min(d-54,l.aim.y*d)):d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(U-10,P),e.lineTo(U-4,P),e.moveTo(U+4,P),e.lineTo(U+10,P),e.moveTo(U,P-10),e.lineTo(U,P-4),e.moveTo(U,P+4),e.lineTo(U,P+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(U,P,15,-Math.PI/2,-Math.PI/2+Math.PI*2*l.cooldownFrac),e.stroke();const B=P-l.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(U-6,B),e.lineTo(U+6,B),e.stroke(),l.aim){const X=l.aim.moon?"MOON · 384,400 km":l.aim.hit?`${Math.round(l.aim.distance)}m`:"---";e.font="bold 11px monospace",e.textAlign="left",e.textBaseline="top";const re=e.measureText(X).width;let me=U+20;me+re>c-8&&(me=U-20-re),e.fillStyle="rgba(0,0,0,0.6)",e.fillRect(me-2,P+14,re+4,14),e.fillStyle=l.aim.moon?f.hud:f.worldCss+"dd",e.fillText(X,me,P+15),e.textBaseline="alphabetic",e.textAlign="left"}if(l.threatBearing){const X=Math.max(0,Math.min(1,l.threatBearing.progress)),re=X<.55?1:Math.max(0,(1-X)/.45),me=l.threatBearing.angle,we=27,Xe=U+Math.sin(me)*we,Fe=P-Math.cos(me)*we,J=U+Math.sin(me)*(we-8),te=P-Math.cos(me)*(we-8),_e=Math.cos(me)*6,Le=Math.sin(me)*6;e.strokeStyle=`rgba(0,0,0,${(re*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(J+_e,te+Le),e.lineTo(Xe,Fe),e.lineTo(J-_e,te-Le),e.stroke(),e.strokeStyle=`rgba(255,204,0,${re.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(J+_e,te+Le),e.lineTo(Xe,Fe),e.lineTo(J-_e,te-Le),e.stroke()}}if(l.deathcam){const U=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const P=e.measureText(l.deathcam).width;e.fillStyle=u+"20",e.fillRect(c/2-P/2-16,U-22,P+32,32),e.fillStyle=u,e.fillText(l.deathcam,c/2,U),e.textAlign="left"}if(l.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",c/2,d*.28),l.bomberSecondsLeft!==null){const U=Math.max(0,Math.ceil(l.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=U<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${U}s`,c/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",c/2,d*.28+38),e.textAlign="left"}if(l.alive&&l.missileLocks>0){const U=d*.82,P=mb(l.now),B=pb(l.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const X=e.measureText(B).width;e.fillStyle=u+Math.floor(P*32).toString(16).padStart(2,"0"),e.fillRect(c/2-X/2-16,U-22,X+32,32),e.strokeStyle=u+Math.floor(P*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(c/2-X/2-16,U-22,X+32,32),e.fillStyle=u+Math.floor(P*255).toString(16).padStart(2,"0"),e.fillText(B,c/2,U),e.textAlign="left"}if(l.alive&&gb(l.pointDefense,l.missileLocks)){const U=.7+.3*(.5+.5*Math.sin(l.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(U*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",c/2,d*.82+30),e.textAlign="left"}const E=d*.68,z=U=>{e.font="bold 13px monospace",e.textAlign="center";const P=e.measureText(U).width;e.fillStyle=u+"18",e.fillRect(c/2-P/2-12,E-19,P+24,28),e.fillStyle=u,e.fillText(U,c/2,E),e.textAlign="left"};if(l.spectator?z(l.respawnReady?`SPECTATING ${l.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${l.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(l.spectator.secondsLeft)}s`):l.respawnReady&&z("PRESS SPACE TO RESPAWN"),l.alive&&!l.bomberRun&&l.status.drive<=0){const U=l.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==U&&(i.textContent=U),i.style.display="block"}else i.style.display="none";l.alive&&l.selfDestructSeconds!==null&&l.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`,c/2,d-96),e.textAlign="left");const Y=[["HULL",l.status.hull],["CORE",l.status.core],["DRIVE",l.status.drive],["WEAPON",l.status.weapon]],K=50,ee=78,$=l.mobile?62:d-78;if(e.font="10px monospace",Y.forEach(([U,P],B)=>{const X=$+B*14;e.fillStyle=u+"cc",e.fillText(U,12,X+4),e.fillStyle=u+"22",e.fillRect(K,X-3,ee,7),e.fillStyle=P<.35?u:f.worldCss,e.fillRect(K,X-3,ee*P,7),e.strokeStyle=u+"77",e.strokeRect(K+.5,X-2.5,ee-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(P*100)}%`,K+ee+7,X+4)}),!l.mobile){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${l.streak}`,c-12,d-108);const U=[];if(l.powerups.missile&&U.push("1 MISSILE"),l.powerups.supertank&&U.push("2 SUPERTANK"),l.powerups.bomber&&U.push("3 BOMBER"),l.powerups.artillery&&U.push("4 ARTILLERY"),U.length&&(e.fillStyle="#ffaa33",e.fillText(U.join(" · "),c-12,d-94)),e.textAlign="left",l.ability){const P=l.ability.charges>0&&l.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=P?u:u+"77";const B=l.ability.charges<=0?" · EMPTY":l.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${l.ability.code} ×${l.ability.charges}${B}`,c-12,d-80),e.textAlign="left"}}l.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",c/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",l.killfeed.slice(-4).forEach((U,P)=>{const B=l.now-U.born,X=Math.max(0,1-B/6e3);e.fillStyle=u+Math.floor(X*220).toString(16).padStart(2,"0"),e.fillText(U.text,c-12,fb+P*14)}),e.textAlign="left"}return{canvas:n,selfDestructButton:i,draw:a,alert:r}}function vb(n,e){return(n?1:0)-(e?1:0)}function _b(n,e){return(n?1:0)-(e?1:0)}function Oh(n,e,t,i=3.2,s=9){const o=(e===0||n!==0&&Math.sign(e)!==Math.sign(n)?s:i)*Math.max(0,Math.min(t,.1));return n+Math.max(-o,Math.min(o,e-n))}const En=new Set;let Bh=!1,Gh=!1,Vh=!1,Wh=!1,gr=!1,xr=!1,ps=null,vr=null,Pl=!1;const tn={throttle:0,turn:0,turretYaw:0,gunPitch:0};let fl=!1,hl=!1,$r=0,Zr=0;const Mb=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyG","KeyH"]);function Sb(n){const e=n.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||Mb.has(n.code)&&(n.preventDefault(),En.add(n.code),n.repeat||(n.code==="Space"?gr=!0:n.code==="KeyE"?xr=!0:n.code==="Digit1"?ps="missile":n.code==="Digit2"?ps="supertank":n.code==="Digit3"?ps="bomber":n.code==="Digit4"?ps="artillery":n.code==="KeyB"?Pl=!0:n.code==="KeyF"?vr="follow":n.code==="KeyG"?vr="capture":n.code==="KeyH"&&(vr="defend")))}function yb(n){En.delete(n.code)}function Eb(){En.clear(),tn.throttle=0,tn.turn=0,tn.turretYaw=0,tn.gunPitch=0,fl=!1,hl=!1}function ya(n){const e=t=>Math.max(-1,Math.min(1,t));n.throttle!==void 0&&(tn.throttle=e(n.throttle)),n.turn!==void 0&&(tn.turn=e(n.turn)),n.turretYaw!==void 0&&(tn.turretYaw=e(n.turretYaw)),n.gunPitch!==void 0&&(tn.gunPitch=e(n.gunPitch))}function Ea(n,e){n==="fire"?(e&&!fl&&(gr=!0),fl=e):(e&&!hl&&(xr=!0),hl=e)}function Tb(){window.addEventListener("keydown",Sb),window.addEventListener("keyup",yb),window.addEventListener("blur",Eb)}function bb(){Pl=!0}function S0(n=1/60){const e=Bi();e.throttle=(En.has("KeyW")?1:0)-(En.has("KeyS")?1:0),e.turn=_b(En.has("KeyA"),En.has("KeyD"));const t=vb(En.has("ArrowLeft"),En.has("ArrowRight")),i=(En.has("ArrowUp")?1:0)-(En.has("ArrowDown")?1:0);$r=Oh($r,t,n),Zr=Oh(Zr,i,n),e.turretYaw=$r,e.gunPitch=Zr,(tn.throttle!==0||tn.turn!==0||tn.turretYaw!==0||tn.gunPitch!==0)&&(e.throttle=tn.throttle,e.turn=tn.turn,e.turretYaw=tn.turretYaw,e.gunPitch=tn.gunPitch,$r=e.turretYaw,Zr=e.gunPitch);const s=En.has("Space")||fl;s&&!Bh&&(gr=!0),Bh=s,e.fire=s;const r=En.has("KeyE")||hl;r&&!Gh&&(xr=!0),Gh=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const l=v=>Math.abs(v)>.15?v:0,c=l(a.axes[0]??0),d=l(a.axes[1]??0),f=l(a.axes[2]??0),u=l(a.axes[3]??0),h=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,m=!!a.buttons[2]?.pressed;if(h&&!Vh&&(gr=!0),m&&!Wh&&(xr=!0),Vh=h,Wh=m,c||d||f||u||h||m){e.throttle=-d,e.turn=-c,e.turretYaw=-f,e.gunPitch=-u,$r=e.turretYaw,Zr=e.gunPitch,e.fire=h,e.deploy=m;break}}return e.firePressed=gr,e.deployPressed=xr,ps&&(e.powerup=ps),Pl&&(e.selfDestruct=!0),vr&&(e.aiOrder=vr),e}function Co(n){gr=!1,xr=!1,ps=null,vr=null,Pl=!1,n&&(n.firePressed=!1,n.deployPressed=!1,n.powerup=void 0,n.selfDestruct=!1,n.aiOrder=void 0)}const Zn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class Ab{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new mt;i.setAttribute("position",new Ln(this.pos,3).setUsage(Kd)),i.setAttribute("color",new Ln(this.col,3).setUsage(Kd));const s=new cd({vertexColors:!0,blending:_o,depthWrite:!1,transparent:!0,fog:t});this.object=new rm(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,l,c,d,f=.5,u=0,h=0,m=0){const v=this.cursor++%this.max*15,g=this.p;g[v]=e,g[v+1]=t,g[v+2]=i,g[v+3]=s,g[v+4]=r,g[v+5]=o,g[v+6]=a,g[v+7]=a,g[v+8]=f,g[v+9]=l,g[v+10]=c,g[v+11]=d,g[v+12]=u,g[v+13]=h,g[v+14]=m}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],l=t[s+14];o===0&&a===0&&l===0&&(o=t[s+3],a=t[s+4],l=t[s+5]);const c=Math.hypot(o,a,l)||1,d=t[s+8]/c;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*d,this.pos[r+4]=t[s+1]-a*d,this.pos[r+5]=t[s+2]-l*d;const f=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*f,this.col[r+1]=this.col[r+4]=t[s+10]*f,this.col[r+2]=this.col[r+5]=t[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const Ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Rb=new lm(-1,1,1,-1,0,1);class Cb extends mt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const wb=new Cb;class y0{constructor(e){this._mesh=new Nt(wb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class zu extends Ho{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ar.clone(e.uniforms),this.material=new un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xh extends Ho{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Pb extends Ho{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Lb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ne);this._width=i.width,this._height=i.height,t=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zu(Ka),this.copyPass.material.blending=Ti,this.clock=new $x}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xh!==void 0&&(o instanceof Xh?i=!0:o instanceof Pb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Db extends Ho{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ze}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Ib={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Pr extends Ho{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(r,o,{type:bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Pn(r,o,{type:bi});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Pn(r,o,{type:bi});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=Ib;this.highPassUniforms=Ar.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ar.clone(Ka.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,blending:_o,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new Gn,this._fsQuad=new y0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new un({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}Pr.BlurDirectionX=new Ne(1,0);Pr.BlurDirectionY=new Ne(0,1);const zb={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ne(1/1024,1/512)}},vertexShader:`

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

		}`},kb={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new Ne(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function Ub(n,e,t){const i=n.getDrawingBufferSize(new Ne),s=new Pn(i.x,i.y,{type:Qn,samples:8}),r=new Lb(n,s);r.addPass(new Db(e,t));const o=new Pr(new Ne(i.x,i.y),.9,.5,0);r.addPass(o);const a=new zu(zb);a.uniforms.resolution.value.set(1/i.x,1/i.y),r.addPass(a);const l=new zu(kb);l.uniforms.uRes.value.set(i.x,i.y),r.addPass(l);let c=new Sf(i.x,i.y);return l.uniforms.tPrev.value=c,{composer:r,bloom:o,crt:l,render(d){l.uniforms.uTime.value=d,r.render(),n.copyFramebufferToTexture(c)},resize(d,f){r.setSize(d,f);const u=n.getDrawingBufferSize(new Ne);l.uniforms.uRes.value.set(u.x,u.y),a.uniforms.resolution.value.set(1/u.x,1/u.y),c.dispose(),c=new Sf(u.x,u.y),l.uniforms.tPrev.value=c}}}const qh=1931834,js=Math.PI*2,ku=-350,Uu=210,Nu=-520,E0=14;function Nb(n){const e=(B,X)=>new ev(400,80,B,X),t=new fd(900,32,16);t.setAttribute("color",new ct(new Float32Array(t.attributes.position.count*3),3));const i=new Gn({vertexColors:!0,side:dn,depthWrite:!1,depthTest:!1,fog:!1}),s=new Nt(t,i);s.renderOrder=-100,s.frustumCulled=!1,n.add(s);const r=(B,X)=>{const re=t.attributes.position,me=t.attributes.color,we=new Ze(B),Xe=new Ze(X),Fe=new Ze;for(let J=0;J<re.count;J++){const te=Math.max(0,Math.min(1,re.getY(J)/900));Fe.copy(Xe).lerp(we,Math.pow(te,.55)),me.setXYZ(J,Fe.r,Fe.g,Fe.b)}me.needsUpdate=!0};r(198405,726800);const o=new Gn({color:593418}),a=new Nt(new ko(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,n.add(a);const l=[],c=256;for(let B=0;B<c;B++){const X=B/c*js,re=14+22*Math.abs(Math.sin(X*3.1))+12*Math.abs(Math.sin(X*7.3+1.7))+6*Math.sin(X*13.7);l.push(Math.sin(X)*620,re,Math.cos(X)*620)}new mt().setAttribute("position",new ct(l,3));const f=[];for(let B=0;B<c;B++){const X=B*3,re=(B+1)%c*3;f.push(l[X],l[X+1],l[X+2],l[re],l[re+1],l[re+2])}const u=pt(qh,1.1,{fog:!1});n.add(Jt(f,u));const h=[];for(let B=0;B<c;B++){const X=B*3,re=(B+1)%c*3;h.push(l[X],-2,l[X+2],l[re],-2,l[re+2],l[re],l[re+1],l[re+2],l[X],-2,l[X+2],l[re],l[re+1],l[re+2],l[X],l[X+1],l[X+2])}const m=new mt;m.setAttribute("position",new ct(h,3));const v=new Gn({color:1055251,side:cn,fog:!1}),g=new Nt(m,v);n.add(g);const p=.9,S=Math.sin(p)*620,M=Math.cos(p)*620,_=[[0,95],[22,64],[44,40],[64,24],[76,15]],A=10,R=[];for(const[B,X]of _)for(let re=0;re<A;re++){const me=re/A*js,we=(re+1)/A*js;R.push(S+Math.sin(me)*X,B,M+Math.cos(me)*X,S+Math.sin(we)*X,B,M+Math.cos(we)*X)}const L=[];for(let B=0;B<_.length-1;B++){const[X,re]=_[B],[me,we]=_[B+1];for(let Xe=0;Xe<A;Xe++){const Fe=Xe/A*js,J=(Xe+1)/A*js,te=[S+Math.sin(Fe)*re,X,M+Math.cos(Fe)*re],_e=[S+Math.sin(J)*re,X,M+Math.cos(J)*re],Le=[S+Math.sin(J)*we,me,M+Math.cos(J)*we],be=[S+Math.sin(Fe)*we,me,M+Math.cos(Fe)*we];L.push(...te,..._e,...Le,...te,...Le,...be)}}for(let B=0;B<A;B++){const X=B/A*js;for(let re=0;re<_.length-1;re++){const[me,we]=_[re],[Xe,Fe]=_[re+1];R.push(S+Math.sin(X)*we,me,M+Math.cos(X)*we,S+Math.sin(X)*Fe,Xe,M+Math.cos(X)*Fe)}}const I=new mt;I.setAttribute("position",new ct(L,3));const T=new Gn({color:1445643,side:cn,fog:!1});n.add(new Nt(I,T));const E=pt(qh,1.2,{fog:!1});n.add(Jt(R,E));const z=new F(S,78,M),O=[],Y=ku,K=Uu,ee=Nu,$=E0;for(let B=0;B<=40;B++){const X=Math.PI*.25+B/40*Math.PI*1.5;O.push(Y+Math.cos(X)*$,K+Math.sin(X)*$,ee)}for(let B=40;B>=0;B--){const X=Math.PI*.25+B/40*Math.PI*1.5;O.push(Y+6+Math.cos(X)*$*.92,K+Math.sin(X)*$*.92,ee)}const U=[];for(let B=0;B<O.length/3-1;B++){const X=B*3,re=X+3;U.push(O[X],O[X+1],O[X+2],O[re],O[re+1],O[re+2])}const P=pt(10485696,1.2,{fog:!1});return n.add(Jt(U,P)),{crater:z,mountainMat:u,mountainFaceMat:v,volcanoMat:E,volcanoFaceMat:T,moonMat:P,setSky:r,groundMat:o,makeGrid:e}}function Fb(n){const e=[],t=[],i=pe;for(const o of n){const a=o.x-i/2,l=o.x+i/2,c=0,d=i,f=o.z-i/2,u=o.z+i/2,h=[[a,c,f],[l,c,f],[l,c,u],[a,c,u],[a,d,f],[l,d,f],[l,d,u],[a,d,u]],m=[[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const v of m)for(const g of[0,1,2,0,2,3])e.push(...h[v[g]]);for(let v=0;v<4;v++)t.push(...h[4+v],...h[4+(v+1)%4]);for(let v=0;v<4;v++)t.push(...h[v],...h[4+v])}const s=new mt;s.setAttribute("position",new ct(e,3));const r=new mt;return r.setAttribute("position",new ct(t,3)),{faces:s,edges:r}}function Hb(n){const e=pe/2;if(n.length>96){let s=1/0,r=1/0,o=1/0,a=-1/0,l=-1/0,c=-1/0;const d=[];for(const{off:h}of n){const m=Math.round(h[0]/pe),v=Math.round(h[1]/pe),g=Math.round(h[2]/pe);d.push([m,v,g]),s=Math.min(s,m),a=Math.max(a,m),r=Math.min(r,v),l=Math.max(l,v),o=Math.min(o,g),c=Math.max(c,g)}const f=xd({x:a-s+1,y:l-r+1,z:c-o+1});for(let h=0;h<n.length;h++){const[m,v,g]=d[h];bs(f,m-s,v-r,g-o,{type:n[h].type??"hull",hp:1})}const u=Ld(f,"silhouette",!0);return u.faces.dispose(),u.edges.translate((s-.5+f.size.x/2)*pe,(r-.5)*pe,(o-.5+f.size.z/2)*pe),u.edges}const t=[];for(const{off:s}of n){const[r,o,a]=s,l=[[r-e,o-e,a-e],[r+e,o-e,a-e],[r+e,o-e,a+e],[r-e,o-e,a+e],[r-e,o+e,a-e],[r+e,o+e,a-e],[r+e,o+e,a+e],[r-e,o+e,a+e]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of c)t.push(...l[d],...l[f])}const i=new mt;return i.setAttribute("position",new ct(t,3)),i}const rr={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,mouseAim:!1,volMaster:.8,volSfx:.8},T0="vectorzone-settings";function Ob(n){const e={...rr,...n??{}};return Oy.includes(e.ability)||(e.ability=rr.ability),Rr.includes(e.ability)||(e.ability=rr.ability),Rd.includes(e.map)||(e.map=rr.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function Bb(){try{const n=localStorage.getItem(T0);return n?Ob(JSON.parse(n)):{...rr}}catch{return{...rr}}}function _r(n){try{localStorage.setItem(T0,JSON.stringify(n))}catch{}}function Gb(n,e,t){const i=document.createElement("div");i.id="panel";const s=()=>{_r(n),t(n)},r=(T,E)=>{const z=document.createElement("label");z.className="row";const O=document.createElement("span");O.textContent=T,z.append(O,E),i.append(z)},o=document.createElement("button"),a=()=>{o.textContent=e[n.palette%e.length]};a(),o.onclick=()=>{n.palette=(n.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=n.safe,c.onchange=()=>{n.safe=c.checked,s()},r("safe mode",c);const d=document.createElement("input");d.type="range",d.min="0",d.max="2",d.step="0.1",d.value=String(n.bloom),d.oninput=()=>{n.bloom=Number(d.value),s()},r("bloom",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="1",f.step="0.1",f.value=String(n.crt),f.oninput=()=>{n.crt=Number(f.value),s()},r("crt",f);const u=document.createElement("input");u.type="checkbox",u.checked=n.shake,u.onchange=()=>{n.shake=u.checked,s()},r("shake",u);const h=document.createElement("input");h.type="range",h.min="50",h.max="90",h.step="5",h.value=String(n.fov),h.oninput=()=>{n.fov=Number(h.value),s()},r("fov",h);const m=document.createElement("input");m.type="range",m.min="0.5",m.max="1",m.step="0.25",m.value=String(n.res),m.oninput=()=>{n.res=Number(m.value),s()},r("res",m);const v=document.createElement("select");for(const T of Rd){const E=document.createElement("option");E.value=T,E.textContent=cl[T].label,v.append(E)}v.value=n.map,v.onchange=()=>{n.map=v.value,s()},r("map",v);const g=document.createElement("select");{const T=document.createElement("option");T.value="ffa",T.textContent="FFA";const E=document.createElement("option");E.value="tdm",E.textContent="TDM",g.append(T,E)}g.value=n.mode,g.onchange=()=>{n.mode=g.value,s()},r("mode",g);const p=document.createElement("select");for(const T of gd){const E=document.createElement("option");E.value=T.id,E.textContent=Rr.includes(T.id)?T.label:`${T.label} (LOCKED)`,E.disabled=!Rr.includes(T.id),p.append(E)}p.value=n.ability,p.onchange=()=>{n.ability=p.value,s()},r("loadout",p);const S=document.createElement("input");S.type="checkbox",S.checked=n.devMode,S.onchange=()=>{n.devMode=S.checked,s()},r("dev mode",S);const M=document.createElement("input");M.type="checkbox",M.id="setting-director",M.checked=n.director,M.onchange=()=>{n.director=M.checked,s()},r("director cam",M);const _=document.createElement("input");_.type="checkbox",_.id="setting-director-first",_.checked=n.directorFirstPerson,_.onchange=()=>{n.directorFirstPerson=_.checked,s()},r("director 1P",_);const A=document.createElement("input");A.type="checkbox",A.id="setting-ui",A.checked=n.showUi,A.onchange=()=>{n.showUi=A.checked,s()},r("ui",A);const R=document.createElement("input");R.type="checkbox",R.id="setting-mouse-aim",R.checked=n.mouseAim,R.onchange=()=>{n.mouseAim=R.checked,s()},r("mouse aim (slower)",R);const L=document.createElement("input");L.type="range",L.min="0",L.max="1",L.step="0.1",L.value=String(n.volMaster),L.oninput=()=>{n.volMaster=Number(L.value),s()},r("vol",L);const I=document.createElement("input");return I.type="range",I.min="0",I.max="1",I.step="0.1",I.value=String(n.volSfx),I.oninput=()=>{n.volSfx=Number(I.value),s()},r("sfx",I),i}function Vb(n,e,t){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const d=()=>{l.classList.toggle("active",n.mode==="ffa"),c.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),d())},c.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),d())},d(),a.append(l,c),s.append(a);const f=document.createElement("div");f.className="mode-row map-row";const u=new Map,h=()=>{for(const[C,D]of u)D.classList.toggle("active",n.map===C)};for(const C of Rd){const D=document.createElement("button");D.type="button",D.className="mode-card",D.textContent=cl[C].label,D.onclick=()=>{n.map!==C&&(n.map=C,e(n),h())},u.set(C,D),f.append(D)}h(),s.append(f);const m=document.createElement("div");m.className="ability-grid";const v=new Map;for(const C of gd){const D=Rr.includes(C.id),W=document.createElement("button");W.type="button",W.className="ability-card",W.disabled=!D;const ne=document.createElement("strong");ne.textContent=D?C.code:`${C.code}·LOCK`;const Q=document.createElement("span");Q.textContent=C.label;const le=document.createElement("small");le.textContent=D?C.description:`${C.description} Coming soon.`,W.append(ne,Q,le),W.onclick=()=>{if(D){n.ability=C.id,e(n);for(const[ke,qe]of v)qe.classList.toggle("selected",ke===C.id)}},v.set(C.id,W),m.append(W)}s.append(m);const g=document.createElement("div");g.className="mp-block";const p=document.createElement("div");p.className="mp-head",p.textContent="ONLINE MULTIPLAYER · WEBRTC";const S=document.createElement("div");S.className="mp-row",S.style.gridTemplateColumns="1fr 1fr 0.7fr";const M=(C,D,W,ne=S)=>{const Q=document.createElement("label"),le=document.createElement("span");le.textContent=C;const ke=document.createElement("input");return ke.type="text",ke.value=D,ke.placeholder=W,ke.spellcheck=!1,Q.append(le,ke),ne.append(Q),ke};let _="PILOT";try{_=localStorage.getItem("vectorzone-mp-name")||_}catch{}const A=M("JOIN CODE","","ABCDE");A.maxLength=8;const R=M("NAME",_,"PILOT"),L=document.createElement("label"),I=document.createElement("span");I.textContent="PLAYERS";const T=document.createElement("select");for(let C=2;C<=8;C++){const D=document.createElement("option");D.value=String(C),D.textContent=String(C),T.append(D)}T.value="2",L.append(I,T),S.append(L);const E=document.createElement("div");E.className="mp-row",E.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const z=(C,D,W)=>{const ne=document.createElement("label"),Q=document.createElement("span");Q.textContent=C;const le=document.createElement("select");for(const[ke,qe]of D){const w=document.createElement("option");w.value=ke,w.textContent=qe,le.append(w)}return le.value=W,ne.append(Q,le),E.append(ne),le},O=z("MODE",[["ffa","FFA"],["tdm","TDM"]],"ffa"),Y=z("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),K=z("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let ee="",$="",U="";try{ee=localStorage.getItem("vectorzone-turn")||"",$=localStorage.getItem("vectorzone-turn-user")||"",U=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const P=document.createElement("details");P.className="mp-turn";const B=document.createElement("summary");B.textContent="TURN / RELAY (OPTIONAL)";const X=document.createElement("div");X.className="mp-row",X.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const re=M("TURN URL",ee,"turns:turn.example.com:5349?transport=tcp",X),me=M("USER",$,"vz",X),we=M("PASS",U,"secret",X),Xe=document.createElement("p");Xe.className="mp-note",Xe.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",P.append(B,X,Xe);const Fe=document.createElement("div");Fe.className="mp-actions";const J=document.createElement("button");J.type="button",J.className="mp-join",J.textContent="HOST ONLINE";const te=document.createElement("button");te.type="button",te.className="mp-join",te.textContent="JOIN ONLINE";const _e=()=>R.value.trim().slice(0,24)||"PILOT",Le=(C,D)=>{const W=_e();try{localStorage.setItem("vectorzone-mp-name",W)}catch{}const ne=new URL(window.location.href);ne.search="",ne.searchParams.set("webrtc",C),ne.searchParams.set("code",D),ne.searchParams.set("name",W),ne.searchParams.set("players",T.value),ne.searchParams.set("mode",O.value),ne.searchParams.set("map",Y.value),ne.searchParams.set("ability",K.value);const Q=re.value.trim(),le=me.value.trim(),ke=we.value;if(Q&&le&&ke){ne.searchParams.set("turn",Q),ne.searchParams.set("turnUser",le),ne.searchParams.set("turnPass",ke);try{localStorage.setItem("vectorzone-turn",Q),localStorage.setItem("vectorzone-turn-user",le),localStorage.setItem("vectorzone-turn-pass",ke)}catch{}}return ne.toString()};J.onclick=()=>{const C="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let D="";for(let W=0;W<5;W++)D+=C[Math.floor(Math.random()*C.length)];window.location.assign(Le("host",D))},te.onclick=()=>{const C=A.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(C.length<4){A.focus();return}window.location.assign(Le("join",C))},Fe.append(J,te);const be=document.createElement("p");be.className="mp-note",be.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",g.append(p,S,E,Fe,be,P),s.append(g);const Qe=document.createElement("p");Qe.className="menu-hint",Qe.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(Qe);const It=document.createElement("div");It.className="menu-footer";const k=document.createElement("span");k.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${cl[n.map].label}`;const x=document.createElement("button");x.type="button",x.id="start-match",x.textContent="START MATCH",x.onclick=t,It.append(k,x),s.append(It);for(const[C,D]of v)D.classList.toggle("selected",C===n.ability);return i}function kn(n,e,t){return n+(e-n)*t}function Yh(n,e,t){const i=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+i*t}function Wb(n){let e;return n.kind==="turret"?(e=Pm(n.id,n.team,n.x,n.z,n.heading),e.dormant=!1):n.kind==="player"?e=ir(n.id,n.x,n.z,n.heading,n.team,!0):e=yd(n.id,n.kind,n.x,n.z,n.heading,n.team,n.human),e.spawnTick=-1e3,e}function yc(n,e){e.reset&&(n.size.x=e.reset.size[0],n.size.y=e.reset.size[1],n.size.z=e.reset.size[2],n.cells=e.reset.cells.map(t=>t?{type:t.type,hp:t.hp}:null),n.rev++)}function Xb(n,e){if(e.kind==="tank"){const i=n.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){yc(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let t=n.structures.find(i=>i.id===e.id);if(!t&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};yc(i,e),t={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},n.structures.push(t);return}if(t){if(e.reset){yc(t.grid,e);return}for(const i of e.changes??[])t.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:t.grid.cells[i.index];t.grid.rev++}}function qb(n,e,t={}){const i=t.previous??null,s=t.alpha??1,r=t.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;n.tick=e.tick,n.phase=e.phase,n.teamScores=[e.teamScores[0],e.teamScores[1]],n.matchWinner=e.matchWinner,n.stormUntil=e.stormUntil,n.volcano.state=e.volcanoState,n.captures=e.captures.map(u=>({...u}));const a=new Map,l=new Set;for(const u of e.tanks){l.add(u.id),a.set(u.id,u.kind);let h=n.tanks.find(S=>S.id===u.id);const m=h?h.mpKind:void 0,v=h!==void 0&&!h.alive&&u.alive;if(!h||m!==u.kind||v){h=Wb(u),h.mpKind=u.kind,!u.human&&u.kind!=="player"&&n.brains.set(u.id,Rl(u.kind));const S=n.tanks.findIndex(M=>M.id===u.id);S>=0?n.tanks[S]=h:n.tanks.push(h)}const g=o?.get(u.id),p=g&&g.alive&&u.alive&&u.id!==r?s:1;h.x=g?kn(g.x,u.x,p):u.x,h.z=g?kn(g.z,u.z,p):u.z,h.heading=g?Yh(g.heading,u.heading,p):u.heading,h.speed=u.speed,h.turretYaw=g?Yh(g.turretYaw,u.turretYaw,p):u.turretYaw,h.gunPitch=g?kn(g.gunPitch,u.gunPitch,p):u.gunPitch,h.alive=u.alive}n.tanks=n.tanks.filter(u=>l.has(u.id));const c=i?new Map(i.missiles.map(u=>[u.id,u])):null;n.missiles=e.missiles.map(u=>{const h=c?.get(u.id),m=h?kn(h.x,u.x,s):u.x,v=h?kn(h.y,u.y,s):u.y,g=h?kn(h.z,u.z,s):u.z;return{id:u.id,pos:[m,v,g],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;n.shells=e.shells.map(u=>{const h=d?.get(u.id);return{id:u.id,owner:u.owner,pos:h?[kn(h.x,u.x,s),kn(h.y,u.y,s),kn(h.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(n.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(n.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),n.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),n.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),n.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),n.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;n.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[kn(f.x,e.bomber.x,s),kn(f.y,e.bomber.y,s),kn(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,n.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?n.abilities.set(u.id,{...u.ability}):n.abilities.delete(u.id);for(const u of e.gridDeltas)Xb(n,u);n.events=e.events,Vm(n);for(const u of e.players)u.threat?n.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):n.threats.delete(u.id),u.lastHitSource?n.lastHitSource.set(u.id,u.lastHitSource):n.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class a2{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const t=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=t,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==jT){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,t=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:t}}sendCommand(e){if(!this.connected)return;const t=this.pendingCommand,i={...e,firePressed:e.firePressed||t?.firePressed===!0,deployPressed:e.deployPressed||t?.deployPressed===!0,selfDestruct:e.selfDestruct||t?.selfDestruct===!0,artilleryFire:e.artilleryFire||t?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||t?.artilleryCancel===!0,powerup:e.powerup??t?.powerup,aiOrder:e.aiOrder??t?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function Kh(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function Yb(n){const e=al(n);return{hull:Kh(On(n.hull,"hull")+On(n.turret,"hull"),n.maxHp.hull),core:Kh(On(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function b0(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function Kb(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function $b(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function Zb(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function jb(n){return n<5?(1-n/5)*.18:0}const Jb=900,Qb=1400,eA=2200;function tA(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="artillery"?"ARTILLERY":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.source==="drone"?"BASE DRONE":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function nA(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function iA(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?Jb:eA))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=Qb))return{...n,stage:"spectator",startedAt:e};return n}const Id=3800939,ot=new Ny({antialias:!0});ot.setPixelRatio(Math.min(window.devicePixelRatio,2));ot.setSize(window.innerWidth,window.innerHeight);ot.info.autoReset=!1;document.body.appendChild(ot.domElement);const tt=new Nx;tt.background=new Ze(0);tt.fog=new ld(0,60,260);const ao=tt.fog,Be=new Hn(60,window.innerWidth/window.innerHeight,.1,2e3),Ta=new F,ba=new F,jr=new F,ft={x:.5,y:.5,distance:0,hit:!1,moon:!1,active:!1,missFrames:0,moonFrames:0};function sA(n,e){const t=ku-n[0],i=Uu-n[1],s=Nu-n[2],r=t*e[0]+i*e[1]+s*e[2];if(r<=0)return!1;const o=n[0]+e[0]*r-ku,a=n[1]+e[1]*r-Uu,l=n[2]+e[2]*r-Nu,c=E0+5;return o*o+a*a+l*l<=c*c}const xo=document.getElementById("stats"),zd=new Gn({color:0,side:cn}),wo=pt(Id,2.7),$a=pt(3800939,2.7),Jr=pt(16729139,2.7),rA=pt(1534772,2.4),oA=pt(8002070,2.4),A0=pt(Id,1.6),R0=pt(Id,2),aA=pt(16755251,2.8,{fog:!1}),lA=new Gn({color:16739115,fog:!1,depthWrite:!1}),cA=pt(16729139,2),uA=pt(3531007,2),Te=Bb(),Kt=sb(Te.volMaster,Te.volSfx),Ct=new URLSearchParams(window.location.search);let Ll=Ct.get("perf")==="1";const Lt=Ct.get("demo")==="1"||Ct.get("ai")==="1",dA=Math.max(1,Math.min(10,Number(Ct.get("minutes")??5)||5)),fA=Math.round(dA*60*n0),hA=Ct.get("seed")?Math.abs(Math.floor(Number(Ct.get("seed"))||0))>>>0:11827170,C0=n=>n==="maze"?"maze":n==="battleground"?"battleground":"classic",pA=C0(Ct.get("map")),mA=Ct.get("mode")==="tdm"?"tdm":"ffa";Lt&&(Te.map=pA,Te.mode=mA,Te.ability="mines",Te.director=!0,Te.directorFirstPerson=!1);const fi=Ct.get("webrtc"),jn=(Ct.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),w0=!Lt&&(fi==="host"||fi==="join")&&jn.length>=4,Po=jn||"LOBBY",ms=Ct.get("mode")==="tdm"?"tdm":"ffa",gs=Math.max(2,Math.min(8,Number(Ct.get("players")??2)||2)),xs=C0(Ct.get("map")),Aa=Ct.get("ability"),vs=Aa==="scanner"||Aa==="shield"||Aa==="caltrops"?Aa:"mines",$h=(Ct.get("turn")??"").split(",").map(n=>n.trim()).filter(Boolean),Zh=Ct.get("turnUser")??"",jh=Ct.get("turnPass")??"",gA=$h.length&&Zh&&jh?{urls:$h,username:Zh,credential:jh}:void 0,P0=Ct.get("seed")?Math.abs(Math.floor(Number(Ct.get("seed"))||0))>>>0:JT(jn||Po),xA=(Ct.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),vA=(()=>{try{const n="vectorzone-peer-token";let e=sessionStorage.getItem(n);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(n,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),N=w0?Sc(P0,xs,vs,ms,{humanCount:gs,ffaEdgeSpawns:ms==="ffa"}):Lt?Sc(hA,Te.map,Te.ability,Te.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:fA}):Sc(11827170,Te.map,Te.ability,Te.mode,{denseForest:Te.map==="classic",ffaEdgeSpawns:!0});if(Lt&&Te.mode==="ffa"){N.lives=999;const n=N.players.get(0);n&&(n.lives=999)}const Jh=Lt?Rl("slow"):null;let he=N.tanks[0],$e=0,je=null,Un=null,ls=null,oi=null,Ra=null,Qh=new Set,Qr=-1,an=null,Za=!1,Fn=new Map,Ot=null,lo=0,ep=-1,pl=null,Fu=!1;const er=new Map;function Hu(n){return Nr(n,[0,pe,n.turret.size.z/2*pe+.15])}function _A(){if(!pl)return null;const n=Hu(he),e={...he,...pl},t=Hu(e);return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}let tp="",Mr=null,ys="",eo="",yn=null,Cn=null,Ou=null,to=null,np=0,Ec=!1;function Bu(n){Ot={x:n.x,z:n.z,heading:n.heading,speed:n.speed,turretYaw:n.turretYaw,gunPitch:n.gunPitch},lo=0}function ml(n,e){return Math.atan2(Math.sin(n-e),Math.cos(n-e))}let Wi=1;const At={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Gt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},ip={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Ye={x:0,y:0,z:0},qn=n=>n,mn=(n,e)=>n+(e-n)*Wi,sp=(n,e)=>n+ml(e,n)*Wi;function MA(n){for(const e of n.tanks){if(!e.alive)continue;const t=qn(e);t._px=e.x,t._pz=e.z,t._ph=e.heading,t._pt=e.turretYaw,t._pg=e.gunPitch}for(const e of n.shells){const t=qn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}for(const e of n.defenseShots){const t=qn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}for(const e of n.missiles){const t=qn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}if(n.bomber){const e=qn(n.bomber);e._px=n.bomber.pos[0],e._py=n.bomber.pos[1],e._pz=n.bomber.pos[2]}for(const e of n.drones){const t=qn(e);t._px=e.x,t._py=e.y,t._pz=e.z}for(const e of n.chunks){const t=qn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2],t._pa=e.angle}}function Js(n,e){const t=qn(n);if(je||t._px===void 0||Wi>=1){e.x=n.x,e.z=n.z,e.heading=n.heading,e.turretYaw=n.turretYaw,e.gunPitch=n.gunPitch;return}e.x=mn(t._px,n.x),e.z=mn(t._pz,n.z),e.heading=sp(t._ph,n.heading),e.turretYaw=sp(t._pt,n.turretYaw),e.gunPitch=mn(t._pg,n.gunPitch)}function no(n,e){const t=qn(n);if(je||t._px===void 0||Wi>=1){e.x=n.pos[0],e.y=n.pos[1],e.z=n.pos[2];return}e.x=mn(t._px,n.pos[0]),e.y=mn(t._py,n.pos[1]),e.z=mn(t._pz,n.pos[2])}function SA(n,e){if(!e.alive){Bu(e);return}const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=ml(e.heading,n.heading),o=ml(e.turretYaw,n.turretYaw),a=e.gunPitch-n.gunPitch;if(s>5||Math.abs(r)>1.2){Bu(e);return}(s>.6||Math.abs(r)>.3)&&(n.x+=t*.35,n.z+=i*.35,n.heading+=r*.35,n.speed+=(e.speed-n.speed)*.35),Math.abs(o)>.25&&(n.turretYaw+=o*.35),Math.abs(a)>.15&&(n.gunPitch+=a*.35)}function L0(){if(!oi)return;if(Fu){oi.textContent="RECONNECTING…",Qr=-1;return}if(!ls){oi.textContent="CONNECTING…",Qr=-1;return}if(ls.countdownEndsAt){const t=Math.max(0,ls.countdownEndsAt-Date.now()),i=Math.ceil(t/1e3);i>0&&i<=3&&i!==Qr&&(Qr=i,Kt.ui("countdown")),oi.textContent=t>0?`STARTING IN ${(t/1e3).toFixed(1)}S`:"STARTING…";return}Qr=-1;const n=ls.players.length;if(n<2){oi.textContent="WAITING FOR PLAYERS";return}const e=ls.ready.length;oi.textContent=e<n?`${e} / ${n} READY`:"READY"}async function yA(){const n=`webrtc|${jn}|${gs}|${xs}|${vs}`;if(tp===n&&Mr){yn&&(yn.src=Mr);return}if(eo!==n){eo=n,yn&&(yn.classList.add("mp-qr-loading"),yn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",jn),e.searchParams.set("players",String(gs)),e.searchParams.set("mode",ms),e.searchParams.set("map",xs),e.searchParams.set("ability",vs);for(const s of["turn","turnUser","turnPass","relay"]){const r=Ct.get(s);r&&e.searchParams.set(s,r)}ys=e.toString(),Ou&&(Ou.value=ys);const{renderJoinQr:t}=await zp(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=t(ys);if(eo!==n)return;tp=n,Mr=i,yn&&(yn.src=i,yn.alt=`JOIN ${jn}`,yn.classList.remove("mp-qr-loading")),Cn&&(Cn.textContent=`SCAN TO JOIN · ${jn}`)}catch{Cn&&(Cn.textContent="QR UNAVAILABLE"),yn&&(yn.classList.remove("mp-qr-loading"),yn.alt="QR UNAVAILABLE")}finally{eo===n&&(eo="")}}}async function EA(){if(!Mr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(Mr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),Cn&&(Cn.textContent="QR IMAGE COPIED");return}}catch{}const n=document.createElement("a");n.href=Mr,n.download=`vectorzone-${Po}.png`,n.click(),Cn&&(Cn.textContent="QR IMAGE DOWNLOADED")}async function TA(){if(ys)try{await navigator.clipboard.writeText(ys),Cn&&(Cn.textContent="JOIN LINK COPIED")}catch{Cn&&(Cn.textContent=ys)}}function bA(){if(!an)return;const n=[...Fn.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);an.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${Po}`;const t=document.createElement("div");t.className="mp-score-head",t.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of n){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===$e?`${s.name} (YOU)`:s.name;const l=document.createElement("span");l.textContent=String(s.score).padStart(6,"0");const c=document.createElement("span");c.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,l,c,d,f),i.append(r)}an.append(e,t,i)}let rp=new Map,ri=null,op=null,dt=null,ja=null;function or(n,e=wo,t="silhouette"){const i=Ld(n,t),s=new Nt(i.faces,zd),r=ho(i.edges,e),o=new ds;return o.add(s,r),{group:o,mesh:s,lines:r,rev:n.rev,grid:n,edgeStyle:t}}const Es=[];let Lr=1/0;function Ca(n,e,t=""){if(n.rev===e.rev&&n.grid===e||Lr<=0)return;const i=performance.now(),s=Ld(e,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,md(n.lines,s.edges),n.rev=e.rev,n.grid=e,Dl++,Lr-=performance.now()-i,Ll&&(Es.push({label:t,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Es.length>300&&Es.shift())}function AA(n){const e={x0:0,y0:0,z0:0,x1:n.x-1,y1:n.y-1,z1:n.z-1},t=Math.max(n.x,n.y,n.z);if(t<24)return[e];const i=Math.floor(t/2),s={...e},r={...e};return n.x===t?(s.x1=i-1,r.x0=i):n.y===t?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function D0(n,e){let t=2166136261,i=!1;const s=n.size.x,r=n.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const l=a*s+o*s*r;for(let c=e.x0;c<=e.x1;c++){const d=l+c;n.cells[d]&&(i=!0,t=Math.imul(t^d+1,16777619))}}return{sig:t|0,hasCells:i}}function RA(n,e,t,i){const s=Pd(n,e,i),r=new Nt(s.faces,zd),o=ho(s.edges,t),a=new ds;a.add(r,o);const l=D0(n,e);return a.visible=l.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:l.sig,edgeStyle:i}}function I0(n,e,t=!1,i="cells"){const s=new ds,r={x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},o=(t?[r]:AA(n.size)).map(a=>{const l=RA(n,a,e,i);return s.add(l.group),l});return{group:s,chunks:o,rev:n.rev,grid:n}}function CA(n,e,t){Dl++,Ll&&(Es.push({label:n,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-t,t}),Es.length>300&&Es.shift())}function wA(n,e,t){if(Lr<=0)return;const i=performance.now(),s=Pd(e,n.bounds,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,md(n.lines,s.edges),Lr-=performance.now()-i,CA(t,n.bounds,i)}function PA(n,e,t){if(!(n.rev===e.rev&&n.grid===e)){for(const i of n.chunks){if(Lr<=0)return;const s=D0(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(wA(i,e,t),i.sig=s.sig)}n.rev=e.rev,n.grid=e}}const gl=N.mode==="tdm"?$a:wo,ar=or(he.hull,gl),pn=or(he.turret,gl),ap=new Map;function lp(n){let e=ap.get(n);return e||(e=pt(n,2.4),ap.set(n,e)),e}pn.group.position.set(he.turretPivot.x,he.turretPivot.y,he.turretPivot.z);pn.group.rotation.order="YXZ";ar.group.add(pn.group);tt.add(ar.group);let Dl=0;const Gu=new Map,z0=n=>n==="depot"?cA:n==="scan"||n==="beacon"?uA:A0,k0=n=>n==="rocks"?"cells":"silhouette";for(const n of N.structures){const e=I0(n.grid,z0(n.kind),n.indestructible===!0,k0(n.kind));e.group.position.set(n.x,0,n.z),tt.add(e.group),Gu.set(n.id,e)}const U0=new Gn({color:0,side:cn}),kd=pt(1931834,1.2);let xl=new Nt(new mt,U0),vl=Jt(new Float32Array(6),kd);xl.frustumCulled=!1;vl.frustumCulled=!1;tt.add(xl,vl);let cp=-1,up=0;const wa=new Map,dp=pt(3800939,1.4,{transparent:!0,opacity:.4}),fp=pt(16755251,2),LA=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),Pa=new Map,Tc=new Map,hp=pt(3800939,1.2,{transparent:!0,opacity:.6}),pp=pt(3531007,1.5,{transparent:!0,opacity:.55}),N0=pt(16726831,3.6,{transparent:!0,opacity:.8}),F0=new Gn({color:16726831,transparent:!0,opacity:.12,side:cn,depthWrite:!1,fog:!1}),Vu=Jt(new Float32Array(6),N0),lr=new Nt(new mt,F0);lr.frustumCulled=!1;tt.add(Vu,lr);let mp="",bc=0;const H0=pt(16758861,2,{transparent:!0,opacity:.85,fog:!1}),O0=new Gn({color:16758861,transparent:!0,opacity:.02,side:cn,depthWrite:!1,fog:!1}),Wu=Jt(new Float32Array(6),H0),cr=new Nt(new mt,O0);cr.frustumCulled=!1;tt.add(Wu,cr);let gp="";const xp=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},DA=pt(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),IA=pt(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),zA=pt(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),kA=pt(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of N.bases){const e=[];for(const r of n.stages){const o=r.radius;for(let a=0;a<48;a++){const l=a/48*Math.PI*2,c=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o,r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o)}}const t=n.stages[n.stages.length-1];e.push(t.x,.08,t.z,t.x,12,t.z),e.push(t.x-1,12,t.z,t.x+1,12,t.z),e.push(t.x,12,t.z-1,t.x,12,t.z+1),tt.add(Jt(new Float32Array(e),n.team===0?DA:IA));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),tt.add(Jt(new Float32Array(i),n.team===0?zA:kA))}let Sn=0;const Ni=new Float32Array(432),B0=pt(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),_l=Jt(Ni,B0);_l.visible=!1;tt.add(_l);let Ac=0;const co=new Map,La=new Map,Da=new Map,UA=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let _i=null;const NA=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),FA=pt(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),ur=Jt(NA,FA);ur.visible=!1;tt.add(ur);const HA=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),OA=pt(16755251,2.2,{fog:!1}),Ia=new Map,BA=Ss+Ro,GA=340,VA=(()=>{const n=[],e=(t,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=(o+1)/r*Math.PI*2;n.push(t+Math.sin(a)*s,0,i+Math.cos(a)*s,t+Math.sin(l)*s,0,i+Math.cos(l)*s)}};e(0,0,BA,48);for(let t=0;t<4;t++){const i=t/4*Math.PI*2;e(Math.sin(i)*Ss,Math.cos(i)*Ss,Ro,20)}return n.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(n)})(),G0=pt(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),dr=Jt(VA,G0);dr.visible=!1;tt.add(dr);const Yn={x:0,y:0,has:!1,click:!1,cancel:!1};ot.domElement.addEventListener("pointermove",n=>{Yn.x=n.clientX/window.innerWidth*2-1,Yn.y=-(n.clientY/window.innerHeight)*2+1,Yn.has=!0});ot.domElement.addEventListener("pointerdown",n=>{n.button===0&&(Yn.click=!0)});window.addEventListener("keydown",n=>{n.code==="Escape"&&(Yn.cancel=!0)});let Rc=!1;const vp=new Zx,_p=new Ne,WA=new Hi(new F(0,1,0),0),Cc=new F;let Lo=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(Lo=!Lo)});const Mp=new Float32Array(4096),Ml=Jt(new Float32Array(6),pt(16729139,1,{transparent:!0,opacity:.7}));Ml.visible=!1;tt.add(Ml);const V0=pt(1931834,.9,{transparent:!0,opacity:.5}),Ht=new Float32Array(18),Ja=Jt(Ht,V0);tt.add(Ja);const Et=xb();Et.selfDestructButton.addEventListener("click",bb);let Sp=-1e9;const Qs=[];let yp=!1;const Fi=[],Ep=Math.ceil(ab/1e3*60);function W0(){if(!he.alive)return null;const n=N.threats.get($e);if(!n||n.from===$e)return null;const e=N.tick-n.tick;if(e<0||e>Ep)return null;const t=N.lastHitSource.get($e);if(t!=="shell"&&t!=="missile"&&t!=="bomb")return null;const i=N.tanks.find(a=>a.id===n.from),s=N.awareness.get($e)?.get(n.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:db(r-he.x,o-he.z,Dd(he.heading,he.turretYaw)),progress:e/Ep}}const X0="vectorzone-scores";function XA(){try{return JSON.parse(localStorage.getItem(X0)??"[]")}catch{return[]}}function qA(){const n=Zn[Te.palette%Zn.length],e=document.createElement("div");if(e.id="gameover",je&&N.mode==="tdm"){const r=N.teamScores[0],o=N.teamScores[1],a=N.matchWinner!==null,l=a?N.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=document.createElement("h1");c.textContent=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(c,d),fi==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>je?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(je){const r=[...Fn.values()].sort((c,d)=>d.score-c.score||d.kills-c.kills||c.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),l=document.createElement("tr");for(const c of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=c,l.append(d)}a.append(l);for(const c of r){const d=document.createElement("tr");c.id===$e&&(d.className="me");const f=document.createElement("td");f.textContent=c.id===$e?`${c.name} (YOU)`:c.name;const u=document.createElement("td");u.textContent=String(c.score).padStart(6,"0");const h=document.createElement("td");h.textContent=`${c.kills} / ${c.deaths}`;const m=document.createElement("td");m.textContent=c.streak>0?`x${c.streak}`:"—",d.append(f,u,h,m),a.append(d)}if(e.append(a),fi==="host"){const c=document.createElement("button");c.type="button",c.textContent="REMATCH",c.onclick=()=>je?.rematch(),e.append(c)}else{const c=document.createElement("p");c.className="hint",c.textContent="WAITING FOR HOST TO REMATCH",e.append(c)}document.body.append(e);return}if(N.mode==="tdm"){const r=N.teamScores[0],o=N.teamScores[1],a=N.matchWinner!==null,l=a?N.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=XA();t.push({score:N.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem(X0,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=N.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(N.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===N.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code!=="KeyR"||N.phase!=="over"||(je?fi==="host"&&je.rematch():location.reload())});function YA(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new mt;return e.setAttribute("position",new ct(n,3)),e}const q0=new dd(.28,1.4,4);q0.rotateX(Math.PI/2);function KA(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new Vx(n);return t.colorSpace=Rn,t}const $A=new nm({map:KA(),transparent:!0,fog:!1,depthWrite:!1,blending:_o});function ZA(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new mt;return e.setAttribute("position",new ct(n,3)),e}const za=new F(0,he.turret.size.y*pe+.25,-.9),Tp=new Cs().setFromAxisAngle(new F(0,1,0),Math.PI);Tb();window.addEventListener("pointerdown",()=>Kt.unlock(),{passive:!0});window.addEventListener("keydown",()=>Kt.unlock());document.addEventListener("click",n=>{n.target instanceof Element&&n.target.closest("button")&&Kt.ui("click")});document.addEventListener("pointerover",n=>{const e=n.target instanceof Element?n.target.closest("button"):null;e&&!e.disabled&&Kt.ui("hover")},{passive:!0});document.addEventListener("change",n=>{n.target instanceof HTMLSelectElement&&Kt.ui("select")});document.addEventListener("visibilitychange",()=>Kt.setHidden(document.hidden));const Ki=document.createElement("div");Ki.id="touch-controls";Ki.hidden=!0;const Xu=Ct.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,Y0=[];let qu=null;const bp=n=>{const e=document.createElement("div");e.className=`touch-stick touch-${n}`;const t=document.createElement("div");t.className="touch-knob",e.append(t);let i=!1,s=-1;const r=l=>{const c=e.getBoundingClientRect(),d=Math.max(1,c.width/2);let f=(l.clientX-(c.left+d))/d,u=(l.clientY-(c.top+d))/d;const h=Math.hypot(f,u);h>1&&(f/=h,u/=h);const m=.12;f=Math.abs(f)<m?0:f,u=Math.abs(u)<m?0:u,t.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,ya(n==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,t.style.transform="translate(0, 0)",ya(n==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),i=!0,s=l.pointerId;try{e.setPointerCapture(l.pointerId)}catch{}r(l)}),e.addEventListener("pointermove",l=>{!i||l.pointerId!==s||(l.preventDefault(),r(l))});const a=l=>{l.pointerId===s&&(l.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},Yu=(n,e,t,i)=>{const s=document.createElement("button");s.type="button",s.textContent=n,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}t()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},io=(n,e,t="")=>Yu(n,t,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(Xu){document.body.classList.add("touch");const n=bp("drive"),e=bp("aim"),t=document.createElement("div");t.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let h=1;h<=4;h++){const m=io(i[h-1],`Digit${h}`,"touch-power");m.title=`${h}: ${i[h-1]}`,Y0.push(m),t.append(m)}const s=document.createElement("div");s.className="touch-cluster",s.append(t,n);const r=Yu("FIRE","touch-fire",()=>Ea("fire",!0),()=>Ea("fire",!1)),o=Yu("DEPLOY","touch-deploy",()=>Ea("deploy",!0),()=>Ea("deploy",!1));qu=o;const a=io("VIEW","KeyC","touch-view"),l=document.createElement("div");l.className="touch-action-row",l.append(o,a);const c=document.createElement("button");c.type="button",c.className="touch-fullscreen",c.textContent="⛶",c.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(c.textContent="HOME",c.title="Add to Home Screen for fullscreen",c.onclick=()=>Et.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):c.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const d=document.createElement("div");d.className="touch-orders",d.hidden=N.mode!=="tdm",d.append(io("FOLLOW","KeyF","touch-order"),io("CAPTURE","KeyG","touch-order"),io("DEFEND","KeyH","touch-order"));const f=document.createElement("div");f.className="touch-cluster",f.append(c,l,r,e),Ki.append(s,d,f),document.body.append(Ki);const u=document.createElement("div");u.id="rotate-hint",u.textContent="ROTATE TO LANDSCAPE",document.body.append(u)}const An=Nb(tt);let tr=An.makeGrid(Zn[0].gridCenter,Zn[0].grid);tt.add(tr);const Ut=new Ab(1024,!1);tt.add(Ut.object);let wc=0;const li=Ub(ot,tt,Be),Re={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},Qa=new tb;let Ap=Te.map,Rp=Te.mode,Cp=Te.ability,kt=!1,wp=null;function Ud(n){if(n.map!==Ap){Ap=n.map,_r(n),location.reload();return}if(n.mode!==Rp){Rp=n.mode,_r(n),location.reload();return}if(n.ability!==Cp){Cp=n.ability,!kt&&Rr.includes(n.ability)&&N.abilities.set(0,Cr(n.ability)),_r(n);return}const e=Zn[n.palette%Zn.length];Kt.setVolumes(n.volMaster,n.volSfx),Be.fov=n.fov,Be.updateProjectionMatrix(),ot.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),ot.setSize(window.innerWidth,window.innerHeight),li.resize(window.innerWidth,window.innerHeight);const t=ot.getDrawingBufferSize(new Ne);vm(t.x,t.y,ot.getPixelRatio()),wo.color.setHex(e.world),A0.color.setHex(e.world),R0.color.setHex(e.world),kd.color.setHex(e.rubble),V0.color.setHex(e.dim),An.mountainMat.color.setHex(e.dim),An.volcanoMat.color.setHex(e.dim),An.moonMat.color.setHex(e.moon),An.setSky(e.skyTop,e.skyHorizon),An.groundMat.color.setHex(e.ground),An.mountainFaceMat.color.setHex(e.mountain),An.volcanoFaceMat.color.setHex(e.volcano),ao.color.setHex(e.skyHorizon),tt.background.setHex(e.skyTop),tt.remove(tr),tr.geometry.dispose(),tr.material.dispose(),tr=An.makeGrid(e.gridCenter,e.grid),tt.add(tr);const i=new Ze(e.world);Re.tracer=[i.r*.7+.2,i.g*.7+.2,i.b*.7+.2],Re.spark=[i.r*.4,i.g*.9,i.b*.5],Re.hazard=e.hazard,Re.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const s=new Ze(e.dim);Re.smoke=[s.r*.6,s.g*.6,s.b*.6],xo.style.color=e.hud,xo.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,li.bloom.strength=n.bloom;const r=li.crt.uniforms;r.uScan.value=.22*n.crt,r.uVignette.value=.6*n.crt,r.uBarrel.value=.06*n.crt,r.uPersist.value=n.safe?0:.3*n.crt,r.uRoll.value=n.safe?0:.08*n.crt,r.uSafe.value=n.safe?1:0,zd.visible=!n.wireframe,U0.visible=!n.wireframe,!n.mouseAim&&!(Lt&&n.director&&!n.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),xo.style.display=n.showUi&&n.devMode?"":"none",Lo=n.devMode,Ll=n.devMode||Ct.get("perf")==="1",K0()}const Dr=document.createElement("button");Dr.id="options-toggle";Dr.textContent="OPTIONS";const Sl=Gb(Te,Zn.map(n=>n.label),Ud);Dr.onclick=()=>Sl.classList.toggle("open");document.body.append(Dr,Sl);Ud(Te);let Gi=!1,Ku=!1;const rt={active:!1,pos:new F,yaw:0,pitch:0,keys:new Set,dragging:!1},jA=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let yl=0,Do=0,el=!1;const Pp=.0022,ka=.6;function JA(){rt.active=!0,rt.pos.copy(Be.position);const n=new ei().setFromQuaternion(Be.quaternion,"YXZ");rt.yaw=n.y,rt.pitch=n.x}function QA(n){rt.active||JA();const e=(rt.keys.has("ShiftLeft")||rt.keys.has("ShiftRight")?70:22)*n,t=new Cs().setFromEuler(new ei(rt.pitch,rt.yaw,0,"YXZ")),i=new F(0,0,-1).applyQuaternion(t).normalize(),s=new F(1,0,0).applyAxisAngle(new F(0,1,0),rt.yaw);rt.keys.has("KeyW")&&rt.pos.addScaledVector(i,e),rt.keys.has("KeyS")&&rt.pos.addScaledVector(i,-e),rt.keys.has("KeyD")&&rt.pos.addScaledVector(s,e),rt.keys.has("KeyA")&&rt.pos.addScaledVector(s,-e),rt.keys.has("KeyE")&&(rt.pos.y+=e),rt.keys.has("KeyQ")&&(rt.pos.y-=e),Be.position.copy(rt.pos),Be.quaternion.copy(t)}function Lp(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);Be.position.set(n.x-Math.sin(e)*12.5,3.8,n.z-Math.cos(e)*12.5),Be.lookAt(Be.position.x+Math.sin(e)*t,Be.position.y+Math.sin(n.gunPitch),Be.position.z+Math.cos(e)*t)}function K0(){const n=Te.showUi;Et.canvas&&(Et.canvas.style.display=n?"":"none");const e=document.getElementById("alerts");e&&(e.style.display=n?"":"none"),Et.selfDestructButton&&(Et.selfDestructButton.style.display=n?"":"none"),typeof Dr<"u"&&(Dr.style.display=n?"":"none"),typeof Sl<"u"&&!n&&Sl.classList.remove("open"),typeof Ki<"u"&&(Ki.hidden=!n||!kt||N.phase==="over"),xo.style.display=n&&Te.devMode?"":"none"}function $0(){const n=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),t=document.getElementById("setting-ui");n&&(n.checked=Te.director),e&&(e.checked=Te.directorFirstPerson),t&&(t.checked=Te.showUi)}function e2(){Te.showUi=!Te.showUi,_r(Te),$0(),K0()}function t2(){!Lt||!Te.director||(Te.directorFirstPerson=!Te.directorFirstPerson,_r(Te),$0(),Te.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function n2(n){const t=n.target?.tagName;return t==="INPUT"||t==="SELECT"||t==="TEXTAREA"}window.addEventListener("keydown",n=>{if(!n2(n)){if(n.code==="KeyU"){e2();return}if(n.code==="KeyV"){t2();return}Lt&&Te.director&&!Te.directorFirstPerson&&jA.has(n.code)&&(rt.keys.add(n.code),n.preventDefault())}});window.addEventListener("keyup",n=>{rt.keys.delete(n.code)});window.addEventListener("blur",()=>rt.keys.clear());ot.domElement.addEventListener("click",()=>{if(Lt){if(!Te.director||Te.directorFirstPerson)return;ot.domElement.requestPointerLock?.();return}!Te.mouseAim||!kt||N.artilleryAim!==null||N.bomber?.playerControlled||ot.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===ot.domElement&&(yl=he.heading+he.turretYaw,Do=he.gunPitch,el=!0)});document.addEventListener("mousemove",n=>{!Te.mouseAim||Lt||document.pointerLockElement===ot.domElement&&(yl-=n.movementX*Pp,Do=Math.max(Tm,Math.min(bm,Do-n.movementY*Pp)))});ot.domElement.addEventListener("pointerdown",n=>{if(!(!Lt||!Te.director||Te.directorFirstPerson)){rt.dragging=!0;try{ot.domElement.setPointerCapture(n.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{rt.dragging=!1});ot.domElement.addEventListener("pointermove",n=>{if(!Lt||!Te.director||Te.directorFirstPerson||!rt.dragging||document.pointerLockElement===ot.domElement)return;const e=.0025;rt.yaw-=n.movementX*e,rt.pitch=Math.max(-1.5,Math.min(1.5,rt.pitch-n.movementY*e))});document.addEventListener("mousemove",n=>{if(!Lt||!Te.director||Te.directorFirstPerson||document.pointerLockElement!==ot.domElement)return;const e=.0022;rt.yaw-=n.movementX*e,rt.pitch=Math.max(-1.5,Math.min(1.5,rt.pitch-n.movementY*e))});const Z0="vectorzone-radar-range";let _s=ob;try{const n=Number(localStorage.getItem(Z0));go.some(e=>e===n)&&(_s=n)}catch{}function $u(n){const e=lb(_s,n);if(e!==_s){_s=e;try{localStorage.setItem(Z0,String(_s))}catch{}}}window.addEventListener("wheel",n=>{!kt||n.ctrlKey||n.metaKey||n.deltaY===0||(n.preventDefault(),$u(n.deltaY<0))},{passive:!1});window.addEventListener("keydown",n=>{kt&&(n.code==="BracketLeft"?$u(!1):n.code==="BracketRight"&&$u(!0))});window.addEventListener("keydown",n=>{n.code==="KeyC"&&(N.bomber?.playerControlled?Ku=!Ku:Gi=!Gi),!he.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(ri=Kb(b0(N.tanks,$e),ri,n.code==="ArrowRight"?1:-1))});function Pc(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;Ut.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Re.scorch[0],Re.scorch[1],Re.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const tl={cam:null},j0=4e3,vo=[];function i2(n){vo.push(n),vo.length>j0&&vo.shift()}const s2={samples:vo,limit:j0,reset:()=>{vo.length=0}};window.__vz={world:N,renderer:ot,debug:tl,perf:s2,hud:Et,audio:Kt,get radarRange(){return _s},get threatBearing(){return W0()},get killfeed(){return Fi},get mpShellOffsets(){return er},get mpPrediction(){return Ot},get mpAuthTank(){return pl},get chase(){return Gi},get aimReticle(){return ft.active?{...ft}:null},get mpSession(){return je},get mpPlayers(){return Fn},get enemyBodies(){return co},get rebuildLog(){return Es},aa:Qa,camera:Be,turretObj:pn.group,step:(n,e)=>{for(let t=0;t<e;t++)_0(N,n)},get rebuilds(){return Dl},get spectatorId(){return ri},get deathStage(){return dt?.stage??null},get deathLabel(){return ja},post:li,scene:tt,command:S0,sample:n=>{const t=ot.getDrawingBufferSize(new Ne),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){li.composer.renderToScreen=!1,li.composer.render();const a=new Uint8Array(9216*4);return ot.readRenderTargetPixels(li.composer.readBuffer,i,s,96,96,a),li.composer.renderToScreen=!0,Dp(a,96)}const r=new Pn(t.x,t.y,{type:Qn});ot.setRenderTarget(r),ot.render(tt,Be);const o=new Uint8Array(9216*4);return ot.readRenderTargetPixels(r,i,s,96,96,o),ot.setRenderTarget(null),r.dispose(),Dp(o,96)}};function Dp(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,d=n[c]+n[c+1]+n[c+2];s[a]+=d,d>60&&(t++,i[0]+=n[c],i[1]+=n[c+1],i[2]+=n[c+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let yi=0,Io=performance.now(),Lc=0,Ua=0,Ip=0;const Zu=Vb(Te,Ud,()=>{Kt.unlock(),Kt.ui("start"),kt=!0,Co(),yi=0,Io=performance.now(),Zu.remove()});if(Lt)kt=!0,Co(),yi=0,Io=performance.now(),Zu.remove();else if(!w0)document.body.append(Zu);else{const n=document.createElement("div");n.id="mp-connect",n.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(n),an=document.createElement("div"),an.id="mp-scoreboard",an.hidden=!0,document.body.append(an),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),Za=!0,an&&(an.hidden=!kt))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),Za=!1,an&&(an.hidden=!0))}),window.addEventListener("blur",()=>{Za=!1,an&&(an.hidden=!0)});const e=(i,s="")=>{ls=i,n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${Po}`;const a=document.createElement("p");a.className="mp-lobby-sub";const l=i?.mode??ms,c=i?.map??xs,d=i?.ability??vs,f=i?.capacity??gs;a.textContent=`${f} PLAYER ${l.toUpperCase()} · ${c.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const g of i.players){const p=document.createElement("li"),S=document.createElement("i");S.style.background=`#${g.color.toString(16).padStart(6,"0")}`;const M=document.createElement("span");M.textContent=g.id===$e?`${g.name} (YOU)`:g.name;const _=document.createElement("span");_.className="mp-ready-mark",_.textContent=i.ready.includes(g.id)?"READY":"—",p.append(S,M,_),u.append(p)}else{const g=document.createElement("li");g.textContent=s||"WAITING FOR PLAYERS",u.append(g)}const h=document.createElement("p");h.className="mp-lobby-status",h.textContent="CONNECTING…",oi=h;const m=document.createElement("div");if(m.className="mp-lobby-ready",i&&i.players.some(g=>g.id===$e)){const g=i.ready.includes($e),p=document.createElement("button");p.type="button",p.textContent=g?"CANCEL READY":"READY",p.onclick=()=>je?.setReady(!g),m.append(p)}const v=()=>{const g=document.createElement("div");g.className="mp-lobby-qr";const p=document.createElement("img");p.width=190,p.height=190,p.alt="BUILDING QR…",p.className="mp-qr-loading",yn=p;const S=document.createElement("p");S.className="mp-qr-note",S.textContent="SCAN TO JOIN",Cn=S;const M=document.createElement("input");M.type="text",M.readOnly=!0,M.className="mp-qr-link",M.placeholder="BUILDING JOIN LINK…",M.value=ys,Ou=M;const _=document.createElement("div");_.className="mp-qr-actions";const A=document.createElement("button");A.type="button",A.textContent="COPY QR",A.onclick=()=>{EA()};const R=document.createElement("button");return R.type="button",R.textContent="COPY LINK",R.onclick=()=>{TA()},_.append(A,R),g.append(p,S,M,_),g};if(fi==="host"){const g=document.createElement("div");g.className="mp-host-settings";const p=document.createElement("p");p.className="mp-qr-note",p.textContent="HOST SETTINGS",g.append(p);const S=document.createElement("div");S.className="mp-host-setting-row";const M=(ee,$,U)=>{const P=document.createElement("label"),B=document.createElement("span");B.textContent=ee;const X=document.createElement("select");for(const[re,me]of $){const we=document.createElement("option");we.value=re,we.textContent=me,X.append(we)}return X.value=U,P.append(B,X),S.append(P),X},_=M("MODE",[["ffa","FFA"],["tdm","TDM"]],i?.mode??ms),A=M("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??xs),R=M("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??vs),L=Math.max(2,i?.players.length??2),I=M("PLAYERS",Array.from({length:9-L},(ee,$)=>{const U=$+L;return[String(U),String(U)]}),String(Math.max(L,i?.capacity??gs))),T=document.createElement("button");T.type="button",T.textContent="APPLY & RESTART LOBBY",T.onclick=()=>{je?.rehost({mode:_.value==="tdm"?"tdm":"ffa",map:A.value==="maze"?"maze":A.value==="classic"?"classic":"battleground",ability:R.value,players:Number(I.value)})};const E=document.createElement("p");E.className="mp-qr-note",E.textContent="Changing settings restarts the lobby and clears ready state.",g.append(S,T,E);const z=document.createElement("div");z.className="mp-lobby-code";const O=document.createElement("p");O.className="mp-qr-note",O.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const Y=document.createElement("input");Y.type="text",Y.readOnly=!0,Y.className="mp-online-code",Y.value=jn;const K=document.createElement("button");K.type="button",K.textContent="COPY CODE",K.onclick=()=>{navigator.clipboard.writeText(jn).then(()=>{O.textContent="JOIN CODE COPIED"}).catch(()=>{Y.select()})},z.append(O,Y,K),r.append(o,a,u,g,m,z,v(),h),yA()}else r.append(o,a,u,m,h);n.append(r),L0()};e(null,`CONNECTING TO ${Po}…`);const t=i=>{je=i,i.onWelcome=s=>{Fu=!1,$e=s,he=N.tanks.find(r=>r.id===s)??N.tanks[0],e(je?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(fi==="join"&&(s.mode!==ms||s.map!==xs||s.ability!==vs||s.capacity!==gs)){const a=new URL(window.location.href);a.searchParams.set("players",String(s.capacity)),a.searchParams.set("mode",s.mode),a.searchParams.set("map",s.map),a.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(a.toString()),120);return}const r=new Set(s.players.map(a=>a.id));if(Ra){for(const a of r)Ra.has(a)||Kt.ui("join");for(const a of Ra)r.has(a)||Kt.ui("leave")}Ra=r;const o=new Set(s.ready);for(const a of o)Qh.has(a)||Kt.ui("ready");Qh=o,e(s)},i.onStarted=()=>{ls=null,oi=null,Kt.unlock(),Kt.ui("start"),kt=!0,Co(),yi=0,Io=performance.now(),n.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{n.isConnected||document.body.append(n),n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,n.append(r)},i.onClose=s=>{s&&(Fu=!0,Ot=null,kt=!1,n.isConnected||document.body.append(n),e(null,"CONNECTION LOST"),oi&&(oi.textContent="RECONNECTING…"))}};{n.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=fi==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${jn}…`,n.append(i),zp(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-BZh0VMbY.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:jn,name:xA,players:gs,map:xs,ability:vs,mode:ms,seed:P0,relayOnly:Ct.get("relay")==="1",turn:gA,token:vA};t(fi==="host"?new s(o):new r(o))}).catch(()=>{n.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",n.append(s)})}}function J0(n){requestAnimationFrame(J0);const e=performance.now(),t=Math.min((n-Io)/1e3,.25);Io=n,yi+=t,(!Lt||!Te.director)&&rt.active&&(rt.active=!1,rt.keys.clear());let i=S0(t);if(Lt){const x=i.aiOrder,C=N.tanks.find(D=>D.id===$e);C?.alive&&Jh?i=$m(N,Jh,C):i={...Bi(),firePressed:!0},x&&(i.aiOrder=x)}if(he.alive||(el=!1),Te.mouseAim&&!Lt&&kt&&he.alive&&!N.artilleryAim&&!N.bomber?.playerControlled&&document.pointerLockElement===ot.domElement){el||(yl=he.heading+he.turretYaw,Do=he.gunPitch,el=!0);const x=ml(yl,he.heading+he.turretYaw),C=Do-he.gunPitch;i.turretYaw=Math.max(-ka,Math.min(ka,x*2.6)),i.gunPitch=Math.max(-ka,Math.min(ka,C*2.6))}if(document.pointerLockElement===ot.domElement&&(N.artilleryAim!==null||N.bomber?.playerControlled||N.phase==="over")&&document.exitPointerLock(),fi==="host"&&kt&&(document.hidden?Ec=!0:Ec&&(Ec=!1,Et.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),Ki&&(Ki.hidden=!Te.showUi||!kt||N.phase==="over"),Xu){const x=je?Un?.powerups:N.powerups;if(x){const D=[x.missile,x.supertank,x.bomber,x.artillery];Y0.forEach((W,ne)=>{W.disabled=!D[ne],W.classList.toggle("ready",D[ne])})}const C=N.abilities.get($e);qu&&(qu.textContent=C?`DEPLOY ${C.charges}`:"DEPLOY")}je&&!kt&&L0(),je&&an&&Za&&kt&&(an.hidden=!1,bA()),kt&&N.artilleryAim&&Rc&&(_p.set(Yn.x,Yn.y),vp.setFromCamera(_p,Be),vp.ray.intersectPlane(WA,Cc)&&(i.artilleryAim={x:Cc.x,z:Cc.z}),Yn.click&&(i.artilleryFire=!0),Yn.cancel&&(i.artilleryCancel=!0));const s=[];let r=0,o=0;if(je){if(kt){const x=je.consume();if(x){rp=qb(N,x.snapshot,{previous:x.previous,alpha:x.alpha,localTankId:$e}),Fn=new Map(x.snapshot.players.map(Q=>[Q.id,Q])),Un=Fn.get($e)??null;const C=Un?.color;N.mode==="tdm"?gl.color.setHex(he.team===0?3800939:16729139):C!==void 0&&gl.color.setHex(C),N.artilleryAim=Un?.artilleryAim??null,N.artilleryWatchUntil=Un?.artilleryWatchUntil??0;const D=x.snapshot.tanks.find(Q=>Q.id===$e);pl=D??null;const W=N.artilleryAim!==null||N.tick<N.artilleryWatchUntil;if(!D||!D.alive||W||N.bomber?.playerControlled===!0)Ot=null;else if(Ot?x.snapshot.tick!==ep&&SA(Ot,D):Bu(D),ep=x.snapshot.tick,Ot){for(lo=Math.min(lo+t,ln*4);lo>=ln;){const Q={...he,...Ot};wm(Q,i,ln,N.arenaHalf),Ot.x=Q.x,Ot.z=Q.z,Ot.heading=Q.heading,Ot.speed=Q.speed,Ot.turretYaw=Q.turretYaw,Ot.gunPitch=Q.gunPitch,lo-=ln}he.x=Ot.x,he.z=Ot.z,he.heading=Ot.heading,he.speed=Ot.speed,he.turretYaw=Ot.turretYaw,he.gunPitch=Ot.gunPitch}const ne=new Set(N.shells.map(Q=>Q.id));for(const Q of er.keys())ne.has(Q)||er.delete(Q);for(const Q of N.shells)if(Q.owner===$e&&!er.has(Q.id)){const le=_A();le&&er.set(Q.id,le)}s.push(...x.events),o=1}}kt&&je.connected&&(i.aimDir=bu(he),je.sendCommand(i),Co(i)),kt&&performance.now()-np>2e3&&(np=performance.now(),je.connectionInfo().then(x=>{to=x})),yi=0}else if(kt&&N.phase!=="over"){if(!Lt&&N.tick>0){const x=At.heading+At.turretYaw,C=Math.cos(At.gunPitch);i.aimDir=[C*Math.sin(x),Math.sin(At.gunPitch),C*Math.cos(x)]}for(;yi>=ln;){const x=performance.now();je||MA(N),_0(N,[i]),Co(i),r+=performance.now()-x,s.push(...N.events),yi-=ln,o++}je||(Wi=Math.max(0,Math.min(1,yi/ln)))}else yi=0,Wi=1;(o>0||N.artilleryAim===null)&&(Yn.click=!1,Yn.cancel=!1);const a=performance.now();Lr=4,he=N.tanks.find(x=>x.id===$e)??N.tanks[0],Js(he,At),he.alive&&(dt=null,ja=null),Ca(ar,he.hull,"player-hull"),Ca(pn,he.turret,"player-turret");const l=N.volcano.state,c=l==="erupt"?50:l==="rumble"?18:l==="cooldown"?10:3;for(wc+=t;wc>=1/c;){wc-=1/c;const x=l==="erupt",C=x?45:l==="rumble"?28:12,D=x&&Math.random()<.4;Ut.spawn(An.crater.x+(Math.random()-.5)*C,An.crater.y+(Math.random()-.5)*8,An.crater.z+(Math.random()-.5)*C,(Math.random()-.5)*(x?12:4)+(x?6:0),(x?16:6)+Math.random()*(x?14:5),(Math.random()-.5)*(x?12:4),(x?10:5)+Math.random()*(x?8:4),D?Re.hazard[0]:Re.smoke[0]*1.4,D?Re.hazard[1]:Re.smoke[1]*1.4,D?Re.hazard[2]:Re.smoke[2]*1.4,(x?12:l==="rumble"?6:2.5)+Math.random()*(x?18:5))}if(An.volcanoMat.color.setHex(l==="erupt"?16739115:l==="rumble"?9062944:Zn[Te.palette%Zn.length].dim),kt&&N.phase==="play")for(const x of Qa.update(t,Math.random,Dd(he.heading,he.turretYaw)))if(x.kind==="tracer")Ut.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*80,x.dir[1]*80,x.dir[2]*80,.18,Re.tracer[0],Re.tracer[1],Re.tracer[2],7);else{for(let C=0;C<10;C++){const D=Math.random()*Math.PI*2,W=(Math.random()-.5)*2,ne=Math.hypot(Math.sin(D),W,Math.cos(D))||1;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(D)/ne,W/ne,Math.cos(D)/ne)}for(let C=0;C<24;C++){const D=Math.random()*Math.PI*2,W=(Math.random()-.5)*2,ne=12+Math.random()*10;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(D)*ne,W*ne,Math.cos(D)*ne,1+Math.random()*.6,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.5+Math.random()*1.5)}}else Qa.clear();Ut.update(t);const d=N.bomber?.playerControlled?N.bomber:null,f=d?d.pos[0]:At.x,u=d?d.pos[2]:At.z,h=Lt&&Te.director||N.artilleryAim!==null||N.tick<N.artilleryWatchUntil,m=h?1/0:260,v=d?300:m,g=d?320:m,p=v+(h?0:28),S=g+(h?0:32);ar.group.visible=he.alive&&!N.bomber?.playerControlled;let M=0;for(const x of N.structures){let C=Gu.get(x.id);C||(C=I0(x.grid,z0(x.kind),x.indestructible===!0,k0(x.kind)),C.group.position.set(x.x,0,x.z),tt.add(C.group),Gu.set(x.id,C)),PA(C,x.grid,`${x.kind}#${x.id}`);const D=Math.hypot(x.x-f,x.z-u),W=C.shown??!1;C.shown=W?D<p:D<v,C.group.visible=C.shown,C.group.visible&&M++}if(N.rubbleRev!==cp&&n>=up){cp=N.rubbleRev,up=n+120;const x=Fb(N.rubble);xl.geometry.dispose(),vl.geometry.dispose(),xl.geometry=x.faces,md(vl,x.edges),Dl++}for(const x of N.chunks){let C=wa.get(x.id);C||(C=ho(Hb(x.cells),kd),wa.set(x.id,C),tt.add(C));const D=qn(x);!je&&D._px!==void 0&&Wi<1?(Ye.x=mn(D._px,x.pos[0]),Ye.y=mn(D._py,x.pos[1]),Ye.z=mn(D._pz,x.pos[2]),C.position.set(Ye.x,Ye.y,Ye.z),C.rotation.set(mn(D._pa,x.angle)*.7,mn(D._pa,x.angle),0)):(C.position.set(x.pos[0],x.pos[1],x.pos[2]),C.rotation.set(x.angle*.7,x.angle,0))}for(const[x,C]of wa)N.chunks.some(D=>D.id===x)||(tt.remove(C),C.geometry.dispose(),wa.delete(x));for(const x of N.mines){let C=Pa.get(x.id);if(!C){const D=Jt(LA,x.armed?fp:dp);tt.add(D),C={lines:D,armed:x.armed},Pa.set(x.id,C)}C.armed!==x.armed&&(C.armed=x.armed,C.lines.material=x.armed?fp:dp),C.lines.position.set(x.x,0,x.z),C.lines.visible=x.armed||Math.floor(N.tick/8)%2===0}for(const[x,C]of Pa)N.mines.some(D=>D.id===x)||(tt.remove(C.lines),C.lines.geometry.dispose(),Pa.delete(x));for(const x of N.shells){const C=er.get(x.id),D=C?.[0]??0,W=C?.[1]??0,ne=C?.[2]??0;no(x,Ye),Ut.spawn(Ye.x+D,Ye.y+W,Ye.z+ne,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],2.5)}for(const x of N.droneShots)Ut.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*45,x.dir[1]*45,x.dir[2]*45,.06,Re.hazard[0],Re.hazard[1],Re.hazard[2],2);for(const x of N.tanks){if(x.id===$e)continue;let C=co.get(x.id);if(!C){if(x.stationary){const ne=pt(x.team===0?3800939:16729139,2.4),Q=x.team===0?rA:oA,le=x.dormant?Q:ne;C={hull:or(x.hull,le),turret:or(x.turret,le),turretMats:{active:ne,dim:Q}}}else{const ne=je&&x.human?Fn.get(x.id)?.color:void 0,Q=je?ne!==void 0?lp(ne):Jr:N.mode==="tdm"?x.team===0?$a:Jr:wo;C={hull:or(x.hull,Q),turret:or(x.turret,Q)}}C.turret.group.position.set(x.turretPivot.x,x.turretPivot.y,x.turretPivot.z),C.turret.group.rotation.order="YXZ",C.hull.group.add(C.turret.group),tt.add(C.hull.group),co.set(x.id,C)}if(Ca(C.hull,x.hull,`tank${x.id}-hull`),Ca(C.turret,x.turret,`tank${x.id}-turret`),!C.turretMats){const ne=je&&x.human?Fn.get(x.id)?.color:void 0,Q=N.mode==="tdm"?x.team===he.team?$a:Jr:je?ne!==void 0?lp(ne):Jr:wo;C.hull.lines.material!==Q&&(C.hull.lines.material=Q,C.turret.lines.material=Q)}if(C.turretMats){const ne=!x.dormant&&x.warmupUntil!==void 0&&N.tick<x.warmupUntil,Q=Math.floor(N.tick/5)%2===0,le=x.dormant||ne&&!Q?C.turretMats.dim:C.turretMats.active;C.hull.lines.material!==le&&(C.hull.lines.material=le,C.turret.lines.material=le)}Js(x,Gt);const D=Math.hypot(Gt.x-f,Gt.z-u),W=C.shown??!1;C.shown=x.alive&&(W?D<S:D<g),C.hull.group.visible=C.shown,C.hull.group.position.set(Gt.x,0,Gt.z),C.hull.group.rotation.y=Gt.heading,C.turret.group.rotation.y=Gt.turretYaw,C.turret.group.rotation.x=-Gt.gunPitch}for(const[x,C]of co)N.tanks.some(D=>D.id===x)||(tt.remove(C.hull.group),co.delete(x));for(const x of N.missiles){let C=La.get(x.id);if(!C){C=ho(YA(),aA);const W=new Nt(q0,lA);W.position.z=.25,C.add(W);const ne=new Fx($A);ne.scale.set(1.6,1.6,1.6),C.add(ne),La.set(x.id,C),tt.add(C)}no(x,Ye),C.position.set(Ye.x,Ye.y,Ye.z),C.scale.setScalar(x.scale);const D=new F(x.dir[0],x.dir[1],x.dir[2]).normalize();C.quaternion.setFromUnitVectors(new F(0,0,1),D);for(let W=0;W<2;W++){const ne=(2.2+W*.8)*x.scale;Ut.spawn(Ye.x-D.x*ne,Ye.y-D.y*ne,Ye.z-D.z*ne,-D.x*2+(Math.random()-.5),Math.random()-.5,-D.z*2+(Math.random()-.5),.45+W*.15,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.3*x.scale,D.x,D.y,D.z)}}for(const[x,C]of La)N.missiles.some(D=>D.id===x)||(tt.remove(C),C.geometry.dispose(),La.delete(x));for(const x of N.defenseShots)no(x,Ye),Ut.spawn(Ye.x,Ye.y,Ye.z,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],1.3);N.bomber?(_i||(_i=ho(ZA(),R0),tt.add(_i)),no(N.bomber,Ye),_i.position.set(Ye.x,Ye.y,Ye.z),_i.rotation.y=Math.atan2(N.bomber.dir[0],N.bomber.dir[2])):_i&&(tt.remove(_i),_i.geometry.dispose(),_i=null),N.bomber?.playerControlled&&N.bomberAim?(ur.visible=!0,ur.position.set(N.bomberAim.x,.1,N.bomberAim.z),ur.rotation.y=Math.atan2(N.bomber.dir[0],N.bomber.dir[2])):ur.visible=!1,N.artilleryAim?(dr.visible=!0,dr.position.set(N.artilleryAim.x,.15,N.artilleryAim.z),dr.rotation.y=n/4e3,G0.opacity=.55+.45*(.5+.5*Math.sin(n/160))):dr.visible=!1;for(const x of N.drones){if(!x.active||!x.alive)continue;let C=Da.get(x.id);C||(C=Jt(UA,x.team===0?$a:Jr),tt.add(C),Da.set(x.id,C));const D=qn(x);!je&&D._px!==void 0&&Wi<1?(Ye.x=mn(D._px,x.x),Ye.y=mn(D._py,x.y),Ye.z=mn(D._pz,x.z)):(Ye.x=x.x,Ye.y=x.y,Ye.z=x.z),C.position.set(Ye.x,Ye.y+Math.sin(n/180+x.id)*.25,Ye.z),C.rotation.y=Math.atan2(x.dirX,x.dirZ)}for(const[x,C]of Da){const D=N.drones.find(W=>W.id===x);D&&D.active&&D.alive||(tt.remove(C),C.geometry.dispose(),Da.delete(x))}const _=new Set;for(const x of N.telegraphs){const C=.5+.5*Math.sin(n/90),D=x.kind==="volcano"?32:x.kind==="artillery"?24:16;for(let W=0;W<D;W++){const ne=W/D*Math.PI*2;Ut.spawn(x.x+Math.sin(ne)*x.radius,.05,x.z+Math.cos(ne)*x.radius,0,0,0,.12,Re.hazard[0]*C,Re.hazard[1]*C,Re.hazard[2]*C,x.kind==="volcano"?1.2:x.kind==="artillery"?.9:.5,Math.cos(ne),0,-Math.sin(ne))}if(x.kind==="volcano"||x.kind==="meteor"||x.kind==="artillery"){const ne=1-Math.max(0,x.impactTick-N.tick)/90,Q=85*(1-ne)*(1-ne)+1;for(let le=0;le<7;le++)Ut.spawn(x.x+Math.sin(le*.7+n/200)*.5,Q+le*1.4,x.z+Math.cos(le*.7+n/200)*.5,-1.5,-22,-1.5,.25,Re.hazard[0],Re.hazard[1],Re.hazard[2],2.2)}if(x.kind==="bomb"){const W=`${x.impactTick}:${x.x.toFixed(2)}:${x.z.toFixed(2)}`;_.add(W);let ne=Ia.get(W);ne||(ne=Jt(HA,OA),tt.add(ne),Ia.set(W,ne));const Q=x.startTick??x.impactTick-90,le=Math.max(1,x.impactTick-Q),ke=Math.max(0,Math.min(1,(N.tick-Q)/le)),qe=x.sx??x.x,w=x.sy??22,y=x.sz??x.z,q=qe+(x.x-qe)*ke,se=y+(x.z-y)*ke,ae=w*(1-ke*ke)+.25;ne.position.set(q,ae,se),ne.rotation.set(n/90+x.x,n/140+x.z,n/110),Ut.spawn(q,ae+.15,se,0,-3,0,.12,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}}for(const[x,C]of Ia)_.has(x)||(tt.remove(C),C.geometry.dispose(),Ia.delete(x));for(const x of N.fences){const C=Ci(N,x);let D=Tc.get(x.id);if(C&&!D){const W=[],ne=Math.hypot(x.bx-x.ax,x.bz-x.az),Q=Math.max(2,Math.floor(ne/.6));for(let le=0;le<=Q;le++){const ke=le/Q,qe=x.ax+(x.bx-x.ax)*ke,w=x.az+(x.bz-x.az)*ke;W.push(qe,0,w,qe,x.height,w)}W.push(x.ax,x.height,x.az,x.bx,x.height,x.bz),W.push(x.ax,.05,x.az,x.bx,.05,x.bz),D=Jt(W,x.kind==="gate"?pp:hp),Tc.set(x.id,D),tt.add(D)}else!C&&D&&(tt.remove(D),D.geometry.dispose(),Tc.delete(x.id))}const A=.45+.25*Math.sin(n/180);hp.opacity=A,pp.opacity=A;const R=N.stormUntil>N.tick;if(_l.visible=R,R){let x=0;for(let C=0;C<3;C++)for(let D=0;D<24;D++){const W=D/24*Math.PI*2,ne=(D+1)/24*Math.PI*2,Q=130+C*18+Math.sin(W*3+n/400+C)*10,le=130+C*18+Math.sin(ne*3+n/400+C)*10;Ni[x++]=Math.sin(W)*520,Ni[x++]=Q,Ni[x++]=Math.cos(W)*520,Ni[x++]=Math.sin(ne)*520,Ni[x++]=le,Ni[x++]=Math.cos(ne)*520}Yr(_l,Ni),B0.opacity=.3+.25*Math.sin(n/300)}if(N.sky.meteors)for(Ac+=t;Ac>.35;){Ac-=.35;const x=Math.random()*Math.PI*2;Ut.spawn(Math.sin(x)*400,150+Math.random()*60,Math.cos(x)*400,-Math.sin(x)*60-20,-35,-Math.cos(x)*60,1.2,Re.tracer[0],Re.tracer[1],Re.tracer[2],6)}Sn*=Math.exp(-t*6);const L=N.lavaPools.map(x=>`${x.x.toFixed(1)},${x.z.toFixed(1)},${x.markerRadius.toFixed(1)},${x.untilTick}`).join("|");if(L!==mp){mp=L;const x=[],C=[];for(const D of N.lavaPools){const W=D.markerRadius;for(let ne=0;ne<32;ne++){const Q=ne/32*Math.PI*2,le=(ne+1)/32*Math.PI*2;x.push(D.x+Math.sin(Q)*W,.07,D.z+Math.cos(Q)*W,D.x+Math.sin(le)*W,.07,D.z+Math.cos(le)*W),C.push(D.x,.03,D.z,D.x+Math.sin(Q)*W,.03,D.z+Math.cos(Q)*W,D.x+Math.sin(le)*W,.03,D.z+Math.cos(le)*W)}}Yr(Vu,x.length?x:new Float32Array(6)),Vu.visible=N.lavaPools.length>0,lr.geometry.dispose(),lr.geometry=new mt,lr.geometry.setAttribute("position",new ct(C,3)),lr.visible=C.length>0}for(N0.opacity=.65+.35*(.5+.5*Math.sin(n/180)),F0.opacity=.1+.06*(.5+.5*Math.sin(n/180)),bc+=t;bc>.12&&N.lavaPools.length;){bc-=.12;const x=N.lavaPools[Math.floor(Math.random()*N.lavaPools.length)];Ut.spawn(x.x+(Math.random()-.5)*x.radius,.1,x.z+(Math.random()-.5)*x.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}const I=N.caltrops.map(x=>`${x.id}:${x.x.toFixed(1)}:${x.z.toFixed(1)}`).join("|");if(I!==gp){gp=I;const x=[],C=[];for(const D of N.caltrops){const W=D.radius;for(let ne=0;ne<16;ne+=2){const Q=ne/16*Math.PI*2,le=(ne+1)/16*Math.PI*2;x.push(D.x+Math.sin(Q)*W,.09,D.z+Math.cos(Q)*W,D.x+Math.sin(le)*W,.09,D.z+Math.cos(le)*W)}for(let ne=0;ne<16;ne++){const Q=ne/16*Math.PI*2,le=(ne+1)/16*Math.PI*2;C.push(D.x,.03,D.z,D.x+Math.sin(Q)*W,.03,D.z+Math.cos(Q)*W,D.x+Math.sin(le)*W,.03,D.z+Math.cos(le)*W)}for(let ne=0;ne<24;ne++){const Q=xp(D.id*31+ne)*Math.PI*2,le=Math.sqrt(xp(D.id*57+ne+7))*W*.82,ke=D.x+Math.sin(Q)*le,qe=D.z+Math.cos(Q)*le;x.push(ke-.26,.16,qe,ke+.26,.16,qe,ke,.16,qe-.26,ke,.16,qe+.26,ke,.02,qe,ke,.46,qe,ke-.2,.04,qe,ke+.2,.34,qe,ke+.2,.04,qe,ke-.2,.34,qe,ke,.04,qe-.2,ke,.34,qe+.2,ke,.04,qe+.2,ke,.34,qe-.2)}}Yr(Wu,x.length?x:new Float32Array(6)),Wu.visible=N.caltrops.length>0,cr.geometry.dispose(),cr.geometry=new mt,cr.geometry.setAttribute("position",new ct(C,3)),cr.visible=C.length>0}if(H0.opacity=.8+.2*(.5+.5*Math.sin(n/220)),O0.opacity=.04+.03*(.5+.5*Math.sin(n/220)),Ml.visible=Lo,Lo){let x=0;const C=(...D)=>{for(const W of D)Mp[x++]=W};for(const D of N.tanks){const W=N.brains.get(D.id);if(!(!W||!D.alive)&&(W.debug.intent&&C(D.x,1.4,D.z,W.debug.intent[0],1.4,W.debug.intent[2]),W.aim)){const ne=D.heading+D.turretYaw,Q=W.debug.err||.05;for(const le of[-1,1])C(D.x,1.4,D.z,D.x+Math.sin(ne+Q*le)*20,1.4,D.z+Math.cos(ne+Q*le)*20)}}Yr(Ml,Mp.subarray(0,x))}for(const x of s){if(Kt.event(x,$e,he.team,N.matchWinner),x.kind==="superSpawn")Et.alert("SUPERTANK INBOUND");else if(x.kind==="bomberInbound")Et.alert("BOMBER RUN");else if(x.kind==="volcanoRumble")Et.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(x.kind==="volcanoErupt")Et.alert("ERUPTION");else if(x.kind==="matchEnd")Et.alert("MATCH COMPLETE");else if(x.kind==="kill"&&x.what==="bomber")Et.alert("BOMBER DOWN");else if(x.kind==="scanPing")x.owner===void 0?(Et.alert("SCAN PING"),x.pos&&Qs.push({x:x.pos[0],z:x.pos[2],born:n})):x.owner===$e&&x.pos&&Qs.push({x:x.pos[0],z:x.pos[2],born:n});else if(x.kind==="powerupEarned"){const C=x.powerup==="missile"?"MISSILE STRIKE [1]":x.powerup==="supertank"?"SUPERTANK [2]":x.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";Et.alert(`${C} READY`)}else if(x.kind==="powerupUsed"&&x.powerup!=="artillery"){const C=x.powerup==="missile"?"MISSILE AWAY":x.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Et.alert(C)}else x.kind==="baseCaptured"?Et.alert(`${x.team===0?"GREEN":"RED"} CAPTURED THE ${x.baseTeam===0?"GREEN":"RED"} BASE`):x.kind==="baseStageCaptured"?Et.alert(`${x.team===0?"GREEN":"RED"} TOOK ${x.baseTeam===0?"GREEN":"RED"} BASE STAGE ${x.stage}/${x.stages}`):x.kind==="droneLaunched"?Et.alert(x.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):x.kind==="aiOrder"&&x.team===he.team?(wp=x.order,Et.alert(x.order==="follow"?"SQUAD: FOLLOW ME":x.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):x.kind==="ionStorm"?Et.alert("ION STORM — RADAR DOWN"):x.kind==="meteorInbound"?Et.alert("METEOR INBOUND"):x.kind==="missileLock"||(x.kind==="selfDestructArmed"&&x.id===$e?Et.alert("SELF-DESTRUCT ARMED — 10s"):x.kind==="bombTelegraph"?Sp=n:x.kind==="artilleryCalled"&&Et.alert("ARTILLERY INBOUND — 4 SHELLS"));if(x.kind==="fire"&&x.owner===$e&&(Sn=Math.min(.35,Sn+.035)),x.kind==="explosion"){const C=Math.hypot(x.pos[0]-he.x,x.pos[2]-he.z);Sn=Math.min(1,Sn+Zb(C,x.radius,x.source))}if(x.kind==="tankKilled"&&x.id===$e&&(Sn=Math.min(.8,Sn+.3)),x.kind==="tankKilled"){if(x.id===$e){op=x.by,dt=nA(n,x.pos,x.by,N.bomber?.id??null),ja=`KILLED BY: ${tA({by:x.by,cause:x.cause,source:x.source,killerKind:x.by===null?void 0:N.brains.get(x.by)?.kind})}`,ri=null;const C=x.by!==null?Fn.get(x.by)?.name:null;Fi.push({text:x.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":x.by===null?"THE ZONE KILLED YOU":C?`${C} KILLED YOU`:"ENEMY KILLED YOU",born:n})}else if(x.cause==="selfDestruct")Fi.push({text:"ENEMY SELF-DESTRUCTED",born:n});else if(x.by===$e){const C=Fn.get(x.id)?.name;Fi.push({text:C?`YOU KILLED ${C}`:`YOU KILLED ${N.brains.get(x.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n})}else if(je){const C=x.by!==null?Fn.get(x.by)?.name:null,D=Fn.get(x.id)?.name;C?Fi.push({text:`${C} KILLED ${D??"TANK"}`,born:n}):D&&Fi.push({text:`${D} DESTROYED`,born:n})}}else x.kind==="kill"&&x.by===$e&&Fi.push({text:x.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n});if(x.kind==="blockDestroyed"&&x.by!==$e&&Math.hypot(x.pos[0]-he.x,x.pos[2]-he.z)<4&&(Sn=Math.min(.5,Sn+jb(Math.hypot(x.pos[0]-he.x,x.pos[2]-he.z)))),x.kind==="fire"){const C=x.owner===$e?Hu(he):null,D=C?.[0]??x.pos[0],W=C?.[1]??x.pos[1],ne=C?.[2]??x.pos[2];for(let Q=0;Q<8;Q++)Ut.spawn(D,W,ne,x.dir[0]*12+(Math.random()-.5)*6,x.dir[1]*12+(Math.random()-.5)*6,x.dir[2]*12+(Math.random()-.5)*6,.15,Re.tracer[0],Re.tracer[1],Re.tracer[2],.6)}else if(x.kind==="blockDestroyed")for(let C=0;C<6;C++)Ut.spawn(x.pos[0],x.pos[1],x.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Re.spark[0],Re.spark[1],Re.spark[2],.4);else if(x.kind==="shellImpact"){Pc(x.pos[0],x.pos[2],1.2);for(let C=0;C<10;C++)Ut.spawn(x.pos[0],x.pos[1]+.1,x.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Re.spark[0],Re.spark[1],Re.spark[2],.4)}else if(x.kind==="explosion"){x.pos[1]<5&&Pc(x.pos[0],x.pos[2],x.radius);for(let C=0;C<40;C++){const D=Math.random()*Math.PI*2,W=4+Math.random()*8;Ut.spawn(x.pos[0],x.pos[1]+.2,x.pos[2],Math.sin(D)*W,Math.random()*9,Math.cos(D)*W,.7,Re.hazard[0],Re.hazard[1],Re.hazard[2],.8)}}else if(x.kind==="tankKilled"){Pc(x.pos[0],x.pos[2],2.5);for(let C=0;C<60;C++){const D=Math.random()*Math.PI*2,W=3+Math.random()*10;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(D)*W,Math.random()*12,Math.cos(D)*W,1,Re.hazard[0],Re.hazard[1],Re.hazard[2],.9)}}}const T=he.alive||je?[]:b0(N.tanks,$e);if(!he.alive&&dt){const x=dt.stage,C=dt.killerId,D=C!==null&&(N.bomber?.alive===!0&&N.bomber.id===C||T.some(W=>W.id===C));dt=iA(dt,n,D),x==="explosion"&&dt.stage==="killer"&&!dt.focusPos&&(dt={...dt,focusPos:[Be.position.x,Be.position.y,Be.position.z]})}const E=!dt||dt.stage==="spectator";he.alive?ri=null:E&&T.length&&(ri===null?ri=T.find(x=>x.id===op)?.id??T[0].id:T.some(x=>x.id===ri)||(ri=T[0].id));const z=E?T.find(x=>x.id===ri)??null:null;N.phase==="over"&&!yp&&E&&(yp=!0,qA()),ar.group.position.set(At.x,0,At.z),ar.group.rotation.y=At.heading,pn.group.position.set(he.turretPivot.x,he.turretPivot.y,he.turretPivot.z),pn.group.rotation.y=At.turretYaw,pn.group.rotation.x=-At.gunPitch;const O=N.artilleryAim!==null||N.tick<N.artilleryWatchUntil;if(ao.near=O?300:60,ao.far=O?900:260,Rc=!1,Lt&&Te.director&&(!Te.directorFirstPerson||!he.alive))QA(t),ao.near=300,ao.far=1200;else if(Lt&&Te.director&&Te.directorFirstPerson)za.set(0,he.turret.size.y*pe+.25,-.9),pn.group.updateWorldMatrix(!0,!1),Be.position.copy(za).applyMatrix4(pn.group.matrixWorld),Be.quaternion.setFromRotationMatrix(pn.group.matrixWorld).multiply(Tp);else if(tl.cam)Be.position.set(...tl.cam.p),Be.lookAt(...tl.cam.l);else if(O)Rc=!0,Be.position.set(0,GA,.01),Be.lookAt(0,0,0);else if(!je&&dt?.stage==="explosion"){const C=(n-dt.startedAt)/1e3*.25;Be.position.set(dt.pos[0]+Math.sin(C)*7,dt.pos[1]+3.5,dt.pos[2]+Math.cos(C)*7),Be.lookAt(dt.pos[0],dt.pos[1],dt.pos[2])}else if(!je&&dt?.stage==="killer"){dt.focusPos&&Be.position.set(...dt.focusPos);const x=dt.killerId,C=N.bomber?.alive&&N.bomber.id===x?N.bomber:null,D=N.tanks.find(W=>W.alive&&W.id===x);C?Be.lookAt(C.pos[0],C.pos[1],C.pos[2]):D?(Js(D,Gt),Be.lookAt(Gt.x,1.2,Gt.z)):Be.lookAt(dt.pos[0],dt.pos[1],dt.pos[2])}else if(!he.alive&&z)Js(z,ip),Lp(ip);else if(!he.alive)Be.position.set(At.x+6,4,At.z+6),Be.lookAt(At.x,1,At.z);else if(N.bomber?.playerControlled){const x=N.bomber;no(x,Ye),Ku&&N.bomberAim?(Be.position.set(Ye.x-x.dir[0]*1.5,Ye.y-4,Ye.z-x.dir[2]*1.5),Be.lookAt(N.bomberAim.x,.3,N.bomberAim.z)):(Be.position.set(Ye.x-x.dir[0]*18,Ye.y+6,Ye.z-x.dir[2]*18),Be.lookAt(Ye.x+x.dir[0]*20,Ye.y-2,Ye.z+x.dir[2]*20))}else Gi?Lp(At):(za.set(0,he.turret.size.y*pe+.25,-.9),pn.group.updateWorldMatrix(!0,!1),Be.position.copy(za).applyMatrix4(pn.group.matrixWorld),Be.quaternion.setFromRotationMatrix(pn.group.matrixWorld).multiply(Tp));Te.shake&&!(Lt&&Te.director&&!Te.directorFirstPerson)&&Sn>.001&&dt?.stage!=="killer"&&(Be.position.x+=(Math.random()-.5)*Sn,Be.position.y+=(Math.random()-.5)*Sn,Be.position.z+=(Math.random()-.5)*Sn),Be.getWorldDirection(Ta),ba.set(0,1,0).applyQuaternion(Be.quaternion),Kt.update(t,{active:kt&&N.phase==="play",local:he,command:i,world:N,listener:{x:Be.position.x,y:Be.position.y,z:Be.position.z,fx:Ta.x,fy:Ta.y,fz:Ta.z,ux:ba.x,uy:ba.y,uz:ba.z}});const Y=performance.now()-a;ot.info.reset();const K=performance.now();li.render(n/1e3);const ee=performance.now()-K,$=ot.info.render.calls,U=ot.info.render.triangles;let P=null;const B=performance.now();if(he.alive){const x=bu(he),C=Nr(he,[0,pe,he.turret.size.z/2*pe+.15]),D=aE(N,C,x,400,0);Ht[0]=C[0],Ht[1]=C[1],Ht[2]=C[2],Ht[3]=D.pos[0],Ht[4]=D.pos[1],Ht[5]=D.pos[2];const W=.5;Ht[6]=D.pos[0]-W,Ht[7]=D.pos[1],Ht[8]=D.pos[2],Ht[9]=D.pos[0]+W,Ht[10]=D.pos[1],Ht[11]=D.pos[2],Ht[12]=D.pos[0],Ht[13]=D.pos[1],Ht[14]=D.pos[2]-W,Ht[15]=D.pos[0],Ht[16]=D.pos[1],Ht[17]=D.pos[2]+W,Yr(Ja,Ht),Ja.visible=!0,!O&&!N.bomber?.playerControlled&&!(Lt&&Te.director)&&(Be.updateMatrixWorld(),jr.set(D.pos[0],D.pos[1],D.pos[2]).project(Be),jr.z>-1&&jr.z<1&&(P={x:jr.x*.5+.5,y:.5-jr.y*.5,distance:Math.hypot(D.pos[0]-C[0],D.pos[1]-C[1],D.pos[2]-C[2]),hit:D.hit!=="max",moon:D.hit==="max"&&sA(C,x)}))}else Ja.visible=!1;if(P){if(!ft.active)ft.x=P.x,ft.y=P.y,ft.distance=P.distance,ft.hit=P.hit,ft.moon=P.moon,ft.missFrames=0,ft.moonFrames=0,ft.active=!0;else{const x=1-Math.exp(-t/(Gi?.11:.04)),C=1-Math.exp(-t/(Gi?.3:.12));ft.x+=(P.x-ft.x)*x,ft.y+=(P.y-ft.y)*x,ft.distance+=(P.distance-ft.distance)*C,P.hit?(ft.hit=!0,ft.missFrames=0):++ft.missFrames>(Gi?6:2)&&(ft.hit=!1),P.moon?(ft.moon=!0,ft.moonFrames=6):ft.moonFrames>0?ft.moonFrames--:ft.moon=!1}P={x:ft.x,y:ft.y,distance:ft.distance,hit:ft.hit,moon:ft.moon}}else ft.active=!1;const X=performance.now()-B,re=performance.now(),me=new Set,we=new Map,Xe=new Map;for(const x of N.tanks)Js(x,Gt),we.set(x.id,Gt.heading),Xe.set(x.id,Gt.turretYaw),(N.brains.get(x.id)?.kind==="super"||x.variant==="super")&&me.add(x.id);const Fe=N.structures.filter(x=>(x.kind==="scan"||x.kind==="beacon"&&x.owner===$e)&&x.grid.cells.some(C=>C)).map(x=>({x:x.x,z:x.z}));for(;Qs.length&&n-Qs[0].born>=1200;)Qs.shift();const J=Qs.map(x=>({x:x.x,z:x.z,progress:ub(n,x.born)})).filter(x=>x.progress!==null),te=N.abilities.get($e),_e=N.bases.find(x=>x.team===he.team),Le=N.mode==="tdm"&&he.alive&&_e!==void 0&&Math.hypot(he.x-_e.repairX,he.z-_e.repairZ)<=_e.repairRadius,be=N.mode==="tdm"?N.tanks.filter(x=>x.id!==$e&&x.alive&&x.team===he.team).map(x=>(Js(x,Gt),{id:x.id,x:Gt.x,z:Gt.z,heading:Gt.heading,turretYaw:Gt.turretYaw,super:N.brains.get(x.id)?.kind==="super"})):[],Qe=te?gd.find(x=>x.id===te.id):void 0,It=te&&Qe&&Rr.includes(te.id)?{code:Qe.code,charges:te.charges,cooldownFrac:te.cooldownUntil<=N.tick?1:1-(te.cooldownUntil-N.tick)/Math.max(1,a1(te.id))}:null;Et.draw({tick:N.tick,heading:At.heading,turretYaw:At.turretYaw,x:At.x,z:At.z,radarRange:_s,known:N.awareness.get($e),contactColors:je?new Map([...Fn.values()].filter(x=>x.id!==$e).map(x=>[x.id,N.mode==="tdm"?he.team===0?16729139:3800939:x.color])):new Map,tankHeadings:we,tankTurrets:Xe,missiles:N.missiles.map(x=>({id:x.id,x:x.pos[0],z:x.pos[2],heading:Math.atan2(x.dir[0],x.dir[2]),targeted:x.targetId===$e,scale:x.scale,mode:x.mode,owner:x.owner,owned:x.owner===$e})),missileLocks:N.missiles.filter(x=>x.alive&&x.targetId===$e).length,pointDefense:he.pointDefense===!0,scanners:Fe,scanPulses:J,bomber:N.bomber?{x:N.bomber.pos[0],z:N.bomber.pos[2],heading:Math.atan2(N.bomber.dir[0],N.bomber.dir[2])}:null,bomberBlip:N.bomber?.playerControlled===!0||n-Sp<3e3,superIds:me,storm:N.stormUntil>N.tick,score:je?Un?.score??0:N.score,lives:je?Un?.lives??0:N.lives,mode:N.mode,team:he.team,teamScores:N.teamScores,allies:be,bases:N.bases.flatMap(x=>x.stages.map(C=>({team:x.team,x:C.x,z:C.z,radius:C.radius}))),captures:N.captures,squadOrder:wp,repairing:Le,cooldownFrac:1-Math.min(1,he.cooldown/(zm*he.stats.fireRateMul)),secondsLeft:Math.max(0,(N.matchTicks-N.tick)/60),palette:Zn[Te.palette%Zn.length],alive:he.alive,status:rp.get($e)??Yb(he),killfeed:Fi,threatBearing:W0(),elevation:At.gunPitch,aim:P,selfDestructSeconds:je||he.selfDestructTick===null?null:Math.max(0,(he.selfDestructTick-N.tick)/60),spectator:!je&&z?{label:$b(z,N.brains.get(z.id)?.kind),secondsLeft:Math.max(0,(N.respawnTick-N.tick)/60)}:null,deathcam:!je&&dt&&dt.stage!=="spectator"?ja:null,respawnReady:je?!he.alive&&Un!==null&&Un.respawnTick>0&&N.tick>=Un.respawnTick:E&&!he.alive&&N.respawnTick>0&&N.tick>=N.respawnTick,ability:It,mineBlips:N.mines.filter(x=>x.owner===$e).map(x=>({x:x.x,z:x.z,armed:x.armed})),caltropBlips:N.caltrops.filter(x=>x.owner===$e).map(x=>({x:x.x,z:x.z})),shieldLines:N.fences.filter(x=>x.owner===$e&&Ci(N,x)).map(x=>({ax:x.ax,az:x.az,bx:x.bx,bz:x.bz})),streak:je?Un?.streak??0:N.playerStreak,powerups:je?Un?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:N.powerups,artilleryAim:N.artilleryAim!==null,bomberRun:N.bomber?.playerControlled===!0,bomberSecondsLeft:N.bomber?.playerControlled===!0?Math.max(0,((N.bomber.runUntilTick??N.tick)-N.tick)/60):null,now:n,mobile:Xu});const k=performance.now()-re;if(Ll&&i2({t:n,total:performance.now()-e,sim:r,sync:Y,render:ee,trace:X,hud:k,calls:$,tris:U,structs:N.structures.length,visibleStructs:M,tanks:N.tanks.length,shells:N.shells.length,drones:N.drones.filter(x=>x.alive&&x.active).length,x:At.x,z:At.z,tick:N.tick}),Lc++,Ua+=t,Ua>=.5&&(Ip=Math.round(Lc/Ua),Lc=0,Ua=0),Te.devMode){const x=to?` · ${to.relay?"RELAY":"DIRECT"}${to.rttMs!==null?` ${to.rttMs}ms`:""}`:"";xo.textContent=`FPS ${Ip} · calls ${ot.info.render.calls} · tick ${N.tick} · v ${he.speed.toFixed(1)} m/s · aa ${Qa.activeCount} · ${Te.mode}/${Te.ability} · ${Gi?"chase":"scope"} [C]${x}`}}requestAnimationFrame(J0);window.addEventListener("resize",()=>{Be.aspect=window.innerWidth/window.innerHeight,Be.updateProjectionMatrix(),ot.setSize(window.innerWidth,window.innerHeight),li.resize(window.innerWidth,window.innerHeight);const n=ot.getDrawingBufferSize(new Ne);vm(n.x,n.y,ot.getPixelRatio())});export{a2 as M,r2 as P,_0 as a,On as b,Sc as c,jT as d,Ci as f,Bi as n,o2 as s,al as t};
