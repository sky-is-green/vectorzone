(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const V0="modulepreload",W0=function(t,e){return new URL(t,e).href},Id={},Sp=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(n.map(d=>{if(d=W0(d,i),d in Id)return;Id[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let g=o.length-1;g>=0;g--){const _=o[g];if(_.href===d&&(!f||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":V0,f||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((g,_)=>{p.addEventListener("load",g),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const Bu="180",X0=0,zd=1,Y0=2,yp=1,q0=2,xi=3,Bi=0,ln=1,on=2,Si=0,cr=1,po=2,Ud=3,kd=4,K0=5,ns=100,$0=101,Z0=102,j0=103,J0=104,Q0=200,eg=201,tg=202,ng=203,bc=204,Ac=205,ig=206,sg=207,rg=208,og=209,ag=210,lg=211,cg=212,ug=213,dg=214,Rc=0,Cc=1,wc=2,_r=3,Pc=4,Dc=5,Lc=6,Ic=7,Ep=0,fg=1,hg=2,Oi=0,pg=1,mg=2,gg=3,xg=4,_g=5,vg=6,Mg=7,Tp=300,vr=301,Mr=302,zc=303,Uc=304,gl=306,kc=1e3,rs=1001,Nc=1002,An=1003,Sg=1004,Ho=1005,oi=1006,Cl=1007,os=1008,Zn=1009,bp=1010,Ap=1011,mo=1012,Gu=1013,Ss=1014,Mi=1015,yi=1016,Vu=1017,Wu=1018,go=1020,Rp=35902,Cp=35899,wp=1021,Pp=1022,Yn=1023,xo=1026,_o=1027,Dp=1028,Xu=1029,Lp=1030,Yu=1031,qu=1033,Pa=33776,Da=33777,La=33778,Ia=33779,Hc=35840,Fc=35841,Oc=35842,Bc=35843,Gc=36196,Vc=37492,Wc=37496,Xc=37808,Yc=37809,qc=37810,Kc=37811,$c=37812,Zc=37813,jc=37814,Jc=37815,Qc=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,ru=36492,ou=36494,au=36495,lu=36283,cu=36284,uu=36285,du=36286,yg=3200,Eg=3201,Tg=0,bg=1,ki="",Tn="srgb",Sr="srgb-linear",$a="linear",Mt="srgb",Rs=7680,Nd=519,Ag=512,Rg=513,Cg=514,Ip=515,wg=516,Pg=517,Dg=518,Lg=519,fu=35044,Hd=35048,Fd="300 es",ai=2e3,Za=2001;class Pr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Od=1234567;const ro=Math.PI/180,vo=180/Math.PI;function Ei(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[t&255]+Zt[t>>8&255]+Zt[t>>16&255]+Zt[t>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[n&63|128]+Zt[n>>8&255]+"-"+Zt[n>>16&255]+Zt[n>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function je(t,e,n){return Math.max(e,Math.min(n,t))}function Ku(t,e){return(t%e+e)%e}function Ig(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function zg(t,e,n){return t!==e?(n-t)/(e-t):0}function oo(t,e,n){return(1-n)*t+n*e}function Ug(t,e,n,i){return oo(t,e,1-Math.exp(-n*i))}function kg(t,e=1){return e-Math.abs(Ku(t,e*2)-e)}function Ng(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Hg(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function Fg(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Og(t,e){return t+Math.random()*(e-t)}function Bg(t){return t*(.5-Math.random())}function Gg(t){t!==void 0&&(Od=t);let e=Od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vg(t){return t*ro}function Wg(t){return t*vo}function Xg(t){return(t&t-1)===0&&t!==0}function Yg(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function qg(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Kg(t,e,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":t.set(a*d,l*f,l*u,a*c);break;case"YZY":t.set(l*u,a*d,l*f,a*c);break;case"ZXZ":t.set(l*f,l*u,a*d,a*c);break;case"XZX":t.set(a*d,l*g,l*p,a*c);break;case"YXY":t.set(l*p,a*d,l*g,a*c);break;case"ZYZ":t.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function _t(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const $g={DEG2RAD:ro,RAD2DEG:vo,generateUUID:Ei,clamp:je,euclideanModulo:Ku,mapLinear:Ig,inverseLerp:zg,lerp:oo,damp:Ug,pingpong:kg,smoothstep:Ng,smootherstep:Hg,randInt:Fg,randFloat:Og,randFloatSpread:Bg,seededRandom:Gg,degToRad:Vg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:Yg,floorPowerOfTwo:qg,setQuaternionFromProperEuler:Kg,normalize:_t,denormalize:Xn};class ke{constructor(e=0,n=0){ke.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bs{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=d,e[n+3]=f;return}if(a===1){e[n+0]=u,e[n+1]=p,e[n+2]=g,e[n+3]=_;return}if(f!==_||l!==u||c!==p||d!==g){let x=1-a;const m=l*u+c*p+d*g+f*_,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const A=Math.sqrt(M),R=Math.atan2(A,m*S);x=Math.sin(x*R)/A,a=Math.sin(a*R)/A}const v=a*S;if(l=l*x+u*v,c=c*x+p*v,d=d*x+g*v,f=f*x+_*v,x===1-a){const A=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=A,c*=A,d*=A,f*=A}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[n]=a*g+d*f+l*p-c*u,e[n+1]=l*g+d*u+c*f-a*p,e[n+2]=c*g+d*p+a*u-l*f,e[n+3]=d*g-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*d*f+c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f-u*p*g;break;case"YXZ":this._x=u*d*f+c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f+u*p*g;break;case"ZXY":this._x=u*d*f-c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f-u*p*g;break;case"ZYX":this._x=u*d*f-c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f+u*p*g;break;case"YZX":this._x=u*d*f+c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f-u*p*g;break;case"XZY":this._x=u*d*f-c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],d=n[6],f=n[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),f=Math.sin((1-n)*d)/c,u=Math.sin(n*d)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,n=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Bd.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),d=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+l*c+o*f-a*d,this.y=i+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new N,Bd=new bs;class et{constructor(e,n,i,s,r,o,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c)}set(e,n,i,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=n,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],f=i[7],u=i[2],p=i[5],g=i[8],_=s[0],x=s[3],m=s[6],S=s[1],M=s[4],v=s[7],A=s[2],R=s[5],w=s[8];return r[0]=o*_+a*S+l*A,r[3]=o*x+a*M+l*R,r[6]=o*m+a*v+l*w,r[1]=c*_+d*S+f*A,r[4]=c*x+d*M+f*R,r[7]=c*m+d*v+f*w,r[2]=u*_+p*S+g*A,r[5]=u*x+p*M+g*R,r[8]=u*m+p*v+g*w,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return n*o*d-n*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*r,p=c*r-o*l,g=n*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(s*c-d*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(d*n-s*l)*_,e[5]=(s*r-a*n)*_,e[6]=p*_,e[7]=(i*l-c*n)*_,e[8]=(o*n-i*r)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Pl.makeScale(e,n)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,n){return this.premultiply(Pl.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pl=new et;function zp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ja(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Zg(){const t=ja("canvas");return t.style.display="block",t}const Gd={};function Mo(t){t in Gd||(Gd[t]=!0,console.warn(t))}function jg(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const Vd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jg(){const t={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?$a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Sr]:{primaries:e,whitePoint:i,transfer:$a,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),t}const dt=Jg();function Ti(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ur(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Cs;class Qg{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cs===void 0&&(Cs=ja("canvas")),Cs.width=e.width,Cs.height=e.height;const s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Cs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ja("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ti(n[i]/255)*255):n[i]=Ti(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ex=0;class $u{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Dl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Qg.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tx=0;const Ll=new N;class Qt extends Pr{constructor(e=Qt.DEFAULT_IMAGE,n=Qt.DEFAULT_MAPPING,i=rs,s=rs,r=oi,o=os,a=Yn,l=Zn,c=Qt.DEFAULT_ANISOTROPY,d=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Ei(),this.name="",this.source=new $u(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kc:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case Nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kc:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case Nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Tp;Qt.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,n=0,i=0,s=1){Tt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],g=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,v=(p+1)/2,A=(m+1)/2,R=(d+u)/4,w=(f+_)/4,L=(g+x)/4;return M>v&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=w/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=R/s,r=L/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=L/r),this.set(i,s,r,n),this}let S=Math.sqrt((x-g)*(x-g)+(f-_)*(f-_)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(f-_)/S,this.z=(u-d)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this.w=je(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this.w=je(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nx extends Pr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n);const s={width:e,height:n,depth:i.depth},r=new Qt(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new $u(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends nx{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Up extends Qt{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ix extends Qt{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(On.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(On.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=On.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Oo.subVectors(this.max,kr),ws.subVectors(e.a,kr),Ps.subVectors(e.b,kr),Ds.subVectors(e.c,kr),Ai.subVectors(Ps,ws),Ri.subVectors(Ds,Ps),qi.subVectors(ws,Ds);let n=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!Il(n,ws,Ps,Ds,Oo)||(n=[1,0,0,0,1,0,0,0,1],!Il(n,ws,Ps,Ds,Oo))?!1:(Bo.crossVectors(Ai,Ri),n=[Bo.x,Bo.y,Bo.z],Il(n,ws,Ps,Ds,Oo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const di=[new N,new N,new N,new N,new N,new N,new N,new N],On=new N,Fo=new Wi,ws=new N,Ps=new N,Ds=new N,Ai=new N,Ri=new N,qi=new N,kr=new N,Oo=new N,Bo=new N,Ki=new N;function Il(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Ki.fromArray(t,r);const a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=n.dot(Ki),d=i.dot(Ki);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const sx=new Wi,Nr=new N,zl=new N;class Dr{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):sx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const n=Nr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(zl)),this.expandByPoint(Nr.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const fi=new N,Ul=new N,Go=new N,Ci=new N,kl=new N,Vo=new N,Nl=new N;class Zu{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=fi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,n),fi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Ul.copy(e).add(n).multiplyScalar(.5),Go.copy(n).sub(e).normalize(),Ci.copy(this.origin).sub(Ul);const r=e.distanceTo(n)*.5,o=-this.direction.dot(Go),a=Ci.dot(this.direction),l=-Ci.dot(Go),c=Ci.lengthSq(),d=Math.abs(1-o*o);let f,u,p,g;if(d>0)if(f=o*l-a,u=o*a-l,g=r*d,f>=0)if(u>=-g)if(u<=g){const _=1/d;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector(Go,u),p}intersectSphere(e,n){fi.subVectors(e.center,this.origin);const i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,n,i,s,r){kl.subVectors(n,e),Vo.subVectors(i,e),Nl.crossVectors(kl,Vo);let o=this.direction.dot(Nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);const l=a*this.direction.dot(Vo.crossVectors(Ci,Vo));if(l<0)return null;const c=a*this.direction.dot(kl.cross(Ci));if(c<0||l+c>o)return null;const d=-a*Ci.dot(Nl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,n,i,s,r,o,a,l,c,d,f,u,p,g,_,x){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c,d,f,u,p,g,_,x)}set(e,n,i,s,r,o,a,l,c,d,f,u,p,g,_,x){const m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,p=o*f,g=a*d,_=a*f;n[0]=l*d,n[4]=-l*f,n[8]=c,n[1]=p+g*c,n[5]=u-_*c,n[9]=-a*l,n[2]=_-u*c,n[6]=g+p*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*d,p=l*f,g=c*d,_=c*f;n[0]=u+_*a,n[4]=g*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*d,n[9]=-a,n[2]=p*a-g,n[6]=_+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*d,p=l*f,g=c*d,_=c*f;n[0]=u-_*a,n[4]=-o*f,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*d,n[9]=_-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*d,p=o*f,g=a*d,_=a*f;n[0]=l*d,n[4]=g*c-p,n[8]=u*c+_,n[1]=l*f,n[5]=_*c+u,n[9]=p*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,g=a*l,_=a*c;n[0]=l*d,n[4]=_-u*f,n[8]=g*f+p,n[1]=f,n[5]=o*d,n[9]=-a*d,n[2]=-c*d,n[6]=p*f+g,n[10]=u-_*f}else if(e.order==="XZY"){const u=o*l,p=o*c,g=a*l,_=a*c;n[0]=l*d,n[4]=-f,n[8]=c*d,n[1]=u*f+_,n[5]=o*d,n[9]=p*f-g,n[2]=g*f-p,n[6]=a*d,n[10]=_*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,ox)}lookAt(e,n,i){const s=this.elements;return gn.subVectors(e,n),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),wi.crossVectors(i,gn),wi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),wi.crossVectors(i,gn)),wi.normalize(),Wo.crossVectors(gn,wi),s[0]=wi.x,s[4]=Wo.x,s[8]=gn.x,s[1]=wi.y,s[5]=Wo.y,s[9]=gn.y,s[2]=wi.z,s[6]=Wo.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],f=i[5],u=i[9],p=i[13],g=i[2],_=i[6],x=i[10],m=i[14],S=i[3],M=i[7],v=i[11],A=i[15],R=s[0],w=s[4],L=s[8],T=s[12],E=s[1],z=s[5],F=s[9],q=s[13],K=s[2],Q=s[6],$=s[10],U=s[14],P=s[3],O=s[7],W=s[11],ie=s[15];return r[0]=o*R+a*E+l*K+c*P,r[4]=o*w+a*z+l*Q+c*O,r[8]=o*L+a*F+l*$+c*W,r[12]=o*T+a*q+l*U+c*ie,r[1]=d*R+f*E+u*K+p*P,r[5]=d*w+f*z+u*Q+p*O,r[9]=d*L+f*F+u*$+p*W,r[13]=d*T+f*q+u*U+p*ie,r[2]=g*R+_*E+x*K+m*P,r[6]=g*w+_*z+x*Q+m*O,r[10]=g*L+_*F+x*$+m*W,r[14]=g*T+_*q+x*U+m*ie,r[3]=S*R+M*E+v*K+A*P,r[7]=S*w+M*z+v*Q+A*O,r[11]=S*L+M*F+v*$+A*W,r[15]=S*T+M*q+v*U+A*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],g=e[3],_=e[7],x=e[11],m=e[15];return g*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*p-i*l*p)+_*(+n*l*p-n*c*u+r*o*u-s*o*p+s*c*d-r*l*d)+x*(+n*c*f-n*a*p-r*o*f+i*o*p+r*a*d-i*c*d)+m*(-s*a*d-n*l*f+n*a*u+s*o*f-i*o*u+i*l*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],g=e[12],_=e[13],x=e[14],m=e[15],S=f*x*c-_*u*c+_*l*p-a*x*p-f*l*m+a*u*m,M=g*u*c-d*x*c-g*l*p+o*x*p+d*l*m-o*u*m,v=d*_*c-g*f*c+g*a*p-o*_*p-d*a*m+o*f*m,A=g*f*l-d*_*l-g*a*u+o*_*u+d*a*x-o*f*x,R=n*S+i*M+s*v+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/R;return e[0]=S*w,e[1]=(_*u*r-f*x*r-_*s*p+i*x*p+f*s*m-i*u*m)*w,e[2]=(a*x*r-_*l*r+_*s*c-i*x*c-a*s*m+i*l*m)*w,e[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*p-i*l*p)*w,e[4]=M*w,e[5]=(d*x*r-g*u*r+g*s*p-n*x*p-d*s*m+n*u*m)*w,e[6]=(g*l*r-o*x*r-g*s*c+n*x*c+o*s*m-n*l*m)*w,e[7]=(o*u*r-d*l*r+d*s*c-n*u*c-o*s*p+n*l*p)*w,e[8]=v*w,e[9]=(g*f*r-d*_*r-g*i*p+n*_*p+d*i*m-n*f*m)*w,e[10]=(o*_*r-g*a*r+g*i*c-n*_*c-o*i*m+n*a*m)*w,e[11]=(d*a*r-o*f*r-d*i*c+n*f*c+o*i*p-n*a*p)*w,e[12]=A*w,e[13]=(d*_*s-g*f*s+g*i*u-n*_*u-d*i*x+n*f*x)*w,e[14]=(g*a*s-o*_*s-g*i*l+n*_*l+o*i*x-n*a*x)*w,e[15]=(o*f*s-d*a*s+d*i*l-n*f*l-o*i*u+n*a*u)*w,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,d=o+o,f=a+a,u=r*c,p=r*d,g=r*f,_=o*d,x=o*f,m=a*f,S=l*c,M=l*d,v=l*f,A=i.x,R=i.y,w=i.z;return s[0]=(1-(_+m))*A,s[1]=(p+v)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(u+m))*R,s[6]=(x+S)*R,s[7]=0,s[8]=(g+M)*w,s[9]=(x-S)*w,s[10]=(1-(u+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);const c=1/r,d=1/o,f=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=d,Bn.elements[5]*=d,Bn.elements[6]*=d,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,n.setFromRotationMatrix(Bn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=ai,l=!1){const c=this.elements,d=2*r/(n-e),f=2*r/(i-s),u=(n+e)/(n-e),p=(i+s)/(i-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===ai)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Za)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=ai,l=!1){const c=this.elements,d=2/(n-e),f=2/(i-s),u=-(n+e)/(n-e),p=-(i+s)/(i-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===ai)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Za)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Ls=new N,Bn=new Pt,rx=new N(0,0,0),ox=new N(1,1,1),wi=new N,Wo=new N,gn=new N,Xd=new Pt,Yd=new bs;class jn{constructor(e=0,n=0,i=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class ju{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ax=0;const qd=new N,Is=new bs,hi=new Pt,Xo=new N,Hr=new N,lx=new N,cx=new bs,Kd=new N(1,0,0),$d=new N(0,1,0),Zd=new N(0,0,1),jd={type:"added"},ux={type:"removed"},zs={type:"childadded",child:null},Hl={type:"childremoved",child:null};class cn extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new N,n=new jn,i=new bs,s=new N(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new et}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis($d,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,n){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis($d,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Xo.copy(e):Xo.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Hr,Xo,this.up):hi.lookAt(Xo,Hr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(hi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ux),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,lx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,cx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new N(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new N,pi=new N,Fl=new N,mi=new N,Us=new N,ks=new N,Jd=new N,Ol=new N,Bl=new N,Gl=new N,Vl=new Tt,Wl=new Tt,Xl=new Tt;class Hn{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Gn.subVectors(e,n),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Gn.subVectors(s,n),pi.subVectors(i,n),Fl.subVectors(e,n);const o=Gn.dot(Gn),a=Gn.dot(pi),l=Gn.dot(Fl),c=pi.dot(pi),d=pi.dot(Fl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(c*l-a*d)*u,g=(o*d-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,n,i,s,r,o,a,l){return this.getBarycoord(e,n,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,o){return Vl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,i),Xl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Wl,r.y),o.addScaledVector(Xl,r.z),o}static isFrontFacing(e,n,i,s){return Gn.subVectors(i,n),pi.subVectors(e,n),Gn.cross(pi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Hn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Hn.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let o,a;Us.subVectors(s,i),ks.subVectors(r,i),Ol.subVectors(e,i);const l=Us.dot(Ol),c=ks.dot(Ol);if(l<=0&&c<=0)return n.copy(i);Bl.subVectors(e,s);const d=Us.dot(Bl),f=ks.dot(Bl);if(d>=0&&f<=d)return n.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),n.copy(i).addScaledVector(Us,o);Gl.subVectors(e,r);const p=Us.dot(Gl),g=ks.dot(Gl);if(g>=0&&p<=g)return n.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(ks,a);const x=d*g-p*f;if(x<=0&&f-d>=0&&p-g>=0)return Jd.subVectors(r,s),a=(f-d)/(f-d+(p-g)),n.copy(s).addScaledVector(Jd,a);const m=1/(x+_+u);return o=_*m,a=u*m,n.copy(i).addScaledVector(Us,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Yl(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=dt.workingColorSpace){return this.r=e,this.g=n,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=dt.workingColorSpace){if(e=Ku(e,1),n=je(n,0,1),i=je(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Yl(o,r,e+1/3),this.g=Yl(o,r,e),this.b=Yl(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,n=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Tn){const i=kp[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return dt.workingToColorSpace(jt.copy(this),e),Math.round(je(jt.r*255,0,255))*65536+Math.round(je(jt.g*255,0,255))*256+Math.round(je(jt.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=dt.workingColorSpace){dt.workingToColorSpace(jt.copy(this),n);const i=jt.r,s=jt.g,r=jt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=dt.workingColorSpace){return dt.workingToColorSpace(jt.copy(this),n),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Tn){dt.workingToColorSpace(jt.copy(this),e);const n=jt.r,i=jt.g,s=jt.b;return e!==Tn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+n,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Pi),e.getHSL(Yo);const i=oo(Pi.h,Yo.h,n),s=oo(Pi.s,Yo.s,n),r=oo(Pi.l,Yo.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new qe;qe.NAMES=kp;let dx=0;class Lr extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=cr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ac,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ac&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fn extends Lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new N,qo=new ke;let fx=0;class Cn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fx++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=fu,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)qo.fromBufferAttribute(this,n),qo.applyMatrix3(e),this.setXY(n,qo.x,qo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix3(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix4(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyNormalMatrix(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.transformDirection(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Xn(n,this.array)),n}setX(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Xn(n,this.array)),n}setY(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Xn(n,this.array)),n}setZ(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Xn(n,this.array)),n}setW(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fu&&(e.usage=this.usage),e}}class Np extends Cn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Hp extends Cn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class lt extends Cn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let hx=0;const Dn=new Pt,ql=new cn,Ns=new N,xn=new Wi,Fr=new Wi,Xt=new N;class ht extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zp(e)?Hp:Np)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,n,i){return Dn.makeTranslation(e,n,i),this.applyMatrix4(Dn),this}scale(e,n,i){return Dn.makeScale(e,n,i),this.applyMatrix4(Dn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(xn.min,Fr.min),xn.expandByPoint(Xt),Xt.addVectors(xn.max,Fr.max),xn.expandByPoint(Xt)):(xn.expandByPoint(Fr.min),xn.expandByPoint(Fr.max))}xn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Xt.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(e,c),Xt.add(Ns)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new N,l[L]=new N;const c=new N,d=new N,f=new N,u=new ke,p=new ke,g=new ke,_=new N,x=new N;function m(L,T,E){c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),d.sub(c),f.sub(c),p.sub(u),g.sub(u);const z=1/(p.x*g.y-g.x*p.y);isFinite(z)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(z),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(z),a[L].add(_),a[T].add(_),a[E].add(_),l[L].add(x),l[T].add(x),l[E].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,T=S.length;L<T;++L){const E=S[L],z=E.start,F=E.count;for(let q=z,K=z+F;q<K;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const M=new N,v=new N,A=new N,R=new N;function w(L){A.fromBufferAttribute(s,L),R.copy(A);const T=a[L];M.copy(T),M.sub(A.multiplyScalar(A.dot(T))).normalize(),v.crossVectors(R,T);const z=v.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,z)}for(let L=0,T=S.length;L<T;++L){const E=S[L],z=E.start,F=E.count;for(let q=z,K=z+F;q<K;q+=3)w(e.getX(q+0)),w(e.getX(q+1)),w(e.getX(q+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Cn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,d=new N,f=new N;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Xt.fromBufferAttribute(e,n),Xt.normalize(),e.setXYZ(n,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*d;for(let m=0;m<d;m++)u[g++]=c[p++]}return new Cn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ht,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);n.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const u=c[d],p=e(u,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(n))}const r=e.morphAttributes;for(const c in r){const d=[],f=r[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qd=new Pt,$i=new Zu,Ko=new Dr,ef=new N,$o=new N,Zo=new N,jo=new N,Kl=new N,Jo=new N,tf=new N,Qo=new N;class kt extends cn{constructor(e=new ht,n=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(Kl.fromBufferAttribute(f,e),o?Jo.addScaledVector(Kl,d):Jo.addScaledVector(Kl.sub(n),d))}n.add(Jo)}return n}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Ko.containsPoint($i.origin)===!1&&($i.intersectSphere(Ko,ef)===null||$i.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,$i)))}_computeIntersections(e,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const x=u[g],m=o[x.materialIndex],S=Math.max(x.start,p.start),M=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let v=S,A=M;v<A;v+=3){const R=a.getX(v),w=a.getX(v+1),L=a.getX(v+2);s=ea(this,m,e,i,c,d,f,R,w,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=g,m=_;x<m;x+=3){const S=a.getX(x),M=a.getX(x+1),v=a.getX(x+2);s=ea(this,o,e,i,c,d,f,S,M,v),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const x=u[g],m=o[x.materialIndex],S=Math.max(x.start,p.start),M=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let v=S,A=M;v<A;v+=3){const R=v,w=v+1,L=v+2;s=ea(this,m,e,i,c,d,f,R,w,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=g,m=_;x<m;x+=3){const S=x,M=x+1,v=x+2;s=ea(this,o,e,i,c,d,f,S,M,v),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}}function px(t,e,n,i,s,r,o,a){let l;if(e.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Qo);return c<n.near||c>n.far?null:{distance:c,point:Qo.clone(),object:t}}function ea(t,e,n,i,s,r,o,a,l,c){t.getVertexPosition(a,$o),t.getVertexPosition(l,Zo),t.getVertexPosition(c,jo);const d=px(t,e,n,i,$o,Zo,jo,tf);if(d){const f=new N;Hn.getBarycoord(tf,$o,Zo,jo,f),s&&(d.uv=Hn.getInterpolatedAttribute(s,a,l,c,f,new ke)),r&&(d.uv1=Hn.getInterpolatedAttribute(r,a,l,c,f,new ke)),o&&(d.normal=Hn.getInterpolatedAttribute(o,a,l,c,f,new N),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new N,materialIndex:0};Hn.getNormal($o,Zo,jo,u.normal),d.face=u,d.barycoord=f}return d}class Po extends ht{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,i,n,e,o,r,0),g("z","y","x",1,-1,i,n,-e,o,r,1),g("x","z","y",1,1,e,i,n,s,o,2),g("x","z","y",1,-1,e,i,-n,s,o,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function g(_,x,m,S,M,v,A,R,w,L,T){const E=v/w,z=A/L,F=v/2,q=A/2,K=R/2,Q=w+1,$=L+1;let U=0,P=0;const O=new N;for(let W=0;W<$;W++){const ie=W*z-q;for(let xe=0;xe<Q;xe++){const we=xe*E-F;O[_]=we*S,O[x]=ie*M,O[m]=K,c.push(O.x,O.y,O.z),O[_]=0,O[x]=0,O[m]=R>0?1:-1,d.push(O.x,O.y,O.z),f.push(xe/w),f.push(1-W/L),U+=1}}for(let W=0;W<L;W++)for(let ie=0;ie<w;ie++){const xe=u+ie+Q*W,we=u+ie+Q*(W+1),We=u+(ie+1)+Q*(W+1),Ne=u+(ie+1)+Q*W;l.push(xe,we,Ne),l.push(we,We,Ne),P+=6}a.addGroup(p,P,T),p+=P,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function nn(t){const e={};for(let n=0;n<t.length;n++){const i=yr(t[n]);for(const s in i)e[s]=i[s]}return e}function mx(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Fp(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Er={clone:yr,merge:nn};var gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=mx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Op extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new N,nf=new ke,sf=new ke;class kn extends Op{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,n){return this.getViewBounds(e,nf,sf),n.subVectors(sf,nf)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Hs=-90,Fs=1;class _x extends cn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(Hs,Fs,e,n);s.layers=this.layers,this.add(s);const r=new kn(Hs,Fs,e,n);r.layers=this.layers,this.add(r);const o=new kn(Hs,Fs,e,n);o.layers=this.layers,this.add(o);const a=new kn(Hs,Fs,e,n);a.layers=this.layers,this.add(a);const l=new kn(Hs,Fs,e,n);l.layers=this.layers,this.add(l);const c=new kn(Hs,Fs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const c of n)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,o),e.setRenderTarget(i,2,s),e.render(n,a),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(n,d),e.setRenderTarget(f,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bp extends Qt{constructor(e=[],n=vr,i,s,r,o,a,l,c,d){super(e,n,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vx extends Rn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bp(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Po(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Si});r.uniforms.tEquirect.value=n;const o=new kt(s,r),a=n.minFilter;return n.minFilter===os&&(n.minFilter=oi),new _x(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}}class as extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mx={type:"move"};class $l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const x=n.getJointPose(_,i),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new as;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class Ju{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=n,this.far=i}clone(){return new Ju(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Sx extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Gp{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new N;class li{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix4(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyNormalMatrix(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.transformDirection(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Xn(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Xn(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Xn(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Xn(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Cn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new li(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vp extends Lr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Os;const Or=new N,Bs=new N,Gs=new N,Vs=new ke,Br=new ke,Wp=new Pt,ta=new N,Gr=new N,na=new N,rf=new ke,Zl=new ke,of=new ke;class yx extends cn{constructor(e=new Vp){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new ht;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gp(n,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new li(i,3,0,!1)),Os.setAttribute("uv",new li(i,2,3,!1))}this.geometry=Os,this.material=e,this.center=new ke(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-Gs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ia(ta.set(-.5,-.5,0),Gs,o,Bs,s,r),ia(Gr.set(.5,-.5,0),Gs,o,Bs,s,r),ia(na.set(.5,.5,0),Gs,o,Bs,s,r),rf.set(0,0),Zl.set(1,0),of.set(1,1);let a=e.ray.intersectTriangle(ta,Gr,na,!1,Or);if(a===null&&(ia(Gr.set(-.5,.5,0),Gs,o,Bs,s,r),Zl.set(0,1),a=e.ray.intersectTriangle(ta,na,Gr,!1,Or),a===null))return;const l=e.ray.origin.distanceTo(Or);l<e.near||l>e.far||n.push({distance:l,point:Or.clone(),uv:Hn.getInterpolation(Or,ta,Gr,na,rf,Zl,of,new ke),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ia(t,e,n,i,s,r){Vs.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(Br.x=r*Vs.x-s*Vs.y,Br.y=s*Vs.x+r*Vs.y):Br.copy(Vs),t.copy(e),t.x+=Br.x,t.y+=Br.y,t.applyMatrix4(Wp)}const jl=new N,Ex=new N,Tx=new et;class Ui{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=jl.subVectors(i,n).cross(Ex.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(jl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Tx.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new Dr,bx=new ke(.5,.5),sa=new N;class Xp{constructor(e=new Ui,n=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ai,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],p=r[7],g=r[8],_=r[9],x=r[10],m=r[11],S=r[12],M=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,p-d,m-g,A-S).normalize(),s[1].setComponents(c+o,p+d,m+g,A+S).normalize(),s[2].setComponents(c+a,p+f,m+_,A+M).normalize(),s[3].setComponents(c-a,p-f,m-_,A-M).normalize(),i)s[4].setComponents(l,u,x,v).normalize(),s[5].setComponents(c-l,p-u,m-x,A-v).normalize();else if(s[4].setComponents(c-l,p-u,m-x,A-v).normalize(),n===ai)s[5].setComponents(c+l,p+u,m+x,A+v).normalize();else if(n===Za)s[5].setComponents(l,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Zi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);const n=bx.distanceTo(e.center);return Zi.radius=.7071067811865476+n,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qu extends Lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ja=new N,Qa=new N,af=new Pt,Vr=new Zu,ra=new Dr,Jl=new N,lf=new N;class Ax extends cn{constructor(e=new ht,n=new Qu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Ja.fromBufferAttribute(n,s-1),Qa.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Ja.distanceTo(Qa);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;af.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(af);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,x=g-1;_<x;_+=c){const m=d.getX(_),S=d.getX(_+1),M=oa(this,e,Vr,l,m,S,_);M&&n.push(M)}if(this.isLineLoop){const _=d.getX(g-1),x=d.getX(p),m=oa(this,e,Vr,l,_,x,g-1);m&&n.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,x=g-1;_<x;_+=c){const m=oa(this,e,Vr,l,_,_+1,_);m&&n.push(m)}if(this.isLineLoop){const _=oa(this,e,Vr,l,g-1,p,g-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function oa(t,e,n,i,s,r,o){const a=t.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),n.distanceSqToSegment(Ja,Qa,Jl,lf)>i)return;Jl.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Jl);if(!(c<e.near||c>e.far))return{distance:c,point:lf.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const cf=new N,uf=new N;class Yp extends Ax{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)cf.fromBufferAttribute(n,s),uf.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cf.distanceTo(uf);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class df extends Qt{constructor(e,n){super({width:e,height:n}),this.isFramebufferTexture=!0,this.magFilter=An,this.minFilter=An,this.generateMipmaps=!1,this.needsUpdate=!0}}class Rx extends Qt{constructor(e,n,i,s,r,o,a,l,c){super(e,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qp extends Qt{constructor(e,n,i=Ss,s,r,o,a=An,l=An,c,d=xo,f=1){if(d!==xo&&d!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:f};super(u,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $u(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Kp extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ed extends ht{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],p=[];let g=0;const _=[],x=i/2;let m=0;S(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(p,2));function S(){const v=new N,A=new N;let R=0;const w=(n-e)/i;for(let L=0;L<=r;L++){const T=[],E=L/r,z=E*(n-e)+e;for(let F=0;F<=s;F++){const q=F/s,K=q*l+a,Q=Math.sin(K),$=Math.cos(K);A.x=z*Q,A.y=-E*i+x,A.z=z*$,f.push(A.x,A.y,A.z),v.set(Q,w,$).normalize(),u.push(v.x,v.y,v.z),p.push(q,1-E),T.push(g++)}_.push(T)}for(let L=0;L<s;L++)for(let T=0;T<r;T++){const E=_[T][L],z=_[T+1][L],F=_[T+1][L+1],q=_[T][L+1];(e>0||T!==0)&&(d.push(E,z,q),R+=3),(n>0||T!==r-1)&&(d.push(z,F,q),R+=3)}c.addGroup(m,R,0),m+=R}function M(v){const A=g,R=new ke,w=new N;let L=0;const T=v===!0?e:n,E=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,x*E,0),u.push(0,E,0),p.push(.5,.5),g++;const z=g;for(let F=0;F<=s;F++){const K=F/s*l+a,Q=Math.cos(K),$=Math.sin(K);w.x=T*$,w.y=x*E,w.z=T*Q,f.push(w.x,w.y,w.z),u.push(0,E,0),R.x=Q*.5+.5,R.y=$*.5*E+.5,p.push(R.x,R.y),g++}for(let F=0;F<s;F++){const q=A+F,K=z+F;v===!0?d.push(K,K+1,q):d.push(K+1,K,q),L+=3}c.addGroup(m,L,v===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ed(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class td extends ed{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,n,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new td(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Do extends ht{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,f=e/a,u=n/l,p=[],g=[],_=[],x=[];for(let m=0;m<d;m++){const S=m*u-o;for(let M=0;M<c;M++){const v=M*f-r;g.push(v,-S,0),_.push(0,0,1),x.push(M/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const M=S+c*m,v=S+c*(m+1),A=S+1+c*(m+1),R=S+1+c*m;p.push(M,v,R),p.push(v,A,R)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.width,e.height,e.widthSegments,e.heightSegments)}}class nd extends ht{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],f=new N,u=new N,p=[],g=[],_=[],x=[];for(let m=0;m<=i;m++){const S=[],M=m/i;let v=0;m===0&&o===0?v=.5/n:m===i&&l===Math.PI&&(v=-.5/n);for(let A=0;A<=n;A++){const R=A/n;f.x=-e*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+R*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),x.push(R+v,1-M),S.push(c++)}d.push(S)}for(let m=0;m<i;m++)for(let S=0;S<n;S++){const M=d[m][S+1],v=d[m][S],A=d[m+1][S],R=d[m+1][S+1];(m!==0||o>0)&&p.push(M,v,R),(m!==i-1||l<Math.PI)&&p.push(v,A,R)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cx extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const n=[],i=new Set,s=new N,r=new N;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const f=l[c],u=f.start,p=f.count;for(let g=u,_=u+p;g<_;g+=3)for(let x=0;x<3;x++){const m=a.getX(g+x),S=a.getX(g+(x+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,S),ff(s,r,i)===!0&&(n.push(s.x,s.y,s.z),n.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),ff(s,r,i)===!0&&(n.push(s.x,s.y,s.z),n.push(r.x,r.y,r.z))}}this.setAttribute("position",new lt(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function ff(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)===!0||n.has(s)===!0?!1:(n.add(i),n.add(s),!0)}class wx extends Lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Px extends Lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $p extends Op{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Dx extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Lx extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Ix{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class hu extends Gp{constructor(e,n,i=1){super(e,n),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const n=super.clone(e);return n.meshPerAttribute=this.meshPerAttribute,n}toJSON(e){const n=super.toJSON(e);return n.isInstancedInterleavedBuffer=!0,n.meshPerAttribute=this.meshPerAttribute,n}}const hf=new Pt;class zx{constructor(e,n,i=0,s=1/0){this.ray=new Zu(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new ju,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return hf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hf),this}intersectObject(e,n=!0,i=[]){return pu(e,this,i,n),i.sort(pf),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)pu(e[s],this,i,n);return i.sort(pf),i}}function pf(t,e){return t.distance-e.distance}function pu(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){const r=t.children;for(let o=0,a=r.length;o<a;o++)pu(r[o],e,n,!0)}}const mf=new N,aa=new N,Ws=new N,Xs=new N,Ql=new N,Ux=new N,kx=new N;class Nx{constructor(e=new N,n=new N){this.start=e,this.end=n}set(e,n){return this.start.copy(e),this.end.copy(n),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,n){return this.delta(n).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,n){mf.subVectors(e,this.start),aa.subVectors(this.end,this.start);const i=aa.dot(aa);let r=aa.dot(mf)/i;return n&&(r=je(r,0,1)),r}closestPointToPoint(e,n,i){const s=this.closestPointToPointParameter(e,n);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,n=Ux,i=kx){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,d=e.end;Ws.subVectors(c,a),Xs.subVectors(d,l),Ql.subVectors(a,l);const f=Ws.dot(Ws),u=Xs.dot(Xs),p=Xs.dot(Ql);if(f<=s&&u<=s)return n.copy(a),i.copy(l),n.sub(i),n.dot(n);if(f<=s)r=0,o=p/u,o=je(o,0,1);else{const g=Ws.dot(Ql);if(u<=s)o=0,r=je(-g/f,0,1);else{const _=Ws.dot(Xs),x=f*u-_*_;x!==0?r=je((_*p-g*u)/x,0,1):r=0,o=(_*r+p)/u,o<0?(o=0,r=je(-g/f,0,1)):o>1&&(o=1,r=je((_-g)/f,0,1))}}return n.copy(a).add(Ws.multiplyScalar(r)),i.copy(l).add(Xs.multiplyScalar(o)),n.sub(i),n.dot(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Hx extends Yp{constructor(e=10,n=10,i=4473924,s=8947848){i=new qe(i),s=new qe(s);const r=n/2,o=e/n,a=e/2,l=[],c=[];for(let u=0,p=0,g=-a;u<=n;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const _=u===r?i:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const d=new ht;d.setAttribute("position",new lt(l,3)),d.setAttribute("color",new lt(c,3));const f=new Qu({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function gf(t,e,n,i){const s=Fx(i);switch(n){case wp:return t*e;case Dp:return t*e/s.components*s.byteLength;case Xu:return t*e/s.components*s.byteLength;case Lp:return t*e*2/s.components*s.byteLength;case Yu:return t*e*2/s.components*s.byteLength;case Pp:return t*e*3/s.components*s.byteLength;case Yn:return t*e*4/s.components*s.byteLength;case qu:return t*e*4/s.components*s.byteLength;case Pa:case Da:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case La:case Ia:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fc:case Bc:return Math.max(t,16)*Math.max(e,8)/4;case Hc:case Oc:return Math.max(t,8)*Math.max(e,8)/2;case Gc:case Vc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Wc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ru:case ou:case au:return Math.ceil(t/4)*Math.ceil(e/4)*16;case lu:case cu:return Math.ceil(t/4)*Math.ceil(e/4)*8;case uu:case du:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Fx(t){switch(t){case Zn:case bp:return{byteLength:1,components:1};case mo:case Ap:case yi:return{byteLength:2,components:1};case Vu:case Wu:return{byteLength:2,components:4};case Ss:case Gu:case Mi:return{byteLength:4,components:1};case Rp:case Cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bu);function Zp(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Ox(t){const e=new WeakMap;function n(a,l){const c=a.array,d=a.usage,f=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const d=l.array,f=l.updateRanges;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,d);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];t.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gx=`#ifdef USE_ALPHAHASH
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
#endif`,Vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,Zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e_=`#ifdef USE_IRIDESCENCE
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
#endif`,t_=`#ifdef USE_BUMPMAP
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u_=`#define PI 3.141592653589793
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
} // validated`,d_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f_=`vec3 transformedNormal = objectNormal;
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
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x_="gl_FragColor = linearToOutputTexel( gl_FragColor );",__=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C_=`#ifdef USE_GRADIENTMAP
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
}`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L_=`uniform bool receiveShadow;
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
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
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
#endif`,F_=`struct PhysicalMaterial {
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
}`,O_=`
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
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
#endif`,G_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z_=`#if defined( USE_POINTS_UV )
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
#endif`,j_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ev=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`#ifdef USE_MORPHTARGETS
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
#endif`,iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cv=`#ifdef USE_NORMALMAP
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
#endif`,uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bv=`float getShadowMask() {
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
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Kv=`#define DISTANCE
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
}`,$v=`#define DISTANCE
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,tM=`uniform vec3 diffuse;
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
}`,nM=`#define LAMBERT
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
}`,iM=`#define LAMBERT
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
}`,sM=`#define MATCAP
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
}`,rM=`#define MATCAP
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
}`,oM=`#define NORMAL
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
}`,aM=`#define NORMAL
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
}`,lM=`#define PHONG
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
}`,cM=`#define PHONG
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
}`,uM=`#define STANDARD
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
}`,dM=`#define STANDARD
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
}`,fM=`#define TOON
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
}`,hM=`#define TOON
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
}`,pM=`uniform float size;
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#include <common>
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
}`,xM=`uniform vec3 color;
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
}`,_M=`uniform float rotation;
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
}`,vM=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Bx,alphahash_pars_fragment:Gx,alphamap_fragment:Vx,alphamap_pars_fragment:Wx,alphatest_fragment:Xx,alphatest_pars_fragment:Yx,aomap_fragment:qx,aomap_pars_fragment:Kx,batching_pars_vertex:$x,batching_vertex:Zx,begin_vertex:jx,beginnormal_vertex:Jx,bsdfs:Qx,iridescence_fragment:e_,bumpmap_pars_fragment:t_,clipping_planes_fragment:n_,clipping_planes_pars_fragment:i_,clipping_planes_pars_vertex:s_,clipping_planes_vertex:r_,color_fragment:o_,color_pars_fragment:a_,color_pars_vertex:l_,color_vertex:c_,common:u_,cube_uv_reflection_fragment:d_,defaultnormal_vertex:f_,displacementmap_pars_vertex:h_,displacementmap_vertex:p_,emissivemap_fragment:m_,emissivemap_pars_fragment:g_,colorspace_fragment:x_,colorspace_pars_fragment:__,envmap_fragment:v_,envmap_common_pars_fragment:M_,envmap_pars_fragment:S_,envmap_pars_vertex:y_,envmap_physical_pars_fragment:I_,envmap_vertex:E_,fog_vertex:T_,fog_pars_vertex:b_,fog_fragment:A_,fog_pars_fragment:R_,gradientmap_pars_fragment:C_,lightmap_pars_fragment:w_,lights_lambert_fragment:P_,lights_lambert_pars_fragment:D_,lights_pars_begin:L_,lights_toon_fragment:z_,lights_toon_pars_fragment:U_,lights_phong_fragment:k_,lights_phong_pars_fragment:N_,lights_physical_fragment:H_,lights_physical_pars_fragment:F_,lights_fragment_begin:O_,lights_fragment_maps:B_,lights_fragment_end:G_,logdepthbuf_fragment:V_,logdepthbuf_pars_fragment:W_,logdepthbuf_pars_vertex:X_,logdepthbuf_vertex:Y_,map_fragment:q_,map_pars_fragment:K_,map_particle_fragment:$_,map_particle_pars_fragment:Z_,metalnessmap_fragment:j_,metalnessmap_pars_fragment:J_,morphinstance_vertex:Q_,morphcolor_vertex:ev,morphnormal_vertex:tv,morphtarget_pars_vertex:nv,morphtarget_vertex:iv,normal_fragment_begin:sv,normal_fragment_maps:rv,normal_pars_fragment:ov,normal_pars_vertex:av,normal_vertex:lv,normalmap_pars_fragment:cv,clearcoat_normal_fragment_begin:uv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:fv,iridescence_pars_fragment:hv,opaque_fragment:pv,packing:mv,premultiplied_alpha_fragment:gv,project_vertex:xv,dithering_fragment:_v,dithering_pars_fragment:vv,roughnessmap_fragment:Mv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:Ev,shadowmap_vertex:Tv,shadowmask_pars_fragment:bv,skinbase_vertex:Av,skinning_pars_vertex:Rv,skinning_vertex:Cv,skinnormal_vertex:wv,specularmap_fragment:Pv,specularmap_pars_fragment:Dv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Iv,transmission_fragment:zv,transmission_pars_fragment:Uv,uv_pars_fragment:kv,uv_pars_vertex:Nv,uv_vertex:Hv,worldpos_vertex:Fv,background_vert:Ov,background_frag:Bv,backgroundCube_vert:Gv,backgroundCube_frag:Vv,cube_vert:Wv,cube_frag:Xv,depth_vert:Yv,depth_frag:qv,distanceRGBA_vert:Kv,distanceRGBA_frag:$v,equirect_vert:Zv,equirect_frag:jv,linedashed_vert:Jv,linedashed_frag:Qv,meshbasic_vert:eM,meshbasic_frag:tM,meshlambert_vert:nM,meshlambert_frag:iM,meshmatcap_vert:sM,meshmatcap_frag:rM,meshnormal_vert:oM,meshnormal_frag:aM,meshphong_vert:lM,meshphong_frag:cM,meshphysical_vert:uM,meshphysical_frag:dM,meshtoon_vert:fM,meshtoon_frag:hM,points_vert:pM,points_frag:mM,shadow_vert:gM,shadow_frag:xM,sprite_vert:_M,sprite_frag:vM},ge={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},hn={basic:{uniforms:nn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:nn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:nn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:nn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:nn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:nn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:nn([ge.points,ge.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:nn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:nn([ge.common,ge.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:nn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:nn([ge.sprite,ge.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:nn([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:nn([ge.lights,ge.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};hn.physical={uniforms:nn([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const la={r:0,b:0,g:0},ji=new jn,MM=new Pt;function SM(t,e,n,i,s,r,o){const a=new qe(0);let l=r===!0?0:1,c,d,f=null,u=0,p=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?n:e).get(v)),v}function _(M){let v=!1;const A=g(M);A===null?m(a,l):A&&A.isColor&&(m(A,1),v=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(M,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===gl)?(d===void 0&&(d=new kt(new Po(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:yr(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ji.copy(v.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(MM.makeRotationFromEuler(ji)),d.material.toneMapped=dt.getTransfer(A.colorSpace)!==Mt,(f!==A||u!==A.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,f=A,u=A.version,p=t.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new kt(new Do(2,2),new an({name:"BackgroundMaterial",uniforms:yr(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=dt.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||u!==A.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=A,u=A.version,p=t.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,v){M.getRGB(la,Fp(t)),i.buffers.color.setClear(la.r,la.g,la.b,v,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:_,addToRenderList:x,dispose:S}}function yM(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(E,z,F,q,K){let Q=!1;const $=f(q,F,z);r!==$&&(r=$,c(r.object)),Q=p(E,q,F,K),Q&&g(E,q,F,K),K!==null&&e.update(K,t.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(E,z,F,q),K!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return t.createVertexArray()}function c(E){return t.bindVertexArray(E)}function d(E){return t.deleteVertexArray(E)}function f(E,z,F){const q=F.wireframe===!0;let K=i[E.id];K===void 0&&(K={},i[E.id]=K);let Q=K[z.id];Q===void 0&&(Q={},K[z.id]=Q);let $=Q[q];return $===void 0&&($=u(l()),Q[q]=$),$}function u(E){const z=[],F=[],q=[];for(let K=0;K<n;K++)z[K]=0,F[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:q,object:E,attributes:{},index:null}}function p(E,z,F,q){const K=r.attributes,Q=z.attributes;let $=0;const U=F.getAttributes();for(const P in U)if(U[P].location>=0){const W=K[P];let ie=Q[P];if(ie===void 0&&(P==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),P==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),W===void 0||W.attribute!==ie||ie&&W.data!==ie.data)return!0;$++}return r.attributesNum!==$||r.index!==q}function g(E,z,F,q){const K={},Q=z.attributes;let $=0;const U=F.getAttributes();for(const P in U)if(U[P].location>=0){let W=Q[P];W===void 0&&(P==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),P==="instanceColor"&&E.instanceColor&&(W=E.instanceColor));const ie={};ie.attribute=W,W&&W.data&&(ie.data=W.data),K[P]=ie,$++}r.attributes=K,r.attributesNum=$,r.index=q}function _(){const E=r.newAttributes;for(let z=0,F=E.length;z<F;z++)E[z]=0}function x(E){m(E,0)}function m(E,z){const F=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;F[E]=1,q[E]===0&&(t.enableVertexAttribArray(E),q[E]=1),K[E]!==z&&(t.vertexAttribDivisor(E,z),K[E]=z)}function S(){const E=r.newAttributes,z=r.enabledAttributes;for(let F=0,q=z.length;F<q;F++)z[F]!==E[F]&&(t.disableVertexAttribArray(F),z[F]=0)}function M(E,z,F,q,K,Q,$){$===!0?t.vertexAttribIPointer(E,z,F,K,Q):t.vertexAttribPointer(E,z,F,q,K,Q)}function v(E,z,F,q){_();const K=q.attributes,Q=F.getAttributes(),$=z.defaultAttributeValues;for(const U in Q){const P=Q[U];if(P.location>=0){let O=K[U];if(O===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),O!==void 0){const W=O.normalized,ie=O.itemSize,xe=e.get(O);if(xe===void 0)continue;const we=xe.buffer,We=xe.type,Ne=xe.bytesPerElement,Z=We===t.INT||We===t.UNSIGNED_INT||O.gpuType===Gu;if(O.isInterleavedBufferAttribute){const ne=O.data,ve=ne.stride,De=O.offset;if(ne.isInstancedInterleavedBuffer){for(let Te=0;Te<P.locationSize;Te++)m(P.location+Te,ne.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Te=0;Te<P.locationSize;Te++)x(P.location+Te);t.bindBuffer(t.ARRAY_BUFFER,we);for(let Te=0;Te<P.locationSize;Te++)M(P.location+Te,ie/P.locationSize,We,W,ve*Ne,(De+ie/P.locationSize*Te)*Ne,Z)}else{if(O.isInstancedBufferAttribute){for(let ne=0;ne<P.locationSize;ne++)m(P.location+ne,O.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ne=0;ne<P.locationSize;ne++)x(P.location+ne);t.bindBuffer(t.ARRAY_BUFFER,we);for(let ne=0;ne<P.locationSize;ne++)M(P.location+ne,ie/P.locationSize,We,W,ie*Ne,ie/P.locationSize*ne*Ne,Z)}}else if($!==void 0){const W=$[U];if(W!==void 0)switch(W.length){case 2:t.vertexAttrib2fv(P.location,W);break;case 3:t.vertexAttrib3fv(P.location,W);break;case 4:t.vertexAttrib4fv(P.location,W);break;default:t.vertexAttrib1fv(P.location,W)}}}}S()}function A(){L();for(const E in i){const z=i[E];for(const F in z){const q=z[F];for(const K in q)d(q[K].object),delete q[K];delete z[F]}delete i[E]}}function R(E){if(i[E.id]===void 0)return;const z=i[E.id];for(const F in z){const q=z[F];for(const K in q)d(q[K].object),delete q[K];delete z[F]}delete i[E.id]}function w(E){for(const z in i){const F=i[z];if(F[E.id]===void 0)continue;const q=F[E.id];for(const K in q)d(q[K].object),delete q[K];delete F[E.id]}}function L(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:x,disableUnusedAttributes:S}}function EM(t,e,n){let i;function s(c){i=c}function r(c,d){t.drawArrays(i,c,d),n.update(d,i,1)}function o(c,d,f){f!==0&&(t.drawArraysInstanced(i,c,d,f),n.update(d,i,f))}function a(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];n.update(p,i,1)}function l(c,d,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_]*u[_];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function TM(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Yn&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const L=w===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Zn&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Mi&&!L)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:R}}function bM(t){const e=this;let n=null,i=0,s=!1,r=!1;const o=new Ui,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=d(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,m=t.get(f);if(!s||g===null||g.length===0||r&&!x)r?d(null):c();else{const S=r?0:i,M=S*4;let v=m.clippingState||null;l.value=v,v=d(g,u,M,p);for(let A=0;A!==M;++A)v[A]=n[A];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,p,g){const _=f!==null?f.length:0;let x=null;if(_!==0){if(x=l.value,g!==!0||x===null){const m=p+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let M=0,v=p;M!==_;++M,v+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function AM(t){let e=new WeakMap;function n(o,a){return a===zc?o.mapping=vr:a===Uc&&(o.mapping=Mr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===zc||a===Uc)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vx(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Qs=4,xf=[.125,.215,.35,.446,.526,.582],is=20,ec=new $p,_f=new qe;let tc=null,nc=0,ic=0,sc=!1;const ts=(1+Math.sqrt(5))/2,Ys=1/ts,vf=[new N(-ts,Ys,0),new N(ts,Ys,0),new N(-Ys,0,ts),new N(Ys,0,ts),new N(0,ts,-Ys),new N(0,ts,Ys),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],RM=new N;class Mf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=RM}=r;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,ca(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===vr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:yi,format:Yn,colorSpace:Sr,depthBuffer:!1},s=Sf(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sf(e,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CM(r)),this._blurMaterial=wM(r,e,n)}return s}_compileMaterial(e){const n=new kt(this._lodPlanes[0],e);this._renderer.compile(n,ec)}_sceneToCubeUV(e,n,i,s,r){const l=new kn(90,1,n,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(_f),f.toneMapping=Oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new Fn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new kt(new Po,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(_f),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));const A=this._cubeSize;ca(s,v*A,M>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(x,l),f.render(e,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=S}_textureToCubeUV(e,n){const i=this._renderer,s=e.mapping===vr||e.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ca(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,ec)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vf[(s-r-1)%vf.length];this._blur(e,r-1,r,o,a)}n.autoClear=i}_blur(e,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new kt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*is-1),_=r/g,x=isFinite(r)?1+Math.floor(d*_):is;x>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${is}`);const m=[];let S=0;for(let w=0;w<is;++w){const L=w/_,T=Math.exp(-L*L/2);m.push(T),w===0?S+=T:w<x&&(S+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/S;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const v=this._sizeLods[s],A=3*v*(s>M-Qs?s-M+Qs:0),R=4*(this._cubeSize-v);ca(n,A,R,3*v,2*v),l.setRenderTarget(n),l.render(f,ec)}}function CM(t){const e=[],n=[],i=[];let s=t;const r=t-Qs+1+xf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let l=1/a;o>t-Qs?l=xf[o-t+Qs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,g=6,_=3,x=2,m=1,S=new Float32Array(_*g*p),M=new Float32Array(x*g*p),v=new Float32Array(m*g*p);for(let R=0;R<p;R++){const w=R%3*2/3-1,L=R>2?0:-1,T=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];S.set(T,_*g*R),M.set(u,x*g*R);const E=[R,R,R,R,R,R];v.set(E,m*g*R)}const A=new ht;A.setAttribute("position",new Cn(S,_)),A.setAttribute("uv",new Cn(M,x)),A.setAttribute("faceIndex",new Cn(v,m)),e.push(A),s>Qs&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Sf(t,e,n){const i=new Rn(t,e,n);return i.texture.mapping=gl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function wM(t,e,n){const i=new Float32Array(is),s=new N(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:id(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function yf(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Ef(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function id(){return`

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
	`}function PM(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===zc||l===Uc,d=l===vr||l===Mr;if(c||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return n===null&&(n=new Mf(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(n===null&&(n=new Mf(t)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function DM(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Mo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function LM(t,e,n,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],t.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,g=f.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let M=0,v=S.length;M<v;M+=3){const A=S[M+0],R=S[M+1],w=S[M+2];u.push(A,R,R,w,w,A)}}else if(g!==void 0){const S=g.array;_=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){const A=M+0,R=M+1,w=M+2;u.push(A,R,R,w,w,A)}}else return;const x=new(zp(u)?Hp:Np)(u,1);x.version=_;const m=r.get(f);m&&e.remove(m),r.set(f,x)}function d(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function IM(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){t.drawElements(i,p,r,u*o),n.update(p,i,1)}function c(u,p,g){g!==0&&(t.drawElementsInstanced(i,p,r,u*o,g),n.update(p,i,g))}function d(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let x=0;for(let m=0;m<g;m++)x+=p[m];n.update(x,i,1)}function f(u,p,g,_){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<u.length;m++)c(u[m]/o,p[m],_[m]);else{x.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,_,0,g);let m=0;for(let S=0;S<g;S++)m+=p[S]*_[S];n.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function zM(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function UM(t,e,n){const i=new WeakMap,s=new Tt;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const R=new Float32Array(v*A*4*f),w=new Up(R,v,A,f);w.type=Mi,w.needsUpdate=!0;const L=M*4;for(let E=0;E<f;E++){const z=x[E],F=m[E],q=S[E],K=v*A*4*E;for(let Q=0;Q<z.count;Q++){const $=Q*L;p===!0&&(s.fromBufferAttribute(z,Q),R[K+$+0]=s.x,R[K+$+1]=s.y,R[K+$+2]=s.z,R[K+$+3]=0),g===!0&&(s.fromBufferAttribute(F,Q),R[K+$+4]=s.x,R[K+$+5]=s.y,R[K+$+6]=s.z,R[K+$+7]=0),_===!0&&(s.fromBufferAttribute(q,Q),R[K+$+8]=s.x,R[K+$+9]=s.y,R[K+$+10]=s.z,R[K+$+11]=q.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new ke(v,A)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function kM(t,e,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}const jp=new Qt,Tf=new qp(1,1),Jp=new Up,Qp=new ix,em=new Bp,bf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),wf=new Float32Array(4);function Ir(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Vt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Wt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function xl(t,e){let n=Af[e];n===void 0&&(n=new Int32Array(e),Af[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function NM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function HM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2fv(this.addr,e),Wt(n,e)}}function FM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Vt(n,e))return;t.uniform3fv(this.addr,e),Wt(n,e)}}function OM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4fv(this.addr,e),Wt(n,e)}}function BM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;wf.set(i),t.uniformMatrix2fv(this.addr,!1,wf),Wt(n,i)}}function GM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Cf.set(i),t.uniformMatrix3fv(this.addr,!1,Cf),Wt(n,i)}}function VM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Rf.set(i),t.uniformMatrix4fv(this.addr,!1,Rf),Wt(n,i)}}function WM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function XM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2iv(this.addr,e),Wt(n,e)}}function YM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3iv(this.addr,e),Wt(n,e)}}function qM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4iv(this.addr,e),Wt(n,e)}}function KM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function $M(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2uiv(this.addr,e),Wt(n,e)}}function ZM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3uiv(this.addr,e),Wt(n,e)}}function jM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4uiv(this.addr,e),Wt(n,e)}}function JM(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(Tf.compareFunction=Ip,r=Tf):r=jp,n.setTexture2D(e||r,s)}function QM(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Qp,s)}function eS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||em,s)}function tS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Jp,s)}function nS(t){switch(t){case 5126:return NM;case 35664:return HM;case 35665:return FM;case 35666:return OM;case 35674:return BM;case 35675:return GM;case 35676:return VM;case 5124:case 35670:return WM;case 35667:case 35671:return XM;case 35668:case 35672:return YM;case 35669:case 35673:return qM;case 5125:return KM;case 36294:return $M;case 36295:return ZM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}function iS(t,e){t.uniform1fv(this.addr,e)}function sS(t,e){const n=Ir(e,this.size,2);t.uniform2fv(this.addr,n)}function rS(t,e){const n=Ir(e,this.size,3);t.uniform3fv(this.addr,n)}function oS(t,e){const n=Ir(e,this.size,4);t.uniform4fv(this.addr,n)}function aS(t,e){const n=Ir(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function lS(t,e){const n=Ir(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function cS(t,e){const n=Ir(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function uS(t,e){t.uniform1iv(this.addr,e)}function dS(t,e){t.uniform2iv(this.addr,e)}function fS(t,e){t.uniform3iv(this.addr,e)}function hS(t,e){t.uniform4iv(this.addr,e)}function pS(t,e){t.uniform1uiv(this.addr,e)}function mS(t,e){t.uniform2uiv(this.addr,e)}function gS(t,e){t.uniform3uiv(this.addr,e)}function xS(t,e){t.uniform4uiv(this.addr,e)}function _S(t,e,n){const i=this.cache,s=e.length,r=xl(n,s);Vt(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)n.setTexture2D(e[o]||jp,r[o])}function vS(t,e,n){const i=this.cache,s=e.length,r=xl(n,s);Vt(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Qp,r[o])}function MS(t,e,n){const i=this.cache,s=e.length,r=xl(n,s);Vt(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||em,r[o])}function SS(t,e,n){const i=this.cache,s=e.length,r=xl(n,s);Vt(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Jp,r[o])}function yS(t){switch(t){case 5126:return iS;case 35664:return sS;case 35665:return rS;case 35666:return oS;case 35674:return aS;case 35675:return lS;case 35676:return cS;case 5124:case 35670:return uS;case 35667:case 35671:return dS;case 35668:case 35672:return fS;case 35669:case 35673:return hS;case 5125:return pS;case 36294:return mS;case 36295:return gS;case 36296:return xS;case 35678:case 36198:case 36298:case 36306:case 35682:return _S;case 35679:case 36299:case 36307:return vS;case 35680:case 36300:case 36308:case 36293:return MS;case 36289:case 36303:case 36311:case 36292:return SS}}class ES{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=nS(n.type)}}class TS{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yS(n.type)}}class bS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,n[a.id],i)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function Pf(t,e){t.seq.push(e),t.map[e.id]=e}function AS(t,e,n){const i=t.name,s=i.length;for(rc.lastIndex=0;;){const r=rc.exec(i),o=rc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(n,c===void 0?new ES(a,t,e):new TS(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new bS(a),Pf(n,f)),n=f}}}class za{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(n,s),o=e.getUniformLocation(n,r.name);AS(r,o,this)}}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in n&&i.push(o)}return i}}function Df(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const RS=37297;let CS=0;function wS(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Lf=new et;function PS(t){dt._getMatrix(Lf,dt.workingColorSpace,t);const e=`mat3( ${Lf.elements.map(n=>n.toFixed(4))} )`;switch(dt.getTransfer(t)){case $a:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function If(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+wS(t.getShaderSource(e),a)}else return r}function DS(t,e){const n=PS(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function LS(t,e){let n;switch(e){case pg:n="Linear";break;case mg:n="Reinhard";break;case gg:n="Cineon";break;case xg:n="ACESFilmic";break;case vg:n="AgX";break;case Mg:n="Neutral";break;case _g:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ua=new N;function IS(){dt.getLuminanceCoefficients(ua);const t=ua.x.toFixed(4),e=ua.y.toFixed(4),n=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zS(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function US(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function kS(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),o=r.name;let a=1;r.type===t.FLOAT_MAT2&&(a=2),r.type===t.FLOAT_MAT3&&(a=3),r.type===t.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Qr(t){return t!==""}function zf(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const NS=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(t){return t.replace(NS,FS)}const HS=new Map;function FS(t,e){let n=nt[e];if(n===void 0){const i=HS.get(e);if(i!==void 0)n=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return mu(n)}const OS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(t){return t.replace(OS,BS)}function BS(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function GS(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===yp?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===q0?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function VS(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case vr:case Mr:e="ENVMAP_TYPE_CUBE";break;case gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function WS(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Mr&&(e="ENVMAP_MODE_REFRACTION"),e}function XS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Ep:e="ENVMAP_BLENDING_MULTIPLY";break;case fg:e="ENVMAP_BLENDING_MIX";break;case hg:e="ENVMAP_BLENDING_ADD";break}return e}function YS(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function qS(t,e,n,i){const s=t.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=GS(n),c=VS(n),d=WS(n),f=XS(n),u=YS(n),p=zS(n),g=US(r),_=s.createProgram();let x,m,S=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Qr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(x=[Nf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[Nf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Oi?"#define TONE_MAPPING":"",n.toneMapping!==Oi?nt.tonemapping_pars_fragment:"",n.toneMapping!==Oi?LS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,DS("linearToOutputTexel",n.outputColorSpace),IS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qr).join(`
`)),o=mu(o),o=zf(o,n),o=Uf(o,n),a=mu(a),a=zf(a,n),a=Uf(a,n),o=kf(o),a=kf(a),n.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===Fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=S+x+o,v=S+m+a,A=Df(s,s.VERTEX_SHADER,M),R=Df(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,R),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(z){if(t.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",q=s.getShaderInfoLog(A)||"",K=s.getShaderInfoLog(R)||"",Q=F.trim(),$=q.trim(),U=K.trim();let P=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,_,A,R);else{const W=If(s,A,"vertex"),ie=If(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Q+`
`+W+`
`+ie)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):($===""||U==="")&&(O=!1);O&&(z.diagnostics={runnable:P,programLog:Q,vertexShader:{log:$,prefix:x},fragmentShader:{log:U,prefix:m}})}s.deleteShader(A),s.deleteShader(R),L=new za(s,_),T=kS(s,_)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,RS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=CS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}let KS=0;class $S{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new ZS(e),n.set(e,i)),i}}class ZS{constructor(e){this.id=KS++,this.code=e,this.usedTimes=0}}function jS(t,e,n,i,s,r,o){const a=new ju,l=new $S,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function x(T,E,z,F,q){const K=F.fog,Q=q.geometry,$=T.isMeshStandardMaterial?F.environment:null,U=(T.isMeshStandardMaterial?n:e).get(T.envMap||$),P=U&&U.mapping===gl?U.image.height:null,O=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const W=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ie=W!==void 0?W.length:0;let xe=0;Q.morphAttributes.position!==void 0&&(xe=1),Q.morphAttributes.normal!==void 0&&(xe=2),Q.morphAttributes.color!==void 0&&(xe=3);let we,We,Ne,Z;if(O){const mt=hn[O];we=mt.vertexShader,We=mt.fragmentShader}else we=T.vertexShader,We=T.fragmentShader,l.update(T),Ne=l.getVertexShaderID(T),Z=l.getFragmentShaderID(T);const ne=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),De=q.isInstancedMesh===!0,Te=q.isBatchedMesh===!0,tt=!!T.map,Dt=!!T.matcap,h=!!U,I=!!T.aoMap,D=!!T.lightMap,V=!!T.bumpMap,Y=!!T.normalMap,re=!!T.displacementMap,se=!!T.emissiveMap,_e=!!T.metalnessMap,He=!!T.roughnessMap,pt=T.anisotropy>0,C=T.clearcoat>0,y=T.dispersion>0,X=T.iridescence>0,te=T.sheen>0,ae=T.transmission>0,ee=pt&&!!T.anisotropyMap,Ue=C&&!!T.clearcoatMap,pe=C&&!!T.clearcoatNormalMap,Le=C&&!!T.clearcoatRoughnessMap,Ie=X&&!!T.iridescenceMap,ue=X&&!!T.iridescenceThicknessMap,ye=te&&!!T.sheenColorMap,Ge=te&&!!T.sheenRoughnessMap,ze=!!T.specularMap,Me=!!T.specularColorMap,Je=!!T.specularIntensityMap,H=ae&&!!T.transmissionMap,de=ae&&!!T.thicknessMap,me=!!T.gradientMap,be=!!T.alphaMap,le=T.alphaTest>0,oe=!!T.alphaHash,Pe=!!T.extensions;let Ye=Oi;T.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ye=t.toneMapping);const yt={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:we,fragmentShader:We,defines:T.defines,customVertexShaderID:Ne,customFragmentShaderID:Z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Te,batchingColor:Te&&q._colorsTexture!==null,instancing:De,instancingColor:De&&q.instanceColor!==null,instancingMorph:De&&q.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?t.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Sr,alphaToCoverage:!!T.alphaToCoverage,map:tt,matcap:Dt,envMap:h,envMapMode:h&&U.mapping,envMapCubeUVHeight:P,aoMap:I,lightMap:D,bumpMap:V,normalMap:Y,displacementMap:u&&re,emissiveMap:se,normalMapObjectSpace:Y&&T.normalMapType===bg,normalMapTangentSpace:Y&&T.normalMapType===Tg,metalnessMap:_e,roughnessMap:He,anisotropy:pt,anisotropyMap:ee,clearcoat:C,clearcoatMap:Ue,clearcoatNormalMap:pe,clearcoatRoughnessMap:Le,dispersion:y,iridescence:X,iridescenceMap:Ie,iridescenceThicknessMap:ue,sheen:te,sheenColorMap:ye,sheenRoughnessMap:Ge,specularMap:ze,specularColorMap:Me,specularIntensityMap:Je,transmission:ae,transmissionMap:H,thicknessMap:de,gradientMap:me,opaque:T.transparent===!1&&T.blending===cr&&T.alphaToCoverage===!1,alphaMap:be,alphaTest:le,alphaHash:oe,combine:T.combine,mapUv:tt&&_(T.map.channel),aoMapUv:I&&_(T.aoMap.channel),lightMapUv:D&&_(T.lightMap.channel),bumpMapUv:V&&_(T.bumpMap.channel),normalMapUv:Y&&_(T.normalMap.channel),displacementMapUv:re&&_(T.displacementMap.channel),emissiveMapUv:se&&_(T.emissiveMap.channel),metalnessMapUv:_e&&_(T.metalnessMap.channel),roughnessMapUv:He&&_(T.roughnessMap.channel),anisotropyMapUv:ee&&_(T.anisotropyMap.channel),clearcoatMapUv:Ue&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(T.sheenRoughnessMap.channel),specularMapUv:ze&&_(T.specularMap.channel),specularColorMapUv:Me&&_(T.specularColorMap.channel),specularIntensityMapUv:Je&&_(T.specularIntensityMap.channel),transmissionMapUv:H&&_(T.transmissionMap.channel),thicknessMapUv:de&&_(T.thicknessMap.channel),alphaMapUv:be&&_(T.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Y||pt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Q.attributes.uv&&(tt||be),fog:!!K,useFog:T.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:q.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:xe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&z.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ye,decodeVideoTexture:tt&&T.map.isVideoTexture===!0&&dt.getTransfer(T.map.colorSpace)===Mt,decodeVideoTextureEmissive:se&&T.emissiveMap.isVideoTexture===!0&&dt.getTransfer(T.emissiveMap.colorSpace)===Mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===on,flipSided:T.side===ln,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function m(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const z in T.defines)E.push(z),E.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(S(E,T),M(E,T),E.push(t.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function S(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function M(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const E=g[T.type];let z;if(E){const F=hn[E];z=Er.clone(F.uniforms)}else z=T.uniforms;return z}function A(T,E){let z;for(let F=0,q=d.length;F<q;F++){const K=d[F];if(K.cacheKey===E){z=K,++z.usedTimes;break}}return z===void 0&&(z=new qS(t,E,T,r),d.push(z)),z}function R(T){if(--T.usedTimes===0){const E=d.indexOf(T);d[E]=d[d.length-1],d.pop(),T.destroy()}}function w(T){l.remove(T)}function L(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:R,releaseShaderCache:w,programs:d,dispose:L}}function JS(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function QS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Hf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ff(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(f,u,p,g,_,x){let m=t[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:x},t[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=p,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=_,m.group=x),e++,m}function a(f,u,p,g,_,x){const m=o(f,u,p,g,_,x);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):n.push(m)}function l(f,u,p,g,_,x){const m=o(f,u,p,g,_,x);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):n.unshift(m)}function c(f,u){n.length>1&&n.sort(f||QS),i.length>1&&i.sort(u||Hf),s.length>1&&s.sort(u||Hf)}function d(){for(let f=e,u=t.length;f<u;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function ey(){let t=new WeakMap;function e(i,s){const r=t.get(i);let o;return r===void 0?(o=new Ff,t.set(i,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function ty(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new N,color:new qe};break;case"SpotLight":n={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function ny(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let iy=0;function sy(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ry(t){const e=new ty,n=ny(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new Pt,o=new Pt;function a(c){let d=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,_=0,x=0,m=0,S=0,M=0,v=0,A=0,R=0,w=0;c.sort(sy);for(let T=0,E=c.length;T<E;T++){const z=c[T],F=z.color,q=z.intensity,K=z.distance,Q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=F.r*q,f+=F.g*q,u+=F.b*q;else if(z.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(z.sh.coefficients[$],q);w++}else if(z.isDirectionalLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const U=z.shadow,P=n.get(z);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=z.shadow.matrix,S++}i.directional[p]=$,p++}else if(z.isSpotLight){const $=e.get(z);$.position.setFromMatrixPosition(z.matrixWorld),$.color.copy(F).multiplyScalar(q),$.distance=K,$.coneCos=Math.cos(z.angle),$.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),$.decay=z.decay,i.spot[_]=$;const U=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,U.updateMatrices(z),z.castShadow&&R++),i.spotLightMatrix[_]=U.matrix,z.castShadow){const P=n.get(z);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,i.spotShadow[_]=P,i.spotShadowMap[_]=Q,v++}_++}else if(z.isRectAreaLight){const $=e.get(z);$.color.copy(F).multiplyScalar(q),$.halfWidth.set(z.width*.5,0,0),$.halfHeight.set(0,z.height*.5,0),i.rectArea[x]=$,x++}else if(z.isPointLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),$.distance=z.distance,$.decay=z.decay,z.castShadow){const U=z.shadow,P=n.get(z);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,P.shadowCameraNear=U.camera.near,P.shadowCameraFar=U.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=z.shadow.matrix,M++}i.point[g]=$,g++}else if(z.isHemisphereLight){const $=e.get(z);$.skyColor.copy(z.color).multiplyScalar(q),$.groundColor.copy(z.groundColor).multiplyScalar(q),i.hemi[m]=$,m++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==x||L.hemiLength!==m||L.numDirectionalShadows!==S||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=x,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=w,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=x,L.hemiLength=m,L.numDirectionalShadows=S,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=w,i.version=iy++)}function l(c,d){let f=0,u=0,p=0,g=0,_=0;const x=d.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const M=c[m];if(M.isDirectionalLight){const v=i.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),f++}else if(M.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),p++}else if(M.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(x),_++}}}return{setup:a,setupView:l,state:i}}function Of(t){const e=new ry(t),n=[],i=[];function s(d){c.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function o(d){i.push(d)}function a(){e.setup(n)}function l(d){e.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function oy(t){let e=new WeakMap;function n(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Of(t),e.set(s,[a])):r>=o.length?(a=new Of(t),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function cy(t,e,n){let i=new Xp;const s=new ke,r=new ke,o=new Tt,a=new wx({depthPacking:Eg}),l=new Px,c={},d=n.maxTextureSize,f={[Bi]:ln,[ln]:Bi,[on]:on},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let m=this.type;this.render=function(R,w,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;const T=t.getRenderTarget(),E=t.getActiveCubeFace(),z=t.getActiveMipmapLevel(),F=t.state;F.setBlending(Si),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const q=m!==xi&&this.type===xi,K=m===xi&&this.type!==xi;for(let Q=0,$=R.length;Q<$;Q++){const U=R[Q],P=U.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const O=P.getFrameExtents();if(s.multiply(O),r.copy(P.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/O.x),s.x=r.x*O.x,P.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/O.y),s.y=r.y*O.y,P.mapSize.y=r.y)),P.map===null||q===!0||K===!0){const ie=this.type!==xi?{minFilter:An,magFilter:An}:{};P.map!==null&&P.map.dispose(),P.map=new Rn(s.x,s.y,ie),P.map.texture.name=U.name+".shadowMap",P.camera.updateProjectionMatrix()}t.setRenderTarget(P.map),t.clear();const W=P.getViewportCount();for(let ie=0;ie<W;ie++){const xe=P.getViewport(ie);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),F.viewport(o),P.updateMatrices(U,ie),i=P.getFrustum(),v(w,L,P.camera,U,this.type)}P.isPointLightShadow!==!0&&this.type===xi&&S(P,L),P.needsUpdate=!1}m=this.type,x.needsUpdate=!1,t.setRenderTarget(T,E,z)};function S(R,w){const L=e.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Rn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(w,null,L,u,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(w,null,L,p,_,null)}function M(R,w,L,T){let E=null;const z=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)E=z;else if(E=L.isPointLight===!0?l:a,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const F=E.uuid,q=w.uuid;let K=c[F];K===void 0&&(K={},c[F]=K);let Q=K[q];Q===void 0&&(Q=E.clone(),K[q]=Q,w.addEventListener("dispose",A)),E=Q}if(E.visible=w.visible,E.wireframe=w.wireframe,T===xi?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const F=t.properties.get(E);F.light=L}return E}function v(R,w,L,T,E){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===xi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const q=e.update(R),K=R.material;if(Array.isArray(K)){const Q=q.groups;for(let $=0,U=Q.length;$<U;$++){const P=Q[$],O=K[P.materialIndex];if(O&&O.visible){const W=M(R,O,T,E);R.onBeforeShadow(t,R,w,L,q,W,P),t.renderBufferDirect(L,null,q,W,R,P),R.onAfterShadow(t,R,w,L,q,W,P)}}}else if(K.visible){const Q=M(R,K,T,E);R.onBeforeShadow(t,R,w,L,q,Q,null),t.renderBufferDirect(L,null,q,Q,R,null),R.onAfterShadow(t,R,w,L,q,Q,null)}}const F=R.children;for(let q=0,K=F.length;q<K;q++)v(F[q],w,L,T,E)}function A(R){R.target.removeEventListener("dispose",A);for(const L in c){const T=c[L],E=R.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const uy={[Rc]:Cc,[wc]:Lc,[Pc]:Ic,[_r]:Dc,[Cc]:Rc,[Lc]:wc,[Ic]:Pc,[Dc]:_r};function dy(t,e){function n(){let H=!1;const de=new Tt;let me=null;const be=new Tt(0,0,0,0);return{setMask:function(le){me!==le&&!H&&(t.colorMask(le,le,le,le),me=le)},setLocked:function(le){H=le},setClear:function(le,oe,Pe,Ye,yt){yt===!0&&(le*=Ye,oe*=Ye,Pe*=Ye),de.set(le,oe,Pe,Ye),be.equals(de)===!1&&(t.clearColor(le,oe,Pe,Ye),be.copy(de))},reset:function(){H=!1,me=null,be.set(-1,0,0,0)}}}function i(){let H=!1,de=!1,me=null,be=null,le=null;return{setReversed:function(oe){if(de!==oe){const Pe=e.get("EXT_clip_control");oe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),de=oe;const Ye=le;le=null,this.setClear(Ye)}},getReversed:function(){return de},setTest:function(oe){oe?ne(t.DEPTH_TEST):ve(t.DEPTH_TEST)},setMask:function(oe){me!==oe&&!H&&(t.depthMask(oe),me=oe)},setFunc:function(oe){if(de&&(oe=uy[oe]),be!==oe){switch(oe){case Rc:t.depthFunc(t.NEVER);break;case Cc:t.depthFunc(t.ALWAYS);break;case wc:t.depthFunc(t.LESS);break;case _r:t.depthFunc(t.LEQUAL);break;case Pc:t.depthFunc(t.EQUAL);break;case Dc:t.depthFunc(t.GEQUAL);break;case Lc:t.depthFunc(t.GREATER);break;case Ic:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=oe}},setLocked:function(oe){H=oe},setClear:function(oe){le!==oe&&(de&&(oe=1-oe),t.clearDepth(oe),le=oe)},reset:function(){H=!1,me=null,be=null,le=null,de=!1}}}function s(){let H=!1,de=null,me=null,be=null,le=null,oe=null,Pe=null,Ye=null,yt=null;return{setTest:function(mt){H||(mt?ne(t.STENCIL_TEST):ve(t.STENCIL_TEST))},setMask:function(mt){de!==mt&&!H&&(t.stencilMask(mt),de=mt)},setFunc:function(mt,ui,Jn){(me!==mt||be!==ui||le!==Jn)&&(t.stencilFunc(mt,ui,Jn),me=mt,be=ui,le=Jn)},setOp:function(mt,ui,Jn){(oe!==mt||Pe!==ui||Ye!==Jn)&&(t.stencilOp(mt,ui,Jn),oe=mt,Pe=ui,Ye=Jn)},setLocked:function(mt){H=mt},setClear:function(mt){yt!==mt&&(t.clearStencil(mt),yt=mt)},reset:function(){H=!1,de=null,me=null,be=null,le=null,oe=null,Pe=null,Ye=null,yt=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,p=[],g=null,_=!1,x=null,m=null,S=null,M=null,v=null,A=null,R=null,w=new qe(0,0,0),L=0,T=!1,E=null,z=null,F=null,q=null,K=null;const Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,U=0;const P=t.getParameter(t.VERSION);P.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(P)[1]),$=U>=1):P.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),$=U>=2);let O=null,W={};const ie=t.getParameter(t.SCISSOR_BOX),xe=t.getParameter(t.VIEWPORT),we=new Tt().fromArray(ie),We=new Tt().fromArray(xe);function Ne(H,de,me,be){const le=new Uint8Array(4),oe=t.createTexture();t.bindTexture(H,oe),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Pe=0;Pe<me;Pe++)H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY?t.texImage3D(de,0,t.RGBA,1,1,be,0,t.RGBA,t.UNSIGNED_BYTE,le):t.texImage2D(de+Pe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,le);return oe}const Z={};Z[t.TEXTURE_2D]=Ne(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=Ne(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=Ne(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=Ne(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(t.DEPTH_TEST),o.setFunc(_r),V(!1),Y(zd),ne(t.CULL_FACE),I(Si);function ne(H){d[H]!==!0&&(t.enable(H),d[H]=!0)}function ve(H){d[H]!==!1&&(t.disable(H),d[H]=!1)}function De(H,de){return f[H]!==de?(t.bindFramebuffer(H,de),f[H]=de,H===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=de),H===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=de),!0):!1}function Te(H,de){let me=p,be=!1;if(H){me=u.get(de),me===void 0&&(me=[],u.set(de,me));const le=H.textures;if(me.length!==le.length||me[0]!==t.COLOR_ATTACHMENT0){for(let oe=0,Pe=le.length;oe<Pe;oe++)me[oe]=t.COLOR_ATTACHMENT0+oe;me.length=le.length,be=!0}}else me[0]!==t.BACK&&(me[0]=t.BACK,be=!0);be&&t.drawBuffers(me)}function tt(H){return g!==H?(t.useProgram(H),g=H,!0):!1}const Dt={[ns]:t.FUNC_ADD,[$0]:t.FUNC_SUBTRACT,[Z0]:t.FUNC_REVERSE_SUBTRACT};Dt[j0]=t.MIN,Dt[J0]=t.MAX;const h={[Q0]:t.ZERO,[eg]:t.ONE,[tg]:t.SRC_COLOR,[bc]:t.SRC_ALPHA,[ag]:t.SRC_ALPHA_SATURATE,[rg]:t.DST_COLOR,[ig]:t.DST_ALPHA,[ng]:t.ONE_MINUS_SRC_COLOR,[Ac]:t.ONE_MINUS_SRC_ALPHA,[og]:t.ONE_MINUS_DST_COLOR,[sg]:t.ONE_MINUS_DST_ALPHA,[lg]:t.CONSTANT_COLOR,[cg]:t.ONE_MINUS_CONSTANT_COLOR,[ug]:t.CONSTANT_ALPHA,[dg]:t.ONE_MINUS_CONSTANT_ALPHA};function I(H,de,me,be,le,oe,Pe,Ye,yt,mt){if(H===Si){_===!0&&(ve(t.BLEND),_=!1);return}if(_===!1&&(ne(t.BLEND),_=!0),H!==K0){if(H!==x||mt!==T){if((m!==ns||v!==ns)&&(t.blendEquation(t.FUNC_ADD),m=ns,v=ns),mt)switch(H){case cr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case po:t.blendFunc(t.ONE,t.ONE);break;case Ud:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case kd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case cr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case po:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ud:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}S=null,M=null,A=null,R=null,w.set(0,0,0),L=0,x=H,T=mt}return}le=le||de,oe=oe||me,Pe=Pe||be,(de!==m||le!==v)&&(t.blendEquationSeparate(Dt[de],Dt[le]),m=de,v=le),(me!==S||be!==M||oe!==A||Pe!==R)&&(t.blendFuncSeparate(h[me],h[be],h[oe],h[Pe]),S=me,M=be,A=oe,R=Pe),(Ye.equals(w)===!1||yt!==L)&&(t.blendColor(Ye.r,Ye.g,Ye.b,yt),w.copy(Ye),L=yt),x=H,T=!1}function D(H,de){H.side===on?ve(t.CULL_FACE):ne(t.CULL_FACE);let me=H.side===ln;de&&(me=!me),V(me),H.blending===cr&&H.transparent===!1?I(Si):I(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const be=H.stencilWrite;a.setTest(be),be&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),se(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ne(t.SAMPLE_ALPHA_TO_COVERAGE):ve(t.SAMPLE_ALPHA_TO_COVERAGE)}function V(H){E!==H&&(H?t.frontFace(t.CW):t.frontFace(t.CCW),E=H)}function Y(H){H!==X0?(ne(t.CULL_FACE),H!==z&&(H===zd?t.cullFace(t.BACK):H===Y0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ve(t.CULL_FACE),z=H}function re(H){H!==F&&($&&t.lineWidth(H),F=H)}function se(H,de,me){H?(ne(t.POLYGON_OFFSET_FILL),(q!==de||K!==me)&&(t.polygonOffset(de,me),q=de,K=me)):ve(t.POLYGON_OFFSET_FILL)}function _e(H){H?ne(t.SCISSOR_TEST):ve(t.SCISSOR_TEST)}function He(H){H===void 0&&(H=t.TEXTURE0+Q-1),O!==H&&(t.activeTexture(H),O=H)}function pt(H,de,me){me===void 0&&(O===null?me=t.TEXTURE0+Q-1:me=O);let be=W[me];be===void 0&&(be={type:void 0,texture:void 0},W[me]=be),(be.type!==H||be.texture!==de)&&(O!==me&&(t.activeTexture(me),O=me),t.bindTexture(H,de||Z[H]),be.type=H,be.texture=de)}function C(){const H=W[O];H!==void 0&&H.type!==void 0&&(t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function y(){try{t.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{t.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{t.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{t.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{t.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{t.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{t.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{t.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{t.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(H){we.equals(H)===!1&&(t.scissor(H.x,H.y,H.z,H.w),we.copy(H))}function Ge(H){We.equals(H)===!1&&(t.viewport(H.x,H.y,H.z,H.w),We.copy(H))}function ze(H,de){let me=c.get(de);me===void 0&&(me=new WeakMap,c.set(de,me));let be=me.get(H);be===void 0&&(be=t.getUniformBlockIndex(de,H.name),me.set(H,be))}function Me(H,de){const be=c.get(de).get(H);l.get(de)!==be&&(t.uniformBlockBinding(de,be,H.__bindingPointIndex),l.set(de,be))}function Je(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},O=null,W={},f={},u=new WeakMap,p=[],g=null,_=!1,x=null,m=null,S=null,M=null,v=null,A=null,R=null,w=new qe(0,0,0),L=0,T=!1,E=null,z=null,F=null,q=null,K=null,we.set(0,0,t.canvas.width,t.canvas.height),We.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ve,bindFramebuffer:De,drawBuffers:Te,useProgram:tt,setBlending:I,setMaterial:D,setFlipSided:V,setCullFace:Y,setLineWidth:re,setPolygonOffset:se,setScissorTest:_e,activeTexture:He,bindTexture:pt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:X,texImage2D:Ie,texImage3D:ue,updateUBOMapping:ze,uniformBlockBinding:Me,texStorage2D:pe,texStorage3D:Le,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ue,scissor:ye,viewport:Ge,reset:Je}}function fy(t,e,n,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,d=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return p?new OffscreenCanvas(C,y):ja("canvas")}function _(C,y,X){let te=1;const ae=pt(C);if((ae.width>X||ae.height>X)&&(te=X/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ee=Math.floor(te*ae.width),Ue=Math.floor(te*ae.height);f===void 0&&(f=g(ee,Ue));const pe=y?g(ee,Ue):f;return pe.width=ee,pe.height=Ue,pe.getContext("2d").drawImage(C,0,0,ee,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ue+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function x(C){return C.generateMipmaps}function m(C){t.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(C,y,X,te,ae=!1){if(C!==null){if(t[C]!==void 0)return t[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=y;if(y===t.RED&&(X===t.FLOAT&&(ee=t.R32F),X===t.HALF_FLOAT&&(ee=t.R16F),X===t.UNSIGNED_BYTE&&(ee=t.R8)),y===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(ee=t.R8UI),X===t.UNSIGNED_SHORT&&(ee=t.R16UI),X===t.UNSIGNED_INT&&(ee=t.R32UI),X===t.BYTE&&(ee=t.R8I),X===t.SHORT&&(ee=t.R16I),X===t.INT&&(ee=t.R32I)),y===t.RG&&(X===t.FLOAT&&(ee=t.RG32F),X===t.HALF_FLOAT&&(ee=t.RG16F),X===t.UNSIGNED_BYTE&&(ee=t.RG8)),y===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(ee=t.RG8UI),X===t.UNSIGNED_SHORT&&(ee=t.RG16UI),X===t.UNSIGNED_INT&&(ee=t.RG32UI),X===t.BYTE&&(ee=t.RG8I),X===t.SHORT&&(ee=t.RG16I),X===t.INT&&(ee=t.RG32I)),y===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(ee=t.RGB8UI),X===t.UNSIGNED_SHORT&&(ee=t.RGB16UI),X===t.UNSIGNED_INT&&(ee=t.RGB32UI),X===t.BYTE&&(ee=t.RGB8I),X===t.SHORT&&(ee=t.RGB16I),X===t.INT&&(ee=t.RGB32I)),y===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(ee=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(ee=t.RGBA16UI),X===t.UNSIGNED_INT&&(ee=t.RGBA32UI),X===t.BYTE&&(ee=t.RGBA8I),X===t.SHORT&&(ee=t.RGBA16I),X===t.INT&&(ee=t.RGBA32I)),y===t.RGB&&(X===t.UNSIGNED_INT_5_9_9_9_REV&&(ee=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(ee=t.R11F_G11F_B10F)),y===t.RGBA){const Ue=ae?$a:dt.getTransfer(te);X===t.FLOAT&&(ee=t.RGBA32F),X===t.HALF_FLOAT&&(ee=t.RGBA16F),X===t.UNSIGNED_BYTE&&(ee=Ue===Mt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(ee=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(ee=t.RGB5_A1)}return(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(C,y){let X;return C?y===null||y===Ss||y===go?X=t.DEPTH24_STENCIL8:y===Mi?X=t.DEPTH32F_STENCIL8:y===mo&&(X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ss||y===go?X=t.DEPTH_COMPONENT24:y===Mi?X=t.DEPTH_COMPONENT32F:y===mo&&(X=t.DEPTH_COMPONENT16),X}function A(C,y){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==An&&C.minFilter!==oi?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function R(C){const y=C.target;y.removeEventListener("dispose",R),L(y),y.isVideoTexture&&d.delete(y)}function w(C){const y=C.target;y.removeEventListener("dispose",w),E(y)}function L(C){const y=i.get(C);if(y.__webglInit===void 0)return;const X=C.source,te=u.get(X);if(te){const ae=te[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(C),Object.keys(te).length===0&&u.delete(X)}i.remove(C)}function T(C){const y=i.get(C);t.deleteTexture(y.__webglTexture);const X=C.source,te=u.get(X);delete te[y.__cacheKey],o.memory.textures--}function E(C){const y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let ae=0;ae<y.__webglFramebuffer[te].length;ae++)t.deleteFramebuffer(y.__webglFramebuffer[te][ae]);else t.deleteFramebuffer(y.__webglFramebuffer[te]);y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)t.deleteFramebuffer(y.__webglFramebuffer[te]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&t.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let te=0;te<y.__webglColorRenderbuffer.length;te++)y.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(y.__webglColorRenderbuffer[te]);y.__webglDepthRenderbuffer&&t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const X=C.textures;for(let te=0,ae=X.length;te<ae;te++){const ee=i.get(X[te]);ee.__webglTexture&&(t.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(X[te])}i.remove(C)}let z=0;function F(){z=0}function q(){const C=z;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function K(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Q(C,y){const X=i.get(C);if(C.isVideoTexture&&_e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,C,y);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+y)}function $(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Z(X,C,y);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+y)}function U(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Z(X,C,y);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+y)}function P(C,y){const X=i.get(C);if(C.version>0&&X.__version!==C.version){ne(X,C,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+y)}const O={[kc]:t.REPEAT,[rs]:t.CLAMP_TO_EDGE,[Nc]:t.MIRRORED_REPEAT},W={[An]:t.NEAREST,[Sg]:t.NEAREST_MIPMAP_NEAREST,[Ho]:t.NEAREST_MIPMAP_LINEAR,[oi]:t.LINEAR,[Cl]:t.LINEAR_MIPMAP_NEAREST,[os]:t.LINEAR_MIPMAP_LINEAR},ie={[Ag]:t.NEVER,[Lg]:t.ALWAYS,[Rg]:t.LESS,[Ip]:t.LEQUAL,[Cg]:t.EQUAL,[Dg]:t.GEQUAL,[wg]:t.GREATER,[Pg]:t.NOTEQUAL};function xe(C,y){if(y.type===Mi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===oi||y.magFilter===Cl||y.magFilter===Ho||y.magFilter===os||y.minFilter===oi||y.minFilter===Cl||y.minFilter===Ho||y.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,O[y.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,O[y.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,O[y.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,W[y.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,W[y.minFilter]),y.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===An||y.minFilter!==Ho&&y.minFilter!==os||y.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function we(C,y){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",R));const te=y.source;let ae=u.get(te);ae===void 0&&(ae={},u.set(te,ae));const ee=K(y);if(ee!==C.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[ee].usedTimes++;const Ue=ae[C.__cacheKey];Ue!==void 0&&(ae[C.__cacheKey].usedTimes--,Ue.usedTimes===0&&T(y)),C.__cacheKey=ee,C.__webglTexture=ae[ee].texture}return X}function We(C,y,X){return Math.floor(Math.floor(C/X)/y)}function Ne(C,y,X,te){const ee=C.updateRanges;if(ee.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,X,te,y.data);else{ee.sort((ue,ye)=>ue.start-ye.start);let Ue=0;for(let ue=1;ue<ee.length;ue++){const ye=ee[Ue],Ge=ee[ue],ze=ye.start+ye.count,Me=We(Ge.start,y.width,4),Je=We(ye.start,y.width,4);Ge.start<=ze+1&&Me===Je&&We(Ge.start+Ge.count-1,y.width,4)===Me?ye.count=Math.max(ye.count,Ge.start+Ge.count-ye.start):(++Ue,ee[Ue]=Ge)}ee.length=Ue+1;const pe=t.getParameter(t.UNPACK_ROW_LENGTH),Le=t.getParameter(t.UNPACK_SKIP_PIXELS),Ie=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let ue=0,ye=ee.length;ue<ye;ue++){const Ge=ee[ue],ze=Math.floor(Ge.start/4),Me=Math.ceil(Ge.count/4),Je=ze%y.width,H=Math.floor(ze/y.width),de=Me,me=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(t.UNPACK_SKIP_ROWS,H),n.texSubImage2D(t.TEXTURE_2D,0,Je,H,de,me,X,te,y.data)}C.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,pe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ie)}}function Z(C,y,X){let te=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=t.TEXTURE_3D);const ae=we(C,y),ee=y.source;n.bindTexture(te,C.__webglTexture,t.TEXTURE0+X);const Ue=i.get(ee);if(ee.version!==Ue.__version||ae===!0){n.activeTexture(t.TEXTURE0+X);const pe=dt.getPrimaries(dt.workingColorSpace),Le=y.colorSpace===ki?null:dt.getPrimaries(y.colorSpace),Ie=y.colorSpace===ki||pe===Le?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ue=_(y.image,!1,s.maxTextureSize);ue=He(y,ue);const ye=r.convert(y.format,y.colorSpace),Ge=r.convert(y.type);let ze=M(y.internalFormat,ye,Ge,y.colorSpace,y.isVideoTexture);xe(te,y);let Me;const Je=y.mipmaps,H=y.isVideoTexture!==!0,de=Ue.__version===void 0||ae===!0,me=ee.dataReady,be=A(y,ue);if(y.isDepthTexture)ze=v(y.format===_o,y.type),de&&(H?n.texStorage2D(t.TEXTURE_2D,1,ze,ue.width,ue.height):n.texImage2D(t.TEXTURE_2D,0,ze,ue.width,ue.height,0,ye,Ge,null));else if(y.isDataTexture)if(Je.length>0){H&&de&&n.texStorage2D(t.TEXTURE_2D,be,ze,Je[0].width,Je[0].height);for(let le=0,oe=Je.length;le<oe;le++)Me=Je[le],H?me&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,Me.width,Me.height,ye,Ge,Me.data):n.texImage2D(t.TEXTURE_2D,le,ze,Me.width,Me.height,0,ye,Ge,Me.data);y.generateMipmaps=!1}else H?(de&&n.texStorage2D(t.TEXTURE_2D,be,ze,ue.width,ue.height),me&&Ne(y,ue,ye,Ge)):n.texImage2D(t.TEXTURE_2D,0,ze,ue.width,ue.height,0,ye,Ge,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){H&&de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,ze,Je[0].width,Je[0].height,ue.depth);for(let le=0,oe=Je.length;le<oe;le++)if(Me=Je[le],y.format!==Yn)if(ye!==null)if(H){if(me)if(y.layerUpdates.size>0){const Pe=gf(Me.width,Me.height,y.format,y.type);for(const Ye of y.layerUpdates){const yt=Me.data.subarray(Ye*Pe/Me.data.BYTES_PER_ELEMENT,(Ye+1)*Pe/Me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,Ye,Me.width,Me.height,1,ye,yt)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,ue.depth,ye,Me.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,le,ze,Me.width,Me.height,ue.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,ue.depth,ye,Ge,Me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,le,ze,Me.width,Me.height,ue.depth,0,ye,Ge,Me.data)}else{H&&de&&n.texStorage2D(t.TEXTURE_2D,be,ze,Je[0].width,Je[0].height);for(let le=0,oe=Je.length;le<oe;le++)Me=Je[le],y.format!==Yn?ye!==null?H?me&&n.compressedTexSubImage2D(t.TEXTURE_2D,le,0,0,Me.width,Me.height,ye,Me.data):n.compressedTexImage2D(t.TEXTURE_2D,le,ze,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?me&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,Me.width,Me.height,ye,Ge,Me.data):n.texImage2D(t.TEXTURE_2D,le,ze,Me.width,Me.height,0,ye,Ge,Me.data)}else if(y.isDataArrayTexture)if(H){if(de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,ze,ue.width,ue.height,ue.depth),me)if(y.layerUpdates.size>0){const le=gf(ue.width,ue.height,y.format,y.type);for(const oe of y.layerUpdates){const Pe=ue.data.subarray(oe*le/ue.data.BYTES_PER_ELEMENT,(oe+1)*le/ue.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,ue.width,ue.height,1,ye,Ge,Pe)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ye,Ge,ue.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ze,ue.width,ue.height,ue.depth,0,ye,Ge,ue.data);else if(y.isData3DTexture)H?(de&&n.texStorage3D(t.TEXTURE_3D,be,ze,ue.width,ue.height,ue.depth),me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ye,Ge,ue.data)):n.texImage3D(t.TEXTURE_3D,0,ze,ue.width,ue.height,ue.depth,0,ye,Ge,ue.data);else if(y.isFramebufferTexture){if(de)if(H)n.texStorage2D(t.TEXTURE_2D,be,ze,ue.width,ue.height);else{let le=ue.width,oe=ue.height;for(let Pe=0;Pe<be;Pe++)n.texImage2D(t.TEXTURE_2D,Pe,ze,le,oe,0,ye,Ge,null),le>>=1,oe>>=1}}else if(Je.length>0){if(H&&de){const le=pt(Je[0]);n.texStorage2D(t.TEXTURE_2D,be,ze,le.width,le.height)}for(let le=0,oe=Je.length;le<oe;le++)Me=Je[le],H?me&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ye,Ge,Me):n.texImage2D(t.TEXTURE_2D,le,ze,ye,Ge,Me);y.generateMipmaps=!1}else if(H){if(de){const le=pt(ue);n.texStorage2D(t.TEXTURE_2D,be,ze,le.width,le.height)}me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,Ge,ue)}else n.texImage2D(t.TEXTURE_2D,0,ze,ye,Ge,ue);x(y)&&m(te),Ue.__version=ee.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ne(C,y,X){if(y.image.length!==6)return;const te=we(C,y),ae=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+X);const ee=i.get(ae);if(ae.version!==ee.__version||te===!0){n.activeTexture(t.TEXTURE0+X);const Ue=dt.getPrimaries(dt.workingColorSpace),pe=y.colorSpace===ki?null:dt.getPrimaries(y.colorSpace),Le=y.colorSpace===ki||Ue===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ie=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let oe=0;oe<6;oe++)!Ie&&!ue?ye[oe]=_(y.image[oe],!0,s.maxCubemapSize):ye[oe]=ue?y.image[oe].image:y.image[oe],ye[oe]=He(y,ye[oe]);const Ge=ye[0],ze=r.convert(y.format,y.colorSpace),Me=r.convert(y.type),Je=M(y.internalFormat,ze,Me,y.colorSpace),H=y.isVideoTexture!==!0,de=ee.__version===void 0||te===!0,me=ae.dataReady;let be=A(y,Ge);xe(t.TEXTURE_CUBE_MAP,y);let le;if(Ie){H&&de&&n.texStorage2D(t.TEXTURE_CUBE_MAP,be,Je,Ge.width,Ge.height);for(let oe=0;oe<6;oe++){le=ye[oe].mipmaps;for(let Pe=0;Pe<le.length;Pe++){const Ye=le[Pe];y.format!==Yn?ze!==null?H?me&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ye.width,Ye.height,ze,Ye.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,Je,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ye.width,Ye.height,ze,Me,Ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,Je,Ye.width,Ye.height,0,ze,Me,Ye.data)}}}else{if(le=y.mipmaps,H&&de){le.length>0&&be++;const oe=pt(ye[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,be,Je,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ue){H?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ye[oe].width,ye[oe].height,ze,Me,ye[oe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Je,ye[oe].width,ye[oe].height,0,ze,Me,ye[oe].data);for(let Pe=0;Pe<le.length;Pe++){const yt=le[Pe].image[oe].image;H?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,yt.width,yt.height,ze,Me,yt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,Je,yt.width,yt.height,0,ze,Me,yt.data)}}else{H?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ze,Me,ye[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Je,ze,Me,ye[oe]);for(let Pe=0;Pe<le.length;Pe++){const Ye=le[Pe];H?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,ze,Me,Ye.image[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,Je,ze,Me,Ye.image[oe])}}}x(y)&&m(t.TEXTURE_CUBE_MAP),ee.__version=ae.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ve(C,y,X,te,ae,ee){const Ue=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),Le=M(X.internalFormat,Ue,pe,X.colorSpace),Ie=i.get(y),ue=i.get(X);if(ue.__renderTarget=y,!Ie.__hasExternalTextures){const ye=Math.max(1,y.width>>ee),Ge=Math.max(1,y.height>>ee);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,ee,Le,ye,Ge,y.depth,0,Ue,pe,null):n.texImage2D(ae,ee,Le,ye,Ge,0,Ue,pe,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),se(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,ae,ue.__webglTexture,0,re(y)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,ae,ue.__webglTexture,ee),n.bindFramebuffer(t.FRAMEBUFFER,null)}function De(C,y,X){if(t.bindRenderbuffer(t.RENDERBUFFER,C),y.depthBuffer){const te=y.depthTexture,ae=te&&te.isDepthTexture?te.type:null,ee=v(y.stencilBuffer,ae),Ue=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=re(y);se(y)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pe,ee,y.width,y.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,pe,ee,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,ee,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ue,t.RENDERBUFFER,C)}else{const te=y.textures;for(let ae=0;ae<te.length;ae++){const ee=te[ae],Ue=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),Le=M(ee.internalFormat,Ue,pe,ee.colorSpace),Ie=re(y);X&&se(y)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ie,Le,y.width,y.height):se(y)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ie,Le,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,Le,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Te(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(y.depthTexture);te.__renderTarget=y,(!te.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);const ae=te.__webglTexture,ee=re(y);if(y.depthTexture.format===xo)se(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(y.depthTexture.format===_o)se(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function tt(C){const y=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){const ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=te}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const te=C.texture.mipmaps;te&&te.length>0?Te(y.__webglFramebuffer[0],C):Te(y.__webglFramebuffer,C)}else if(X){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=t.createRenderbuffer(),De(y.__webglDepthbuffer[te],C,!1);else{const ae=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,ee),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ee)}}else{const te=C.texture.mipmaps;if(te&&te.length>0?n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),De(y.__webglDepthbuffer,C,!1);else{const ae=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ee),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ee)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Dt(C,y,X){const te=i.get(C);y!==void 0&&ve(te.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&tt(C)}function h(C){const y=C.texture,X=i.get(C),te=i.get(y);C.addEventListener("dispose",w);const ae=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=y.version,o.memory.textures++),ee){X.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[pe]=[];for(let Le=0;Le<y.mipmaps.length;Le++)X.__webglFramebuffer[pe][Le]=t.createFramebuffer()}else X.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let pe=0;pe<y.mipmaps.length;pe++)X.__webglFramebuffer[pe]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(Ue)for(let pe=0,Le=ae.length;pe<Le;pe++){const Ie=i.get(ae[pe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=t.createTexture(),o.memory.textures++)}if(C.samples>0&&se(C)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<ae.length;pe++){const Le=ae[pe];X.__webglColorRenderbuffer[pe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);const Ie=r.convert(Le.format,Le.colorSpace),ue=r.convert(Le.type),ye=M(Le.internalFormat,Ie,ue,Le.colorSpace,C.isXRRenderTarget===!0),Ge=re(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,ye,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),De(X.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ee){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),xe(t.TEXTURE_CUBE_MAP,y);for(let pe=0;pe<6;pe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Le=0;Le<y.mipmaps.length;Le++)ve(X.__webglFramebuffer[pe][Le],C,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le);else ve(X.__webglFramebuffer[pe],C,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);x(y)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ue){for(let pe=0,Le=ae.length;pe<Le;pe++){const Ie=ae[pe],ue=i.get(Ie);let ye=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ye,ue.__webglTexture),xe(ye,Ie),ve(X.__webglFramebuffer,C,Ie,t.COLOR_ATTACHMENT0+pe,ye,0),x(Ie)&&m(ye)}n.unbindTexture()}else{let pe=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(pe,te.__webglTexture),xe(pe,y),y.mipmaps&&y.mipmaps.length>0)for(let Le=0;Le<y.mipmaps.length;Le++)ve(X.__webglFramebuffer[Le],C,y,t.COLOR_ATTACHMENT0,pe,Le);else ve(X.__webglFramebuffer,C,y,t.COLOR_ATTACHMENT0,pe,0);x(y)&&m(pe),n.unbindTexture()}C.depthBuffer&&tt(C)}function I(C){const y=C.textures;for(let X=0,te=y.length;X<te;X++){const ae=y[X];if(x(ae)){const ee=S(C),Ue=i.get(ae).__webglTexture;n.bindTexture(ee,Ue),m(ee),n.unbindTexture()}}}const D=[],V=[];function Y(C){if(C.samples>0){if(se(C)===!1){const y=C.textures,X=C.width,te=C.height;let ae=t.COLOR_BUFFER_BIT;const ee=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ue=i.get(C),pe=y.length>1;if(pe)for(let Ie=0;Ie<y.length;Ie++)n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Le=C.texture.mipmaps;Le&&Le.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ie=0;Ie<y.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),pe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);const ue=i.get(y[Ie]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ue,0)}t.blitFramebuffer(0,0,X,te,0,0,X,te,ae,t.NEAREST),l===!0&&(D.length=0,V.length=0,D.push(t.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(D.push(ee),V.push(ee),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,V)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,D))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),pe)for(let Ie=0;Ie<y.length;Ie++){n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);const ue=i.get(y[Ie]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,ue,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function re(C){return Math.min(s.maxSamples,C.samples)}function se(C){const y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _e(C){const y=o.render.frame;d.get(C)!==y&&(d.set(C,y),C.update())}function He(C,y){const X=C.colorSpace,te=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Sr&&X!==ki&&(dt.getTransfer(X)===Mt?(te!==Yn||ae!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=F,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=U,this.setTextureCube=P,this.rebindTextures=Dt,this.setupRenderTarget=h,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=se}function hy(t,e){function n(i,s=ki){let r;const o=dt.getTransfer(s);if(i===Zn)return t.UNSIGNED_BYTE;if(i===Vu)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Wu)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Rp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Cp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===bp)return t.BYTE;if(i===Ap)return t.SHORT;if(i===mo)return t.UNSIGNED_SHORT;if(i===Gu)return t.INT;if(i===Ss)return t.UNSIGNED_INT;if(i===Mi)return t.FLOAT;if(i===yi)return t.HALF_FLOAT;if(i===wp)return t.ALPHA;if(i===Pp)return t.RGB;if(i===Yn)return t.RGBA;if(i===xo)return t.DEPTH_COMPONENT;if(i===_o)return t.DEPTH_STENCIL;if(i===Dp)return t.RED;if(i===Xu)return t.RED_INTEGER;if(i===Lp)return t.RG;if(i===Yu)return t.RG_INTEGER;if(i===qu)return t.RGBA_INTEGER;if(i===Pa||i===Da||i===La||i===Ia)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Fc||i===Oc||i===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Vc||i===Wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Vc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xc||i===Yc||i===qc||i===Kc||i===$c||i===Zc||i===jc||i===Jc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===su)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ru||i===ou||i===au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ru)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===uu||i===du)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===lu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`;class gy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Kp(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new an({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kt(new Do(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xy extends Pr{constructor(e,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",x=new gy,m={},S=n.getContextAttributes();let M=null,v=null;const A=[],R=[],w=new ke;let L=null;const T=new kn;T.viewport=new Tt;const E=new kn;E.viewport=new Tt;const z=[T,E],F=new Lx;let q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=A[Z];return ne===void 0&&(ne=new $l,A[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=A[Z];return ne===void 0&&(ne=new $l,A[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=A[Z];return ne===void 0&&(ne=new $l,A[Z]=ne),ne.getHandSpace()};function Q(Z){const ne=R.indexOf(Z.inputSource);if(ne===-1)return;const ve=A[ne];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||o),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<A.length;Z++){const ne=R[Z];ne!==null&&(R[Z]=null,A[Z].disconnect(ne))}q=null,K=null,x.reset();for(const Z in m)delete m[Z];e.setRenderTarget(M),p=null,u=null,f=null,s=null,v=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",U),S.xrCompatible!==!0&&await n.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,De=null,Te=null;S.depth&&(Te=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ve=S.stencil?_o:xo,De=S.stencil?go:Ss);const tt={colorFormat:n.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(tt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Rn(u.textureWidth,u.textureHeight,{format:Yn,type:Zn,depthTexture:new qp(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(Z){for(let ne=0;ne<Z.removed.length;ne++){const ve=Z.removed[ne],De=R.indexOf(ve);De>=0&&(R[De]=null,A[De].disconnect(ve))}for(let ne=0;ne<Z.added.length;ne++){const ve=Z.added[ne];let De=R.indexOf(ve);if(De===-1){for(let tt=0;tt<A.length;tt++)if(tt>=R.length){R.push(ve),De=tt;break}else if(R[tt]===null){R[tt]=ve,De=tt;break}if(De===-1)break}const Te=A[De];Te&&Te.connect(ve)}}const P=new N,O=new N;function W(Z,ne,ve){P.setFromMatrixPosition(ne.matrixWorld),O.setFromMatrixPosition(ve.matrixWorld);const De=P.distanceTo(O),Te=ne.projectionMatrix.elements,tt=ve.projectionMatrix.elements,Dt=Te[14]/(Te[10]-1),h=Te[14]/(Te[10]+1),I=(Te[9]+1)/Te[5],D=(Te[9]-1)/Te[5],V=(Te[8]-1)/Te[0],Y=(tt[8]+1)/tt[0],re=Dt*V,se=Dt*Y,_e=De/(-V+Y),He=_e*-V;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(He),Z.translateZ(_e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Te[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const pt=Dt+_e,C=h+_e,y=re-He,X=se+(De-He),te=I*h/C*pt,ae=D*h/C*pt;Z.projectionMatrix.makePerspective(y,X,te,ae,pt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ie(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,ve=Z.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),F.near=E.near=T.near=ne,F.far=E.far=T.far=ve,(q!==F.near||K!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,K=F.far),F.layers.mask=Z.layers.mask|6,T.layers.mask=F.layers.mask&3,E.layers.mask=F.layers.mask&5;const De=Z.parent,Te=F.cameras;ie(F,De);for(let tt=0;tt<Te.length;tt++)ie(Te[tt],De);Te.length===2?W(F,T,E):F.projectionMatrix.copy(T.projectionMatrix),xe(Z,F,De)};function xe(Z,ne,ve){ve===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(Z){return m[Z]};let we=null;function We(Z,ne){if(d=ne.getViewerPose(c||o),g=ne,d!==null){const ve=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let De=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,De=!0);for(let h=0;h<ve.length;h++){const I=ve[h];let D=null;if(p!==null)D=p.getViewport(I);else{const Y=f.getViewSubImage(u,I);D=Y.viewport,h===0&&(e.setRenderTargetTextures(v,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(v))}let V=z[h];V===void 0&&(V=new kn,V.layers.enable(h),V.viewport=new Tt,z[h]=V),V.matrix.fromArray(I.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(I.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(D.x,D.y,D.width,D.height),h===0&&(F.matrix.copy(V.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),De===!0&&F.cameras.push(V)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const h=f.getDepthInformation(ve[0]);h&&h.isValid&&h.texture&&x.init(h,s.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let h=0;h<ve.length;h++){const I=ve[h].camera;if(I){let D=m[I];D||(D=new Kp,m[I]=D);const V=f.getCameraImage(I);D.sourceTexture=V}}}}for(let ve=0;ve<A.length;ve++){const De=R[ve],Te=A[ve];De!==null&&Te!==void 0&&Te.update(De,ne,c||o)}we&&we(Z,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Ne=new Zp;Ne.setAnimationLoop(We),this.setAnimationLoop=function(Z){we=Z},this.dispose=function(){}}}const Ji=new jn,_y=new Pt;function vy(t,e){function n(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Fp(t)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),d(x,m)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,S,M):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,n(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,n(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===ln&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,n(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===ln&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,n(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,n(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const S=e.get(m),M=S.envMap,v=S.envMapRotation;M&&(x.envMap.value=M,Ji.copy(v),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),x.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Ji)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,n(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,S,M){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=M*.5,m.map&&(x.map.value=m.map,n(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,n(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function d(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){const S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function My(t,e,n,i){let s={},r={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const v=M.program;i.uniformBlockBinding(S,v)}function c(S,M){let v=s[S.id];v===void 0&&(g(S),v=d(S),s[S.id]=v,S.addEventListener("dispose",x));const A=M.program;i.updateUBOMapping(S,A);const R=e.render.frame;r[S.id]!==R&&(u(S),r[S.id]=R)}function d(S){const M=f();S.__bindingPointIndex=M;const v=t.createBuffer(),A=S.__size,R=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,A,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,M,v),v}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const M=s[S.id],v=S.uniforms,A=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let R=0,w=v.length;R<w;R++){const L=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,E=L.length;T<E;T++){const z=L[T];if(p(z,R,T,A)===!0){const F=z.__offset,q=Array.isArray(z.value)?z.value:[z.value];let K=0;for(let Q=0;Q<q.length;Q++){const $=q[Q],U=_($);typeof $=="number"||typeof $=="boolean"?(z.__data[0]=$,t.bufferSubData(t.UNIFORM_BUFFER,F+K,z.__data)):$.isMatrix3?(z.__data[0]=$.elements[0],z.__data[1]=$.elements[1],z.__data[2]=$.elements[2],z.__data[3]=0,z.__data[4]=$.elements[3],z.__data[5]=$.elements[4],z.__data[6]=$.elements[5],z.__data[7]=0,z.__data[8]=$.elements[6],z.__data[9]=$.elements[7],z.__data[10]=$.elements[8],z.__data[11]=0):($.toArray(z.__data,K),K+=U.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,F,z.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(S,M,v,A){const R=S.value,w=M+"_"+v;if(A[w]===void 0)return typeof R=="number"||typeof R=="boolean"?A[w]=R:A[w]=R.clone(),!0;{const L=A[w];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return A[w]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(S){const M=S.uniforms;let v=0;const A=16;for(let w=0,L=M.length;w<L;w++){const T=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,z=T.length;E<z;E++){const F=T[E],q=Array.isArray(F.value)?F.value:[F.value];for(let K=0,Q=q.length;K<Q;K++){const $=q[K],U=_($),P=v%A,O=P%U.boundary,W=P+O;v+=O,W!==0&&A-W<U.storage&&(v+=A-W),F.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=U.storage}}}const R=v%A;return R>0&&(v+=A-R),S.__size=v,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function x(S){const M=S.target;M.removeEventListener("dispose",x);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const S in s)t.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Sy{constructor(e={}){const{canvas:n=Zg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let x=null,m=null;const S=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Tn;let R=0,w=0,L=null,T=-1,E=null;const z=new Tt,F=new Tt;let q=null;const K=new qe(0);let Q=0,$=n.width,U=n.height,P=1,O=null,W=null;const ie=new Tt(0,0,$,U),xe=new Tt(0,0,$,U);let we=!1;const We=new Xp;let Ne=!1,Z=!1;const ne=new Pt,ve=new N,De=new Tt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Dt(){return L===null?P:1}let h=i;function I(b,B){return n.getContext(b,B)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Bu}`),n.addEventListener("webglcontextlost",me,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",le,!1),h===null){const B="webgl2";if(h=I(B,b),h===null)throw I(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let D,V,Y,re,se,_e,He,pt,C,y,X,te,ae,ee,Ue,pe,Le,Ie,ue,ye,Ge,ze,Me,Je;function H(){D=new DM(h),D.init(),ze=new hy(h,D),V=new TM(h,D,e,ze),Y=new dy(h,D),V.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),re=new zM(h),se=new JS,_e=new fy(h,D,Y,se,V,ze,re),He=new AM(v),pt=new PM(v),C=new Ox(h),Me=new yM(h,C),y=new LM(h,C,re,Me),X=new kM(h,y,C,re),ue=new UM(h,V,_e),pe=new bM(se),te=new jS(v,He,pt,D,V,Me,pe),ae=new vy(v,se),ee=new ey,Ue=new oy(D),Ie=new SM(v,He,pt,Y,X,p,l),Le=new cy(v,X,V),Je=new My(h,re,V,Y),ye=new EM(h,D,re),Ge=new IM(h,D,re),re.programs=te.programs,v.capabilities=V,v.extensions=D,v.properties=se,v.renderLists=ee,v.shadowMap=Le,v.state=Y,v.info=re}H();const de=new xy(v,h);this.xr=de,this.getContext=function(){return h},this.getContextAttributes=function(){return h.getContextAttributes()},this.forceContextLoss=function(){const b=D.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=D.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(b){b!==void 0&&(P=b,this.setSize($,U,!1))},this.getSize=function(b){return b.set($,U)},this.setSize=function(b,B,j=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,U=B,n.width=Math.floor(b*P),n.height=Math.floor(B*P),j===!0&&(n.style.width=b+"px",n.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set($*P,U*P).floor()},this.setDrawingBufferSize=function(b,B,j){$=b,U=B,P=j,n.width=Math.floor(b*j),n.height=Math.floor(B*j),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(ie)},this.setViewport=function(b,B,j,J){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,B,j,J),Y.viewport(z.copy(ie).multiplyScalar(P).round())},this.getScissor=function(b){return b.copy(xe)},this.setScissor=function(b,B,j,J){b.isVector4?xe.set(b.x,b.y,b.z,b.w):xe.set(b,B,j,J),Y.scissor(F.copy(xe).multiplyScalar(P).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(b){Y.setScissorTest(we=b)},this.setOpaqueSort=function(b){O=b},this.setTransparentSort=function(b){W=b},this.getClearColor=function(b){return b.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,j=!0){let J=0;if(b){let G=!1;if(L!==null){const ce=L.texture.format;G=ce===qu||ce===Yu||ce===Xu}if(G){const ce=L.texture.type,Se=ce===Zn||ce===Ss||ce===mo||ce===go||ce===Vu||ce===Wu,Re=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Be=Re.r,Ve=Re.g,Fe=Re.b;Se?(g[0]=Be,g[1]=Ve,g[2]=Fe,g[3]=Ee,h.clearBufferuiv(h.COLOR,0,g)):(_[0]=Be,_[1]=Ve,_[2]=Fe,_[3]=Ee,h.clearBufferiv(h.COLOR,0,_))}else J|=h.COLOR_BUFFER_BIT}B&&(J|=h.DEPTH_BUFFER_BIT),j&&(J|=h.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),h.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",me,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",le,!1),Ie.dispose(),ee.dispose(),Ue.dispose(),se.dispose(),He.dispose(),pt.dispose(),X.dispose(),Me.dispose(),Je.dispose(),te.dispose(),de.dispose(),de.removeEventListener("sessionstart",Jn),de.removeEventListener("sessionend",Rd),Xi.stop()};function me(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=re.autoReset,B=Le.enabled,j=Le.autoUpdate,J=Le.needsUpdate,G=Le.type;H(),re.autoReset=b,Le.enabled=B,Le.autoUpdate=j,Le.needsUpdate=J,Le.type=G}function le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function oe(b){const B=b.target;B.removeEventListener("dispose",oe),Pe(B)}function Pe(b){Ye(b),se.remove(b)}function Ye(b){const B=se.get(b).programs;B!==void 0&&(B.forEach(function(j){te.releaseProgram(j)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,j,J,G,ce){B===null&&(B=Te);const Se=G.isMesh&&G.matrixWorld.determinant()<0,Re=N0(b,B,j,J,G);Y.setMaterial(J,Se);let Ee=j.index,Be=1;if(J.wireframe===!0){if(Ee=y.getWireframeAttribute(j),Ee===void 0)return;Be=2}const Ve=j.drawRange,Fe=j.attributes.position;let ot=Ve.start*Be,vt=(Ve.start+Ve.count)*Be;ce!==null&&(ot=Math.max(ot,ce.start*Be),vt=Math.min(vt,(ce.start+ce.count)*Be)),Ee!==null?(ot=Math.max(ot,0),vt=Math.min(vt,Ee.count)):Fe!=null&&(ot=Math.max(ot,0),vt=Math.min(vt,Fe.count));const Lt=vt-ot;if(Lt<0||Lt===1/0)return;Me.setup(G,J,Re,j,Ee);let At,St=ye;if(Ee!==null&&(At=C.get(Ee),St=Ge,St.setIndex(At)),G.isMesh)J.wireframe===!0?(Y.setLineWidth(J.wireframeLinewidth*Dt()),St.setMode(h.LINES)):St.setMode(h.TRIANGLES);else if(G.isLine){let Oe=J.linewidth;Oe===void 0&&(Oe=1),Y.setLineWidth(Oe*Dt()),G.isLineSegments?St.setMode(h.LINES):G.isLineLoop?St.setMode(h.LINE_LOOP):St.setMode(h.LINE_STRIP)}else G.isPoints?St.setMode(h.POINTS):G.isSprite&&St.setMode(h.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Oe=G._multiDrawStarts,Ct=G._multiDrawCounts,ct=G._multiDrawCount,pn=Ee?C.get(Ee).bytesPerElement:1,As=se.get(J).currentProgram.getUniforms();for(let mn=0;mn<ct;mn++)As.setValue(h,"_gl_DrawID",mn),St.render(Oe[mn]/pn,Ct[mn])}else if(G.isInstancedMesh)St.renderInstances(ot,Lt,G.count);else if(j.isInstancedBufferGeometry){const Oe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ct=Math.min(j.instanceCount,Oe);St.renderInstances(ot,Lt,Ct)}else St.render(ot,Lt)};function yt(b,B,j){b.transparent===!0&&b.side===on&&b.forceSinglePass===!1?(b.side=ln,b.needsUpdate=!0,No(b,B,j),b.side=Bi,b.needsUpdate=!0,No(b,B,j),b.side=on):No(b,B,j)}this.compile=function(b,B,j=null){j===null&&(j=b),m=Ue.get(j),m.init(B),M.push(m),j.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),b!==j&&b.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const J=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ce=G.material;if(ce)if(Array.isArray(ce))for(let Se=0;Se<ce.length;Se++){const Re=ce[Se];yt(Re,j,G),J.add(Re)}else yt(ce,j,G),J.add(ce)}),m=M.pop(),J},this.compileAsync=function(b,B,j=null){const J=this.compile(b,B,j);return new Promise(G=>{function ce(){if(J.forEach(function(Se){se.get(Se).currentProgram.isReady()&&J.delete(Se)}),J.size===0){G(b);return}setTimeout(ce,10)}D.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let mt=null;function ui(b){mt&&mt(b)}function Jn(){Xi.stop()}function Rd(){Xi.start()}const Xi=new Zp;Xi.setAnimationLoop(ui),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(b){mt=b,de.setAnimationLoop(b),b===null?Xi.stop():Xi.start()},de.addEventListener("sessionstart",Jn),de.addEventListener("sessionend",Rd),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,B,L),m=Ue.get(b,M.length),m.init(B),M.push(m),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),We.setFromProjectionMatrix(ne,ai,B.reversedDepth),Z=this.localClippingEnabled,Ne=pe.init(this.clippingPlanes,Z),x=ee.get(b,S.length),x.init(),S.push(x),de.enabled===!0&&de.isPresenting===!0){const ce=v.xr.getDepthSensingMesh();ce!==null&&Al(ce,B,-1/0,v.sortObjects)}Al(b,B,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(O,W),tt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,tt&&Ie.addToRenderList(x,b),this.info.render.frame++,Ne===!0&&pe.beginShadows();const j=m.state.shadowsArray;Le.render(j,b,B),Ne===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=x.opaque,G=x.transmissive;if(m.setupLights(),B.isArrayCamera){const ce=B.cameras;if(G.length>0)for(let Se=0,Re=ce.length;Se<Re;Se++){const Ee=ce[Se];wd(J,G,b,Ee)}tt&&Ie.render(b);for(let Se=0,Re=ce.length;Se<Re;Se++){const Ee=ce[Se];Cd(x,b,Ee,Ee.viewport)}}else G.length>0&&wd(J,G,b,B),tt&&Ie.render(b),Cd(x,b,B);L!==null&&w===0&&(_e.updateMultisampleRenderTarget(L),_e.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(v,b,B),Me.resetDefaultState(),T=-1,E=null,M.pop(),M.length>0?(m=M[M.length-1],Ne===!0&&pe.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Al(b,B,j,J){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||We.intersectsSprite(b)){J&&De.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);const Se=X.update(b),Re=b.material;Re.visible&&x.push(b,Se,Re,j,De.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||We.intersectsObject(b))){const Se=X.update(b),Re=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),De.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),De.copy(Se.boundingSphere.center)),De.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(Re)){const Ee=Se.groups;for(let Be=0,Ve=Ee.length;Be<Ve;Be++){const Fe=Ee[Be],ot=Re[Fe.materialIndex];ot&&ot.visible&&x.push(b,Se,ot,j,De.z,Fe)}}else Re.visible&&x.push(b,Se,Re,j,De.z,null)}}const ce=b.children;for(let Se=0,Re=ce.length;Se<Re;Se++)Al(ce[Se],B,j,J)}function Cd(b,B,j,J){const G=b.opaque,ce=b.transmissive,Se=b.transparent;m.setupLightsView(j),Ne===!0&&pe.setGlobalState(v.clippingPlanes,j),J&&Y.viewport(z.copy(J)),G.length>0&&ko(G,B,j),ce.length>0&&ko(ce,B,j),Se.length>0&&ko(Se,B,j),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function wd(b,B,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Rn(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?yi:Zn,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ce=m.state.transmissionRenderTarget[J.id],Se=J.viewport||z;ce.setSize(Se.z*v.transmissionResolutionScale,Se.w*v.transmissionResolutionScale);const Re=v.getRenderTarget(),Ee=v.getActiveCubeFace(),Be=v.getActiveMipmapLevel();v.setRenderTarget(ce),v.getClearColor(K),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Ie.render(j);const Ve=v.toneMapping;v.toneMapping=Oi;const Fe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Ne===!0&&pe.setGlobalState(v.clippingPlanes,J),ko(b,j,J),_e.updateMultisampleRenderTarget(ce),_e.updateRenderTargetMipmap(ce),D.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let vt=0,Lt=B.length;vt<Lt;vt++){const At=B[vt],St=At.object,Oe=At.geometry,Ct=At.material,ct=At.group;if(Ct.side===on&&St.layers.test(J.layers)){const pn=Ct.side;Ct.side=ln,Ct.needsUpdate=!0,Pd(St,j,J,Oe,Ct,ct),Ct.side=pn,Ct.needsUpdate=!0,ot=!0}}ot===!0&&(_e.updateMultisampleRenderTarget(ce),_e.updateRenderTargetMipmap(ce))}v.setRenderTarget(Re,Ee,Be),v.setClearColor(K,Q),Fe!==void 0&&(J.viewport=Fe),v.toneMapping=Ve}function ko(b,B,j){const J=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ce=b.length;G<ce;G++){const Se=b[G],Re=Se.object,Ee=Se.geometry,Be=Se.group;let Ve=Se.material;Ve.allowOverride===!0&&J!==null&&(Ve=J),Re.layers.test(j.layers)&&Pd(Re,B,j,Ee,Ve,Be)}}function Pd(b,B,j,J,G,ce){b.onBeforeRender(v,B,j,J,G,ce),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(v,B,j,J,b,ce),G.transparent===!0&&G.side===on&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,v.renderBufferDirect(j,B,J,G,b,ce),G.side=Bi,G.needsUpdate=!0,v.renderBufferDirect(j,B,J,G,b,ce),G.side=on):v.renderBufferDirect(j,B,J,G,b,ce),b.onAfterRender(v,B,j,J,G,ce)}function No(b,B,j){B.isScene!==!0&&(B=Te);const J=se.get(b),G=m.state.lights,ce=m.state.shadowsArray,Se=G.state.version,Re=te.getParameters(b,G.state,ce,B,j),Ee=te.getProgramCacheKey(Re);let Be=J.programs;J.environment=b.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(b.isMeshStandardMaterial?pt:He).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Be===void 0&&(b.addEventListener("dispose",oe),Be=new Map,J.programs=Be);let Ve=Be.get(Ee);if(Ve!==void 0){if(J.currentProgram===Ve&&J.lightsStateVersion===Se)return Ld(b,Re),Ve}else Re.uniforms=te.getUniforms(b),b.onBeforeCompile(Re,v),Ve=te.acquireProgram(Re,Ee),Be.set(Ee,Ve),J.uniforms=Re.uniforms;const Fe=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=pe.uniform),Ld(b,Re),J.needsLights=F0(b),J.lightsStateVersion=Se,J.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.directionalShadowMap.value=G.state.directionalShadowMap,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotShadowMap.value=G.state.spotShadowMap,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMap.value=G.state.pointShadowMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Ve,J.uniformsList=null,Ve}function Dd(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=za.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Ld(b,B){const j=se.get(b);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function N0(b,B,j,J,G){B.isScene!==!0&&(B=Te),_e.resetTextureUnits();const ce=B.fog,Se=J.isMeshStandardMaterial?B.environment:null,Re=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Sr,Ee=(J.isMeshStandardMaterial?pt:He).get(J.envMap||Se),Be=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ve=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Fe=!!j.morphAttributes.position,ot=!!j.morphAttributes.normal,vt=!!j.morphAttributes.color;let Lt=Oi;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Lt=v.toneMapping);const At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,St=At!==void 0?At.length:0,Oe=se.get(J),Ct=m.state.lights;if(Ne===!0&&(Z===!0||b!==E)){const en=b===E&&J.id===T;pe.setState(J,b,en)}let ct=!1;J.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Ct.state.version||Oe.outputColorSpace!==Re||G.isBatchedMesh&&Oe.batching===!1||!G.isBatchedMesh&&Oe.batching===!0||G.isBatchedMesh&&Oe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Oe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Oe.instancing===!1||!G.isInstancedMesh&&Oe.instancing===!0||G.isSkinnedMesh&&Oe.skinning===!1||!G.isSkinnedMesh&&Oe.skinning===!0||G.isInstancedMesh&&Oe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Oe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Oe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Oe.instancingMorph===!1&&G.morphTexture!==null||Oe.envMap!==Ee||J.fog===!0&&Oe.fog!==ce||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==pe.numPlanes||Oe.numIntersection!==pe.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==Ve||Oe.morphTargets!==Fe||Oe.morphNormals!==ot||Oe.morphColors!==vt||Oe.toneMapping!==Lt||Oe.morphTargetsCount!==St)&&(ct=!0):(ct=!0,Oe.__version=J.version);let pn=Oe.currentProgram;ct===!0&&(pn=No(J,B,G));let As=!1,mn=!1,Ur=!1;const wt=pn.getUniforms(),wn=Oe.uniforms;if(Y.useProgram(pn.program)&&(As=!0,mn=!0,Ur=!0),J.id!==T&&(T=J.id,mn=!0),As||E!==b){Y.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),wt.setValue(h,"projectionMatrix",b.projectionMatrix),wt.setValue(h,"viewMatrix",b.matrixWorldInverse);const un=wt.map.cameraPosition;un!==void 0&&un.setValue(h,ve.setFromMatrixPosition(b.matrixWorld)),V.logarithmicDepthBuffer&&wt.setValue(h,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(h,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,mn=!0,Ur=!0)}if(G.isSkinnedMesh){wt.setOptional(h,G,"bindMatrix"),wt.setOptional(h,G,"bindMatrixInverse");const en=G.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),wt.setValue(h,"boneTexture",en.boneTexture,_e))}G.isBatchedMesh&&(wt.setOptional(h,G,"batchingTexture"),wt.setValue(h,"batchingTexture",G._matricesTexture,_e),wt.setOptional(h,G,"batchingIdTexture"),wt.setValue(h,"batchingIdTexture",G._indirectTexture,_e),wt.setOptional(h,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(h,"batchingColorTexture",G._colorsTexture,_e));const Pn=j.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&ue.update(G,j,pn),(mn||Oe.receiveShadow!==G.receiveShadow)&&(Oe.receiveShadow=G.receiveShadow,wt.setValue(h,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(wn.envMap.value=Ee,wn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(wn.envMapIntensity.value=B.environmentIntensity),mn&&(wt.setValue(h,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&H0(wn,Ur),ce&&J.fog===!0&&ae.refreshFogUniforms(wn,ce),ae.refreshMaterialUniforms(wn,J,P,U,m.state.transmissionRenderTarget[b.id]),za.upload(h,Dd(Oe),wn,_e)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(za.upload(h,Dd(Oe),wn,_e),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(h,"center",G.center),wt.setValue(h,"modelViewMatrix",G.modelViewMatrix),wt.setValue(h,"normalMatrix",G.normalMatrix),wt.setValue(h,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const en=J.uniformsGroups;for(let un=0,Rl=en.length;un<Rl;un++){const Yi=en[un];Je.update(Yi,pn),Je.bind(Yi,pn)}}return pn}function H0(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function F0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,B,j){const J=se.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),se.get(b.texture).__webglTexture=B,se.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){const j=se.get(b);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0};const O0=h.createFramebuffer();this.setRenderTarget=function(b,B=0,j=0){L=b,R=B,w=j;let J=!0,G=null,ce=!1,Se=!1;if(b){const Ee=se.get(b);if(Ee.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(h.FRAMEBUFFER,null),J=!1;else if(Ee.__webglFramebuffer===void 0)_e.setupRenderTarget(b);else if(Ee.__hasExternalTextures)_e.rebindTextures(b,se.get(b.texture).__webglTexture,se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Fe=b.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&se.has(Fe)&&(b.width!==Fe.image.width||b.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(b)}}const Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Se=!0);const Ve=se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?G=Ve[B][j]:G=Ve[B],ce=!0):b.samples>0&&_e.useMultisampledRTT(b)===!1?G=se.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?G=Ve[j]:G=Ve,z.copy(b.viewport),F.copy(b.scissor),q=b.scissorTest}else z.copy(ie).multiplyScalar(P).floor(),F.copy(xe).multiplyScalar(P).floor(),q=we;if(j!==0&&(G=O0),Y.bindFramebuffer(h.FRAMEBUFFER,G)&&J&&Y.drawBuffers(b,G),Y.viewport(z),Y.scissor(F),Y.setScissorTest(q),ce){const Ee=se.get(b.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,j)}else if(Se){const Ee=B;for(let Be=0;Be<b.textures.length;Be++){const Ve=se.get(b.textures[Be]);h.framebufferTextureLayer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+Be,Ve.__webglTexture,j,Ee)}}else if(b!==null&&j!==0){const Ee=se.get(b.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,Ee.__webglTexture,j)}T=-1},this.readRenderTargetPixels=function(b,B,j,J,G,ce,Se,Re=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee){Y.bindFramebuffer(h.FRAMEBUFFER,Ee);try{const Be=b.textures[Re],Ve=Be.format,Fe=Be.type;if(!V.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-J&&j>=0&&j<=b.height-G&&(b.textures.length>1&&h.readBuffer(h.COLOR_ATTACHMENT0+Re),h.readPixels(B,j,J,G,ze.convert(Ve),ze.convert(Fe),ce))}finally{const Be=L!==null?se.get(L).__webglFramebuffer:null;Y.bindFramebuffer(h.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(b,B,j,J,G,ce,Se,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee)if(B>=0&&B<=b.width-J&&j>=0&&j<=b.height-G){Y.bindFramebuffer(h.FRAMEBUFFER,Ee);const Be=b.textures[Re],Ve=Be.format,Fe=Be.type;if(!V.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=h.createBuffer();h.bindBuffer(h.PIXEL_PACK_BUFFER,ot),h.bufferData(h.PIXEL_PACK_BUFFER,ce.byteLength,h.STREAM_READ),b.textures.length>1&&h.readBuffer(h.COLOR_ATTACHMENT0+Re),h.readPixels(B,j,J,G,ze.convert(Ve),ze.convert(Fe),0);const vt=L!==null?se.get(L).__webglFramebuffer:null;Y.bindFramebuffer(h.FRAMEBUFFER,vt);const Lt=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);return h.flush(),await jg(h,Lt,4),h.bindBuffer(h.PIXEL_PACK_BUFFER,ot),h.getBufferSubData(h.PIXEL_PACK_BUFFER,0,ce),h.deleteBuffer(ot),h.deleteSync(Lt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,j=0){const J=Math.pow(2,-j),G=Math.floor(b.image.width*J),ce=Math.floor(b.image.height*J),Se=B!==null?B.x:0,Re=B!==null?B.y:0;_e.setTexture2D(b,0),h.copyTexSubImage2D(h.TEXTURE_2D,j,0,0,Se,Re,G,ce),Y.unbindTexture()};const B0=h.createFramebuffer(),G0=h.createFramebuffer();this.copyTextureToTexture=function(b,B,j=null,J=null,G=0,ce=null){ce===null&&(G!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=G,G=0):ce=0);let Se,Re,Ee,Be,Ve,Fe,ot,vt,Lt;const At=b.isCompressedTexture?b.mipmaps[ce]:b.image;if(j!==null)Se=j.max.x-j.min.x,Re=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,Ve=j.min.y,Fe=j.isBox3?j.min.z:0;else{const Pn=Math.pow(2,-G);Se=Math.floor(At.width*Pn),Re=Math.floor(At.height*Pn),b.isDataArrayTexture?Ee=At.depth:b.isData3DTexture?Ee=Math.floor(At.depth*Pn):Ee=1,Be=0,Ve=0,Fe=0}J!==null?(ot=J.x,vt=J.y,Lt=J.z):(ot=0,vt=0,Lt=0);const St=ze.convert(B.format),Oe=ze.convert(B.type);let Ct;B.isData3DTexture?(_e.setTexture3D(B,0),Ct=h.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(_e.setTexture2DArray(B,0),Ct=h.TEXTURE_2D_ARRAY):(_e.setTexture2D(B,0),Ct=h.TEXTURE_2D),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,B.flipY),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),h.pixelStorei(h.UNPACK_ALIGNMENT,B.unpackAlignment);const ct=h.getParameter(h.UNPACK_ROW_LENGTH),pn=h.getParameter(h.UNPACK_IMAGE_HEIGHT),As=h.getParameter(h.UNPACK_SKIP_PIXELS),mn=h.getParameter(h.UNPACK_SKIP_ROWS),Ur=h.getParameter(h.UNPACK_SKIP_IMAGES);h.pixelStorei(h.UNPACK_ROW_LENGTH,At.width),h.pixelStorei(h.UNPACK_IMAGE_HEIGHT,At.height),h.pixelStorei(h.UNPACK_SKIP_PIXELS,Be),h.pixelStorei(h.UNPACK_SKIP_ROWS,Ve),h.pixelStorei(h.UNPACK_SKIP_IMAGES,Fe);const wt=b.isDataArrayTexture||b.isData3DTexture,wn=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const Pn=se.get(b),en=se.get(B),un=se.get(Pn.__renderTarget),Rl=se.get(en.__renderTarget);Y.bindFramebuffer(h.READ_FRAMEBUFFER,un.__webglFramebuffer),Y.bindFramebuffer(h.DRAW_FRAMEBUFFER,Rl.__webglFramebuffer);for(let Yi=0;Yi<Ee;Yi++)wt&&(h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,se.get(b).__webglTexture,G,Fe+Yi),h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,se.get(B).__webglTexture,ce,Lt+Yi)),h.blitFramebuffer(Be,Ve,Se,Re,ot,vt,Se,Re,h.DEPTH_BUFFER_BIT,h.NEAREST);Y.bindFramebuffer(h.READ_FRAMEBUFFER,null),Y.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||se.has(b)){const Pn=se.get(b),en=se.get(B);Y.bindFramebuffer(h.READ_FRAMEBUFFER,B0),Y.bindFramebuffer(h.DRAW_FRAMEBUFFER,G0);for(let un=0;un<Ee;un++)wt?h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,Pn.__webglTexture,G,Fe+un):h.framebufferTexture2D(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,Pn.__webglTexture,G),wn?h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,en.__webglTexture,ce,Lt+un):h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,en.__webglTexture,ce),G!==0?h.blitFramebuffer(Be,Ve,Se,Re,ot,vt,Se,Re,h.COLOR_BUFFER_BIT,h.NEAREST):wn?h.copyTexSubImage3D(Ct,ce,ot,vt,Lt+un,Be,Ve,Se,Re):h.copyTexSubImage2D(Ct,ce,ot,vt,Be,Ve,Se,Re);Y.bindFramebuffer(h.READ_FRAMEBUFFER,null),Y.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else wn?b.isDataTexture||b.isData3DTexture?h.texSubImage3D(Ct,ce,ot,vt,Lt,Se,Re,Ee,St,Oe,At.data):B.isCompressedArrayTexture?h.compressedTexSubImage3D(Ct,ce,ot,vt,Lt,Se,Re,Ee,St,At.data):h.texSubImage3D(Ct,ce,ot,vt,Lt,Se,Re,Ee,St,Oe,At):b.isDataTexture?h.texSubImage2D(h.TEXTURE_2D,ce,ot,vt,Se,Re,St,Oe,At.data):b.isCompressedTexture?h.compressedTexSubImage2D(h.TEXTURE_2D,ce,ot,vt,At.width,At.height,St,At.data):h.texSubImage2D(h.TEXTURE_2D,ce,ot,vt,Se,Re,St,Oe,At);h.pixelStorei(h.UNPACK_ROW_LENGTH,ct),h.pixelStorei(h.UNPACK_IMAGE_HEIGHT,pn),h.pixelStorei(h.UNPACK_SKIP_PIXELS,As),h.pixelStorei(h.UNPACK_SKIP_ROWS,mn),h.pixelStorei(h.UNPACK_SKIP_IMAGES,Ur),ce===0&&B.generateMipmaps&&h.generateMipmap(Ct),Y.unbindTexture()},this.initRenderTarget=function(b){se.get(b).__webglFramebuffer===void 0&&_e.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?_e.setTextureCube(b,0):b.isData3DTexture?_e.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?_e.setTexture2DArray(b,0):_e.setTexture2D(b,0),Y.unbindTexture()},this.resetState=function(){R=0,w=0,L=null,Y.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),n.unpackColorSpace=dt._getUnpackColorSpace()}}const Bf=new Wi,da=new N;class sd extends Dx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new lt(e,3)),this.setAttribute("uv",new lt(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),i.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new hu(n,6,1);return this.setAttribute("instanceStart",new li(i,3,0)),this.setAttribute("instanceEnd",new li(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new hu(n,6,1);return this.setAttribute("instanceColorStart",new li(i,3,0)),this.setAttribute("instanceColorEnd",new li(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Cx(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Bf.setFromBufferAttribute(n),this.boundingBox.union(Bf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)da.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(da)),da.fromBufferAttribute(n,r),s=Math.max(s,i.distanceToSquared(da));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ke(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};hn.line={uniforms:Er.merge([ge.common,ge.fog,ge.line]),vertexShader:`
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
		`};class tm extends an{constructor(e){super({type:"LineMaterial",uniforms:Er.clone(hn.line.uniforms),vertexShader:hn.line.vertexShader,fragmentShader:hn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const oc=new Tt,Gf=new N,Vf=new N,Yt=new Tt,qt=new Tt,Qn=new Tt,ac=new N,lc=new Pt,Kt=new Nx,Wf=new N,fa=new Wi,ha=new Dr,ei=new Tt;let si,gs;function Xf(t,e,n){return ei.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),ei.multiplyScalar(1/ei.w),ei.x=gs/n.width,ei.y=gs/n.height,ei.applyMatrix4(t.projectionMatrixInverse),ei.multiplyScalar(1/ei.w),Math.abs(Math.max(ei.x,ei.y))}function yy(t,e){const n=t.matrixWorld,i=t.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Kt.start.fromBufferAttribute(s,a),Kt.end.fromBufferAttribute(r,a),Kt.applyMatrix4(n);const c=new N,d=new N;si.distanceSqToSegment(Kt.start,Kt.end,d,c),d.distanceTo(c)<gs*.5&&e.push({point:d,pointOnLine:c,distance:si.origin.distanceTo(d),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function Ey(t,e,n){const i=e.projectionMatrix,r=t.material.resolution,o=t.matrixWorld,a=t.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),f=-e.near;si.at(1,Qn),Qn.w=1,Qn.applyMatrix4(e.matrixWorldInverse),Qn.applyMatrix4(i),Qn.multiplyScalar(1/Qn.w),Qn.x*=r.x/2,Qn.y*=r.y/2,Qn.z=0,ac.copy(Qn),lc.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,p=d;u<p;u++){if(Yt.fromBufferAttribute(l,u),qt.fromBufferAttribute(c,u),Yt.w=1,qt.w=1,Yt.applyMatrix4(lc),qt.applyMatrix4(lc),Yt.z>f&&qt.z>f)continue;if(Yt.z>f){const M=Yt.z-qt.z,v=(Yt.z-f)/M;Yt.lerp(qt,v)}else if(qt.z>f){const M=qt.z-Yt.z,v=(qt.z-f)/M;qt.lerp(Yt,v)}Yt.applyMatrix4(i),qt.applyMatrix4(i),Yt.multiplyScalar(1/Yt.w),qt.multiplyScalar(1/qt.w),Yt.x*=r.x/2,Yt.y*=r.y/2,qt.x*=r.x/2,qt.y*=r.y/2,Kt.start.copy(Yt),Kt.start.z=0,Kt.end.copy(qt),Kt.end.z=0;const _=Kt.closestPointToPointParameter(ac,!0);Kt.at(_,Wf);const x=$g.lerp(Yt.z,qt.z,_),m=x>=-1&&x<=1,S=ac.distanceTo(Wf)<gs*.5;if(m&&S){Kt.start.fromBufferAttribute(l,u),Kt.end.fromBufferAttribute(c,u),Kt.start.applyMatrix4(o),Kt.end.applyMatrix4(o);const M=new N,v=new N;si.distanceSqToSegment(Kt.start,Kt.end,v,M),n.push({point:v,pointOnLine:M,distance:si.origin.distanceTo(v),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class nm extends kt{constructor(e=new sd,n=new tm({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*n.count);for(let o=0,a=0,l=n.count;o<l;o++,a+=2)Gf.fromBufferAttribute(n,o),Vf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Gf.distanceTo(Vf);const r=new hu(s,2,1);return e.setAttribute("instanceDistanceStart",new li(r,1,0)),e.setAttribute("instanceDistanceEnd",new li(r,1,1)),this}raycast(e,n){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;si=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;gs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ha.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=gs*.5;else{const f=Math.max(s.near,ha.distanceToPoint(si.origin));c=Xf(s,f,l.resolution)}if(ha.radius+=c,si.intersectsSphere(ha)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),fa.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=gs*.5;else{const f=Math.max(s.near,fa.distanceToPoint(si.origin));d=Xf(s,f,l.resolution)}fa.expandByScalar(d),si.intersectsBox(fa)!==!1&&(i?yy(this,n):Ey(this,s,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(oc),this.material.uniforms.resolution.value.set(oc.z,oc.w))}}const im=[];function ft(t,e,n={}){const i=new tm({color:t,linewidth:e,transparent:n.transparent??!1,opacity:n.opacity??1,fog:n.fog??!0,depthWrite:!1,alphaToCoverage:!0});return i.userData.baseWidth=e,im.push(i),i}function sm(t){return t.attributes.position.array}function ao(t,e){const n=new sd,i=sm(t);i.length<6?n.setPositions([0,0,0,0,0,0]):n.setPositions(i);const s=new nm(n,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function $t(t,e){const n=new sd;n.setPositions(t);const i=new nm(n,e);return i.frustumCulled=!1,i}function rd(t,e){const n=sm(e);if(n.length<6){t.visible=!1;return}t.visible=!0,t.geometry.setPositions(n)}function Wr(t,e){if(e.length<6){t.visible=!1;return}t.visible=!0,t.geometry.setPositions(e)}function rm(t,e,n=1){for(const i of im)i.resolution.set(t,e),i.linewidth=i.userData.baseWidth*n}const Ty=["mines","scanner","shield","caltrops"],Tr=["mines","caltrops","scanner","shield"],by=3,om=90,Ay=60,Ry=3600,Cy=1.6,am=2.2,lm=3,wy=2,cm=120,Py=2.2,Dy=1800,Ly=2,Iy=5,zy=.97,Uy=1,ky=1800,Ny=90,Hy=90,Fy=1,Oy=3,By=1200,Gy=6,Vy=2,Yf=5.5;function Wy(t){return t==="mines"?by:t==="caltrops"?wy:t==="scanner"?Uy:t==="shield"?Fy:0}function Xy(t){return t==="mines"?om:t==="caltrops"?cm:0}function br(t){return{id:t,charges:Wy(t),cooldownUntil:0}}const od=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function um(t){let e=t>>>0;const n=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:n,int:(i,s)=>i+Math.floor(n()*(s-i+1)),state:()=>e}}const fe=.3,_l={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},Yy={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},qy={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function ad(t){return{size:t,cells:new Array(t.x*t.y*t.z).fill(null),rev:0}}function ld(t,e,n,i){return e>=0&&n>=0&&i>=0&&e<t.size.x&&n<t.size.y&&i<t.size.z}function cd(t,e,n,i){return e+n*t.size.x+i*t.size.x*t.size.y}function Gt(t,e,n,i){return ld(t,e,n,i)?t.cells[cd(t,e,n,i)]:null}function ys(t,e,n,i,s){ld(t,e,n,i)&&(t.cells[cd(t,e,n,i)]=s,t.rev++)}function ud(t,e){let n=0;for(const i of t.cells)i&&i.type===e&&n++;return n}function xt(t){const e=t.length,n=Math.max(...t.map(r=>r.length)),i=Math.max(...t.map(r=>Math.max(...r.map(o=>o.length)))),s=ad({x:i,y:e,z:n});for(let r=0;r<e;r++)for(let o=0;o<n;o++){const a=t[r][o]??"";for(let l=0;l<i;l++){const c=qy[a[l]??"."];c&&(s.cells[cd(s,l,r,o)]={type:c,hp:_l[c]})}}return s.rev=1,s}function Nn(t,e){let n=0;for(const i of t.cells)i&&i.type===e&&(n+=i.hp);return n}function dd(t,e){return{hull:Nn(t,"hull")+Nn(e,"hull"),core:Nn(t,"core"),tread:Nn(t,"tread"),gun:Nn(e,"gun"),engine:Nn(t,"engine")}}function cc(t,e){return e<=0?0:Math.max(0,Math.min(1,t/e))}function el(t){if(t.systems)return t.systems;const e=cc(Nn(t.hull,"tread"),t.maxHp.tread),n=cc(Nn(t.hull,"engine"),t.maxHp.engine),i=cc(Nn(t.turret,"gun"),t.maxHp.gun);return t.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*n))),weapon:Math.max(0,Math.min(1,i))},t.systems}function Ky(t){return Math.max(0,Math.min(1,t))}function $y(t){return Math.max(0,Math.min(1,t))}function Zy(t){return .3+.7*Math.max(0,Math.min(1,t))}function jy(t){return .4+.6*Math.max(0,Math.min(1,t))}function Jy(t){return 1+1.5*(1-Math.max(0,Math.min(1,t)))}const Ni=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),gu=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],xu=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],dm=-.09,fm=1.05,Qy=1.4,_i=(t,e,n)=>t<e?e:t>n?n:t;function hm(t,e){let n=0;for(const r of[t,e])for(const o of r.cells)o&&(n+=Yy[o.type]);const i=90/Math.sqrt(n),s=ud(t,"tread");return{mass:n,topSpeed:i,accel:i/2.5,turnRate:1.8*_i(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function er(t,e,n,i,s=0,r=t===0){const o=xt(gu),a=xt(xu);return{id:t,team:s,hull:o,turret:a,hullBlueprint:xt(gu),turretBlueprint:xt(xu),x:e,z:n,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:hm(o,a),maxHp:dd(o,a),turretPivot:{x:0,y:o.size.y*fe,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r,variant:"player"}}const eE=gu,tE=xu,nE=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],iE=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function fd(t,e,n,i,s,r=1,o=!1){const a=e==="slow"?eE:nE,l=e==="slow"?tE:iE,c=xt(a),d=xt(l),f=hm(c,d),u=e==="super",p=u?1.8:1;return f.topSpeed*=p,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:t,team:r,hull:c,turret:d,hullBlueprint:xt(a),turretBlueprint:xt(l),x:n,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:dd(c,d),turretPivot:{x:0,y:c.size.y*fe,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:u,human:o,variant:e}}function pm(t,e){const n=Math.cos(t.heading),i=Math.sin(t.heading);return[t.x+e[0]*n+e[2]*i,e[1],t.z-e[0]*i+e[2]*n]}function vl(t,e){const n=Math.cos(t.heading),i=Math.sin(t.heading),s=e[0]-t.x,r=e[2]-t.z;return[s*n-r*i,e[1],s*i+r*n]}function zr(t,e){const n=Math.cos(t.gunPitch),i=Math.sin(t.gunPitch),s=e[1]*n+e[2]*i,r=-e[1]*i+e[2]*n,o=Math.cos(t.turretYaw),a=Math.sin(t.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return pm(t,[l+t.turretPivot.x,s+t.turretPivot.y,c+t.turretPivot.z])}function mm(t,e){const n=vl(t,e),i=n[0]-t.turretPivot.x,s=n[1]-t.turretPivot.y,r=n[2]-t.turretPivot.z,o=Math.cos(t.turretYaw),a=Math.sin(t.turretYaw),l=i*o-r*a,c=i*a+r*o,d=Math.cos(t.gunPitch),f=Math.sin(t.gunPitch);return[l,s*d-c*f,s*f+c*d]}function _u(t){const e=t.heading+t.turretYaw,n=Math.cos(t.gunPitch);return[n*Math.sin(e),Math.sin(t.gunPitch),n*Math.cos(e)]}function gm(t,e,n,i){const s=el(t),r=_i(e.throttle,-1,1)*t.stats.topSpeed*Ky(s.drive),o=t.stats.accel*Zy(s.drive)*n;t.speed+=_i(r-t.speed,-o,o),t.heading+=_i(e.turn,-1,1)*t.stats.turnRate*$y(s.drive)*n,t.x+=Math.sin(t.heading)*t.speed*n,t.z+=Math.cos(t.heading)*t.speed*n;const a=i-1.5;t.x=_i(t.x,-a,a),t.z=_i(t.z,-a,a),t.turretYaw+=_i(e.turretYaw,-1,1)*t.stats.turretSlew*jy(s.weapon)*n,t.gunPitch=_i(t.gunPitch+_i(e.gunPitch,-1,1)*Qy*n,dm,fm)}const qf=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],Kf=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function xm(t,e,n,i,s){const r=xt(qf),o=xt(Kf);return{id:t,team:e,hull:r,turret:o,hullBlueprint:xt(qf),turretBlueprint:xt(Kf),x:n,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:dd(r,o),turretPivot:{x:0,y:r.size.y*fe,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const dr=17,uc=5;function sE(t,e,n){const i=(dr-1)/2;for(let s=0;s<dr;s++)for(let r=0;r<dr;r++){const o=r-i,a=s-i;o*o+a*a<=n*n&&ys(t,r,e,s,{type:"hull",hp:_l.hull})}}function rE(){const t=ad({x:dr,y:40,z:dr}),e=Math.floor((dr-uc)/2);for(let n=e;n<e+uc;n++)for(let i=e;i<e+uc;i++)for(let s=0;s<=18;s++)ys(t,i,s,n,{type:"hull",hp:_l.hull});for(let n=14;n<40;n++){const i=(n-14)/25;sE(t,n,Math.max(1,Math.round(8*(1-i))))}return t.rev=1,t}function oE(t){return rE()}const _m=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],aE=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],lE=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],cE=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],uE=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],dE=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),fE=Array.from({length:12},()=>Array(40).fill("HHH")),hE=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],pE=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],mE=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],gE=[["HH.","HHH",".HH"],["HH.",".H.","..."]],xE=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],_E=[["H"],["H"],["H"],["G"]],vE=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]],ME=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),SE=Array.from({length:12},()=>Array(60).fill("HHH")),yE=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),EE=Array.from({length:12},()=>Array(100).fill("HHH"));function TE(t){switch(t){case"mazeWallX":return xt(ME);case"mazeWallZ":return xt(SE);case"mazeWallX30":return xt(yE);case"mazeWallZ30":return xt(EE);case"wall":return xt(aE);case"wallZ":return xt(lE);case"wallLong":return xt(cE);case"wallZLong":return xt(uE);case"baseWallX":return xt(dE);case"baseWallZ":return xt(fE);case"bunker":return xt(hE);case"tower":return xt(pE);case"depot":return xt(mE);case"rocks":return xt(gE);case"scan":return xt(xE);case"beacon":return xt(vE);case"pylon":return xt(_E);case"pine":return oE()}}function Ot(t,e,n,i,s,r=!1){return{id:t,kind:e,grid:TE(e),x:n,z:i,owner:s,indestructible:r}}[Ot(100,"wall",-20,-35),Ot(101,"wall",35,55),Ot(102,"bunker",-55,40),Ot(103,"tower",70,-70),Ot(104,"depot",15,-55),Ot(105,"scan",-40,-80),Ot(106,"pylon",-6,70),Ot(107,"pylon",6,70),..._m.map((t,e)=>Ot(200+e,t.kind,t.x,t.z))];function vm(t,e){const n=[];for(let i=0;i<t.size.z;i++)for(let s=0;s<t.size.y;s++)for(let r=0;r<t.size.x;r++){const o=Gt(t,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&n.push([r,s,i])}return n}const bE=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Ua(t,e,n,i=1/0){if(e.length===0){const f=[];for(let u=0;u<t.size.z;u++)for(let p=0;p<t.size.y;p++)for(let g=0;g<t.size.x;g++){const _=Gt(t,g,p,u);_&&(f.length<i&&(f.push([g,p,u]),n&&n.push(_.type)),ys(t,g,p,u,null))}return f}const s=t.size.x,r=t.size.y,o=t.size.z,a=new Uint8Array(s*r*o),l=(f,u,p)=>f+u*s+p*s*r,c=[];for(const f of e){const u=f[0],p=f[1],g=f[2];if(u<0||p<0||g<0||u>=s||p>=r||g>=o)continue;const _=l(u,p,g);a[_]||(a[_]=1,c.push(_))}for(;c.length;){const f=c.pop(),u=f%s,p=Math.floor(f/s)%r,g=Math.floor(f/(s*r));for(const _ of bE){const x=u+_[0],m=p+_[1],S=g+_[2];if(x<0||m<0||S<0||x>=s||m>=r||S>=o)continue;const M=l(x,m,S);a[M]||!t.cells[M]||(a[M]=1,c.push(M))}}const d=[];for(let f=0;f<o;f++)for(let u=0;u<r;u++)for(let p=0;p<s;p++){const g=l(p,u,f);!t.cells[g]||a[g]||(d.length<i&&(d.push([p,u,f]),n&&n.push(t.cells[g].type)),ys(t,p,u,f,null))}return d}function So(t,e,n,i,s=!1){const r=fe,o=[e[0]/r+t.size.x/2,e[1]/r,e[2]/r+t.size.z/2],a=[n[0]/r,n[1]/r,n[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let l=0,c=i;for(let m=0;m<3;m++){const M=m===0?t.size.x:m===1?t.size.y:t.size.z;if(Math.abs(a[m])<1e-12){if(o[m]<0||o[m]>M)return[];continue}let v=(0-o[m])/a[m],A=(M-o[m])/a[m];if(v>A&&([v,A]=[A,v]),v>l&&(l=v),A<c&&(c=A),l>c)return[]}if(c<0)return[];const d=Math.min(i,c),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],p=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],g=[0,1,2].map(m=>a[m]===0?1/0:((u[m]>0?f[m]+1:f[m])-o[m])/a[m]),_=[];let x=0;for(let m=0;m<1024&&!(x>d||ld(t,f[0],f[1],f[2])&&Gt(t,f[0],f[1],f[2])&&(_.push({cell:[f[0],f[1],f[2]],t:x}),s));m++){const S=g[0]<=g[1]?g[0]<=g[2]?0:2:g[1]<=g[2]?1:2;x=g[S],f[S]+=u[S],g[S]+=p[S]}return _}const Mm=120,Sm=.9,AE=6,RE=1,ym=2.5,Em=3,Tm=400,CE=72,ka=4096,tl=36e3,bm=7200,wE=45,PE={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},Am=7,DE=6,dc=4,xs=9,yo=6.5,LE=7,$f=100,Zf=12,IE=6,zE=2400,UE=3,kE=8,Rm=600,NE=8,HE=8,FE=180,OE=60,BE=5;function vu(t){const e=Math.max(0,Math.min(t,BE));return FE+e*OE}const GE=30,Cm=150,VE=300,Mu=180,WE=120;function ls(t,e){const n=e.human===!0&&t.bomber?.playerControlled===!0&&t.bomber.owner===e.id;return e.alive&&t.tick-e.spawnTick>=WE&&!n}function hd(t,e,n){let i=t.incomingFire.get(e);i||(i=new Map,t.incomingFire.set(e,i)),i.set(n,t.tick)}function wm(t,e,n=Mu){const i=t.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>t.tick-s<=n).map(([s])=>s):[]}function Es(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of t.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(So(o.grid,a,r,s,!0).length)return!1}return!0}function XE(t,e,n,i,s){let r=i,o="max";if(n[1]<-1e-6){const a=-e[1]/n[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of t.structures){if(a.grid.cells.every(d=>!d))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=So(a.grid,l,n,r,!0);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of t.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,d=l==="hull"?vl:mm,f=d(a,e),u=YE(d(a,[e[0]+n[0],e[1]+n[1],e[2]+n[2]]),f),p=So(c,f,u,r,!0);p.length&&p[0].t<r&&(r=p[0].t,o="grid")}return{pos:[e[0]+n[0]*r,e[1]+n[1]*r,e[2]+n[2]*r],hit:o}}const YE=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]];function Xr(t,e,n,i){let s=t.awareness.get(e.id);s||(s=new Map,t.awareness.set(e.id,s)),s.set(n.id,{x:n.x,z:n.z,heading:n.heading,turretYaw:n.turretYaw,tick:t.tick,source:i})}function Pm(t){for(const s of t.structures)s.untilTick===void 0||t.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of t.incomingFire){for(const[o,a]of r)t.tick-a>Mu&&r.delete(o);r.size||t.incomingFire.delete(s)}const e=t.tanks.filter(s=>s.alive),n=(s,r)=>t.mode!=="tdm"||s.team!==r.team,i=t.tick%6===0;for(const s of e){let r=t.awareness.get(s.id);r||(r=new Map,t.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?Mu:VE;t.tick-a.tick>l&&r.delete(o)}if(!(t.stormUntil>t.tick))for(const o of t.tanks){if(o.id===s.id||!n(s,o)||!ls(t,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=GE?Xr(t,s,o,"proximity"):i&&a<=Cm&&Es(t,[s.x,1.2,s.z],[o.x,1.2,o.z])&&Xr(t,s,o,"los")}}for(const s of t.events)if(s.kind==="fire"){const r=t.tanks.find(o=>o.id===s.owner);if(!r||!ls(t,r))continue;for(const o of e){if(o.id===r.id||!n(o,r))continue;Xr(t,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(t.threats.set(o.id,{tick:t.tick,from:r.id}),hd(t,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of t.tanks)o.id!==r.id&&n(r,o)&&ls(t,o)&&Xr(t,r,o,"ping");if(t.tick%Hy===0)for(const s of t.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=t.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=t.mode==="tdm"?t.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of t.tanks)if(ls(t,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>Ny))for(const l of o)l.id===a.id||!n(l,a)||Xr(t,l,a,"ping");t.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function Dm(t,e){const n=t.bases.find(r=>r.team===e)??t.bases[0];if(!n)return{x:0,z:0,heading:0};const i=n.stages[0],s=i?Math.atan2(i.x-n.spawnX,i.z-n.spawnZ):0;for(let r=0;r<30;r++){const o=t.rng.next()*Math.PI*2,a=1+t.rng.next()*6,l=Math.max(-190,Math.min(190,n.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,n.spawnZ+Math.cos(o)*a));let d=!0;for(const f of t.structures){if(!f.grid.cells.some(g=>g))continue;const u=f.grid.size.x*fe/2+2.5,p=f.grid.size.z*fe/2+2.5;if(Math.abs(l-f.x)<u&&Math.abs(c-f.z)<p){d=!1;break}}if(d&&!t.tanks.some(f=>f.alive&&Math.hypot(f.x-l,f.z-c)<4))return{x:l,z:c,heading:s}}return{x:n.spawnX,z:n.spawnZ,heading:s}}const Lm=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function Im(t){let e=null,n=-1/0;for(const s of t.spawns){let r=!0;for(const a of t.structures){if(!a.grid.cells.some(d=>d))continue;const l=a.grid.size.x*fe/2+3,c=a.grid.size.z*fe/2+3;if(Math.abs(s.x-a.x)<l&&Math.abs(s.z-a.z)<c){r=!1;break}}if(!r)continue;for(const a of t.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of t.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of t.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>n&&(n=o,e={x:s.x,z:s.z,heading:s.heading})}const i=t.spawns[0]??{x:0,z:0,heading:0};return e??i}function _s(t,e){if(e.untilTick!==void 0&&t.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const n=t.structures.find(s=>s.id===e.pylonA),i=t.structures.find(s=>s.id===e.pylonB);return!!n&&!!i&&n.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function qE(t,e,n,i){if(e[1]>t.height||e[1]+n[1]*i<0)return null;const s=t.bx-t.ax,r=t.bz-t.az,o=n[0]*r-n[2]*s;if(Math.abs(o)<1e-9)return null;const a=t.ax-e[0],l=t.az-e[2],c=(a*r-l*s)/o,d=(a*n[2]-l*n[0])/o;return c<0||c>i||d<0||d>1?null:c}function KE(t,e,n,i){const s=t.bx-t.ax,r=t.bz-t.az,o=s*s+r*r;let a=((e-t.ax)*s+(n-t.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=t.ax+s*a,c=t.az+r*a,d=e-l,f=n-c,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const p=(i-u)/u;return{x:d*p,z:f*p}}const Gi={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function Ml(t,e=!1){return{kind:t,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const at=(t,e,n)=>t<e?e:t>n?n:t,eo=(t,e)=>Math.atan2(e.x-t.x,e.z-t.z),Hi=t=>{for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},Rt=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z),Na=t=>t.id*37%9-4,$n=2.4,cs=24,ti=Math.ceil(380/cs),jf=new WeakMap;function Lo(t){const e=jf.get(t);if(e&&e.tick===t.tick)return e.list;const n=t.structures.filter(i=>i.grid.cells.some(s=>s));return jf.set(t,{tick:t.tick,list:n}),n}const Jf=new WeakMap;function $E(t){const e=Jf.get(t);if(e&&e.tick===t.tick)return e.buckets;const n=Array.from({length:ti*ti},()=>[]);for(const i of Lo(t)){const s=i.grid.size.x*fe/2+$n,r=i.grid.size.z*fe/2+$n,o=at(Math.floor((i.x-s+190)/cs),0,ti-1),a=at(Math.floor((i.x+s+190)/cs),0,ti-1),l=at(Math.floor((i.z-r+190)/cs),0,ti-1),c=at(Math.floor((i.z+r+190)/cs),0,ti-1);for(let d=l;d<=c;d++)for(let f=o;f<=a;f++)n[d*ti+f].push(i)}return Jf.set(t,{tick:t.tick,buckets:n}),n}function pd(t,e,n,i,s){if(Math.abs(n)>t.arenaHalf-s||Math.abs(i)>t.arenaHalf-s)return!0;const r=s===$n?$E(t)[at(Math.floor((i+190)/cs),0,ti-1)*ti+at(Math.floor((n+190)/cs),0,ti-1)]:e;for(const o of r){const a=o.grid.size.x*fe/2+s,l=o.grid.size.z*fe/2+s;if(Math.abs(n-o.x)<a&&Math.abs(i-o.z)<l)return!0}return!1}function zm(t,e,n,i=$n){return pd(t,Lo(t),e,n,i)}function Ts(t,e,n,i=$n,s=Lo(t)){const r=Rt(e,n),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const l=a/o;if(pd(t,s,e.x+(n.x-e.x)*l,e.z+(n.z-e.z)*l,i))return!1}return!0}function ZE(t,e,n,i){const s=i.x-n.x,r=i.z-n.z,o=Math.hypot(s,r);if(o<.001)return i;const a=Na(e)*1.1,l={x:i.x+-r/o*a,z:i.z+s/o*a};return Ts(t,n,l)?l:i}function jE(t,e){let n=0;for(const i of t.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=Hi(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(n+=a>0?-.35:.35)}return at(n,-.5,.5)}function Qf(t,e,n,i,s){const r=eo(e,n),o=Lo(t);if(Ts(t,e,n,$n,o)){const d=Hi(r+jE(t,e)-e.heading);s.turn=Math.abs(d)<.025?0:at(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const l=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of l){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(pd(t,o,u.x,u.z,$n)||!Ts(t,e,u,$n,o))continue;const p=Math.abs(d)*1.4-Math.cos(Hi(f-r))*.5;(!a||p<a.score)&&(a={angle:f,score:p})}if(!a){const d=Hi(r+Math.PI-e.heading);s.turn=at(d*1.6,-1,1),s.throttle=-.35;return}const c=Hi(a.angle-e.heading);s.turn=Math.abs(c)<.025?0:at(c*1.6,-1,1),s.throttle=Math.abs(c)>1.1?Math.min(i*.7,.2):i*.75}function JE(t,e,n){const i=t.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const p=t.tanks.find(x=>x.id===f);if(!p||!ls(t,p))continue;const g=Rt(e,p)<=Cm&&Es(t,[e.x,1.2,e.z],[p.x,1.2,p.z]),_=g?Rt(e,p):Rt(e,u);n.kind==="turret"&&_>Gi.turret.range[1]||s.push({id:f,k:u,target:p,visual:g,distance:_})}const r=s.find(f=>f.id===n.targetId),o=s.filter(f=>f.visual),a=t.threats.get(e.id);if(a&&t.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const l=new Set(wm(t,e.id));if(l.size>1){n.debug.outnumbered=!0;const f=s.filter(g=>l.has(g.id)),u=f.filter(g=>g.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(g=>g.id===r.id)){const g=[...u].sort((x,m)=>x.distance-m.distance)[0],_=t.tick-n.lastTargetSwitchTick<60;return!g||_||g.distance+12>=r.distance?r:g}const p=[...u.length?u:f].sort((g,_)=>g.distance-_.distance)[0];if(p)return p}n.debug.outnumbered=!1;const c=f=>t.tanks.find(u=>u.id===f)?.human===!0;if(n.playerTracker){const f=s.find(u=>c(u.id));if(f)return f}return r&&t.tick-n.lastTargetSwitchTick<180?r:s.filter(f=>!c(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const Sn=4,yn=-190,it=Math.ceil((190-yn)/Sn),eh=new WeakMap;function QE(t){const e=eh.get(t);if(e&&t.tick-e.tick<60)return e.blocked;const n=new Uint8Array(it*it),i=Lo(t),s=t.arenaHalf-$n;for(let r=0;r<it;r++){const o=yn+(r+.5)*Sn,a=Math.abs(o)>s;for(let l=0;l<it;l++){const c=yn+(l+.5)*Sn;(a||Math.abs(c)>s)&&(n[r*it+l]=1)}}for(const r of i){const o=r.grid.size.x*fe/2+$n,a=r.grid.size.z*fe/2+$n,l=at(Math.floor((r.x-o-yn)/Sn),0,it-1),c=at(Math.floor((r.x+o-yn)/Sn),0,it-1),d=at(Math.floor((r.z-a-yn)/Sn),0,it-1),f=at(Math.floor((r.z+a-yn)/Sn),0,it-1);for(let u=d;u<=f;u++){const p=yn+(u+.5)*Sn;if(!(Math.abs(p-r.z)>=a))for(let g=l;g<=c;g++){const _=yn+(g+.5)*Sn;Math.abs(_-r.x)<o&&(n[u*it+g]=1)}}}return eh.set(t,{tick:t.tick,blocked:n}),n}function th(t,e){const n=at(Math.floor((t-yn)/Sn),0,it-1);return at(Math.floor((e-yn)/Sn),0,it-1)*it+n}function nh(t,e){if(!t[e])return e;const n=e%it,i=Math.floor(e/it);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=n+o,l=i+r;if(a<0||l<0||a>=it||l>=it)continue;const c=l*it+a;if(!t[c])return c}return null}const eT=new Float32Array(it*it),tT=new Float32Array(it*it),nT=new Int32Array(it*it),iT=new Uint8Array(it*it);let sT=[];function rT(t,e,n){const i=QE(t),s=nh(i,th(e.x,e.z)),r=nh(i,th(n.x,n.z));if(s===null||r===null)return[];if(s===r)return[n];const o=eT.fill(1/0),a=tT.fill(1/0),l=nT.fill(-1),c=iT.fill(0),d=sT;d.length=0;const f=r%it,u=Math.floor(r/it),p=m=>{const S=Math.abs(m%it-f),M=Math.abs(Math.floor(m/it)-u);return Math.max(S,M)+.4142*Math.min(S,M)},g=m=>{d.push(m);let S=d.length-1;for(;S>0;){const M=S-1>>1;if(a[d[M]]<=a[d[S]])break;[d[M],d[S]]=[d[S],d[M]],S=M}},_=()=>{const m=d[0],S=d.pop();if(d.length){d[0]=S;let M=0;for(;;){const v=M*2+1,A=v+1;let R=M;if(v<d.length&&a[d[v]]<a[d[R]]&&(R=v),A<d.length&&a[d[A]]<a[d[R]]&&(R=A),R===M)break;[d[M],d[R]]=[d[R],d[M]],M=R}}return m};o[s]=0,a[s]=p(s),g(s);let x=0;for(;d.length&&x++<18e3;){const m=_();if(c[m])continue;if(c[m]=1,m===r){const v=[];for(let L=m;L!==-1;L=l[L])v.push(L);v.reverse();const A=v.map(L=>({x:yn+(L%it+.5)*Sn,z:yn+(Math.floor(L/it)+.5)*Sn})),R=[];let w=0;for(;w<A.length-1;){let L=w+1;const T=Math.min(A.length-1,w+12);for(let E=T;E>w;E--)if(Ts(t,A[w],A[E])){L=E;break}R.push(A[L]),w=L}return R}const S=m%it,M=Math.floor(m/it);for(let v=-1;v<=1;v++)for(let A=-1;A<=1;A++){if(A===0&&v===0)continue;const R=S+A,w=M+v;if(R<0||w<0||R>=it||w>=it)continue;const L=w*it+R;if(i[L]||c[L]||A!==0&&v!==0&&(i[M*it+R]||i[w*it+S]))continue;const T=A!==0&&v!==0?1.4142:1;o[m]+T>=o[L]||(l[L]=m,o[L]=o[m]+T,a[L]=o[L]+p(L),g(L))}}return[]}function oT(t,e,n,i,s,r){if((!n.path.length||t.tick-n.pathTick>15)&&Ts(t,e,i)){n.path=[],n.pathGoal=null,Qf(t,e,i,s,r);return}for((!n.pathGoal||Rt(n.pathGoal,i)>4||t.tick-n.pathTick>120)&&(n.path=rT(t,e,i),n.pathGoal={x:i.x,z:i.z},n.pathTick=t.tick);n.path.length&&Rt(e,n.path[0])<2.5;)n.path.shift();Qf(t,e,ZE(t,e,e,n.path[0]??i),s,r)}function Su(t,e){let n={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=t.rng.next()*Math.PI*2,r=45+t.rng.next()*65;if(n={x:at(e.x+Math.sin(s)*r,-190,190),z:at(e.z+Math.cos(s)*r,-190,190)},!zm(t,n.x,n.z)&&Ts(t,e,n))break}return n}function aT(t,e){let n={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=t.rng.next()*Math.PI*2,r=18+t.rng.next()*22;if(n={x:at(e.x+Math.sin(s)*r,-190,190),z:at(e.z+Math.cos(s)*r,-190,190)},!zm(t,n.x,n.z))break}return n}function lT(t){const e=t.kind==="pine",n=(e?1.5:t.grid.size.x*fe)/2+2.2,i=(e?1.5:t.grid.size.z*fe)/2+2.2,s=at(Math.ceil(t.grid.size.x*fe/4),2,4),r=at(Math.ceil(t.grid.size.z*fe/4),2,4),o=[];for(let a=0;a<=s;a++){const l=-n+2*n*a/s;o.push({x:t.x+l,z:t.z-i},{x:t.x+l,z:t.z+i})}for(let a=1;a<r;a++){const l=-i+2*i*a/r;o.push({x:t.x-n,z:t.z+l},{x:t.x+n,z:t.z+l})}return o.map(a=>({x:at(a.x,-190,190),z:at(a.z,-190,190)}))}function Um(t,e,n){return t.structures.some(i=>{if(i.id===n||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*fe/2+1.7,r=i.grid.size.z*fe/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function ih(t,e,n){return!Es(t,[n.x,1.2,n.z],[e.x,.45,e.z])}function cT(t,e,n){for(const[i,s]of t.brains){if(i===e.id||s.coverStructureId!==n)continue;const r=t.tanks.find(o=>o.id===i);if(r?.alive&&(t.mode!=="tdm"||r.team===e.team))return!0}return!1}function uT(t,e,n,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[n];let a=null,l=1/0;for(const c of t.structures)if(!(!c.grid.cells.some(d=>d)||Rt(e,c)>55||cT(t,e,c.id)))for(const d of lT(c)){const f=Rt(e,d),u=Rt(n,d);if(f>45||u<i[0]-15||u>i[1]+15||Um(t,d,c.id)||!Es(t,[d.x,1.2,d.z],[n.x,.45,n.z])||!ih(t,d,n))continue;const p=o.filter(_=>ih(t,d,_)).length,g=f+Math.abs(u-r)*.7-p*4;g<l&&(l=g,a={x:d.x,z:d.z,structureId:c.id})}return a}function dT(t,e,n){const s=Gi[e.kind].turretShotChance*(t.tanks.find(r=>r.id===n)?.human?.5:1);e.aimY=t.rng.next()<s?1.2:.45+t.rng.next()*.12}function sh(t,e,n){return t.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(Rt(e,n)*24)))}function fT(t){const{x:e,y:n,z:i}=t.grid.size;for(let s=0;s<n;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Gt(t.grid,o,s,r))return{x:t.x+(o-e/2+.5)*fe,z:t.z+(r-i/2+.5)*fe,y:(s+.5)*fe};return{x:t.x,z:t.z,y:1.2}}function hT(t,e){if(t.mode!=="tdm"||e.team<0||e.team>1)return null;const n=t.teamOrders.get(e.team);if(n?.order==="follow"){const l=t.tanks.find(c=>c.id===n.sourceId&&c.alive);if(l){const c=Na(e)*1.4,d=9;return{x:at(l.x-Math.sin(l.heading)*d+Math.cos(l.heading)*c,-190,190),z:at(l.z-Math.cos(l.heading)*d-Math.sin(l.heading)*c,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(n?.order==="defend"){const l=t.bases.find(d=>d.team===e.team),c=l?t.captures.find(d=>d.baseTeam===l.team):void 0;if(l&&c&&c.stage<l.stages.length){const d=l.stages[c.stage];return{x:d.x,z:d.z+Na(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=t.bases.find(l=>l.team!==e.team);if(!i)return null;const s=t.captures.find(l=>l.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=t.fences.find(l=>l.kind==="gate"&&l.passTeam===i.team);if(o&&_s(t,o)){const l=[o.pylonA,o.pylonB].map(c=>t.structures.find(d=>d.id===c)).filter(c=>!!c&&c.grid.cells.some(Boolean));if(l.length){const c=l.sort((g,_)=>Rt(e,g)-Rt(e,_))[0],d=-c.x,f=-c.z,u=Math.hypot(d,f)||1,p=12;return{x:c.x+d/u*p,z:c.z+f/u*p,holdRadius:2.5,siegeId:c.id,aim:fT(c)}}}const a=Na(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function rh(t,e,n,i,s){t.aim={x:t.aim?t.aim.x+(e-t.aim.x)*s:e,z:t.aim?t.aim.z+(n-t.aim.z)*s:n,y:i}}function km(t,e,n){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(t.tick<e.nextThink)return qs(t,e,n,i);e.nextThink=t.tick+Gi[e.kind].thinkTicks;const s=Rt(n,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Gi[e.kind].thinkTicks:0,e.lastX=n.x,e.lastZ=n.z,e.stuckTicks>180){e.stuckTicks=0;const f=t.rng.next()*Math.PI*2;let u={x:at(n.x+Math.sin(f)*30,-190,190),z:at(n.z+Math.cos(f)*30,-190,190)};for(let p=0;p<12&&(Um(t,u,-1)||!Ts(t,n,u));p++){const g=t.rng.next()*Math.PI*2;u={x:at(n.x+Math.sin(g)*30,-190,190),z:at(n.z+Math.cos(g)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:hT(t,n);const r=t.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=JE(t,n,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&t.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],qs(t,e,n,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||Rt(n,e.patrolGoal)<8)&&(e.patrolGoal=Su(t,n)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,qs(t,e,n,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=t.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&dT(t,e,l.id);const u=Rt(n,l)/Mm*(e.kind==="super"?.85:.65),p=l.x+Math.sin(l.heading)*l.speed*u,g=l.z+Math.cos(l.heading)*l.speed*u;return rh(e,p,g,e.aimY,e.aim?.35:1),e.debug.intent=[p,g,e.aimY],qs(t,e,n,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=t.tick+sh(t,n,c),e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=Math.max(e.searchUntilTick,t.tick+sh(t,n,c)),(!e.investigateGoal||Rt(n,e.investigateGoal)<6)&&(e.investigateGoal=aT(t,e.searchCenter))),t.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Su(t,n),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],qs(t,e,n,i)):(rh(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],qs(t,e,n,i))}function pT(t,e){const n=t.awareness.get(e.id);return n?wm(t,e.id).map(i=>n.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function qs(t,e,n,i){const s=mT(t,e,n,i);return e.lastThrottle=s.throttle,s}function mT(t,e,n,i){const s=Gi[e.kind];e.debug.leash=!1;const r=t.tanks.find(S=>S.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,l=ud(n.turret,"gun")===0,c=pT(t,n),d=c.length>1,f=t.threats.get(n.id),u=f!==void 0&&t.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let p=null,g=0;const _=t.mode==="tdm"?t.teamOrders.get(n.team)?.order:void 0,x=(_==="follow"||_==="defend")&&e.mode==="engage"?e.objective:null,m=!!x&&Rt(n,x)>(_==="follow"?20:18);if(e.debug.leash=m,l)p=e.aim??e.investigateGoal??e.patrolGoal,g=1;else if(e.avoidGoal)p=e.avoidGoal,g=.8,Rt(n,p)<3&&(e.avoidGoal=null);else if(m&&x)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,p=x,g=.95;else if(d){if(e.fleeGoal=null,p=null,i.throttle=-.8,r){const S=Hi(eo(n,r)-n.heading);i.turn=Math.abs(S)>1.2?at(S*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,p=Rt(n,e.objective)<=e.objective.holdRadius?null:e.objective,g=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||Rt(n,e.patrolGoal)<8)&&(e.patrolGoal=Su(t,n)),p=e.patrolGoal,g=.85;else if(e.mode==="investigate")e.fleeGoal=null,p=e.investigateGoal,g=.95;else if(e.mode==="reposition")e.fleeGoal=null,p=e.reposition,g=.75,p&&Rt(n,p)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const S=Rt(n,r);if(e.coverStructureId!==null&&!t.structures.some(v=>v.id===e.coverStructureId&&v.grid.cells.some(A=>A))||t.tick>=e.nextCoverSeekTick){const v=uT(t,n,r,s.range,c);e.coverGoal=v?{x:v.x,z:v.z}:null,e.coverStructureId=v?.structureId??null,e.nextCoverSeekTick=t.tick+(u?45:90)}if(u&&S<s.range[1]+20&&(!e.coverGoal||Rt(n,e.coverGoal)>18))p=null,i.throttle=-.8,i.turn=0;else if(S<s.range[0])e.coverGoal=null,p=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&Rt(n,e.coverGoal)<3)p=e.coverGoal,g=0;else if(e.coverGoal)p=e.coverGoal,g=.55;else if(S>s.range[1])e.coverGoal=null,p=r,g=.95;else if(e.coverGoal)p=e.coverGoal,g=.45;else{e.orbitAngle===null&&(e.orbitAngle=eo(r,n)),t.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=t.tick+30);const v=(s.range[0]+s.range[1])/2;p={x:at(r.x+Math.sin(e.orbitAngle)*v,-190,190),z:at(r.z+Math.cos(e.orbitAngle)*v,-190,190)},g=u?.5:.35}}if(p&&oT(t,n,e,p,g,i),l||e.mode==="patrol"&&(i.turretYaw=Math.sin(t.tick*.01+n.id)*.35,!a))return i;if(e.aim){const S=Hi(eo(n,e.aim)-n.heading),M=Hi(S-n.turretYaw);i.turretYaw=Math.abs(M)<.015?0:at(M*3,-1,1);const v=Math.hypot(e.aim.x-n.x,e.aim.z-n.z),A=n.turretPivot.y+fe,R=Math.atan2(e.aim.y-A,v);i.gunPitch=at((R-n.gunPitch)*3,-1,1);const w=s.range[1]+(e.kind==="turret"?0:40),L=!!r&&e.debug.los&&Es(t,[n.x,1.2,n.z],[r.x,1.2,r.z]);let T=!1;if(a&&o){const E=n.x-o.x,z=n.z-o.z,F=Math.hypot(E,z)||1,q=[o.x+E/F*1.2,o.y,o.z+z/F*1.2];T=Es(t,[n.x,1.2,n.z],q)}if((L||T)&&Math.abs(M)<.1&&v<w&&n.cooldown===0){const E=1+v/100+(r?r.speed*Math.abs(Math.sin(r.heading-eo(n,r)))/10:0),z=e.shotsAtContact===0?2:1,F=a?s.err*.2:s.err*E*z;e.debug.err=F,n.turretYaw+=(t.rng.next()-.5)*2*F,i.fire=!0,e.shotsAtContact++,e.lastShotTick=t.tick}}return i}function gT(t=tl){return{state:"dormant",untilTick:t-bm,nextBomb:0,bombsLeft:0}}function xT(t){const e=t.volcano;if(t.sky.volcano&&!(t.tick<t.matchTicks-bm))if(e.state==="dormant")e.state="rumble",e.untilTick=t.tick+600,t.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")t.tick>=e.untilTick&&(e.state="erupt",e.untilTick=t.tick+600,e.bombsLeft=10+Math.floor(t.rng.next()*7),e.nextBomb=t.tick+30,t.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&t.tick>=e.nextBomb){const n=(t.rng.next()-.5)*320,i=(t.rng.next()-.5)*320;t.telegraphs.push({x:n,z:i,impactTick:t.tick+90,radius:Am,kind:"volcano"}),t.events.push({kind:"bombTelegraph",pos:[n,0,i]}),e.bombsLeft--,e.nextBomb=t.tick+45}t.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=t.tick+1200)}else e.state==="cooldown"&&t.tick>=e.untilTick&&(e.state="rumble",e.untilTick=t.tick+600,t.events.push({kind:"volcanoRumble"}))}function _T(t,e,n,i="volcano"){if(i==="volcano"){if(t.lavaPools.push({x:e,z:n,radius:IE+t.rng.next()*2,markerRadius:Am,untilTick:t.tick+zE}),t.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,n+8));t.structures.push(Ot(t.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,n+3.5));t.structures.push(Ot(t.nextId++,"rocks",s,r))}}const oh=3,ah=4,lo={slow:100,missile:250,super:500,bomber:1e3,block:5},Nm=7200,lh=90,vT=4,MT=1200,ST=3e3,ch=280,uh=240,yT=.45,pa=1/60,ma={player:2,light:1,super:6,bomber:5},bi=(t,e,n)=>t<e?e:t>n?n:t,Ar=t=>{const e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]};function yu(t,e,n){const i=bi(t[0]*e[0]+t[1]*e[1]+t[2]*e[2],-1,1),s=Math.acos(i);if(s<=n||s<1e-6)return e;const r=n/s;return Ar([t[0]+(e[0]-t[0])*r,t[1]+(e[1]-t[1])*r,t[2]+(e[2]-t[2])*r])}function Hm(t){const e=t.tanks.filter(n=>n.human&&n.alive);return e.length<=1?e[0]??t.tanks.find(n=>n.human):e[Math.floor(t.rng.next()*e.length)]}function ET(t,e){for(let i=0;i<24;i++){const s=t.rng.next()*Math.PI*2,r=100+t.rng.next()*40,o=bi(e.x+Math.sin(s)*r,-190,190),a=bi(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of t.structures){if(!c.grid.cells.some(u=>u))continue;const d=c.grid.size.x*fe/2+5,f=c.grid.size.z*fe/2+5;if(Math.abs(o-c.x)<d&&Math.abs(a-c.z)<f){l=!1;break}}if(l&&t.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const n=t.rng.next()*Math.PI*2;return{x:Math.sin(n)*170,z:Math.cos(n)*170}}function tr(t,e,n=1,i){const s=Hm(t)??t.tanks[0];let r;if(t.mode==="tdm")r=Dm(t,n);else if(t.ffaEdgeSpawns)r=Im(t);else{const c=ET(t,s);r={...c,heading:Math.atan2(s.x-c.x,s.z-c.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=fd(t.nextId++,e,r.x,r.z,o,n);a.spawnTick=t.tick,t.tanks.push(a);const l=Ml(e);if(l.nextThink=a.id*13%Gi[e].thinkTicks,t.brains.set(a.id,l),e==="slow"){const c=["scanner","mines","shield"][(a.id-1)%3];t.abilities.set(a.id,br(c))}else e==="super"&&t.abilities.set(a.id,br("caltrops"));e==="super"&&(t.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),t.nextSuperVolleyTick=t.tick+480)}function TT(t){const e=t.tanks.filter(s=>!s.human&&s.alive&&t.brains.has(s.id));if(!e.length||e.filter(s=>t.brains.get(s.id).playerTracker).length===1)return;for(const s of e)t.brains.get(s.id).playerTracker=!1;const i=e.find(s=>t.brains.get(s.id).kind==="slow")??e[0];t.brains.get(i.id).playerTracker=!0}function bT(t){const e=[];for(const n of t.tanks){if(!n.alive)continue;const i=t.brains.get(n.id)?.kind;e.push({kind:"tank",id:n.id,weight:n.human?ma.player:i==="super"?ma.super:ma.light,pos:[n.x,1,n.z]})}return t.bomber?.alive&&e.push({kind:"bomber",id:t.bomber.id,weight:ma.bomber,pos:[...t.bomber.pos]}),e}function AT(t,e){const n=e.reduce((s,r)=>s+r.weight,0);let i=t.rng.next()*n;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function md(t,e={}){const n=bT(t);if(!n.length&&!e.target)return;const i=n.filter(m=>m.kind==="tank"&&t.tanks.find(S=>S.id===m.id)?.human===!0),s=i.length?i[Math.floor(t.rng.next()*i.length)]:void 0,r=e.target??(s&&t.rng.next()<.55?s:AT(t,n)),o=t.rng.next()*Math.PI*2,a=e.small?20+t.rng.next()*4:18+t.rng.next()*6,l=e.standOff?e.standOff[0]+t.rng.next()*(e.standOff[1]-e.standOff[0]):205,c=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[bi(c.x+Math.sin(o)*l,-250,250),a,bi(c.z+Math.cos(o)*l,-250,250)],f=e.small?!0:t.rng.next()<.6,u=e.speed??[14,18],p=u[0]+t.rng.next()*(u[1]-u[0]),g=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),_=bi(Math.ceil(g/p*60*1.6)+240,MT,ST),x=t.nextId++;t.missiles.push({id:x,pos:d,dir:Ar([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:p,age:0,maxAge:_,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&t.tanks.find(m=>m.id===r.id)?.human&&t.events.push({kind:"missileLock",id:x,pos:d,targetId:r.id})}function dh(t,e){const n=e.kind==="bomber",i=n?3+Math.floor(t.rng.next()*3):3+Math.floor(t.rng.next()*2);for(let r=0;r<i;r++)md(t,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=n?540+Math.floor(t.rng.next()*300):720+Math.floor(t.rng.next()*360);n?t.nextBomberVolleyTick=t.tick+s:t.nextSuperVolleyTick=t.tick+s,t.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function fh(t,e){return t.tanks.filter(n=>n.alive&&!n.human&&!n.stationary&&t.brains.has(n.id)&&n.team===e).length}function RT(t){if(t.phase!=="play")return;if(t.tick===1){for(let n=0;n<oh;n++)tr(t,"slow",0);for(let n=0;n<ah;n++)tr(t,"slow",1);t.nextSpawnTick=t.tick+90;return}if(t.tick<t.nextSpawnTick)return;let e=!1;fh(t,0)<oh&&t.tick>=t.aiRespawnTick[0]&&(tr(t,"slow",0),t.aiRespawnTick[0]=t.tick+90,e=!0),fh(t,1)<ah&&t.tick>=t.aiRespawnTick[1]&&(tr(t,"slow",1),t.aiRespawnTick[1]=t.tick+90,e=!0),e&&(t.nextSpawnTick=t.tick+90)}function CT(t){if(t.mode==="tdm"){RT(t),ph(t),hh(t),mh(t),gh(t);return}if(t.phase==="play"){let e=t.tanks.filter(o=>o.alive&&t.brains.get(o.id)?.kind==="slow").length;for(;e<vT&&t.tick>=t.nextSpawnTick&&t.tick>=t.aiRespawnTick[1];)tr(t,"slow"),e++,t.nextSpawnTick=t.tick+90;!t.tanks.some(o=>o.alive&&t.brains.get(o.id)?.kind==="super")&&t.tick>=t.nextSuperTick&&(tr(t,"super"),t.nextSuperTick=t.tick+7200+Math.floor(t.rng.next()*3600)),TT(t);const i=t.missiles.filter(o=>o.alive&&o.scale>=1).length;if(t.tick>=t.nextMissileTick&&i<3&&t.missiles.length<12&&(md(t),t.nextMissileTick=t.tick+1500+Math.floor(t.rng.next()*1800)),!t.bomber&&t.tick>=t.nextBomberTick){const o=Hm(t)??t.tanks.find(g=>g.alive)??t.tanks[0],a=o.x,l=o.z,d=Math.hypot(a,l)<1e-6?t.rng.next()*Math.PI*2:Math.atan2(a,l),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,p=o.z-f[2]*205;t.bomber={id:t.nextId++,pos:[u,15,p],dir:f,speed:8,hp:3,alive:!0,nextBomb:t.tick+60,targetId:o.id},t.nextBomberTick=t.tick+Nm,t.nextBomberVolleyTick=t.tick+360,t.events.push({kind:"bomberInbound",pos:[u,15,p]})}const s=t.bomber?.alive?{kind:"bomber",id:t.bomber.id,weight:0,pos:[...t.bomber.pos]}:null;s&&(t.nextBomberVolleyTick>=1e9&&(t.nextBomberVolleyTick=t.tick+360),t.tick>=t.nextBomberVolleyTick&&(t.missiles.length<10?dh(t,s):t.nextBomberVolleyTick=t.tick+120));const r=t.tanks.find(o=>o.alive&&t.brains.get(o.id)?.kind==="super");if(r&&(t.nextSuperVolleyTick>=1e9&&(t.nextSuperVolleyTick=t.tick+480),t.tick>=t.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};t.missiles.length<10?dh(t,o):t.nextSuperVolleyTick=t.tick+120}}ph(t),hh(t),mh(t),gh(t)}function wT(t,e){if(e.targetKind==="bomber"){const i=t.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const n=t.tanks.find(i=>i.id===e.targetId);return n?.alive?[n.x,1,n.z]:null}function Eu(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);const r=bi(((t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2])/s,0,1);return Math.hypot(t[0]-e[0]-i[0]*r,t[1]-e[1]-i[1]*r,t[2]-e[2]-i[2]*r)}function PT(t,e){const n=t.bomber;if(n?.alive&&n.id===e)return[n.pos[0],n.pos[1]-.2,n.pos[2]];const i=t.tanks.find(s=>s.id===e&&s.alive);return i?zr(i,[0,fe,i.turret.size.z/2*fe+.15]):null}function DT(t,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=t.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=t.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=t.tick,e.lastDefenseTick=-9999);return}const n=t.tanks.find(i=>i.id===e.targetId&&i.alive);!n||n.pointDefense!==!0||Math.hypot(n.x-e.pos[0],1-e.pos[1],n.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=n.id,e.interceptTick=t.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=t.tick,e.lastDefenseTick=-9999)}function LT(t,e,n){const s=Math.hypot(e.pos[0]-n[0],e.pos[1]-n[1],e.pos[2]-n[2])/uh,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=Ar([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=c[0]*d*.9,r[1]+=d*.35,r[2]+=c[2]*d*.9}const l=Ar([r[0]-n[0],r[1]-n[1],r[2]-n[2]]);t.defenseShots.push({id:t.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...n],dir:l,speed:uh,life:yT,canHit:a}),t.events.push({kind:"defenseFire",pos:n,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=t.tick+4,e.lastDefenseTick=t.tick}function IT(t,e){if(DT(t,e),e.interceptTick===null||e.interceptorId===null)return;const n=PT(t,e.interceptorId);if(!n){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&t.tick>=e.nextDefenseShotTick){LT(t,e,n);return}t.tick>=e.interceptTick&&(e.alive=!1,t.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),t.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function hh(t){for(const e of t.defenseShots){if(e.life<=0)continue;e.life-=pa;const n=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*pa,e.pos[1]+=e.dir[1]*e.speed*pa,e.pos[2]+=e.dir[2]*e.speed*pa,!e.canHit)continue;const i=t.missiles.find(s=>s.id===e.missileId&&s.alive);i&&Eu(i.pos,n,e.pos)<2.2&&(i.alive=!1,e.life=0,t.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),t.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}t.defenseShots=t.defenseShots.filter(e=>e.life>0),t.missiles=t.missiles.filter(e=>e.alive)}function zT(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of t.structures){if(!l.grid.cells.some(f=>f))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],d=So(l.grid,c,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function ph(t){for(const e of t.missiles){if(!e.alive||(e.age++,IT(t,e),!e.alive))continue;const n=wT(t,e);if(n){const a=Math.hypot(n[0]-e.pos[0],n[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=Ar([n[0]-e.pos[0],0,n[2]-e.pos[2]]);e.dir=yu(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=Ar([n[0]-e.pos[0],n[1]-e.pos[1],n[2]-e.pos[2]]);e.dir=yu(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of t.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,t.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),t.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=zT(t,i,e.pos);if(s){e.alive=!1,t.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of t.tanks)if(a.alive&&Eu([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=t.bomber;if(o?.alive&&Eu(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,t.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),t.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>ch||Math.abs(e.pos[2])>ch)&&(e.alive=!1)}t.missiles=t.missiles.filter(e=>e.alive)}function mh(t){const e=t.bomber;if(!e||!e.alive){e&&!e.alive&&(t.bomber=null),t.bomberAim=null;return}const n=(i,s)=>{t.telegraphs.push({x:i,z:s,impactTick:t.tick+lh,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:t.tick}),t.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=t.tick+wE};if(e.playerControlled){const i=t.bomberCommand??Ni(),s=Math.atan2(e.dir[0],e.dir[2])+bi(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*bi(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(lh/60);t.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&t.tick>=e.nextBomb&&n(t.bomberAim.x,t.bomberAim.z)}else{t.bomberAim=null;const i=t.tanks.find(s=>s.id===e.targetId&&s.alive)??t.tanks.find(s=>s.alive)??t.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=yu(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,t.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of t.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}n(s,r)}}for(const i of t.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,t.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),t.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&t.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(t.bomber=null,t.bomberAim=null)}function gh(t){const e=t.telegraphs.filter(n=>t.tick>=n.impactTick);if(e.length){t.telegraphs=t.telegraphs.filter(n=>t.tick<n.impactTick);for(const n of e){const i=n.kind==="volcano",s=n.kind==="meteor",r=n.kind==="artillery";t.pendingExplosions.push({pos:[n.x,.5,n.z],radius:i||r?n.radius:s?4:n.radius,damage:i?DE:r?LE:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:n.ownerId??null}),(n.kind==="volcano"||n.kind==="meteor")&&_T(t,n.x,n.z,n.kind)}}}const UT={missile:3,supertank:5,bomber:7,artillery:9};function xh(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const _h=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],kT=()=>({n:!1,e:!1,s:!1,w:!1}),NT=t=>(t.n?1:0)+(t.e?1:0)+(t.s?1:0)+(t.w?1:0);function Fm(t=7,e=334542){if(t<2)throw new Error("maze needs at least 2 cells per side");const n=um(e),i=Array.from({length:t*t},kT),s=(l,c)=>c*t+l,r=(l,c)=>l>=0&&c>=0&&l<t&&c<t,o=new Uint8Array(t*t),a=[s(0,0)];for(o[0]=1;a.length;){const l=a[a.length-1],c=l%t,d=Math.floor(l/t),f=_h.filter(g=>r(c+g.dc,d+g.dr)&&!o[s(c+g.dc,d+g.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(n.next()*f.length)],p=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[p][u.to]=!0,o[p]=1,a.push(p)}for(;;){const l=i.findIndex(g=>NT(g)<=1);if(l<0)break;const c=l%t,d=Math.floor(l/t),f=_h.filter(g=>r(c+g.dc,d+g.dr)&&!i[l][g.from]);if(!f.length)break;const u=f[Math.floor(n.next()*f.length)],p=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[p][u.to]=!0}return{n:t,cells:i}}const gd=Fm(7),HT=Fm(7,1217),FT=()=>_m.map(t=>({kind:t.kind,x:t.x,z:t.z})),OT=(t,e,n,i,s,r,o)=>({id:t,ax:e,az:n,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Sl=18,Om=30,yl=gd.n,Bm=yl*Sl/2,BT=yl*Om/2,Gm=(t,e=Sl)=>(t-(yl-1)/2)*e,GT=(t,e=Sl)=>(t+.5-(yl-1)/2)*e,Tu=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],VT=[{side:"w",index:3},{side:"e",index:3}],vh=t=>{const e=gd.n-1;return t.side==="w"?{c:0,r:t.index}:t.side==="e"?{c:e,r:t.index}:t.side==="s"?{c:t.index,r:0}:{c:t.index,r:e}},WT=t=>{const e=Bm+12,n=Gm(t.index);return t.side==="w"?{x:-e,z:n,heading:Math.PI/2}:t.side==="e"?{x:e,z:n,heading:-Math.PI/2}:t.side==="s"?{x:n,z:-e,heading:0}:{x:n,z:e,heading:Math.PI}},XT=Tu.map(WT),Mh=t=>{const e=[],n=(g,_,x)=>{e.push({kind:g,x:_,z:x,indestructible:!0})},i=t==="ffa"?gd:HT,s=i.n,r=t==="ffa"?Sl:Om,o=t==="ffa"?Bm:BT,a=t==="ffa"?"mazeWallX":"mazeWallX30",l=t==="ffa"?"mazeWallZ":"mazeWallZ30",c=g=>Gm(g,r),d=g=>GT(g,r),f=t==="ffa"?Tu:VT,u=new Set(f.map(g=>{const{c:_,r:x}=vh(g);return`${_},${x}`})),p=(g,_)=>u.has(`${g},${_}`);for(let g=0;g<s;g++)for(let _=0;_<s;_++){const x=i.cells[g*s+_];_<s-1&&!x.e&&n(l,d(_),c(g)),g<s-1&&!x.n&&n(a,c(_),d(g)),_===0&&!x.w&&!p(_,g)&&n(l,-o,c(g)),_===s-1&&!x.e&&!p(_,g)&&n(l,o,c(g)),g===0&&!x.s&&!p(_,g)&&n(a,c(_),-o),g===s-1&&!x.n&&!p(_,g)&&n(a,c(_),o)}if(t==="ffa")for(const g of Tu){const{c:_,r:x}=vh(g);if(g.side==="w"||g.side==="e"){const m=g.side==="w"?-1:1,S=c(x);n(a,m*(o+9),S-9),n(a,m*(o+9),S+9),n(l,m*(o+18),S)}else{const m=g.side==="s"?-1:1,S=c(_);n(l,S-9,m*(o+9)),n(l,S+9,m*(o+9)),n(a,S,m*(o+18))}}else for(const g of[-1,1])n(a,g*(o+15),-12),n(a,g*(o+15),12);return e},YT=()=>{const t=[];for(let e=-60;e<=60;e+=30)for(let n=-60;n<=60;n+=30)e===0&&n===0||t.push({kind:"pine",x:e,z:n});for(const e of[-150,150])for(const n of[-150,150])t.push({kind:"pine",x:e,z:n});return t},nl={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...FT(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:YT(),fences:[OT(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},maze:{id:"maze",label:"MAZE",placements:Mh("ffa"),tdmPlacements:Mh("tdm"),fences:[],sky:{storm:!1,meteors:!1,volcano:!1},spawns:XT}},xd=["classic","battleground","maze"],qT=420,KT=9e3;function $T(t){const e=t.sky;if(e.storm&&t.tick>=t.nextStormTick&&t.stormUntil<=t.tick&&(t.stormUntil=t.tick+qT,t.nextStormTick=t.tick+24e3+Math.floor(t.rng.next()*12e3),t.events.push({kind:"ionStorm"})),e.meteors&&t.tick>=t.nextMeteorTick){const n=(t.rng.next()-.5)*300,i=(t.rng.next()-.5)*300;t.telegraphs.push({x:n,z:i,impactTick:t.tick+90,radius:2,kind:"meteor"}),t.events.push({kind:"meteorInbound",pos:[n,0,i]}),t.nextMeteorTick=t.tick+KT+Math.floor(t.rng.next()*3e3)}}const Ha=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],fc=Ha.map(t=>({...t,x:-t.x})),ZT=[{team:0,x:Ha[0].x,z:0,radius:Ha[0].radius,stages:Ha,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:fc[0].x,z:0,radius:fc[0].radius,stages:fc,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],Vm=60,rn=1/Vm,Sh=30,hc=4;function jT(t,e,n,i=3){for(const s of t.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*fe/2+i,o=s.grid.size.z*fe/2+i;if(Math.abs(e-s.x)<r&&Math.abs(n-s.z)<o)return!0}return!1}function JT(t){for(const n of t.bases){const i=n.team===0?-1:1,s=-i,r=n.stages,o=r[0],a=r[r.length-1],l=12,c=36,d=a.x+i*12,f=a.x-i*12;for(let m=-30;m<=30;m+=12)t.structures.push(Ot(t.nextId++,"baseWallZ",d,m));for(const m of[-c,c])for(const S of[6,18])t.structures.push(Ot(t.nextId++,"baseWallX",d+s*S,m));for(const m of[-30,-18,18,30])t.structures.push(Ot(t.nextId++,"baseWallZ",f,m));for(const m of[-l,l])for(const S of[6,18,30,42])t.structures.push(Ot(t.nextId++,"baseWallX",f+s*S,m));const u=o.x-i*16,p=Ot(t.nextId++,"pylon",u,-l),g=Ot(t.nextId++,"pylon",u,l);t.structures.push(p,g),t.fences.push({id:t.nextId++,ax:u,az:-l,bx:u,bz:l,pylonA:p.id,pylonB:g.id,height:3,kind:"gate",charges:300,passTeam:n.team});const _=(m,S,M)=>{const v=t.nextId++,A=xm(v,n.team,S,M,s*Math.PI/2);A.defenseStage=m,A.defenseBaseTeam=n.team,A.dormant=m>0,t.tanks.push(A);const R=Ml("turret");R.nextThink=v*7%Gi.turret.thinkTicks,t.brains.set(v,R)},x=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let m=0;m<x.length;m++)for(const S of x[m])_(m,S.x,S.z);for(let m=0;m<r.length;m++){const S=r[m];if(S.drones<=0)continue;const M=S.x+i*9.5,v=S.z;for(let A=0;A<S.drones;A++){const R=(A+.5)/Math.max(1,S.drones)*Math.PI*2;t.drones.push({id:t.nextId++,team:n.team,baseTeam:n.team,stage:m,x:M+i*Math.sin(R)*.7,y:1.2,z:v+Math.cos(R)*.7,dirX:i*Math.sin(R),dirZ:Math.cos(R),hp:3,alive:!0,active:!1,cooldown:0,angle:R*i,orbitDir:A%2===0?1:-1,targetId:null})}}}}const QT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],e1=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],t1=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],n1=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],i1=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],s1=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],Wm=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],Xm=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],r1=[...Wm,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],o1=[...Xm,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function a1(t,e,n){const i=e==="battleground",s=i&&n==="ffa",r=!i&&n==="ffa",o=e==="classic"&&n==="tdm",a=s?r1:i?Wm:o?i1:r?t1:QT,l=s?o1:i?Xm:o?s1:r?n1:e1,c=i?5:4,d=(f,u,p)=>n!=="ffa"||Lm.every(g=>Math.hypot(f-g.x,u-g.z)>p);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<c;u++){const p=u/c*Math.PI*2;t.mines.push({id:t.nextId++,owner:-1,x:f.x+Math.sin(p)*2.2,z:f.z+Math.cos(p)*2.2,armedTick:0,untilTick:tl+600,armed:!0})}for(const f of l)d(f.x,f.z,28)&&t.caltrops.push({id:t.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:tl+600})}function l1(t){const e=t.bases;for(let n=0;n<28;n++)for(let i=0;i<40;i++){const s=(t.rng.next()*2-1)*185,r=(t.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,l=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<l&&Math.abs(r)<44})&&!t.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!jT(t,s,r,3)){t.structures.push(Ot(t.nextId++,"pine",s,r));break}}}function pc(t,e="classic",n="mines",i="ffa",s={}){const r=nl[e],o=Math.max(60,Math.floor(s.matchTicks??tl)),a=r.spawns??Lm.map(A=>({x:A.x,z:A.z,heading:Math.atan2(-A.x,-A.z)})),l=Math.max(1,Math.min(a.length,Math.floor(s.humanCount??1))),c=l>1,d=i==="tdm"&&e==="classic",f=i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||c),u=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,p=d?u.filter(A=>A.kind==="pine"):u,g=i==="tdm"?ZT.map(A=>({...A})):[],_=g[0],x=a[0],m=_?_.spawnX:f?x.x:0,S=_?_.spawnZ:f?x.z:0,M=_?Math.atan2(_.stages[0].x-_.spawnX,_.stages[0].z-_.spawnZ):f?x.heading:0,v={seed:t,mapId:e,matchTicks:o,spawns:a,teamOrders:new Map,mode:i,tick:0,rng:um(t),arenaHalf:200,ffaEdgeSpawns:f,tanks:Array.from({length:l},(A,R)=>{if(i==="tdm"){if(l===1)return er(0,m,S,M,0,!0);const L=R%2,T=g[L],E=Math.floor(R/2),z=Math.max(-195,Math.min(195,T.spawnX+(L===0?-1:1)*E*5)),F=T.spawnZ+(E===0?0:(E%2===0?1:-1)*Math.ceil(E/2)*5);return er(R,z,F,L===0?Math.PI/2:-Math.PI/2,L,!0)}if(R===0)return er(0,m,S,M,0,!0);const w=a[R];return er(R,w.x,w.z,w.heading,0,!0)}),players:new Map,multiplayer:c,bases:g,structures:p.map((A,R)=>Ot(100+R,A.kind,A.x,A.z,void 0,A.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:l},(A,R)=>[R,br(n)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:d?[]:r.fences.map(A=>({...A})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:gT(o),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:xh(),captures:g.map(A=>({baseTeam:A.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:Nm,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const A of v.tanks)A.human&&v.players.set(A.id,{tankId:A.id,human:!0,score:0,lives:3,streak:0,powerups:A.id===0?v.powerups:xh(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&JT(v),s.denseForest&&e==="classic"&&l1(v),e!=="maze"&&(d||e==="battleground"||i==="ffa"&&f)&&a1(v,e,i),v}function il(t,e){return e==null?!1:t.tanks.find(n=>n.id===e)?.human===!0}function c1(t,e,n){return t.mode==="ffa"?e.id!==n.id:e.team!==n.team}function fr(t,e){return e.human===!0&&t.bomber?.playerControlled===!0&&t.bomber.owner===e.id}function Ym(t,e){return e===0?t.powerups:t.players.get(e)?.powerups}function qm(t,e){return e===0?t.playerStreak:t.players.get(e)?.streak??0}function Km(t,e,n){const i=t.players.get(e);i&&(i.streak=n),e===0&&(t.playerStreak=n)}function u1(t,e){return e===0?t.score:t.players.get(e)?.score??0}function bu(t,e,n){const i=t.players.get(e);i&&(i.score+=n),e===0&&(t.score+=n)}function d1(t,e){return e===0?t.lives:t.players.get(e)?.lives??0}function f1(t,e,n){const i=t.players.get(e);i&&(i.lives=n),e===0&&(t.lives=n)}function h1(t,e){return e===0?t.respawnTick:t.players.get(e)?.respawnTick??0}function Au(t,e,n){const i=t.players.get(e);i&&(i.respawnTick=n),e===0&&(t.respawnTick=n)}function yh(t,e){return e===0?t.nextLifeAt:t.players.get(e)?.nextLifeAt??1e4}function p1(t,e,n){const i=t.players.get(e);i&&(i.nextLifeAt=n),e===0&&(t.nextLifeAt=n)}function Fa(t,e){return e===0?t.artilleryAim:t.players.get(e)?.artilleryAim??null}function sl(t,e,n){const i=t.players.get(e);i&&(i.artilleryAim=n),e===0&&(t.artilleryAim=n)}function Eh(t,e){return e===0?t.artilleryWatchUntil:t.players.get(e)?.artilleryWatchUntil??0}function $m(t,e,n){const i=t.players.get(e);i&&(i.artilleryWatchUntil=n),e===0&&(t.artilleryWatchUntil=n)}function m1(t,e,n,i,s){const r=t.bounds;if(r.r=Math.hypot(e.size.x*fe/2,e.size.y*fe/2,e.size.z*fe/2)+fe/2,r.cy=e.size.y*fe/2,s)r.cx=s.x,r.cz=s.z;else if(i==="turret"&&n){const o=zr(n,[0,0,0]);r.cx=o[0],r.cy=o[1],r.cz=o[2]}else r.cx=n.x,r.cz=n.z}const Th=new WeakMap;function _d(t){const e=Th.get(t);if(e&&e.tick===t.tick&&e.structureCount===t.structures.length)return e.ctxs;const n=e?.ctxs??[];let i=0;const s=(r,o,a,l)=>{let c=n[i];c||(c={g:r,bounds:{cx:0,cy:0,cz:0,r:0}},n[i]=c),c.g=r,c.tank=o,c.part=a,c.structure=l,m1(c,r,o,a,l),i++};for(const r of t.structures)s(r.grid,void 0,void 0,r);for(const r of t.tanks)r.alive&&(s(r.hull,r,"hull"),s(r.turret,r,"turret"));return n.length=i,Th.set(t,{tick:t.tick,structureCount:t.structures.length,ctxs:n}),n}function g1(t,e,n,i,s,r,o){const a=i-t,l=s-e,c=r-n,d=t-o.cx,f=e-o.cy,u=n-o.cz,p=a*a+l*l+c*c;let g=p>1e-9?-(d*a+f*l+u*c)/p:0;g=g<0?0:g>1?1:g;const _=d+a*g,x=f+l*g,m=u+c*g;return _*_+x*x+m*m<=o.r*o.r}function x1(t,e){return[(e[0]-t.size.x/2+.5)*fe,(e[1]+.5)*fe,(e[2]-t.size.z/2+.5)*fe]}function Io(t,e){const n=x1(t.g,e);return t.structure?[t.structure.x+n[0],n[1],t.structure.z+n[2]]:t.part==="turret"?zr(t.tank,n):pm(t.tank,n)}const to=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],Zm=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Oa=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],_1=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);function vd(t,e,n,i,s,r="shell"){const o=Gt(e.g,n[0],n[1],n[2]);if(!o)return;const a=Io(e,n);ys(e.g,n[0],n[1],n[2],null),i.set(e.g,e),e.tank&&(t.lastHitSource.set(e.tank.id,r),s!==null?(t.threats.set(e.tank.id,{tick:t.tick,from:s}),t.lastHitBy.set(e.tank.id,s),hd(t,e.tank.id,s)):t.lastHitBy.set(e.tank.id,null)),t.events.push({kind:"blockDestroyed",pos:a,by:s}),o.type==="ammo"&&t.pendingExplosions.push({pos:a,radius:ym,damage:Em,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[n[0]+l[0],n[1]+l[1],n[2]+l[2]],d=Gt(e.g,c[0],c[1],c[2]);d&&(d.hp-=RE*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),d.hp<=0&&vd(t,e,c,i,s,r))}}function zo(t,e,n,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&fr(t,e.tank))return;const a=Gt(e.g,n[0],n[1],n[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),e.tank&&(t.lastHitSource.set(e.tank.id,o),r!==null?(t.threats.set(e.tank.id,{tick:t.tick,from:r}),t.lastHitBy.set(e.tank.id,r),hd(t,e.tank.id,r)):t.lastHitBy.set(e.tank.id,null)),a.hp<=0&&vd(t,e,n,s,r,o))}function bh(t,e,n,i,s,r,o){const a=n-t,l=i-e,c=a*a+l*l,d=c>1e-9?Math.max(0,Math.min(1,((s-t)*a+(r-e)*l)/c)):1,f=t+a*d,u=e+l*d;return Math.hypot(s-f,r-u)<=o}function v1(t,e){const n=Mm*rn,i=_d(t);for(const r of t.shells){if(!r.alive||r.spawnedTick===t.tick)continue;let o=1/0,a=null;for(const g of t.fences){if(!_s(t,g)||g.owner===r.owner||g.passTeam!==void 0&&t.tanks.find(m=>m.id===r.owner)?.team===g.passTeam)continue;const _=qE(g,r.pos,r.dir,n);_!==null&&_<o&&(o=_,a=g)}const l=r.pos[0]+r.dir[0]*n,c=r.pos[2]+r.dir[2]*n;let d=!1;if(r.pos[1]<1.5)for(let g=0;g<t.mines.length;g++){const _=t.mines[g];if(bh(r.pos[0],r.pos[2],l,c,_.x,_.z,.85)){t.mines.splice(g,1),t.pendingExplosions.push({pos:[_.x,.4,_.z],radius:am,damage:lm,source:"mine",by:_.owner<0?null:_.owner}),r.alive=!1,t.events.push({kind:"shellImpact",pos:[_.x,.4,_.z]}),d=!0;break}}if(!d&&r.pos[1]<.9)for(let g=0;g<t.caltrops.length;g++){const _=t.caltrops[g];if(bh(r.pos[0],r.pos[2],l,c,_.x,_.z,_.radius)){t.caltrops.splice(g,1),t.pendingExplosions.push({pos:[_.x,.4,_.z],radius:3,damage:6,source:"caltrops",by:_.owner<0?null:_.owner}),r.alive=!1,t.events.push({kind:"shellImpact",pos:[_.x,.4,_.z]}),d=!0;break}}if(d)continue;const f=[],u=r.pos[1]+r.dir[1]*n;for(const g of i){if(g.tank&&g.tank.id===r.owner||g.bounds&&!g1(r.pos[0],r.pos[1],r.pos[2],l,u,c,g.bounds))continue;let _,x;if(g.structure)_=[r.pos[0]-g.structure.x,r.pos[1],r.pos[2]-g.structure.z],x=r.dir;else{const m=g.part==="turret"?mm:vl;_=m(g.tank,r.pos),x=Zm(m(g.tank,to(r.pos,r.dir)),_)}for(const m of So(g.g,_,x,n))f.push({t:m.t,ctx:g,cell:m.cell})}if(f.sort((g,_)=>g.t-_.t),o!==1/0&&a&&(!f.length||o<=f[0].t)&&a){r.pos=to(r.pos,Oa(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,t.events.push({kind:"shellImpact",pos:[...r.pos]});continue}for(const g of f){if(!r.alive||a&&_s(t,a)&&g.t>=o)break;const _=Gt(g.ctx.g,g.cell[0],g.cell[1],g.cell[2]);if(!_)continue;const x=Io(g.ctx,g.cell);if(g.ctx.tank&&(t.lastHitBy.set(g.ctx.tank.id,r.owner),t.lastHitSource.set(g.ctx.tank.id,"shell")),g.ctx.structure?.indestructible){r.alive=!1,t.events.push({kind:"shellImpact",pos:x});break}const m=PE[_.type];if(r.budget<m){zo(t,g.ctx,g.cell,1,e,r.owner),r.alive=!1,t.events.push({kind:"shellImpact",pos:x});break}r.budget-=m,vd(t,g.ctx,g.cell,e,r.owner)}if(r.alive){if(o!==1/0&&a&&_s(t,a)&&o<n){r.pos=to(r.pos,Oa(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,t.events.push({kind:"shellImpact",pos:[...r.pos]});continue}r.pos=to(r.pos,Oa(r.dir,n)),r.pos[1]<0?(r.alive=!1,t.events.push({kind:"shellImpact",pos:[r.pos[0],0,r.pos[2]]})):(Math.abs(r.pos[0])>t.arenaHalf||Math.abs(r.pos[2])>t.arenaHalf)&&(r.alive=!1)}}let s=0;for(const r of t.shells)r.alive&&(t.shells[s++]=r);t.shells.length=s}function M1(t,e){const n=_d(t);for(;t.pendingExplosions.length;){const i=t.pendingExplosions.shift();t.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of n)if(!(s.tank&&!s.tank.alive)){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Gt(s.g,a,o,r))continue;const l=[a,o,r];_1(Io(s,l),i.pos)<=i.radius&&zo(t,s,l,i.damage,e,i.by??null,i.source)}}}}function co(t,e,n,i){if(!n.length)return;const s=n.map(a=>Io(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:t.nextId++,pos:r,vel:[(t.rng.next()-.5)*3,2+t.rng.next()*2,(t.rng.next()-.5)*3],angle:0,spin:(t.rng.next()-.5)*6,settleTick:t.tick+CE,cells:n.map((a,l)=>({off:Zm(s[l],r),type:i[l]??"hull"}))};t.chunks.push(o),t.events.push({kind:"chunkDetached",id:o.id})}function S1(t,e){const n=new Set,i=_d(t);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),n.has(s))continue;n.add(s);const o=r.structure?"structure":r.part,a=[],l=vm(s,o);if(l.length===0){const c=Ua(s,[],a,ka);if(co(t,r,c,a),r.tank&&r.part==="hull"){r.tank.alive=!1;const d=t.lastHitBy.get(r.tank.id)??null,f=d===null?void 0:t.tanks.find(p=>p.id===d);if(t.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:d,cause:"core",source:t.lastHitSource.get(r.tank.id)??"shell"}),t.mode==="tdm"&&f&&f.team!==r.tank.team&&(t.teamScores[f.team]+=1),d!==null&&il(t,d)&&f&&c1(t,f,r.tank)&&(t0(t,d),!r.tank.human)){const p=t.brains.get(r.tank.id);bu(t,d,p?.kind==="super"?lo.super:lo.slow)}r.tank.human?i0(t,r.tank):n0(t,r.tank);const u=i.find(p=>p.tank===r.tank&&p.part==="turret");if(u&&!n.has(u.g)){n.add(u.g);const p=[],g=Ua(u.g,[],p,ka);co(t,u,g,p)}}}else{const c=Ua(s,l,a,ka);c.length&&co(t,r,c,a)}}}function y1(t,e){for(const n of t.tanks)if(n.alive){if(n.selfDestructTick===null){if(ud(n.turret,"gun")>0)continue;n.selfDestructTick=t.tick+Rm,t.events.push({kind:"selfDestructArmed",id:n.id,pos:[n.x,1,n.z],seconds:10});continue}if(!(t.tick<n.selfDestructTick)){t.pendingExplosions.push({pos:[n.x,.6,n.z],radius:NE,damage:HE,source:"selfDestruct"});for(const[i,s]of[[n.hull,"hull"],[n.turret,"turret"]]){const r={g:i,tank:n,part:s},o=[],a=Ua(i,[],o,ka);co(t,r,a,o),e.set(i,r)}n.alive=!1,t.events.push({kind:"tankKilled",id:n.id,pos:[n.x,1,n.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),n.human?i0(t,n):n0(t,n)}}}function E1(t){let e=0,n=!1;for(let i=0;i<t.chunks.length;i++){const s=t.chunks[i];if(s.vel[1]-=9.8*rn,s.pos=to(s.pos,Oa(s.vel,rn)),s.angle+=s.spin*rn,s.pos[1]>.2&&t.tick<s.settleTick){t.chunks[e++]=s;continue}n=!0;for(const r of s.cells)t.rubble.push({x:s.pos[0]+r.off[0],z:s.pos[2]+r.off[2],type:r.type,born:t.tick})}if(n){for(t.chunks.length=e;t.rubble.length>Tm;)t.rubble.shift();t.rubbleRev++,t.events.push({kind:"rubbleChanged"})}}function jm(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="mines"||n.charges<=0||t.tick<n.cooldownUntil||t.mines.filter(s=>s.owner>=0).length>=12)return;n.charges--,n.cooldownUntil=t.tick+om;const i=2.6;t.mines.push({id:t.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:t.tick+Ay,untilTick:t.tick+Ry,armed:!1})}function T1(t){if(t.tick%60===0)for(const e of t.tanks){if(e.human||!e.alive)continue;const n=t.abilities.get(e.id);if(!n||n.charges<=0||t.tick<n.cooldownUntil||n.id!=="mines"&&n.id!=="caltrops"&&n.id!=="scanner"&&n.id!=="shield")continue;const i=t.brains.get(e.id);if(!i)continue;if(n.id==="scanner"){if(t.structures.some(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||t.tick%600!==0)continue;Qm(t,e);continue}if(i.targetId===null)continue;const s=t.tanks.find(l=>l.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=t.threats.get(e.id),a=o!==void 0&&t.tick-o.tick<120;if(n.id==="shield"){if(!a&&i.mode!=="engage")continue;e0(t,e)}else if(n.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;Jm(t,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;jm(t,e)}}}function Jm(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="caltrops"||n.charges<=0||t.tick<n.cooldownUntil||t.caltrops.length>=10)return;n.charges--,n.cooldownUntil=t.tick+cm;const i=4.2;t.caltrops.push({id:t.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:Py,untilTick:t.tick+Dy})}function Qm(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="scanner"||n.charges<=0||t.tick<n.cooldownUntil||t.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;n.charges--,n.cooldownUntil=t.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=Ot(t.nextId++,"beacon",r,o,e.id);a.untilTick=t.tick+ky,t.structures.push(a),t.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function e0(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="shield"||n.charges<=0||t.tick<n.cooldownUntil)return;n.charges--,n.cooldownUntil=t.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*Yf)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*Yf)),o=Gy/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+l)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-l));t.fences.push({id:t.nextId++,ax:c,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:Vy,owner:e.id,kind:"shield",charges:Oy,untilTick:t.tick+By})}function ga(t,e,n){const i=Ym(t,e);if(!i||i[n])return;const s=qm(t,e);s===UT[n]&&(n==="artillery"&&t.artilleryUsed||(i[n]=!0,t.events.push({kind:"powerupEarned",powerup:n,streak:s,owner:e})))}function t0(t,e){const n=t.players.get(e);n&&(n.kills++,Km(t,e,qm(t,e)+1),ga(t,e,"missile"),ga(t,e,"supertank"),ga(t,e,"bomber"),ga(t,e,"artillery"))}function n0(t,e){e.team<0||e.team>1||e.stationary||t.brains.get(e.id)?.kind==="slow"&&(t.aiDeaths[e.team]++,t.aiRespawnTick[e.team]=Math.max(t.aiRespawnTick[e.team],t.tick+vu(t.aiDeaths[e.team])))}function i0(t,e){const n=t.players.get(e.id);if(!n)return;if(n.deaths++,Km(t,e.id,0),sl(t,e.id,null),$m(t,e.id,0),t.mode==="tdm"||t.multiplayer){Au(t,e.id,t.tick+vu(n.deaths));return}const i=d1(t,e.id)-1;f1(t,e.id,i),i<=0?t.phase="over":Au(t,e.id,t.tick+vu(n.deaths))}function b1(t,e,n){const i=Ym(t,e.id);if(!i||!i[n]||!e.alive)return!1;if(n==="artillery")return t.artilleryUsed||Fa(t,e.id)?!1:(t.artilleryUsed=!0,i.artillery=!1,sl(t,e.id,{x:e.x,z:e.z}),t.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=t.tanks.filter(o=>o.alive&&o.id!==e.id&&(t.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(n==="missile"){if(!r)return!1;md(t,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(n==="supertank"){const o=fd(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=t.tanks.findIndex(l=>l.id===e.id);a>=0&&(t.tanks[a]=o),t.abilities.set(e.id,br(t.abilities.get(e.id)?.id??"mines"))}else{if(t.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),l=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));t.bomber={id:t.nextId++,pos:[a,22,l],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:t.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:t.tick+1500}}return i[n]=!1,t.events.push({kind:"powerupUsed",powerup:n,owner:e.id}),!0}function A1(t,e,n,i){const s=t.arenaHalf-(xs+yo),r=Math.max(-s,Math.min(s,n)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<dc;a++){const l=a/dc*Math.PI*2,c=r+Math.sin(l)*xs,d=o+Math.cos(l)*xs;t.telegraphs.push({x:c,z:d,impactTick:t.tick+$f+a*Zf,radius:yo,kind:"artillery",ownerId:e}),t.events.push({kind:"bombTelegraph",pos:[c,0,d]})}$m(t,e,t.tick+$f+Zf*(dc-1)+30),t.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function R1(t,e){if(!t.caltrops.length)return;const n=t.tick%30===0;for(const s of t.caltrops){if(t.tick>=s.untilTick)continue;const r=t.tanks.find(o=>o.id===s.owner);for(const o of t.tanks){if(!o.alive||Math.hypot(o.x-s.x,o.z-s.z)>s.radius||t.mode==="tdm"&&r&&o.team===r.team||(o.speed*=zy,!n))continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let d=0;d<o.hull.size.x;d++)Gt(o.hull,d,c,l)?.type==="tread"&&a.push([d,c,l]);if(a.length)for(let l=0;l<Iy&&a.length;l++){const c=a.splice(Math.floor(t.rng.next()*a.length),1)[0];zo(t,{g:o.hull,tank:o,part:"hull"},c,Ly,e,s.owner<0?null:s.owner,"caltrops")}}}let i=0;for(const s of t.caltrops)t.tick<s.untilTick&&(t.caltrops[i++]=s);t.caltrops.length=i}function C1(t){let e=0;for(const n of t.mines){if(t.tick>=n.untilTick)continue;!n.armed&&t.tick>=n.armedTick&&(n.armed=!0);let i=!1;if(n.armed){const s=t.tanks.find(r=>r.id===n.owner);for(const r of t.tanks)if(!(!r.alive||r.id===n.owner||!ls(t,r))&&!(t.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-n.x,r.z-n.z)<=Cy){i=!0;break}}i?t.pendingExplosions.push({pos:[n.x,.4,n.z],radius:am,damage:lm,source:"mine",by:n.owner<0?null:n.owner}):t.mines[e++]=n}t.mines.length=e}function w1(t){let e=0;for(const n of[t.hull,t.turret])for(const i of n.cells){if(e>=hc)break;if(!i)continue;const s=_l[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<hc){const n=[[t.hull,t.hullBlueprint],[t.turret,t.turretBlueprint]];for(const[i,s]of n)for(let r=0;r<i.cells.length&&e<hc;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(t.systems=void 0)}function P1(t){if(t.tick%30===0)for(const e of t.bases)for(const n of t.tanks)!n.alive||n.team!==e.team||fr(t,n)||Math.hypot(n.x-e.repairX,n.z-e.repairZ)>e.repairRadius||w1(n);for(const e of t.bases){const n=t.captures.find(o=>o.baseTeam===e.team);if(!n||n.stage>=e.stages.length)continue;const i=e.stages[n.stage];let s=0,r=0;for(const o of t.tanks)o.alive&&(fr(t,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(n.attackers=s,n.defenders=r,s>0&&r===0?n.progress+=rn/Sh*(1+.7*(s-1)):r>0&&(n.progress-=rn/(Sh*2)),n.progress=Math.max(0,Math.min(1,n.progress)),n.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(n.stage+=1,n.progress=0,t.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:n.stage,stages:e.stages.length}),n.stage>=e.stages.length&&(t.matchWinner=o,t.phase="over",t.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):n.progress=0}}}function D1(t,e){const n=t.droneShots;let i=0;for(let r=0;r<n.length;r++){const o=n[r];if(o.life-=1,o.pos[0]+=o.dir[0]*o.speed/60,o.pos[1]+=o.dir[1]*o.speed/60,o.pos[2]+=o.dir[2]*o.speed/60,o.life<=0)continue;let a=!1;for(const l of t.tanks){if(!l.alive||l.team===o.team||fr(t,l)||Math.hypot(l.x-o.pos[0],1-o.pos[1],l.z-o.pos[2])>1.8)continue;const c={g:l.hull,tank:l,part:"hull"},d=[];for(let f=0;f<l.hull.size.z;f++)for(let u=0;u<l.hull.size.y;u++)for(let p=0;p<l.hull.size.x;p++)Gt(l.hull,p,u,f)&&d.push([p,u,f]);if(d.length){const f=d[Math.floor(t.rng.next()*d.length)];zo(t,c,f,2,e,null,"drone")}t.events.push({kind:"explosion",pos:[...o.pos],radius:.5,damage:0,source:"airburst"}),a=!0;break}a||(n[i++]=o)}n.length=i;for(const r of t.drones)if(r.alive){for(const o of t.shells)if(o.alive&&!(Math.hypot(o.pos[0]-r.x,o.pos[1]-r.y,o.pos[2]-r.z)>2.4)){if(o.alive=!1,r.hp-=1,r.hp<=0){r.alive=!1;const a=t.tanks.find(l=>l.id===o.owner);a&&a.team!==r.team&&(t.teamScores[a.team]+=1),o.owner!==void 0&&il(t,o.owner)&&a&&a.team!==r.team&&t0(t,o.owner),t.events.push({kind:"droneKilled",id:r.id,team:r.team,by:o.owner,pos:[r.x,r.y,r.z]}),t.events.push({kind:"explosion",pos:[r.x,r.y,r.z],radius:2,damage:0,source:"airburst"})}break}}for(const r of t.drones){if(!r.alive)continue;const o=t.bases.find(M=>M.team===r.baseTeam),a=t.captures.find(M=>M.baseTeam===r.baseTeam);if(!o||!a)continue;if(!r.active){if(a.stage<r.stage||!o.stages[r.stage]||!t.tanks.some(A=>A.alive&&A.team!==r.baseTeam&&!fr(t,A)&&Math.hypot(A.x-o.x,A.z-o.z)<=62))continue;r.active=!0,r.cooldown=t.tick+30,t.events.push({kind:"droneLaunched",id:r.id,team:r.team,pos:[r.x,r.y,r.z]})}let l=null,c=25;for(const M of t.tanks){if(!M.alive||M.team===r.baseTeam||!ls(t,M)||fr(t,M))continue;const v=Math.hypot(M.x-r.x,M.z-r.z);v>=c||Es(t,[r.x,r.y,r.z],[M.x,1.2,M.z])&&(c=v,l=M)}r.targetId=l?.id??null,r.angle+=r.orbitDir*.45/60;const d=o.stages[Math.min(r.stage,o.stages.length-1)],f=l??d,u=l?26:16,p=f.x+Math.sin(r.angle)*u,g=f.z+Math.cos(r.angle)*u,_=p-r.x,x=g-r.z,m=Math.hypot(_,x),S=Math.min(m,14/60);if(m>1e-6&&(r.dirX=_/m,r.dirZ=x/m,r.x+=r.dirX*S,r.z+=r.dirZ*S),r.x=Math.max(-190,Math.min(190,r.x)),r.z=Math.max(-190,Math.min(190,r.z)),r.y+=((l?9:8)-r.y)*.05,l&&t.tick>=r.cooldown&&c<=25){const M=Math.hypot(l.x-r.x,1.2-r.y,l.z-r.z)||1;t.droneShots.push({id:t.nextId++,droneId:r.id,team:r.team,pos:[r.x,r.y,r.z],dir:[(l.x-r.x)/M,(1.2-r.y)/M,(l.z-r.z)/M],speed:60,life:90}),r.cooldown=t.tick+90+Math.floor(t.rng.next()*60)}}let s=0;for(const r of t.drones)r.alive&&(t.drones[s++]=r);t.drones.length=s}function s0(t){return t.kind==="baseWallX"||t.kind==="baseWallZ"}function Ah(t){return Math.max(t.hull.size.x,t.hull.size.z)*fe*.45}function L1(t){for(let e=0;e<t.tanks.length;e++){const n=t.tanks[e];if(n.alive)for(let i=e+1;i<t.tanks.length;i++){const s=t.tanks[i];if(!s.alive||n.stationary&&s.stationary)continue;const r=Ah(n),o=Ah(s),a=r+o;let l=s.x-n.x,c=s.z-n.z,d=Math.hypot(l,c);if(d>=a)continue;if(d<1e-5){const x=(n.id*37+s.id*91)%360*(Math.PI/180);l=Math.sin(x),c=Math.cos(x),d=1}const f=l/d,u=c/d,p=a-d,g=n.stationary?0:s.stationary?1:.5,_=s.stationary?0:n.stationary?1:.5;n.x=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,n.x-f*p*g)),n.z=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,n.z-u*p*g)),s.x=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,s.x+f*p*_)),s.z=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,s.z+u*p*_))}}}function I1(t,e){const n=e.hull.size.x*fe/2,i=e.hull.size.z*fe/2,s=Math.hypot(n,i)*.9,r=fe/2,o=e.hull.size.y*fe,a=Math.sin(e.heading),l=Math.cos(e.heading);for(let c=0;c<6;c++){let d=0,f=0,u=0;for(const g of t.structures){if(!s0(g)&&!g.indestructible||!g.grid.cells.some(A=>A))continue;const _=g.grid.size.x*fe/2,x=g.grid.size.z*fe/2;if(e.x<g.x-_-s||e.x>g.x+_+s||e.z<g.z-x-s||e.z>g.z+x+s)continue;const m=Math.max(0,Math.floor((e.x-s-g.x)/fe+g.grid.size.x/2)),S=Math.min(g.grid.size.x-1,Math.floor((e.x+s-g.x)/fe+g.grid.size.x/2)),M=Math.max(0,Math.floor((e.z-s-g.z)/fe+g.grid.size.z/2)),v=Math.min(g.grid.size.z-1,Math.floor((e.z+s-g.z)/fe+g.grid.size.z/2));for(let A=M;A<=v;A++)for(let R=m;R<=S;R++){let w=!1;for(let P=0;P<g.grid.size.y&&P*fe<o;P++)if(Gt(g.grid,R,P,A)){w=!0;break}if(!w)continue;const L=g.x+(R-g.grid.size.x/2+.5)*fe,T=g.z+(A-g.grid.size.z/2+.5)*fe,E=Math.max(L-r,Math.min(e.x,L+r)),z=Math.max(T-r,Math.min(e.z,T+r)),F=e.x-E,q=e.z-z,K=Math.hypot(F,q);if(K>=s)continue;let Q,$,U;if(K>1e-6)Q=F/K,$=q/K,U=s-K;else{const P=r+s-Math.abs(e.x-L),O=r+s-Math.abs(e.z-T);P<O?(Q=e.x>=L?1:-1,$=0,U=P):(Q=0,$=e.z>=T?1:-1,U=O)}U>d&&(d=U,f=Q,u=$)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+l*u<-.995&&(e.speed*=.5)}}function r0(t,e=[]){if(t.events.length=0,t.phase==="over")return;t.tick+=1;const n=new Map;if(t.mode==="tdm")for(const s of t.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(t.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:t.tick}),t.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(t.phase==="play")for(let s=0;s<t.tanks.length;s++){const r=t.tanks[s];if(!r.human||r.alive)continue;const o=h1(t,r.id);if(o<=0||t.tick<o)continue;const a=e[r.id];if(t.mode!=="tdm"&&!a?.firePressed)continue;let l,c,d;if(t.mode==="tdm"){const u=Dm(t,r.team);l=u.x,c=u.z,d=u.heading}else if(t.ffaEdgeSpawns){const u=Im(t);l=u.x,c=u.z,d=u.heading}else{const u=t.rng.next()*Math.PI*2;l=Math.sin(u)*120,c=Math.cos(u)*120,d=t.rng.next()*Math.PI*2}const f=er(r.id,l,c,d,r.team,!0);f.spawnTick=t.tick,t.tanks[s]=f,t.abilities.set(r.id,br(t.abilities.get(r.id)?.id??"mines")),Au(t,r.id,0)}if(t.mode==="tdm")for(const s of t.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=t.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=t.tick+90)}for(const s of t.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=t.bomber?.playerControlled===!0&&t.bomber.owner===s.id,a=Fa(t,s.id)!==null||t.tick<Eh(t,s.id);r?.powerup&&!o&&!a&&b1(t,s,r.powerup)}for(const s of t.tanks){if(!s.human)continue;const r=Fa(t,s.id);if(!r)continue;const o=e[s.id]??Ni();if(!s.alive||o.artilleryCancel){sl(t,s.id,null);continue}if(o.artilleryAim){const a=t.arenaHalf-(xs+yo);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(A1(t,s.id,r.x,r.z),sl(t,s.id,null))}const i=t.bomber?.playerControlled===!0?t.bomber.owner:void 0;t.bomberCommand=i!==void 0?e[i]??Ni():null;for(let s=0;s<t.tanks.length;s++){const r=t.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&t.tick<r.warmupUntil)continue;const o=t.brains.get(r.id),a=t.bomber?.playerControlled===!0&&t.bomber.owner===r.id,l=Fa(t,r.id)!==null||t.tick<Eh(t,r.id),c=r.human?a||l?Ni():e[r.id]??Ni():o?km(t,o,r):Ni();if(r.human&&c.selfDestruct&&r.selfDestructTick===null&&el(r).drive<=0&&(r.selfDestructTick=t.tick+Rm,t.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),c.deployPressed){const d=t.abilities.get(r.id);d?.id==="caltrops"?Jm(t,r):d?.id==="scanner"?Qm(t,r):d?.id==="shield"?e0(t,r):jm(t,r)}if(gm(r,c,rn,t.arenaHalf),r.cooldown=Math.max(0,r.cooldown-rn),c.fire&&r.cooldown===0&&vm(r.turret,"turret").length>0){const d=c.aimDir??_u(r),f=zr(r,[0,fe,r.turret.size.z/2*fe+.15]);t.shells.push({id:t.nextId++,owner:r.id,pos:f,dir:d,budget:AE,alive:!0,spawnedTick:t.tick});const u=t.brains.get(r.id)?.kind,p=u?Gi[u].cooldown:null,g=Jy(el(r).weapon);r.cooldown=(p?p[0]+t.rng.next()*(p[1]-p[0]):Sm)*g*r.stats.fireRateMul,t.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if(v1(t,n),CT(t),xT(t),$T(t),T1(t),C1(t),t.tick%600===0){for(const s of t.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){t.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}M1(t,n),L1(t);for(const s of t.tanks)s.alive&&I1(t,s);for(const s of t.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*fe/2,o=s.hull.size.z*fe/2,a=Math.hypot(r,o)+fe,l=s.hull.size.y*fe;for(const c of t.structures){if(s0(c)||c.indestructible)continue;const d=c.grid.size.x*fe/2+a,f=c.grid.size.z*fe/2+a;if(Math.abs(s.x-c.x)>d||Math.abs(s.z-c.z)>f)continue;const u=s.x-c.x,p=s.z-c.z,g=Math.max(0,Math.floor((u-a)/fe+c.grid.size.x/2)),_=Math.min(c.grid.size.x-1,Math.ceil((u+a)/fe+c.grid.size.x/2)),x=Math.max(0,Math.floor((p-a)/fe+c.grid.size.z/2)),m=Math.min(c.grid.size.z-1,Math.ceil((p+a)/fe+c.grid.size.z/2)),S=[];for(let R=x;R<=m;R++)for(let w=g;w<=_;w++)for(let L=0;L<c.grid.size.y&&!(L*fe>=l);L++){if(!Gt(c.grid,w,L,R))continue;const T=c.x+(w-c.grid.size.x/2+.5)*fe,E=c.z+(R-c.grid.size.z/2+.5)*fe,z=vl(s,[T,0,E]);Math.abs(z[0])<=r+fe*.5&&Math.abs(z[2])<=o+fe*.5&&S.push([w,L,R])}if(!S.length)continue;const M={g:c.grid,structure:c},v=[],A=[];for(const R of S){const w=Gt(c.grid,R[0],R[1],R[2]);w?.type==="ammo"?t.pendingExplosions.push({pos:Io(M,R),radius:ym,damage:Em,source:"ammo",by:s.id}):(A.push(R),v.push(w?.type??"hull")),ys(c.grid,R[0],R[1],R[2],null)}n.set(c.grid,M),co(t,M,A,v),s.speed*=.85}for(const c of t.fences){if(!_s(t,c)||c.owner===s.id||c.passTeam!==void 0&&s.team===c.passTeam)continue;const d=KE(c,s.x,s.z,s.hull.size.z*fe/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(t.tick%30===0){for(const r of t.lavaPools)if(!(t.tick>=r.untilTick))for(const o of t.tanks){if(!o.alive||Math.hypot(o.x-r.x,o.z-r.z)>r.radius)continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let d=0;d<o.hull.size.x;d++)Gt(o.hull,d,c,l)&&a.push([d,c,l]);if(a.length)for(let l=0;l<kE&&a.length;l++){const c=a.splice(Math.floor(t.rng.next()*a.length),1)[0];zo(t,{g:o.hull,tank:o,part:"hull"},c,UE,n,null,"volcano")}}let s=0;for(const r of t.lavaPools)t.tick<r.untilTick&&(t.lavaPools[s++]=r);t.lavaPools.length=s}R1(t,n),D1(t,n),S1(t,n),y1(t,n),E1(t),Pm(t),t.mode==="tdm"&&P1(t);for(const s of t.events)s.kind==="blockDestroyed"&&s.by!==null&&il(t,s.by)?bu(t,s.by,lo.block):s.kind==="kill"&&s.by!==null&&il(t,s.by)&&bu(t,s.by,s.what==="bomber"?lo.bomber:lo.missile);for(const s of t.tanks)if(s.human)for(;u1(t,s.id)>=yh(t,s.id);){const r=t.players.get(s.id);r&&r.lives++,s.id===0&&t.lives++,p1(t,s.id,yh(t,s.id)+1e4)}for(;t.rubble.length>Tm;)t.rubble.shift(),t.rubbleRev++;t.phase==="play"&&t.tick>=t.matchTicks&&(t.phase="over",t.events.push({kind:"matchEnd"}))}const z1=5;function U1(t){const e=t.toUpperCase();let n=2166136261;for(let i=0;i<e.length;i++)n^=e.charCodeAt(i),n=Math.imul(n,16777619);return n>>>0||42}const HA=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],k1=["missile","supertank","bomber","artillery"];function xa(t){return typeof t!="number"||!Number.isFinite(t)?0:Math.max(-1,Math.min(1,t))}function Qi(t){return t===!0}function FA(t){const e=k1.includes(t.powerup)?t.powerup:void 0,n=t.artilleryAim,i=n&&Number.isFinite(n.x)&&Number.isFinite(n.z)?{x:n.x,z:n.z}:void 0,s=t.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:xa(t.throttle),turn:xa(t.turn),turretYaw:xa(t.turretYaw),gunPitch:xa(t.gunPitch),fire:Qi(t.fire),firePressed:Qi(t.firePressed),deploy:Qi(t.deploy),deployPressed:Qi(t.deployPressed),selfDestruct:Qi(t.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:Qi(t.artilleryFire),artilleryCancel:Qi(t.artilleryCancel),aiOrder:t.aiOrder==="follow"||t.aiOrder==="capture"||t.aiOrder==="defend"?t.aiOrder:void 0,aimDir:r}}const N1=t=>{const e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]};class H1{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,n=0){this.spawnVolley(e,n)}update(e,n=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(n,i),this.recent=s,s}spawnVolley(e,n){const i=2+Math.floor(e()*2),s=n+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(c)*d,160+e()*80,Math.cos(c)*d],u=N1([f[0]-l[0],f[1]-l[1],f[2]-l[2]]),p=85+e()*35;this.shells.push({pos:l,dir:u,speed:p,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const F1=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function Md(t,e,n="cells",i=!1){const s=[],r=new Map,o=fe,a=m=>(m-t.size.x/2)*o,l=m=>m*o,c=m=>(m-t.size.z/2)*o,d=(m,S,M,v)=>[a(S+m[0]),l(M+m[1]),c(v+m[2])],f=128,u=f*f*f,p=(m,S,M)=>(m*f+S)*f+M;for(let m=e.z0;m<=e.z1;m++)for(let S=e.y0;S<=e.y1;S++)for(let M=e.x0;M<=e.x1;M++)if(Gt(t,M,S,m))for(const{d:v,corners:A}of F1){if(Gt(t,M+v[0],S+v[1],m+v[2]))continue;const R=A.map(w=>d(w,M,S,m));if(!i)for(const w of[0,1,2,0,2,3])s.push(...R[w]);for(let w=0;w<4;w++){const L=A[w],T=A[(w+1)%4];if(n==="silhouette"){const O=L[0]!==T[0]?0:L[1]!==T[1]?1:2,W=v[0]!==0?0:v[1]!==0?1:2,ie=3-O-W,xe=[0,0,0];if(xe[ie]=L[ie]===1?1:-1,Gt(t,M+xe[0],S+xe[1],m+xe[2])&&!Gt(t,M+xe[0]+v[0],S+xe[1]+v[1],m+xe[2]+v[2]))continue}const E=M+L[0],z=S+L[1],F=m+L[2],q=M+T[0],K=S+T[1],Q=m+T[2],$=p(E,z,F),U=p(q,K,Q),P=$<U?$*u+U:U*u+$;r.has(P)||r.set(P,[a(E),l(z),c(F),a(q),l(K),c(Q)])}}const g=new ht;g.setAttribute("position",new lt(s,3));const _=[];for(const m of r.values())_.push(...m);const x=new ht;return x.setAttribute("position",new lt(_,3)),{faces:g,edges:x}}function Sd(t,e="cells",n=!1){return Md(t,{x0:0,y0:0,z0:0,x1:t.size.x-1,y1:t.size.y-1,z1:t.size.z-1},e,n)}const uo=[200,140,90,50,30],O1=uo[0],B1=4e3;function G1(t,e){const n=uo.indexOf(t),i=n<0?0:n,s=Math.max(0,Math.min(uo.length-1,i+(e?1:-1)));return uo[s]}function V1(t,e,n,i=200,s=38){const r=Math.cos(n),o=Math.sin(n);let a=(-t*r+e*o)*(s/i),l=-(t*o+e*r)*(s/i);const c=Math.hypot(a,l),d=c>s;return d&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:d}}function Rh(t,e){return{x:Math.sin(t)*e,y:-Math.cos(t)*e}}function yd(t,e){return t+e}function Li(t,e=0){return e-t}function W1(t,e,n=1200){const i=t-e;return i>=0&&i<n?i/n:null}function X1(t,e,n){return n-Math.atan2(t,e)}const zn=58,o0=12,Ch=o0+zn*2+18,Y1=62,wh=[16729139,16723245,13840175,12986408,12000284];function q1(t,e=255,n=!1){return"#"+(n?16723245:wh[Math.abs(t)%wh.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function K1(t){return t>1?`MISSILE LOCK ×${t}`:"MISSILE LOCK"}function $1(t){return .35+.65*(.5+.5*Math.sin(t/120))}function Z1(t,e){return t&&e>0}function j1(){const t=document.createElement("canvas");t.id="hud",document.body.append(t);const e=t.getContext("2d"),n=document.createElement("div");n.id="alerts",document.body.append(n);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{t.width=window.innerWidth,t.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(l){const c=document.createElement("div");for(c.className="alert",c.textContent=l,n.append(c),setTimeout(()=>c.remove(),4200);n.children.length>3;)n.firstChild?.remove()}function o(l,c,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(l+Math.sin(d)*f,c-Math.cos(d)*f),e.lineTo(l+Math.sin(d+2.55)*f*.75,c-Math.cos(d+2.55)*f*.75),e.lineTo(l+Math.sin(d-2.55)*f*.75,c-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(l){const c=t.width,d=t.height;e.clearRect(0,0,c,d);const f=l.palette,u=f.hud,p=yd(l.heading,l.turretYaw);l.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",c/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",c/2,60),e.shadowBlur=0,e.textAlign="left");const g=c/2,_=o0+zn;e.save(),e.beginPath(),e.arc(g,_,zn+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(g,_,zn,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(g,_,zn*30/l.radarRange,0,Math.PI*2),e.stroke();const x=Li(p,p),m=Rh(x,zn);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(g,_),e.lineTo(g+m.x,_+m.y),e.stroke();const S=(U,P)=>{const O=V1(U-l.x,P-l.z,p,l.radarRange,zn-3);return{x:g+O.x,y:_+O.y}},M=l.team===0?"#39ff6b":"#ff4433",v=l.team===0?"#ff4433":"#39ff6b";if(l.storm){e.fillStyle=u+"66";for(let U=0;U<60;U++){const P=Math.random()*Math.PI*2,O=Math.random()*zn;e.fillRect(g+Math.sin(P)*O,_-Math.cos(P)*O,1.5,1.5)}}else{for(const U of l.bases){if(Math.hypot(U.x-l.x,U.z-l.z)>l.radarRange)continue;const P=S(U.x,U.z),O=U.team===l.team?M:v;e.fillStyle=O+"22",e.fillRect(P.x-4,P.y-4,8,8),e.strokeStyle=O+"cc",e.lineWidth=2,e.strokeRect(P.x-4,P.y-4,8,8)}for(const U of l.allies){const P=S(U.x,U.z),O=Li(U.heading,p),W=Li(U.heading+U.turretYaw,p);o(P.x,P.y,O,U.super?8.5:6,M),e.strokeStyle=M+"cc",e.beginPath(),e.moveTo(P.x,P.y),e.lineTo(P.x+Math.sin(W)*11,P.y-Math.cos(W)*11),e.stroke()}if(l.known)for(const[U,P]of l.known){const O=S(P.x,P.z),W=l.tick-P.tick,ie=P.source==="gunfire"||P.source==="ping"?Math.max(0,1-W/180):1,xe=Math.floor(ie*255),we=l.superIds.has(U),We=l.contactColors.get(U),Ne=We!==void 0?`#${We.toString(16).padStart(6,"0")}${xe.toString(16).padStart(2,"0")}`:q1(U,xe,we),Z=l.tankHeadings.get(U)??P.heading,ne=l.tankTurrets.get(U)??P.turretYaw??0;o(O.x,O.y,Li(Z,p),we?8.5:6,Ne);const ve=Li(Z+ne,p);e.strokeStyle=Ne,e.beginPath(),e.moveTo(O.x,O.y),e.lineTo(O.x+Math.sin(ve)*11,O.y-Math.cos(ve)*11),e.stroke()}e.fillStyle="#35e0ff";for(const U of l.scanners){const P=S(U.x,U.z);e.beginPath(),e.moveTo(P.x,P.y-6),e.lineTo(P.x+6,P.y),e.lineTo(P.x,P.y+6),e.lineTo(P.x-6,P.y),e.closePath(),e.fill()}if(l.scanPulses.length){e.save(),e.beginPath(),e.arc(g,_,zn,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const U of l.scanPulses){const P=S(U.x,U.z),O=Math.max(0,Math.min(1,U.progress));e.strokeStyle=`rgba(53,224,255,${(1-O).toFixed(3)})`,e.beginPath(),e.arc(P.x,P.y,5+O*26,0,Math.PI*2),e.stroke()}e.restore()}for(const U of l.mineBlips){const P=S(U.x,U.z);e.fillStyle=U.armed?f.worldCss:f.worldCss+"55",e.fillRect(P.x-2.5,P.y-2.5,5,5)}for(const U of l.caltropBlips){const P=S(U.x,U.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(P.x-3,P.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const U of l.shieldLines){const P=S(U.ax,U.az),O=S(U.bx,U.bz);e.beginPath(),e.moveTo(P.x,P.y),e.lineTo(O.x,O.y),e.stroke()}for(const U of l.missiles){const P=S(U.x,U.z),O=(U.targeted?7+Math.sin(l.tick*.4)*2:5)*U.scale,W=U.owned?f.worldCss:"#ff4433";o(P.x,P.y,Li(U.heading,p),O,W)}if(l.bomber&&l.bomberBlip){const U=S(l.bomber.x,l.bomber.z);o(U.x,U.y,Li(l.bomber.heading,p),8,l.bomberRun?f.worldCss:"#ff4433")}}if(l.threatBearing){const U=l.threatBearing.angle,P=zn-5,O=g+Math.sin(U)*P,W=_-Math.cos(U)*P,ie=Math.max(0,Math.min(1,l.threatBearing.progress)),xe=ie<.55?1:Math.max(0,(1-ie)/.45),we=11+Math.sin(l.now/110)*2;o(O,W,U,we+4,`rgba(0,0,0,${(xe*.75).toFixed(3)})`),o(O,W,U,we,`rgba(255,204,0,${xe.toFixed(3)})`)}o(g,_,Li(l.heading,p),8,f.worldCss);const A=Rh(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(g,_),e.lineTo(g+A.x,_+A.y),e.stroke(),e.font="13px monospace",e.textAlign="left",l.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(l.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(l.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(l.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${l.lives}`,12,52));const R=Math.floor(l.secondsLeft/60),w=Math.floor(l.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(R).padStart(2,"0")}:${String(w).padStart(2,"0")}`,g-zn-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(l.radarRange)}M`,g-zn-14,48),l.mode==="tdm"&&l.squadOrder&&(e.textAlign="left",e.fillStyle=M,e.fillText(`SQUAD · ${l.squadOrder==="follow"?"FOLLOW ME":l.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const L=l.mode==="tdm"?l.captures.filter(U=>U.progress>0||U.attackers>0):[];if(L.length){e.font="bold 11px monospace",e.textAlign="center";let U=Ch;for(const P of L){const O=P.baseTeam===l.team,W=P.attackers>0&&P.defenders>0,ie=W?"#ffaa33":O?v:M,xe=O?W?"BASE CONTESTED":"BASE UNDER ATTACK":W?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=ie,e.fillText(`${xe} · STAGE ${Math.min(P.stage+1,3)}/3 · ${Math.round(P.progress*100)}%`,c/2,U),e.fillStyle=ie+"33",e.fillRect(c/2-120,U+5,240,5),e.fillStyle=ie,e.fillRect(c/2-120,U+5,240*P.progress,5),U+=24}e.textAlign="left"}const T=`${Ch+L.length*24+8}px`;if(n.style.top!==T&&(n.style.top=T),l.alive&&!l.bomberRun){const U=c/2,P=d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(U-10,P),e.lineTo(U-4,P),e.moveTo(U+4,P),e.lineTo(U+10,P),e.moveTo(U,P-10),e.lineTo(U,P-4),e.moveTo(U,P+4),e.lineTo(U,P+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(U,P,15,-Math.PI/2,-Math.PI/2+Math.PI*2*l.cooldownFrac),e.stroke();const O=P-l.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(U-6,O),e.lineTo(U+6,O),e.stroke(),l.threatBearing){const W=Math.max(0,Math.min(1,l.threatBearing.progress)),ie=W<.55?1:Math.max(0,(1-W)/.45),xe=l.threatBearing.angle,we=27,We=U+Math.sin(xe)*we,Ne=P-Math.cos(xe)*we,Z=U+Math.sin(xe)*(we-8),ne=P-Math.cos(xe)*(we-8),ve=Math.cos(xe)*6,De=Math.sin(xe)*6;e.strokeStyle=`rgba(0,0,0,${(ie*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(Z+ve,ne+De),e.lineTo(We,Ne),e.lineTo(Z-ve,ne-De),e.stroke(),e.strokeStyle=`rgba(255,204,0,${ie.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(Z+ve,ne+De),e.lineTo(We,Ne),e.lineTo(Z-ve,ne-De),e.stroke()}}if(l.deathcam){const U=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const P=e.measureText(l.deathcam).width;e.fillStyle=u+"20",e.fillRect(c/2-P/2-16,U-22,P+32,32),e.fillStyle=u,e.fillText(l.deathcam,c/2,U),e.textAlign="left"}if(l.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",c/2,d*.28),l.bomberSecondsLeft!==null){const U=Math.max(0,Math.ceil(l.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=U<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${U}s`,c/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",c/2,d*.28+38),e.textAlign="left"}if(l.alive&&l.missileLocks>0){const U=d*.82,P=$1(l.now),O=K1(l.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const W=e.measureText(O).width;e.fillStyle=u+Math.floor(P*32).toString(16).padStart(2,"0"),e.fillRect(c/2-W/2-16,U-22,W+32,32),e.strokeStyle=u+Math.floor(P*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(c/2-W/2-16,U-22,W+32,32),e.fillStyle=u+Math.floor(P*255).toString(16).padStart(2,"0"),e.fillText(O,c/2,U),e.textAlign="left"}if(l.alive&&Z1(l.pointDefense,l.missileLocks)){const U=.7+.3*(.5+.5*Math.sin(l.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(U*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",c/2,d*.82+30),e.textAlign="left"}const E=d*.68,z=U=>{e.font="bold 13px monospace",e.textAlign="center";const P=e.measureText(U).width;e.fillStyle=u+"18",e.fillRect(c/2-P/2-12,E-19,P+24,28),e.fillStyle=u,e.fillText(U,c/2,E),e.textAlign="left"};if(l.spectator?z(l.respawnReady?`SPECTATING ${l.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${l.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(l.spectator.secondsLeft)}s`):l.respawnReady&&z("PRESS SPACE TO RESPAWN"),l.alive&&!l.bomberRun&&l.status.drive<=0){const U=l.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==U&&(i.textContent=U),i.style.display="block"}else i.style.display="none";l.alive&&l.selfDestructSeconds!==null&&l.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`,c/2,d-96),e.textAlign="left");const q=[["HULL",l.status.hull],["CORE",l.status.core],["DRIVE",l.status.drive],["WEAPON",l.status.weapon]],K=50,Q=78,$=l.mobile?62:d-78;if(e.font="10px monospace",q.forEach(([U,P],O)=>{const W=$+O*14;e.fillStyle=u+"cc",e.fillText(U,12,W+4),e.fillStyle=u+"22",e.fillRect(K,W-3,Q,7),e.fillStyle=P<.35?u:f.worldCss,e.fillRect(K,W-3,Q*P,7),e.strokeStyle=u+"77",e.strokeRect(K+.5,W-2.5,Q-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(P*100)}%`,K+Q+7,W+4)}),!l.mobile){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${l.streak}`,c-12,d-108);const U=[];if(l.powerups.missile&&U.push("1 MISSILE"),l.powerups.supertank&&U.push("2 SUPERTANK"),l.powerups.bomber&&U.push("3 BOMBER"),l.powerups.artillery&&U.push("4 ARTILLERY"),U.length&&(e.fillStyle="#ffaa33",e.fillText(U.join(" · "),c-12,d-94)),e.textAlign="left",l.ability){const P=l.ability.charges>0&&l.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=P?u:u+"77";const O=l.ability.charges<=0?" · EMPTY":l.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${l.ability.code} ×${l.ability.charges}${O}`,c-12,d-80),e.textAlign="left"}}l.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",c/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",l.killfeed.slice(-4).forEach((U,P)=>{const O=l.now-U.born,W=Math.max(0,1-O/6e3);e.fillStyle=u+Math.floor(W*220).toString(16).padStart(2,"0"),e.fillText(U.text,c-12,Y1+P*14)}),e.textAlign="left"}return{canvas:t,selfDestructButton:i,draw:a,alert:r}}function J1(t,e){return(t?1:0)-(e?1:0)}function Q1(t,e){return(t?1:0)-(e?1:0)}function Ph(t,e,n,i=3.2,s=9){const o=(e===0||t!==0&&Math.sign(e)!==Math.sign(t)?s:i)*Math.max(0,Math.min(n,.1));return t+Math.max(-o,Math.min(o,e-t))}const Mn=new Set;let Dh=!1,Lh=!1,Ih=!1,zh=!1,hr=!1,pr=!1,us=null,mr=null,El=!1;const Jt={throttle:0,turn:0,turretYaw:0,gunPitch:0};let rl=!1,ol=!1,Yr=0,qr=0;const eb=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyG","KeyH"]);function tb(t){const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||eb.has(t.code)&&(t.preventDefault(),Mn.add(t.code),t.repeat||(t.code==="Space"?hr=!0:t.code==="KeyE"?pr=!0:t.code==="Digit1"?us="missile":t.code==="Digit2"?us="supertank":t.code==="Digit3"?us="bomber":t.code==="Digit4"?us="artillery":t.code==="KeyB"?El=!0:t.code==="KeyF"?mr="follow":t.code==="KeyG"?mr="capture":t.code==="KeyH"&&(mr="defend")))}function nb(t){Mn.delete(t.code)}function ib(){Mn.clear(),Jt.throttle=0,Jt.turn=0,Jt.turretYaw=0,Jt.gunPitch=0,rl=!1,ol=!1}function _a(t){const e=n=>Math.max(-1,Math.min(1,n));t.throttle!==void 0&&(Jt.throttle=e(t.throttle)),t.turn!==void 0&&(Jt.turn=e(t.turn)),t.turretYaw!==void 0&&(Jt.turretYaw=e(t.turretYaw)),t.gunPitch!==void 0&&(Jt.gunPitch=e(t.gunPitch))}function va(t,e){t==="fire"?(e&&!rl&&(hr=!0),rl=e):(e&&!ol&&(pr=!0),ol=e)}function sb(){window.addEventListener("keydown",tb),window.addEventListener("keyup",nb),window.addEventListener("blur",ib)}function rb(){El=!0}function a0(t=1/60){const e=Ni();e.throttle=(Mn.has("KeyW")?1:0)-(Mn.has("KeyS")?1:0),e.turn=Q1(Mn.has("KeyA"),Mn.has("KeyD"));const n=J1(Mn.has("ArrowLeft"),Mn.has("ArrowRight")),i=(Mn.has("ArrowUp")?1:0)-(Mn.has("ArrowDown")?1:0);Yr=Ph(Yr,n,t),qr=Ph(qr,i,t),e.turretYaw=Yr,e.gunPitch=qr,(Jt.throttle!==0||Jt.turn!==0||Jt.turretYaw!==0||Jt.gunPitch!==0)&&(e.throttle=Jt.throttle,e.turn=Jt.turn,e.turretYaw=Jt.turretYaw,e.gunPitch=Jt.gunPitch,Yr=e.turretYaw,qr=e.gunPitch);const s=Mn.has("Space")||rl;s&&!Dh&&(hr=!0),Dh=s,e.fire=s;const r=Mn.has("KeyE")||ol;r&&!Lh&&(pr=!0),Lh=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const l=_=>Math.abs(_)>.15?_:0,c=l(a.axes[0]??0),d=l(a.axes[1]??0),f=l(a.axes[2]??0),u=l(a.axes[3]??0),p=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,g=!!a.buttons[2]?.pressed;if(p&&!Ih&&(hr=!0),g&&!zh&&(pr=!0),Ih=p,zh=g,c||d||f||u||p||g){e.throttle=-d,e.turn=-c,e.turretYaw=-f,e.gunPitch=-u,Yr=e.turretYaw,qr=e.gunPitch,e.fire=p,e.deploy=g;break}}return e.firePressed=hr,e.deployPressed=pr,us&&(e.powerup=us),El&&(e.selfDestruct=!0),mr&&(e.aiOrder=mr),e}function Eo(t){hr=!1,pr=!1,us=null,mr=null,El=!1,t&&(t.firePressed=!1,t.deployPressed=!1,t.powerup=void 0,t.selfDestruct=!1,t.aiOrder=void 0)}const qn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class ob{object;max;pos;col;p;cursor=0;constructor(e=1024,n=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new ht;i.setAttribute("position",new Cn(this.pos,3).setUsage(Hd)),i.setAttribute("color",new Cn(this.col,3).setUsage(Hd));const s=new Qu({vertexColors:!0,blending:po,depthWrite:!1,transparent:!0,fog:n});this.object=new Yp(i,s),this.object.frustumCulled=!1}spawn(e,n,i,s,r,o,a,l,c,d,f=.5,u=0,p=0,g=0){const _=this.cursor++%this.max*15,x=this.p;x[_]=e,x[_+1]=n,x[_+2]=i,x[_+3]=s,x[_+4]=r,x[_+5]=o,x[_+6]=a,x[_+7]=a,x[_+8]=f,x[_+9]=l,x[_+10]=c,x[_+11]=d,x[_+12]=u,x[_+13]=p,x[_+14]=g}update(e){const n=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(n[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}n[s+6]-=e,n[s]+=n[s+3]*e,n[s+1]+=n[s+4]*e,n[s+2]+=n[s+5]*e;let o=n[s+12],a=n[s+13],l=n[s+14];o===0&&a===0&&l===0&&(o=n[s+3],a=n[s+4],l=n[s+5]);const c=Math.hypot(o,a,l)||1,d=n[s+8]/c;this.pos[r]=n[s],this.pos[r+1]=n[s+1],this.pos[r+2]=n[s+2],this.pos[r+3]=n[s]-o*d,this.pos[r+4]=n[s+1]-a*d,this.pos[r+5]=n[s+2]-l*d;const f=Math.max(n[s+6],0)/n[s+7];this.col[r]=this.col[r+3]=n[s+9]*f,this.col[r+1]=this.col[r+4]=n[s+10]*f,this.col[r+2]=this.col[r+5]=n[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const Ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ab=new $p(-1,1,1,-1,0,1);class lb extends ht{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const cb=new lb;class l0{constructor(e){this._mesh=new kt(cb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ab)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ru extends Uo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Er.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new l0(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Uh extends Uo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ub extends Uo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class db{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ke);this._width=i.width,this._height=i.height,n=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ru(Ba),this.copyPass.material.blending=Si,this.clock=new Ix}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uh!==void 0&&(o instanceof Uh?i=!0:o instanceof ub&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class fb extends Uo{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,n,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const hb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rr extends Uo{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ke(e.x,e.y):new ke(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Rn(r,o,{type:yi});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Rn(r,o,{type:yi});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=hb;this.highPassUniforms=Er.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ke(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Er.clone(Ba.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,blending:po,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new l0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ke(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Rr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Rr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ke(.5,.5)},direction:{value:new ke(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Rr.BlurDirectionX=new ke(1,0);Rr.BlurDirectionY=new ke(0,1);const pb={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ke(1/1024,1/512)}},vertexShader:`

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

		}`},mb={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new ke(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function gb(t,e,n){const i=t.getDrawingBufferSize(new ke),s=new Rn(i.x,i.y,{type:Zn,samples:8}),r=new db(t,s);r.addPass(new fb(e,n));const o=new Rr(new ke(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Ru(pb);a.uniforms.resolution.value.set(1/i.x,1/i.y),r.addPass(a);const l=new Ru(mb);l.uniforms.uRes.value.set(i.x,i.y),r.addPass(l);let c=new df(i.x,i.y);return l.uniforms.tPrev.value=c,{composer:r,bloom:o,crt:l,render(d){l.uniforms.uTime.value=d,r.render(),t.copyFramebufferToTexture(c)},resize(d,f){r.setSize(d,f);const u=t.getDrawingBufferSize(new ke);l.uniforms.uRes.value.set(u.x,u.y),a.uniforms.resolution.value.set(1/u.x,1/u.y),c.dispose(),c=new df(u.x,u.y),l.uniforms.tPrev.value=c}}}const kh=1931834,Ks=Math.PI*2;function xb(t){const e=(O,W)=>new Hx(400,80,O,W),n=new nd(900,32,16);n.setAttribute("color",new lt(new Float32Array(n.attributes.position.count*3),3));const i=new Fn({vertexColors:!0,side:ln,depthWrite:!1,depthTest:!1,fog:!1}),s=new kt(n,i);s.renderOrder=-100,s.frustumCulled=!1,t.add(s);const r=(O,W)=>{const ie=n.attributes.position,xe=n.attributes.color,we=new qe(O),We=new qe(W),Ne=new qe;for(let Z=0;Z<ie.count;Z++){const ne=Math.max(0,Math.min(1,ie.getY(Z)/900));Ne.copy(We).lerp(we,Math.pow(ne,.55)),xe.setXYZ(Z,Ne.r,Ne.g,Ne.b)}xe.needsUpdate=!0};r(198405,726800);const o=new Fn({color:593418}),a=new kt(new Do(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,t.add(a);const l=[],c=256;for(let O=0;O<c;O++){const W=O/c*Ks,ie=14+22*Math.abs(Math.sin(W*3.1))+12*Math.abs(Math.sin(W*7.3+1.7))+6*Math.sin(W*13.7);l.push(Math.sin(W)*620,ie,Math.cos(W)*620)}new ht().setAttribute("position",new lt(l,3));const f=[];for(let O=0;O<c;O++){const W=O*3,ie=(O+1)%c*3;f.push(l[W],l[W+1],l[W+2],l[ie],l[ie+1],l[ie+2])}const u=ft(kh,1.1,{fog:!1});t.add($t(f,u));const p=[];for(let O=0;O<c;O++){const W=O*3,ie=(O+1)%c*3;p.push(l[W],-2,l[W+2],l[ie],-2,l[ie+2],l[ie],l[ie+1],l[ie+2],l[W],-2,l[W+2],l[ie],l[ie+1],l[ie+2],l[W],l[W+1],l[W+2])}const g=new ht;g.setAttribute("position",new lt(p,3));const _=new Fn({color:1055251,side:on,fog:!1}),x=new kt(g,_);t.add(x);const m=.9,S=Math.sin(m)*620,M=Math.cos(m)*620,v=[[0,95],[22,64],[44,40],[64,24],[76,15]],A=10,R=[];for(const[O,W]of v)for(let ie=0;ie<A;ie++){const xe=ie/A*Ks,we=(ie+1)/A*Ks;R.push(S+Math.sin(xe)*W,O,M+Math.cos(xe)*W,S+Math.sin(we)*W,O,M+Math.cos(we)*W)}const w=[];for(let O=0;O<v.length-1;O++){const[W,ie]=v[O],[xe,we]=v[O+1];for(let We=0;We<A;We++){const Ne=We/A*Ks,Z=(We+1)/A*Ks,ne=[S+Math.sin(Ne)*ie,W,M+Math.cos(Ne)*ie],ve=[S+Math.sin(Z)*ie,W,M+Math.cos(Z)*ie],De=[S+Math.sin(Z)*we,xe,M+Math.cos(Z)*we],Te=[S+Math.sin(Ne)*we,xe,M+Math.cos(Ne)*we];w.push(...ne,...ve,...De,...ne,...De,...Te)}}for(let O=0;O<A;O++){const W=O/A*Ks;for(let ie=0;ie<v.length-1;ie++){const[xe,we]=v[ie],[We,Ne]=v[ie+1];R.push(S+Math.sin(W)*we,xe,M+Math.cos(W)*we,S+Math.sin(W)*Ne,We,M+Math.cos(W)*Ne)}}const L=new ht;L.setAttribute("position",new lt(w,3));const T=new Fn({color:1445643,side:on,fog:!1});t.add(new kt(L,T));const E=ft(kh,1.2,{fog:!1});t.add($t(R,E));const z=new N(S,78,M),F=[],q=-350,K=210,Q=-520,$=14;for(let O=0;O<=40;O++){const W=Math.PI*.25+O/40*Math.PI*1.5;F.push(q+Math.cos(W)*$,K+Math.sin(W)*$,Q)}for(let O=40;O>=0;O--){const W=Math.PI*.25+O/40*Math.PI*1.5;F.push(q+6+Math.cos(W)*$*.92,K+Math.sin(W)*$*.92,Q)}const U=[];for(let O=0;O<F.length/3-1;O++){const W=O*3,ie=W+3;U.push(F[W],F[W+1],F[W+2],F[ie],F[ie+1],F[ie+2])}const P=ft(10485696,1.2,{fog:!1});return t.add($t(U,P)),{crater:z,mountainMat:u,mountainFaceMat:_,volcanoMat:E,volcanoFaceMat:T,moonMat:P,setSky:r,groundMat:o,makeGrid:e}}function _b(t){const e=[],n=[],i=fe;for(const o of t){const a=o.x-i/2,l=o.x+i/2,c=0,d=i,f=o.z-i/2,u=o.z+i/2,p=[[a,c,f],[l,c,f],[l,c,u],[a,c,u],[a,d,f],[l,d,f],[l,d,u],[a,d,u]],g=[[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const _ of g)for(const x of[0,1,2,0,2,3])e.push(...p[_[x]]);for(let _=0;_<4;_++)n.push(...p[4+_],...p[4+(_+1)%4]);for(let _=0;_<4;_++)n.push(...p[_],...p[4+_])}const s=new ht;s.setAttribute("position",new lt(e,3));const r=new ht;return r.setAttribute("position",new lt(n,3)),{faces:s,edges:r}}function vb(t){const e=fe/2;if(t.length>96){let s=1/0,r=1/0,o=1/0,a=-1/0,l=-1/0,c=-1/0;const d=[];for(const{off:p}of t){const g=Math.round(p[0]/fe),_=Math.round(p[1]/fe),x=Math.round(p[2]/fe);d.push([g,_,x]),s=Math.min(s,g),a=Math.max(a,g),r=Math.min(r,_),l=Math.max(l,_),o=Math.min(o,x),c=Math.max(c,x)}const f=ad({x:a-s+1,y:l-r+1,z:c-o+1});for(let p=0;p<t.length;p++){const[g,_,x]=d[p];ys(f,g-s,_-r,x-o,{type:t[p].type??"hull",hp:1})}const u=Sd(f,"silhouette",!0);return u.faces.dispose(),u.edges.translate((s-.5+f.size.x/2)*fe,(r-.5)*fe,(o-.5+f.size.z/2)*fe),u.edges}const n=[];for(const{off:s}of t){const[r,o,a]=s,l=[[r-e,o-e,a-e],[r+e,o-e,a-e],[r+e,o-e,a+e],[r-e,o-e,a+e],[r-e,o+e,a-e],[r+e,o+e,a-e],[r+e,o+e,a+e],[r-e,o+e,a+e]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of c)n.push(...l[d],...l[f])}const i=new ht;return i.setAttribute("position",new lt(n,3)),i}const nr={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,mouseAim:!1,volMaster:.8,volSfx:.8},c0="vectorzone-settings";function Mb(t){const e={...nr,...t??{}};return Ty.includes(e.ability)||(e.ability=nr.ability),Tr.includes(e.ability)||(e.ability=nr.ability),xd.includes(e.map)||(e.map=nr.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function Sb(){try{const t=localStorage.getItem(c0);return t?Mb(JSON.parse(t)):{...nr}}catch{return{...nr}}}function gr(t){try{localStorage.setItem(c0,JSON.stringify(t))}catch{}}function yb(t,e,n){const i=document.createElement("div");i.id="panel";const s=()=>{gr(t),n(t)},r=(T,E)=>{const z=document.createElement("label");z.className="row";const F=document.createElement("span");F.textContent=T,z.append(F,E),i.append(z)},o=document.createElement("button"),a=()=>{o.textContent=e[t.palette%e.length]};a(),o.onclick=()=>{t.palette=(t.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=t.wireframe,l.onchange=()=>{t.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=t.safe,c.onchange=()=>{t.safe=c.checked,s()},r("safe mode",c);const d=document.createElement("input");d.type="range",d.min="0",d.max="2",d.step="0.1",d.value=String(t.bloom),d.oninput=()=>{t.bloom=Number(d.value),s()},r("bloom",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="1",f.step="0.1",f.value=String(t.crt),f.oninput=()=>{t.crt=Number(f.value),s()},r("crt",f);const u=document.createElement("input");u.type="checkbox",u.checked=t.shake,u.onchange=()=>{t.shake=u.checked,s()},r("shake",u);const p=document.createElement("input");p.type="range",p.min="50",p.max="90",p.step="5",p.value=String(t.fov),p.oninput=()=>{t.fov=Number(p.value),s()},r("fov",p);const g=document.createElement("input");g.type="range",g.min="0.5",g.max="1",g.step="0.25",g.value=String(t.res),g.oninput=()=>{t.res=Number(g.value),s()},r("res",g);const _=document.createElement("select");for(const T of xd){const E=document.createElement("option");E.value=T,E.textContent=nl[T].label,_.append(E)}_.value=t.map,_.onchange=()=>{t.map=_.value,s()},r("map",_);const x=document.createElement("select");{const T=document.createElement("option");T.value="ffa",T.textContent="FFA";const E=document.createElement("option");E.value="tdm",E.textContent="TDM",x.append(T,E)}x.value=t.mode,x.onchange=()=>{t.mode=x.value,s()},r("mode",x);const m=document.createElement("select");for(const T of od){const E=document.createElement("option");E.value=T.id,E.textContent=Tr.includes(T.id)?T.label:`${T.label} (LOCKED)`,E.disabled=!Tr.includes(T.id),m.append(E)}m.value=t.ability,m.onchange=()=>{t.ability=m.value,s()},r("loadout",m);const S=document.createElement("input");S.type="checkbox",S.checked=t.devMode,S.onchange=()=>{t.devMode=S.checked,s()},r("dev mode",S);const M=document.createElement("input");M.type="checkbox",M.id="setting-director",M.checked=t.director,M.onchange=()=>{t.director=M.checked,s()},r("director cam",M);const v=document.createElement("input");v.type="checkbox",v.id="setting-director-first",v.checked=t.directorFirstPerson,v.onchange=()=>{t.directorFirstPerson=v.checked,s()},r("director 1P",v);const A=document.createElement("input");A.type="checkbox",A.id="setting-ui",A.checked=t.showUi,A.onchange=()=>{t.showUi=A.checked,s()},r("ui",A);const R=document.createElement("input");R.type="checkbox",R.id="setting-mouse-aim",R.checked=t.mouseAim,R.onchange=()=>{t.mouseAim=R.checked,s()},r("mouse aim (slower)",R);const w=document.createElement("input");w.type="range",w.min="0",w.max="1",w.step="0.1",w.value=String(t.volMaster),w.oninput=()=>{t.volMaster=Number(w.value),s()},r("vol",w);const L=document.createElement("input");return L.type="range",L.min="0",L.max="1",L.step="0.1",L.value=String(t.volSfx),L.oninput=()=>{t.volSfx=Number(L.value),s()},r("sfx",L),i}function Eb(t,e,n){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const d=()=>{l.classList.toggle("active",t.mode==="ffa"),c.classList.toggle("active",t.mode==="tdm")};l.onclick=()=>{t.mode!=="ffa"&&(t.mode="ffa",e(t),d())},c.onclick=()=>{t.mode!=="tdm"&&(t.mode="tdm",e(t),d())},d(),a.append(l,c),s.append(a);const f=document.createElement("div");f.className="mode-row map-row";const u=new Map,p=()=>{for(const[D,V]of u)V.classList.toggle("active",t.map===D)};for(const D of xd){const V=document.createElement("button");V.type="button",V.className="mode-card",V.textContent=nl[D].label,V.onclick=()=>{t.map!==D&&(t.map=D,e(t),p())},u.set(D,V),f.append(V)}p(),s.append(f);const g=document.createElement("div");g.className="ability-grid";const _=new Map;for(const D of od){const V=Tr.includes(D.id),Y=document.createElement("button");Y.type="button",Y.className="ability-card",Y.disabled=!V;const re=document.createElement("strong");re.textContent=V?D.code:`${D.code}·LOCK`;const se=document.createElement("span");se.textContent=D.label;const _e=document.createElement("small");_e.textContent=V?D.description:`${D.description} Coming soon.`,Y.append(re,se,_e),Y.onclick=()=>{if(V){t.ability=D.id,e(t);for(const[He,pt]of _)pt.classList.toggle("selected",He===D.id)}},_.set(D.id,Y),g.append(Y)}s.append(g);const x=document.createElement("div");x.className="mp-block";const m=document.createElement("div");m.className="mp-head",m.textContent="ONLINE MULTIPLAYER · WEBRTC";const S=document.createElement("div");S.className="mp-row",S.style.gridTemplateColumns="1fr 1fr 0.7fr";const M=(D,V,Y,re=S)=>{const se=document.createElement("label"),_e=document.createElement("span");_e.textContent=D;const He=document.createElement("input");return He.type="text",He.value=V,He.placeholder=Y,He.spellcheck=!1,se.append(_e,He),re.append(se),He};let v="PILOT";try{v=localStorage.getItem("vectorzone-mp-name")||v}catch{}const A=M("JOIN CODE","","ABCDE");A.maxLength=8;const R=M("NAME",v,"PILOT"),w=document.createElement("label"),L=document.createElement("span");L.textContent="PLAYERS";const T=document.createElement("select");for(let D=2;D<=8;D++){const V=document.createElement("option");V.value=String(D),V.textContent=String(D),T.append(V)}T.value="2",w.append(L,T),S.append(w);const E=document.createElement("div");E.className="mp-row",E.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const z=(D,V,Y)=>{const re=document.createElement("label"),se=document.createElement("span");se.textContent=D;const _e=document.createElement("select");for(const[He,pt]of V){const C=document.createElement("option");C.value=He,C.textContent=pt,_e.append(C)}return _e.value=Y,re.append(se,_e),E.append(re),_e},F=z("MODE",[["ffa","FFA"],["tdm","TDM"]],"ffa"),q=z("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),K=z("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let Q="",$="",U="";try{Q=localStorage.getItem("vectorzone-turn")||"",$=localStorage.getItem("vectorzone-turn-user")||"",U=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const P=document.createElement("details");P.className="mp-turn";const O=document.createElement("summary");O.textContent="TURN / RELAY (OPTIONAL)";const W=document.createElement("div");W.className="mp-row",W.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const ie=M("TURN URL",Q,"turns:turn.example.com:5349?transport=tcp",W),xe=M("USER",$,"vz",W),we=M("PASS",U,"secret",W),We=document.createElement("p");We.className="mp-note",We.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",P.append(O,W,We);const Ne=document.createElement("div");Ne.className="mp-actions";const Z=document.createElement("button");Z.type="button",Z.className="mp-join",Z.textContent="HOST ONLINE";const ne=document.createElement("button");ne.type="button",ne.className="mp-join",ne.textContent="JOIN ONLINE";const ve=()=>R.value.trim().slice(0,24)||"PILOT",De=(D,V)=>{const Y=ve();try{localStorage.setItem("vectorzone-mp-name",Y)}catch{}const re=new URL(window.location.href);re.search="",re.searchParams.set("webrtc",D),re.searchParams.set("code",V),re.searchParams.set("name",Y),re.searchParams.set("players",T.value),re.searchParams.set("mode",F.value),re.searchParams.set("map",q.value),re.searchParams.set("ability",K.value);const se=ie.value.trim(),_e=xe.value.trim(),He=we.value;if(se&&_e&&He){re.searchParams.set("turn",se),re.searchParams.set("turnUser",_e),re.searchParams.set("turnPass",He);try{localStorage.setItem("vectorzone-turn",se),localStorage.setItem("vectorzone-turn-user",_e),localStorage.setItem("vectorzone-turn-pass",He)}catch{}}return re.toString()};Z.onclick=()=>{const D="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let V="";for(let Y=0;Y<5;Y++)V+=D[Math.floor(Math.random()*D.length)];window.location.assign(De("host",V))},ne.onclick=()=>{const D=A.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(D.length<4){A.focus();return}window.location.assign(De("join",D))},Ne.append(Z,ne);const Te=document.createElement("p");Te.className="mp-note",Te.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",x.append(m,S,E,Ne,Te,P),s.append(x);const tt=document.createElement("p");tt.className="menu-hint",tt.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(tt);const Dt=document.createElement("div");Dt.className="menu-footer";const h=document.createElement("span");h.textContent=`MODE: ${t.mode.toUpperCase()} · MAP: ${nl[t.map].label}`;const I=document.createElement("button");I.type="button",I.id="start-match",I.textContent="START MATCH",I.onclick=n,Dt.append(h,I),s.append(Dt);for(const[D,V]of _)V.classList.toggle("selected",D===t.ability);return i}function Ln(t,e,n){return t+(e-t)*n}function Nh(t,e,n){const i=Math.atan2(Math.sin(e-t),Math.cos(e-t));return t+i*n}function Tb(t){let e;return t.kind==="turret"?(e=xm(t.id,t.team,t.x,t.z,t.heading),e.dormant=!1):t.kind==="player"?e=er(t.id,t.x,t.z,t.heading,t.team,!0):e=fd(t.id,t.kind,t.x,t.z,t.heading,t.team,t.human),e.spawnTick=-1e3,e}function mc(t,e){e.reset&&(t.size.x=e.reset.size[0],t.size.y=e.reset.size[1],t.size.z=e.reset.size[2],t.cells=e.reset.cells.map(n=>n?{type:n.type,hp:n.hp}:null),t.rev++)}function bb(t,e){if(e.kind==="tank"){const i=t.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){mc(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let n=t.structures.find(i=>i.id===e.id);if(!n&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};mc(i,e),n={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},t.structures.push(n);return}if(n){if(e.reset){mc(n.grid,e);return}for(const i of e.changes??[])n.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:n.grid.cells[i.index];n.grid.rev++}}function Ab(t,e,n={}){const i=n.previous??null,s=n.alpha??1,r=n.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;t.tick=e.tick,t.phase=e.phase,t.teamScores=[e.teamScores[0],e.teamScores[1]],t.matchWinner=e.matchWinner,t.stormUntil=e.stormUntil,t.volcano.state=e.volcanoState,t.captures=e.captures.map(u=>({...u}));const a=new Map,l=new Set;for(const u of e.tanks){l.add(u.id),a.set(u.id,u.kind);let p=t.tanks.find(S=>S.id===u.id);const g=p?p.mpKind:void 0,_=p!==void 0&&!p.alive&&u.alive;if(!p||g!==u.kind||_){p=Tb(u),p.mpKind=u.kind,!u.human&&u.kind!=="player"&&t.brains.set(u.id,Ml(u.kind));const S=t.tanks.findIndex(M=>M.id===u.id);S>=0?t.tanks[S]=p:t.tanks.push(p)}const x=o?.get(u.id),m=x&&x.alive&&u.alive&&u.id!==r?s:1;p.x=x?Ln(x.x,u.x,m):u.x,p.z=x?Ln(x.z,u.z,m):u.z,p.heading=x?Nh(x.heading,u.heading,m):u.heading,p.speed=u.speed,p.turretYaw=x?Nh(x.turretYaw,u.turretYaw,m):u.turretYaw,p.gunPitch=x?Ln(x.gunPitch,u.gunPitch,m):u.gunPitch,p.alive=u.alive}t.tanks=t.tanks.filter(u=>l.has(u.id));const c=i?new Map(i.missiles.map(u=>[u.id,u])):null;t.missiles=e.missiles.map(u=>{const p=c?.get(u.id),g=p?Ln(p.x,u.x,s):u.x,_=p?Ln(p.y,u.y,s):u.y,x=p?Ln(p.z,u.z,s):u.z;return{id:u.id,pos:[g,_,x],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;t.shells=e.shells.map(u=>{const p=d?.get(u.id);return{id:u.id,owner:u.owner,pos:p?[Ln(p.x,u.x,s),Ln(p.y,u.y,s),Ln(p.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(t.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(t.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),t.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),t.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),t.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),t.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;t.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[Ln(f.x,e.bomber.x,s),Ln(f.y,e.bomber.y,s),Ln(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,t.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?t.abilities.set(u.id,{...u.ability}):t.abilities.delete(u.id);for(const u of e.gridDeltas)bb(t,u);t.events=e.events,Pm(t);for(const u of e.players)u.threat?t.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):t.threats.delete(u.id),u.lastHitSource?t.lastHitSource.set(u.id,u.lastHitSource):t.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class OA{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const n=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=n,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==z1){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,n=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:n}}sendCommand(e){if(!this.connected)return;const n=this.pendingCommand,i={...e,firePressed:e.firePressed||n?.firePressed===!0,deployPressed:e.deployPressed||n?.deployPressed===!0,selfDestruct:e.selfDestruct||n?.selfDestruct===!0,artilleryFire:e.artilleryFire||n?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||n?.artilleryCancel===!0,powerup:e.powerup??n?.powerup,aiOrder:e.aiOrder??n?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function Hh(t,e){return e<=0?0:Math.max(0,Math.min(1,t/e))}function Rb(t){const e=el(t);return{hull:Hh(Nn(t.hull,"hull")+Nn(t.turret,"hull"),t.maxHp.hull),core:Hh(Nn(t.hull,"core"),t.maxHp.core),drive:e.drive,weapon:e.weapon}}function u0(t,e=0){return t.filter(n=>n.id!==e&&n.alive).sort((n,i)=>n.id-i.id)}function Cb(t,e,n){if(t.length===0)return null;const i=t.findIndex(r=>r.id===e),s=i<0?0:(i+n+t.length)%t.length;return t[s].id}function wb(t,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${t.id}`}function Pb(t,e,n){if(n==="airburst")return 0;const i=Math.max(14,e*3.5);if(t>=i)return 0;const s=1-t/i;return Math.min(.85,s*(.25+e*.07))}function Db(t){return t<5?(1-t/5)*.18:0}const Lb=900,Ib=1400,zb=2200;function Ub(t){return t.cause==="selfDestruct"||t.source==="selfDestruct"?"SELF-DESTRUCT":t.source==="missile"?"MISSILE":t.source==="bomb"?"BOMBER":t.source==="volcano"?"VOLCANO":t.source==="meteor"?"METEOR":t.source==="artillery"?"ARTILLERY":t.source==="ammo"?"AMMO EXPLOSION":t.source==="mine"?"MINE":t.source==="caltrops"?"CALTROPS":t.source==="drone"?"BASE DRONE":t.by!==null?t.killerKind==="super"?`SUPERTANK AI-${t.by}`:`AI-${t.by}`:"THE ZONE"}function kb(t,e,n,i){return{stage:"explosion",startedAt:t,pos:[...e],killerId:n,bomberId:i}}function Nb(t,e,n){const i=e-t.startedAt;if(t.stage==="explosion"){const s=t.killerId!==null&&n;if(i>=(s?Lb:zb))return{...t,stage:s?"killer":"spectator",startedAt:e}}else if(t.stage==="killer"&&(!n||i>=Ib))return{...t,stage:"spectator",startedAt:e};return t}const Ed=3800939,rt=new Sy({antialias:!0});rt.setPixelRatio(Math.min(window.devicePixelRatio,2));rt.setSize(window.innerWidth,window.innerHeight);rt.info.autoReset=!1;document.body.appendChild(rt.domElement);const Qe=new Sx;Qe.background=new qe(0);Qe.fog=new Ju(0,60,260);const no=Qe.fog,Ke=new kn(60,window.innerWidth/window.innerHeight,.1,2e3),fo=document.getElementById("stats"),Td=new Fn({color:0,side:on}),To=ft(Ed,2.7),Ga=ft(3800939,2.7),Kr=ft(16729139,2.7),Hb=ft(1534772,2.4),Fb=ft(8002070,2.4),d0=ft(Ed,1.6),f0=ft(Ed,2),Ob=ft(16755251,2.8,{fog:!1}),Bb=new Fn({color:16739115,fog:!1,depthWrite:!1}),Gb=ft(16729139,2),Vb=ft(3531007,2),Ce=Sb(),bt=new URLSearchParams(window.location.search);let Tl=bt.get("perf")==="1";const It=bt.get("demo")==="1"||bt.get("ai")==="1",Wb=Math.max(1,Math.min(10,Number(bt.get("minutes")??5)||5)),Xb=Math.round(Wb*60*Vm),Yb=bt.get("seed")?Math.abs(Math.floor(Number(bt.get("seed"))||0))>>>0:11827170,qb=bt.get("map")==="maze"?"maze":bt.get("map")==="battleground"?"battleground":"classic",Kb=bt.get("mode")==="tdm"?"tdm":"ffa";It&&(Ce.map=qb,Ce.mode=Kb,Ce.ability="mines",Ce.director=!0,Ce.directorFirstPerson=!1);const ci=bt.get("webrtc"),Kn=(bt.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),h0=!It&&(ci==="host"||ci==="join")&&Kn.length>=4,bo=Kn||"LOBBY",ds=bt.get("mode")==="tdm"?"tdm":"ffa",fs=Math.max(2,Math.min(8,Number(bt.get("players")??2)||2)),hs=bt.get("map")==="maze"?"maze":bt.get("map")==="battleground"?"battleground":"classic",Ma=bt.get("ability"),ps=Ma==="scanner"||Ma==="shield"||Ma==="caltrops"?Ma:"mines",Fh=(bt.get("turn")??"").split(",").map(t=>t.trim()).filter(Boolean),Oh=bt.get("turnUser")??"",Bh=bt.get("turnPass")??"",$b=Fh.length&&Oh&&Bh?{urls:Fh,username:Oh,credential:Bh}:void 0,p0=bt.get("seed")?Math.abs(Math.floor(Number(bt.get("seed"))||0))>>>0:U1(Kn||bo),Zb=(bt.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),jb=(()=>{try{const t="vectorzone-peer-token";let e=sessionStorage.getItem(t);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(t,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),k=h0?pc(p0,hs,ps,ds,{humanCount:fs,ffaEdgeSpawns:ds==="ffa"}):It?pc(Yb,Ce.map,Ce.ability,Ce.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:Xb}):pc(11827170,Ce.map,Ce.ability,Ce.mode,{denseForest:Ce.map==="classic",ffaEdgeSpawns:!0});if(It&&Ce.mode==="ffa"){k.lives=999;const t=k.players.get(0);t&&(t.lives=999)}const Gh=It?Ml("slow"):null;let he=k.tanks[0],$e=0,Ze=null,In=null,ss=null,ii=null,sn=null,Va=!1,Un=new Map,Ft=null,io=0,Vh=-1,al=null,Cu=!1;const js=new Map;function wu(t){return zr(t,[0,fe,t.turret.size.z/2*fe+.15])}function Jb(){if(!al)return null;const t=wu(he),e={...he,...al},n=wu(e);return[t[0]-n[0],t[1]-n[1],t[2]-n[2]]}let Wh="",xr=null,vs="",$r="",vn=null,bn=null,Pu=null,Zr=null,Xh=0,gc=!1;function Du(t){Ft={x:t.x,z:t.z,heading:t.heading,speed:t.speed,turretYaw:t.turretYaw,gunPitch:t.gunPitch},io=0}function ll(t,e){return Math.atan2(Math.sin(t-e),Math.cos(t-e))}let Fi=1;const gt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Bt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},es={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Xe={x:0,y:0,z:0},Vn=t=>t,fn=(t,e)=>t+(e-t)*Fi,Yh=(t,e)=>t+ll(e,t)*Fi;function Qb(t){for(const e of t.tanks){if(!e.alive)continue;const n=Vn(e);n._px=e.x,n._pz=e.z,n._ph=e.heading,n._pt=e.turretYaw,n._pg=e.gunPitch}for(const e of t.shells){const n=Vn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}for(const e of t.defenseShots){const n=Vn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}for(const e of t.missiles){const n=Vn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}if(t.bomber){const e=Vn(t.bomber);e._px=t.bomber.pos[0],e._py=t.bomber.pos[1],e._pz=t.bomber.pos[2]}for(const e of t.drones){const n=Vn(e);n._px=e.x,n._py=e.y,n._pz=e.z}for(const e of t.chunks){const n=Vn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2],n._pa=e.angle}}function $s(t,e){const n=Vn(t);if(Ze||n._px===void 0||Fi>=1){e.x=t.x,e.z=t.z,e.heading=t.heading,e.turretYaw=t.turretYaw,e.gunPitch=t.gunPitch;return}e.x=fn(n._px,t.x),e.z=fn(n._pz,t.z),e.heading=Yh(n._ph,t.heading),e.turretYaw=Yh(n._pt,t.turretYaw),e.gunPitch=fn(n._pg,t.gunPitch)}function jr(t,e){const n=Vn(t);if(Ze||n._px===void 0||Fi>=1){e.x=t.pos[0],e.y=t.pos[1],e.z=t.pos[2];return}e.x=fn(n._px,t.pos[0]),e.y=fn(n._py,t.pos[1]),e.z=fn(n._pz,t.pos[2])}function eA(t,e){if(!e.alive){Du(e);return}const n=e.x-t.x,i=e.z-t.z,s=Math.hypot(n,i),r=ll(e.heading,t.heading),o=ll(e.turretYaw,t.turretYaw),a=e.gunPitch-t.gunPitch;if(s>5||Math.abs(r)>1.2){Du(e);return}(s>.6||Math.abs(r)>.3)&&(t.x+=n*.35,t.z+=i*.35,t.heading+=r*.35,t.speed+=(e.speed-t.speed)*.35),Math.abs(o)>.25&&(t.turretYaw+=o*.35),Math.abs(a)>.15&&(t.gunPitch+=a*.35)}function m0(){if(!ii)return;if(Cu){ii.textContent="RECONNECTING…";return}if(!ss){ii.textContent="CONNECTING…";return}if(ss.countdownEndsAt){const n=Math.max(0,ss.countdownEndsAt-Date.now());ii.textContent=n>0?`STARTING IN ${(n/1e3).toFixed(1)}S`:"STARTING…";return}const t=ss.players.length;if(t<2){ii.textContent="WAITING FOR PLAYERS";return}const e=ss.ready.length;ii.textContent=e<t?`${e} / ${t} READY`:"READY"}async function tA(){const t=`webrtc|${Kn}|${fs}|${hs}|${ps}`;if(Wh===t&&xr){vn&&(vn.src=xr);return}if($r!==t){$r=t,vn&&(vn.classList.add("mp-qr-loading"),vn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Kn),e.searchParams.set("players",String(fs)),e.searchParams.set("mode",ds),e.searchParams.set("map",hs),e.searchParams.set("ability",ps);for(const s of["turn","turnUser","turnPass","relay"]){const r=bt.get(s);r&&e.searchParams.set(s,r)}vs=e.toString(),Pu&&(Pu.value=vs);const{renderJoinQr:n}=await Sp(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=n(vs);if($r!==t)return;Wh=t,xr=i,vn&&(vn.src=i,vn.alt=`JOIN ${Kn}`,vn.classList.remove("mp-qr-loading")),bn&&(bn.textContent=`SCAN TO JOIN · ${Kn}`)}catch{bn&&(bn.textContent="QR UNAVAILABLE"),vn&&(vn.classList.remove("mp-qr-loading"),vn.alt="QR UNAVAILABLE")}finally{$r===t&&($r="")}}}async function nA(){if(!xr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(xr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),bn&&(bn.textContent="QR IMAGE COPIED");return}}catch{}const t=document.createElement("a");t.href=xr,t.download=`vectorzone-${bo}.png`,t.click(),bn&&(bn.textContent="QR IMAGE DOWNLOADED")}async function iA(){if(vs)try{await navigator.clipboard.writeText(vs),bn&&(bn.textContent="JOIN LINK COPIED")}catch{bn&&(bn.textContent=vs)}}function sA(){if(!sn)return;const t=[...Un.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);sn.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${bo}`;const n=document.createElement("div");n.className="mp-score-head",n.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of t){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===$e?`${s.name} (YOU)`:s.name;const l=document.createElement("span");l.textContent=String(s.score).padStart(6,"0");const c=document.createElement("span");c.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,l,c,d,f),i.append(r)}sn.append(e,n,i)}let qh=new Map,ni=null,Kh=null,ut=null,Wa=null;function ir(t,e=To,n="silhouette"){const i=Sd(t,n),s=new kt(i.faces,Td),r=ao(i.edges,e),o=new as;return o.add(s,r),{group:o,mesh:s,lines:r,rev:t.rev,grid:t,edgeStyle:n}}const Ms=[];let Cr=1/0;function Sa(t,e,n=""){if(t.rev===e.rev&&t.grid===e||Cr<=0)return;const i=performance.now(),s=Sd(e,t.edgeStyle);t.mesh.geometry.dispose(),t.lines.geometry.dispose(),t.mesh.geometry=s.faces,rd(t.lines,s.edges),t.rev=e.rev,t.grid=e,bl++,Cr-=performance.now()-i,Tl&&(Ms.push({label:n,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Ms.length>300&&Ms.shift())}function rA(t){const e={x0:0,y0:0,z0:0,x1:t.x-1,y1:t.y-1,z1:t.z-1},n=Math.max(t.x,t.y,t.z);if(n<24)return[e];const i=Math.floor(n/2),s={...e},r={...e};return t.x===n?(s.x1=i-1,r.x0=i):t.y===n?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function g0(t,e){let n=2166136261,i=!1;const s=t.size.x,r=t.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const l=a*s+o*s*r;for(let c=e.x0;c<=e.x1;c++){const d=l+c;t.cells[d]&&(i=!0,n=Math.imul(n^d+1,16777619))}}return{sig:n|0,hasCells:i}}function oA(t,e,n,i){const s=Md(t,e,i),r=new kt(s.faces,Td),o=ao(s.edges,n),a=new as;a.add(r,o);const l=g0(t,e);return a.visible=l.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:l.sig,edgeStyle:i}}function x0(t,e,n=!1,i="cells"){const s=new as,r={x0:0,y0:0,z0:0,x1:t.size.x-1,y1:t.size.y-1,z1:t.size.z-1},o=(n?[r]:rA(t.size)).map(a=>{const l=oA(t,a,e,i);return s.add(l.group),l});return{group:s,chunks:o,rev:t.rev,grid:t}}function aA(t,e,n){bl++,Tl&&(Ms.push({label:t,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-n,t:n}),Ms.length>300&&Ms.shift())}function lA(t,e,n){if(Cr<=0)return;const i=performance.now(),s=Md(e,t.bounds,t.edgeStyle);t.mesh.geometry.dispose(),t.lines.geometry.dispose(),t.mesh.geometry=s.faces,rd(t.lines,s.edges),Cr-=performance.now()-i,aA(n,t.bounds,i)}function cA(t,e,n){if(!(t.rev===e.rev&&t.grid===e)){for(const i of t.chunks){if(Cr<=0)return;const s=g0(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(lA(i,e,n),i.sig=s.sig)}t.rev=e.rev,t.grid=e}}const cl=k.mode==="tdm"?Ga:To,sr=ir(he.hull,cl),dn=ir(he.turret,cl),$h=new Map;function Zh(t){let e=$h.get(t);return e||(e=ft(t,2.4),$h.set(t,e)),e}dn.group.position.set(he.turretPivot.x,he.turretPivot.y,he.turretPivot.z);dn.group.rotation.order="YXZ";sr.group.add(dn.group);Qe.add(sr.group);let bl=0;const Lu=new Map,_0=t=>t==="depot"?Gb:t==="scan"||t==="beacon"?Vb:d0,v0=t=>t==="rocks"?"cells":"silhouette";for(const t of k.structures){const e=x0(t.grid,_0(t.kind),t.indestructible===!0,v0(t.kind));e.group.position.set(t.x,0,t.z),Qe.add(e.group),Lu.set(t.id,e)}const M0=new Fn({color:0,side:on}),bd=ft(1931834,1.2);let ul=new kt(new ht,M0),dl=$t(new Float32Array(6),bd);ul.frustumCulled=!1;dl.frustumCulled=!1;Qe.add(ul,dl);let jh=-1,Jh=0;const ya=new Map,Qh=ft(3800939,1.4,{transparent:!0,opacity:.4}),ep=ft(16755251,2),uA=(()=>{const t=[],e=[0,.8,0],n=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of n)t.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<n.length;i++){const s=n[i],r=n[(i+1)%n.length];t.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(t)})(),Ea=new Map,xc=new Map,tp=ft(3800939,1.2,{transparent:!0,opacity:.6}),np=ft(3531007,1.5,{transparent:!0,opacity:.55}),S0=ft(16726831,3.6,{transparent:!0,opacity:.8}),y0=new Fn({color:16726831,transparent:!0,opacity:.12,side:on,depthWrite:!1,fog:!1}),Iu=$t(new Float32Array(6),S0),rr=new kt(new ht,y0);rr.frustumCulled=!1;Qe.add(Iu,rr);let ip="",_c=0;const E0=ft(16758861,2,{transparent:!0,opacity:.85,fog:!1}),T0=new Fn({color:16758861,transparent:!0,opacity:.02,side:on,depthWrite:!1,fog:!1}),zu=$t(new Float32Array(6),E0),or=new kt(new ht,T0);or.frustumCulled=!1;Qe.add(zu,or);let sp="";const rp=t=>{const e=Math.sin(t*12.9898)*43758.5453;return e-Math.floor(e)},dA=ft(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),fA=ft(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),hA=ft(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),pA=ft(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const t of k.bases){const e=[];for(const r of t.stages){const o=r.radius;for(let a=0;a<48;a++){const l=a/48*Math.PI*2,c=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o,r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o)}}const n=t.stages[t.stages.length-1];e.push(n.x,.08,n.z,n.x,12,n.z),e.push(n.x-1,12,n.z,n.x+1,12,n.z),e.push(n.x,12,n.z-1,n.x,12,n.z+1),Qe.add($t(new Float32Array(e),t.team===0?dA:fA));const i=[],s=t.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(t.repairX+Math.sin(o)*s,.07,t.repairZ+Math.cos(o)*s,t.repairX+Math.sin(a)*s,.07,t.repairZ+Math.cos(a)*s)}i.push(t.repairX-1.4,.09,t.repairZ,t.repairX+1.4,.09,t.repairZ,t.repairX,.09,t.repairZ-1.4,t.repairX,.09,t.repairZ+1.4),Qe.add($t(new Float32Array(i),t.team===0?hA:pA))}let _n=0;const Ii=new Float32Array(432),b0=ft(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),fl=$t(Ii,b0);fl.visible=!1;Qe.add(fl);let vc=0;const so=new Map,Ta=new Map,ba=new Map,mA=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let gi=null;const gA=(()=>{const t=[];for(let n=0;n<24;n++){const i=n/24*Math.PI*2,s=(n+1)/24*Math.PI*2;t.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return t.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(t)})(),xA=ft(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),ar=$t(gA,xA);ar.visible=!1;Qe.add(ar);const _A=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),vA=ft(16755251,2.2,{fog:!1}),Aa=new Map,MA=xs+yo,SA=340,yA=(()=>{const t=[],e=(n,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=(o+1)/r*Math.PI*2;t.push(n+Math.sin(a)*s,0,i+Math.cos(a)*s,n+Math.sin(l)*s,0,i+Math.cos(l)*s)}};e(0,0,MA,48);for(let n=0;n<4;n++){const i=n/4*Math.PI*2;e(Math.sin(i)*xs,Math.cos(i)*xs,yo,20)}return t.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(t)})(),A0=ft(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),lr=$t(yA,A0);lr.visible=!1;Qe.add(lr);const Wn={x:0,y:0,has:!1,click:!1,cancel:!1};rt.domElement.addEventListener("pointermove",t=>{Wn.x=t.clientX/window.innerWidth*2-1,Wn.y=-(t.clientY/window.innerHeight)*2+1,Wn.has=!0});rt.domElement.addEventListener("pointerdown",t=>{t.button===0&&(Wn.click=!0)});window.addEventListener("keydown",t=>{t.code==="Escape"&&(Wn.cancel=!0)});let Mc=!1;const op=new zx,ap=new ke,EA=new Ui(new N(0,1,0),0),Sc=new N;let Ao=!1;window.addEventListener("keydown",t=>{t.code==="KeyX"&&(Ao=!Ao)});const lp=new Float32Array(4096),hl=$t(new Float32Array(6),ft(16729139,1,{transparent:!0,opacity:.7}));hl.visible=!1;Qe.add(hl);const R0=ft(1931834,.9,{transparent:!0,opacity:.5}),Ht=new Float32Array(18),Xa=$t(Ht,R0);Qe.add(Xa);const Et=j1();Et.selfDestructButton.addEventListener("click",rb);let cp=-1e9;const Zs=[];let up=!1;const zi=[],dp=Math.ceil(B1/1e3*60);function C0(){if(!he.alive)return null;const t=k.threats.get($e);if(!t||t.from===$e)return null;const e=k.tick-t.tick;if(e<0||e>dp)return null;const n=k.lastHitSource.get($e);if(n!=="shell"&&n!=="missile"&&n!=="bomb")return null;const i=k.tanks.find(a=>a.id===t.from),s=k.awareness.get($e)?.get(t.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:X1(r-he.x,o-he.z,yd(he.heading,he.turretYaw)),progress:e/dp}}const w0="vectorzone-scores";function TA(){try{return JSON.parse(localStorage.getItem(w0)??"[]")}catch{return[]}}function bA(){const t=qn[Ce.palette%qn.length],e=document.createElement("div");if(e.id="gameover",Ze&&k.mode==="tdm"){const r=k.teamScores[0],o=k.teamScores[1],a=k.matchWinner!==null,l=a?k.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=document.createElement("h1");c.textContent=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(c,d),ci==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>Ze?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(Ze){const r=[...Un.values()].sort((c,d)=>d.score-c.score||d.kills-c.kills||c.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),l=document.createElement("tr");for(const c of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=c,l.append(d)}a.append(l);for(const c of r){const d=document.createElement("tr");c.id===$e&&(d.className="me");const f=document.createElement("td");f.textContent=c.id===$e?`${c.name} (YOU)`:c.name;const u=document.createElement("td");u.textContent=String(c.score).padStart(6,"0");const p=document.createElement("td");p.textContent=`${c.kills} / ${c.deaths}`;const g=document.createElement("td");g.textContent=c.streak>0?`x${c.streak}`:"—",d.append(f,u,p,g),a.append(d)}if(e.append(a),ci==="host"){const c=document.createElement("button");c.type="button",c.textContent="REMATCH",c.onclick=()=>Ze?.rematch(),e.append(c)}else{const c=document.createElement("p");c.className="hint",c.textContent="WAITING FOR HOST TO REMATCH",e.append(c)}document.body.append(e);return}if(k.mode==="tdm"){const r=k.teamScores[0],o=k.teamScores[1],a=k.matchWinner!==null,l=a?k.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const n=TA();n.push({score:k.score,date:new Date().toISOString().slice(0,10)}),n.sort((r,o)=>o.score-r.score);const i=n.slice(0,5);try{localStorage.setItem(w0,JSON.stringify(i))}catch{}e.style.color=t.hud;const s=k.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(k.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===k.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",t=>{t.code!=="KeyR"||k.phase!=="over"||(Ze?ci==="host"&&Ze.rematch():location.reload())});function AA(){const t=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new ht;return e.setAttribute("position",new lt(t,3)),e}const P0=new td(.28,1.4,4);P0.rotateX(Math.PI/2);function RA(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const n=new Rx(t);return n.colorSpace=Tn,n}const CA=new Vp({map:RA(),transparent:!0,fog:!1,depthWrite:!1,blending:po});function wA(){const t=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new ht;return e.setAttribute("position",new lt(t,3)),e}const Ra=new N(0,he.turret.size.y*fe+.25,-.9),fp=new bs().setFromAxisAngle(new N(0,1,0),Math.PI);sb();const Vi=document.createElement("div");Vi.id="touch-controls";Vi.hidden=!0;const Uu=bt.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,D0=[];let ku=null;const hp=t=>{const e=document.createElement("div");e.className=`touch-stick touch-${t}`;const n=document.createElement("div");n.className="touch-knob",e.append(n);let i=!1,s=-1;const r=l=>{const c=e.getBoundingClientRect(),d=Math.max(1,c.width/2);let f=(l.clientX-(c.left+d))/d,u=(l.clientY-(c.top+d))/d;const p=Math.hypot(f,u);p>1&&(f/=p,u/=p);const g=.12;f=Math.abs(f)<g?0:f,u=Math.abs(u)<g?0:u,n.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,_a(t==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,n.style.transform="translate(0, 0)",_a(t==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),i=!0,s=l.pointerId;try{e.setPointerCapture(l.pointerId)}catch{}r(l)}),e.addEventListener("pointermove",l=>{!i||l.pointerId!==s||(l.preventDefault(),r(l))});const a=l=>{l.pointerId===s&&(l.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},Nu=(t,e,n,i)=>{const s=document.createElement("button");s.type="button",s.textContent=t,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}n()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},Jr=(t,e,n="")=>Nu(t,n,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(Uu){document.body.classList.add("touch");const t=hp("drive"),e=hp("aim"),n=document.createElement("div");n.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let p=1;p<=4;p++){const g=Jr(i[p-1],`Digit${p}`,"touch-power");g.title=`${p}: ${i[p-1]}`,D0.push(g),n.append(g)}const s=document.createElement("div");s.className="touch-cluster",s.append(n,t);const r=Nu("FIRE","touch-fire",()=>va("fire",!0),()=>va("fire",!1)),o=Nu("DEPLOY","touch-deploy",()=>va("deploy",!0),()=>va("deploy",!1));ku=o;const a=Jr("VIEW","KeyC","touch-view"),l=document.createElement("div");l.className="touch-action-row",l.append(o,a);const c=document.createElement("button");c.type="button",c.className="touch-fullscreen",c.textContent="⛶",c.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(c.textContent="HOME",c.title="Add to Home Screen for fullscreen",c.onclick=()=>Et.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):c.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const d=document.createElement("div");d.className="touch-orders",d.hidden=k.mode!=="tdm",d.append(Jr("FOLLOW","KeyF","touch-order"),Jr("CAPTURE","KeyG","touch-order"),Jr("DEFEND","KeyH","touch-order"));const f=document.createElement("div");f.className="touch-cluster",f.append(c,l,r,e),Vi.append(s,d,f),document.body.append(Vi);const u=document.createElement("div");u.id="rotate-hint",u.textContent="ROTATE TO LANDSCAPE",document.body.append(u)}const En=xb(Qe);let Js=En.makeGrid(qn[0].gridCenter,qn[0].grid);Qe.add(Js);const zt=new ob(1024,!1);Qe.add(zt.object);let yc=0;const ri=gb(rt,Qe,Ke),Ae={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},Ya=new H1;let pp=Ce.map,mp=Ce.mode,gp=Ce.ability,Ut=!1,xp=null;function Ad(t){if(t.map!==pp){pp=t.map,gr(t),location.reload();return}if(t.mode!==mp){mp=t.mode,gr(t),location.reload();return}if(t.ability!==gp){gp=t.ability,!Ut&&Tr.includes(t.ability)&&k.abilities.set(0,br(t.ability)),gr(t);return}const e=qn[t.palette%qn.length];Ke.fov=t.fov,Ke.updateProjectionMatrix(),rt.setPixelRatio(Math.min(window.devicePixelRatio,2)*t.res),rt.setSize(window.innerWidth,window.innerHeight),ri.resize(window.innerWidth,window.innerHeight);const n=rt.getDrawingBufferSize(new ke);rm(n.x,n.y,rt.getPixelRatio()),To.color.setHex(e.world),d0.color.setHex(e.world),f0.color.setHex(e.world),bd.color.setHex(e.rubble),R0.color.setHex(e.dim),En.mountainMat.color.setHex(e.dim),En.volcanoMat.color.setHex(e.dim),En.moonMat.color.setHex(e.moon),En.setSky(e.skyTop,e.skyHorizon),En.groundMat.color.setHex(e.ground),En.mountainFaceMat.color.setHex(e.mountain),En.volcanoFaceMat.color.setHex(e.volcano),no.color.setHex(e.skyHorizon),Qe.background.setHex(e.skyTop),Qe.remove(Js),Js.geometry.dispose(),Js.material.dispose(),Js=En.makeGrid(e.gridCenter,e.grid),Qe.add(Js);const i=new qe(e.world);Ae.tracer=[i.r*.7+.2,i.g*.7+.2,i.b*.7+.2],Ae.spark=[i.r*.4,i.g*.9,i.b*.5],Ae.hazard=e.hazard,Ae.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const s=new qe(e.dim);Ae.smoke=[s.r*.6,s.g*.6,s.b*.6],fo.style.color=e.hud,fo.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,ri.bloom.strength=t.bloom;const r=ri.crt.uniforms;r.uScan.value=.22*t.crt,r.uVignette.value=.6*t.crt,r.uBarrel.value=.06*t.crt,r.uPersist.value=t.safe?0:.3*t.crt,r.uRoll.value=t.safe?0:.08*t.crt,r.uSafe.value=t.safe?1:0,Td.visible=!t.wireframe,M0.visible=!t.wireframe,!t.mouseAim&&!(It&&t.director&&!t.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),fo.style.display=t.showUi&&t.devMode?"":"none",Ao=t.devMode,Tl=t.devMode||bt.get("perf")==="1",L0()}const wr=document.createElement("button");wr.id="options-toggle";wr.textContent="OPTIONS";const pl=yb(Ce,qn.map(t=>t.label),Ad);wr.onclick=()=>pl.classList.toggle("open");document.body.append(wr,pl);Ad(Ce);let Ro=!1,Hu=!1;const st={active:!1,pos:new N,yaw:0,pitch:0,keys:new Set,dragging:!1},PA=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let ml=0,Co=0,qa=!1;const _p=.0022,Ca=.6;function DA(){st.active=!0,st.pos.copy(Ke.position);const t=new jn().setFromQuaternion(Ke.quaternion,"YXZ");st.yaw=t.y,st.pitch=t.x}function LA(t){st.active||DA();const e=(st.keys.has("ShiftLeft")||st.keys.has("ShiftRight")?70:22)*t,n=new bs().setFromEuler(new jn(st.pitch,st.yaw,0,"YXZ")),i=new N(0,0,-1).applyQuaternion(n).normalize(),s=new N(1,0,0).applyAxisAngle(new N(0,1,0),st.yaw);st.keys.has("KeyW")&&st.pos.addScaledVector(i,e),st.keys.has("KeyS")&&st.pos.addScaledVector(i,-e),st.keys.has("KeyD")&&st.pos.addScaledVector(s,e),st.keys.has("KeyA")&&st.pos.addScaledVector(s,-e),st.keys.has("KeyE")&&(st.pos.y+=e),st.keys.has("KeyQ")&&(st.pos.y-=e),Ke.position.copy(st.pos),Ke.quaternion.copy(n)}function L0(){const t=Ce.showUi;Et.canvas&&(Et.canvas.style.display=t?"":"none");const e=document.getElementById("alerts");e&&(e.style.display=t?"":"none"),Et.selfDestructButton&&(Et.selfDestructButton.style.display=t?"":"none"),typeof wr<"u"&&(wr.style.display=t?"":"none"),typeof pl<"u"&&!t&&pl.classList.remove("open"),typeof Vi<"u"&&(Vi.hidden=!t||!Ut||k.phase==="over"),fo.style.display=t&&Ce.devMode?"":"none"}function I0(){const t=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),n=document.getElementById("setting-ui");t&&(t.checked=Ce.director),e&&(e.checked=Ce.directorFirstPerson),n&&(n.checked=Ce.showUi)}function IA(){Ce.showUi=!Ce.showUi,gr(Ce),I0(),L0()}function zA(){!It||!Ce.director||(Ce.directorFirstPerson=!Ce.directorFirstPerson,gr(Ce),I0(),Ce.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function UA(t){const n=t.target?.tagName;return n==="INPUT"||n==="SELECT"||n==="TEXTAREA"}window.addEventListener("keydown",t=>{if(!UA(t)){if(t.code==="KeyU"){IA();return}if(t.code==="KeyV"){zA();return}It&&Ce.director&&!Ce.directorFirstPerson&&PA.has(t.code)&&(st.keys.add(t.code),t.preventDefault())}});window.addEventListener("keyup",t=>{st.keys.delete(t.code)});window.addEventListener("blur",()=>st.keys.clear());rt.domElement.addEventListener("click",()=>{if(It){if(!Ce.director||Ce.directorFirstPerson)return;rt.domElement.requestPointerLock?.();return}!Ce.mouseAim||!Ut||k.artilleryAim!==null||k.bomber?.playerControlled||rt.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===rt.domElement&&(ml=he.heading+he.turretYaw,Co=he.gunPitch,qa=!0)});document.addEventListener("mousemove",t=>{!Ce.mouseAim||It||document.pointerLockElement===rt.domElement&&(ml-=t.movementX*_p,Co=Math.max(dm,Math.min(fm,Co-t.movementY*_p)))});rt.domElement.addEventListener("pointerdown",t=>{if(!(!It||!Ce.director||Ce.directorFirstPerson)){st.dragging=!0;try{rt.domElement.setPointerCapture(t.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{st.dragging=!1});rt.domElement.addEventListener("pointermove",t=>{if(!It||!Ce.director||Ce.directorFirstPerson||!st.dragging||document.pointerLockElement===rt.domElement)return;const e=.0025;st.yaw-=t.movementX*e,st.pitch=Math.max(-1.5,Math.min(1.5,st.pitch-t.movementY*e))});document.addEventListener("mousemove",t=>{if(!It||!Ce.director||Ce.directorFirstPerson||document.pointerLockElement!==rt.domElement)return;const e=.0022;st.yaw-=t.movementX*e,st.pitch=Math.max(-1.5,Math.min(1.5,st.pitch-t.movementY*e))});const z0="vectorzone-radar-range";let ms=O1;try{const t=Number(localStorage.getItem(z0));uo.some(e=>e===t)&&(ms=t)}catch{}function Fu(t){const e=G1(ms,t);if(e!==ms){ms=e;try{localStorage.setItem(z0,String(ms))}catch{}}}window.addEventListener("wheel",t=>{!Ut||t.ctrlKey||t.metaKey||t.deltaY===0||(t.preventDefault(),Fu(t.deltaY<0))},{passive:!1});window.addEventListener("keydown",t=>{Ut&&(t.code==="BracketLeft"?Fu(!1):t.code==="BracketRight"&&Fu(!0))});window.addEventListener("keydown",t=>{t.code==="KeyC"&&(k.bomber?.playerControlled?Hu=!Hu:Ro=!Ro),!he.alive&&(t.code==="ArrowLeft"||t.code==="ArrowRight")&&(ni=Cb(u0(k.tanks,$e),ni,t.code==="ArrowRight"?1:-1))});function Ec(t,e,n){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;zt.spawn(t+Math.sin(s)*n,.02,e+Math.cos(s)*n,0,0,0,20,Ae.scorch[0],Ae.scorch[1],Ae.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const Ka={cam:null},U0=4e3,ho=[];function kA(t){ho.push(t),ho.length>U0&&ho.shift()}const NA={samples:ho,limit:U0,reset:()=>{ho.length=0}};window.__vz={world:k,renderer:rt,debug:Ka,perf:NA,hud:Et,get radarRange(){return ms},get threatBearing(){return C0()},get killfeed(){return zi},get mpShellOffsets(){return js},get mpPrediction(){return Ft},get mpAuthTank(){return al},get chase(){return Ro},get mpSession(){return Ze},get mpPlayers(){return Un},get enemyBodies(){return so},get rebuildLog(){return Ms},aa:Ya,camera:Ke,turretObj:dn.group,step:(t,e)=>{for(let n=0;n<e;n++)r0(k,t)},get rebuilds(){return bl},get spectatorId(){return ni},get deathStage(){return ut?.stage??null},get deathLabel(){return Wa},post:ri,scene:Qe,command:a0,sample:t=>{const n=rt.getDrawingBufferSize(new ke),i=Math.floor(n.x/2-96/2),s=Math.floor(n.y/2-96/2);if(t){ri.composer.renderToScreen=!1,ri.composer.render();const a=new Uint8Array(9216*4);return rt.readRenderTargetPixels(ri.composer.readBuffer,i,s,96,96,a),ri.composer.renderToScreen=!0,vp(a,96)}const r=new Rn(n.x,n.y,{type:Zn});rt.setRenderTarget(r),rt.render(Qe,Ke);const o=new Uint8Array(9216*4);return rt.readRenderTargetPixels(r,i,s,96,96,o),rt.setRenderTarget(null),r.dispose(),vp(o,96)}};function vp(t,e){let n=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,d=t[c]+t[c+1]+t[c+2];s[a]+=d,d>60&&(n++,i[0]+=t[c],i[1]+=t[c+1],i[2]+=t[c+2])}n&&(i[0]/=n,i[1]/=n,i[2]/=n);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:n,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let vi=0,wo=performance.now(),Tc=0,wa=0,Mp=0;const Ou=Eb(Ce,Ad,()=>{Ut=!0,Eo(),vi=0,wo=performance.now(),Ou.remove()});if(It)Ut=!0,Eo(),vi=0,wo=performance.now(),Ou.remove();else if(!h0)document.body.append(Ou);else{const t=document.createElement("div");t.id="mp-connect",t.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(t),sn=document.createElement("div"),sn.id="mp-scoreboard",sn.hidden=!0,document.body.append(sn),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),Va=!0,sn&&(sn.hidden=!Ut))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),Va=!1,sn&&(sn.hidden=!0))}),window.addEventListener("blur",()=>{Va=!1,sn&&(sn.hidden=!0)});const e=(i,s="")=>{ss=i,t.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${bo}`;const a=document.createElement("p");a.className="mp-lobby-sub";const l=i?.mode??ds,c=i?.map??hs,d=i?.ability??ps,f=i?.capacity??fs;a.textContent=`${f} PLAYER ${l.toUpperCase()} · ${c.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const x of i.players){const m=document.createElement("li"),S=document.createElement("i");S.style.background=`#${x.color.toString(16).padStart(6,"0")}`;const M=document.createElement("span");M.textContent=x.id===$e?`${x.name} (YOU)`:x.name;const v=document.createElement("span");v.className="mp-ready-mark",v.textContent=i.ready.includes(x.id)?"READY":"—",m.append(S,M,v),u.append(m)}else{const x=document.createElement("li");x.textContent=s||"WAITING FOR PLAYERS",u.append(x)}const p=document.createElement("p");p.className="mp-lobby-status",p.textContent="CONNECTING…",ii=p;const g=document.createElement("div");if(g.className="mp-lobby-ready",i&&i.players.some(x=>x.id===$e)){const x=i.ready.includes($e),m=document.createElement("button");m.type="button",m.textContent=x?"CANCEL READY":"READY",m.onclick=()=>Ze?.setReady(!x),g.append(m)}const _=()=>{const x=document.createElement("div");x.className="mp-lobby-qr";const m=document.createElement("img");m.width=190,m.height=190,m.alt="BUILDING QR…",m.className="mp-qr-loading",vn=m;const S=document.createElement("p");S.className="mp-qr-note",S.textContent="SCAN TO JOIN",bn=S;const M=document.createElement("input");M.type="text",M.readOnly=!0,M.className="mp-qr-link",M.placeholder="BUILDING JOIN LINK…",M.value=vs,Pu=M;const v=document.createElement("div");v.className="mp-qr-actions";const A=document.createElement("button");A.type="button",A.textContent="COPY QR",A.onclick=()=>{nA()};const R=document.createElement("button");return R.type="button",R.textContent="COPY LINK",R.onclick=()=>{iA()},v.append(A,R),x.append(m,S,M,v),x};if(ci==="host"){const x=document.createElement("div");x.className="mp-host-settings";const m=document.createElement("p");m.className="mp-qr-note",m.textContent="HOST SETTINGS",x.append(m);const S=document.createElement("div");S.className="mp-host-setting-row";const M=(Q,$,U)=>{const P=document.createElement("label"),O=document.createElement("span");O.textContent=Q;const W=document.createElement("select");for(const[ie,xe]of $){const we=document.createElement("option");we.value=ie,we.textContent=xe,W.append(we)}return W.value=U,P.append(O,W),S.append(P),W},v=M("MODE",[["ffa","FFA"],["tdm","TDM"]],i?.mode??ds),A=M("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??hs),R=M("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??ps),w=Math.max(2,i?.players.length??2),L=M("PLAYERS",Array.from({length:9-w},(Q,$)=>{const U=$+w;return[String(U),String(U)]}),String(Math.max(w,i?.capacity??fs))),T=document.createElement("button");T.type="button",T.textContent="APPLY & RESTART LOBBY",T.onclick=()=>{Ze?.rehost({mode:v.value==="tdm"?"tdm":"ffa",map:A.value==="maze"?"maze":A.value==="classic"?"classic":"battleground",ability:R.value,players:Number(L.value)})};const E=document.createElement("p");E.className="mp-qr-note",E.textContent="Changing settings restarts the lobby and clears ready state.",x.append(S,T,E);const z=document.createElement("div");z.className="mp-lobby-code";const F=document.createElement("p");F.className="mp-qr-note",F.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const q=document.createElement("input");q.type="text",q.readOnly=!0,q.className="mp-online-code",q.value=Kn;const K=document.createElement("button");K.type="button",K.textContent="COPY CODE",K.onclick=()=>{navigator.clipboard.writeText(Kn).then(()=>{F.textContent="JOIN CODE COPIED"}).catch(()=>{q.select()})},z.append(F,q,K),r.append(o,a,u,x,g,z,_(),p),tA()}else r.append(o,a,u,g,p);t.append(r),m0()};e(null,`CONNECTING TO ${bo}…`);const n=i=>{Ze=i,i.onWelcome=s=>{Cu=!1,$e=s,he=k.tanks.find(r=>r.id===s)??k.tanks[0],e(Ze?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(ci==="join"&&(s.mode!==ds||s.map!==hs||s.ability!==ps||s.capacity!==fs)){const r=new URL(window.location.href);r.searchParams.set("players",String(s.capacity)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(r.toString()),120);return}e(s)},i.onStarted=()=>{ss=null,ii=null,Ut=!0,Eo(),vi=0,wo=performance.now(),t.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{t.isConnected||document.body.append(t),t.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,t.append(r)},i.onClose=s=>{s&&(Cu=!0,Ft=null,Ut=!1,t.isConnected||document.body.append(t),e(null,"CONNECTION LOST"),ii&&(ii.textContent="RECONNECTING…"))}};{t.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=ci==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Kn}…`,t.append(i),Sp(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-C7achPiR.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Kn,name:Zb,players:fs,map:hs,ability:ps,mode:ds,seed:p0,relayOnly:bt.get("relay")==="1",turn:$b,token:jb};n(ci==="host"?new s(o):new r(o))}).catch(()=>{t.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",t.append(s)})}}function k0(t){requestAnimationFrame(k0);const e=performance.now(),n=Math.min((t-wo)/1e3,.25);wo=t,vi+=n,(!It||!Ce.director)&&st.active&&(st.active=!1,st.keys.clear());let i=a0(n);if(It){const h=i.aiOrder,I=k.tanks.find(D=>D.id===$e);I?.alive&&Gh?i=km(k,Gh,I):i={...Ni(),firePressed:!0},h&&(i.aiOrder=h)}if(he.alive||(qa=!1),Ce.mouseAim&&!It&&Ut&&he.alive&&!k.artilleryAim&&!k.bomber?.playerControlled&&document.pointerLockElement===rt.domElement){qa||(ml=he.heading+he.turretYaw,Co=he.gunPitch,qa=!0);const h=ll(ml,he.heading+he.turretYaw),I=Co-he.gunPitch;i.turretYaw=Math.max(-Ca,Math.min(Ca,h*2.6)),i.gunPitch=Math.max(-Ca,Math.min(Ca,I*2.6))}if(document.pointerLockElement===rt.domElement&&(k.artilleryAim!==null||k.bomber?.playerControlled||k.phase==="over")&&document.exitPointerLock(),ci==="host"&&Ut&&(document.hidden?gc=!0:gc&&(gc=!1,Et.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),Vi&&(Vi.hidden=!Ce.showUi||!Ut||k.phase==="over"),Uu){const h=Ze?In?.powerups:k.powerups;if(h){const D=[h.missile,h.supertank,h.bomber,h.artillery];D0.forEach((V,Y)=>{V.disabled=!D[Y],V.classList.toggle("ready",D[Y])})}const I=k.abilities.get($e);ku&&(ku.textContent=I?`DEPLOY ${I.charges}`:"DEPLOY")}Ze&&!Ut&&m0(),Ze&&sn&&Va&&Ut&&(sn.hidden=!1,sA()),Ut&&k.artilleryAim&&Mc&&(ap.set(Wn.x,Wn.y),op.setFromCamera(ap,Ke),op.ray.intersectPlane(EA,Sc)&&(i.artilleryAim={x:Sc.x,z:Sc.z}),Wn.click&&(i.artilleryFire=!0),Wn.cancel&&(i.artilleryCancel=!0));const s=[];let r=0,o=0;if(Ze){if(Ut){const h=Ze.consume();if(h){qh=Ab(k,h.snapshot,{previous:h.previous,alpha:h.alpha,localTankId:$e}),Un=new Map(h.snapshot.players.map(re=>[re.id,re])),In=Un.get($e)??null;const I=In?.color;k.mode==="tdm"?cl.color.setHex(he.team===0?3800939:16729139):I!==void 0&&cl.color.setHex(I),k.artilleryAim=In?.artilleryAim??null,k.artilleryWatchUntil=In?.artilleryWatchUntil??0;const D=h.snapshot.tanks.find(re=>re.id===$e);al=D??null;const V=k.artilleryAim!==null||k.tick<k.artilleryWatchUntil;if(!D||!D.alive||V||k.bomber?.playerControlled===!0)Ft=null;else if(Ft?h.snapshot.tick!==Vh&&eA(Ft,D):Du(D),Vh=h.snapshot.tick,Ft){for(io=Math.min(io+n,rn*4);io>=rn;){const re={...he,...Ft};gm(re,i,rn,k.arenaHalf),Ft.x=re.x,Ft.z=re.z,Ft.heading=re.heading,Ft.speed=re.speed,Ft.turretYaw=re.turretYaw,Ft.gunPitch=re.gunPitch,io-=rn}he.x=Ft.x,he.z=Ft.z,he.heading=Ft.heading,he.speed=Ft.speed,he.turretYaw=Ft.turretYaw,he.gunPitch=Ft.gunPitch}const Y=new Set(k.shells.map(re=>re.id));for(const re of js.keys())Y.has(re)||js.delete(re);for(const re of k.shells)if(re.owner===$e&&!js.has(re.id)){const se=Jb();se&&js.set(re.id,se)}s.push(...h.events),o=1}}Ut&&Ze.connected&&(i.aimDir=_u(he),Ze.sendCommand(i),Eo(i)),Ut&&performance.now()-Xh>2e3&&(Xh=performance.now(),Ze.connectionInfo().then(h=>{Zr=h})),vi=0}else if(Ut&&k.phase!=="over"){if(!It&&k.tick>0){const h=gt.heading+gt.turretYaw,I=Math.cos(gt.gunPitch);i.aimDir=[I*Math.sin(h),Math.sin(gt.gunPitch),I*Math.cos(h)]}for(;vi>=rn;){const h=performance.now();Ze||Qb(k),r0(k,[i]),Eo(i),r+=performance.now()-h,s.push(...k.events),vi-=rn,o++}Ze||(Fi=Math.max(0,Math.min(1,vi/rn)))}else vi=0,Fi=1;(o>0||k.artilleryAim===null)&&(Wn.click=!1,Wn.cancel=!1);const a=performance.now();Cr=4,he=k.tanks.find(h=>h.id===$e)??k.tanks[0],$s(he,gt),he.alive&&(ut=null,Wa=null),Sa(sr,he.hull,"player-hull"),Sa(dn,he.turret,"player-turret");const l=k.volcano.state,c=l==="erupt"?50:l==="rumble"?18:l==="cooldown"?10:3;for(yc+=n;yc>=1/c;){yc-=1/c;const h=l==="erupt",I=h?45:l==="rumble"?28:12,D=h&&Math.random()<.4;zt.spawn(En.crater.x+(Math.random()-.5)*I,En.crater.y+(Math.random()-.5)*8,En.crater.z+(Math.random()-.5)*I,(Math.random()-.5)*(h?12:4)+(h?6:0),(h?16:6)+Math.random()*(h?14:5),(Math.random()-.5)*(h?12:4),(h?10:5)+Math.random()*(h?8:4),D?Ae.hazard[0]:Ae.smoke[0]*1.4,D?Ae.hazard[1]:Ae.smoke[1]*1.4,D?Ae.hazard[2]:Ae.smoke[2]*1.4,(h?12:l==="rumble"?6:2.5)+Math.random()*(h?18:5))}if(En.volcanoMat.color.setHex(l==="erupt"?16739115:l==="rumble"?9062944:qn[Ce.palette%qn.length].dim),Ut&&k.phase==="play")for(const h of Ya.update(n,Math.random,yd(he.heading,he.turretYaw)))if(h.kind==="tracer")zt.spawn(h.pos[0],h.pos[1],h.pos[2],h.dir[0]*80,h.dir[1]*80,h.dir[2]*80,.18,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],7);else{for(let I=0;I<10;I++){const D=Math.random()*Math.PI*2,V=(Math.random()-.5)*2,Y=Math.hypot(Math.sin(D),V,Math.cos(D))||1;zt.spawn(h.pos[0],h.pos[1],h.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(D)/Y,V/Y,Math.cos(D)/Y)}for(let I=0;I<24;I++){const D=Math.random()*Math.PI*2,V=(Math.random()-.5)*2,Y=12+Math.random()*10;zt.spawn(h.pos[0],h.pos[1],h.pos[2],Math.sin(D)*Y,V*Y,Math.cos(D)*Y,1+Math.random()*.6,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],1.5+Math.random()*1.5)}}else Ya.clear();zt.update(n);const d=k.bomber?.playerControlled?k.bomber:null,f=d?d.pos[0]:gt.x,u=d?d.pos[2]:gt.z,p=It&&Ce.director||k.artilleryAim!==null||k.tick<k.artilleryWatchUntil,g=p?1/0:260,_=d?300:g,x=d?320:g,m=_+(p?0:28),S=x+(p?0:32);sr.group.visible=he.alive&&!k.bomber?.playerControlled;let M=0;for(const h of k.structures){let I=Lu.get(h.id);I||(I=x0(h.grid,_0(h.kind),h.indestructible===!0,v0(h.kind)),I.group.position.set(h.x,0,h.z),Qe.add(I.group),Lu.set(h.id,I)),cA(I,h.grid,`${h.kind}#${h.id}`);const D=Math.hypot(h.x-f,h.z-u),V=I.shown??!1;I.shown=V?D<m:D<_,I.group.visible=I.shown,I.group.visible&&M++}if(k.rubbleRev!==jh&&t>=Jh){jh=k.rubbleRev,Jh=t+120;const h=_b(k.rubble);ul.geometry.dispose(),dl.geometry.dispose(),ul.geometry=h.faces,rd(dl,h.edges),bl++}for(const h of k.chunks){let I=ya.get(h.id);I||(I=ao(vb(h.cells),bd),ya.set(h.id,I),Qe.add(I));const D=Vn(h);!Ze&&D._px!==void 0&&Fi<1?(Xe.x=fn(D._px,h.pos[0]),Xe.y=fn(D._py,h.pos[1]),Xe.z=fn(D._pz,h.pos[2]),I.position.set(Xe.x,Xe.y,Xe.z),I.rotation.set(fn(D._pa,h.angle)*.7,fn(D._pa,h.angle),0)):(I.position.set(h.pos[0],h.pos[1],h.pos[2]),I.rotation.set(h.angle*.7,h.angle,0))}for(const[h,I]of ya)k.chunks.some(D=>D.id===h)||(Qe.remove(I),I.geometry.dispose(),ya.delete(h));for(const h of k.mines){let I=Ea.get(h.id);if(!I){const D=$t(uA,h.armed?ep:Qh);Qe.add(D),I={lines:D,armed:h.armed},Ea.set(h.id,I)}I.armed!==h.armed&&(I.armed=h.armed,I.lines.material=h.armed?ep:Qh),I.lines.position.set(h.x,0,h.z),I.lines.visible=h.armed||Math.floor(k.tick/8)%2===0}for(const[h,I]of Ea)k.mines.some(D=>D.id===h)||(Qe.remove(I.lines),I.lines.geometry.dispose(),Ea.delete(h));for(const h of k.shells){const I=js.get(h.id),D=I?.[0]??0,V=I?.[1]??0,Y=I?.[2]??0;jr(h,Xe),zt.spawn(Xe.x+D,Xe.y+V,Xe.z+Y,h.dir[0]*60,h.dir[1]*60,h.dir[2]*60,.06,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],2.5)}for(const h of k.droneShots)zt.spawn(h.pos[0],h.pos[1],h.pos[2],h.dir[0]*45,h.dir[1]*45,h.dir[2]*45,.06,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],2);for(const h of k.tanks){if(h.id===$e)continue;let I=so.get(h.id);if(!I){if(h.stationary){const Y=ft(h.team===0?3800939:16729139,2.4),re=h.team===0?Hb:Fb,se=h.dormant?re:Y;I={hull:ir(h.hull,se),turret:ir(h.turret,se),turretMats:{active:Y,dim:re}}}else{const Y=Ze&&h.human?Un.get(h.id)?.color:void 0,re=Ze?Y!==void 0?Zh(Y):Kr:k.mode==="tdm"?h.team===0?Ga:Kr:To;I={hull:ir(h.hull,re),turret:ir(h.turret,re)}}I.turret.group.position.set(h.turretPivot.x,h.turretPivot.y,h.turretPivot.z),I.turret.group.rotation.order="YXZ",I.hull.group.add(I.turret.group),Qe.add(I.hull.group),so.set(h.id,I)}if(Sa(I.hull,h.hull,`tank${h.id}-hull`),Sa(I.turret,h.turret,`tank${h.id}-turret`),!I.turretMats){const Y=Ze&&h.human?Un.get(h.id)?.color:void 0,re=k.mode==="tdm"?h.team===he.team?Ga:Kr:Ze?Y!==void 0?Zh(Y):Kr:To;I.hull.lines.material!==re&&(I.hull.lines.material=re,I.turret.lines.material=re)}if(I.turretMats){const Y=!h.dormant&&h.warmupUntil!==void 0&&k.tick<h.warmupUntil,re=Math.floor(k.tick/5)%2===0,se=h.dormant||Y&&!re?I.turretMats.dim:I.turretMats.active;I.hull.lines.material!==se&&(I.hull.lines.material=se,I.turret.lines.material=se)}$s(h,Bt);const D=Math.hypot(Bt.x-f,Bt.z-u),V=I.shown??!1;I.shown=h.alive&&(V?D<S:D<x),I.hull.group.visible=I.shown,I.hull.group.position.set(Bt.x,0,Bt.z),I.hull.group.rotation.y=Bt.heading,I.turret.group.rotation.y=Bt.turretYaw,I.turret.group.rotation.x=-Bt.gunPitch}for(const[h,I]of so)k.tanks.some(D=>D.id===h)||(Qe.remove(I.hull.group),so.delete(h));for(const h of k.missiles){let I=Ta.get(h.id);if(!I){I=ao(AA(),Ob);const V=new kt(P0,Bb);V.position.z=.25,I.add(V);const Y=new yx(CA);Y.scale.set(1.6,1.6,1.6),I.add(Y),Ta.set(h.id,I),Qe.add(I)}jr(h,Xe),I.position.set(Xe.x,Xe.y,Xe.z),I.scale.setScalar(h.scale);const D=new N(h.dir[0],h.dir[1],h.dir[2]).normalize();I.quaternion.setFromUnitVectors(new N(0,0,1),D);for(let V=0;V<2;V++){const Y=(2.2+V*.8)*h.scale;zt.spawn(Xe.x-D.x*Y,Xe.y-D.y*Y,Xe.z-D.z*Y,-D.x*2+(Math.random()-.5),Math.random()-.5,-D.z*2+(Math.random()-.5),.45+V*.15,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],1.3*h.scale,D.x,D.y,D.z)}}for(const[h,I]of Ta)k.missiles.some(D=>D.id===h)||(Qe.remove(I),I.geometry.dispose(),Ta.delete(h));for(const h of k.defenseShots)jr(h,Xe),zt.spawn(Xe.x,Xe.y,Xe.z,h.dir[0]*60,h.dir[1]*60,h.dir[2]*60,.06,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],1.3);k.bomber?(gi||(gi=ao(wA(),f0),Qe.add(gi)),jr(k.bomber,Xe),gi.position.set(Xe.x,Xe.y,Xe.z),gi.rotation.y=Math.atan2(k.bomber.dir[0],k.bomber.dir[2])):gi&&(Qe.remove(gi),gi.geometry.dispose(),gi=null),k.bomber?.playerControlled&&k.bomberAim?(ar.visible=!0,ar.position.set(k.bomberAim.x,.1,k.bomberAim.z),ar.rotation.y=Math.atan2(k.bomber.dir[0],k.bomber.dir[2])):ar.visible=!1,k.artilleryAim?(lr.visible=!0,lr.position.set(k.artilleryAim.x,.15,k.artilleryAim.z),lr.rotation.y=t/4e3,A0.opacity=.55+.45*(.5+.5*Math.sin(t/160))):lr.visible=!1;for(const h of k.drones){if(!h.active||!h.alive)continue;let I=ba.get(h.id);I||(I=$t(mA,h.team===0?Ga:Kr),Qe.add(I),ba.set(h.id,I));const D=Vn(h);!Ze&&D._px!==void 0&&Fi<1?(Xe.x=fn(D._px,h.x),Xe.y=fn(D._py,h.y),Xe.z=fn(D._pz,h.z)):(Xe.x=h.x,Xe.y=h.y,Xe.z=h.z),I.position.set(Xe.x,Xe.y+Math.sin(t/180+h.id)*.25,Xe.z),I.rotation.y=Math.atan2(h.dirX,h.dirZ)}for(const[h,I]of ba){const D=k.drones.find(V=>V.id===h);D&&D.active&&D.alive||(Qe.remove(I),I.geometry.dispose(),ba.delete(h))}const v=new Set;for(const h of k.telegraphs){const I=.5+.5*Math.sin(t/90),D=h.kind==="volcano"?32:h.kind==="artillery"?24:16;for(let V=0;V<D;V++){const Y=V/D*Math.PI*2;zt.spawn(h.x+Math.sin(Y)*h.radius,.05,h.z+Math.cos(Y)*h.radius,0,0,0,.12,Ae.hazard[0]*I,Ae.hazard[1]*I,Ae.hazard[2]*I,h.kind==="volcano"?1.2:h.kind==="artillery"?.9:.5,Math.cos(Y),0,-Math.sin(Y))}if(h.kind==="volcano"||h.kind==="meteor"||h.kind==="artillery"){const Y=1-Math.max(0,h.impactTick-k.tick)/90,re=85*(1-Y)*(1-Y)+1;for(let se=0;se<7;se++)zt.spawn(h.x+Math.sin(se*.7+t/200)*.5,re+se*1.4,h.z+Math.cos(se*.7+t/200)*.5,-1.5,-22,-1.5,.25,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],2.2)}if(h.kind==="bomb"){const V=`${h.impactTick}:${h.x.toFixed(2)}:${h.z.toFixed(2)}`;v.add(V);let Y=Aa.get(V);Y||(Y=$t(_A,vA),Qe.add(Y),Aa.set(V,Y));const re=h.startTick??h.impactTick-90,se=Math.max(1,h.impactTick-re),_e=Math.max(0,Math.min(1,(k.tick-re)/se)),He=h.sx??h.x,pt=h.sy??22,C=h.sz??h.z,y=He+(h.x-He)*_e,X=C+(h.z-C)*_e,te=pt*(1-_e*_e)+.25;Y.position.set(y,te,X),Y.rotation.set(t/90+h.x,t/140+h.z,t/110),zt.spawn(y,te+.15,X,0,-3,0,.12,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.7)}}for(const[h,I]of Aa)v.has(h)||(Qe.remove(I),I.geometry.dispose(),Aa.delete(h));for(const h of k.fences){const I=_s(k,h);let D=xc.get(h.id);if(I&&!D){const V=[],Y=Math.hypot(h.bx-h.ax,h.bz-h.az),re=Math.max(2,Math.floor(Y/.6));for(let se=0;se<=re;se++){const _e=se/re,He=h.ax+(h.bx-h.ax)*_e,pt=h.az+(h.bz-h.az)*_e;V.push(He,0,pt,He,h.height,pt)}V.push(h.ax,h.height,h.az,h.bx,h.height,h.bz),V.push(h.ax,.05,h.az,h.bx,.05,h.bz),D=$t(V,h.kind==="gate"?np:tp),xc.set(h.id,D),Qe.add(D)}else!I&&D&&(Qe.remove(D),D.geometry.dispose(),xc.delete(h.id))}const A=.45+.25*Math.sin(t/180);tp.opacity=A,np.opacity=A;const R=k.stormUntil>k.tick;if(fl.visible=R,R){let h=0;for(let I=0;I<3;I++)for(let D=0;D<24;D++){const V=D/24*Math.PI*2,Y=(D+1)/24*Math.PI*2,re=130+I*18+Math.sin(V*3+t/400+I)*10,se=130+I*18+Math.sin(Y*3+t/400+I)*10;Ii[h++]=Math.sin(V)*520,Ii[h++]=re,Ii[h++]=Math.cos(V)*520,Ii[h++]=Math.sin(Y)*520,Ii[h++]=se,Ii[h++]=Math.cos(Y)*520}Wr(fl,Ii),b0.opacity=.3+.25*Math.sin(t/300)}if(k.sky.meteors)for(vc+=n;vc>.35;){vc-=.35;const h=Math.random()*Math.PI*2;zt.spawn(Math.sin(h)*400,150+Math.random()*60,Math.cos(h)*400,-Math.sin(h)*60-20,-35,-Math.cos(h)*60,1.2,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],6)}_n*=Math.exp(-n*6);const w=k.lavaPools.map(h=>`${h.x.toFixed(1)},${h.z.toFixed(1)},${h.markerRadius.toFixed(1)},${h.untilTick}`).join("|");if(w!==ip){ip=w;const h=[],I=[];for(const D of k.lavaPools){const V=D.markerRadius;for(let Y=0;Y<32;Y++){const re=Y/32*Math.PI*2,se=(Y+1)/32*Math.PI*2;h.push(D.x+Math.sin(re)*V,.07,D.z+Math.cos(re)*V,D.x+Math.sin(se)*V,.07,D.z+Math.cos(se)*V),I.push(D.x,.03,D.z,D.x+Math.sin(re)*V,.03,D.z+Math.cos(re)*V,D.x+Math.sin(se)*V,.03,D.z+Math.cos(se)*V)}}Wr(Iu,h.length?h:new Float32Array(6)),Iu.visible=k.lavaPools.length>0,rr.geometry.dispose(),rr.geometry=new ht,rr.geometry.setAttribute("position",new lt(I,3)),rr.visible=I.length>0}for(S0.opacity=.65+.35*(.5+.5*Math.sin(t/180)),y0.opacity=.1+.06*(.5+.5*Math.sin(t/180)),_c+=n;_c>.12&&k.lavaPools.length;){_c-=.12;const h=k.lavaPools[Math.floor(Math.random()*k.lavaPools.length)];zt.spawn(h.x+(Math.random()-.5)*h.radius,.1,h.z+(Math.random()-.5)*h.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.7)}const L=k.caltrops.map(h=>`${h.id}:${h.x.toFixed(1)}:${h.z.toFixed(1)}`).join("|");if(L!==sp){sp=L;const h=[],I=[];for(const D of k.caltrops){const V=D.radius;for(let Y=0;Y<16;Y+=2){const re=Y/16*Math.PI*2,se=(Y+1)/16*Math.PI*2;h.push(D.x+Math.sin(re)*V,.09,D.z+Math.cos(re)*V,D.x+Math.sin(se)*V,.09,D.z+Math.cos(se)*V)}for(let Y=0;Y<16;Y++){const re=Y/16*Math.PI*2,se=(Y+1)/16*Math.PI*2;I.push(D.x,.03,D.z,D.x+Math.sin(re)*V,.03,D.z+Math.cos(re)*V,D.x+Math.sin(se)*V,.03,D.z+Math.cos(se)*V)}for(let Y=0;Y<24;Y++){const re=rp(D.id*31+Y)*Math.PI*2,se=Math.sqrt(rp(D.id*57+Y+7))*V*.82,_e=D.x+Math.sin(re)*se,He=D.z+Math.cos(re)*se;h.push(_e-.26,.16,He,_e+.26,.16,He,_e,.16,He-.26,_e,.16,He+.26,_e,.02,He,_e,.46,He,_e-.2,.04,He,_e+.2,.34,He,_e+.2,.04,He,_e-.2,.34,He,_e,.04,He-.2,_e,.34,He+.2,_e,.04,He+.2,_e,.34,He-.2)}}Wr(zu,h.length?h:new Float32Array(6)),zu.visible=k.caltrops.length>0,or.geometry.dispose(),or.geometry=new ht,or.geometry.setAttribute("position",new lt(I,3)),or.visible=I.length>0}if(E0.opacity=.8+.2*(.5+.5*Math.sin(t/220)),T0.opacity=.04+.03*(.5+.5*Math.sin(t/220)),hl.visible=Ao,Ao){let h=0;const I=(...D)=>{for(const V of D)lp[h++]=V};for(const D of k.tanks){const V=k.brains.get(D.id);if(!(!V||!D.alive)&&(V.debug.intent&&I(D.x,1.4,D.z,V.debug.intent[0],1.4,V.debug.intent[2]),V.aim)){const Y=D.heading+D.turretYaw,re=V.debug.err||.05;for(const se of[-1,1])I(D.x,1.4,D.z,D.x+Math.sin(Y+re*se)*20,1.4,D.z+Math.cos(Y+re*se)*20)}}Wr(hl,lp.subarray(0,h))}for(const h of s){if(h.kind==="superSpawn")Et.alert("SUPERTANK INBOUND");else if(h.kind==="bomberInbound")Et.alert("BOMBER RUN");else if(h.kind==="volcanoRumble")Et.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(h.kind==="volcanoErupt")Et.alert("ERUPTION");else if(h.kind==="matchEnd")Et.alert("MATCH COMPLETE");else if(h.kind==="kill"&&h.what==="bomber")Et.alert("BOMBER DOWN");else if(h.kind==="scanPing")h.owner===void 0?(Et.alert("SCAN PING"),h.pos&&Zs.push({x:h.pos[0],z:h.pos[2],born:t})):h.owner===$e&&h.pos&&Zs.push({x:h.pos[0],z:h.pos[2],born:t});else if(h.kind==="powerupEarned"){const I=h.powerup==="missile"?"MISSILE STRIKE [1]":h.powerup==="supertank"?"SUPERTANK [2]":h.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";Et.alert(`${I} READY`)}else if(h.kind==="powerupUsed"&&h.powerup!=="artillery"){const I=h.powerup==="missile"?"MISSILE AWAY":h.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Et.alert(I)}else h.kind==="baseCaptured"?Et.alert(`${h.team===0?"GREEN":"RED"} CAPTURED THE ${h.baseTeam===0?"GREEN":"RED"} BASE`):h.kind==="baseStageCaptured"?Et.alert(`${h.team===0?"GREEN":"RED"} TOOK ${h.baseTeam===0?"GREEN":"RED"} BASE STAGE ${h.stage}/${h.stages}`):h.kind==="droneLaunched"?Et.alert(h.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):h.kind==="aiOrder"&&h.team===he.team?(xp=h.order,Et.alert(h.order==="follow"?"SQUAD: FOLLOW ME":h.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):h.kind==="ionStorm"?Et.alert("ION STORM — RADAR DOWN"):h.kind==="meteorInbound"?Et.alert("METEOR INBOUND"):h.kind==="missileLock"||(h.kind==="selfDestructArmed"&&h.id===$e?Et.alert("SELF-DESTRUCT ARMED — 10s"):h.kind==="bombTelegraph"?cp=t:h.kind==="artilleryCalled"&&Et.alert("ARTILLERY INBOUND — 4 SHELLS"));if(h.kind==="fire"&&h.owner===$e&&(_n=Math.min(.35,_n+.035)),h.kind==="explosion"){const I=Math.hypot(h.pos[0]-he.x,h.pos[2]-he.z);_n=Math.min(1,_n+Pb(I,h.radius,h.source))}if(h.kind==="tankKilled"&&h.id===$e&&(_n=Math.min(.8,_n+.3)),h.kind==="tankKilled"){if(h.id===$e){Kh=h.by,ut=kb(t,h.pos,h.by,k.bomber?.id??null),Wa=`KILLED BY: ${Ub({by:h.by,cause:h.cause,source:h.source,killerKind:h.by===null?void 0:k.brains.get(h.by)?.kind})}`,ni=null;const I=h.by!==null?Un.get(h.by)?.name:null;zi.push({text:h.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":h.by===null?"THE ZONE KILLED YOU":I?`${I} KILLED YOU`:"ENEMY KILLED YOU",born:t})}else if(h.cause==="selfDestruct")zi.push({text:"ENEMY SELF-DESTRUCTED",born:t});else if(h.by===$e){const I=Un.get(h.id)?.name;zi.push({text:I?`YOU KILLED ${I}`:`YOU KILLED ${k.brains.get(h.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:t})}else if(Ze){const I=h.by!==null?Un.get(h.by)?.name:null,D=Un.get(h.id)?.name;I?zi.push({text:`${I} KILLED ${D??"TANK"}`,born:t}):D&&zi.push({text:`${D} DESTROYED`,born:t})}}else h.kind==="kill"&&h.by===$e&&zi.push({text:h.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:t});if(h.kind==="blockDestroyed"&&h.by!==$e&&Math.hypot(h.pos[0]-he.x,h.pos[2]-he.z)<4&&(_n=Math.min(.5,_n+Db(Math.hypot(h.pos[0]-he.x,h.pos[2]-he.z)))),h.kind==="fire"){const I=h.owner===$e?wu(he):null,D=I?.[0]??h.pos[0],V=I?.[1]??h.pos[1],Y=I?.[2]??h.pos[2];for(let re=0;re<8;re++)zt.spawn(D,V,Y,h.dir[0]*12+(Math.random()-.5)*6,h.dir[1]*12+(Math.random()-.5)*6,h.dir[2]*12+(Math.random()-.5)*6,.15,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],.6)}else if(h.kind==="blockDestroyed")for(let I=0;I<6;I++)zt.spawn(h.pos[0],h.pos[1],h.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Ae.spark[0],Ae.spark[1],Ae.spark[2],.4);else if(h.kind==="shellImpact"){Ec(h.pos[0],h.pos[2],1.2);for(let I=0;I<10;I++)zt.spawn(h.pos[0],h.pos[1]+.1,h.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Ae.spark[0],Ae.spark[1],Ae.spark[2],.4)}else if(h.kind==="explosion"){h.pos[1]<5&&Ec(h.pos[0],h.pos[2],h.radius);for(let I=0;I<40;I++){const D=Math.random()*Math.PI*2,V=4+Math.random()*8;zt.spawn(h.pos[0],h.pos[1]+.2,h.pos[2],Math.sin(D)*V,Math.random()*9,Math.cos(D)*V,.7,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.8)}}else if(h.kind==="tankKilled"){Ec(h.pos[0],h.pos[2],2.5);for(let I=0;I<60;I++){const D=Math.random()*Math.PI*2,V=3+Math.random()*10;zt.spawn(h.pos[0],h.pos[1],h.pos[2],Math.sin(D)*V,Math.random()*12,Math.cos(D)*V,1,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.9)}}}const T=he.alive||Ze?[]:u0(k.tanks,$e);if(!he.alive&&ut){const h=ut.stage,I=ut.killerId,D=I!==null&&(k.bomber?.alive===!0&&k.bomber.id===I||T.some(V=>V.id===I));ut=Nb(ut,t,D),h==="explosion"&&ut.stage==="killer"&&!ut.focusPos&&(ut={...ut,focusPos:[Ke.position.x,Ke.position.y,Ke.position.z]})}const E=!ut||ut.stage==="spectator";he.alive?ni=null:E&&T.length&&(ni===null?ni=T.find(h=>h.id===Kh)?.id??T[0].id:T.some(h=>h.id===ni)||(ni=T[0].id));const z=E?T.find(h=>h.id===ni)??null:null;k.phase==="over"&&!up&&E&&(up=!0,bA()),sr.group.position.set(gt.x,0,gt.z),sr.group.rotation.y=gt.heading,dn.group.position.set(he.turretPivot.x,he.turretPivot.y,he.turretPivot.z),dn.group.rotation.y=gt.turretYaw,dn.group.rotation.x=-gt.gunPitch;const F=k.artilleryAim!==null||k.tick<k.artilleryWatchUntil;if(no.near=F?300:60,no.far=F?900:260,Mc=!1,It&&Ce.director&&(!Ce.directorFirstPerson||!he.alive))LA(n),no.near=300,no.far=1200;else if(It&&Ce.director&&Ce.directorFirstPerson)Ra.set(0,he.turret.size.y*fe+.25,-.9),dn.group.updateWorldMatrix(!0,!1),Ke.position.copy(Ra).applyMatrix4(dn.group.matrixWorld),Ke.quaternion.setFromRotationMatrix(dn.group.matrixWorld).multiply(fp);else if(Ka.cam)Ke.position.set(...Ka.cam.p),Ke.lookAt(...Ka.cam.l);else if(F)Mc=!0,Ke.position.set(0,SA,.01),Ke.lookAt(0,0,0);else if(!Ze&&ut?.stage==="explosion"){const I=(t-ut.startedAt)/1e3*.25;Ke.position.set(ut.pos[0]+Math.sin(I)*7,ut.pos[1]+3.5,ut.pos[2]+Math.cos(I)*7),Ke.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!Ze&&ut?.stage==="killer"){ut.focusPos&&Ke.position.set(...ut.focusPos);const h=ut.killerId,I=k.bomber?.alive&&k.bomber.id===h?k.bomber:null,D=k.tanks.find(V=>V.alive&&V.id===h);I?Ke.lookAt(I.pos[0],I.pos[1],I.pos[2]):D?($s(D,Bt),Ke.lookAt(Bt.x,1.2,Bt.z)):Ke.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!he.alive&&z)$s(z,es),Ke.position.set(es.x-Math.sin(es.heading)*12,6.5,es.z-Math.cos(es.heading)*12),Ke.lookAt(es.x,1.2,es.z);else if(!he.alive)Ke.position.set(gt.x+6,4,gt.z+6),Ke.lookAt(gt.x,1,gt.z);else if(k.bomber?.playerControlled){const h=k.bomber;jr(h,Xe),Hu&&k.bomberAim?(Ke.position.set(Xe.x-h.dir[0]*1.5,Xe.y-4,Xe.z-h.dir[2]*1.5),Ke.lookAt(k.bomberAim.x,.3,k.bomberAim.z)):(Ke.position.set(Xe.x-h.dir[0]*18,Xe.y+6,Xe.z-h.dir[2]*18),Ke.lookAt(Xe.x+h.dir[0]*20,Xe.y-2,Xe.z+h.dir[2]*20))}else Ro?(Ke.position.set(gt.x-Math.sin(gt.heading)*12,6.5,gt.z-Math.cos(gt.heading)*12),Ke.lookAt(gt.x,1.2,gt.z)):(Ra.set(0,he.turret.size.y*fe+.25,-.9),dn.group.updateWorldMatrix(!0,!1),Ke.position.copy(Ra).applyMatrix4(dn.group.matrixWorld),Ke.quaternion.setFromRotationMatrix(dn.group.matrixWorld).multiply(fp));Ce.shake&&!(It&&Ce.director&&!Ce.directorFirstPerson)&&_n>.001&&ut?.stage!=="killer"&&(Ke.position.x+=(Math.random()-.5)*_n,Ke.position.y+=(Math.random()-.5)*_n,Ke.position.z+=(Math.random()-.5)*_n);const q=performance.now()-a;rt.info.reset();const K=performance.now();ri.render(t/1e3);const Q=performance.now()-K,$=rt.info.render.calls,U=rt.info.render.triangles,P=performance.now();if(he.alive){const h=_u(he),I=zr(he,[0,fe,he.turret.size.z/2*fe+.15]),D=XE(k,I,h,400,0);Ht[0]=I[0],Ht[1]=I[1],Ht[2]=I[2],Ht[3]=D.pos[0],Ht[4]=D.pos[1],Ht[5]=D.pos[2];const V=.5;Ht[6]=D.pos[0]-V,Ht[7]=D.pos[1],Ht[8]=D.pos[2],Ht[9]=D.pos[0]+V,Ht[10]=D.pos[1],Ht[11]=D.pos[2],Ht[12]=D.pos[0],Ht[13]=D.pos[1],Ht[14]=D.pos[2]-V,Ht[15]=D.pos[0],Ht[16]=D.pos[1],Ht[17]=D.pos[2]+V,Wr(Xa,Ht),Xa.visible=!0}else Xa.visible=!1;const O=performance.now()-P,W=performance.now(),ie=new Set,xe=new Map,we=new Map;for(const h of k.tanks)$s(h,Bt),xe.set(h.id,Bt.heading),we.set(h.id,Bt.turretYaw),(k.brains.get(h.id)?.kind==="super"||h.variant==="super")&&ie.add(h.id);const We=k.structures.filter(h=>(h.kind==="scan"||h.kind==="beacon"&&h.owner===$e)&&h.grid.cells.some(I=>I)).map(h=>({x:h.x,z:h.z}));for(;Zs.length&&t-Zs[0].born>=1200;)Zs.shift();const Ne=Zs.map(h=>({x:h.x,z:h.z,progress:W1(t,h.born)})).filter(h=>h.progress!==null),Z=k.abilities.get($e),ne=k.bases.find(h=>h.team===he.team),ve=k.mode==="tdm"&&he.alive&&ne!==void 0&&Math.hypot(he.x-ne.repairX,he.z-ne.repairZ)<=ne.repairRadius,De=k.mode==="tdm"?k.tanks.filter(h=>h.id!==$e&&h.alive&&h.team===he.team).map(h=>($s(h,Bt),{id:h.id,x:Bt.x,z:Bt.z,heading:Bt.heading,turretYaw:Bt.turretYaw,super:k.brains.get(h.id)?.kind==="super"})):[],Te=Z?od.find(h=>h.id===Z.id):void 0,tt=Z&&Te&&Tr.includes(Z.id)?{code:Te.code,charges:Z.charges,cooldownFrac:Z.cooldownUntil<=k.tick?1:1-(Z.cooldownUntil-k.tick)/Math.max(1,Xy(Z.id))}:null;Et.draw({tick:k.tick,heading:gt.heading,turretYaw:gt.turretYaw,x:gt.x,z:gt.z,radarRange:ms,known:k.awareness.get($e),contactColors:Ze?new Map([...Un.values()].filter(h=>h.id!==$e).map(h=>[h.id,k.mode==="tdm"?he.team===0?16729139:3800939:h.color])):new Map,tankHeadings:xe,tankTurrets:we,missiles:k.missiles.map(h=>({id:h.id,x:h.pos[0],z:h.pos[2],heading:Math.atan2(h.dir[0],h.dir[2]),targeted:h.targetId===$e,scale:h.scale,mode:h.mode,owner:h.owner,owned:h.owner===$e})),missileLocks:k.missiles.filter(h=>h.alive&&h.targetId===$e).length,pointDefense:he.pointDefense===!0,scanners:We,scanPulses:Ne,bomber:k.bomber?{x:k.bomber.pos[0],z:k.bomber.pos[2],heading:Math.atan2(k.bomber.dir[0],k.bomber.dir[2])}:null,bomberBlip:k.bomber?.playerControlled===!0||t-cp<3e3,superIds:ie,storm:k.stormUntil>k.tick,score:Ze?In?.score??0:k.score,lives:Ze?In?.lives??0:k.lives,mode:k.mode,team:he.team,teamScores:k.teamScores,allies:De,bases:k.bases.flatMap(h=>h.stages.map(I=>({team:h.team,x:I.x,z:I.z,radius:I.radius}))),captures:k.captures,squadOrder:xp,repairing:ve,cooldownFrac:1-Math.min(1,he.cooldown/(Sm*he.stats.fireRateMul)),secondsLeft:Math.max(0,(k.matchTicks-k.tick)/60),palette:qn[Ce.palette%qn.length],alive:he.alive,status:qh.get($e)??Rb(he),killfeed:zi,threatBearing:C0(),elevation:gt.gunPitch,selfDestructSeconds:Ze||he.selfDestructTick===null?null:Math.max(0,(he.selfDestructTick-k.tick)/60),spectator:!Ze&&z?{label:wb(z,k.brains.get(z.id)?.kind),secondsLeft:Math.max(0,(k.respawnTick-k.tick)/60)}:null,deathcam:!Ze&&ut&&ut.stage!=="spectator"?Wa:null,respawnReady:Ze?!he.alive&&In!==null&&In.respawnTick>0&&k.tick>=In.respawnTick:E&&!he.alive&&k.respawnTick>0&&k.tick>=k.respawnTick,ability:tt,mineBlips:k.mines.filter(h=>h.owner===$e).map(h=>({x:h.x,z:h.z,armed:h.armed})),caltropBlips:k.caltrops.filter(h=>h.owner===$e).map(h=>({x:h.x,z:h.z})),shieldLines:k.fences.filter(h=>h.owner===$e&&_s(k,h)).map(h=>({ax:h.ax,az:h.az,bx:h.bx,bz:h.bz})),streak:Ze?In?.streak??0:k.playerStreak,powerups:Ze?In?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:k.powerups,artilleryAim:k.artilleryAim!==null,bomberRun:k.bomber?.playerControlled===!0,bomberSecondsLeft:k.bomber?.playerControlled===!0?Math.max(0,((k.bomber.runUntilTick??k.tick)-k.tick)/60):null,now:t,mobile:Uu});const Dt=performance.now()-W;if(Tl&&kA({t,total:performance.now()-e,sim:r,sync:q,render:Q,trace:O,hud:Dt,calls:$,tris:U,structs:k.structures.length,visibleStructs:M,tanks:k.tanks.length,shells:k.shells.length,drones:k.drones.filter(h=>h.alive&&h.active).length,x:gt.x,z:gt.z,tick:k.tick}),Tc++,wa+=n,wa>=.5&&(Mp=Math.round(Tc/wa),Tc=0,wa=0),Ce.devMode){const h=Zr?` · ${Zr.relay?"RELAY":"DIRECT"}${Zr.rttMs!==null?` ${Zr.rttMs}ms`:""}`:"";fo.textContent=`FPS ${Mp} · calls ${rt.info.render.calls} · tick ${k.tick} · v ${he.speed.toFixed(1)} m/s · aa ${Ya.activeCount} · ${Ce.mode}/${Ce.ability} · ${Ro?"chase":"scope"} [C]${h}`}}requestAnimationFrame(k0);window.addEventListener("resize",()=>{Ke.aspect=window.innerWidth/window.innerHeight,Ke.updateProjectionMatrix(),rt.setSize(window.innerWidth,window.innerHeight),ri.resize(window.innerWidth,window.innerHeight);const t=rt.getDrawingBufferSize(new ke);rm(t.x,t.y,rt.getPixelRatio())});export{OA as M,HA as P,r0 as a,Nn as b,pc as c,z1 as d,_s as f,Ni as n,FA as s,el as t};
