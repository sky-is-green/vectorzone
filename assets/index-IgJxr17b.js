(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const V0="modulepreload",W0=function(t,e){return new URL(t,e).href},Id={},Sp=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(n.map(d=>{if(d=W0(d,i),d in Id)return;Id[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const _=o[m];if(_.href===d&&(!f||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":V0,f||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((m,_)=>{p.addEventListener("load",m),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const Bu="180",X0=0,zd=1,Y0=2,yp=1,q0=2,xi=3,Bi=0,ln=1,on=2,Si=0,cr=1,po=2,Ud=3,kd=4,K0=5,ns=100,$0=101,Z0=102,j0=103,J0=104,Q0=200,eg=201,tg=202,ng=203,bc=204,Ac=205,ig=206,sg=207,rg=208,og=209,ag=210,lg=211,cg=212,ug=213,dg=214,Rc=0,Cc=1,wc=2,_r=3,Pc=4,Dc=5,Lc=6,Ic=7,Ep=0,fg=1,hg=2,Oi=0,pg=1,mg=2,gg=3,xg=4,_g=5,vg=6,Mg=7,Tp=300,vr=301,Mr=302,zc=303,Uc=304,gl=306,kc=1e3,rs=1001,Nc=1002,An=1003,Sg=1004,Ho=1005,oi=1006,Cl=1007,os=1008,Zn=1009,bp=1010,Ap=1011,mo=1012,Gu=1013,Ss=1014,Mi=1015,yi=1016,Vu=1017,Wu=1018,go=1020,Rp=35902,Cp=35899,wp=1021,Pp=1022,Yn=1023,xo=1026,_o=1027,Dp=1028,Xu=1029,Lp=1030,Yu=1031,qu=1033,Pa=33776,Da=33777,La=33778,Ia=33779,Hc=35840,Fc=35841,Oc=35842,Bc=35843,Gc=36196,Vc=37492,Wc=37496,Xc=37808,Yc=37809,qc=37810,Kc=37811,$c=37812,Zc=37813,jc=37814,Jc=37815,Qc=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,ru=36492,ou=36494,au=36495,lu=36283,cu=36284,uu=36285,du=36286,yg=3200,Eg=3201,Tg=0,bg=1,ki="",Tn="srgb",Sr="srgb-linear",$a="linear",Mt="srgb",Rs=7680,Nd=519,Ag=512,Rg=513,Cg=514,Ip=515,wg=516,Pg=517,Dg=518,Lg=519,fu=35044,Hd=35048,Fd="300 es",ai=2e3,Za=2001;class Pr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Od=1234567;const ro=Math.PI/180,vo=180/Math.PI;function Ei(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[t&255]+Zt[t>>8&255]+Zt[t>>16&255]+Zt[t>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[n&63|128]+Zt[n>>8&255]+"-"+Zt[n>>16&255]+Zt[n>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Je(t,e,n){return Math.max(e,Math.min(n,t))}function Ku(t,e){return(t%e+e)%e}function Ig(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function zg(t,e,n){return t!==e?(n-t)/(e-t):0}function oo(t,e,n){return(1-n)*t+n*e}function Ug(t,e,n,i){return oo(t,e,1-Math.exp(-n*i))}function kg(t,e=1){return e-Math.abs(Ku(t,e*2)-e)}function Ng(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Hg(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function Fg(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Og(t,e){return t+Math.random()*(e-t)}function Bg(t){return t*(.5-Math.random())}function Gg(t){t!==void 0&&(Od=t);let e=Od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vg(t){return t*ro}function Wg(t){return t*vo}function Xg(t){return(t&t-1)===0&&t!==0}function Yg(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function qg(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Kg(t,e,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),p=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":t.set(a*d,l*f,l*u,a*c);break;case"YZY":t.set(l*u,a*d,l*f,a*c);break;case"ZXZ":t.set(l*f,l*u,a*d,a*c);break;case"XZX":t.set(a*d,l*m,l*p,a*c);break;case"YXY":t.set(l*p,a*d,l*m,a*c);break;case"ZYZ":t.set(l*m,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function xt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const $g={DEG2RAD:ro,RAD2DEG:vo,generateUUID:Ei,clamp:Je,euclideanModulo:Ku,mapLinear:Ig,inverseLerp:zg,lerp:oo,damp:Ug,pingpong:kg,smoothstep:Ng,smootherstep:Hg,randInt:Fg,randFloat:Og,randFloatSpread:Bg,seededRandom:Gg,degToRad:Vg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:Yg,floorPowerOfTwo:qg,setQuaternionFromProperEuler:Kg,normalize:xt,denormalize:Xn};class Ne{constructor(e=0,n=0){Ne.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bs{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=d,e[n+3]=f;return}if(a===1){e[n+0]=u,e[n+1]=p,e[n+2]=m,e[n+3]=_;return}if(f!==_||l!==u||c!==p||d!==m){let g=1-a;const h=l*u+c*p+d*m+f*_,S=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const A=Math.sqrt(M),R=Math.atan2(A,h*S);g=Math.sin(g*R)/A,a=Math.sin(a*R)/A}const v=a*S;if(l=l*g+u*v,c=c*g+p*v,d=d*g+m*v,f=f*g+_*v,g===1-a){const A=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=A,c*=A,d*=A,f*=A}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return e[n]=a*m+d*f+l*p-c*u,e[n+1]=l*m+d*u+c*f-a*p,e[n+2]=c*m+d*p+a*u-l*f,e[n+3]=d*m-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*d*f+c*p*m,this._y=c*p*f-u*d*m,this._z=c*d*m+u*p*f,this._w=c*d*f-u*p*m;break;case"YXZ":this._x=u*d*f+c*p*m,this._y=c*p*f-u*d*m,this._z=c*d*m-u*p*f,this._w=c*d*f+u*p*m;break;case"ZXY":this._x=u*d*f-c*p*m,this._y=c*p*f+u*d*m,this._z=c*d*m+u*p*f,this._w=c*d*f-u*p*m;break;case"ZYX":this._x=u*d*f-c*p*m,this._y=c*p*f+u*d*m,this._z=c*d*m-u*p*f,this._w=c*d*f+u*p*m;break;case"YZX":this._x=u*d*f+c*p*m,this._y=c*p*f+u*d*m,this._z=c*d*m-u*p*f,this._w=c*d*f-u*p*m;break;case"XZY":this._x=u*d*f-c*p*m,this._y=c*p*f-u*d*m,this._z=c*d*m+u*p*f,this._w=c*d*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],d=n[6],f=n[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),f=Math.sin((1-n)*d)/c,u=Math.sin(n*d)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,n=0,i=0){H.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Bd.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),d=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+l*c+o*f-a*d,this.y=i+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this.z=Je(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this.z=Je(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new H,Bd=new bs;class tt{constructor(e,n,i,s,r,o,a,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c)}set(e,n,i,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=n,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],f=i[7],u=i[2],p=i[5],m=i[8],_=s[0],g=s[3],h=s[6],S=s[1],M=s[4],v=s[7],A=s[2],R=s[5],D=s[8];return r[0]=o*_+a*S+l*A,r[3]=o*g+a*M+l*R,r[6]=o*h+a*v+l*D,r[1]=c*_+d*S+f*A,r[4]=c*g+d*M+f*R,r[7]=c*h+d*v+f*D,r[2]=u*_+p*S+m*A,r[5]=u*g+p*M+m*R,r[8]=u*h+p*v+m*D,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return n*o*d-n*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*r,p=c*r-o*l,m=n*f+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(s*c-d*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(d*n-s*l)*_,e[5]=(s*r-a*n)*_,e[6]=p*_,e[7]=(i*l-c*n)*_,e[8]=(o*n-i*r)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Pl.makeScale(e,n)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,n){return this.premultiply(Pl.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pl=new tt;function zp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ja(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Zg(){const t=ja("canvas");return t.style.display="block",t}const Gd={};function Mo(t){t in Gd||(Gd[t]=!0,console.warn(t))}function jg(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const Vd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jg(){const t={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?$a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Sr]:{primaries:e,whitePoint:i,transfer:$a,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),t}const ft=Jg();function Ti(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ur(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Cs;class Qg{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cs===void 0&&(Cs=ja("canvas")),Cs.width=e.width,Cs.height=e.height;const s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Cs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ja("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ti(n[i]/255)*255):n[i]=Ti(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ex=0;class $u{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Dl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Qg.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tx=0;const Ll=new H;class Qt extends Pr{constructor(e=Qt.DEFAULT_IMAGE,n=Qt.DEFAULT_MAPPING,i=rs,s=rs,r=oi,o=os,a=Yn,l=Zn,c=Qt.DEFAULT_ANISOTROPY,d=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Ei(),this.name="",this.source=new $u(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kc:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case Nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kc:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case Nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Tp;Qt.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,n=0,i=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],m=l[9],_=l[2],g=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,v=(p+1)/2,A=(h+1)/2,R=(d+u)/4,D=(f+_)/4,I=(m+g)/4;return M>v&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=D/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=R/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=D/r,s=I/r),this.set(i,s,r,n),this}let S=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-_)/S,this.z=(u-d)/S,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this.z=Je(this.z,e.z,n.z),this.w=Je(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this.z=Je(this.z,e,n),this.w=Je(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nx extends Pr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new bt(0,0,e,n),this.scissorTest=!1,this.viewport=new bt(0,0,e,n);const s={width:e,height:n,depth:i.depth},r=new Qt(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new $u(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends nx{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Up extends Qt{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ix extends Qt{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(e=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(On.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(On.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=On.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Oo.subVectors(this.max,kr),ws.subVectors(e.a,kr),Ps.subVectors(e.b,kr),Ds.subVectors(e.c,kr),Ai.subVectors(Ps,ws),Ri.subVectors(Ds,Ps),qi.subVectors(ws,Ds);let n=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!Il(n,ws,Ps,Ds,Oo)||(n=[1,0,0,0,1,0,0,0,1],!Il(n,ws,Ps,Ds,Oo))?!1:(Bo.crossVectors(Ai,Ri),n=[Bo.x,Bo.y,Bo.z],Il(n,ws,Ps,Ds,Oo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const di=[new H,new H,new H,new H,new H,new H,new H,new H],On=new H,Fo=new Wi,ws=new H,Ps=new H,Ds=new H,Ai=new H,Ri=new H,qi=new H,kr=new H,Oo=new H,Bo=new H,Ki=new H;function Il(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Ki.fromArray(t,r);const a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=n.dot(Ki),d=i.dot(Ki);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const sx=new Wi,Nr=new H,zl=new H;class Dr{constructor(e=new H,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):sx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const n=Nr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(zl)),this.expandByPoint(Nr.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const fi=new H,Ul=new H,Go=new H,Ci=new H,kl=new H,Vo=new H,Nl=new H;class Zu{constructor(e=new H,n=new H(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=fi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,n),fi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Ul.copy(e).add(n).multiplyScalar(.5),Go.copy(n).sub(e).normalize(),Ci.copy(this.origin).sub(Ul);const r=e.distanceTo(n)*.5,o=-this.direction.dot(Go),a=Ci.dot(this.direction),l=-Ci.dot(Go),c=Ci.lengthSq(),d=Math.abs(1-o*o);let f,u,p,m;if(d>0)if(f=o*l-a,u=o*a-l,m=r*d,f>=0)if(u>=-m)if(u<=m){const _=1/d;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector(Go,u),p}intersectSphere(e,n){fi.subVectors(e.center,this.origin);const i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,n,i,s,r){kl.subVectors(n,e),Vo.subVectors(i,e),Nl.crossVectors(kl,Vo);let o=this.direction.dot(Nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);const l=a*this.direction.dot(Vo.crossVectors(Ci,Vo));if(l<0)return null;const c=a*this.direction.dot(kl.cross(Ci));if(c<0||l+c>o)return null;const d=-a*Ci.dot(Nl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,n,i,s,r,o,a,l,c,d,f,u,p,m,_,g){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c,d,f,u,p,m,_,g)}set(e,n,i,s,r,o,a,l,c,d,f,u,p,m,_,g){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=f,h[14]=u,h[3]=p,h[7]=m,h[11]=_,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,p=o*f,m=a*d,_=a*f;n[0]=l*d,n[4]=-l*f,n[8]=c,n[1]=p+m*c,n[5]=u-_*c,n[9]=-a*l,n[2]=_-u*c,n[6]=m+p*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*d,p=l*f,m=c*d,_=c*f;n[0]=u+_*a,n[4]=m*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*d,n[9]=-a,n[2]=p*a-m,n[6]=_+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*d,p=l*f,m=c*d,_=c*f;n[0]=u-_*a,n[4]=-o*f,n[8]=m+p*a,n[1]=p+m*a,n[5]=o*d,n[9]=_-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*d,p=o*f,m=a*d,_=a*f;n[0]=l*d,n[4]=m*c-p,n[8]=u*c+_,n[1]=l*f,n[5]=_*c+u,n[9]=p*c-m,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,m=a*l,_=a*c;n[0]=l*d,n[4]=_-u*f,n[8]=m*f+p,n[1]=f,n[5]=o*d,n[9]=-a*d,n[2]=-c*d,n[6]=p*f+m,n[10]=u-_*f}else if(e.order==="XZY"){const u=o*l,p=o*c,m=a*l,_=a*c;n[0]=l*d,n[4]=-f,n[8]=c*d,n[1]=u*f+_,n[5]=o*d,n[9]=p*f-m,n[2]=m*f-p,n[6]=a*d,n[10]=_*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,ox)}lookAt(e,n,i){const s=this.elements;return gn.subVectors(e,n),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),wi.crossVectors(i,gn),wi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),wi.crossVectors(i,gn)),wi.normalize(),Wo.crossVectors(gn,wi),s[0]=wi.x,s[4]=Wo.x,s[8]=gn.x,s[1]=wi.y,s[5]=Wo.y,s[9]=gn.y,s[2]=wi.z,s[6]=Wo.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],f=i[5],u=i[9],p=i[13],m=i[2],_=i[6],g=i[10],h=i[14],S=i[3],M=i[7],v=i[11],A=i[15],R=s[0],D=s[4],I=s[8],T=s[12],E=s[1],z=s[5],O=s[9],Y=s[13],q=s[2],J=s[6],K=s[10],U=s[14],L=s[3],B=s[7],W=s[11],ie=s[15];return r[0]=o*R+a*E+l*q+c*L,r[4]=o*D+a*z+l*J+c*B,r[8]=o*I+a*O+l*K+c*W,r[12]=o*T+a*Y+l*U+c*ie,r[1]=d*R+f*E+u*q+p*L,r[5]=d*D+f*z+u*J+p*B,r[9]=d*I+f*O+u*K+p*W,r[13]=d*T+f*Y+u*U+p*ie,r[2]=m*R+_*E+g*q+h*L,r[6]=m*D+_*z+g*J+h*B,r[10]=m*I+_*O+g*K+h*W,r[14]=m*T+_*Y+g*U+h*ie,r[3]=S*R+M*E+v*q+A*L,r[7]=S*D+M*z+v*J+A*B,r[11]=S*I+M*O+v*K+A*W,r[15]=S*T+M*Y+v*U+A*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],m=e[3],_=e[7],g=e[11],h=e[15];return m*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*p-i*l*p)+_*(+n*l*p-n*c*u+r*o*u-s*o*p+s*c*d-r*l*d)+g*(+n*c*f-n*a*p-r*o*f+i*o*p+r*a*d-i*c*d)+h*(-s*a*d-n*l*f+n*a*u+s*o*f-i*o*u+i*l*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],m=e[12],_=e[13],g=e[14],h=e[15],S=f*g*c-_*u*c+_*l*p-a*g*p-f*l*h+a*u*h,M=m*u*c-d*g*c-m*l*p+o*g*p+d*l*h-o*u*h,v=d*_*c-m*f*c+m*a*p-o*_*p-d*a*h+o*f*h,A=m*f*l-d*_*l-m*a*u+o*_*u+d*a*g-o*f*g,R=n*S+i*M+s*v+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/R;return e[0]=S*D,e[1]=(_*u*r-f*g*r-_*s*p+i*g*p+f*s*h-i*u*h)*D,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*h+i*l*h)*D,e[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*p-i*l*p)*D,e[4]=M*D,e[5]=(d*g*r-m*u*r+m*s*p-n*g*p-d*s*h+n*u*h)*D,e[6]=(m*l*r-o*g*r-m*s*c+n*g*c+o*s*h-n*l*h)*D,e[7]=(o*u*r-d*l*r+d*s*c-n*u*c-o*s*p+n*l*p)*D,e[8]=v*D,e[9]=(m*f*r-d*_*r-m*i*p+n*_*p+d*i*h-n*f*h)*D,e[10]=(o*_*r-m*a*r+m*i*c-n*_*c-o*i*h+n*a*h)*D,e[11]=(d*a*r-o*f*r-d*i*c+n*f*c+o*i*p-n*a*p)*D,e[12]=A*D,e[13]=(d*_*s-m*f*s+m*i*u-n*_*u-d*i*g+n*f*g)*D,e[14]=(m*a*s-o*_*s-m*i*l+n*_*l+o*i*g-n*a*g)*D,e[15]=(o*f*s-d*a*s+d*i*l-n*f*l-o*i*u+n*a*u)*D,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,d=o+o,f=a+a,u=r*c,p=r*d,m=r*f,_=o*d,g=o*f,h=a*f,S=l*c,M=l*d,v=l*f,A=i.x,R=i.y,D=i.z;return s[0]=(1-(_+h))*A,s[1]=(p+v)*A,s[2]=(m-M)*A,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(u+h))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(m+M)*D,s[9]=(g-S)*D,s[10]=(1-(u+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);const c=1/r,d=1/o,f=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=d,Bn.elements[5]*=d,Bn.elements[6]*=d,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,n.setFromRotationMatrix(Bn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=ai,l=!1){const c=this.elements,d=2*r/(n-e),f=2*r/(i-s),u=(n+e)/(n-e),p=(i+s)/(i-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===ai)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Za)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=ai,l=!1){const c=this.elements,d=2/(n-e),f=2/(i-s),u=-(n+e)/(n-e),p=-(i+s)/(i-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===ai)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Za)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Ls=new H,Bn=new Dt,rx=new H(0,0,0),ox=new H(1,1,1),wi=new H,Wo=new H,gn=new H,Xd=new Dt,Yd=new bs;class jn{constructor(e=0,n=0,i=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class ju{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ax=0;const qd=new H,Is=new bs,hi=new Dt,Xo=new H,Hr=new H,lx=new H,cx=new bs,Kd=new H(1,0,0),$d=new H(0,1,0),Zd=new H(0,0,1),jd={type:"added"},ux={type:"removed"},zs={type:"childadded",child:null},Hl={type:"childremoved",child:null};class cn extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new H,n=new jn,i=new bs,s=new H(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new tt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis($d,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,n){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis($d,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Xo.copy(e):Xo.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Hr,Xo,this.up):hi.lookAt(Xo,Hr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(hi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ux),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,lx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,cx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new H(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new H,pi=new H,Fl=new H,mi=new H,Us=new H,ks=new H,Jd=new H,Ol=new H,Bl=new H,Gl=new H,Vl=new bt,Wl=new bt,Xl=new bt;class Hn{constructor(e=new H,n=new H,i=new H){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Gn.subVectors(e,n),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Gn.subVectors(s,n),pi.subVectors(i,n),Fl.subVectors(e,n);const o=Gn.dot(Gn),a=Gn.dot(pi),l=Gn.dot(Fl),c=pi.dot(pi),d=pi.dot(Fl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(c*l-a*d)*u,m=(o*d-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,n,i,s,r,o,a,l){return this.getBarycoord(e,n,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,o){return Vl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,i),Xl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Wl,r.y),o.addScaledVector(Xl,r.z),o}static isFrontFacing(e,n,i,s){return Gn.subVectors(i,n),pi.subVectors(e,n),Gn.cross(pi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Hn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Hn.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let o,a;Us.subVectors(s,i),ks.subVectors(r,i),Ol.subVectors(e,i);const l=Us.dot(Ol),c=ks.dot(Ol);if(l<=0&&c<=0)return n.copy(i);Bl.subVectors(e,s);const d=Us.dot(Bl),f=ks.dot(Bl);if(d>=0&&f<=d)return n.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),n.copy(i).addScaledVector(Us,o);Gl.subVectors(e,r);const p=Us.dot(Gl),m=ks.dot(Gl);if(m>=0&&p<=m)return n.copy(r);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),n.copy(i).addScaledVector(ks,a);const g=d*m-p*f;if(g<=0&&f-d>=0&&p-m>=0)return Jd.subVectors(r,s),a=(f-d)/(f-d+(p-m)),n.copy(s).addScaledVector(Jd,a);const h=1/(g+_+u);return o=_*h,a=u*h,n.copy(i).addScaledVector(Us,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Yl(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ke{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=ft.workingColorSpace){return this.r=e,this.g=n,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=ft.workingColorSpace){if(e=Ku(e,1),n=Je(n,0,1),i=Je(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Yl(o,r,e+1/3),this.g=Yl(o,r,e),this.b=Yl(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,n=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Tn){const i=kp[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return ft.workingToColorSpace(jt.copy(this),e),Math.round(Je(jt.r*255,0,255))*65536+Math.round(Je(jt.g*255,0,255))*256+Math.round(Je(jt.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ft.workingColorSpace){ft.workingToColorSpace(jt.copy(this),n);const i=jt.r,s=jt.g,r=jt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=ft.workingColorSpace){return ft.workingToColorSpace(jt.copy(this),n),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Tn){ft.workingToColorSpace(jt.copy(this),e);const n=jt.r,i=jt.g,s=jt.b;return e!==Tn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+n,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Pi),e.getHSL(Yo);const i=oo(Pi.h,Yo.h,n),s=oo(Pi.s,Yo.s,n),r=oo(Pi.l,Yo.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new Ke;Ke.NAMES=kp;let dx=0;class Lr extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=cr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ac,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ac&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fn extends Lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new H,qo=new Ne;let fx=0;class Cn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fx++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=fu,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)qo.fromBufferAttribute(this,n),qo.applyMatrix3(e),this.setXY(n,qo.x,qo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix3(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix4(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyNormalMatrix(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.transformDirection(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Xn(n,this.array)),n}setX(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Xn(n,this.array)),n}setY(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Xn(n,this.array)),n}setZ(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Xn(n,this.array)),n}setW(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fu&&(e.usage=this.usage),e}}class Np extends Cn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Hp extends Cn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ct extends Cn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let hx=0;const Dn=new Dt,ql=new cn,Ns=new H,xn=new Wi,Fr=new Wi,Xt=new H;class pt extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zp(e)?Hp:Np)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,n,i){return Dn.makeTranslation(e,n,i),this.applyMatrix4(Dn),this}scale(e,n,i){return Dn.makeScale(e,n,i),this.applyMatrix4(Dn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(xn.min,Fr.min),xn.expandByPoint(Xt),Xt.addVectors(xn.max,Fr.max),xn.expandByPoint(Xt)):(xn.expandByPoint(Fr.min),xn.expandByPoint(Fr.max))}xn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Xt.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(e,c),Xt.add(Ns)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new H,l[I]=new H;const c=new H,d=new H,f=new H,u=new Ne,p=new Ne,m=new Ne,_=new H,g=new H;function h(I,T,E){c.fromBufferAttribute(i,I),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),d.sub(c),f.sub(c),p.sub(u),m.sub(u);const z=1/(p.x*m.y-m.x*p.y);isFinite(z)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(z),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(z),a[I].add(_),a[T].add(_),a[E].add(_),l[I].add(g),l[T].add(g),l[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,T=S.length;I<T;++I){const E=S[I],z=E.start,O=E.count;for(let Y=z,q=z+O;Y<q;Y+=3)h(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const M=new H,v=new H,A=new H,R=new H;function D(I){A.fromBufferAttribute(s,I),R.copy(A);const T=a[I];M.copy(T),M.sub(A.multiplyScalar(A.dot(T))).normalize(),v.crossVectors(R,T);const z=v.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,z)}for(let I=0,T=S.length;I<T;++I){const E=S[I],z=E.start,O=E.count;for(let Y=z,q=z+O;Y<q;Y+=3)D(e.getX(Y+0)),D(e.getX(Y+1)),D(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Cn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,d=new H,f=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Xt.fromBufferAttribute(e,n),Xt.normalize(),e.setXYZ(n,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*d;for(let h=0;h<d;h++)u[m++]=c[p++]}return new Cn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new pt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);n.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const u=c[d],p=e(u,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(n))}const r=e.morphAttributes;for(const c in r){const d=[],f=r[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qd=new Dt,$i=new Zu,Ko=new Dr,ef=new H,$o=new H,Zo=new H,jo=new H,Kl=new H,Jo=new H,tf=new H,Qo=new H;class kt extends cn{constructor(e=new pt,n=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(Kl.fromBufferAttribute(f,e),o?Jo.addScaledVector(Kl,d):Jo.addScaledVector(Kl.sub(n),d))}n.add(Jo)}return n}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Ko.containsPoint($i.origin)===!1&&($i.intersectSphere(Ko,ef)===null||$i.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,$i)))}_computeIntersections(e,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],h=o[g.materialIndex],S=Math.max(g.start,p.start),M=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,A=M;v<A;v+=3){const R=a.getX(v),D=a.getX(v+1),I=a.getX(v+2);s=ea(this,h,e,i,c,d,f,R,D,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,h=_;g<h;g+=3){const S=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=ea(this,o,e,i,c,d,f,S,M,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],h=o[g.materialIndex],S=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,A=M;v<A;v+=3){const R=v,D=v+1,I=v+2;s=ea(this,h,e,i,c,d,f,R,D,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,h=_;g<h;g+=3){const S=g,M=g+1,v=g+2;s=ea(this,o,e,i,c,d,f,S,M,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function px(t,e,n,i,s,r,o,a){let l;if(e.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Qo);return c<n.near||c>n.far?null:{distance:c,point:Qo.clone(),object:t}}function ea(t,e,n,i,s,r,o,a,l,c){t.getVertexPosition(a,$o),t.getVertexPosition(l,Zo),t.getVertexPosition(c,jo);const d=px(t,e,n,i,$o,Zo,jo,tf);if(d){const f=new H;Hn.getBarycoord(tf,$o,Zo,jo,f),s&&(d.uv=Hn.getInterpolatedAttribute(s,a,l,c,f,new Ne)),r&&(d.uv1=Hn.getInterpolatedAttribute(r,a,l,c,f,new Ne)),o&&(d.normal=Hn.getInterpolatedAttribute(o,a,l,c,f,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new H,materialIndex:0};Hn.getNormal($o,Zo,jo,u.normal),d.face=u,d.barycoord=f}return d}class Po extends pt{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let u=0,p=0;m("z","y","x",-1,-1,i,n,e,o,r,0),m("z","y","x",1,-1,i,n,-e,o,r,1),m("x","z","y",1,1,e,i,n,s,o,2),m("x","z","y",1,-1,e,i,-n,s,o,3),m("x","y","z",1,-1,e,n,i,s,r,4),m("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function m(_,g,h,S,M,v,A,R,D,I,T){const E=v/D,z=A/I,O=v/2,Y=A/2,q=R/2,J=D+1,K=I+1;let U=0,L=0;const B=new H;for(let W=0;W<K;W++){const ie=W*z-Y;for(let me=0;me<J;me++){const Re=me*E-O;B[_]=Re*S,B[g]=ie*M,B[h]=q,c.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[h]=R>0?1:-1,d.push(B.x,B.y,B.z),f.push(me/D),f.push(1-W/I),U+=1}}for(let W=0;W<I;W++)for(let ie=0;ie<D;ie++){const me=u+ie+J*W,Re=u+ie+J*(W+1),Xe=u+(ie+1)+J*(W+1),He=u+(ie+1)+J*W;l.push(me,Re,He),l.push(Re,Xe,He),L+=6}a.addGroup(p,L,T),p+=L,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function nn(t){const e={};for(let n=0;n<t.length;n++){const i=yr(t[n]);for(const s in i)e[s]=i[s]}return e}function mx(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Fp(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Er={clone:yr,merge:nn};var gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=mx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Op extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new H,nf=new Ne,sf=new Ne;class kn extends Op{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,n){return this.getViewBounds(e,nf,sf),n.subVectors(sf,nf)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Hs=-90,Fs=1;class _x extends cn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(Hs,Fs,e,n);s.layers=this.layers,this.add(s);const r=new kn(Hs,Fs,e,n);r.layers=this.layers,this.add(r);const o=new kn(Hs,Fs,e,n);o.layers=this.layers,this.add(o);const a=new kn(Hs,Fs,e,n);a.layers=this.layers,this.add(a);const l=new kn(Hs,Fs,e,n);l.layers=this.layers,this.add(l);const c=new kn(Hs,Fs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const c of n)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,o),e.setRenderTarget(i,2,s),e.render(n,a),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(n,d),e.setRenderTarget(f,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Bp extends Qt{constructor(e=[],n=vr,i,s,r,o,a,l,c,d){super(e,n,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vx extends Rn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bp(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Po(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Si});r.uniforms.tEquirect.value=n;const o=new kt(s,r),a=n.minFilter;return n.minFilter===os&&(n.minFilter=oi),new _x(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}}class as extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mx={type:"move"};class $l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=n.getJointPose(_,i),h=this._getHandJoint(c,_);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new as;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class Ju{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=n,this.far=i}clone(){return new Ju(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Sx extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Gp{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new H;class li{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix4(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyNormalMatrix(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.transformDirection(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Xn(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Xn(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Xn(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Xn(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Cn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new li(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vp extends Lr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Os;const Or=new H,Bs=new H,Gs=new H,Vs=new Ne,Br=new Ne,Wp=new Dt,ta=new H,Gr=new H,na=new H,rf=new Ne,Zl=new Ne,of=new Ne;class yx extends cn{constructor(e=new Vp){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new pt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gp(n,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new li(i,3,0,!1)),Os.setAttribute("uv",new li(i,2,3,!1))}this.geometry=Os,this.material=e,this.center=new Ne(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-Gs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ia(ta.set(-.5,-.5,0),Gs,o,Bs,s,r),ia(Gr.set(.5,-.5,0),Gs,o,Bs,s,r),ia(na.set(.5,.5,0),Gs,o,Bs,s,r),rf.set(0,0),Zl.set(1,0),of.set(1,1);let a=e.ray.intersectTriangle(ta,Gr,na,!1,Or);if(a===null&&(ia(Gr.set(-.5,.5,0),Gs,o,Bs,s,r),Zl.set(0,1),a=e.ray.intersectTriangle(ta,na,Gr,!1,Or),a===null))return;const l=e.ray.origin.distanceTo(Or);l<e.near||l>e.far||n.push({distance:l,point:Or.clone(),uv:Hn.getInterpolation(Or,ta,Gr,na,rf,Zl,of,new Ne),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ia(t,e,n,i,s,r){Vs.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(Br.x=r*Vs.x-s*Vs.y,Br.y=s*Vs.x+r*Vs.y):Br.copy(Vs),t.copy(e),t.x+=Br.x,t.y+=Br.y,t.applyMatrix4(Wp)}const jl=new H,Ex=new H,Tx=new tt;class Ui{constructor(e=new H(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=jl.subVectors(i,n).cross(Ex.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(jl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Tx.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new Dr,bx=new Ne(.5,.5),sa=new H;class Xp{constructor(e=new Ui,n=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ai,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],p=r[7],m=r[8],_=r[9],g=r[10],h=r[11],S=r[12],M=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,p-d,h-m,A-S).normalize(),s[1].setComponents(c+o,p+d,h+m,A+S).normalize(),s[2].setComponents(c+a,p+f,h+_,A+M).normalize(),s[3].setComponents(c-a,p-f,h-_,A-M).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,p-u,h-g,A-v).normalize();else if(s[4].setComponents(c-l,p-u,h-g,A-v).normalize(),n===ai)s[5].setComponents(c+l,p+u,h+g,A+v).normalize();else if(n===Za)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Zi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);const n=bx.distanceTo(e.center);return Zi.radius=.7071067811865476+n,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qu extends Lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ja=new H,Qa=new H,af=new Dt,Vr=new Zu,ra=new Dr,Jl=new H,lf=new H;class Ax extends cn{constructor(e=new pt,n=new Qu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Ja.fromBufferAttribute(n,s-1),Qa.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Ja.distanceTo(Qa);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;af.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(af);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=c){const h=d.getX(_),S=d.getX(_+1),M=oa(this,e,Vr,l,h,S,_);M&&n.push(M)}if(this.isLineLoop){const _=d.getX(m-1),g=d.getX(p),h=oa(this,e,Vr,l,_,g,m-1);h&&n.push(h)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=c){const h=oa(this,e,Vr,l,_,_+1,_);h&&n.push(h)}if(this.isLineLoop){const _=oa(this,e,Vr,l,m-1,p,m-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function oa(t,e,n,i,s,r,o){const a=t.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),n.distanceSqToSegment(Ja,Qa,Jl,lf)>i)return;Jl.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Jl);if(!(c<e.near||c>e.far))return{distance:c,point:lf.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const cf=new H,uf=new H;class Yp extends Ax{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)cf.fromBufferAttribute(n,s),uf.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cf.distanceTo(uf);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class df extends Qt{constructor(e,n){super({width:e,height:n}),this.isFramebufferTexture=!0,this.magFilter=An,this.minFilter=An,this.generateMipmaps=!1,this.needsUpdate=!0}}class Rx extends Qt{constructor(e,n,i,s,r,o,a,l,c){super(e,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qp extends Qt{constructor(e,n,i=Ss,s,r,o,a=An,l=An,c,d=xo,f=1){if(d!==xo&&d!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:f};super(u,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $u(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Kp extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ed extends pt{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],p=[];let m=0;const _=[],g=i/2;let h=0;S(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(p,2));function S(){const v=new H,A=new H;let R=0;const D=(n-e)/i;for(let I=0;I<=r;I++){const T=[],E=I/r,z=E*(n-e)+e;for(let O=0;O<=s;O++){const Y=O/s,q=Y*l+a,J=Math.sin(q),K=Math.cos(q);A.x=z*J,A.y=-E*i+g,A.z=z*K,f.push(A.x,A.y,A.z),v.set(J,D,K).normalize(),u.push(v.x,v.y,v.z),p.push(Y,1-E),T.push(m++)}_.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){const E=_[T][I],z=_[T+1][I],O=_[T+1][I+1],Y=_[T][I+1];(e>0||T!==0)&&(d.push(E,z,Y),R+=3),(n>0||T!==r-1)&&(d.push(z,O,Y),R+=3)}c.addGroup(h,R,0),h+=R}function M(v){const A=m,R=new Ne,D=new H;let I=0;const T=v===!0?e:n,E=v===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*E,0),u.push(0,E,0),p.push(.5,.5),m++;const z=m;for(let O=0;O<=s;O++){const q=O/s*l+a,J=Math.cos(q),K=Math.sin(q);D.x=T*K,D.y=g*E,D.z=T*J,f.push(D.x,D.y,D.z),u.push(0,E,0),R.x=J*.5+.5,R.y=K*.5*E+.5,p.push(R.x,R.y),m++}for(let O=0;O<s;O++){const Y=A+O,q=z+O;v===!0?d.push(q,q+1,Y):d.push(q+1,q,Y),I+=3}c.addGroup(h,I,v===!0?1:2),h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ed(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class td extends ed{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,n,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new td(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Do extends pt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,f=e/a,u=n/l,p=[],m=[],_=[],g=[];for(let h=0;h<d;h++){const S=h*u-o;for(let M=0;M<c;M++){const v=M*f-r;m.push(v,-S,0),_.push(0,0,1),g.push(M/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<a;S++){const M=S+c*h,v=S+c*(h+1),A=S+1+c*(h+1),R=S+1+c*h;p.push(M,v,R),p.push(v,A,R)}this.setIndex(p),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.width,e.height,e.widthSegments,e.heightSegments)}}class nd extends pt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],f=new H,u=new H,p=[],m=[],_=[],g=[];for(let h=0;h<=i;h++){const S=[],M=h/i;let v=0;h===0&&o===0?v=.5/n:h===i&&l===Math.PI&&(v=-.5/n);for(let A=0;A<=n;A++){const R=A/n;f.x=-e*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+R*r)*Math.sin(o+M*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(R+v,1-M),S.push(c++)}d.push(S)}for(let h=0;h<i;h++)for(let S=0;S<n;S++){const M=d[h][S+1],v=d[h][S],A=d[h+1][S],R=d[h+1][S+1];(h!==0||o>0)&&p.push(M,v,R),(h!==i-1||l<Math.PI)&&p.push(v,A,R)}this.setIndex(p),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cx extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const n=[],i=new Set,s=new H,r=new H;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const f=l[c],u=f.start,p=f.count;for(let m=u,_=u+p;m<_;m+=3)for(let g=0;g<3;g++){const h=a.getX(m+g),S=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,S),ff(s,r,i)===!0&&(n.push(s.x,s.y,s.z),n.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),ff(s,r,i)===!0&&(n.push(s.x,s.y,s.z),n.push(r.x,r.y,r.z))}}this.setAttribute("position",new ct(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function ff(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)===!0||n.has(s)===!0?!1:(n.add(i),n.add(s),!0)}class wx extends Lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Px extends Lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $p extends Op{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Dx extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Lx extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Ix{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class hu extends Gp{constructor(e,n,i=1){super(e,n),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const n=super.clone(e);return n.meshPerAttribute=this.meshPerAttribute,n}toJSON(e){const n=super.toJSON(e);return n.isInstancedInterleavedBuffer=!0,n.meshPerAttribute=this.meshPerAttribute,n}}const hf=new Dt;class zx{constructor(e,n,i=0,s=1/0){this.ray=new Zu(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new ju,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return hf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hf),this}intersectObject(e,n=!0,i=[]){return pu(e,this,i,n),i.sort(pf),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)pu(e[s],this,i,n);return i.sort(pf),i}}function pf(t,e){return t.distance-e.distance}function pu(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){const r=t.children;for(let o=0,a=r.length;o<a;o++)pu(r[o],e,n,!0)}}const mf=new H,aa=new H,Ws=new H,Xs=new H,Ql=new H,Ux=new H,kx=new H;class Nx{constructor(e=new H,n=new H){this.start=e,this.end=n}set(e,n){return this.start.copy(e),this.end.copy(n),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,n){return this.delta(n).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,n){mf.subVectors(e,this.start),aa.subVectors(this.end,this.start);const i=aa.dot(aa);let r=aa.dot(mf)/i;return n&&(r=Je(r,0,1)),r}closestPointToPoint(e,n,i){const s=this.closestPointToPointParameter(e,n);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,n=Ux,i=kx){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,d=e.end;Ws.subVectors(c,a),Xs.subVectors(d,l),Ql.subVectors(a,l);const f=Ws.dot(Ws),u=Xs.dot(Xs),p=Xs.dot(Ql);if(f<=s&&u<=s)return n.copy(a),i.copy(l),n.sub(i),n.dot(n);if(f<=s)r=0,o=p/u,o=Je(o,0,1);else{const m=Ws.dot(Ql);if(u<=s)o=0,r=Je(-m/f,0,1);else{const _=Ws.dot(Xs),g=f*u-_*_;g!==0?r=Je((_*p-m*u)/g,0,1):r=0,o=(_*r+p)/u,o<0?(o=0,r=Je(-m/f,0,1)):o>1&&(o=1,r=Je((_-m)/f,0,1))}}return n.copy(a).add(Ws.multiplyScalar(r)),i.copy(l).add(Xs.multiplyScalar(o)),n.sub(i),n.dot(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Hx extends Yp{constructor(e=10,n=10,i=4473924,s=8947848){i=new Ke(i),s=new Ke(s);const r=n/2,o=e/n,a=e/2,l=[],c=[];for(let u=0,p=0,m=-a;u<=n;u++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);const _=u===r?i:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const d=new pt;d.setAttribute("position",new ct(l,3)),d.setAttribute("color",new ct(c,3));const f=new Qu({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function gf(t,e,n,i){const s=Fx(i);switch(n){case wp:return t*e;case Dp:return t*e/s.components*s.byteLength;case Xu:return t*e/s.components*s.byteLength;case Lp:return t*e*2/s.components*s.byteLength;case Yu:return t*e*2/s.components*s.byteLength;case Pp:return t*e*3/s.components*s.byteLength;case Yn:return t*e*4/s.components*s.byteLength;case qu:return t*e*4/s.components*s.byteLength;case Pa:case Da:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case La:case Ia:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fc:case Bc:return Math.max(t,16)*Math.max(e,8)/4;case Hc:case Oc:return Math.max(t,8)*Math.max(e,8)/2;case Gc:case Vc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Wc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ru:case ou:case au:return Math.ceil(t/4)*Math.ceil(e/4)*16;case lu:case cu:return Math.ceil(t/4)*Math.ceil(e/4)*8;case uu:case du:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Fx(t){switch(t){case Zn:case bp:return{byteLength:1,components:1};case mo:case Ap:case yi:return{byteLength:2,components:1};case Vu:case Wu:return{byteLength:2,components:4};case Ss:case Gu:case Mi:return{byteLength:4,components:1};case Rp:case Cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bu);function Zp(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Ox(t){const e=new WeakMap;function n(a,l){const c=a.array,d=a.usage,f=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const d=l.array,f=l.updateRanges;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,d);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){const m=f[u],_=f[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){const _=f[p];t.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bx=`#ifdef USE_ALPHAHASH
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
}`,nt={alphahash_fragment:Bx,alphahash_pars_fragment:Gx,alphamap_fragment:Vx,alphamap_pars_fragment:Wx,alphatest_fragment:Xx,alphatest_pars_fragment:Yx,aomap_fragment:qx,aomap_pars_fragment:Kx,batching_pars_vertex:$x,batching_vertex:Zx,begin_vertex:jx,beginnormal_vertex:Jx,bsdfs:Qx,iridescence_fragment:e_,bumpmap_pars_fragment:t_,clipping_planes_fragment:n_,clipping_planes_pars_fragment:i_,clipping_planes_pars_vertex:s_,clipping_planes_vertex:r_,color_fragment:o_,color_pars_fragment:a_,color_pars_vertex:l_,color_vertex:c_,common:u_,cube_uv_reflection_fragment:d_,defaultnormal_vertex:f_,displacementmap_pars_vertex:h_,displacementmap_vertex:p_,emissivemap_fragment:m_,emissivemap_pars_fragment:g_,colorspace_fragment:x_,colorspace_pars_fragment:__,envmap_fragment:v_,envmap_common_pars_fragment:M_,envmap_pars_fragment:S_,envmap_pars_vertex:y_,envmap_physical_pars_fragment:I_,envmap_vertex:E_,fog_vertex:T_,fog_pars_vertex:b_,fog_fragment:A_,fog_pars_fragment:R_,gradientmap_pars_fragment:C_,lightmap_pars_fragment:w_,lights_lambert_fragment:P_,lights_lambert_pars_fragment:D_,lights_pars_begin:L_,lights_toon_fragment:z_,lights_toon_pars_fragment:U_,lights_phong_fragment:k_,lights_phong_pars_fragment:N_,lights_physical_fragment:H_,lights_physical_pars_fragment:F_,lights_fragment_begin:O_,lights_fragment_maps:B_,lights_fragment_end:G_,logdepthbuf_fragment:V_,logdepthbuf_pars_fragment:W_,logdepthbuf_pars_vertex:X_,logdepthbuf_vertex:Y_,map_fragment:q_,map_pars_fragment:K_,map_particle_fragment:$_,map_particle_pars_fragment:Z_,metalnessmap_fragment:j_,metalnessmap_pars_fragment:J_,morphinstance_vertex:Q_,morphcolor_vertex:ev,morphnormal_vertex:tv,morphtarget_pars_vertex:nv,morphtarget_vertex:iv,normal_fragment_begin:sv,normal_fragment_maps:rv,normal_pars_fragment:ov,normal_pars_vertex:av,normal_vertex:lv,normalmap_pars_fragment:cv,clearcoat_normal_fragment_begin:uv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:fv,iridescence_pars_fragment:hv,opaque_fragment:pv,packing:mv,premultiplied_alpha_fragment:gv,project_vertex:xv,dithering_fragment:_v,dithering_pars_fragment:vv,roughnessmap_fragment:Mv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:Ev,shadowmap_vertex:Tv,shadowmask_pars_fragment:bv,skinbase_vertex:Av,skinning_pars_vertex:Rv,skinning_vertex:Cv,skinnormal_vertex:wv,specularmap_fragment:Pv,specularmap_pars_fragment:Dv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Iv,transmission_fragment:zv,transmission_pars_fragment:Uv,uv_pars_fragment:kv,uv_pars_vertex:Nv,uv_vertex:Hv,worldpos_vertex:Fv,background_vert:Ov,background_frag:Bv,backgroundCube_vert:Gv,backgroundCube_frag:Vv,cube_vert:Wv,cube_frag:Xv,depth_vert:Yv,depth_frag:qv,distanceRGBA_vert:Kv,distanceRGBA_frag:$v,equirect_vert:Zv,equirect_frag:jv,linedashed_vert:Jv,linedashed_frag:Qv,meshbasic_vert:eM,meshbasic_frag:tM,meshlambert_vert:nM,meshlambert_frag:iM,meshmatcap_vert:sM,meshmatcap_frag:rM,meshnormal_vert:oM,meshnormal_frag:aM,meshphong_vert:lM,meshphong_frag:cM,meshphysical_vert:uM,meshphysical_frag:dM,meshtoon_vert:fM,meshtoon_frag:hM,points_vert:pM,points_frag:mM,shadow_vert:gM,shadow_frag:xM,sprite_vert:_M,sprite_frag:vM},ve={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},hn={basic:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ke(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:nn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:nn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ke(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:nn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:nn([ve.points,ve.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:nn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:nn([ve.common,ve.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:nn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:nn([ve.sprite,ve.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:nn([ve.common,ve.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:nn([ve.lights,ve.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};hn.physical={uniforms:nn([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const la={r:0,b:0,g:0},ji=new jn,MM=new Dt;function SM(t,e,n,i,s,r,o){const a=new Ke(0);let l=r===!0?0:1,c,d,f=null,u=0,p=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?n:e).get(v)),v}function _(M){let v=!1;const A=m(M);A===null?h(a,l):A&&A.isColor&&(h(A,1),v=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(M,v){const A=m(v);A&&(A.isCubeTexture||A.mapping===gl)?(d===void 0&&(d=new kt(new Po(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:yr(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ji.copy(v.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(MM.makeRotationFromEuler(ji)),d.material.toneMapped=ft.getTransfer(A.colorSpace)!==Mt,(f!==A||u!==A.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,f=A,u=A.version,p=t.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new kt(new Do(2,2),new an({name:"BackgroundMaterial",uniforms:yr(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ft.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||u!==A.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=A,u=A.version,p=t.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function h(M,v){M.getRGB(la,Fp(t)),i.buffers.color.setClear(la.r,la.g,la.b,v,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,h(a,l)},render:_,addToRenderList:g,dispose:S}}function yM(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(E,z,O,Y,q){let J=!1;const K=f(Y,O,z);r!==K&&(r=K,c(r.object)),J=p(E,Y,O,q),J&&m(E,Y,O,q),q!==null&&e.update(q,t.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(E,z,O,Y),q!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return t.createVertexArray()}function c(E){return t.bindVertexArray(E)}function d(E){return t.deleteVertexArray(E)}function f(E,z,O){const Y=O.wireframe===!0;let q=i[E.id];q===void 0&&(q={},i[E.id]=q);let J=q[z.id];J===void 0&&(J={},q[z.id]=J);let K=J[Y];return K===void 0&&(K=u(l()),J[Y]=K),K}function u(E){const z=[],O=[],Y=[];for(let q=0;q<n;q++)z[q]=0,O[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:Y,object:E,attributes:{},index:null}}function p(E,z,O,Y){const q=r.attributes,J=z.attributes;let K=0;const U=O.getAttributes();for(const L in U)if(U[L].location>=0){const W=q[L];let ie=J[L];if(ie===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),W===void 0||W.attribute!==ie||ie&&W.data!==ie.data)return!0;K++}return r.attributesNum!==K||r.index!==Y}function m(E,z,O,Y){const q={},J=z.attributes;let K=0;const U=O.getAttributes();for(const L in U)if(U[L].location>=0){let W=J[L];W===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(W=E.instanceColor));const ie={};ie.attribute=W,W&&W.data&&(ie.data=W.data),q[L]=ie,K++}r.attributes=q,r.attributesNum=K,r.index=Y}function _(){const E=r.newAttributes;for(let z=0,O=E.length;z<O;z++)E[z]=0}function g(E){h(E,0)}function h(E,z){const O=r.newAttributes,Y=r.enabledAttributes,q=r.attributeDivisors;O[E]=1,Y[E]===0&&(t.enableVertexAttribArray(E),Y[E]=1),q[E]!==z&&(t.vertexAttribDivisor(E,z),q[E]=z)}function S(){const E=r.newAttributes,z=r.enabledAttributes;for(let O=0,Y=z.length;O<Y;O++)z[O]!==E[O]&&(t.disableVertexAttribArray(O),z[O]=0)}function M(E,z,O,Y,q,J,K){K===!0?t.vertexAttribIPointer(E,z,O,q,J):t.vertexAttribPointer(E,z,O,Y,q,J)}function v(E,z,O,Y){_();const q=Y.attributes,J=O.getAttributes(),K=z.defaultAttributeValues;for(const U in J){const L=J[U];if(L.location>=0){let B=q[U];if(B===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(B=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(B=E.instanceColor)),B!==void 0){const W=B.normalized,ie=B.itemSize,me=e.get(B);if(me===void 0)continue;const Re=me.buffer,Xe=me.type,He=me.bytesPerElement,Z=Xe===t.INT||Xe===t.UNSIGNED_INT||B.gpuType===Gu;if(B.isInterleavedBufferAttribute){const ne=B.data,Me=ne.stride,x=B.offset;if(ne.isInstancedInterleavedBuffer){for(let P=0;P<L.locationSize;P++)h(L.location+P,ne.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let P=0;P<L.locationSize;P++)g(L.location+P);t.bindBuffer(t.ARRAY_BUFFER,Re);for(let P=0;P<L.locationSize;P++)M(L.location+P,ie/L.locationSize,Xe,W,Me*He,(x+ie/L.locationSize*P)*He,Z)}else{if(B.isInstancedBufferAttribute){for(let ne=0;ne<L.locationSize;ne++)h(L.location+ne,B.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ne=0;ne<L.locationSize;ne++)g(L.location+ne);t.bindBuffer(t.ARRAY_BUFFER,Re);for(let ne=0;ne<L.locationSize;ne++)M(L.location+ne,ie/L.locationSize,Xe,W,ie*He,ie/L.locationSize*ne*He,Z)}}else if(K!==void 0){const W=K[U];if(W!==void 0)switch(W.length){case 2:t.vertexAttrib2fv(L.location,W);break;case 3:t.vertexAttrib3fv(L.location,W);break;case 4:t.vertexAttrib4fv(L.location,W);break;default:t.vertexAttrib1fv(L.location,W)}}}}S()}function A(){I();for(const E in i){const z=i[E];for(const O in z){const Y=z[O];for(const q in Y)d(Y[q].object),delete Y[q];delete z[O]}delete i[E]}}function R(E){if(i[E.id]===void 0)return;const z=i[E.id];for(const O in z){const Y=z[O];for(const q in Y)d(Y[q].object),delete Y[q];delete z[O]}delete i[E.id]}function D(E){for(const z in i){const O=i[z];if(O[E.id]===void 0)continue;const Y=O[E.id];for(const q in Y)d(Y[q].object),delete Y[q];delete O[E.id]}}function I(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function EM(t,e,n){let i;function s(c){i=c}function r(c,d){t.drawArrays(i,c,d),n.update(d,i,1)}function o(c,d,f){f!==0&&(t.drawArraysInstanced(i,c,d,f),n.update(d,i,f))}function a(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let p=0;for(let m=0;m<f;m++)p+=d[m];n.update(p,i,1)}function l(c,d,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],d[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=d[_]*u[_];n.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function TM(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Yn&&i.convert(D)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const I=D===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Zn&&i.convert(D)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Mi&&!I)}function l(D){if(D==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:R}}function bM(t){const e=this;let n=null,i=0,s=!1,r=!1;const o=new Ui,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=d(f,u,0)},this.setState=function(f,u,p){const m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,h=t.get(f);if(!s||m===null||m.length===0||r&&!g)r?d(null):c();else{const S=r?0:i,M=S*4;let v=h.clippingState||null;l.value=v,v=d(m,u,M,p);for(let A=0;A!==M;++A)v[A]=n[A];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,p,m){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const h=p+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<h)&&(g=new Float32Array(h));for(let M=0,v=p;M!==_;++M,v+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function AM(t){let e=new WeakMap;function n(o,a){return a===zc?o.mapping=vr:a===Uc&&(o.mapping=Mr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===zc||a===Uc)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vx(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Qs=4,xf=[.125,.215,.35,.446,.526,.582],is=20,ec=new $p,_f=new Ke;let tc=null,nc=0,ic=0,sc=!1;const ts=(1+Math.sqrt(5))/2,Ys=1/ts,vf=[new H(-ts,Ys,0),new H(ts,Ys,0),new H(-Ys,0,ts),new H(Ys,0,ts),new H(0,ts,-Ys),new H(0,ts,Ys),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],RM=new H;class Mf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=RM}=r;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,ca(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===vr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:yi,format:Yn,colorSpace:Sr,depthBuffer:!1},s=Sf(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sf(e,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CM(r)),this._blurMaterial=wM(r,e,n)}return s}_compileMaterial(e){const n=new kt(this._lodPlanes[0],e);this._renderer.compile(n,ec)}_sceneToCubeUV(e,n,i,s,r){const l=new kn(90,1,n,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(_f),f.toneMapping=Oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new Fn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new kt(new Po,_);let h=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,h=!0):(_.color.copy(_f),h=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));const A=this._cubeSize;ca(s,v*A,M>2?A:0,A,A),f.setRenderTarget(s),h&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=S}_textureToCubeUV(e,n){const i=this._renderer,s=e.mapping===vr||e.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ca(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,ec)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vf[(s-r-1)%vf.length];this._blur(e,r-1,r,o,a)}n.autoClear=i}_blur(e,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new kt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*is-1),_=r/m,g=isFinite(r)?1+Math.floor(d*_):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);const h=[];let S=0;for(let D=0;D<is;++D){const I=D/_,T=Math.exp(-I*I/2);h.push(T),D===0?S+=T:D<g&&(S+=2*T)}for(let D=0;D<h.length;D++)h[D]=h[D]/S;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const v=this._sizeLods[s],A=3*v*(s>M-Qs?s-M+Qs:0),R=4*(this._cubeSize-v);ca(n,A,R,3*v,2*v),l.setRenderTarget(n),l.render(f,ec)}}function CM(t){const e=[],n=[],i=[];let s=t;const r=t-Qs+1+xf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let l=1/a;o>t-Qs?l=xf[o-t+Qs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,m=6,_=3,g=2,h=1,S=new Float32Array(_*m*p),M=new Float32Array(g*m*p),v=new Float32Array(h*m*p);for(let R=0;R<p;R++){const D=R%3*2/3-1,I=R>2?0:-1,T=[D,I,0,D+2/3,I,0,D+2/3,I+1,0,D,I,0,D+2/3,I+1,0,D,I+1,0];S.set(T,_*m*R),M.set(u,g*m*R);const E=[R,R,R,R,R,R];v.set(E,h*m*R)}const A=new pt;A.setAttribute("position",new Cn(S,_)),A.setAttribute("uv",new Cn(M,g)),A.setAttribute("faceIndex",new Cn(v,h)),e.push(A),s>Qs&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Sf(t,e,n){const i=new Rn(t,e,n);return i.texture.mapping=gl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function wM(t,e,n){const i=new Float32Array(is),s=new H(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:id(),fragmentShader:`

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
	`}function PM(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===zc||l===Uc,d=l===vr||l===Mr;if(c||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return n===null&&(n=new Mf(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(n===null&&(n=new Mf(t)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function DM(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Mo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function LM(t,e,n,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],t.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,m=f.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let M=0,v=S.length;M<v;M+=3){const A=S[M+0],R=S[M+1],D=S[M+2];u.push(A,R,R,D,D,A)}}else if(m!==void 0){const S=m.array;_=m.version;for(let M=0,v=S.length/3-1;M<v;M+=3){const A=M+0,R=M+1,D=M+2;u.push(A,R,R,D,D,A)}}else return;const g=new(zp(u)?Hp:Np)(u,1);g.version=_;const h=r.get(f);h&&e.remove(h),r.set(f,g)}function d(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function IM(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){t.drawElements(i,p,r,u*o),n.update(p,i,1)}function c(u,p,m){m!==0&&(t.drawElementsInstanced(i,p,r,u*o,m),n.update(p,i,m))}function d(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,m);let g=0;for(let h=0;h<m;h++)g+=p[h];n.update(g,i,1)}function f(u,p,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<u.length;h++)c(u[h]/o,p[h],_[h]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,_,0,m);let h=0;for(let S=0;S<m;S++)h+=p[S]*_[S];n.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function zM(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function UM(t,e,n){const i=new WeakMap,s=new bt;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let T=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const R=new Float32Array(v*A*4*f),D=new Up(R,v,A,f);D.type=Mi,D.needsUpdate=!0;const I=M*4;for(let E=0;E<f;E++){const z=g[E],O=h[E],Y=S[E],q=v*A*4*E;for(let J=0;J<z.count;J++){const K=J*I;p===!0&&(s.fromBufferAttribute(z,J),R[q+K+0]=s.x,R[q+K+1]=s.y,R[q+K+2]=s.z,R[q+K+3]=0),m===!0&&(s.fromBufferAttribute(O,J),R[q+K+4]=s.x,R[q+K+5]=s.y,R[q+K+6]=s.z,R[q+K+7]=0),_===!0&&(s.fromBufferAttribute(Y,J),R[q+K+8]=s.x,R[q+K+9]=s.y,R[q+K+10]=s.z,R[q+K+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:D,size:new Ne(v,A)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function kM(t,e,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}const jp=new Qt,Tf=new qp(1,1),Jp=new Up,Qp=new ix,em=new Bp,bf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),wf=new Float32Array(4);function Ir(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Vt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Wt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function xl(t,e){let n=Af[e];n===void 0&&(n=new Int32Array(e),Af[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function NM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function HM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2fv(this.addr,e),Wt(n,e)}}function FM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Vt(n,e))return;t.uniform3fv(this.addr,e),Wt(n,e)}}function OM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4fv(this.addr,e),Wt(n,e)}}function BM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;wf.set(i),t.uniformMatrix2fv(this.addr,!1,wf),Wt(n,i)}}function GM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Cf.set(i),t.uniformMatrix3fv(this.addr,!1,Cf),Wt(n,i)}}function VM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Rf.set(i),t.uniformMatrix4fv(this.addr,!1,Rf),Wt(n,i)}}function WM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function XM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2iv(this.addr,e),Wt(n,e)}}function YM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3iv(this.addr,e),Wt(n,e)}}function qM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4iv(this.addr,e),Wt(n,e)}}function KM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function $M(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2uiv(this.addr,e),Wt(n,e)}}function ZM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3uiv(this.addr,e),Wt(n,e)}}function jM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4uiv(this.addr,e),Wt(n,e)}}function JM(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(Tf.compareFunction=Ip,r=Tf):r=jp,n.setTexture2D(e||r,s)}function QM(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Qp,s)}function eS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||em,s)}function tS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Jp,s)}function nS(t){switch(t){case 5126:return NM;case 35664:return HM;case 35665:return FM;case 35666:return OM;case 35674:return BM;case 35675:return GM;case 35676:return VM;case 5124:case 35670:return WM;case 35667:case 35671:return XM;case 35668:case 35672:return YM;case 35669:case 35673:return qM;case 5125:return KM;case 36294:return $M;case 36295:return ZM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}function iS(t,e){t.uniform1fv(this.addr,e)}function sS(t,e){const n=Ir(e,this.size,2);t.uniform2fv(this.addr,n)}function rS(t,e){const n=Ir(e,this.size,3);t.uniform3fv(this.addr,n)}function oS(t,e){const n=Ir(e,this.size,4);t.uniform4fv(this.addr,n)}function aS(t,e){const n=Ir(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function lS(t,e){const n=Ir(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function cS(t,e){const n=Ir(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function uS(t,e){t.uniform1iv(this.addr,e)}function dS(t,e){t.uniform2iv(this.addr,e)}function fS(t,e){t.uniform3iv(this.addr,e)}function hS(t,e){t.uniform4iv(this.addr,e)}function pS(t,e){t.uniform1uiv(this.addr,e)}function mS(t,e){t.uniform2uiv(this.addr,e)}function gS(t,e){t.uniform3uiv(this.addr,e)}function xS(t,e){t.uniform4uiv(this.addr,e)}function _S(t,e,n){const i=this.cache,s=e.length,r=xl(n,s);Vt(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)n.setTexture2D(e[o]||jp,r[o])}function vS(t,e,n){const i=this.cache,s=e.length,r=xl(n,s);Vt(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Qp,r[o])}function MS(t,e,n){const i=this.cache,s=e.length,r=xl(n,s);Vt(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||em,r[o])}function SS(t,e,n){const i=this.cache,s=e.length,r=xl(n,s);Vt(i,r)||(t.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Jp,r[o])}function yS(t){switch(t){case 5126:return iS;case 35664:return sS;case 35665:return rS;case 35666:return oS;case 35674:return aS;case 35675:return lS;case 35676:return cS;case 5124:case 35670:return uS;case 35667:case 35671:return dS;case 35668:case 35672:return fS;case 35669:case 35673:return hS;case 5125:return pS;case 36294:return mS;case 36295:return gS;case 36296:return xS;case 35678:case 36198:case 36298:case 36306:case 35682:return _S;case 35679:case 36299:case 36307:return vS;case 35680:case 36300:case 36308:case 36293:return MS;case 36289:case 36303:case 36311:case 36292:return SS}}class ES{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=nS(n.type)}}class TS{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yS(n.type)}}class bS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,n[a.id],i)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function Pf(t,e){t.seq.push(e),t.map[e.id]=e}function AS(t,e,n){const i=t.name,s=i.length;for(rc.lastIndex=0;;){const r=rc.exec(i),o=rc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(n,c===void 0?new ES(a,t,e):new TS(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new bS(a),Pf(n,f)),n=f}}}class za{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(n,s),o=e.getUniformLocation(n,r.name);AS(r,o,this)}}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in n&&i.push(o)}return i}}function Df(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const RS=37297;let CS=0;function wS(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Lf=new tt;function PS(t){ft._getMatrix(Lf,ft.workingColorSpace,t);const e=`mat3( ${Lf.elements.map(n=>n.toFixed(4))} )`;switch(ft.getTransfer(t)){case $a:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function If(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+wS(t.getShaderSource(e),a)}else return r}function DS(t,e){const n=PS(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function LS(t,e){let n;switch(e){case pg:n="Linear";break;case mg:n="Reinhard";break;case gg:n="Cineon";break;case xg:n="ACESFilmic";break;case vg:n="AgX";break;case Mg:n="Neutral";break;case _g:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ua=new H;function IS(){ft.getLuminanceCoefficients(ua);const t=ua.x.toFixed(4),e=ua.y.toFixed(4),n=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),e}function GS(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===yp?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===q0?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function VS(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case vr:case Mr:e="ENVMAP_TYPE_CUBE";break;case gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function WS(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Mr&&(e="ENVMAP_MODE_REFRACTION"),e}function XS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Ep:e="ENVMAP_BLENDING_MULTIPLY";break;case fg:e="ENVMAP_BLENDING_MIX";break;case hg:e="ENVMAP_BLENDING_ADD";break}return e}function YS(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function qS(t,e,n,i){const s=t.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=GS(n),c=VS(n),d=WS(n),f=XS(n),u=YS(n),p=zS(n),m=US(r),_=s.createProgram();let g,h,S=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Qr).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Qr).join(`
`),h.length>0&&(h+=`
`)):(g=[Nf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),h=[Nf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Oi?"#define TONE_MAPPING":"",n.toneMapping!==Oi?nt.tonemapping_pars_fragment:"",n.toneMapping!==Oi?LS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,DS("linearToOutputTexel",n.outputColorSpace),IS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qr).join(`
`)),o=mu(o),o=zf(o,n),o=Uf(o,n),a=mu(a),a=zf(a,n),a=Uf(a,n),o=kf(o),a=kf(a),n.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",n.glslVersion===Fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=S+g+o,v=S+h+a,A=Df(s,s.VERTEX_SHADER,M),R=Df(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,R),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(z){if(t.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(A)||"",q=s.getShaderInfoLog(R)||"",J=O.trim(),K=Y.trim(),U=q.trim();let L=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,_,A,R);else{const W=If(s,A,"vertex"),ie=If(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+J+`
`+W+`
`+ie)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(K===""||U==="")&&(B=!1);B&&(z.diagnostics={runnable:L,programLog:J,vertexShader:{log:K,prefix:g},fragmentShader:{log:U,prefix:h}})}s.deleteShader(A),s.deleteShader(R),I=new za(s,_),T=kS(s,_)}let I;this.getUniforms=function(){return I===void 0&&D(this),I};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,RS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=CS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}let KS=0;class $S{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new ZS(e),n.set(e,i)),i}}class ZS{constructor(e){this.id=KS++,this.code=e,this.usedTimes=0}}function jS(t,e,n,i,s,r,o){const a=new ju,l=new $S,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,E,z,O,Y){const q=O.fog,J=Y.geometry,K=T.isMeshStandardMaterial?O.environment:null,U=(T.isMeshStandardMaterial?n:e).get(T.envMap||K),L=U&&U.mapping===gl?U.image.height:null,B=m[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const W=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ie=W!==void 0?W.length:0;let me=0;J.morphAttributes.position!==void 0&&(me=1),J.morphAttributes.normal!==void 0&&(me=2),J.morphAttributes.color!==void 0&&(me=3);let Re,Xe,He,Z;if(B){const mt=hn[B];Re=mt.vertexShader,Xe=mt.fragmentShader}else Re=T.vertexShader,Xe=T.fragmentShader,l.update(T),He=l.getVertexShaderID(T),Z=l.getFragmentShaderID(T);const ne=t.getRenderTarget(),Me=t.state.buffers.depth.getReversed(),x=Y.isInstancedMesh===!0,P=Y.isBatchedMesh===!0,N=!!T.map,ee=!!T.matcap,C=!!U,ge=!!T.aoMap,se=!!T.lightMap,oe=!!T.bumpMap,ae=!!T.normalMap,Be=!!T.displacementMap,Se=!!T.emissiveMap,Le=!!T.metalnessMap,ot=!!T.roughnessMap,_t=T.anisotropy>0,w=T.clearcoat>0,y=T.dispersion>0,X=T.iridescence>0,te=T.sheen>0,le=T.transmission>0,Q=_t&&!!T.anisotropyMap,ke=w&&!!T.clearcoatMap,xe=w&&!!T.clearcoatNormalMap,Ie=w&&!!T.clearcoatRoughnessMap,ze=X&&!!T.iridescenceMap,de=X&&!!T.iridescenceThicknessMap,Te=te&&!!T.sheenColorMap,Ve=te&&!!T.sheenRoughnessMap,Ue=!!T.specularMap,ye=!!T.specularColorMap,Qe=!!T.specularIntensityMap,F=le&&!!T.transmissionMap,fe=le&&!!T.thicknessMap,_e=!!T.gradientMap,Ae=!!T.alphaMap,ce=T.alphaTest>0,re=!!T.alphaHash,Pe=!!T.extensions;let qe=Oi;T.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(qe=t.toneMapping);const Et={shaderID:B,shaderType:T.type,shaderName:T.name,vertexShader:Re,fragmentShader:Xe,defines:T.defines,customVertexShaderID:He,customFragmentShaderID:Z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:P,batchingColor:P&&Y._colorsTexture!==null,instancing:x,instancingColor:x&&Y.instanceColor!==null,instancingMorph:x&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?t.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Sr,alphaToCoverage:!!T.alphaToCoverage,map:N,matcap:ee,envMap:C,envMapMode:C&&U.mapping,envMapCubeUVHeight:L,aoMap:ge,lightMap:se,bumpMap:oe,normalMap:ae,displacementMap:u&&Be,emissiveMap:Se,normalMapObjectSpace:ae&&T.normalMapType===bg,normalMapTangentSpace:ae&&T.normalMapType===Tg,metalnessMap:Le,roughnessMap:ot,anisotropy:_t,anisotropyMap:Q,clearcoat:w,clearcoatMap:ke,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ie,dispersion:y,iridescence:X,iridescenceMap:ze,iridescenceThicknessMap:de,sheen:te,sheenColorMap:Te,sheenRoughnessMap:Ve,specularMap:Ue,specularColorMap:ye,specularIntensityMap:Qe,transmission:le,transmissionMap:F,thicknessMap:fe,gradientMap:_e,opaque:T.transparent===!1&&T.blending===cr&&T.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:re,combine:T.combine,mapUv:N&&_(T.map.channel),aoMapUv:ge&&_(T.aoMap.channel),lightMapUv:se&&_(T.lightMap.channel),bumpMapUv:oe&&_(T.bumpMap.channel),normalMapUv:ae&&_(T.normalMap.channel),displacementMapUv:Be&&_(T.displacementMap.channel),emissiveMapUv:Se&&_(T.emissiveMap.channel),metalnessMapUv:Le&&_(T.metalnessMap.channel),roughnessMapUv:ot&&_(T.roughnessMap.channel),anisotropyMapUv:Q&&_(T.anisotropyMap.channel),clearcoatMapUv:ke&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:xe&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&_(T.sheenRoughnessMap.channel),specularMapUv:Ue&&_(T.specularMap.channel),specularColorMapUv:ye&&_(T.specularColorMap.channel),specularIntensityMapUv:Qe&&_(T.specularIntensityMap.channel),transmissionMapUv:F&&_(T.transmissionMap.channel),thicknessMapUv:fe&&_(T.thicknessMap.channel),alphaMapUv:Ae&&_(T.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ae||_t),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!J.attributes.uv&&(N||Ae),fog:!!q,useFog:T.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:Y.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&z.length>0,shadowMapType:t.shadowMap.type,toneMapping:qe,decodeVideoTexture:N&&T.map.isVideoTexture===!0&&ft.getTransfer(T.map.colorSpace)===Mt,decodeVideoTextureEmissive:Se&&T.emissiveMap.isVideoTexture===!0&&ft.getTransfer(T.emissiveMap.colorSpace)===Mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===on,flipSided:T.side===ln,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||P)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function h(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const z in T.defines)E.push(z),E.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(S(E,T),M(E,T),E.push(t.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function S(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function M(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const E=m[T.type];let z;if(E){const O=hn[E];z=Er.clone(O.uniforms)}else z=T.uniforms;return z}function A(T,E){let z;for(let O=0,Y=d.length;O<Y;O++){const q=d[O];if(q.cacheKey===E){z=q,++z.usedTimes;break}}return z===void 0&&(z=new qS(t,E,T,r),d.push(z)),z}function R(T){if(--T.usedTimes===0){const E=d.indexOf(T);d[E]=d[d.length-1],d.pop(),T.destroy()}}function D(T){l.remove(T)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:v,acquireProgram:A,releaseProgram:R,releaseShaderCache:D,programs:d,dispose:I}}function JS(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function QS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Hf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ff(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(f,u,p,m,_,g){let h=t[e];return h===void 0?(h={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},t[e]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=p,h.groupOrder=m,h.renderOrder=f.renderOrder,h.z=_,h.group=g),e++,h}function a(f,u,p,m,_,g){const h=o(f,u,p,m,_,g);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):n.push(h)}function l(f,u,p,m,_,g){const h=o(f,u,p,m,_,g);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):n.unshift(h)}function c(f,u){n.length>1&&n.sort(f||QS),i.length>1&&i.sort(u||Hf),s.length>1&&s.sort(u||Hf)}function d(){for(let f=e,u=t.length;f<u;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function ey(){let t=new WeakMap;function e(i,s){const r=t.get(i);let o;return r===void 0?(o=new Ff,t.set(i,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function ty(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new H,color:new Ke};break;case"SpotLight":n={position:new H,direction:new H,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function ny(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let iy=0;function sy(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ry(t){const e=new ty,n=ny(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const s=new H,r=new Dt,o=new Dt;function a(c){let d=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,m=0,_=0,g=0,h=0,S=0,M=0,v=0,A=0,R=0,D=0;c.sort(sy);for(let T=0,E=c.length;T<E;T++){const z=c[T],O=z.color,Y=z.intensity,q=z.distance,J=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=O.r*Y,f+=O.g*Y,u+=O.b*Y;else if(z.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(z.sh.coefficients[K],Y);D++}else if(z.isDirectionalLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const U=z.shadow,L=n.get(z);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=z.shadow.matrix,S++}i.directional[p]=K,p++}else if(z.isSpotLight){const K=e.get(z);K.position.setFromMatrixPosition(z.matrixWorld),K.color.copy(O).multiplyScalar(Y),K.distance=q,K.coneCos=Math.cos(z.angle),K.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),K.decay=z.decay,i.spot[_]=K;const U=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,U.updateMatrices(z),z.castShadow&&R++),i.spotLightMatrix[_]=U.matrix,z.castShadow){const L=n.get(z);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,i.spotShadow[_]=L,i.spotShadowMap[_]=J,v++}_++}else if(z.isRectAreaLight){const K=e.get(z);K.color.copy(O).multiplyScalar(Y),K.halfWidth.set(z.width*.5,0,0),K.halfHeight.set(0,z.height*.5,0),i.rectArea[g]=K,g++}else if(z.isPointLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),K.distance=z.distance,K.decay=z.decay,z.castShadow){const U=z.shadow,L=n.get(z);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,L.shadowCameraNear=U.camera.near,L.shadowCameraFar=U.camera.far,i.pointShadow[m]=L,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=z.shadow.matrix,M++}i.point[m]=K,m++}else if(z.isHemisphereLight){const K=e.get(z);K.skyColor.copy(z.color).multiplyScalar(Y),K.groundColor.copy(z.groundColor).multiplyScalar(Y),i.hemi[h]=K,h++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==p||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==h||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==D)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=h,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=D,I.directionalLength=p,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=h,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=D,i.version=iy++)}function l(c,d){let f=0,u=0,p=0,m=0,_=0;const g=d.matrixWorldInverse;for(let h=0,S=c.length;h<S;h++){const M=c[h];if(M.isDirectionalLight){const v=i.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Of(t){const e=new ry(t),n=[],i=[];function s(d){c.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function o(d){i.push(d)}function a(){e.setup(n)}function l(d){e.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function oy(t){let e=new WeakMap;function n(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Of(t),e.set(s,[a])):r>=o.length?(a=new Of(t),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const ay=`void main() {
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
}`;function cy(t,e,n){let i=new Xp;const s=new Ne,r=new Ne,o=new bt,a=new wx({depthPacking:Eg}),l=new Px,c={},d=n.maxTextureSize,f={[Bi]:ln,[ln]:Bi,[on]:on},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new pt;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let h=this.type;this.render=function(R,D,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const T=t.getRenderTarget(),E=t.getActiveCubeFace(),z=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Si),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const Y=h!==xi&&this.type===xi,q=h===xi&&this.type!==xi;for(let J=0,K=R.length;J<K;J++){const U=R[J],L=U.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const B=L.getFrameExtents();if(s.multiply(B),r.copy(L.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/B.x),s.x=r.x*B.x,L.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/B.y),s.y=r.y*B.y,L.mapSize.y=r.y)),L.map===null||Y===!0||q===!0){const ie=this.type!==xi?{minFilter:An,magFilter:An}:{};L.map!==null&&L.map.dispose(),L.map=new Rn(s.x,s.y,ie),L.map.texture.name=U.name+".shadowMap",L.camera.updateProjectionMatrix()}t.setRenderTarget(L.map),t.clear();const W=L.getViewportCount();for(let ie=0;ie<W;ie++){const me=L.getViewport(ie);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),O.viewport(o),L.updateMatrices(U,ie),i=L.getFrustum(),v(D,I,L.camera,U,this.type)}L.isPointLightShadow!==!0&&this.type===xi&&S(L,I),L.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(T,E,z)};function S(R,D){const I=e.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Rn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(D,null,I,u,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(D,null,I,p,_,null)}function M(R,D,I,T){let E=null;const z=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)E=z;else if(E=I.isPointLight===!0?l:a,t.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const O=E.uuid,Y=D.uuid;let q=c[O];q===void 0&&(q={},c[O]=q);let J=q[Y];J===void 0&&(J=E.clone(),q[Y]=J,D.addEventListener("dispose",A)),E=J}if(E.visible=D.visible,E.wireframe=D.wireframe,T===xi?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:f[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const O=t.properties.get(E);O.light=I}return E}function v(R,D,I,T,E){if(R.visible===!1)return;if(R.layers.test(D.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===xi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const Y=e.update(R),q=R.material;if(Array.isArray(q)){const J=Y.groups;for(let K=0,U=J.length;K<U;K++){const L=J[K],B=q[L.materialIndex];if(B&&B.visible){const W=M(R,B,T,E);R.onBeforeShadow(t,R,D,I,Y,W,L),t.renderBufferDirect(I,null,Y,W,R,L),R.onAfterShadow(t,R,D,I,Y,W,L)}}}else if(q.visible){const J=M(R,q,T,E);R.onBeforeShadow(t,R,D,I,Y,J,null),t.renderBufferDirect(I,null,Y,J,R,null),R.onAfterShadow(t,R,D,I,Y,J,null)}}const O=R.children;for(let Y=0,q=O.length;Y<q;Y++)v(O[Y],D,I,T,E)}function A(R){R.target.removeEventListener("dispose",A);for(const I in c){const T=c[I],E=R.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const uy={[Rc]:Cc,[wc]:Lc,[Pc]:Ic,[_r]:Dc,[Cc]:Rc,[Lc]:wc,[Ic]:Pc,[Dc]:_r};function dy(t,e){function n(){let F=!1;const fe=new bt;let _e=null;const Ae=new bt(0,0,0,0);return{setMask:function(ce){_e!==ce&&!F&&(t.colorMask(ce,ce,ce,ce),_e=ce)},setLocked:function(ce){F=ce},setClear:function(ce,re,Pe,qe,Et){Et===!0&&(ce*=qe,re*=qe,Pe*=qe),fe.set(ce,re,Pe,qe),Ae.equals(fe)===!1&&(t.clearColor(ce,re,Pe,qe),Ae.copy(fe))},reset:function(){F=!1,_e=null,Ae.set(-1,0,0,0)}}}function i(){let F=!1,fe=!1,_e=null,Ae=null,ce=null;return{setReversed:function(re){if(fe!==re){const Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),fe=re;const qe=ce;ce=null,this.setClear(qe)}},getReversed:function(){return fe},setTest:function(re){re?ne(t.DEPTH_TEST):Me(t.DEPTH_TEST)},setMask:function(re){_e!==re&&!F&&(t.depthMask(re),_e=re)},setFunc:function(re){if(fe&&(re=uy[re]),Ae!==re){switch(re){case Rc:t.depthFunc(t.NEVER);break;case Cc:t.depthFunc(t.ALWAYS);break;case wc:t.depthFunc(t.LESS);break;case _r:t.depthFunc(t.LEQUAL);break;case Pc:t.depthFunc(t.EQUAL);break;case Dc:t.depthFunc(t.GEQUAL);break;case Lc:t.depthFunc(t.GREATER);break;case Ic:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ae=re}},setLocked:function(re){F=re},setClear:function(re){ce!==re&&(fe&&(re=1-re),t.clearDepth(re),ce=re)},reset:function(){F=!1,_e=null,Ae=null,ce=null,fe=!1}}}function s(){let F=!1,fe=null,_e=null,Ae=null,ce=null,re=null,Pe=null,qe=null,Et=null;return{setTest:function(mt){F||(mt?ne(t.STENCIL_TEST):Me(t.STENCIL_TEST))},setMask:function(mt){fe!==mt&&!F&&(t.stencilMask(mt),fe=mt)},setFunc:function(mt,ui,Jn){(_e!==mt||Ae!==ui||ce!==Jn)&&(t.stencilFunc(mt,ui,Jn),_e=mt,Ae=ui,ce=Jn)},setOp:function(mt,ui,Jn){(re!==mt||Pe!==ui||qe!==Jn)&&(t.stencilOp(mt,ui,Jn),re=mt,Pe=ui,qe=Jn)},setLocked:function(mt){F=mt},setClear:function(mt){Et!==mt&&(t.clearStencil(mt),Et=mt)},reset:function(){F=!1,fe=null,_e=null,Ae=null,ce=null,re=null,Pe=null,qe=null,Et=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,p=[],m=null,_=!1,g=null,h=null,S=null,M=null,v=null,A=null,R=null,D=new Ke(0,0,0),I=0,T=!1,E=null,z=null,O=null,Y=null,q=null;const J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,U=0;const L=t.getParameter(t.VERSION);L.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(L)[1]),K=U>=1):L.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),K=U>=2);let B=null,W={};const ie=t.getParameter(t.SCISSOR_BOX),me=t.getParameter(t.VIEWPORT),Re=new bt().fromArray(ie),Xe=new bt().fromArray(me);function He(F,fe,_e,Ae){const ce=new Uint8Array(4),re=t.createTexture();t.bindTexture(F,re),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Pe=0;Pe<_e;Pe++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(fe,0,t.RGBA,1,1,Ae,0,t.RGBA,t.UNSIGNED_BYTE,ce):t.texImage2D(fe+Pe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ce);return re}const Z={};Z[t.TEXTURE_2D]=He(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=He(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=He(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=He(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(t.DEPTH_TEST),o.setFunc(_r),oe(!1),ae(zd),ne(t.CULL_FACE),ge(Si);function ne(F){d[F]!==!0&&(t.enable(F),d[F]=!0)}function Me(F){d[F]!==!1&&(t.disable(F),d[F]=!1)}function x(F,fe){return f[F]!==fe?(t.bindFramebuffer(F,fe),f[F]=fe,F===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=fe),F===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=fe),!0):!1}function P(F,fe){let _e=p,Ae=!1;if(F){_e=u.get(fe),_e===void 0&&(_e=[],u.set(fe,_e));const ce=F.textures;if(_e.length!==ce.length||_e[0]!==t.COLOR_ATTACHMENT0){for(let re=0,Pe=ce.length;re<Pe;re++)_e[re]=t.COLOR_ATTACHMENT0+re;_e.length=ce.length,Ae=!0}}else _e[0]!==t.BACK&&(_e[0]=t.BACK,Ae=!0);Ae&&t.drawBuffers(_e)}function N(F){return m!==F?(t.useProgram(F),m=F,!0):!1}const ee={[ns]:t.FUNC_ADD,[$0]:t.FUNC_SUBTRACT,[Z0]:t.FUNC_REVERSE_SUBTRACT};ee[j0]=t.MIN,ee[J0]=t.MAX;const C={[Q0]:t.ZERO,[eg]:t.ONE,[tg]:t.SRC_COLOR,[bc]:t.SRC_ALPHA,[ag]:t.SRC_ALPHA_SATURATE,[rg]:t.DST_COLOR,[ig]:t.DST_ALPHA,[ng]:t.ONE_MINUS_SRC_COLOR,[Ac]:t.ONE_MINUS_SRC_ALPHA,[og]:t.ONE_MINUS_DST_COLOR,[sg]:t.ONE_MINUS_DST_ALPHA,[lg]:t.CONSTANT_COLOR,[cg]:t.ONE_MINUS_CONSTANT_COLOR,[ug]:t.CONSTANT_ALPHA,[dg]:t.ONE_MINUS_CONSTANT_ALPHA};function ge(F,fe,_e,Ae,ce,re,Pe,qe,Et,mt){if(F===Si){_===!0&&(Me(t.BLEND),_=!1);return}if(_===!1&&(ne(t.BLEND),_=!0),F!==K0){if(F!==g||mt!==T){if((h!==ns||v!==ns)&&(t.blendEquation(t.FUNC_ADD),h=ns,v=ns),mt)switch(F){case cr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case po:t.blendFunc(t.ONE,t.ONE);break;case Ud:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case kd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case cr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case po:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ud:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,M=null,A=null,R=null,D.set(0,0,0),I=0,g=F,T=mt}return}ce=ce||fe,re=re||_e,Pe=Pe||Ae,(fe!==h||ce!==v)&&(t.blendEquationSeparate(ee[fe],ee[ce]),h=fe,v=ce),(_e!==S||Ae!==M||re!==A||Pe!==R)&&(t.blendFuncSeparate(C[_e],C[Ae],C[re],C[Pe]),S=_e,M=Ae,A=re,R=Pe),(qe.equals(D)===!1||Et!==I)&&(t.blendColor(qe.r,qe.g,qe.b,Et),D.copy(qe),I=Et),g=F,T=!1}function se(F,fe){F.side===on?Me(t.CULL_FACE):ne(t.CULL_FACE);let _e=F.side===ln;fe&&(_e=!_e),oe(_e),F.blending===cr&&F.transparent===!1?ge(Si):ge(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ae=F.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(t.SAMPLE_ALPHA_TO_COVERAGE):Me(t.SAMPLE_ALPHA_TO_COVERAGE)}function oe(F){E!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),E=F)}function ae(F){F!==X0?(ne(t.CULL_FACE),F!==z&&(F===zd?t.cullFace(t.BACK):F===Y0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Me(t.CULL_FACE),z=F}function Be(F){F!==O&&(K&&t.lineWidth(F),O=F)}function Se(F,fe,_e){F?(ne(t.POLYGON_OFFSET_FILL),(Y!==fe||q!==_e)&&(t.polygonOffset(fe,_e),Y=fe,q=_e)):Me(t.POLYGON_OFFSET_FILL)}function Le(F){F?ne(t.SCISSOR_TEST):Me(t.SCISSOR_TEST)}function ot(F){F===void 0&&(F=t.TEXTURE0+J-1),B!==F&&(t.activeTexture(F),B=F)}function _t(F,fe,_e){_e===void 0&&(B===null?_e=t.TEXTURE0+J-1:_e=B);let Ae=W[_e];Ae===void 0&&(Ae={type:void 0,texture:void 0},W[_e]=Ae),(Ae.type!==F||Ae.texture!==fe)&&(B!==_e&&(t.activeTexture(_e),B=_e),t.bindTexture(F,fe||Z[F]),Ae.type=F,Ae.texture=fe)}function w(){const F=W[B];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function y(){try{t.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{t.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{t.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{t.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{t.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{t.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{t.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{t.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(){try{t.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{t.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(F){Re.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),Re.copy(F))}function Ve(F){Xe.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),Xe.copy(F))}function Ue(F,fe){let _e=c.get(fe);_e===void 0&&(_e=new WeakMap,c.set(fe,_e));let Ae=_e.get(F);Ae===void 0&&(Ae=t.getUniformBlockIndex(fe,F.name),_e.set(F,Ae))}function ye(F,fe){const Ae=c.get(fe).get(F);l.get(fe)!==Ae&&(t.uniformBlockBinding(fe,Ae,F.__bindingPointIndex),l.set(fe,Ae))}function Qe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},B=null,W={},f={},u=new WeakMap,p=[],m=null,_=!1,g=null,h=null,S=null,M=null,v=null,A=null,R=null,D=new Ke(0,0,0),I=0,T=!1,E=null,z=null,O=null,Y=null,q=null,Re.set(0,0,t.canvas.width,t.canvas.height),Xe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:Me,bindFramebuffer:x,drawBuffers:P,useProgram:N,setBlending:ge,setMaterial:se,setFlipSided:oe,setCullFace:ae,setLineWidth:Be,setPolygonOffset:Se,setScissorTest:Le,activeTexture:ot,bindTexture:_t,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:X,texImage2D:ze,texImage3D:de,updateUBOMapping:Ue,uniformBlockBinding:ye,texStorage2D:xe,texStorage3D:Ie,texSubImage2D:te,texSubImage3D:le,compressedTexSubImage2D:Q,compressedTexSubImage3D:ke,scissor:Te,viewport:Ve,reset:Qe}}function fy(t,e,n,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,d=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return p?new OffscreenCanvas(w,y):ja("canvas")}function _(w,y,X){let te=1;const le=_t(w);if((le.width>X||le.height>X)&&(te=X/Math.max(le.width,le.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Q=Math.floor(te*le.width),ke=Math.floor(te*le.height);f===void 0&&(f=m(Q,ke));const xe=y?m(Q,ke):f;return xe.width=Q,xe.height=ke,xe.getContext("2d").drawImage(w,0,0,Q,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Q+"x"+ke+")."),xe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),w;return w}function g(w){return w.generateMipmaps}function h(w){t.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(w,y,X,te,le=!1){if(w!==null){if(t[w]!==void 0)return t[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=y;if(y===t.RED&&(X===t.FLOAT&&(Q=t.R32F),X===t.HALF_FLOAT&&(Q=t.R16F),X===t.UNSIGNED_BYTE&&(Q=t.R8)),y===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.R8UI),X===t.UNSIGNED_SHORT&&(Q=t.R16UI),X===t.UNSIGNED_INT&&(Q=t.R32UI),X===t.BYTE&&(Q=t.R8I),X===t.SHORT&&(Q=t.R16I),X===t.INT&&(Q=t.R32I)),y===t.RG&&(X===t.FLOAT&&(Q=t.RG32F),X===t.HALF_FLOAT&&(Q=t.RG16F),X===t.UNSIGNED_BYTE&&(Q=t.RG8)),y===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RG8UI),X===t.UNSIGNED_SHORT&&(Q=t.RG16UI),X===t.UNSIGNED_INT&&(Q=t.RG32UI),X===t.BYTE&&(Q=t.RG8I),X===t.SHORT&&(Q=t.RG16I),X===t.INT&&(Q=t.RG32I)),y===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),X===t.UNSIGNED_INT&&(Q=t.RGB32UI),X===t.BYTE&&(Q=t.RGB8I),X===t.SHORT&&(Q=t.RGB16I),X===t.INT&&(Q=t.RGB32I)),y===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),X===t.UNSIGNED_INT&&(Q=t.RGBA32UI),X===t.BYTE&&(Q=t.RGBA8I),X===t.SHORT&&(Q=t.RGBA16I),X===t.INT&&(Q=t.RGBA32I)),y===t.RGB&&(X===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),y===t.RGBA){const ke=le?$a:ft.getTransfer(te);X===t.FLOAT&&(Q=t.RGBA32F),X===t.HALF_FLOAT&&(Q=t.RGBA16F),X===t.UNSIGNED_BYTE&&(Q=ke===Mt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(w,y){let X;return w?y===null||y===Ss||y===go?X=t.DEPTH24_STENCIL8:y===Mi?X=t.DEPTH32F_STENCIL8:y===mo&&(X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ss||y===go?X=t.DEPTH_COMPONENT24:y===Mi?X=t.DEPTH_COMPONENT32F:y===mo&&(X=t.DEPTH_COMPONENT16),X}function A(w,y){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==An&&w.minFilter!==oi?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){const y=w.target;y.removeEventListener("dispose",R),I(y),y.isVideoTexture&&d.delete(y)}function D(w){const y=w.target;y.removeEventListener("dispose",D),E(y)}function I(w){const y=i.get(w);if(y.__webglInit===void 0)return;const X=w.source,te=u.get(X);if(te){const le=te[y.__cacheKey];le.usedTimes--,le.usedTimes===0&&T(w),Object.keys(te).length===0&&u.delete(X)}i.remove(w)}function T(w){const y=i.get(w);t.deleteTexture(y.__webglTexture);const X=w.source,te=u.get(X);delete te[y.__cacheKey],o.memory.textures--}function E(w){const y=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let le=0;le<y.__webglFramebuffer[te].length;le++)t.deleteFramebuffer(y.__webglFramebuffer[te][le]);else t.deleteFramebuffer(y.__webglFramebuffer[te]);y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)t.deleteFramebuffer(y.__webglFramebuffer[te]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&t.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let te=0;te<y.__webglColorRenderbuffer.length;te++)y.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(y.__webglColorRenderbuffer[te]);y.__webglDepthRenderbuffer&&t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const X=w.textures;for(let te=0,le=X.length;te<le;te++){const Q=i.get(X[te]);Q.__webglTexture&&(t.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(X[te])}i.remove(w)}let z=0;function O(){z=0}function Y(){const w=z;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function q(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function J(w,y){const X=i.get(w);if(w.isVideoTexture&&Le(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){const te=w.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,w,y);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+y)}function K(w,y){const X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Z(X,w,y);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+y)}function U(w,y){const X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Z(X,w,y);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+y)}function L(w,y){const X=i.get(w);if(w.version>0&&X.__version!==w.version){ne(X,w,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+y)}const B={[kc]:t.REPEAT,[rs]:t.CLAMP_TO_EDGE,[Nc]:t.MIRRORED_REPEAT},W={[An]:t.NEAREST,[Sg]:t.NEAREST_MIPMAP_NEAREST,[Ho]:t.NEAREST_MIPMAP_LINEAR,[oi]:t.LINEAR,[Cl]:t.LINEAR_MIPMAP_NEAREST,[os]:t.LINEAR_MIPMAP_LINEAR},ie={[Ag]:t.NEVER,[Lg]:t.ALWAYS,[Rg]:t.LESS,[Ip]:t.LEQUAL,[Cg]:t.EQUAL,[Dg]:t.GEQUAL,[wg]:t.GREATER,[Pg]:t.NOTEQUAL};function me(w,y){if(y.type===Mi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===oi||y.magFilter===Cl||y.magFilter===Ho||y.magFilter===os||y.minFilter===oi||y.minFilter===Cl||y.minFilter===Ho||y.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,B[y.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,B[y.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,B[y.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,W[y.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,W[y.minFilter]),y.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===An||y.minFilter!==Ho&&y.minFilter!==os||y.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Re(w,y){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",R));const te=y.source;let le=u.get(te);le===void 0&&(le={},u.set(te,le));const Q=q(y);if(Q!==w.__cacheKey){le[Q]===void 0&&(le[Q]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,X=!0),le[Q].usedTimes++;const ke=le[w.__cacheKey];ke!==void 0&&(le[w.__cacheKey].usedTimes--,ke.usedTimes===0&&T(y)),w.__cacheKey=Q,w.__webglTexture=le[Q].texture}return X}function Xe(w,y,X){return Math.floor(Math.floor(w/X)/y)}function He(w,y,X,te){const Q=w.updateRanges;if(Q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,X,te,y.data);else{Q.sort((de,Te)=>de.start-Te.start);let ke=0;for(let de=1;de<Q.length;de++){const Te=Q[ke],Ve=Q[de],Ue=Te.start+Te.count,ye=Xe(Ve.start,y.width,4),Qe=Xe(Te.start,y.width,4);Ve.start<=Ue+1&&ye===Qe&&Xe(Ve.start+Ve.count-1,y.width,4)===ye?Te.count=Math.max(Te.count,Ve.start+Ve.count-Te.start):(++ke,Q[ke]=Ve)}Q.length=ke+1;const xe=t.getParameter(t.UNPACK_ROW_LENGTH),Ie=t.getParameter(t.UNPACK_SKIP_PIXELS),ze=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let de=0,Te=Q.length;de<Te;de++){const Ve=Q[de],Ue=Math.floor(Ve.start/4),ye=Math.ceil(Ve.count/4),Qe=Ue%y.width,F=Math.floor(Ue/y.width),fe=ye,_e=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(t.UNPACK_SKIP_ROWS,F),n.texSubImage2D(t.TEXTURE_2D,0,Qe,F,fe,_e,X,te,y.data)}w.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,xe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(t.UNPACK_SKIP_ROWS,ze)}}function Z(w,y,X){let te=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=t.TEXTURE_3D);const le=Re(w,y),Q=y.source;n.bindTexture(te,w.__webglTexture,t.TEXTURE0+X);const ke=i.get(Q);if(Q.version!==ke.__version||le===!0){n.activeTexture(t.TEXTURE0+X);const xe=ft.getPrimaries(ft.workingColorSpace),Ie=y.colorSpace===ki?null:ft.getPrimaries(y.colorSpace),ze=y.colorSpace===ki||xe===Ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let de=_(y.image,!1,s.maxTextureSize);de=ot(y,de);const Te=r.convert(y.format,y.colorSpace),Ve=r.convert(y.type);let Ue=M(y.internalFormat,Te,Ve,y.colorSpace,y.isVideoTexture);me(te,y);let ye;const Qe=y.mipmaps,F=y.isVideoTexture!==!0,fe=ke.__version===void 0||le===!0,_e=Q.dataReady,Ae=A(y,de);if(y.isDepthTexture)Ue=v(y.format===_o,y.type),fe&&(F?n.texStorage2D(t.TEXTURE_2D,1,Ue,de.width,de.height):n.texImage2D(t.TEXTURE_2D,0,Ue,de.width,de.height,0,Te,Ve,null));else if(y.isDataTexture)if(Qe.length>0){F&&fe&&n.texStorage2D(t.TEXTURE_2D,Ae,Ue,Qe[0].width,Qe[0].height);for(let ce=0,re=Qe.length;ce<re;ce++)ye=Qe[ce],F?_e&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,ye.width,ye.height,Te,Ve,ye.data):n.texImage2D(t.TEXTURE_2D,ce,Ue,ye.width,ye.height,0,Te,Ve,ye.data);y.generateMipmaps=!1}else F?(fe&&n.texStorage2D(t.TEXTURE_2D,Ae,Ue,de.width,de.height),_e&&He(y,de,Te,Ve)):n.texImage2D(t.TEXTURE_2D,0,Ue,de.width,de.height,0,Te,Ve,de.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){F&&fe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ae,Ue,Qe[0].width,Qe[0].height,de.depth);for(let ce=0,re=Qe.length;ce<re;ce++)if(ye=Qe[ce],y.format!==Yn)if(Te!==null)if(F){if(_e)if(y.layerUpdates.size>0){const Pe=gf(ye.width,ye.height,y.format,y.type);for(const qe of y.layerUpdates){const Et=ye.data.subarray(qe*Pe/ye.data.BYTES_PER_ELEMENT,(qe+1)*Pe/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,qe,ye.width,ye.height,1,Te,Et)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,ye.width,ye.height,de.depth,Te,ye.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ce,Ue,ye.width,ye.height,de.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_e&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,ye.width,ye.height,de.depth,Te,Ve,ye.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ce,Ue,ye.width,ye.height,de.depth,0,Te,Ve,ye.data)}else{F&&fe&&n.texStorage2D(t.TEXTURE_2D,Ae,Ue,Qe[0].width,Qe[0].height);for(let ce=0,re=Qe.length;ce<re;ce++)ye=Qe[ce],y.format!==Yn?Te!==null?F?_e&&n.compressedTexSubImage2D(t.TEXTURE_2D,ce,0,0,ye.width,ye.height,Te,ye.data):n.compressedTexImage2D(t.TEXTURE_2D,ce,Ue,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_e&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,ye.width,ye.height,Te,Ve,ye.data):n.texImage2D(t.TEXTURE_2D,ce,Ue,ye.width,ye.height,0,Te,Ve,ye.data)}else if(y.isDataArrayTexture)if(F){if(fe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ae,Ue,de.width,de.height,de.depth),_e)if(y.layerUpdates.size>0){const ce=gf(de.width,de.height,y.format,y.type);for(const re of y.layerUpdates){const Pe=de.data.subarray(re*ce/de.data.BYTES_PER_ELEMENT,(re+1)*ce/de.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,Te,Ve,Pe)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,Ve,de.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,de.width,de.height,de.depth,0,Te,Ve,de.data);else if(y.isData3DTexture)F?(fe&&n.texStorage3D(t.TEXTURE_3D,Ae,Ue,de.width,de.height,de.depth),_e&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,Ve,de.data)):n.texImage3D(t.TEXTURE_3D,0,Ue,de.width,de.height,de.depth,0,Te,Ve,de.data);else if(y.isFramebufferTexture){if(fe)if(F)n.texStorage2D(t.TEXTURE_2D,Ae,Ue,de.width,de.height);else{let ce=de.width,re=de.height;for(let Pe=0;Pe<Ae;Pe++)n.texImage2D(t.TEXTURE_2D,Pe,Ue,ce,re,0,Te,Ve,null),ce>>=1,re>>=1}}else if(Qe.length>0){if(F&&fe){const ce=_t(Qe[0]);n.texStorage2D(t.TEXTURE_2D,Ae,Ue,ce.width,ce.height)}for(let ce=0,re=Qe.length;ce<re;ce++)ye=Qe[ce],F?_e&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,Te,Ve,ye):n.texImage2D(t.TEXTURE_2D,ce,Ue,Te,Ve,ye);y.generateMipmaps=!1}else if(F){if(fe){const ce=_t(de);n.texStorage2D(t.TEXTURE_2D,Ae,Ue,ce.width,ce.height)}_e&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Te,Ve,de)}else n.texImage2D(t.TEXTURE_2D,0,Ue,Te,Ve,de);g(y)&&h(te),ke.__version=Q.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ne(w,y,X){if(y.image.length!==6)return;const te=Re(w,y),le=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+X);const Q=i.get(le);if(le.version!==Q.__version||te===!0){n.activeTexture(t.TEXTURE0+X);const ke=ft.getPrimaries(ft.workingColorSpace),xe=y.colorSpace===ki?null:ft.getPrimaries(y.colorSpace),Ie=y.colorSpace===ki||ke===xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const ze=y.isCompressedTexture||y.image[0].isCompressedTexture,de=y.image[0]&&y.image[0].isDataTexture,Te=[];for(let re=0;re<6;re++)!ze&&!de?Te[re]=_(y.image[re],!0,s.maxCubemapSize):Te[re]=de?y.image[re].image:y.image[re],Te[re]=ot(y,Te[re]);const Ve=Te[0],Ue=r.convert(y.format,y.colorSpace),ye=r.convert(y.type),Qe=M(y.internalFormat,Ue,ye,y.colorSpace),F=y.isVideoTexture!==!0,fe=Q.__version===void 0||te===!0,_e=le.dataReady;let Ae=A(y,Ve);me(t.TEXTURE_CUBE_MAP,y);let ce;if(ze){F&&fe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,Qe,Ve.width,Ve.height);for(let re=0;re<6;re++){ce=Te[re].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){const qe=ce[Pe];y.format!==Yn?Ue!==null?F?_e&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,qe.width,qe.height,Ue,qe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Qe,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,qe.width,qe.height,Ue,ye,qe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Qe,qe.width,qe.height,0,Ue,ye,qe.data)}}}else{if(ce=y.mipmaps,F&&fe){ce.length>0&&Ae++;const re=_t(Te[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,Qe,re.width,re.height)}for(let re=0;re<6;re++)if(de){F?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Te[re].width,Te[re].height,Ue,ye,Te[re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Qe,Te[re].width,Te[re].height,0,Ue,ye,Te[re].data);for(let Pe=0;Pe<ce.length;Pe++){const Et=ce[Pe].image[re].image;F?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,Et.width,Et.height,Ue,ye,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Qe,Et.width,Et.height,0,Ue,ye,Et.data)}}else{F?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ue,ye,Te[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Qe,Ue,ye,Te[re]);for(let Pe=0;Pe<ce.length;Pe++){const qe=ce[Pe];F?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,Ue,ye,qe.image[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Qe,Ue,ye,qe.image[re])}}}g(y)&&h(t.TEXTURE_CUBE_MAP),Q.__version=le.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Me(w,y,X,te,le,Q){const ke=r.convert(X.format,X.colorSpace),xe=r.convert(X.type),Ie=M(X.internalFormat,ke,xe,X.colorSpace),ze=i.get(y),de=i.get(X);if(de.__renderTarget=y,!ze.__hasExternalTextures){const Te=Math.max(1,y.width>>Q),Ve=Math.max(1,y.height>>Q);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,Q,Ie,Te,Ve,y.depth,0,ke,xe,null):n.texImage2D(le,Q,Ie,Te,Ve,0,ke,xe,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),Se(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,le,de.__webglTexture,0,Be(y)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,le,de.__webglTexture,Q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function x(w,y,X){if(t.bindRenderbuffer(t.RENDERBUFFER,w),y.depthBuffer){const te=y.depthTexture,le=te&&te.isDepthTexture?te.type:null,Q=v(y.stencilBuffer,le),ke=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=Be(y);Se(y)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xe,Q,y.width,y.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,xe,Q,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,Q,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ke,t.RENDERBUFFER,w)}else{const te=y.textures;for(let le=0;le<te.length;le++){const Q=te[le],ke=r.convert(Q.format,Q.colorSpace),xe=r.convert(Q.type),Ie=M(Q.internalFormat,ke,xe,Q.colorSpace),ze=Be(y);X&&Se(y)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ze,Ie,y.width,y.height):Se(y)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ze,Ie,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,Ie,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function P(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(y.depthTexture);te.__renderTarget=y,(!te.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);const le=te.__webglTexture,Q=Be(y);if(y.depthTexture.format===xo)Se(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,le,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,le,0);else if(y.depthTexture.format===_o)Se(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,le,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function N(w){const y=i.get(w),X=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const te=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){const le=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",le)};te.addEventListener("dispose",le),y.__depthDisposeCallback=le}y.__boundDepthTexture=te}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const te=w.texture.mipmaps;te&&te.length>0?P(y.__webglFramebuffer[0],w):P(y.__webglFramebuffer,w)}else if(X){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=t.createRenderbuffer(),x(y.__webglDepthbuffer[te],w,!1);else{const le=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,Q)}}else{const te=w.texture.mipmaps;if(te&&te.length>0?n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),x(y.__webglDepthbuffer,w,!1);else{const le=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,Q)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ee(w,y,X){const te=i.get(w);y!==void 0&&Me(te.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&N(w)}function C(w){const y=w.texture,X=i.get(w),te=i.get(y);w.addEventListener("dispose",D);const le=w.textures,Q=w.isWebGLCubeRenderTarget===!0,ke=le.length>1;if(ke||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=y.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[xe]=[];for(let Ie=0;Ie<y.mipmaps.length;Ie++)X.__webglFramebuffer[xe][Ie]=t.createFramebuffer()}else X.__webglFramebuffer[xe]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let xe=0;xe<y.mipmaps.length;xe++)X.__webglFramebuffer[xe]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(ke)for(let xe=0,Ie=le.length;xe<Ie;xe++){const ze=i.get(le[xe]);ze.__webglTexture===void 0&&(ze.__webglTexture=t.createTexture(),o.memory.textures++)}if(w.samples>0&&Se(w)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xe=0;xe<le.length;xe++){const Ie=le[xe];X.__webglColorRenderbuffer[xe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[xe]);const ze=r.convert(Ie.format,Ie.colorSpace),de=r.convert(Ie.type),Te=M(Ie.internalFormat,ze,de,Ie.colorSpace,w.isXRRenderTarget===!0),Ve=Be(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,Te,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,X.__webglColorRenderbuffer[xe])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),x(X.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Q){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),me(t.TEXTURE_CUBE_MAP,y);for(let xe=0;xe<6;xe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ie=0;Ie<y.mipmaps.length;Ie++)Me(X.__webglFramebuffer[xe][Ie],w,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie);else Me(X.__webglFramebuffer[xe],w,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);g(y)&&h(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ke){for(let xe=0,Ie=le.length;xe<Ie;xe++){const ze=le[xe],de=i.get(ze);let Te=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Te=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Te,de.__webglTexture),me(Te,ze),Me(X.__webglFramebuffer,w,ze,t.COLOR_ATTACHMENT0+xe,Te,0),g(ze)&&h(Te)}n.unbindTexture()}else{let xe=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(xe=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(xe,te.__webglTexture),me(xe,y),y.mipmaps&&y.mipmaps.length>0)for(let Ie=0;Ie<y.mipmaps.length;Ie++)Me(X.__webglFramebuffer[Ie],w,y,t.COLOR_ATTACHMENT0,xe,Ie);else Me(X.__webglFramebuffer,w,y,t.COLOR_ATTACHMENT0,xe,0);g(y)&&h(xe),n.unbindTexture()}w.depthBuffer&&N(w)}function ge(w){const y=w.textures;for(let X=0,te=y.length;X<te;X++){const le=y[X];if(g(le)){const Q=S(w),ke=i.get(le).__webglTexture;n.bindTexture(Q,ke),h(Q),n.unbindTexture()}}}const se=[],oe=[];function ae(w){if(w.samples>0){if(Se(w)===!1){const y=w.textures,X=w.width,te=w.height;let le=t.COLOR_BUFFER_BIT;const Q=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ke=i.get(w),xe=y.length>1;if(xe)for(let ze=0;ze<y.length;ze++)n.bindFramebuffer(t.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ke.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const Ie=w.texture.mipmaps;Ie&&Ie.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let ze=0;ze<y.length;ze++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),xe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const de=i.get(y[ze]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,de,0)}t.blitFramebuffer(0,0,X,te,0,0,X,te,le,t.NEAREST),l===!0&&(se.length=0,oe.length=0,se.push(t.COLOR_ATTACHMENT0+ze),w.depthBuffer&&w.resolveDepthBuffer===!1&&(se.push(Q),oe.push(Q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,oe)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),xe)for(let ze=0;ze<y.length;ze++){n.bindFramebuffer(t.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const de=i.get(y[ze]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ke.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.TEXTURE_2D,de,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const y=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function Be(w){return Math.min(s.maxSamples,w.samples)}function Se(w){const y=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(w){const y=o.render.frame;d.get(w)!==y&&(d.set(w,y),w.update())}function ot(w,y){const X=w.colorSpace,te=w.format,le=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==Sr&&X!==ki&&(ft.getTransfer(X)===Mt?(te!==Yn||le!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function _t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=O,this.setTexture2D=J,this.setTexture2DArray=K,this.setTexture3D=U,this.setTextureCube=L,this.rebindTextures=ee,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Se}function hy(t,e){function n(i,s=ki){let r;const o=ft.getTransfer(s);if(i===Zn)return t.UNSIGNED_BYTE;if(i===Vu)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Wu)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Rp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Cp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===bp)return t.BYTE;if(i===Ap)return t.SHORT;if(i===mo)return t.UNSIGNED_SHORT;if(i===Gu)return t.INT;if(i===Ss)return t.UNSIGNED_INT;if(i===Mi)return t.FLOAT;if(i===yi)return t.HALF_FLOAT;if(i===wp)return t.ALPHA;if(i===Pp)return t.RGB;if(i===Yn)return t.RGBA;if(i===xo)return t.DEPTH_COMPONENT;if(i===_o)return t.DEPTH_STENCIL;if(i===Dp)return t.RED;if(i===Xu)return t.RED_INTEGER;if(i===Lp)return t.RG;if(i===Yu)return t.RG_INTEGER;if(i===qu)return t.RGBA_INTEGER;if(i===Pa||i===Da||i===La||i===Ia)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Fc||i===Oc||i===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Vc||i===Wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Vc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xc||i===Yc||i===qc||i===Kc||i===$c||i===Zc||i===jc||i===Jc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===su)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ru||i===ou||i===au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ru)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===uu||i===du)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===lu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const py=`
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

}`;class gy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Kp(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new an({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kt(new Do(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xy extends Pr{constructor(e,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",g=new gy,h={},S=n.getContextAttributes();let M=null,v=null;const A=[],R=[],D=new Ne;let I=null;const T=new kn;T.viewport=new bt;const E=new kn;E.viewport=new bt;const z=[T,E],O=new Lx;let Y=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=A[Z];return ne===void 0&&(ne=new $l,A[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=A[Z];return ne===void 0&&(ne=new $l,A[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=A[Z];return ne===void 0&&(ne=new $l,A[Z]=ne),ne.getHandSpace()};function J(Z){const ne=R.indexOf(Z.inputSource);if(ne===-1)return;const Me=A[ne];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||o),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<A.length;Z++){const ne=R[Z];ne!==null&&(R[Z]=null,A[Z].disconnect(ne))}Y=null,q=null,g.reset();for(const Z in h)delete h[Z];e.setRenderTarget(M),p=null,u=null,f=null,s=null,v=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",K),s.addEventListener("inputsourceschange",U),S.xrCompatible!==!0&&await n.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,x=null,P=null;S.depth&&(P=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Me=S.stencil?_o:xo,x=S.stencil?go:Ss);const N={colorFormat:n.RGBA8,depthFormat:P,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(N),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Rn(u.textureWidth,u.textureHeight,{format:Yn,type:Zn,depthTexture:new qp(u.textureWidth,u.textureHeight,x,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(Z){for(let ne=0;ne<Z.removed.length;ne++){const Me=Z.removed[ne],x=R.indexOf(Me);x>=0&&(R[x]=null,A[x].disconnect(Me))}for(let ne=0;ne<Z.added.length;ne++){const Me=Z.added[ne];let x=R.indexOf(Me);if(x===-1){for(let N=0;N<A.length;N++)if(N>=R.length){R.push(Me),x=N;break}else if(R[N]===null){R[N]=Me,x=N;break}if(x===-1)break}const P=A[x];P&&P.connect(Me)}}const L=new H,B=new H;function W(Z,ne,Me){L.setFromMatrixPosition(ne.matrixWorld),B.setFromMatrixPosition(Me.matrixWorld);const x=L.distanceTo(B),P=ne.projectionMatrix.elements,N=Me.projectionMatrix.elements,ee=P[14]/(P[10]-1),C=P[14]/(P[10]+1),ge=(P[9]+1)/P[5],se=(P[9]-1)/P[5],oe=(P[8]-1)/P[0],ae=(N[8]+1)/N[0],Be=ee*oe,Se=ee*ae,Le=x/(-oe+ae),ot=Le*-oe;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ot),Z.translateZ(Le),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),P[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const _t=ee+Le,w=C+Le,y=Be-ot,X=Se+(x-ot),te=ge*C/w*_t,le=se*C/w*_t;Z.projectionMatrix.makePerspective(y,X,te,le,_t,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ie(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,Me=Z.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),O.near=E.near=T.near=ne,O.far=E.far=T.far=Me,(Y!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,q=O.far),O.layers.mask=Z.layers.mask|6,T.layers.mask=O.layers.mask&3,E.layers.mask=O.layers.mask&5;const x=Z.parent,P=O.cameras;ie(O,x);for(let N=0;N<P.length;N++)ie(P[N],x);P.length===2?W(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),me(Z,O,x)};function me(Z,ne,Me){Me===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Z){return h[Z]};let Re=null;function Xe(Z,ne){if(d=ne.getViewerPose(c||o),m=ne,d!==null){const Me=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let x=!1;Me.length!==O.cameras.length&&(O.cameras.length=0,x=!0);for(let C=0;C<Me.length;C++){const ge=Me[C];let se=null;if(p!==null)se=p.getViewport(ge);else{const ae=f.getViewSubImage(u,ge);se=ae.viewport,C===0&&(e.setRenderTargetTextures(v,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(v))}let oe=z[C];oe===void 0&&(oe=new kn,oe.layers.enable(C),oe.viewport=new bt,z[C]=oe),oe.matrix.fromArray(ge.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ge.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(se.x,se.y,se.width,se.height),C===0&&(O.matrix.copy(oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),x===!0&&O.cameras.push(oe)}const P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const C=f.getDepthInformation(Me[0]);C&&C.isValid&&C.texture&&g.init(C,s.renderState)}if(P&&P.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let C=0;C<Me.length;C++){const ge=Me[C].camera;if(ge){let se=h[ge];se||(se=new Kp,h[ge]=se);const oe=f.getCameraImage(ge);se.sourceTexture=oe}}}}for(let Me=0;Me<A.length;Me++){const x=R[Me],P=A[Me];x!==null&&P!==void 0&&P.update(x,ne,c||o)}Re&&Re(Z,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const He=new Zp;He.setAnimationLoop(Xe),this.setAnimationLoop=function(Z){Re=Z},this.dispose=function(){}}}const Ji=new jn,_y=new Dt;function vy(t,e){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Fp(t)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,S,M,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(g,h):h.isMeshToonMaterial?(r(g,h),f(g,h)):h.isMeshPhongMaterial?(r(g,h),d(g,h)):h.isMeshStandardMaterial?(r(g,h),u(g,h),h.isMeshPhysicalMaterial&&p(g,h,v)):h.isMeshMatcapMaterial?(r(g,h),m(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),_(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,S,M):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===ln&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===ln&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const S=e.get(h),M=S.envMap,v=S.envMapRotation;M&&(g.envMap.value=M,Ji.copy(v),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Ji)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,S,M){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*S,g.scale.value=M*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,S){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ln&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function _(g,h){const S=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function My(t,e,n,i){let s={},r={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const v=M.program;i.uniformBlockBinding(S,v)}function c(S,M){let v=s[S.id];v===void 0&&(m(S),v=d(S),s[S.id]=v,S.addEventListener("dispose",g));const A=M.program;i.updateUBOMapping(S,A);const R=e.render.frame;r[S.id]!==R&&(u(S),r[S.id]=R)}function d(S){const M=f();S.__bindingPointIndex=M;const v=t.createBuffer(),A=S.__size,R=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,A,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,M,v),v}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const M=s[S.id],v=S.uniforms,A=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let R=0,D=v.length;R<D;R++){const I=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,E=I.length;T<E;T++){const z=I[T];if(p(z,R,T,A)===!0){const O=z.__offset,Y=Array.isArray(z.value)?z.value:[z.value];let q=0;for(let J=0;J<Y.length;J++){const K=Y[J],U=_(K);typeof K=="number"||typeof K=="boolean"?(z.__data[0]=K,t.bufferSubData(t.UNIFORM_BUFFER,O+q,z.__data)):K.isMatrix3?(z.__data[0]=K.elements[0],z.__data[1]=K.elements[1],z.__data[2]=K.elements[2],z.__data[3]=0,z.__data[4]=K.elements[3],z.__data[5]=K.elements[4],z.__data[6]=K.elements[5],z.__data[7]=0,z.__data[8]=K.elements[6],z.__data[9]=K.elements[7],z.__data[10]=K.elements[8],z.__data[11]=0):(K.toArray(z.__data,q),q+=U.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,O,z.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(S,M,v,A){const R=S.value,D=M+"_"+v;if(A[D]===void 0)return typeof R=="number"||typeof R=="boolean"?A[D]=R:A[D]=R.clone(),!0;{const I=A[D];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return A[D]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function m(S){const M=S.uniforms;let v=0;const A=16;for(let D=0,I=M.length;D<I;D++){const T=Array.isArray(M[D])?M[D]:[M[D]];for(let E=0,z=T.length;E<z;E++){const O=T[E],Y=Array.isArray(O.value)?O.value:[O.value];for(let q=0,J=Y.length;q<J;q++){const K=Y[q],U=_(K),L=v%A,B=L%U.boundary,W=L+B;v+=B,W!==0&&A-W<U.storage&&(v+=A-W),O.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=U.storage}}}const R=v%A;return R>0&&(v+=A-R),S.__size=v,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){const M=S.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function h(){for(const S in s)t.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class Sy{constructor(e={}){const{canvas:n=Zg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,h=null;const S=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Tn;let R=0,D=0,I=null,T=-1,E=null;const z=new bt,O=new bt;let Y=null;const q=new Ke(0);let J=0,K=n.width,U=n.height,L=1,B=null,W=null;const ie=new bt(0,0,K,U),me=new bt(0,0,K,U);let Re=!1;const Xe=new Xp;let He=!1,Z=!1;const ne=new Dt,Me=new H,x=new bt,P={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let N=!1;function ee(){return I===null?L:1}let C=i;function ge(b,G){return n.getContext(b,G)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Bu}`),n.addEventListener("webglcontextlost",_e,!1),n.addEventListener("webglcontextrestored",Ae,!1),n.addEventListener("webglcontextcreationerror",ce,!1),C===null){const G="webgl2";if(C=ge(G,b),C===null)throw ge(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let se,oe,ae,Be,Se,Le,ot,_t,w,y,X,te,le,Q,ke,xe,Ie,ze,de,Te,Ve,Ue,ye,Qe;function F(){se=new DM(C),se.init(),Ue=new hy(C,se),oe=new TM(C,se,e,Ue),ae=new dy(C,se),oe.reversedDepthBuffer&&u&&ae.buffers.depth.setReversed(!0),Be=new zM(C),Se=new JS,Le=new fy(C,se,ae,Se,oe,Ue,Be),ot=new AM(v),_t=new PM(v),w=new Ox(C),ye=new yM(C,w),y=new LM(C,w,Be,ye),X=new kM(C,y,w,Be),de=new UM(C,oe,Le),xe=new bM(Se),te=new jS(v,ot,_t,se,oe,ye,xe),le=new vy(v,Se),Q=new ey,ke=new oy(se),ze=new SM(v,ot,_t,ae,X,p,l),Ie=new cy(v,X,oe),Qe=new My(C,Be,oe,ae),Te=new EM(C,se,Be),Ve=new IM(C,se,Be),Be.programs=te.programs,v.capabilities=oe,v.extensions=se,v.properties=Se,v.renderLists=Q,v.shadowMap=Ie,v.state=ae,v.info=Be}F();const fe=new xy(v,C);this.xr=fe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(b){b!==void 0&&(L=b,this.setSize(K,U,!1))},this.getSize=function(b){return b.set(K,U)},this.setSize=function(b,G,$=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,U=G,n.width=Math.floor(b*L),n.height=Math.floor(G*L),$===!0&&(n.style.width=b+"px",n.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(K*L,U*L).floor()},this.setDrawingBufferSize=function(b,G,$){K=b,U=G,L=$,n.width=Math.floor(b*$),n.height=Math.floor(G*$),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(ie)},this.setViewport=function(b,G,$,j){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,G,$,j),ae.viewport(z.copy(ie).multiplyScalar(L).round())},this.getScissor=function(b){return b.copy(me)},this.setScissor=function(b,G,$,j){b.isVector4?me.set(b.x,b.y,b.z,b.w):me.set(b,G,$,j),ae.scissor(O.copy(me).multiplyScalar(L).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(b){ae.setScissorTest(Re=b)},this.setOpaqueSort=function(b){B=b},this.setTransparentSort=function(b){W=b},this.getClearColor=function(b){return b.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,$=!0){let j=0;if(b){let V=!1;if(I!==null){const ue=I.texture.format;V=ue===qu||ue===Yu||ue===Xu}if(V){const ue=I.texture.type,Ee=ue===Zn||ue===Ss||ue===mo||ue===go||ue===Vu||ue===Wu,we=ze.getClearColor(),be=ze.getClearAlpha(),Ge=we.r,We=we.g,Fe=we.b;Ee?(m[0]=Ge,m[1]=We,m[2]=Fe,m[3]=be,C.clearBufferuiv(C.COLOR,0,m)):(_[0]=Ge,_[1]=We,_[2]=Fe,_[3]=be,C.clearBufferiv(C.COLOR,0,_))}else j|=C.COLOR_BUFFER_BIT}G&&(j|=C.DEPTH_BUFFER_BIT),$&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_e,!1),n.removeEventListener("webglcontextrestored",Ae,!1),n.removeEventListener("webglcontextcreationerror",ce,!1),ze.dispose(),Q.dispose(),ke.dispose(),Se.dispose(),ot.dispose(),_t.dispose(),X.dispose(),ye.dispose(),Qe.dispose(),te.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Jn),fe.removeEventListener("sessionend",Rd),Xi.stop()};function _e(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=Be.autoReset,G=Ie.enabled,$=Ie.autoUpdate,j=Ie.needsUpdate,V=Ie.type;F(),Be.autoReset=b,Ie.enabled=G,Ie.autoUpdate=$,Ie.needsUpdate=j,Ie.type=V}function ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function re(b){const G=b.target;G.removeEventListener("dispose",re),Pe(G)}function Pe(b){qe(b),Se.remove(b)}function qe(b){const G=Se.get(b).programs;G!==void 0&&(G.forEach(function($){te.releaseProgram($)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,$,j,V,ue){G===null&&(G=P);const Ee=V.isMesh&&V.matrixWorld.determinant()<0,we=N0(b,G,$,j,V);ae.setMaterial(j,Ee);let be=$.index,Ge=1;if(j.wireframe===!0){if(be=y.getWireframeAttribute($),be===void 0)return;Ge=2}const We=$.drawRange,Fe=$.attributes.position;let at=We.start*Ge,vt=(We.start+We.count)*Ge;ue!==null&&(at=Math.max(at,ue.start*Ge),vt=Math.min(vt,(ue.start+ue.count)*Ge)),be!==null?(at=Math.max(at,0),vt=Math.min(vt,be.count)):Fe!=null&&(at=Math.max(at,0),vt=Math.min(vt,Fe.count));const Lt=vt-at;if(Lt<0||Lt===1/0)return;ye.setup(V,j,we,$,be);let Rt,St=Te;if(be!==null&&(Rt=w.get(be),St=Ve,St.setIndex(Rt)),V.isMesh)j.wireframe===!0?(ae.setLineWidth(j.wireframeLinewidth*ee()),St.setMode(C.LINES)):St.setMode(C.TRIANGLES);else if(V.isLine){let Oe=j.linewidth;Oe===void 0&&(Oe=1),ae.setLineWidth(Oe*ee()),V.isLineSegments?St.setMode(C.LINES):V.isLineLoop?St.setMode(C.LINE_LOOP):St.setMode(C.LINE_STRIP)}else V.isPoints?St.setMode(C.POINTS):V.isSprite&&St.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))St.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Oe=V._multiDrawStarts,wt=V._multiDrawCounts,ut=V._multiDrawCount,pn=be?w.get(be).bytesPerElement:1,As=Se.get(j).currentProgram.getUniforms();for(let mn=0;mn<ut;mn++)As.setValue(C,"_gl_DrawID",mn),St.render(Oe[mn]/pn,wt[mn])}else if(V.isInstancedMesh)St.renderInstances(at,Lt,V.count);else if($.isInstancedBufferGeometry){const Oe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wt=Math.min($.instanceCount,Oe);St.renderInstances(at,Lt,wt)}else St.render(at,Lt)};function Et(b,G,$){b.transparent===!0&&b.side===on&&b.forceSinglePass===!1?(b.side=ln,b.needsUpdate=!0,No(b,G,$),b.side=Bi,b.needsUpdate=!0,No(b,G,$),b.side=on):No(b,G,$)}this.compile=function(b,G,$=null){$===null&&($=b),h=ke.get($),h.init(G),M.push(h),$.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),b!==$&&b.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();const j=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ue=V.material;if(ue)if(Array.isArray(ue))for(let Ee=0;Ee<ue.length;Ee++){const we=ue[Ee];Et(we,$,V),j.add(we)}else Et(ue,$,V),j.add(ue)}),h=M.pop(),j},this.compileAsync=function(b,G,$=null){const j=this.compile(b,G,$);return new Promise(V=>{function ue(){if(j.forEach(function(Ee){Se.get(Ee).currentProgram.isReady()&&j.delete(Ee)}),j.size===0){V(b);return}setTimeout(ue,10)}se.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let mt=null;function ui(b){mt&&mt(b)}function Jn(){Xi.stop()}function Rd(){Xi.start()}const Xi=new Zp;Xi.setAnimationLoop(ui),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(b){mt=b,fe.setAnimationLoop(b),b===null?Xi.stop():Xi.start()},fe.addEventListener("sessionstart",Jn),fe.addEventListener("sessionend",Rd),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,G,I),h=ke.get(b,M.length),h.init(G),M.push(h),ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Xe.setFromProjectionMatrix(ne,ai,G.reversedDepth),Z=this.localClippingEnabled,He=xe.init(this.clippingPlanes,Z),g=Q.get(b,S.length),g.init(),S.push(g),fe.enabled===!0&&fe.isPresenting===!0){const ue=v.xr.getDepthSensingMesh();ue!==null&&Al(ue,G,-1/0,v.sortObjects)}Al(b,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(B,W),N=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,N&&ze.addToRenderList(g,b),this.info.render.frame++,He===!0&&xe.beginShadows();const $=h.state.shadowsArray;Ie.render($,b,G),He===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,V=g.transmissive;if(h.setupLights(),G.isArrayCamera){const ue=G.cameras;if(V.length>0)for(let Ee=0,we=ue.length;Ee<we;Ee++){const be=ue[Ee];wd(j,V,b,be)}N&&ze.render(b);for(let Ee=0,we=ue.length;Ee<we;Ee++){const be=ue[Ee];Cd(g,b,be,be.viewport)}}else V.length>0&&wd(j,V,b,G),N&&ze.render(b),Cd(g,b,G);I!==null&&D===0&&(Le.updateMultisampleRenderTarget(I),Le.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(v,b,G),ye.resetDefaultState(),T=-1,E=null,M.pop(),M.length>0?(h=M[M.length-1],He===!0&&xe.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Al(b,G,$,j){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Xe.intersectsSprite(b)){j&&x.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);const Ee=X.update(b),we=b.material;we.visible&&g.push(b,Ee,we,$,x.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Xe.intersectsObject(b))){const Ee=X.update(b),we=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),x.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),x.copy(Ee.boundingSphere.center)),x.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(we)){const be=Ee.groups;for(let Ge=0,We=be.length;Ge<We;Ge++){const Fe=be[Ge],at=we[Fe.materialIndex];at&&at.visible&&g.push(b,Ee,at,$,x.z,Fe)}}else we.visible&&g.push(b,Ee,we,$,x.z,null)}}const ue=b.children;for(let Ee=0,we=ue.length;Ee<we;Ee++)Al(ue[Ee],G,$,j)}function Cd(b,G,$,j){const V=b.opaque,ue=b.transmissive,Ee=b.transparent;h.setupLightsView($),He===!0&&xe.setGlobalState(v.clippingPlanes,$),j&&ae.viewport(z.copy(j)),V.length>0&&ko(V,G,$),ue.length>0&&ko(ue,G,$),Ee.length>0&&ko(Ee,G,$),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function wd(b,G,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[j.id]===void 0&&(h.state.transmissionRenderTarget[j.id]=new Rn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?yi:Zn,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const ue=h.state.transmissionRenderTarget[j.id],Ee=j.viewport||z;ue.setSize(Ee.z*v.transmissionResolutionScale,Ee.w*v.transmissionResolutionScale);const we=v.getRenderTarget(),be=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(ue),v.getClearColor(q),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),N&&ze.render($);const We=v.toneMapping;v.toneMapping=Oi;const Fe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),h.setupLightsView(j),He===!0&&xe.setGlobalState(v.clippingPlanes,j),ko(b,$,j),Le.updateMultisampleRenderTarget(ue),Le.updateRenderTargetMipmap(ue),se.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let vt=0,Lt=G.length;vt<Lt;vt++){const Rt=G[vt],St=Rt.object,Oe=Rt.geometry,wt=Rt.material,ut=Rt.group;if(wt.side===on&&St.layers.test(j.layers)){const pn=wt.side;wt.side=ln,wt.needsUpdate=!0,Pd(St,$,j,Oe,wt,ut),wt.side=pn,wt.needsUpdate=!0,at=!0}}at===!0&&(Le.updateMultisampleRenderTarget(ue),Le.updateRenderTargetMipmap(ue))}v.setRenderTarget(we,be,Ge),v.setClearColor(q,J),Fe!==void 0&&(j.viewport=Fe),v.toneMapping=We}function ko(b,G,$){const j=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ue=b.length;V<ue;V++){const Ee=b[V],we=Ee.object,be=Ee.geometry,Ge=Ee.group;let We=Ee.material;We.allowOverride===!0&&j!==null&&(We=j),we.layers.test($.layers)&&Pd(we,G,$,be,We,Ge)}}function Pd(b,G,$,j,V,ue){b.onBeforeRender(v,G,$,j,V,ue),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(v,G,$,j,b,ue),V.transparent===!0&&V.side===on&&V.forceSinglePass===!1?(V.side=ln,V.needsUpdate=!0,v.renderBufferDirect($,G,j,V,b,ue),V.side=Bi,V.needsUpdate=!0,v.renderBufferDirect($,G,j,V,b,ue),V.side=on):v.renderBufferDirect($,G,j,V,b,ue),b.onAfterRender(v,G,$,j,V,ue)}function No(b,G,$){G.isScene!==!0&&(G=P);const j=Se.get(b),V=h.state.lights,ue=h.state.shadowsArray,Ee=V.state.version,we=te.getParameters(b,V.state,ue,G,$),be=te.getProgramCacheKey(we);let Ge=j.programs;j.environment=b.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(b.isMeshStandardMaterial?_t:ot).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",re),Ge=new Map,j.programs=Ge);let We=Ge.get(be);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===Ee)return Ld(b,we),We}else we.uniforms=te.getUniforms(b),b.onBeforeCompile(we,v),We=te.acquireProgram(we,be),Ge.set(be,We),j.uniforms=we.uniforms;const Fe=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=xe.uniform),Ld(b,we),j.needsLights=F0(b),j.lightsStateVersion=Ee,j.needsLights&&(Fe.ambientLightColor.value=V.state.ambient,Fe.lightProbe.value=V.state.probe,Fe.directionalLights.value=V.state.directional,Fe.directionalLightShadows.value=V.state.directionalShadow,Fe.spotLights.value=V.state.spot,Fe.spotLightShadows.value=V.state.spotShadow,Fe.rectAreaLights.value=V.state.rectArea,Fe.ltc_1.value=V.state.rectAreaLTC1,Fe.ltc_2.value=V.state.rectAreaLTC2,Fe.pointLights.value=V.state.point,Fe.pointLightShadows.value=V.state.pointShadow,Fe.hemisphereLights.value=V.state.hemi,Fe.directionalShadowMap.value=V.state.directionalShadowMap,Fe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Fe.spotShadowMap.value=V.state.spotShadowMap,Fe.spotLightMatrix.value=V.state.spotLightMatrix,Fe.spotLightMap.value=V.state.spotLightMap,Fe.pointShadowMap.value=V.state.pointShadowMap,Fe.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function Dd(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=za.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Ld(b,G){const $=Se.get(b);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function N0(b,G,$,j,V){G.isScene!==!0&&(G=P),Le.resetTextureUnits();const ue=G.fog,Ee=j.isMeshStandardMaterial?G.environment:null,we=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Sr,be=(j.isMeshStandardMaterial?_t:ot).get(j.envMap||Ee),Ge=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,We=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Fe=!!$.morphAttributes.position,at=!!$.morphAttributes.normal,vt=!!$.morphAttributes.color;let Lt=Oi;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Lt=v.toneMapping);const Rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=Rt!==void 0?Rt.length:0,Oe=Se.get(j),wt=h.state.lights;if(He===!0&&(Z===!0||b!==E)){const en=b===E&&j.id===T;xe.setState(j,b,en)}let ut=!1;j.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==wt.state.version||Oe.outputColorSpace!==we||V.isBatchedMesh&&Oe.batching===!1||!V.isBatchedMesh&&Oe.batching===!0||V.isBatchedMesh&&Oe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Oe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Oe.instancing===!1||!V.isInstancedMesh&&Oe.instancing===!0||V.isSkinnedMesh&&Oe.skinning===!1||!V.isSkinnedMesh&&Oe.skinning===!0||V.isInstancedMesh&&Oe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Oe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Oe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Oe.instancingMorph===!1&&V.morphTexture!==null||Oe.envMap!==be||j.fog===!0&&Oe.fog!==ue||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==xe.numPlanes||Oe.numIntersection!==xe.numIntersection)||Oe.vertexAlphas!==Ge||Oe.vertexTangents!==We||Oe.morphTargets!==Fe||Oe.morphNormals!==at||Oe.morphColors!==vt||Oe.toneMapping!==Lt||Oe.morphTargetsCount!==St)&&(ut=!0):(ut=!0,Oe.__version=j.version);let pn=Oe.currentProgram;ut===!0&&(pn=No(j,G,V));let As=!1,mn=!1,Ur=!1;const Pt=pn.getUniforms(),wn=Oe.uniforms;if(ae.useProgram(pn.program)&&(As=!0,mn=!0,Ur=!0),j.id!==T&&(T=j.id,mn=!0),As||E!==b){ae.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Pt.setValue(C,"projectionMatrix",b.projectionMatrix),Pt.setValue(C,"viewMatrix",b.matrixWorldInverse);const un=Pt.map.cameraPosition;un!==void 0&&un.setValue(C,Me.setFromMatrixPosition(b.matrixWorld)),oe.logarithmicDepthBuffer&&Pt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Pt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,mn=!0,Ur=!0)}if(V.isSkinnedMesh){Pt.setOptional(C,V,"bindMatrix"),Pt.setOptional(C,V,"bindMatrixInverse");const en=V.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Pt.setValue(C,"boneTexture",en.boneTexture,Le))}V.isBatchedMesh&&(Pt.setOptional(C,V,"batchingTexture"),Pt.setValue(C,"batchingTexture",V._matricesTexture,Le),Pt.setOptional(C,V,"batchingIdTexture"),Pt.setValue(C,"batchingIdTexture",V._indirectTexture,Le),Pt.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&Pt.setValue(C,"batchingColorTexture",V._colorsTexture,Le));const Pn=$.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&de.update(V,$,pn),(mn||Oe.receiveShadow!==V.receiveShadow)&&(Oe.receiveShadow=V.receiveShadow,Pt.setValue(C,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(wn.envMap.value=be,wn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(wn.envMapIntensity.value=G.environmentIntensity),mn&&(Pt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&H0(wn,Ur),ue&&j.fog===!0&&le.refreshFogUniforms(wn,ue),le.refreshMaterialUniforms(wn,j,L,U,h.state.transmissionRenderTarget[b.id]),za.upload(C,Dd(Oe),wn,Le)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(za.upload(C,Dd(Oe),wn,Le),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Pt.setValue(C,"center",V.center),Pt.setValue(C,"modelViewMatrix",V.modelViewMatrix),Pt.setValue(C,"normalMatrix",V.normalMatrix),Pt.setValue(C,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const en=j.uniformsGroups;for(let un=0,Rl=en.length;un<Rl;un++){const Yi=en[un];Qe.update(Yi,pn),Qe.bind(Yi,pn)}}return pn}function H0(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function F0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,G,$){const j=Se.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Se.get(b.texture).__webglTexture=G,Se.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const $=Se.get(b);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};const O0=C.createFramebuffer();this.setRenderTarget=function(b,G=0,$=0){I=b,R=G,D=$;let j=!0,V=null,ue=!1,Ee=!1;if(b){const be=Se.get(b);if(be.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(be.__webglFramebuffer===void 0)Le.setupRenderTarget(b);else if(be.__hasExternalTextures)Le.rebindTextures(b,Se.get(b.texture).__webglTexture,Se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Fe=b.depthTexture;if(be.__boundDepthTexture!==Fe){if(Fe!==null&&Se.has(Fe)&&(b.width!==Fe.image.width||b.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ee=!0);const We=Se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[G])?V=We[G][$]:V=We[G],ue=!0):b.samples>0&&Le.useMultisampledRTT(b)===!1?V=Se.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[$]:V=We,z.copy(b.viewport),O.copy(b.scissor),Y=b.scissorTest}else z.copy(ie).multiplyScalar(L).floor(),O.copy(me).multiplyScalar(L).floor(),Y=Re;if($!==0&&(V=O0),ae.bindFramebuffer(C.FRAMEBUFFER,V)&&j&&ae.drawBuffers(b,V),ae.viewport(z),ae.scissor(O),ae.setScissorTest(Y),ue){const be=Se.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,be.__webglTexture,$)}else if(Ee){const be=G;for(let Ge=0;Ge<b.textures.length;Ge++){const We=Se.get(b.textures[Ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ge,We.__webglTexture,$,be)}}else if(b!==null&&$!==0){const be=Se.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,be.__webglTexture,$)}T=-1},this.readRenderTargetPixels=function(b,G,$,j,V,ue,Ee,we=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),be){ae.bindFramebuffer(C.FRAMEBUFFER,be);try{const Ge=b.textures[we],We=Ge.format,Fe=Ge.type;if(!oe.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-j&&$>=0&&$<=b.height-V&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we),C.readPixels(G,$,j,V,Ue.convert(We),Ue.convert(Fe),ue))}finally{const Ge=I!==null?Se.get(I).__webglFramebuffer:null;ae.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,G,$,j,V,ue,Ee,we=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),be)if(G>=0&&G<=b.width-j&&$>=0&&$<=b.height-V){ae.bindFramebuffer(C.FRAMEBUFFER,be);const Ge=b.textures[we],We=Ge.format,Fe=Ge.type;if(!oe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,at),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we),C.readPixels(G,$,j,V,Ue.convert(We),Ue.convert(Fe),0);const vt=I!==null?Se.get(I).__webglFramebuffer:null;ae.bindFramebuffer(C.FRAMEBUFFER,vt);const Lt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await jg(C,Lt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,at),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(at),C.deleteSync(Lt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,$=0){const j=Math.pow(2,-$),V=Math.floor(b.image.width*j),ue=Math.floor(b.image.height*j),Ee=G!==null?G.x:0,we=G!==null?G.y:0;Le.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,$,0,0,Ee,we,V,ue),ae.unbindTexture()};const B0=C.createFramebuffer(),G0=C.createFramebuffer();this.copyTextureToTexture=function(b,G,$=null,j=null,V=0,ue=null){ue===null&&(V!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=V,V=0):ue=0);let Ee,we,be,Ge,We,Fe,at,vt,Lt;const Rt=b.isCompressedTexture?b.mipmaps[ue]:b.image;if($!==null)Ee=$.max.x-$.min.x,we=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,We=$.min.y,Fe=$.isBox3?$.min.z:0;else{const Pn=Math.pow(2,-V);Ee=Math.floor(Rt.width*Pn),we=Math.floor(Rt.height*Pn),b.isDataArrayTexture?be=Rt.depth:b.isData3DTexture?be=Math.floor(Rt.depth*Pn):be=1,Ge=0,We=0,Fe=0}j!==null?(at=j.x,vt=j.y,Lt=j.z):(at=0,vt=0,Lt=0);const St=Ue.convert(G.format),Oe=Ue.convert(G.type);let wt;G.isData3DTexture?(Le.setTexture3D(G,0),wt=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Le.setTexture2DArray(G,0),wt=C.TEXTURE_2D_ARRAY):(Le.setTexture2D(G,0),wt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);const ut=C.getParameter(C.UNPACK_ROW_LENGTH),pn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),As=C.getParameter(C.UNPACK_SKIP_PIXELS),mn=C.getParameter(C.UNPACK_SKIP_ROWS),Ur=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Rt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Fe);const Pt=b.isDataArrayTexture||b.isData3DTexture,wn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const Pn=Se.get(b),en=Se.get(G),un=Se.get(Pn.__renderTarget),Rl=Se.get(en.__renderTarget);ae.bindFramebuffer(C.READ_FRAMEBUFFER,un.__webglFramebuffer),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rl.__webglFramebuffer);for(let Yi=0;Yi<be;Yi++)Pt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Se.get(b).__webglTexture,V,Fe+Yi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Se.get(G).__webglTexture,ue,Lt+Yi)),C.blitFramebuffer(Ge,We,Ee,we,at,vt,Ee,we,C.DEPTH_BUFFER_BIT,C.NEAREST);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Se.has(b)){const Pn=Se.get(b),en=Se.get(G);ae.bindFramebuffer(C.READ_FRAMEBUFFER,B0),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,G0);for(let un=0;un<be;un++)Pt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pn.__webglTexture,V,Fe+un):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pn.__webglTexture,V),wn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,en.__webglTexture,ue,Lt+un):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,en.__webglTexture,ue),V!==0?C.blitFramebuffer(Ge,We,Ee,we,at,vt,Ee,we,C.COLOR_BUFFER_BIT,C.NEAREST):wn?C.copyTexSubImage3D(wt,ue,at,vt,Lt+un,Ge,We,Ee,we):C.copyTexSubImage2D(wt,ue,at,vt,Ge,We,Ee,we);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else wn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(wt,ue,at,vt,Lt,Ee,we,be,St,Oe,Rt.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(wt,ue,at,vt,Lt,Ee,we,be,St,Rt.data):C.texSubImage3D(wt,ue,at,vt,Lt,Ee,we,be,St,Oe,Rt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,at,vt,Ee,we,St,Oe,Rt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,at,vt,Rt.width,Rt.height,St,Rt.data):C.texSubImage2D(C.TEXTURE_2D,ue,at,vt,Ee,we,St,Oe,Rt);C.pixelStorei(C.UNPACK_ROW_LENGTH,ut),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,As),C.pixelStorei(C.UNPACK_SKIP_ROWS,mn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ur),ue===0&&G.generateMipmaps&&C.generateMipmap(wt),ae.unbindTexture()},this.initRenderTarget=function(b){Se.get(b).__webglFramebuffer===void 0&&Le.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Le.setTextureCube(b,0):b.isData3DTexture?Le.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Le.setTexture2DArray(b,0):Le.setTexture2D(b,0),ae.unbindTexture()},this.resetState=function(){R=0,D=0,I=null,ae.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),n.unpackColorSpace=ft._getUnpackColorSpace()}}const Bf=new Wi,da=new H;class sd extends Dx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ct(e,3)),this.setAttribute("uv",new ct(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),i.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new hu(n,6,1);return this.setAttribute("instanceStart",new li(i,3,0)),this.setAttribute("instanceEnd",new li(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new hu(n,6,1);return this.setAttribute("instanceColorStart",new li(i,3,0)),this.setAttribute("instanceColorEnd",new li(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Cx(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Bf.setFromBufferAttribute(n),this.boundingBox.union(Bf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)da.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(da)),da.fromBufferAttribute(n,r),s=Math.max(s,i.distanceToSquared(da));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ne(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};hn.line={uniforms:Er.merge([ve.common,ve.fog,ve.line]),vertexShader:`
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
		`};class tm extends an{constructor(e){super({type:"LineMaterial",uniforms:Er.clone(hn.line.uniforms),vertexShader:hn.line.vertexShader,fragmentShader:hn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const oc=new bt,Gf=new H,Vf=new H,Yt=new bt,qt=new bt,Qn=new bt,ac=new H,lc=new Dt,Kt=new Nx,Wf=new H,fa=new Wi,ha=new Dr,ei=new bt;let si,gs;function Xf(t,e,n){return ei.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),ei.multiplyScalar(1/ei.w),ei.x=gs/n.width,ei.y=gs/n.height,ei.applyMatrix4(t.projectionMatrixInverse),ei.multiplyScalar(1/ei.w),Math.abs(Math.max(ei.x,ei.y))}function yy(t,e){const n=t.matrixWorld,i=t.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Kt.start.fromBufferAttribute(s,a),Kt.end.fromBufferAttribute(r,a),Kt.applyMatrix4(n);const c=new H,d=new H;si.distanceSqToSegment(Kt.start,Kt.end,d,c),d.distanceTo(c)<gs*.5&&e.push({point:d,pointOnLine:c,distance:si.origin.distanceTo(d),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function Ey(t,e,n){const i=e.projectionMatrix,r=t.material.resolution,o=t.matrixWorld,a=t.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),f=-e.near;si.at(1,Qn),Qn.w=1,Qn.applyMatrix4(e.matrixWorldInverse),Qn.applyMatrix4(i),Qn.multiplyScalar(1/Qn.w),Qn.x*=r.x/2,Qn.y*=r.y/2,Qn.z=0,ac.copy(Qn),lc.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,p=d;u<p;u++){if(Yt.fromBufferAttribute(l,u),qt.fromBufferAttribute(c,u),Yt.w=1,qt.w=1,Yt.applyMatrix4(lc),qt.applyMatrix4(lc),Yt.z>f&&qt.z>f)continue;if(Yt.z>f){const M=Yt.z-qt.z,v=(Yt.z-f)/M;Yt.lerp(qt,v)}else if(qt.z>f){const M=qt.z-Yt.z,v=(qt.z-f)/M;qt.lerp(Yt,v)}Yt.applyMatrix4(i),qt.applyMatrix4(i),Yt.multiplyScalar(1/Yt.w),qt.multiplyScalar(1/qt.w),Yt.x*=r.x/2,Yt.y*=r.y/2,qt.x*=r.x/2,qt.y*=r.y/2,Kt.start.copy(Yt),Kt.start.z=0,Kt.end.copy(qt),Kt.end.z=0;const _=Kt.closestPointToPointParameter(ac,!0);Kt.at(_,Wf);const g=$g.lerp(Yt.z,qt.z,_),h=g>=-1&&g<=1,S=ac.distanceTo(Wf)<gs*.5;if(h&&S){Kt.start.fromBufferAttribute(l,u),Kt.end.fromBufferAttribute(c,u),Kt.start.applyMatrix4(o),Kt.end.applyMatrix4(o);const M=new H,v=new H;si.distanceSqToSegment(Kt.start,Kt.end,v,M),n.push({point:v,pointOnLine:M,distance:si.origin.distanceTo(v),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class nm extends kt{constructor(e=new sd,n=new tm({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*n.count);for(let o=0,a=0,l=n.count;o<l;o++,a+=2)Gf.fromBufferAttribute(n,o),Vf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Gf.distanceTo(Vf);const r=new hu(s,2,1);return e.setAttribute("instanceDistanceStart",new li(r,1,0)),e.setAttribute("instanceDistanceEnd",new li(r,1,1)),this}raycast(e,n){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;si=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;gs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ha.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=gs*.5;else{const f=Math.max(s.near,ha.distanceToPoint(si.origin));c=Xf(s,f,l.resolution)}if(ha.radius+=c,si.intersectsSphere(ha)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),fa.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=gs*.5;else{const f=Math.max(s.near,fa.distanceToPoint(si.origin));d=Xf(s,f,l.resolution)}fa.expandByScalar(d),si.intersectsBox(fa)!==!1&&(i?yy(this,n):Ey(this,s,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(oc),this.material.uniforms.resolution.value.set(oc.z,oc.w))}}const im=[];function ht(t,e,n={}){const i=new tm({color:t,linewidth:e,transparent:n.transparent??!1,opacity:n.opacity??1,fog:n.fog??!0,depthWrite:!1,alphaToCoverage:!0});return i.userData.baseWidth=e,im.push(i),i}function sm(t){return t.attributes.position.array}function ao(t,e){const n=new sd,i=sm(t);i.length<6?n.setPositions([0,0,0,0,0,0]):n.setPositions(i);const s=new nm(n,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function $t(t,e){const n=new sd;n.setPositions(t);const i=new nm(n,e);return i.frustumCulled=!1,i}function rd(t,e){const n=sm(e);if(n.length<6){t.visible=!1;return}t.visible=!0,t.geometry.setPositions(n)}function Wr(t,e){if(e.length<6){t.visible=!1;return}t.visible=!0,t.geometry.setPositions(e)}function rm(t,e,n=1){for(const i of im)i.resolution.set(t,e),i.linewidth=i.userData.baseWidth*n}const Ty=["mines","scanner","shield","caltrops"],Tr=["mines","caltrops","scanner","shield"],by=3,om=90,Ay=60,Ry=3600,Cy=1.6,am=2.2,lm=3,wy=2,cm=120,Py=2.2,Dy=1800,Ly=2,Iy=5,zy=.97,Uy=1,ky=1800,Ny=90,Hy=90,Fy=1,Oy=3,By=1200,Gy=6,Vy=2,Yf=5.5;function Wy(t){return t==="mines"?by:t==="caltrops"?wy:t==="scanner"?Uy:t==="shield"?Fy:0}function Xy(t){return t==="mines"?om:t==="caltrops"?cm:0}function br(t){return{id:t,charges:Wy(t),cooldownUntil:0}}const od=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function um(t){let e=t>>>0;const n=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:n,int:(i,s)=>i+Math.floor(n()*(s-i+1)),state:()=>e}}const pe=.3,_l={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},Yy={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},qy={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function ad(t){return{size:t,cells:new Array(t.x*t.y*t.z).fill(null),rev:0}}function ld(t,e,n,i){return e>=0&&n>=0&&i>=0&&e<t.size.x&&n<t.size.y&&i<t.size.z}function cd(t,e,n,i){return e+n*t.size.x+i*t.size.x*t.size.y}function Gt(t,e,n,i){return ld(t,e,n,i)?t.cells[cd(t,e,n,i)]:null}function ys(t,e,n,i,s){ld(t,e,n,i)&&(t.cells[cd(t,e,n,i)]=s,t.rev++)}function ud(t,e){let n=0;for(const i of t.cells)i&&i.type===e&&n++;return n}function gt(t){const e=t.length,n=Math.max(...t.map(r=>r.length)),i=Math.max(...t.map(r=>Math.max(...r.map(o=>o.length)))),s=ad({x:i,y:e,z:n});for(let r=0;r<e;r++)for(let o=0;o<n;o++){const a=t[r][o]??"";for(let l=0;l<i;l++){const c=qy[a[l]??"."];c&&(s.cells[cd(s,l,r,o)]={type:c,hp:_l[c]})}}return s.rev=1,s}function Nn(t,e){let n=0;for(const i of t.cells)i&&i.type===e&&(n+=i.hp);return n}function dd(t,e){return{hull:Nn(t,"hull")+Nn(e,"hull"),core:Nn(t,"core"),tread:Nn(t,"tread"),gun:Nn(e,"gun"),engine:Nn(t,"engine")}}function cc(t,e){return e<=0?0:Math.max(0,Math.min(1,t/e))}function el(t){if(t.systems)return t.systems;const e=cc(Nn(t.hull,"tread"),t.maxHp.tread),n=cc(Nn(t.hull,"engine"),t.maxHp.engine),i=cc(Nn(t.turret,"gun"),t.maxHp.gun);return t.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*n))),weapon:Math.max(0,Math.min(1,i))},t.systems}function Ky(t){return Math.max(0,Math.min(1,t))}function $y(t){return Math.max(0,Math.min(1,t))}function Zy(t){return .3+.7*Math.max(0,Math.min(1,t))}function jy(t){return .4+.6*Math.max(0,Math.min(1,t))}function Jy(t){return 1+1.5*(1-Math.max(0,Math.min(1,t)))}const Ni=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),gu=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],xu=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],dm=-.09,fm=1.05,Qy=1.4,_i=(t,e,n)=>t<e?e:t>n?n:t;function hm(t,e){let n=0;for(const r of[t,e])for(const o of r.cells)o&&(n+=Yy[o.type]);const i=90/Math.sqrt(n),s=ud(t,"tread");return{mass:n,topSpeed:i,accel:i/2.5,turnRate:1.8*_i(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function er(t,e,n,i,s=0,r=t===0){const o=gt(gu),a=gt(xu);return{id:t,team:s,hull:o,turret:a,hullBlueprint:gt(gu),turretBlueprint:gt(xu),x:e,z:n,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:hm(o,a),maxHp:dd(o,a),turretPivot:{x:0,y:o.size.y*pe,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r,variant:"player"}}const eE=gu,tE=xu,nE=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],iE=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function fd(t,e,n,i,s,r=1,o=!1){const a=e==="slow"?eE:nE,l=e==="slow"?tE:iE,c=gt(a),d=gt(l),f=hm(c,d),u=e==="super",p=u?1.8:1;return f.topSpeed*=p,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:t,team:r,hull:c,turret:d,hullBlueprint:gt(a),turretBlueprint:gt(l),x:n,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:dd(c,d),turretPivot:{x:0,y:c.size.y*pe,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:u,human:o,variant:e}}function pm(t,e){const n=Math.cos(t.heading),i=Math.sin(t.heading);return[t.x+e[0]*n+e[2]*i,e[1],t.z-e[0]*i+e[2]*n]}function vl(t,e){const n=Math.cos(t.heading),i=Math.sin(t.heading),s=e[0]-t.x,r=e[2]-t.z;return[s*n-r*i,e[1],s*i+r*n]}function zr(t,e){const n=Math.cos(t.gunPitch),i=Math.sin(t.gunPitch),s=e[1]*n+e[2]*i,r=-e[1]*i+e[2]*n,o=Math.cos(t.turretYaw),a=Math.sin(t.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return pm(t,[l+t.turretPivot.x,s+t.turretPivot.y,c+t.turretPivot.z])}function mm(t,e){const n=vl(t,e),i=n[0]-t.turretPivot.x,s=n[1]-t.turretPivot.y,r=n[2]-t.turretPivot.z,o=Math.cos(t.turretYaw),a=Math.sin(t.turretYaw),l=i*o-r*a,c=i*a+r*o,d=Math.cos(t.gunPitch),f=Math.sin(t.gunPitch);return[l,s*d-c*f,s*f+c*d]}function _u(t){const e=t.heading+t.turretYaw,n=Math.cos(t.gunPitch);return[n*Math.sin(e),Math.sin(t.gunPitch),n*Math.cos(e)]}function gm(t,e,n,i){const s=el(t),r=_i(e.throttle,-1,1)*t.stats.topSpeed*Ky(s.drive),o=t.stats.accel*Zy(s.drive)*n;t.speed+=_i(r-t.speed,-o,o),t.heading+=_i(e.turn,-1,1)*t.stats.turnRate*$y(s.drive)*n,t.x+=Math.sin(t.heading)*t.speed*n,t.z+=Math.cos(t.heading)*t.speed*n;const a=i-1.5;t.x=_i(t.x,-a,a),t.z=_i(t.z,-a,a),t.turretYaw+=_i(e.turretYaw,-1,1)*t.stats.turretSlew*jy(s.weapon)*n,t.gunPitch=_i(t.gunPitch+_i(e.gunPitch,-1,1)*Qy*n,dm,fm)}const qf=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],Kf=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function xm(t,e,n,i,s){const r=gt(qf),o=gt(Kf);return{id:t,team:e,hull:r,turret:o,hullBlueprint:gt(qf),turretBlueprint:gt(Kf),x:n,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:dd(r,o),turretPivot:{x:0,y:r.size.y*pe,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const dr=17,uc=5;function sE(t,e,n){const i=(dr-1)/2;for(let s=0;s<dr;s++)for(let r=0;r<dr;r++){const o=r-i,a=s-i;o*o+a*a<=n*n&&ys(t,r,e,s,{type:"hull",hp:_l.hull})}}function rE(){const t=ad({x:dr,y:40,z:dr}),e=Math.floor((dr-uc)/2);for(let n=e;n<e+uc;n++)for(let i=e;i<e+uc;i++)for(let s=0;s<=18;s++)ys(t,i,s,n,{type:"hull",hp:_l.hull});for(let n=14;n<40;n++){const i=(n-14)/25;sE(t,n,Math.max(1,Math.round(8*(1-i))))}return t.rev=1,t}function oE(t){return rE()}const _m=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],aE=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],lE=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],cE=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],uE=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],dE=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),fE=Array.from({length:12},()=>Array(40).fill("HHH")),hE=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],pE=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],mE=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],gE=[["HH.","HHH",".HH"],["HH.",".H.","..."]],xE=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],_E=[["H"],["H"],["H"],["G"]],vE=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]],ME=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),SE=Array.from({length:12},()=>Array(60).fill("HHH")),yE=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),EE=Array.from({length:12},()=>Array(100).fill("HHH"));function TE(t){switch(t){case"mazeWallX":return gt(ME);case"mazeWallZ":return gt(SE);case"mazeWallX30":return gt(yE);case"mazeWallZ30":return gt(EE);case"wall":return gt(aE);case"wallZ":return gt(lE);case"wallLong":return gt(cE);case"wallZLong":return gt(uE);case"baseWallX":return gt(dE);case"baseWallZ":return gt(fE);case"bunker":return gt(hE);case"tower":return gt(pE);case"depot":return gt(mE);case"rocks":return gt(gE);case"scan":return gt(xE);case"beacon":return gt(vE);case"pylon":return gt(_E);case"pine":return oE()}}function Ot(t,e,n,i,s,r=!1){return{id:t,kind:e,grid:TE(e),x:n,z:i,owner:s,indestructible:r}}[Ot(100,"wall",-20,-35),Ot(101,"wall",35,55),Ot(102,"bunker",-55,40),Ot(103,"tower",70,-70),Ot(104,"depot",15,-55),Ot(105,"scan",-40,-80),Ot(106,"pylon",-6,70),Ot(107,"pylon",6,70),..._m.map((t,e)=>Ot(200+e,t.kind,t.x,t.z))];function vm(t,e){const n=[];for(let i=0;i<t.size.z;i++)for(let s=0;s<t.size.y;s++)for(let r=0;r<t.size.x;r++){const o=Gt(t,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&n.push([r,s,i])}return n}const bE=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Ua(t,e,n,i=1/0){if(e.length===0){const f=[];for(let u=0;u<t.size.z;u++)for(let p=0;p<t.size.y;p++)for(let m=0;m<t.size.x;m++){const _=Gt(t,m,p,u);_&&(f.length<i&&(f.push([m,p,u]),n&&n.push(_.type)),ys(t,m,p,u,null))}return f}const s=t.size.x,r=t.size.y,o=t.size.z,a=new Uint8Array(s*r*o),l=(f,u,p)=>f+u*s+p*s*r,c=[];for(const f of e){const u=f[0],p=f[1],m=f[2];if(u<0||p<0||m<0||u>=s||p>=r||m>=o)continue;const _=l(u,p,m);a[_]||(a[_]=1,c.push(_))}for(;c.length;){const f=c.pop(),u=f%s,p=Math.floor(f/s)%r,m=Math.floor(f/(s*r));for(const _ of bE){const g=u+_[0],h=p+_[1],S=m+_[2];if(g<0||h<0||S<0||g>=s||h>=r||S>=o)continue;const M=l(g,h,S);a[M]||!t.cells[M]||(a[M]=1,c.push(M))}}const d=[];for(let f=0;f<o;f++)for(let u=0;u<r;u++)for(let p=0;p<s;p++){const m=l(p,u,f);!t.cells[m]||a[m]||(d.length<i&&(d.push([p,u,f]),n&&n.push(t.cells[m].type)),ys(t,p,u,f,null))}return d}function So(t,e,n,i,s=!1){const r=pe,o=[e[0]/r+t.size.x/2,e[1]/r,e[2]/r+t.size.z/2],a=[n[0]/r,n[1]/r,n[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let l=0,c=i;for(let h=0;h<3;h++){const M=h===0?t.size.x:h===1?t.size.y:t.size.z;if(Math.abs(a[h])<1e-12){if(o[h]<0||o[h]>M)return[];continue}let v=(0-o[h])/a[h],A=(M-o[h])/a[h];if(v>A&&([v,A]=[A,v]),v>l&&(l=v),A<c&&(c=A),l>c)return[]}if(c<0)return[];const d=Math.min(i,c),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],p=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],m=[0,1,2].map(h=>a[h]===0?1/0:((u[h]>0?f[h]+1:f[h])-o[h])/a[h]),_=[];let g=0;for(let h=0;h<1024&&!(g>d||ld(t,f[0],f[1],f[2])&&Gt(t,f[0],f[1],f[2])&&(_.push({cell:[f[0],f[1],f[2]],t:g}),s));h++){const S=m[0]<=m[1]?m[0]<=m[2]?0:2:m[1]<=m[2]?1:2;g=m[S],f[S]+=u[S],m[S]+=p[S]}return _}const Mm=120,Sm=.9,AE=6,RE=1,ym=2.5,Em=3,Tm=400,CE=72,ka=4096,tl=36e3,bm=7200,wE=45,PE={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},Am=7,DE=6,dc=4,xs=9,yo=6.5,LE=7,$f=100,Zf=12,IE=6,zE=2400,UE=3,kE=8,Rm=600,NE=8,HE=8,FE=180,OE=60,BE=5;function vu(t){const e=Math.max(0,Math.min(t,BE));return FE+e*OE}const GE=30,Cm=150,VE=300,Mu=180,WE=120;function ls(t,e){const n=e.human===!0&&t.bomber?.playerControlled===!0&&t.bomber.owner===e.id;return e.alive&&t.tick-e.spawnTick>=WE&&!n}function hd(t,e,n){let i=t.incomingFire.get(e);i||(i=new Map,t.incomingFire.set(e,i)),i.set(n,t.tick)}function wm(t,e,n=Mu){const i=t.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>t.tick-s<=n).map(([s])=>s):[]}function Es(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of t.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(So(o.grid,a,r,s,!0).length)return!1}return!0}function XE(t,e,n,i,s){let r=i,o="max";if(n[1]<-1e-6){const a=-e[1]/n[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of t.structures){if(a.grid.cells.every(d=>!d))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=So(a.grid,l,n,r,!0);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of t.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,d=l==="hull"?vl:mm,f=d(a,e),u=YE(d(a,[e[0]+n[0],e[1]+n[1],e[2]+n[2]]),f),p=So(c,f,u,r,!0);p.length&&p[0].t<r&&(r=p[0].t,o="grid")}return{pos:[e[0]+n[0]*r,e[1]+n[1]*r,e[2]+n[2]*r],hit:o}}const YE=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]];function Xr(t,e,n,i){let s=t.awareness.get(e.id);s||(s=new Map,t.awareness.set(e.id,s)),s.set(n.id,{x:n.x,z:n.z,heading:n.heading,turretYaw:n.turretYaw,tick:t.tick,source:i})}function Pm(t){for(const s of t.structures)s.untilTick===void 0||t.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of t.incomingFire){for(const[o,a]of r)t.tick-a>Mu&&r.delete(o);r.size||t.incomingFire.delete(s)}const e=t.tanks.filter(s=>s.alive),n=(s,r)=>t.mode!=="tdm"||s.team!==r.team,i=t.tick%6===0;for(const s of e){let r=t.awareness.get(s.id);r||(r=new Map,t.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?Mu:VE;t.tick-a.tick>l&&r.delete(o)}if(!(t.stormUntil>t.tick))for(const o of t.tanks){if(o.id===s.id||!n(s,o)||!ls(t,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=GE?Xr(t,s,o,"proximity"):i&&a<=Cm&&Es(t,[s.x,1.2,s.z],[o.x,1.2,o.z])&&Xr(t,s,o,"los")}}for(const s of t.events)if(s.kind==="fire"){const r=t.tanks.find(o=>o.id===s.owner);if(!r||!ls(t,r))continue;for(const o of e){if(o.id===r.id||!n(o,r))continue;Xr(t,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(t.threats.set(o.id,{tick:t.tick,from:r.id}),hd(t,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of t.tanks)o.id!==r.id&&n(r,o)&&ls(t,o)&&Xr(t,r,o,"ping");if(t.tick%Hy===0)for(const s of t.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=t.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=t.mode==="tdm"?t.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of t.tanks)if(ls(t,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>Ny))for(const l of o)l.id===a.id||!n(l,a)||Xr(t,l,a,"ping");t.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function Dm(t,e){const n=t.bases.find(r=>r.team===e)??t.bases[0];if(!n)return{x:0,z:0,heading:0};const i=n.stages[0],s=i?Math.atan2(i.x-n.spawnX,i.z-n.spawnZ):0;for(let r=0;r<30;r++){const o=t.rng.next()*Math.PI*2,a=1+t.rng.next()*6,l=Math.max(-190,Math.min(190,n.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,n.spawnZ+Math.cos(o)*a));let d=!0;for(const f of t.structures){if(!f.grid.cells.some(m=>m))continue;const u=f.grid.size.x*pe/2+2.5,p=f.grid.size.z*pe/2+2.5;if(Math.abs(l-f.x)<u&&Math.abs(c-f.z)<p){d=!1;break}}if(d&&!t.tanks.some(f=>f.alive&&Math.hypot(f.x-l,f.z-c)<4))return{x:l,z:c,heading:s}}return{x:n.spawnX,z:n.spawnZ,heading:s}}const Lm=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function Im(t){let e=null,n=-1/0;for(const s of t.spawns){let r=!0;for(const a of t.structures){if(!a.grid.cells.some(d=>d))continue;const l=a.grid.size.x*pe/2+3,c=a.grid.size.z*pe/2+3;if(Math.abs(s.x-a.x)<l&&Math.abs(s.z-a.z)<c){r=!1;break}}if(!r)continue;for(const a of t.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of t.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of t.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>n&&(n=o,e={x:s.x,z:s.z,heading:s.heading})}const i=t.spawns[0]??{x:0,z:0,heading:0};return e??i}function _s(t,e){if(e.untilTick!==void 0&&t.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const n=t.structures.find(s=>s.id===e.pylonA),i=t.structures.find(s=>s.id===e.pylonB);return!!n&&!!i&&n.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function qE(t,e,n,i){if(e[1]>t.height||e[1]+n[1]*i<0)return null;const s=t.bx-t.ax,r=t.bz-t.az,o=n[0]*r-n[2]*s;if(Math.abs(o)<1e-9)return null;const a=t.ax-e[0],l=t.az-e[2],c=(a*r-l*s)/o,d=(a*n[2]-l*n[0])/o;return c<0||c>i||d<0||d>1?null:c}function KE(t,e,n,i){const s=t.bx-t.ax,r=t.bz-t.az,o=s*s+r*r;let a=((e-t.ax)*s+(n-t.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=t.ax+s*a,c=t.az+r*a,d=e-l,f=n-c,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const p=(i-u)/u;return{x:d*p,z:f*p}}const Gi={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function Ml(t,e=!1){return{kind:t,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const lt=(t,e,n)=>t<e?e:t>n?n:t,eo=(t,e)=>Math.atan2(e.x-t.x,e.z-t.z),Hi=t=>{for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},Ct=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z),Na=t=>t.id*37%9-4,$n=2.4,cs=24,ti=Math.ceil(380/cs),jf=new WeakMap;function Lo(t){const e=jf.get(t);if(e&&e.tick===t.tick)return e.list;const n=t.structures.filter(i=>i.grid.cells.some(s=>s));return jf.set(t,{tick:t.tick,list:n}),n}const Jf=new WeakMap;function $E(t){const e=Jf.get(t);if(e&&e.tick===t.tick)return e.buckets;const n=Array.from({length:ti*ti},()=>[]);for(const i of Lo(t)){const s=i.grid.size.x*pe/2+$n,r=i.grid.size.z*pe/2+$n,o=lt(Math.floor((i.x-s+190)/cs),0,ti-1),a=lt(Math.floor((i.x+s+190)/cs),0,ti-1),l=lt(Math.floor((i.z-r+190)/cs),0,ti-1),c=lt(Math.floor((i.z+r+190)/cs),0,ti-1);for(let d=l;d<=c;d++)for(let f=o;f<=a;f++)n[d*ti+f].push(i)}return Jf.set(t,{tick:t.tick,buckets:n}),n}function pd(t,e,n,i,s){if(Math.abs(n)>t.arenaHalf-s||Math.abs(i)>t.arenaHalf-s)return!0;const r=s===$n?$E(t)[lt(Math.floor((i+190)/cs),0,ti-1)*ti+lt(Math.floor((n+190)/cs),0,ti-1)]:e;for(const o of r){const a=o.grid.size.x*pe/2+s,l=o.grid.size.z*pe/2+s;if(Math.abs(n-o.x)<a&&Math.abs(i-o.z)<l)return!0}return!1}function zm(t,e,n,i=$n){return pd(t,Lo(t),e,n,i)}function Ts(t,e,n,i=$n,s=Lo(t)){const r=Ct(e,n),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const l=a/o;if(pd(t,s,e.x+(n.x-e.x)*l,e.z+(n.z-e.z)*l,i))return!1}return!0}function ZE(t,e,n,i){const s=i.x-n.x,r=i.z-n.z,o=Math.hypot(s,r);if(o<.001)return i;const a=Na(e)*1.1,l={x:i.x+-r/o*a,z:i.z+s/o*a};return Ts(t,n,l)?l:i}function jE(t,e){let n=0;for(const i of t.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=Hi(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(n+=a>0?-.35:.35)}return lt(n,-.5,.5)}function Qf(t,e,n,i,s){const r=eo(e,n),o=Lo(t);if(Ts(t,e,n,$n,o)){const d=Hi(r+jE(t,e)-e.heading);s.turn=Math.abs(d)<.025?0:lt(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const l=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of l){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(pd(t,o,u.x,u.z,$n)||!Ts(t,e,u,$n,o))continue;const p=Math.abs(d)*1.4-Math.cos(Hi(f-r))*.5;(!a||p<a.score)&&(a={angle:f,score:p})}if(!a){const d=Hi(r+Math.PI-e.heading);s.turn=lt(d*1.6,-1,1),s.throttle=-.35;return}const c=Hi(a.angle-e.heading);s.turn=Math.abs(c)<.025?0:lt(c*1.6,-1,1),s.throttle=Math.abs(c)>1.1?Math.min(i*.7,.2):i*.75}function JE(t,e,n){const i=t.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const p=t.tanks.find(g=>g.id===f);if(!p||!ls(t,p))continue;const m=Ct(e,p)<=Cm&&Es(t,[e.x,1.2,e.z],[p.x,1.2,p.z]),_=m?Ct(e,p):Ct(e,u);n.kind==="turret"&&_>Gi.turret.range[1]||s.push({id:f,k:u,target:p,visual:m,distance:_})}const r=s.find(f=>f.id===n.targetId),o=s.filter(f=>f.visual),a=t.threats.get(e.id);if(a&&t.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const l=new Set(wm(t,e.id));if(l.size>1){n.debug.outnumbered=!0;const f=s.filter(m=>l.has(m.id)),u=f.filter(m=>m.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(m=>m.id===r.id)){const m=[...u].sort((g,h)=>g.distance-h.distance)[0],_=t.tick-n.lastTargetSwitchTick<60;return!m||_||m.distance+12>=r.distance?r:m}const p=[...u.length?u:f].sort((m,_)=>m.distance-_.distance)[0];if(p)return p}n.debug.outnumbered=!1;const c=f=>t.tanks.find(u=>u.id===f)?.human===!0;if(n.playerTracker){const f=s.find(u=>c(u.id));if(f)return f}return r&&t.tick-n.lastTargetSwitchTick<180?r:s.filter(f=>!c(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const Sn=4,yn=-190,it=Math.ceil((190-yn)/Sn),eh=new WeakMap;function QE(t){const e=eh.get(t);if(e&&t.tick-e.tick<60)return e.blocked;const n=new Uint8Array(it*it),i=Lo(t),s=t.arenaHalf-$n;for(let r=0;r<it;r++){const o=yn+(r+.5)*Sn,a=Math.abs(o)>s;for(let l=0;l<it;l++){const c=yn+(l+.5)*Sn;(a||Math.abs(c)>s)&&(n[r*it+l]=1)}}for(const r of i){const o=r.grid.size.x*pe/2+$n,a=r.grid.size.z*pe/2+$n,l=lt(Math.floor((r.x-o-yn)/Sn),0,it-1),c=lt(Math.floor((r.x+o-yn)/Sn),0,it-1),d=lt(Math.floor((r.z-a-yn)/Sn),0,it-1),f=lt(Math.floor((r.z+a-yn)/Sn),0,it-1);for(let u=d;u<=f;u++){const p=yn+(u+.5)*Sn;if(!(Math.abs(p-r.z)>=a))for(let m=l;m<=c;m++){const _=yn+(m+.5)*Sn;Math.abs(_-r.x)<o&&(n[u*it+m]=1)}}}return eh.set(t,{tick:t.tick,blocked:n}),n}function th(t,e){const n=lt(Math.floor((t-yn)/Sn),0,it-1);return lt(Math.floor((e-yn)/Sn),0,it-1)*it+n}function nh(t,e){if(!t[e])return e;const n=e%it,i=Math.floor(e/it);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=n+o,l=i+r;if(a<0||l<0||a>=it||l>=it)continue;const c=l*it+a;if(!t[c])return c}return null}const eT=new Float32Array(it*it),tT=new Float32Array(it*it),nT=new Int32Array(it*it),iT=new Uint8Array(it*it);let sT=[];function rT(t,e,n){const i=QE(t),s=nh(i,th(e.x,e.z)),r=nh(i,th(n.x,n.z));if(s===null||r===null)return[];if(s===r)return[n];const o=eT.fill(1/0),a=tT.fill(1/0),l=nT.fill(-1),c=iT.fill(0),d=sT;d.length=0;const f=r%it,u=Math.floor(r/it),p=h=>{const S=Math.abs(h%it-f),M=Math.abs(Math.floor(h/it)-u);return Math.max(S,M)+.4142*Math.min(S,M)},m=h=>{d.push(h);let S=d.length-1;for(;S>0;){const M=S-1>>1;if(a[d[M]]<=a[d[S]])break;[d[M],d[S]]=[d[S],d[M]],S=M}},_=()=>{const h=d[0],S=d.pop();if(d.length){d[0]=S;let M=0;for(;;){const v=M*2+1,A=v+1;let R=M;if(v<d.length&&a[d[v]]<a[d[R]]&&(R=v),A<d.length&&a[d[A]]<a[d[R]]&&(R=A),R===M)break;[d[M],d[R]]=[d[R],d[M]],M=R}}return h};o[s]=0,a[s]=p(s),m(s);let g=0;for(;d.length&&g++<18e3;){const h=_();if(c[h])continue;if(c[h]=1,h===r){const v=[];for(let I=h;I!==-1;I=l[I])v.push(I);v.reverse();const A=v.map(I=>({x:yn+(I%it+.5)*Sn,z:yn+(Math.floor(I/it)+.5)*Sn})),R=[];let D=0;for(;D<A.length-1;){let I=D+1;const T=Math.min(A.length-1,D+12);for(let E=T;E>D;E--)if(Ts(t,A[D],A[E])){I=E;break}R.push(A[I]),D=I}return R}const S=h%it,M=Math.floor(h/it);for(let v=-1;v<=1;v++)for(let A=-1;A<=1;A++){if(A===0&&v===0)continue;const R=S+A,D=M+v;if(R<0||D<0||R>=it||D>=it)continue;const I=D*it+R;if(i[I]||c[I]||A!==0&&v!==0&&(i[M*it+R]||i[D*it+S]))continue;const T=A!==0&&v!==0?1.4142:1;o[h]+T>=o[I]||(l[I]=h,o[I]=o[h]+T,a[I]=o[I]+p(I),m(I))}}return[]}function oT(t,e,n,i,s,r){if((!n.path.length||t.tick-n.pathTick>15)&&Ts(t,e,i)){n.path=[],n.pathGoal=null,Qf(t,e,i,s,r);return}for((!n.pathGoal||Ct(n.pathGoal,i)>4||t.tick-n.pathTick>120)&&(n.path=rT(t,e,i),n.pathGoal={x:i.x,z:i.z},n.pathTick=t.tick);n.path.length&&Ct(e,n.path[0])<2.5;)n.path.shift();Qf(t,e,ZE(t,e,e,n.path[0]??i),s,r)}function Su(t,e){let n={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=t.rng.next()*Math.PI*2,r=45+t.rng.next()*65;if(n={x:lt(e.x+Math.sin(s)*r,-190,190),z:lt(e.z+Math.cos(s)*r,-190,190)},!zm(t,n.x,n.z)&&Ts(t,e,n))break}return n}function aT(t,e){let n={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=t.rng.next()*Math.PI*2,r=18+t.rng.next()*22;if(n={x:lt(e.x+Math.sin(s)*r,-190,190),z:lt(e.z+Math.cos(s)*r,-190,190)},!zm(t,n.x,n.z))break}return n}function lT(t){const e=t.kind==="pine",n=(e?1.5:t.grid.size.x*pe)/2+2.2,i=(e?1.5:t.grid.size.z*pe)/2+2.2,s=lt(Math.ceil(t.grid.size.x*pe/4),2,4),r=lt(Math.ceil(t.grid.size.z*pe/4),2,4),o=[];for(let a=0;a<=s;a++){const l=-n+2*n*a/s;o.push({x:t.x+l,z:t.z-i},{x:t.x+l,z:t.z+i})}for(let a=1;a<r;a++){const l=-i+2*i*a/r;o.push({x:t.x-n,z:t.z+l},{x:t.x+n,z:t.z+l})}return o.map(a=>({x:lt(a.x,-190,190),z:lt(a.z,-190,190)}))}function Um(t,e,n){return t.structures.some(i=>{if(i.id===n||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*pe/2+1.7,r=i.grid.size.z*pe/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function ih(t,e,n){return!Es(t,[n.x,1.2,n.z],[e.x,.45,e.z])}function cT(t,e,n){for(const[i,s]of t.brains){if(i===e.id||s.coverStructureId!==n)continue;const r=t.tanks.find(o=>o.id===i);if(r?.alive&&(t.mode!=="tdm"||r.team===e.team))return!0}return!1}function uT(t,e,n,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[n];let a=null,l=1/0;for(const c of t.structures)if(!(!c.grid.cells.some(d=>d)||Ct(e,c)>55||cT(t,e,c.id)))for(const d of lT(c)){const f=Ct(e,d),u=Ct(n,d);if(f>45||u<i[0]-15||u>i[1]+15||Um(t,d,c.id)||!Es(t,[d.x,1.2,d.z],[n.x,.45,n.z])||!ih(t,d,n))continue;const p=o.filter(_=>ih(t,d,_)).length,m=f+Math.abs(u-r)*.7-p*4;m<l&&(l=m,a={x:d.x,z:d.z,structureId:c.id})}return a}function dT(t,e,n){const s=Gi[e.kind].turretShotChance*(t.tanks.find(r=>r.id===n)?.human?.5:1);e.aimY=t.rng.next()<s?1.2:.45+t.rng.next()*.12}function sh(t,e,n){return t.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(Ct(e,n)*24)))}function fT(t){const{x:e,y:n,z:i}=t.grid.size;for(let s=0;s<n;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Gt(t.grid,o,s,r))return{x:t.x+(o-e/2+.5)*pe,z:t.z+(r-i/2+.5)*pe,y:(s+.5)*pe};return{x:t.x,z:t.z,y:1.2}}function hT(t,e){if(t.mode!=="tdm"||e.team<0||e.team>1)return null;const n=t.teamOrders.get(e.team);if(n?.order==="follow"){const l=t.tanks.find(c=>c.id===n.sourceId&&c.alive);if(l){const c=Na(e)*1.4,d=9;return{x:lt(l.x-Math.sin(l.heading)*d+Math.cos(l.heading)*c,-190,190),z:lt(l.z-Math.cos(l.heading)*d-Math.sin(l.heading)*c,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(n?.order==="defend"){const l=t.bases.find(d=>d.team===e.team),c=l?t.captures.find(d=>d.baseTeam===l.team):void 0;if(l&&c&&c.stage<l.stages.length){const d=l.stages[c.stage];return{x:d.x,z:d.z+Na(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=t.bases.find(l=>l.team!==e.team);if(!i)return null;const s=t.captures.find(l=>l.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=t.fences.find(l=>l.kind==="gate"&&l.passTeam===i.team);if(o&&_s(t,o)){const l=[o.pylonA,o.pylonB].map(c=>t.structures.find(d=>d.id===c)).filter(c=>!!c&&c.grid.cells.some(Boolean));if(l.length){const c=l.sort((m,_)=>Ct(e,m)-Ct(e,_))[0],d=-c.x,f=-c.z,u=Math.hypot(d,f)||1,p=12;return{x:c.x+d/u*p,z:c.z+f/u*p,holdRadius:2.5,siegeId:c.id,aim:fT(c)}}}const a=Na(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function rh(t,e,n,i,s){t.aim={x:t.aim?t.aim.x+(e-t.aim.x)*s:e,z:t.aim?t.aim.z+(n-t.aim.z)*s:n,y:i}}function km(t,e,n){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(t.tick<e.nextThink)return qs(t,e,n,i);e.nextThink=t.tick+Gi[e.kind].thinkTicks;const s=Ct(n,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Gi[e.kind].thinkTicks:0,e.lastX=n.x,e.lastZ=n.z,e.stuckTicks>180){e.stuckTicks=0;const f=t.rng.next()*Math.PI*2;let u={x:lt(n.x+Math.sin(f)*30,-190,190),z:lt(n.z+Math.cos(f)*30,-190,190)};for(let p=0;p<12&&(Um(t,u,-1)||!Ts(t,n,u));p++){const m=t.rng.next()*Math.PI*2;u={x:lt(n.x+Math.sin(m)*30,-190,190),z:lt(n.z+Math.cos(m)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:hT(t,n);const r=t.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=JE(t,n,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&t.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],qs(t,e,n,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||Ct(n,e.patrolGoal)<8)&&(e.patrolGoal=Su(t,n)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,qs(t,e,n,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=t.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&dT(t,e,l.id);const u=Ct(n,l)/Mm*(e.kind==="super"?.85:.65),p=l.x+Math.sin(l.heading)*l.speed*u,m=l.z+Math.cos(l.heading)*l.speed*u;return rh(e,p,m,e.aimY,e.aim?.35:1),e.debug.intent=[p,m,e.aimY],qs(t,e,n,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=t.tick+sh(t,n,c),e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=Math.max(e.searchUntilTick,t.tick+sh(t,n,c)),(!e.investigateGoal||Ct(n,e.investigateGoal)<6)&&(e.investigateGoal=aT(t,e.searchCenter))),t.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Su(t,n),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],qs(t,e,n,i)):(rh(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],qs(t,e,n,i))}function pT(t,e){const n=t.awareness.get(e.id);return n?wm(t,e.id).map(i=>n.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function qs(t,e,n,i){const s=mT(t,e,n,i);return e.lastThrottle=s.throttle,s}function mT(t,e,n,i){const s=Gi[e.kind];e.debug.leash=!1;const r=t.tanks.find(S=>S.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,l=ud(n.turret,"gun")===0,c=pT(t,n),d=c.length>1,f=t.threats.get(n.id),u=f!==void 0&&t.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let p=null,m=0;const _=t.mode==="tdm"?t.teamOrders.get(n.team)?.order:void 0,g=(_==="follow"||_==="defend")&&e.mode==="engage"?e.objective:null,h=!!g&&Ct(n,g)>(_==="follow"?20:18);if(e.debug.leash=h,l)p=e.aim??e.investigateGoal??e.patrolGoal,m=1;else if(e.avoidGoal)p=e.avoidGoal,m=.8,Ct(n,p)<3&&(e.avoidGoal=null);else if(h&&g)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,p=g,m=.95;else if(d){if(e.fleeGoal=null,p=null,i.throttle=-.8,r){const S=Hi(eo(n,r)-n.heading);i.turn=Math.abs(S)>1.2?lt(S*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,p=Ct(n,e.objective)<=e.objective.holdRadius?null:e.objective,m=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||Ct(n,e.patrolGoal)<8)&&(e.patrolGoal=Su(t,n)),p=e.patrolGoal,m=.85;else if(e.mode==="investigate")e.fleeGoal=null,p=e.investigateGoal,m=.95;else if(e.mode==="reposition")e.fleeGoal=null,p=e.reposition,m=.75,p&&Ct(n,p)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const S=Ct(n,r);if(e.coverStructureId!==null&&!t.structures.some(v=>v.id===e.coverStructureId&&v.grid.cells.some(A=>A))||t.tick>=e.nextCoverSeekTick){const v=uT(t,n,r,s.range,c);e.coverGoal=v?{x:v.x,z:v.z}:null,e.coverStructureId=v?.structureId??null,e.nextCoverSeekTick=t.tick+(u?45:90)}if(u&&S<s.range[1]+20&&(!e.coverGoal||Ct(n,e.coverGoal)>18))p=null,i.throttle=-.8,i.turn=0;else if(S<s.range[0])e.coverGoal=null,p=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&Ct(n,e.coverGoal)<3)p=e.coverGoal,m=0;else if(e.coverGoal)p=e.coverGoal,m=.55;else if(S>s.range[1])e.coverGoal=null,p=r,m=.95;else if(e.coverGoal)p=e.coverGoal,m=.45;else{e.orbitAngle===null&&(e.orbitAngle=eo(r,n)),t.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=t.tick+30);const v=(s.range[0]+s.range[1])/2;p={x:lt(r.x+Math.sin(e.orbitAngle)*v,-190,190),z:lt(r.z+Math.cos(e.orbitAngle)*v,-190,190)},m=u?.5:.35}}if(p&&oT(t,n,e,p,m,i),l||e.mode==="patrol"&&(i.turretYaw=Math.sin(t.tick*.01+n.id)*.35,!a))return i;if(e.aim){const S=Hi(eo(n,e.aim)-n.heading),M=Hi(S-n.turretYaw);i.turretYaw=Math.abs(M)<.015?0:lt(M*3,-1,1);const v=Math.hypot(e.aim.x-n.x,e.aim.z-n.z),A=n.turretPivot.y+pe,R=Math.atan2(e.aim.y-A,v);i.gunPitch=lt((R-n.gunPitch)*3,-1,1);const D=s.range[1]+(e.kind==="turret"?0:40),I=!!r&&e.debug.los&&Es(t,[n.x,1.2,n.z],[r.x,1.2,r.z]);let T=!1;if(a&&o){const E=n.x-o.x,z=n.z-o.z,O=Math.hypot(E,z)||1,Y=[o.x+E/O*1.2,o.y,o.z+z/O*1.2];T=Es(t,[n.x,1.2,n.z],Y)}if((I||T)&&Math.abs(M)<.1&&v<D&&n.cooldown===0){const E=1+v/100+(r?r.speed*Math.abs(Math.sin(r.heading-eo(n,r)))/10:0),z=e.shotsAtContact===0?2:1,O=a?s.err*.2:s.err*E*z;e.debug.err=O,n.turretYaw+=(t.rng.next()-.5)*2*O,i.fire=!0,e.shotsAtContact++,e.lastShotTick=t.tick}}return i}function gT(t=tl){return{state:"dormant",untilTick:t-bm,nextBomb:0,bombsLeft:0}}function xT(t){const e=t.volcano;if(t.sky.volcano&&!(t.tick<t.matchTicks-bm))if(e.state==="dormant")e.state="rumble",e.untilTick=t.tick+600,t.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")t.tick>=e.untilTick&&(e.state="erupt",e.untilTick=t.tick+600,e.bombsLeft=10+Math.floor(t.rng.next()*7),e.nextBomb=t.tick+30,t.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&t.tick>=e.nextBomb){const n=(t.rng.next()-.5)*320,i=(t.rng.next()-.5)*320;t.telegraphs.push({x:n,z:i,impactTick:t.tick+90,radius:Am,kind:"volcano"}),t.events.push({kind:"bombTelegraph",pos:[n,0,i]}),e.bombsLeft--,e.nextBomb=t.tick+45}t.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=t.tick+1200)}else e.state==="cooldown"&&t.tick>=e.untilTick&&(e.state="rumble",e.untilTick=t.tick+600,t.events.push({kind:"volcanoRumble"}))}function _T(t,e,n,i="volcano"){if(i==="volcano"){if(t.lavaPools.push({x:e,z:n,radius:IE+t.rng.next()*2,markerRadius:Am,untilTick:t.tick+zE}),t.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,n+8));t.structures.push(Ot(t.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,n+3.5));t.structures.push(Ot(t.nextId++,"rocks",s,r))}}const oh=3,ah=4,lo={slow:100,missile:250,super:500,bomber:1e3,block:5},Nm=7200,lh=90,vT=4,MT=1200,ST=3e3,ch=280,uh=240,yT=.45,pa=1/60,ma={player:2,light:1,super:6,bomber:5},bi=(t,e,n)=>t<e?e:t>n?n:t,Ar=t=>{const e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]};function yu(t,e,n){const i=bi(t[0]*e[0]+t[1]*e[1]+t[2]*e[2],-1,1),s=Math.acos(i);if(s<=n||s<1e-6)return e;const r=n/s;return Ar([t[0]+(e[0]-t[0])*r,t[1]+(e[1]-t[1])*r,t[2]+(e[2]-t[2])*r])}function Hm(t){const e=t.tanks.filter(n=>n.human&&n.alive);return e.length<=1?e[0]??t.tanks.find(n=>n.human):e[Math.floor(t.rng.next()*e.length)]}function ET(t,e){for(let i=0;i<24;i++){const s=t.rng.next()*Math.PI*2,r=100+t.rng.next()*40,o=bi(e.x+Math.sin(s)*r,-190,190),a=bi(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of t.structures){if(!c.grid.cells.some(u=>u))continue;const d=c.grid.size.x*pe/2+5,f=c.grid.size.z*pe/2+5;if(Math.abs(o-c.x)<d&&Math.abs(a-c.z)<f){l=!1;break}}if(l&&t.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const n=t.rng.next()*Math.PI*2;return{x:Math.sin(n)*170,z:Math.cos(n)*170}}function tr(t,e,n=1,i){const s=Hm(t)??t.tanks[0];let r;if(t.mode==="tdm")r=Dm(t,n);else if(t.ffaEdgeSpawns)r=Im(t);else{const c=ET(t,s);r={...c,heading:Math.atan2(s.x-c.x,s.z-c.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=fd(t.nextId++,e,r.x,r.z,o,n);a.spawnTick=t.tick,t.tanks.push(a);const l=Ml(e);if(l.nextThink=a.id*13%Gi[e].thinkTicks,t.brains.set(a.id,l),e==="slow"){const c=["scanner","mines","shield"][(a.id-1)%3];t.abilities.set(a.id,br(c))}else e==="super"&&t.abilities.set(a.id,br("caltrops"));e==="super"&&(t.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),t.nextSuperVolleyTick=t.tick+480)}function TT(t){const e=t.tanks.filter(s=>!s.human&&s.alive&&t.brains.has(s.id));if(!e.length||e.filter(s=>t.brains.get(s.id).playerTracker).length===1)return;for(const s of e)t.brains.get(s.id).playerTracker=!1;const i=e.find(s=>t.brains.get(s.id).kind==="slow")??e[0];t.brains.get(i.id).playerTracker=!0}function bT(t){const e=[];for(const n of t.tanks){if(!n.alive)continue;const i=t.brains.get(n.id)?.kind;e.push({kind:"tank",id:n.id,weight:n.human?ma.player:i==="super"?ma.super:ma.light,pos:[n.x,1,n.z]})}return t.bomber?.alive&&e.push({kind:"bomber",id:t.bomber.id,weight:ma.bomber,pos:[...t.bomber.pos]}),e}function AT(t,e){const n=e.reduce((s,r)=>s+r.weight,0);let i=t.rng.next()*n;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function md(t,e={}){const n=bT(t);if(!n.length&&!e.target)return;const i=n.filter(h=>h.kind==="tank"&&t.tanks.find(S=>S.id===h.id)?.human===!0),s=i.length?i[Math.floor(t.rng.next()*i.length)]:void 0,r=e.target??(s&&t.rng.next()<.55?s:AT(t,n)),o=t.rng.next()*Math.PI*2,a=e.small?20+t.rng.next()*4:18+t.rng.next()*6,l=e.standOff?e.standOff[0]+t.rng.next()*(e.standOff[1]-e.standOff[0]):205,c=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[bi(c.x+Math.sin(o)*l,-250,250),a,bi(c.z+Math.cos(o)*l,-250,250)],f=e.small?!0:t.rng.next()<.6,u=e.speed??[14,18],p=u[0]+t.rng.next()*(u[1]-u[0]),m=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),_=bi(Math.ceil(m/p*60*1.6)+240,MT,ST),g=t.nextId++;t.missiles.push({id:g,pos:d,dir:Ar([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:p,age:0,maxAge:_,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&t.tanks.find(h=>h.id===r.id)?.human&&t.events.push({kind:"missileLock",id:g,pos:d,targetId:r.id})}function dh(t,e){const n=e.kind==="bomber",i=n?3+Math.floor(t.rng.next()*3):3+Math.floor(t.rng.next()*2);for(let r=0;r<i;r++)md(t,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=n?540+Math.floor(t.rng.next()*300):720+Math.floor(t.rng.next()*360);n?t.nextBomberVolleyTick=t.tick+s:t.nextSuperVolleyTick=t.tick+s,t.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function fh(t,e){return t.tanks.filter(n=>n.alive&&!n.human&&!n.stationary&&t.brains.has(n.id)&&n.team===e).length}function RT(t){if(t.phase!=="play")return;if(t.tick===1){for(let n=0;n<oh;n++)tr(t,"slow",0);for(let n=0;n<ah;n++)tr(t,"slow",1);t.nextSpawnTick=t.tick+90;return}if(t.tick<t.nextSpawnTick)return;let e=!1;fh(t,0)<oh&&t.tick>=t.aiRespawnTick[0]&&(tr(t,"slow",0),t.aiRespawnTick[0]=t.tick+90,e=!0),fh(t,1)<ah&&t.tick>=t.aiRespawnTick[1]&&(tr(t,"slow",1),t.aiRespawnTick[1]=t.tick+90,e=!0),e&&(t.nextSpawnTick=t.tick+90)}function CT(t){if(t.mode==="tdm"){RT(t),ph(t),hh(t),mh(t),gh(t);return}if(t.phase==="play"){let e=t.tanks.filter(o=>o.alive&&t.brains.get(o.id)?.kind==="slow").length;for(;e<vT&&t.tick>=t.nextSpawnTick&&t.tick>=t.aiRespawnTick[1];)tr(t,"slow"),e++,t.nextSpawnTick=t.tick+90;!t.tanks.some(o=>o.alive&&t.brains.get(o.id)?.kind==="super")&&t.tick>=t.nextSuperTick&&(tr(t,"super"),t.nextSuperTick=t.tick+7200+Math.floor(t.rng.next()*3600)),TT(t);const i=t.missiles.filter(o=>o.alive&&o.scale>=1).length;if(t.tick>=t.nextMissileTick&&i<3&&t.missiles.length<12&&(md(t),t.nextMissileTick=t.tick+1500+Math.floor(t.rng.next()*1800)),!t.bomber&&t.tick>=t.nextBomberTick){const o=Hm(t)??t.tanks.find(m=>m.alive)??t.tanks[0],a=o.x,l=o.z,d=Math.hypot(a,l)<1e-6?t.rng.next()*Math.PI*2:Math.atan2(a,l),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,p=o.z-f[2]*205;t.bomber={id:t.nextId++,pos:[u,15,p],dir:f,speed:8,hp:3,alive:!0,nextBomb:t.tick+60,targetId:o.id},t.nextBomberTick=t.tick+Nm,t.nextBomberVolleyTick=t.tick+360,t.events.push({kind:"bomberInbound",pos:[u,15,p]})}const s=t.bomber?.alive?{kind:"bomber",id:t.bomber.id,weight:0,pos:[...t.bomber.pos]}:null;s&&(t.nextBomberVolleyTick>=1e9&&(t.nextBomberVolleyTick=t.tick+360),t.tick>=t.nextBomberVolleyTick&&(t.missiles.length<10?dh(t,s):t.nextBomberVolleyTick=t.tick+120));const r=t.tanks.find(o=>o.alive&&t.brains.get(o.id)?.kind==="super");if(r&&(t.nextSuperVolleyTick>=1e9&&(t.nextSuperVolleyTick=t.tick+480),t.tick>=t.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};t.missiles.length<10?dh(t,o):t.nextSuperVolleyTick=t.tick+120}}ph(t),hh(t),mh(t),gh(t)}function wT(t,e){if(e.targetKind==="bomber"){const i=t.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const n=t.tanks.find(i=>i.id===e.targetId);return n?.alive?[n.x,1,n.z]:null}function Eu(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);const r=bi(((t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2])/s,0,1);return Math.hypot(t[0]-e[0]-i[0]*r,t[1]-e[1]-i[1]*r,t[2]-e[2]-i[2]*r)}function PT(t,e){const n=t.bomber;if(n?.alive&&n.id===e)return[n.pos[0],n.pos[1]-.2,n.pos[2]];const i=t.tanks.find(s=>s.id===e&&s.alive);return i?zr(i,[0,pe,i.turret.size.z/2*pe+.15]):null}function DT(t,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=t.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=t.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=t.tick,e.lastDefenseTick=-9999);return}const n=t.tanks.find(i=>i.id===e.targetId&&i.alive);!n||n.pointDefense!==!0||Math.hypot(n.x-e.pos[0],1-e.pos[1],n.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=n.id,e.interceptTick=t.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=t.tick,e.lastDefenseTick=-9999)}function LT(t,e,n){const s=Math.hypot(e.pos[0]-n[0],e.pos[1]-n[1],e.pos[2]-n[2])/uh,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=Ar([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=c[0]*d*.9,r[1]+=d*.35,r[2]+=c[2]*d*.9}const l=Ar([r[0]-n[0],r[1]-n[1],r[2]-n[2]]);t.defenseShots.push({id:t.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...n],dir:l,speed:uh,life:yT,canHit:a}),t.events.push({kind:"defenseFire",pos:n,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=t.tick+4,e.lastDefenseTick=t.tick}function IT(t,e){if(DT(t,e),e.interceptTick===null||e.interceptorId===null)return;const n=PT(t,e.interceptorId);if(!n){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&t.tick>=e.nextDefenseShotTick){LT(t,e,n);return}t.tick>=e.interceptTick&&(e.alive=!1,t.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),t.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function hh(t){for(const e of t.defenseShots){if(e.life<=0)continue;e.life-=pa;const n=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*pa,e.pos[1]+=e.dir[1]*e.speed*pa,e.pos[2]+=e.dir[2]*e.speed*pa,!e.canHit)continue;const i=t.missiles.find(s=>s.id===e.missileId&&s.alive);i&&Eu(i.pos,n,e.pos)<2.2&&(i.alive=!1,e.life=0,t.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),t.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}t.defenseShots=t.defenseShots.filter(e=>e.life>0),t.missiles=t.missiles.filter(e=>e.alive)}function zT(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of t.structures){if(!l.grid.cells.some(f=>f))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],d=So(l.grid,c,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function ph(t){for(const e of t.missiles){if(!e.alive||(e.age++,IT(t,e),!e.alive))continue;const n=wT(t,e);if(n){const a=Math.hypot(n[0]-e.pos[0],n[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=Ar([n[0]-e.pos[0],0,n[2]-e.pos[2]]);e.dir=yu(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=Ar([n[0]-e.pos[0],n[1]-e.pos[1],n[2]-e.pos[2]]);e.dir=yu(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of t.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,t.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),t.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=zT(t,i,e.pos);if(s){e.alive=!1,t.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of t.tanks)if(a.alive&&Eu([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=t.bomber;if(o?.alive&&Eu(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,t.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),t.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>ch||Math.abs(e.pos[2])>ch)&&(e.alive=!1)}t.missiles=t.missiles.filter(e=>e.alive)}function mh(t){const e=t.bomber;if(!e||!e.alive){e&&!e.alive&&(t.bomber=null),t.bomberAim=null;return}const n=(i,s)=>{t.telegraphs.push({x:i,z:s,impactTick:t.tick+lh,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:t.tick}),t.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=t.tick+wE};if(e.playerControlled){const i=t.bomberCommand??Ni(),s=Math.atan2(e.dir[0],e.dir[2])+bi(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*bi(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(lh/60);t.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&t.tick>=e.nextBomb&&n(t.bomberAim.x,t.bomberAim.z)}else{t.bomberAim=null;const i=t.tanks.find(s=>s.id===e.targetId&&s.alive)??t.tanks.find(s=>s.alive)??t.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=yu(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,t.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of t.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}n(s,r)}}for(const i of t.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,t.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),t.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&t.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(t.bomber=null,t.bomberAim=null)}function gh(t){const e=t.telegraphs.filter(n=>t.tick>=n.impactTick);if(e.length){t.telegraphs=t.telegraphs.filter(n=>t.tick<n.impactTick);for(const n of e){const i=n.kind==="volcano",s=n.kind==="meteor",r=n.kind==="artillery";t.pendingExplosions.push({pos:[n.x,.5,n.z],radius:i||r?n.radius:s?4:n.radius,damage:i?DE:r?LE:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:n.ownerId??null}),(n.kind==="volcano"||n.kind==="meteor")&&_T(t,n.x,n.z,n.kind)}}}const UT={missile:3,supertank:5,bomber:7,artillery:9};function xh(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const _h=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],kT=()=>({n:!1,e:!1,s:!1,w:!1}),NT=t=>(t.n?1:0)+(t.e?1:0)+(t.s?1:0)+(t.w?1:0);function Fm(t=7,e=334542){if(t<2)throw new Error("maze needs at least 2 cells per side");const n=um(e),i=Array.from({length:t*t},kT),s=(l,c)=>c*t+l,r=(l,c)=>l>=0&&c>=0&&l<t&&c<t,o=new Uint8Array(t*t),a=[s(0,0)];for(o[0]=1;a.length;){const l=a[a.length-1],c=l%t,d=Math.floor(l/t),f=_h.filter(m=>r(c+m.dc,d+m.dr)&&!o[s(c+m.dc,d+m.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(n.next()*f.length)],p=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[p][u.to]=!0,o[p]=1,a.push(p)}for(;;){const l=i.findIndex(m=>NT(m)<=1);if(l<0)break;const c=l%t,d=Math.floor(l/t),f=_h.filter(m=>r(c+m.dc,d+m.dr)&&!i[l][m.from]);if(!f.length)break;const u=f[Math.floor(n.next()*f.length)],p=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[p][u.to]=!0}return{n:t,cells:i}}const gd=Fm(7),HT=Fm(7,1217),FT=()=>_m.map(t=>({kind:t.kind,x:t.x,z:t.z})),OT=(t,e,n,i,s,r,o)=>({id:t,ax:e,az:n,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Sl=18,Om=30,yl=gd.n,Bm=yl*Sl/2,BT=yl*Om/2,Gm=(t,e=Sl)=>(t-(yl-1)/2)*e,GT=(t,e=Sl)=>(t+.5-(yl-1)/2)*e,Tu=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],VT=[{side:"w",index:3},{side:"e",index:3}],vh=t=>{const e=gd.n-1;return t.side==="w"?{c:0,r:t.index}:t.side==="e"?{c:e,r:t.index}:t.side==="s"?{c:t.index,r:0}:{c:t.index,r:e}},WT=t=>{const e=Bm+12,n=Gm(t.index);return t.side==="w"?{x:-e,z:n,heading:Math.PI/2}:t.side==="e"?{x:e,z:n,heading:-Math.PI/2}:t.side==="s"?{x:n,z:-e,heading:0}:{x:n,z:e,heading:Math.PI}},XT=Tu.map(WT),Mh=t=>{const e=[],n=(m,_,g)=>{e.push({kind:m,x:_,z:g,indestructible:!0})},i=t==="ffa"?gd:HT,s=i.n,r=t==="ffa"?Sl:Om,o=t==="ffa"?Bm:BT,a=t==="ffa"?"mazeWallX":"mazeWallX30",l=t==="ffa"?"mazeWallZ":"mazeWallZ30",c=m=>Gm(m,r),d=m=>GT(m,r),f=t==="ffa"?Tu:VT,u=new Set(f.map(m=>{const{c:_,r:g}=vh(m);return`${_},${g}`})),p=(m,_)=>u.has(`${m},${_}`);for(let m=0;m<s;m++)for(let _=0;_<s;_++){const g=i.cells[m*s+_];_<s-1&&!g.e&&n(l,d(_),c(m)),m<s-1&&!g.n&&n(a,c(_),d(m)),_===0&&!g.w&&!p(_,m)&&n(l,-o,c(m)),_===s-1&&!g.e&&!p(_,m)&&n(l,o,c(m)),m===0&&!g.s&&!p(_,m)&&n(a,c(_),-o),m===s-1&&!g.n&&!p(_,m)&&n(a,c(_),o)}if(t==="ffa")for(const m of Tu){const{c:_,r:g}=vh(m);if(m.side==="w"||m.side==="e"){const h=m.side==="w"?-1:1,S=c(g);n(a,h*(o+9),S-9),n(a,h*(o+9),S+9),n(l,h*(o+18),S)}else{const h=m.side==="s"?-1:1,S=c(_);n(l,S-9,h*(o+9)),n(l,S+9,h*(o+9)),n(a,S,h*(o+18))}}else for(const m of[-1,1])n(a,m*(o+15),-12),n(a,m*(o+15),12);return e},YT=()=>{const t=[];for(let e=-60;e<=60;e+=30)for(let n=-60;n<=60;n+=30)e===0&&n===0||t.push({kind:"pine",x:e,z:n});for(const e of[-150,150])for(const n of[-150,150])t.push({kind:"pine",x:e,z:n});return t},nl={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...FT(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:YT(),fences:[OT(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},maze:{id:"maze",label:"MAZE",placements:Mh("ffa"),tdmPlacements:Mh("tdm"),fences:[],sky:{storm:!1,meteors:!1,volcano:!1},spawns:XT}},xd=["classic","battleground","maze"],qT=420,KT=9e3;function $T(t){const e=t.sky;if(e.storm&&t.tick>=t.nextStormTick&&t.stormUntil<=t.tick&&(t.stormUntil=t.tick+qT,t.nextStormTick=t.tick+24e3+Math.floor(t.rng.next()*12e3),t.events.push({kind:"ionStorm"})),e.meteors&&t.tick>=t.nextMeteorTick){const n=(t.rng.next()-.5)*300,i=(t.rng.next()-.5)*300;t.telegraphs.push({x:n,z:i,impactTick:t.tick+90,radius:2,kind:"meteor"}),t.events.push({kind:"meteorInbound",pos:[n,0,i]}),t.nextMeteorTick=t.tick+KT+Math.floor(t.rng.next()*3e3)}}const Ha=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],fc=Ha.map(t=>({...t,x:-t.x})),ZT=[{team:0,x:Ha[0].x,z:0,radius:Ha[0].radius,stages:Ha,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:fc[0].x,z:0,radius:fc[0].radius,stages:fc,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],Vm=60,rn=1/Vm,Sh=30,hc=4;function jT(t,e,n,i=3){for(const s of t.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*pe/2+i,o=s.grid.size.z*pe/2+i;if(Math.abs(e-s.x)<r&&Math.abs(n-s.z)<o)return!0}return!1}function JT(t){for(const n of t.bases){const i=n.team===0?-1:1,s=-i,r=n.stages,o=r[0],a=r[r.length-1],l=12,c=36,d=a.x+i*12,f=a.x-i*12;for(let h=-30;h<=30;h+=12)t.structures.push(Ot(t.nextId++,"baseWallZ",d,h));for(const h of[-c,c])for(const S of[6,18])t.structures.push(Ot(t.nextId++,"baseWallX",d+s*S,h));for(const h of[-30,-18,18,30])t.structures.push(Ot(t.nextId++,"baseWallZ",f,h));for(const h of[-l,l])for(const S of[6,18,30,42])t.structures.push(Ot(t.nextId++,"baseWallX",f+s*S,h));const u=o.x-i*16,p=Ot(t.nextId++,"pylon",u,-l),m=Ot(t.nextId++,"pylon",u,l);t.structures.push(p,m),t.fences.push({id:t.nextId++,ax:u,az:-l,bx:u,bz:l,pylonA:p.id,pylonB:m.id,height:3,kind:"gate",charges:300,passTeam:n.team});const _=(h,S,M)=>{const v=t.nextId++,A=xm(v,n.team,S,M,s*Math.PI/2);A.defenseStage=h,A.defenseBaseTeam=n.team,A.dormant=h>0,t.tanks.push(A);const R=Ml("turret");R.nextThink=v*7%Gi.turret.thinkTicks,t.brains.set(v,R)},g=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let h=0;h<g.length;h++)for(const S of g[h])_(h,S.x,S.z);for(let h=0;h<r.length;h++){const S=r[h];if(S.drones<=0)continue;const M=S.x+i*9.5,v=S.z;for(let A=0;A<S.drones;A++){const R=(A+.5)/Math.max(1,S.drones)*Math.PI*2;t.drones.push({id:t.nextId++,team:n.team,baseTeam:n.team,stage:h,x:M+i*Math.sin(R)*.7,y:1.2,z:v+Math.cos(R)*.7,dirX:i*Math.sin(R),dirZ:Math.cos(R),hp:3,alive:!0,active:!1,cooldown:0,angle:R*i,orbitDir:A%2===0?1:-1,targetId:null})}}}}const QT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],e1=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],t1=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],n1=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],i1=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],s1=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],Wm=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],Xm=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],r1=[...Wm,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],o1=[...Xm,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function a1(t,e,n){const i=e==="battleground",s=i&&n==="ffa",r=!i&&n==="ffa",o=e==="classic"&&n==="tdm",a=s?r1:i?Wm:o?i1:r?t1:QT,l=s?o1:i?Xm:o?s1:r?n1:e1,c=i?5:4,d=(f,u,p)=>n!=="ffa"||Lm.every(m=>Math.hypot(f-m.x,u-m.z)>p);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<c;u++){const p=u/c*Math.PI*2;t.mines.push({id:t.nextId++,owner:-1,x:f.x+Math.sin(p)*2.2,z:f.z+Math.cos(p)*2.2,armedTick:0,untilTick:tl+600,armed:!0})}for(const f of l)d(f.x,f.z,28)&&t.caltrops.push({id:t.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:tl+600})}function l1(t){const e=t.bases;for(let n=0;n<28;n++)for(let i=0;i<40;i++){const s=(t.rng.next()*2-1)*185,r=(t.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,l=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<l&&Math.abs(r)<44})&&!t.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!jT(t,s,r,3)){t.structures.push(Ot(t.nextId++,"pine",s,r));break}}}function pc(t,e="classic",n="mines",i="ffa",s={}){const r=nl[e],o=Math.max(60,Math.floor(s.matchTicks??tl)),a=r.spawns??Lm.map(A=>({x:A.x,z:A.z,heading:Math.atan2(-A.x,-A.z)})),l=Math.max(1,Math.min(a.length,Math.floor(s.humanCount??1))),c=l>1,d=i==="tdm"&&e==="classic",f=i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||c),u=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,p=d?u.filter(A=>A.kind==="pine"):u,m=i==="tdm"?ZT.map(A=>({...A})):[],_=m[0],g=a[0],h=_?_.spawnX:f?g.x:0,S=_?_.spawnZ:f?g.z:0,M=_?Math.atan2(_.stages[0].x-_.spawnX,_.stages[0].z-_.spawnZ):f?g.heading:0,v={seed:t,mapId:e,matchTicks:o,spawns:a,teamOrders:new Map,mode:i,tick:0,rng:um(t),arenaHalf:200,ffaEdgeSpawns:f,tanks:Array.from({length:l},(A,R)=>{if(i==="tdm"){if(l===1)return er(0,h,S,M,0,!0);const I=R%2,T=m[I],E=Math.floor(R/2),z=Math.max(-195,Math.min(195,T.spawnX+(I===0?-1:1)*E*5)),O=T.spawnZ+(E===0?0:(E%2===0?1:-1)*Math.ceil(E/2)*5);return er(R,z,O,I===0?Math.PI/2:-Math.PI/2,I,!0)}if(R===0)return er(0,h,S,M,0,!0);const D=a[R];return er(R,D.x,D.z,D.heading,0,!0)}),players:new Map,multiplayer:c,bases:m,structures:p.map((A,R)=>Ot(100+R,A.kind,A.x,A.z,void 0,A.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:l},(A,R)=>[R,br(n)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:d?[]:r.fences.map(A=>({...A})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:gT(o),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:xh(),captures:m.map(A=>({baseTeam:A.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:Nm,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const A of v.tanks)A.human&&v.players.set(A.id,{tankId:A.id,human:!0,score:0,lives:3,streak:0,powerups:A.id===0?v.powerups:xh(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&JT(v),s.denseForest&&e==="classic"&&l1(v),e!=="maze"&&(d||e==="battleground"||i==="ffa"&&f)&&a1(v,e,i),v}function il(t,e){return e==null?!1:t.tanks.find(n=>n.id===e)?.human===!0}function c1(t,e,n){return t.mode==="ffa"?e.id!==n.id:e.team!==n.team}function fr(t,e){return e.human===!0&&t.bomber?.playerControlled===!0&&t.bomber.owner===e.id}function Ym(t,e){return e===0?t.powerups:t.players.get(e)?.powerups}function qm(t,e){return e===0?t.playerStreak:t.players.get(e)?.streak??0}function Km(t,e,n){const i=t.players.get(e);i&&(i.streak=n),e===0&&(t.playerStreak=n)}function u1(t,e){return e===0?t.score:t.players.get(e)?.score??0}function bu(t,e,n){const i=t.players.get(e);i&&(i.score+=n),e===0&&(t.score+=n)}function d1(t,e){return e===0?t.lives:t.players.get(e)?.lives??0}function f1(t,e,n){const i=t.players.get(e);i&&(i.lives=n),e===0&&(t.lives=n)}function h1(t,e){return e===0?t.respawnTick:t.players.get(e)?.respawnTick??0}function Au(t,e,n){const i=t.players.get(e);i&&(i.respawnTick=n),e===0&&(t.respawnTick=n)}function yh(t,e){return e===0?t.nextLifeAt:t.players.get(e)?.nextLifeAt??1e4}function p1(t,e,n){const i=t.players.get(e);i&&(i.nextLifeAt=n),e===0&&(t.nextLifeAt=n)}function Fa(t,e){return e===0?t.artilleryAim:t.players.get(e)?.artilleryAim??null}function sl(t,e,n){const i=t.players.get(e);i&&(i.artilleryAim=n),e===0&&(t.artilleryAim=n)}function Eh(t,e){return e===0?t.artilleryWatchUntil:t.players.get(e)?.artilleryWatchUntil??0}function $m(t,e,n){const i=t.players.get(e);i&&(i.artilleryWatchUntil=n),e===0&&(t.artilleryWatchUntil=n)}function m1(t,e,n,i,s){const r=t.bounds;if(r.r=Math.hypot(e.size.x*pe/2,e.size.y*pe/2,e.size.z*pe/2)+pe/2,r.cy=e.size.y*pe/2,s)r.cx=s.x,r.cz=s.z;else if(i==="turret"&&n){const o=zr(n,[0,0,0]);r.cx=o[0],r.cy=o[1],r.cz=o[2]}else r.cx=n.x,r.cz=n.z}const Th=new WeakMap;function _d(t){const e=Th.get(t);if(e&&e.tick===t.tick&&e.structureCount===t.structures.length)return e.ctxs;const n=e?.ctxs??[];let i=0;const s=(r,o,a,l)=>{let c=n[i];c||(c={g:r,bounds:{cx:0,cy:0,cz:0,r:0}},n[i]=c),c.g=r,c.tank=o,c.part=a,c.structure=l,m1(c,r,o,a,l),i++};for(const r of t.structures)s(r.grid,void 0,void 0,r);for(const r of t.tanks)r.alive&&(s(r.hull,r,"hull"),s(r.turret,r,"turret"));return n.length=i,Th.set(t,{tick:t.tick,structureCount:t.structures.length,ctxs:n}),n}function g1(t,e,n,i,s,r,o){const a=i-t,l=s-e,c=r-n,d=t-o.cx,f=e-o.cy,u=n-o.cz,p=a*a+l*l+c*c;let m=p>1e-9?-(d*a+f*l+u*c)/p:0;m=m<0?0:m>1?1:m;const _=d+a*m,g=f+l*m,h=u+c*m;return _*_+g*g+h*h<=o.r*o.r}function x1(t,e){return[(e[0]-t.size.x/2+.5)*pe,(e[1]+.5)*pe,(e[2]-t.size.z/2+.5)*pe]}function Io(t,e){const n=x1(t.g,e);return t.structure?[t.structure.x+n[0],n[1],t.structure.z+n[2]]:t.part==="turret"?zr(t.tank,n):pm(t.tank,n)}const to=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],Zm=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Oa=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],_1=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);function vd(t,e,n,i,s,r="shell"){const o=Gt(e.g,n[0],n[1],n[2]);if(!o)return;const a=Io(e,n);ys(e.g,n[0],n[1],n[2],null),i.set(e.g,e),e.tank&&(t.lastHitSource.set(e.tank.id,r),s!==null?(t.threats.set(e.tank.id,{tick:t.tick,from:s}),t.lastHitBy.set(e.tank.id,s),hd(t,e.tank.id,s)):t.lastHitBy.set(e.tank.id,null)),t.events.push({kind:"blockDestroyed",pos:a,by:s}),o.type==="ammo"&&t.pendingExplosions.push({pos:a,radius:ym,damage:Em,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[n[0]+l[0],n[1]+l[1],n[2]+l[2]],d=Gt(e.g,c[0],c[1],c[2]);d&&(d.hp-=RE*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),d.hp<=0&&vd(t,e,c,i,s,r))}}function zo(t,e,n,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&fr(t,e.tank))return;const a=Gt(e.g,n[0],n[1],n[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),e.tank&&(t.lastHitSource.set(e.tank.id,o),r!==null?(t.threats.set(e.tank.id,{tick:t.tick,from:r}),t.lastHitBy.set(e.tank.id,r),hd(t,e.tank.id,r)):t.lastHitBy.set(e.tank.id,null)),a.hp<=0&&vd(t,e,n,s,r,o))}function bh(t,e,n,i,s,r,o){const a=n-t,l=i-e,c=a*a+l*l,d=c>1e-9?Math.max(0,Math.min(1,((s-t)*a+(r-e)*l)/c)):1,f=t+a*d,u=e+l*d;return Math.hypot(s-f,r-u)<=o}function v1(t,e){const n=Mm*rn,i=_d(t);for(const r of t.shells){if(!r.alive||r.spawnedTick===t.tick)continue;let o=1/0,a=null;for(const m of t.fences){if(!_s(t,m)||m.owner===r.owner||m.passTeam!==void 0&&t.tanks.find(h=>h.id===r.owner)?.team===m.passTeam)continue;const _=qE(m,r.pos,r.dir,n);_!==null&&_<o&&(o=_,a=m)}const l=r.pos[0]+r.dir[0]*n,c=r.pos[2]+r.dir[2]*n;let d=!1;if(r.pos[1]<1.5)for(let m=0;m<t.mines.length;m++){const _=t.mines[m];if(bh(r.pos[0],r.pos[2],l,c,_.x,_.z,.85)){t.mines.splice(m,1),t.pendingExplosions.push({pos:[_.x,.4,_.z],radius:am,damage:lm,source:"mine",by:_.owner<0?null:_.owner}),r.alive=!1,t.events.push({kind:"shellImpact",pos:[_.x,.4,_.z]}),d=!0;break}}if(!d&&r.pos[1]<.9)for(let m=0;m<t.caltrops.length;m++){const _=t.caltrops[m];if(bh(r.pos[0],r.pos[2],l,c,_.x,_.z,_.radius)){t.caltrops.splice(m,1),t.pendingExplosions.push({pos:[_.x,.4,_.z],radius:3,damage:6,source:"caltrops",by:_.owner<0?null:_.owner}),r.alive=!1,t.events.push({kind:"shellImpact",pos:[_.x,.4,_.z]}),d=!0;break}}if(d)continue;const f=[],u=r.pos[1]+r.dir[1]*n;for(const m of i){if(m.tank&&m.tank.id===r.owner||m.bounds&&!g1(r.pos[0],r.pos[1],r.pos[2],l,u,c,m.bounds))continue;let _,g;if(m.structure)_=[r.pos[0]-m.structure.x,r.pos[1],r.pos[2]-m.structure.z],g=r.dir;else{const h=m.part==="turret"?mm:vl;_=h(m.tank,r.pos),g=Zm(h(m.tank,to(r.pos,r.dir)),_)}for(const h of So(m.g,_,g,n))f.push({t:h.t,ctx:m,cell:h.cell})}if(f.sort((m,_)=>m.t-_.t),o!==1/0&&a&&(!f.length||o<=f[0].t)&&a){r.pos=to(r.pos,Oa(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,t.events.push({kind:"shellImpact",pos:[...r.pos]});continue}for(const m of f){if(!r.alive||a&&_s(t,a)&&m.t>=o)break;const _=Gt(m.ctx.g,m.cell[0],m.cell[1],m.cell[2]);if(!_)continue;const g=Io(m.ctx,m.cell);if(m.ctx.tank&&(t.lastHitBy.set(m.ctx.tank.id,r.owner),t.lastHitSource.set(m.ctx.tank.id,"shell")),m.ctx.structure?.indestructible){r.alive=!1,t.events.push({kind:"shellImpact",pos:g});break}const h=PE[_.type];if(r.budget<h){zo(t,m.ctx,m.cell,1,e,r.owner),r.alive=!1,t.events.push({kind:"shellImpact",pos:g});break}r.budget-=h,vd(t,m.ctx,m.cell,e,r.owner)}if(r.alive){if(o!==1/0&&a&&_s(t,a)&&o<n){r.pos=to(r.pos,Oa(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,t.events.push({kind:"shellImpact",pos:[...r.pos]});continue}r.pos=to(r.pos,Oa(r.dir,n)),r.pos[1]<0?(r.alive=!1,t.events.push({kind:"shellImpact",pos:[r.pos[0],0,r.pos[2]]})):(Math.abs(r.pos[0])>t.arenaHalf||Math.abs(r.pos[2])>t.arenaHalf)&&(r.alive=!1)}}let s=0;for(const r of t.shells)r.alive&&(t.shells[s++]=r);t.shells.length=s}function M1(t,e){const n=_d(t);for(;t.pendingExplosions.length;){const i=t.pendingExplosions.shift();t.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of n)if(!(s.tank&&!s.tank.alive)){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Gt(s.g,a,o,r))continue;const l=[a,o,r];_1(Io(s,l),i.pos)<=i.radius&&zo(t,s,l,i.damage,e,i.by??null,i.source)}}}}function co(t,e,n,i){if(!n.length)return;const s=n.map(a=>Io(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:t.nextId++,pos:r,vel:[(t.rng.next()-.5)*3,2+t.rng.next()*2,(t.rng.next()-.5)*3],angle:0,spin:(t.rng.next()-.5)*6,settleTick:t.tick+CE,cells:n.map((a,l)=>({off:Zm(s[l],r),type:i[l]??"hull"}))};t.chunks.push(o),t.events.push({kind:"chunkDetached",id:o.id})}function S1(t,e){const n=new Set,i=_d(t);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),n.has(s))continue;n.add(s);const o=r.structure?"structure":r.part,a=[],l=vm(s,o);if(l.length===0){const c=Ua(s,[],a,ka);if(co(t,r,c,a),r.tank&&r.part==="hull"){r.tank.alive=!1;const d=t.lastHitBy.get(r.tank.id)??null,f=d===null?void 0:t.tanks.find(p=>p.id===d);if(t.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:d,cause:"core",source:t.lastHitSource.get(r.tank.id)??"shell"}),t.mode==="tdm"&&f&&f.team!==r.tank.team&&(t.teamScores[f.team]+=1),d!==null&&il(t,d)&&f&&c1(t,f,r.tank)&&(t0(t,d),!r.tank.human)){const p=t.brains.get(r.tank.id);bu(t,d,p?.kind==="super"?lo.super:lo.slow)}r.tank.human?i0(t,r.tank):n0(t,r.tank);const u=i.find(p=>p.tank===r.tank&&p.part==="turret");if(u&&!n.has(u.g)){n.add(u.g);const p=[],m=Ua(u.g,[],p,ka);co(t,u,m,p)}}}else{const c=Ua(s,l,a,ka);c.length&&co(t,r,c,a)}}}function y1(t,e){for(const n of t.tanks)if(n.alive){if(n.selfDestructTick===null){if(ud(n.turret,"gun")>0)continue;n.selfDestructTick=t.tick+Rm,t.events.push({kind:"selfDestructArmed",id:n.id,pos:[n.x,1,n.z],seconds:10});continue}if(!(t.tick<n.selfDestructTick)){t.pendingExplosions.push({pos:[n.x,.6,n.z],radius:NE,damage:HE,source:"selfDestruct"});for(const[i,s]of[[n.hull,"hull"],[n.turret,"turret"]]){const r={g:i,tank:n,part:s},o=[],a=Ua(i,[],o,ka);co(t,r,a,o),e.set(i,r)}n.alive=!1,t.events.push({kind:"tankKilled",id:n.id,pos:[n.x,1,n.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),n.human?i0(t,n):n0(t,n)}}}function E1(t){let e=0,n=!1;for(let i=0;i<t.chunks.length;i++){const s=t.chunks[i];if(s.vel[1]-=9.8*rn,s.pos=to(s.pos,Oa(s.vel,rn)),s.angle+=s.spin*rn,s.pos[1]>.2&&t.tick<s.settleTick){t.chunks[e++]=s;continue}n=!0;for(const r of s.cells)t.rubble.push({x:s.pos[0]+r.off[0],z:s.pos[2]+r.off[2],type:r.type,born:t.tick})}if(n){for(t.chunks.length=e;t.rubble.length>Tm;)t.rubble.shift();t.rubbleRev++,t.events.push({kind:"rubbleChanged"})}}function jm(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="mines"||n.charges<=0||t.tick<n.cooldownUntil||t.mines.filter(s=>s.owner>=0).length>=12)return;n.charges--,n.cooldownUntil=t.tick+om;const i=2.6;t.mines.push({id:t.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:t.tick+Ay,untilTick:t.tick+Ry,armed:!1})}function T1(t){if(t.tick%60===0)for(const e of t.tanks){if(e.human||!e.alive)continue;const n=t.abilities.get(e.id);if(!n||n.charges<=0||t.tick<n.cooldownUntil||n.id!=="mines"&&n.id!=="caltrops"&&n.id!=="scanner"&&n.id!=="shield")continue;const i=t.brains.get(e.id);if(!i)continue;if(n.id==="scanner"){if(t.structures.some(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||t.tick%600!==0)continue;Qm(t,e);continue}if(i.targetId===null)continue;const s=t.tanks.find(l=>l.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=t.threats.get(e.id),a=o!==void 0&&t.tick-o.tick<120;if(n.id==="shield"){if(!a&&i.mode!=="engage")continue;e0(t,e)}else if(n.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;Jm(t,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;jm(t,e)}}}function Jm(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="caltrops"||n.charges<=0||t.tick<n.cooldownUntil||t.caltrops.length>=10)return;n.charges--,n.cooldownUntil=t.tick+cm;const i=4.2;t.caltrops.push({id:t.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:Py,untilTick:t.tick+Dy})}function Qm(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="scanner"||n.charges<=0||t.tick<n.cooldownUntil||t.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;n.charges--,n.cooldownUntil=t.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=Ot(t.nextId++,"beacon",r,o,e.id);a.untilTick=t.tick+ky,t.structures.push(a),t.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function e0(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="shield"||n.charges<=0||t.tick<n.cooldownUntil)return;n.charges--,n.cooldownUntil=t.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*Yf)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*Yf)),o=Gy/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+l)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-l));t.fences.push({id:t.nextId++,ax:c,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:Vy,owner:e.id,kind:"shield",charges:Oy,untilTick:t.tick+By})}function ga(t,e,n){const i=Ym(t,e);if(!i||i[n])return;const s=qm(t,e);s===UT[n]&&(n==="artillery"&&t.artilleryUsed||(i[n]=!0,t.events.push({kind:"powerupEarned",powerup:n,streak:s,owner:e})))}function t0(t,e){const n=t.players.get(e);n&&(n.kills++,Km(t,e,qm(t,e)+1),ga(t,e,"missile"),ga(t,e,"supertank"),ga(t,e,"bomber"),ga(t,e,"artillery"))}function n0(t,e){e.team<0||e.team>1||e.stationary||t.brains.get(e.id)?.kind==="slow"&&(t.aiDeaths[e.team]++,t.aiRespawnTick[e.team]=Math.max(t.aiRespawnTick[e.team],t.tick+vu(t.aiDeaths[e.team])))}function i0(t,e){const n=t.players.get(e.id);if(!n)return;if(n.deaths++,Km(t,e.id,0),sl(t,e.id,null),$m(t,e.id,0),t.mode==="tdm"||t.multiplayer){Au(t,e.id,t.tick+vu(n.deaths));return}const i=d1(t,e.id)-1;f1(t,e.id,i),i<=0?t.phase="over":Au(t,e.id,t.tick+vu(n.deaths))}function b1(t,e,n){const i=Ym(t,e.id);if(!i||!i[n]||!e.alive)return!1;if(n==="artillery")return t.artilleryUsed||Fa(t,e.id)?!1:(t.artilleryUsed=!0,i.artillery=!1,sl(t,e.id,{x:e.x,z:e.z}),t.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=t.tanks.filter(o=>o.alive&&o.id!==e.id&&(t.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(n==="missile"){if(!r)return!1;md(t,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(n==="supertank"){const o=fd(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=t.tanks.findIndex(l=>l.id===e.id);a>=0&&(t.tanks[a]=o),t.abilities.set(e.id,br(t.abilities.get(e.id)?.id??"mines"))}else{if(t.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),l=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));t.bomber={id:t.nextId++,pos:[a,22,l],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:t.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:t.tick+1500}}return i[n]=!1,t.events.push({kind:"powerupUsed",powerup:n,owner:e.id}),!0}function A1(t,e,n,i){const s=t.arenaHalf-(xs+yo),r=Math.max(-s,Math.min(s,n)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<dc;a++){const l=a/dc*Math.PI*2,c=r+Math.sin(l)*xs,d=o+Math.cos(l)*xs;t.telegraphs.push({x:c,z:d,impactTick:t.tick+$f+a*Zf,radius:yo,kind:"artillery",ownerId:e}),t.events.push({kind:"bombTelegraph",pos:[c,0,d]})}$m(t,e,t.tick+$f+Zf*(dc-1)+30),t.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function R1(t,e){if(!t.caltrops.length)return;const n=t.tick%30===0;for(const s of t.caltrops){if(t.tick>=s.untilTick)continue;const r=t.tanks.find(o=>o.id===s.owner);for(const o of t.tanks){if(!o.alive||Math.hypot(o.x-s.x,o.z-s.z)>s.radius||t.mode==="tdm"&&r&&o.team===r.team||(o.speed*=zy,!n))continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let d=0;d<o.hull.size.x;d++)Gt(o.hull,d,c,l)?.type==="tread"&&a.push([d,c,l]);if(a.length)for(let l=0;l<Iy&&a.length;l++){const c=a.splice(Math.floor(t.rng.next()*a.length),1)[0];zo(t,{g:o.hull,tank:o,part:"hull"},c,Ly,e,s.owner<0?null:s.owner,"caltrops")}}}let i=0;for(const s of t.caltrops)t.tick<s.untilTick&&(t.caltrops[i++]=s);t.caltrops.length=i}function C1(t){let e=0;for(const n of t.mines){if(t.tick>=n.untilTick)continue;!n.armed&&t.tick>=n.armedTick&&(n.armed=!0);let i=!1;if(n.armed){const s=t.tanks.find(r=>r.id===n.owner);for(const r of t.tanks)if(!(!r.alive||r.id===n.owner||!ls(t,r))&&!(t.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-n.x,r.z-n.z)<=Cy){i=!0;break}}i?t.pendingExplosions.push({pos:[n.x,.4,n.z],radius:am,damage:lm,source:"mine",by:n.owner<0?null:n.owner}):t.mines[e++]=n}t.mines.length=e}function w1(t){let e=0;for(const n of[t.hull,t.turret])for(const i of n.cells){if(e>=hc)break;if(!i)continue;const s=_l[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<hc){const n=[[t.hull,t.hullBlueprint],[t.turret,t.turretBlueprint]];for(const[i,s]of n)for(let r=0;r<i.cells.length&&e<hc;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(t.systems=void 0)}function P1(t){if(t.tick%30===0)for(const e of t.bases)for(const n of t.tanks)!n.alive||n.team!==e.team||fr(t,n)||Math.hypot(n.x-e.repairX,n.z-e.repairZ)>e.repairRadius||w1(n);for(const e of t.bases){const n=t.captures.find(o=>o.baseTeam===e.team);if(!n||n.stage>=e.stages.length)continue;const i=e.stages[n.stage];let s=0,r=0;for(const o of t.tanks)o.alive&&(fr(t,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(n.attackers=s,n.defenders=r,s>0&&r===0?n.progress+=rn/Sh*(1+.7*(s-1)):r>0&&(n.progress-=rn/(Sh*2)),n.progress=Math.max(0,Math.min(1,n.progress)),n.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(n.stage+=1,n.progress=0,t.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:n.stage,stages:e.stages.length}),n.stage>=e.stages.length&&(t.matchWinner=o,t.phase="over",t.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):n.progress=0}}}function D1(t,e){const n=t.droneShots;let i=0;for(let r=0;r<n.length;r++){const o=n[r];if(o.life-=1,o.pos[0]+=o.dir[0]*o.speed/60,o.pos[1]+=o.dir[1]*o.speed/60,o.pos[2]+=o.dir[2]*o.speed/60,o.life<=0)continue;let a=!1;for(const l of t.tanks){if(!l.alive||l.team===o.team||fr(t,l)||Math.hypot(l.x-o.pos[0],1-o.pos[1],l.z-o.pos[2])>1.8)continue;const c={g:l.hull,tank:l,part:"hull"},d=[];for(let f=0;f<l.hull.size.z;f++)for(let u=0;u<l.hull.size.y;u++)for(let p=0;p<l.hull.size.x;p++)Gt(l.hull,p,u,f)&&d.push([p,u,f]);if(d.length){const f=d[Math.floor(t.rng.next()*d.length)];zo(t,c,f,2,e,null,"drone")}t.events.push({kind:"explosion",pos:[...o.pos],radius:.5,damage:0,source:"airburst"}),a=!0;break}a||(n[i++]=o)}n.length=i;for(const r of t.drones)if(r.alive){for(const o of t.shells)if(o.alive&&!(Math.hypot(o.pos[0]-r.x,o.pos[1]-r.y,o.pos[2]-r.z)>2.4)){if(o.alive=!1,r.hp-=1,r.hp<=0){r.alive=!1;const a=t.tanks.find(l=>l.id===o.owner);a&&a.team!==r.team&&(t.teamScores[a.team]+=1),o.owner!==void 0&&il(t,o.owner)&&a&&a.team!==r.team&&t0(t,o.owner),t.events.push({kind:"droneKilled",id:r.id,team:r.team,by:o.owner,pos:[r.x,r.y,r.z]}),t.events.push({kind:"explosion",pos:[r.x,r.y,r.z],radius:2,damage:0,source:"airburst"})}break}}for(const r of t.drones){if(!r.alive)continue;const o=t.bases.find(M=>M.team===r.baseTeam),a=t.captures.find(M=>M.baseTeam===r.baseTeam);if(!o||!a)continue;if(!r.active){if(a.stage<r.stage||!o.stages[r.stage]||!t.tanks.some(A=>A.alive&&A.team!==r.baseTeam&&!fr(t,A)&&Math.hypot(A.x-o.x,A.z-o.z)<=62))continue;r.active=!0,r.cooldown=t.tick+30,t.events.push({kind:"droneLaunched",id:r.id,team:r.team,pos:[r.x,r.y,r.z]})}let l=null,c=25;for(const M of t.tanks){if(!M.alive||M.team===r.baseTeam||!ls(t,M)||fr(t,M))continue;const v=Math.hypot(M.x-r.x,M.z-r.z);v>=c||Es(t,[r.x,r.y,r.z],[M.x,1.2,M.z])&&(c=v,l=M)}r.targetId=l?.id??null,r.angle+=r.orbitDir*.45/60;const d=o.stages[Math.min(r.stage,o.stages.length-1)],f=l??d,u=l?26:16,p=f.x+Math.sin(r.angle)*u,m=f.z+Math.cos(r.angle)*u,_=p-r.x,g=m-r.z,h=Math.hypot(_,g),S=Math.min(h,14/60);if(h>1e-6&&(r.dirX=_/h,r.dirZ=g/h,r.x+=r.dirX*S,r.z+=r.dirZ*S),r.x=Math.max(-190,Math.min(190,r.x)),r.z=Math.max(-190,Math.min(190,r.z)),r.y+=((l?9:8)-r.y)*.05,l&&t.tick>=r.cooldown&&c<=25){const M=Math.hypot(l.x-r.x,1.2-r.y,l.z-r.z)||1;t.droneShots.push({id:t.nextId++,droneId:r.id,team:r.team,pos:[r.x,r.y,r.z],dir:[(l.x-r.x)/M,(1.2-r.y)/M,(l.z-r.z)/M],speed:60,life:90}),r.cooldown=t.tick+90+Math.floor(t.rng.next()*60)}}let s=0;for(const r of t.drones)r.alive&&(t.drones[s++]=r);t.drones.length=s}function s0(t){return t.kind==="baseWallX"||t.kind==="baseWallZ"}function Ah(t){return Math.max(t.hull.size.x,t.hull.size.z)*pe*.45}function L1(t){for(let e=0;e<t.tanks.length;e++){const n=t.tanks[e];if(n.alive)for(let i=e+1;i<t.tanks.length;i++){const s=t.tanks[i];if(!s.alive||n.stationary&&s.stationary)continue;const r=Ah(n),o=Ah(s),a=r+o;let l=s.x-n.x,c=s.z-n.z,d=Math.hypot(l,c);if(d>=a)continue;if(d<1e-5){const g=(n.id*37+s.id*91)%360*(Math.PI/180);l=Math.sin(g),c=Math.cos(g),d=1}const f=l/d,u=c/d,p=a-d,m=n.stationary?0:s.stationary?1:.5,_=s.stationary?0:n.stationary?1:.5;n.x=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,n.x-f*p*m)),n.z=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,n.z-u*p*m)),s.x=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,s.x+f*p*_)),s.z=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,s.z+u*p*_))}}}function I1(t,e){const n=e.hull.size.x*pe/2,i=e.hull.size.z*pe/2,s=Math.hypot(n,i)*.9,r=pe/2,o=e.hull.size.y*pe,a=Math.sin(e.heading),l=Math.cos(e.heading);for(let c=0;c<6;c++){let d=0,f=0,u=0;for(const m of t.structures){if(!s0(m)&&!m.indestructible||!m.grid.cells.some(A=>A))continue;const _=m.grid.size.x*pe/2,g=m.grid.size.z*pe/2;if(e.x<m.x-_-s||e.x>m.x+_+s||e.z<m.z-g-s||e.z>m.z+g+s)continue;const h=Math.max(0,Math.floor((e.x-s-m.x)/pe+m.grid.size.x/2)),S=Math.min(m.grid.size.x-1,Math.floor((e.x+s-m.x)/pe+m.grid.size.x/2)),M=Math.max(0,Math.floor((e.z-s-m.z)/pe+m.grid.size.z/2)),v=Math.min(m.grid.size.z-1,Math.floor((e.z+s-m.z)/pe+m.grid.size.z/2));for(let A=M;A<=v;A++)for(let R=h;R<=S;R++){let D=!1;for(let L=0;L<m.grid.size.y&&L*pe<o;L++)if(Gt(m.grid,R,L,A)){D=!0;break}if(!D)continue;const I=m.x+(R-m.grid.size.x/2+.5)*pe,T=m.z+(A-m.grid.size.z/2+.5)*pe,E=Math.max(I-r,Math.min(e.x,I+r)),z=Math.max(T-r,Math.min(e.z,T+r)),O=e.x-E,Y=e.z-z,q=Math.hypot(O,Y);if(q>=s)continue;let J,K,U;if(q>1e-6)J=O/q,K=Y/q,U=s-q;else{const L=r+s-Math.abs(e.x-I),B=r+s-Math.abs(e.z-T);L<B?(J=e.x>=I?1:-1,K=0,U=L):(J=0,K=e.z>=T?1:-1,U=B)}U>d&&(d=U,f=J,u=K)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+l*u<-.995&&(e.speed*=.5)}}function r0(t,e=[]){if(t.events.length=0,t.phase==="over")return;t.tick+=1;const n=new Map;if(t.mode==="tdm")for(const s of t.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(t.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:t.tick}),t.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(t.phase==="play")for(let s=0;s<t.tanks.length;s++){const r=t.tanks[s];if(!r.human||r.alive)continue;const o=h1(t,r.id);if(o<=0||t.tick<o)continue;const a=e[r.id];if(t.mode!=="tdm"&&!a?.firePressed)continue;let l,c,d;if(t.mode==="tdm"){const u=Dm(t,r.team);l=u.x,c=u.z,d=u.heading}else if(t.ffaEdgeSpawns){const u=Im(t);l=u.x,c=u.z,d=u.heading}else{const u=t.rng.next()*Math.PI*2;l=Math.sin(u)*120,c=Math.cos(u)*120,d=t.rng.next()*Math.PI*2}const f=er(r.id,l,c,d,r.team,!0);f.spawnTick=t.tick,t.tanks[s]=f,t.abilities.set(r.id,br(t.abilities.get(r.id)?.id??"mines")),Au(t,r.id,0)}if(t.mode==="tdm")for(const s of t.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=t.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=t.tick+90)}for(const s of t.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=t.bomber?.playerControlled===!0&&t.bomber.owner===s.id,a=Fa(t,s.id)!==null||t.tick<Eh(t,s.id);r?.powerup&&!o&&!a&&b1(t,s,r.powerup)}for(const s of t.tanks){if(!s.human)continue;const r=Fa(t,s.id);if(!r)continue;const o=e[s.id]??Ni();if(!s.alive||o.artilleryCancel){sl(t,s.id,null);continue}if(o.artilleryAim){const a=t.arenaHalf-(xs+yo);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(A1(t,s.id,r.x,r.z),sl(t,s.id,null))}const i=t.bomber?.playerControlled===!0?t.bomber.owner:void 0;t.bomberCommand=i!==void 0?e[i]??Ni():null;for(let s=0;s<t.tanks.length;s++){const r=t.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&t.tick<r.warmupUntil)continue;const o=t.brains.get(r.id),a=t.bomber?.playerControlled===!0&&t.bomber.owner===r.id,l=Fa(t,r.id)!==null||t.tick<Eh(t,r.id),c=r.human?a||l?Ni():e[r.id]??Ni():o?km(t,o,r):Ni();if(r.human&&c.selfDestruct&&r.selfDestructTick===null&&el(r).drive<=0&&(r.selfDestructTick=t.tick+Rm,t.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),c.deployPressed){const d=t.abilities.get(r.id);d?.id==="caltrops"?Jm(t,r):d?.id==="scanner"?Qm(t,r):d?.id==="shield"?e0(t,r):jm(t,r)}if(gm(r,c,rn,t.arenaHalf),r.cooldown=Math.max(0,r.cooldown-rn),c.fire&&r.cooldown===0&&vm(r.turret,"turret").length>0){const d=c.aimDir??_u(r),f=zr(r,[0,pe,r.turret.size.z/2*pe+.15]);t.shells.push({id:t.nextId++,owner:r.id,pos:f,dir:d,budget:AE,alive:!0,spawnedTick:t.tick});const u=t.brains.get(r.id)?.kind,p=u?Gi[u].cooldown:null,m=Jy(el(r).weapon);r.cooldown=(p?p[0]+t.rng.next()*(p[1]-p[0]):Sm)*m*r.stats.fireRateMul,t.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if(v1(t,n),CT(t),xT(t),$T(t),T1(t),C1(t),t.tick%600===0){for(const s of t.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){t.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}M1(t,n),L1(t);for(const s of t.tanks)s.alive&&I1(t,s);for(const s of t.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*pe/2,o=s.hull.size.z*pe/2,a=Math.hypot(r,o)+pe,l=s.hull.size.y*pe;for(const c of t.structures){if(s0(c)||c.indestructible)continue;const d=c.grid.size.x*pe/2+a,f=c.grid.size.z*pe/2+a;if(Math.abs(s.x-c.x)>d||Math.abs(s.z-c.z)>f)continue;const u=s.x-c.x,p=s.z-c.z,m=Math.max(0,Math.floor((u-a)/pe+c.grid.size.x/2)),_=Math.min(c.grid.size.x-1,Math.ceil((u+a)/pe+c.grid.size.x/2)),g=Math.max(0,Math.floor((p-a)/pe+c.grid.size.z/2)),h=Math.min(c.grid.size.z-1,Math.ceil((p+a)/pe+c.grid.size.z/2)),S=[];for(let R=g;R<=h;R++)for(let D=m;D<=_;D++)for(let I=0;I<c.grid.size.y&&!(I*pe>=l);I++){if(!Gt(c.grid,D,I,R))continue;const T=c.x+(D-c.grid.size.x/2+.5)*pe,E=c.z+(R-c.grid.size.z/2+.5)*pe,z=vl(s,[T,0,E]);Math.abs(z[0])<=r+pe*.5&&Math.abs(z[2])<=o+pe*.5&&S.push([D,I,R])}if(!S.length)continue;const M={g:c.grid,structure:c},v=[],A=[];for(const R of S){const D=Gt(c.grid,R[0],R[1],R[2]);D?.type==="ammo"?t.pendingExplosions.push({pos:Io(M,R),radius:ym,damage:Em,source:"ammo",by:s.id}):(A.push(R),v.push(D?.type??"hull")),ys(c.grid,R[0],R[1],R[2],null)}n.set(c.grid,M),co(t,M,A,v),s.speed*=.85}for(const c of t.fences){if(!_s(t,c)||c.owner===s.id||c.passTeam!==void 0&&s.team===c.passTeam)continue;const d=KE(c,s.x,s.z,s.hull.size.z*pe/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(t.tick%30===0){for(const r of t.lavaPools)if(!(t.tick>=r.untilTick))for(const o of t.tanks){if(!o.alive||Math.hypot(o.x-r.x,o.z-r.z)>r.radius)continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let d=0;d<o.hull.size.x;d++)Gt(o.hull,d,c,l)&&a.push([d,c,l]);if(a.length)for(let l=0;l<kE&&a.length;l++){const c=a.splice(Math.floor(t.rng.next()*a.length),1)[0];zo(t,{g:o.hull,tank:o,part:"hull"},c,UE,n,null,"volcano")}}let s=0;for(const r of t.lavaPools)t.tick<r.untilTick&&(t.lavaPools[s++]=r);t.lavaPools.length=s}R1(t,n),D1(t,n),S1(t,n),y1(t,n),E1(t),Pm(t),t.mode==="tdm"&&P1(t);for(const s of t.events)s.kind==="blockDestroyed"&&s.by!==null&&il(t,s.by)?bu(t,s.by,lo.block):s.kind==="kill"&&s.by!==null&&il(t,s.by)&&bu(t,s.by,s.what==="bomber"?lo.bomber:lo.missile);for(const s of t.tanks)if(s.human)for(;u1(t,s.id)>=yh(t,s.id);){const r=t.players.get(s.id);r&&r.lives++,s.id===0&&t.lives++,p1(t,s.id,yh(t,s.id)+1e4)}for(;t.rubble.length>Tm;)t.rubble.shift(),t.rubbleRev++;t.phase==="play"&&t.tick>=t.matchTicks&&(t.phase="over",t.events.push({kind:"matchEnd"}))}const z1=5;function U1(t){const e=t.toUpperCase();let n=2166136261;for(let i=0;i<e.length;i++)n^=e.charCodeAt(i),n=Math.imul(n,16777619);return n>>>0||42}const HA=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],k1=["missile","supertank","bomber","artillery"];function xa(t){return typeof t!="number"||!Number.isFinite(t)?0:Math.max(-1,Math.min(1,t))}function Qi(t){return t===!0}function FA(t){const e=k1.includes(t.powerup)?t.powerup:void 0,n=t.artilleryAim,i=n&&Number.isFinite(n.x)&&Number.isFinite(n.z)?{x:n.x,z:n.z}:void 0,s=t.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:xa(t.throttle),turn:xa(t.turn),turretYaw:xa(t.turretYaw),gunPitch:xa(t.gunPitch),fire:Qi(t.fire),firePressed:Qi(t.firePressed),deploy:Qi(t.deploy),deployPressed:Qi(t.deployPressed),selfDestruct:Qi(t.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:Qi(t.artilleryFire),artilleryCancel:Qi(t.artilleryCancel),aiOrder:t.aiOrder==="follow"||t.aiOrder==="capture"||t.aiOrder==="defend"?t.aiOrder:void 0,aimDir:r}}const N1=t=>{const e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]};class H1{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,n=0){this.spawnVolley(e,n)}update(e,n=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(n,i),this.recent=s,s}spawnVolley(e,n){const i=2+Math.floor(e()*2),s=n+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(c)*d,160+e()*80,Math.cos(c)*d],u=N1([f[0]-l[0],f[1]-l[1],f[2]-l[2]]),p=85+e()*35;this.shells.push({pos:l,dir:u,speed:p,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const F1=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function Md(t,e,n="cells",i=!1){const s=[],r=new Map,o=pe,a=h=>(h-t.size.x/2)*o,l=h=>h*o,c=h=>(h-t.size.z/2)*o,d=(h,S,M,v)=>[a(S+h[0]),l(M+h[1]),c(v+h[2])],f=128,u=f*f*f,p=(h,S,M)=>(h*f+S)*f+M;for(let h=e.z0;h<=e.z1;h++)for(let S=e.y0;S<=e.y1;S++)for(let M=e.x0;M<=e.x1;M++)if(Gt(t,M,S,h))for(const{d:v,corners:A}of F1){if(Gt(t,M+v[0],S+v[1],h+v[2]))continue;const R=A.map(D=>d(D,M,S,h));if(!i)for(const D of[0,1,2,0,2,3])s.push(...R[D]);for(let D=0;D<4;D++){const I=A[D],T=A[(D+1)%4];if(n==="silhouette"){const B=I[0]!==T[0]?0:I[1]!==T[1]?1:2,W=v[0]!==0?0:v[1]!==0?1:2,ie=3-B-W,me=[0,0,0];if(me[ie]=I[ie]===1?1:-1,Gt(t,M+me[0],S+me[1],h+me[2])&&!Gt(t,M+me[0]+v[0],S+me[1]+v[1],h+me[2]+v[2]))continue}const E=M+I[0],z=S+I[1],O=h+I[2],Y=M+T[0],q=S+T[1],J=h+T[2],K=p(E,z,O),U=p(Y,q,J),L=K<U?K*u+U:U*u+K;r.has(L)||r.set(L,[a(E),l(z),c(O),a(Y),l(q),c(J)])}}const m=new pt;m.setAttribute("position",new ct(s,3));const _=[];for(const h of r.values())_.push(...h);const g=new pt;return g.setAttribute("position",new ct(_,3)),{faces:m,edges:g}}function Sd(t,e="cells",n=!1){return Md(t,{x0:0,y0:0,z0:0,x1:t.size.x-1,y1:t.size.y-1,z1:t.size.z-1},e,n)}const uo=[200,140,90,50,30],O1=uo[0],B1=4e3;function G1(t,e){const n=uo.indexOf(t),i=n<0?0:n,s=Math.max(0,Math.min(uo.length-1,i+(e?1:-1)));return uo[s]}function V1(t,e,n,i=200,s=38){const r=Math.cos(n),o=Math.sin(n);let a=(-t*r+e*o)*(s/i),l=-(t*o+e*r)*(s/i);const c=Math.hypot(a,l),d=c>s;return d&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:d}}function Rh(t,e){return{x:Math.sin(t)*e,y:-Math.cos(t)*e}}function yd(t,e){return t+e}function Li(t,e=0){return e-t}function W1(t,e,n=1200){const i=t-e;return i>=0&&i<n?i/n:null}function X1(t,e,n){return n-Math.atan2(t,e)}const zn=58,o0=12,Ch=o0+zn*2+18,Y1=62,wh=[16729139,16723245,13840175,12986408,12000284];function q1(t,e=255,n=!1){return"#"+(n?16723245:wh[Math.abs(t)%wh.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function K1(t){return t>1?`MISSILE LOCK ×${t}`:"MISSILE LOCK"}function $1(t){return .35+.65*(.5+.5*Math.sin(t/120))}function Z1(t,e){return t&&e>0}function j1(){const t=document.createElement("canvas");t.id="hud",document.body.append(t);const e=t.getContext("2d"),n=document.createElement("div");n.id="alerts",document.body.append(n);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{t.width=window.innerWidth,t.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(l){const c=document.createElement("div");for(c.className="alert",c.textContent=l,n.append(c),setTimeout(()=>c.remove(),4200);n.children.length>3;)n.firstChild?.remove()}function o(l,c,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(l+Math.sin(d)*f,c-Math.cos(d)*f),e.lineTo(l+Math.sin(d+2.55)*f*.75,c-Math.cos(d+2.55)*f*.75),e.lineTo(l+Math.sin(d-2.55)*f*.75,c-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(l){const c=t.width,d=t.height;e.clearRect(0,0,c,d);const f=l.palette,u=f.hud,p=yd(l.heading,l.turretYaw);l.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",c/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",c/2,60),e.shadowBlur=0,e.textAlign="left");const m=c/2,_=o0+zn;e.save(),e.beginPath(),e.arc(m,_,zn+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(m,_,zn,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(m,_,zn*30/l.radarRange,0,Math.PI*2),e.stroke();const g=Li(p,p),h=Rh(g,zn);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(m,_),e.lineTo(m+h.x,_+h.y),e.stroke();const S=(U,L)=>{const B=V1(U-l.x,L-l.z,p,l.radarRange,zn-3);return{x:m+B.x,y:_+B.y}},M=l.team===0?"#39ff6b":"#ff4433",v=l.team===0?"#ff4433":"#39ff6b";if(l.storm){e.fillStyle=u+"66";for(let U=0;U<60;U++){const L=Math.random()*Math.PI*2,B=Math.random()*zn;e.fillRect(m+Math.sin(L)*B,_-Math.cos(L)*B,1.5,1.5)}}else{for(const U of l.bases){if(Math.hypot(U.x-l.x,U.z-l.z)>l.radarRange)continue;const L=S(U.x,U.z),B=U.team===l.team?M:v;e.fillStyle=B+"22",e.fillRect(L.x-4,L.y-4,8,8),e.strokeStyle=B+"cc",e.lineWidth=2,e.strokeRect(L.x-4,L.y-4,8,8)}for(const U of l.allies){const L=S(U.x,U.z),B=Li(U.heading,p),W=Li(U.heading+U.turretYaw,p);o(L.x,L.y,B,U.super?8.5:6,M),e.strokeStyle=M+"cc",e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(L.x+Math.sin(W)*11,L.y-Math.cos(W)*11),e.stroke()}if(l.known)for(const[U,L]of l.known){const B=S(L.x,L.z),W=l.tick-L.tick,ie=L.source==="gunfire"||L.source==="ping"?Math.max(0,1-W/180):1,me=Math.floor(ie*255),Re=l.superIds.has(U),Xe=l.contactColors.get(U),He=Xe!==void 0?`#${Xe.toString(16).padStart(6,"0")}${me.toString(16).padStart(2,"0")}`:q1(U,me,Re),Z=l.tankHeadings.get(U)??L.heading,ne=l.tankTurrets.get(U)??L.turretYaw??0;o(B.x,B.y,Li(Z,p),Re?8.5:6,He);const Me=Li(Z+ne,p);e.strokeStyle=He,e.beginPath(),e.moveTo(B.x,B.y),e.lineTo(B.x+Math.sin(Me)*11,B.y-Math.cos(Me)*11),e.stroke()}e.fillStyle="#35e0ff";for(const U of l.scanners){const L=S(U.x,U.z);e.beginPath(),e.moveTo(L.x,L.y-6),e.lineTo(L.x+6,L.y),e.lineTo(L.x,L.y+6),e.lineTo(L.x-6,L.y),e.closePath(),e.fill()}if(l.scanPulses.length){e.save(),e.beginPath(),e.arc(m,_,zn,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const U of l.scanPulses){const L=S(U.x,U.z),B=Math.max(0,Math.min(1,U.progress));e.strokeStyle=`rgba(53,224,255,${(1-B).toFixed(3)})`,e.beginPath(),e.arc(L.x,L.y,5+B*26,0,Math.PI*2),e.stroke()}e.restore()}for(const U of l.mineBlips){const L=S(U.x,U.z);e.fillStyle=U.armed?f.worldCss:f.worldCss+"55",e.fillRect(L.x-2.5,L.y-2.5,5,5)}for(const U of l.caltropBlips){const L=S(U.x,U.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(L.x-3,L.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const U of l.shieldLines){const L=S(U.ax,U.az),B=S(U.bx,U.bz);e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(B.x,B.y),e.stroke()}for(const U of l.missiles){const L=S(U.x,U.z),B=(U.targeted?7+Math.sin(l.tick*.4)*2:5)*U.scale,W=U.owned?f.worldCss:"#ff4433";o(L.x,L.y,Li(U.heading,p),B,W)}if(l.bomber&&l.bomberBlip){const U=S(l.bomber.x,l.bomber.z);o(U.x,U.y,Li(l.bomber.heading,p),8,l.bomberRun?f.worldCss:"#ff4433")}}if(l.threatBearing){const U=l.threatBearing.angle,L=zn-5,B=m+Math.sin(U)*L,W=_-Math.cos(U)*L,ie=Math.max(0,Math.min(1,l.threatBearing.progress)),me=ie<.55?1:Math.max(0,(1-ie)/.45),Re=11+Math.sin(l.now/110)*2;o(B,W,U,Re+4,`rgba(0,0,0,${(me*.75).toFixed(3)})`),o(B,W,U,Re,`rgba(255,204,0,${me.toFixed(3)})`)}o(m,_,Li(l.heading,p),8,f.worldCss);const A=Rh(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(m,_),e.lineTo(m+A.x,_+A.y),e.stroke(),e.font="13px monospace",e.textAlign="left",l.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(l.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(l.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(l.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${l.lives}`,12,52));const R=Math.floor(l.secondsLeft/60),D=Math.floor(l.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(R).padStart(2,"0")}:${String(D).padStart(2,"0")}`,m-zn-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(l.radarRange)}M`,m-zn-14,48),l.mode==="tdm"&&l.squadOrder&&(e.textAlign="left",e.fillStyle=M,e.fillText(`SQUAD · ${l.squadOrder==="follow"?"FOLLOW ME":l.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const I=l.mode==="tdm"?l.captures.filter(U=>U.progress>0||U.attackers>0):[];if(I.length){e.font="bold 11px monospace",e.textAlign="center";let U=Ch;for(const L of I){const B=L.baseTeam===l.team,W=L.attackers>0&&L.defenders>0,ie=W?"#ffaa33":B?v:M,me=B?W?"BASE CONTESTED":"BASE UNDER ATTACK":W?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=ie,e.fillText(`${me} · STAGE ${Math.min(L.stage+1,3)}/3 · ${Math.round(L.progress*100)}%`,c/2,U),e.fillStyle=ie+"33",e.fillRect(c/2-120,U+5,240,5),e.fillStyle=ie,e.fillRect(c/2-120,U+5,240*L.progress,5),U+=24}e.textAlign="left"}const T=`${Ch+I.length*24+8}px`;if(n.style.top!==T&&(n.style.top=T),l.alive&&!l.bomberRun){const U=c/2,L=d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(U-10,L),e.lineTo(U-4,L),e.moveTo(U+4,L),e.lineTo(U+10,L),e.moveTo(U,L-10),e.lineTo(U,L-4),e.moveTo(U,L+4),e.lineTo(U,L+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(U,L,15,-Math.PI/2,-Math.PI/2+Math.PI*2*l.cooldownFrac),e.stroke();const B=L-l.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(U-6,B),e.lineTo(U+6,B),e.stroke(),l.threatBearing){const W=Math.max(0,Math.min(1,l.threatBearing.progress)),ie=W<.55?1:Math.max(0,(1-W)/.45),me=l.threatBearing.angle,Re=27,Xe=U+Math.sin(me)*Re,He=L-Math.cos(me)*Re,Z=U+Math.sin(me)*(Re-8),ne=L-Math.cos(me)*(Re-8),Me=Math.cos(me)*6,x=Math.sin(me)*6;e.strokeStyle=`rgba(0,0,0,${(ie*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(Z+Me,ne+x),e.lineTo(Xe,He),e.lineTo(Z-Me,ne-x),e.stroke(),e.strokeStyle=`rgba(255,204,0,${ie.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(Z+Me,ne+x),e.lineTo(Xe,He),e.lineTo(Z-Me,ne-x),e.stroke()}}if(l.deathcam){const U=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const L=e.measureText(l.deathcam).width;e.fillStyle=u+"20",e.fillRect(c/2-L/2-16,U-22,L+32,32),e.fillStyle=u,e.fillText(l.deathcam,c/2,U),e.textAlign="left"}if(l.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",c/2,d*.28),l.bomberSecondsLeft!==null){const U=Math.max(0,Math.ceil(l.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=U<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${U}s`,c/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",c/2,d*.28+38),e.textAlign="left"}if(l.alive&&l.missileLocks>0){const U=d*.82,L=$1(l.now),B=K1(l.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const W=e.measureText(B).width;e.fillStyle=u+Math.floor(L*32).toString(16).padStart(2,"0"),e.fillRect(c/2-W/2-16,U-22,W+32,32),e.strokeStyle=u+Math.floor(L*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(c/2-W/2-16,U-22,W+32,32),e.fillStyle=u+Math.floor(L*255).toString(16).padStart(2,"0"),e.fillText(B,c/2,U),e.textAlign="left"}if(l.alive&&Z1(l.pointDefense,l.missileLocks)){const U=.7+.3*(.5+.5*Math.sin(l.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(U*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",c/2,d*.82+30),e.textAlign="left"}const E=d*.68,z=U=>{e.font="bold 13px monospace",e.textAlign="center";const L=e.measureText(U).width;e.fillStyle=u+"18",e.fillRect(c/2-L/2-12,E-19,L+24,28),e.fillStyle=u,e.fillText(U,c/2,E),e.textAlign="left"};if(l.spectator?z(l.respawnReady?`SPECTATING ${l.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${l.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(l.spectator.secondsLeft)}s`):l.respawnReady&&z("PRESS SPACE TO RESPAWN"),l.alive&&!l.bomberRun&&l.status.drive<=0){const U=l.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==U&&(i.textContent=U),i.style.display="block"}else i.style.display="none";l.alive&&l.selfDestructSeconds!==null&&l.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`,c/2,d-96),e.textAlign="left");const Y=[["HULL",l.status.hull],["CORE",l.status.core],["DRIVE",l.status.drive],["WEAPON",l.status.weapon]],q=50,J=78,K=l.mobile?62:d-78;if(e.font="10px monospace",Y.forEach(([U,L],B)=>{const W=K+B*14;e.fillStyle=u+"cc",e.fillText(U,12,W+4),e.fillStyle=u+"22",e.fillRect(q,W-3,J,7),e.fillStyle=L<.35?u:f.worldCss,e.fillRect(q,W-3,J*L,7),e.strokeStyle=u+"77",e.strokeRect(q+.5,W-2.5,J-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(L*100)}%`,q+J+7,W+4)}),!l.mobile){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${l.streak}`,c-12,d-108);const U=[];if(l.powerups.missile&&U.push("1 MISSILE"),l.powerups.supertank&&U.push("2 SUPERTANK"),l.powerups.bomber&&U.push("3 BOMBER"),l.powerups.artillery&&U.push("4 ARTILLERY"),U.length&&(e.fillStyle="#ffaa33",e.fillText(U.join(" · "),c-12,d-94)),e.textAlign="left",l.ability){const L=l.ability.charges>0&&l.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=L?u:u+"77";const B=l.ability.charges<=0?" · EMPTY":l.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${l.ability.code} ×${l.ability.charges}${B}`,c-12,d-80),e.textAlign="left"}}l.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",c/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",l.killfeed.slice(-4).forEach((U,L)=>{const B=l.now-U.born,W=Math.max(0,1-B/6e3);e.fillStyle=u+Math.floor(W*220).toString(16).padStart(2,"0"),e.fillText(U.text,c-12,Y1+L*14)}),e.textAlign="left"}return{canvas:t,selfDestructButton:i,draw:a,alert:r}}function J1(t,e){return(t?1:0)-(e?1:0)}function Q1(t,e){return(t?1:0)-(e?1:0)}function Ph(t,e,n,i=3.2,s=9){const o=(e===0||t!==0&&Math.sign(e)!==Math.sign(t)?s:i)*Math.max(0,Math.min(n,.1));return t+Math.max(-o,Math.min(o,e-t))}const Mn=new Set;let Dh=!1,Lh=!1,Ih=!1,zh=!1,hr=!1,pr=!1,us=null,mr=null,El=!1;const Jt={throttle:0,turn:0,turretYaw:0,gunPitch:0};let rl=!1,ol=!1,Yr=0,qr=0;const eb=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyG","KeyH"]);function tb(t){const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||eb.has(t.code)&&(t.preventDefault(),Mn.add(t.code),t.repeat||(t.code==="Space"?hr=!0:t.code==="KeyE"?pr=!0:t.code==="Digit1"?us="missile":t.code==="Digit2"?us="supertank":t.code==="Digit3"?us="bomber":t.code==="Digit4"?us="artillery":t.code==="KeyB"?El=!0:t.code==="KeyF"?mr="follow":t.code==="KeyG"?mr="capture":t.code==="KeyH"&&(mr="defend")))}function nb(t){Mn.delete(t.code)}function ib(){Mn.clear(),Jt.throttle=0,Jt.turn=0,Jt.turretYaw=0,Jt.gunPitch=0,rl=!1,ol=!1}function _a(t){const e=n=>Math.max(-1,Math.min(1,n));t.throttle!==void 0&&(Jt.throttle=e(t.throttle)),t.turn!==void 0&&(Jt.turn=e(t.turn)),t.turretYaw!==void 0&&(Jt.turretYaw=e(t.turretYaw)),t.gunPitch!==void 0&&(Jt.gunPitch=e(t.gunPitch))}function va(t,e){t==="fire"?(e&&!rl&&(hr=!0),rl=e):(e&&!ol&&(pr=!0),ol=e)}function sb(){window.addEventListener("keydown",tb),window.addEventListener("keyup",nb),window.addEventListener("blur",ib)}function rb(){El=!0}function a0(t=1/60){const e=Ni();e.throttle=(Mn.has("KeyW")?1:0)-(Mn.has("KeyS")?1:0),e.turn=Q1(Mn.has("KeyA"),Mn.has("KeyD"));const n=J1(Mn.has("ArrowLeft"),Mn.has("ArrowRight")),i=(Mn.has("ArrowUp")?1:0)-(Mn.has("ArrowDown")?1:0);Yr=Ph(Yr,n,t),qr=Ph(qr,i,t),e.turretYaw=Yr,e.gunPitch=qr,(Jt.throttle!==0||Jt.turn!==0||Jt.turretYaw!==0||Jt.gunPitch!==0)&&(e.throttle=Jt.throttle,e.turn=Jt.turn,e.turretYaw=Jt.turretYaw,e.gunPitch=Jt.gunPitch,Yr=e.turretYaw,qr=e.gunPitch);const s=Mn.has("Space")||rl;s&&!Dh&&(hr=!0),Dh=s,e.fire=s;const r=Mn.has("KeyE")||ol;r&&!Lh&&(pr=!0),Lh=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const l=_=>Math.abs(_)>.15?_:0,c=l(a.axes[0]??0),d=l(a.axes[1]??0),f=l(a.axes[2]??0),u=l(a.axes[3]??0),p=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,m=!!a.buttons[2]?.pressed;if(p&&!Ih&&(hr=!0),m&&!zh&&(pr=!0),Ih=p,zh=m,c||d||f||u||p||m){e.throttle=-d,e.turn=-c,e.turretYaw=-f,e.gunPitch=-u,Yr=e.turretYaw,qr=e.gunPitch,e.fire=p,e.deploy=m;break}}return e.firePressed=hr,e.deployPressed=pr,us&&(e.powerup=us),El&&(e.selfDestruct=!0),mr&&(e.aiOrder=mr),e}function Eo(t){hr=!1,pr=!1,us=null,mr=null,El=!1,t&&(t.firePressed=!1,t.deployPressed=!1,t.powerup=void 0,t.selfDestruct=!1,t.aiOrder=void 0)}const qn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class ob{object;max;pos;col;p;cursor=0;constructor(e=1024,n=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new pt;i.setAttribute("position",new Cn(this.pos,3).setUsage(Hd)),i.setAttribute("color",new Cn(this.col,3).setUsage(Hd));const s=new Qu({vertexColors:!0,blending:po,depthWrite:!1,transparent:!0,fog:n});this.object=new Yp(i,s),this.object.frustumCulled=!1}spawn(e,n,i,s,r,o,a,l,c,d,f=.5,u=0,p=0,m=0){const _=this.cursor++%this.max*15,g=this.p;g[_]=e,g[_+1]=n,g[_+2]=i,g[_+3]=s,g[_+4]=r,g[_+5]=o,g[_+6]=a,g[_+7]=a,g[_+8]=f,g[_+9]=l,g[_+10]=c,g[_+11]=d,g[_+12]=u,g[_+13]=p,g[_+14]=m}update(e){const n=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(n[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}n[s+6]-=e,n[s]+=n[s+3]*e,n[s+1]+=n[s+4]*e,n[s+2]+=n[s+5]*e;let o=n[s+12],a=n[s+13],l=n[s+14];o===0&&a===0&&l===0&&(o=n[s+3],a=n[s+4],l=n[s+5]);const c=Math.hypot(o,a,l)||1,d=n[s+8]/c;this.pos[r]=n[s],this.pos[r+1]=n[s+1],this.pos[r+2]=n[s+2],this.pos[r+3]=n[s]-o*d,this.pos[r+4]=n[s+1]-a*d,this.pos[r+5]=n[s+2]-l*d;const f=Math.max(n[s+6],0)/n[s+7];this.col[r]=this.col[r+3]=n[s+9]*f,this.col[r+1]=this.col[r+4]=n[s+10]*f,this.col[r+2]=this.col[r+5]=n[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const Ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ab=new $p(-1,1,1,-1,0,1);class lb extends pt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const cb=new lb;class l0{constructor(e){this._mesh=new kt(cb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ab)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ru extends Uo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Er.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new l0(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Uh extends Uo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ub extends Uo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class db{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Ne);this._width=i.width,this._height=i.height,n=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ru(Ba),this.copyPass.material.blending=Si,this.clock=new Ix}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uh!==void 0&&(o instanceof Uh?i=!0:o instanceof ub&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class fb extends Uo{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ke}render(e,n,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const hb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rr extends Uo{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Rn(r,o,{type:yi});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Rn(r,o,{type:yi});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=hb;this.highPassUniforms=Er.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Er.clone(Ba.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,blending:po,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ke,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new l0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Rr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Rr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}}Rr.BlurDirectionX=new Ne(1,0);Rr.BlurDirectionY=new Ne(0,1);const pb={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ne(1/1024,1/512)}},vertexShader:`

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

		}`},mb={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new Ne(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function gb(t,e,n){const i=t.getDrawingBufferSize(new Ne),s=new Rn(i.x,i.y,{type:Zn,samples:8}),r=new db(t,s);r.addPass(new fb(e,n));const o=new Rr(new Ne(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Ru(pb);a.uniforms.resolution.value.set(1/i.x,1/i.y),r.addPass(a);const l=new Ru(mb);l.uniforms.uRes.value.set(i.x,i.y),r.addPass(l);let c=new df(i.x,i.y);return l.uniforms.tPrev.value=c,{composer:r,bloom:o,crt:l,render(d){l.uniforms.uTime.value=d,r.render(),t.copyFramebufferToTexture(c)},resize(d,f){r.setSize(d,f);const u=t.getDrawingBufferSize(new Ne);l.uniforms.uRes.value.set(u.x,u.y),a.uniforms.resolution.value.set(1/u.x,1/u.y),c.dispose(),c=new df(u.x,u.y),l.uniforms.tPrev.value=c}}}const kh=1931834,Ks=Math.PI*2;function xb(t){const e=(B,W)=>new Hx(400,80,B,W),n=new nd(900,32,16);n.setAttribute("color",new ct(new Float32Array(n.attributes.position.count*3),3));const i=new Fn({vertexColors:!0,side:ln,depthWrite:!1,depthTest:!1,fog:!1}),s=new kt(n,i);s.renderOrder=-100,s.frustumCulled=!1,t.add(s);const r=(B,W)=>{const ie=n.attributes.position,me=n.attributes.color,Re=new Ke(B),Xe=new Ke(W),He=new Ke;for(let Z=0;Z<ie.count;Z++){const ne=Math.max(0,Math.min(1,ie.getY(Z)/900));He.copy(Xe).lerp(Re,Math.pow(ne,.55)),me.setXYZ(Z,He.r,He.g,He.b)}me.needsUpdate=!0};r(198405,726800);const o=new Fn({color:593418}),a=new kt(new Do(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,t.add(a);const l=[],c=256;for(let B=0;B<c;B++){const W=B/c*Ks,ie=14+22*Math.abs(Math.sin(W*3.1))+12*Math.abs(Math.sin(W*7.3+1.7))+6*Math.sin(W*13.7);l.push(Math.sin(W)*620,ie,Math.cos(W)*620)}new pt().setAttribute("position",new ct(l,3));const f=[];for(let B=0;B<c;B++){const W=B*3,ie=(B+1)%c*3;f.push(l[W],l[W+1],l[W+2],l[ie],l[ie+1],l[ie+2])}const u=ht(kh,1.1,{fog:!1});t.add($t(f,u));const p=[];for(let B=0;B<c;B++){const W=B*3,ie=(B+1)%c*3;p.push(l[W],-2,l[W+2],l[ie],-2,l[ie+2],l[ie],l[ie+1],l[ie+2],l[W],-2,l[W+2],l[ie],l[ie+1],l[ie+2],l[W],l[W+1],l[W+2])}const m=new pt;m.setAttribute("position",new ct(p,3));const _=new Fn({color:1055251,side:on,fog:!1}),g=new kt(m,_);t.add(g);const h=.9,S=Math.sin(h)*620,M=Math.cos(h)*620,v=[[0,95],[22,64],[44,40],[64,24],[76,15]],A=10,R=[];for(const[B,W]of v)for(let ie=0;ie<A;ie++){const me=ie/A*Ks,Re=(ie+1)/A*Ks;R.push(S+Math.sin(me)*W,B,M+Math.cos(me)*W,S+Math.sin(Re)*W,B,M+Math.cos(Re)*W)}const D=[];for(let B=0;B<v.length-1;B++){const[W,ie]=v[B],[me,Re]=v[B+1];for(let Xe=0;Xe<A;Xe++){const He=Xe/A*Ks,Z=(Xe+1)/A*Ks,ne=[S+Math.sin(He)*ie,W,M+Math.cos(He)*ie],Me=[S+Math.sin(Z)*ie,W,M+Math.cos(Z)*ie],x=[S+Math.sin(Z)*Re,me,M+Math.cos(Z)*Re],P=[S+Math.sin(He)*Re,me,M+Math.cos(He)*Re];D.push(...ne,...Me,...x,...ne,...x,...P)}}for(let B=0;B<A;B++){const W=B/A*Ks;for(let ie=0;ie<v.length-1;ie++){const[me,Re]=v[ie],[Xe,He]=v[ie+1];R.push(S+Math.sin(W)*Re,me,M+Math.cos(W)*Re,S+Math.sin(W)*He,Xe,M+Math.cos(W)*He)}}const I=new pt;I.setAttribute("position",new ct(D,3));const T=new Fn({color:1445643,side:on,fog:!1});t.add(new kt(I,T));const E=ht(kh,1.2,{fog:!1});t.add($t(R,E));const z=new H(S,78,M),O=[],Y=-350,q=210,J=-520,K=14;for(let B=0;B<=40;B++){const W=Math.PI*.25+B/40*Math.PI*1.5;O.push(Y+Math.cos(W)*K,q+Math.sin(W)*K,J)}for(let B=40;B>=0;B--){const W=Math.PI*.25+B/40*Math.PI*1.5;O.push(Y+6+Math.cos(W)*K*.92,q+Math.sin(W)*K*.92,J)}const U=[];for(let B=0;B<O.length/3-1;B++){const W=B*3,ie=W+3;U.push(O[W],O[W+1],O[W+2],O[ie],O[ie+1],O[ie+2])}const L=ht(10485696,1.2,{fog:!1});return t.add($t(U,L)),{crater:z,mountainMat:u,mountainFaceMat:_,volcanoMat:E,volcanoFaceMat:T,moonMat:L,setSky:r,groundMat:o,makeGrid:e}}function _b(t){const e=[],n=[],i=pe;for(const o of t){const a=o.x-i/2,l=o.x+i/2,c=0,d=i,f=o.z-i/2,u=o.z+i/2,p=[[a,c,f],[l,c,f],[l,c,u],[a,c,u],[a,d,f],[l,d,f],[l,d,u],[a,d,u]],m=[[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const _ of m)for(const g of[0,1,2,0,2,3])e.push(...p[_[g]]);for(let _=0;_<4;_++)n.push(...p[4+_],...p[4+(_+1)%4]);for(let _=0;_<4;_++)n.push(...p[_],...p[4+_])}const s=new pt;s.setAttribute("position",new ct(e,3));const r=new pt;return r.setAttribute("position",new ct(n,3)),{faces:s,edges:r}}function vb(t){const e=pe/2;if(t.length>96){let s=1/0,r=1/0,o=1/0,a=-1/0,l=-1/0,c=-1/0;const d=[];for(const{off:p}of t){const m=Math.round(p[0]/pe),_=Math.round(p[1]/pe),g=Math.round(p[2]/pe);d.push([m,_,g]),s=Math.min(s,m),a=Math.max(a,m),r=Math.min(r,_),l=Math.max(l,_),o=Math.min(o,g),c=Math.max(c,g)}const f=ad({x:a-s+1,y:l-r+1,z:c-o+1});for(let p=0;p<t.length;p++){const[m,_,g]=d[p];ys(f,m-s,_-r,g-o,{type:t[p].type??"hull",hp:1})}const u=Sd(f,"silhouette",!0);return u.faces.dispose(),u.edges.translate((s-.5+f.size.x/2)*pe,(r-.5)*pe,(o-.5+f.size.z/2)*pe),u.edges}const n=[];for(const{off:s}of t){const[r,o,a]=s,l=[[r-e,o-e,a-e],[r+e,o-e,a-e],[r+e,o-e,a+e],[r-e,o-e,a+e],[r-e,o+e,a-e],[r+e,o+e,a-e],[r+e,o+e,a+e],[r-e,o+e,a+e]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of c)n.push(...l[d],...l[f])}const i=new pt;return i.setAttribute("position",new ct(n,3)),i}const nr={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,mouseAim:!1,volMaster:.8,volSfx:.8},c0="vectorzone-settings";function Mb(t){const e={...nr,...t??{}};return Ty.includes(e.ability)||(e.ability=nr.ability),Tr.includes(e.ability)||(e.ability=nr.ability),xd.includes(e.map)||(e.map=nr.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function Sb(){try{const t=localStorage.getItem(c0);return t?Mb(JSON.parse(t)):{...nr}}catch{return{...nr}}}function gr(t){try{localStorage.setItem(c0,JSON.stringify(t))}catch{}}function yb(t,e,n){const i=document.createElement("div");i.id="panel";const s=()=>{gr(t),n(t)},r=(T,E)=>{const z=document.createElement("label");z.className="row";const O=document.createElement("span");O.textContent=T,z.append(O,E),i.append(z)},o=document.createElement("button"),a=()=>{o.textContent=e[t.palette%e.length]};a(),o.onclick=()=>{t.palette=(t.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=t.wireframe,l.onchange=()=>{t.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=t.safe,c.onchange=()=>{t.safe=c.checked,s()},r("safe mode",c);const d=document.createElement("input");d.type="range",d.min="0",d.max="2",d.step="0.1",d.value=String(t.bloom),d.oninput=()=>{t.bloom=Number(d.value),s()},r("bloom",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="1",f.step="0.1",f.value=String(t.crt),f.oninput=()=>{t.crt=Number(f.value),s()},r("crt",f);const u=document.createElement("input");u.type="checkbox",u.checked=t.shake,u.onchange=()=>{t.shake=u.checked,s()},r("shake",u);const p=document.createElement("input");p.type="range",p.min="50",p.max="90",p.step="5",p.value=String(t.fov),p.oninput=()=>{t.fov=Number(p.value),s()},r("fov",p);const m=document.createElement("input");m.type="range",m.min="0.5",m.max="1",m.step="0.25",m.value=String(t.res),m.oninput=()=>{t.res=Number(m.value),s()},r("res",m);const _=document.createElement("select");for(const T of xd){const E=document.createElement("option");E.value=T,E.textContent=nl[T].label,_.append(E)}_.value=t.map,_.onchange=()=>{t.map=_.value,s()},r("map",_);const g=document.createElement("select");{const T=document.createElement("option");T.value="ffa",T.textContent="FFA";const E=document.createElement("option");E.value="tdm",E.textContent="TDM",g.append(T,E)}g.value=t.mode,g.onchange=()=>{t.mode=g.value,s()},r("mode",g);const h=document.createElement("select");for(const T of od){const E=document.createElement("option");E.value=T.id,E.textContent=Tr.includes(T.id)?T.label:`${T.label} (LOCKED)`,E.disabled=!Tr.includes(T.id),h.append(E)}h.value=t.ability,h.onchange=()=>{t.ability=h.value,s()},r("loadout",h);const S=document.createElement("input");S.type="checkbox",S.checked=t.devMode,S.onchange=()=>{t.devMode=S.checked,s()},r("dev mode",S);const M=document.createElement("input");M.type="checkbox",M.id="setting-director",M.checked=t.director,M.onchange=()=>{t.director=M.checked,s()},r("director cam",M);const v=document.createElement("input");v.type="checkbox",v.id="setting-director-first",v.checked=t.directorFirstPerson,v.onchange=()=>{t.directorFirstPerson=v.checked,s()},r("director 1P",v);const A=document.createElement("input");A.type="checkbox",A.id="setting-ui",A.checked=t.showUi,A.onchange=()=>{t.showUi=A.checked,s()},r("ui",A);const R=document.createElement("input");R.type="checkbox",R.id="setting-mouse-aim",R.checked=t.mouseAim,R.onchange=()=>{t.mouseAim=R.checked,s()},r("mouse aim (slower)",R);const D=document.createElement("input");D.type="range",D.min="0",D.max="1",D.step="0.1",D.value=String(t.volMaster),D.oninput=()=>{t.volMaster=Number(D.value),s()},r("vol",D);const I=document.createElement("input");return I.type="range",I.min="0",I.max="1",I.step="0.1",I.value=String(t.volSfx),I.oninput=()=>{t.volSfx=Number(I.value),s()},r("sfx",I),i}function Eb(t,e,n){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const d=()=>{l.classList.toggle("active",t.mode==="ffa"),c.classList.toggle("active",t.mode==="tdm")};l.onclick=()=>{t.mode!=="ffa"&&(t.mode="ffa",e(t),d())},c.onclick=()=>{t.mode!=="tdm"&&(t.mode="tdm",e(t),d())},d(),a.append(l,c),s.append(a);const f=document.createElement("div");f.className="mode-row map-row";const u=new Map,p=()=>{for(const[se,oe]of u)oe.classList.toggle("active",t.map===se)};for(const se of xd){const oe=document.createElement("button");oe.type="button",oe.className="mode-card",oe.textContent=nl[se].label,oe.onclick=()=>{t.map!==se&&(t.map=se,e(t),p())},u.set(se,oe),f.append(oe)}p(),s.append(f);const m=document.createElement("div");m.className="ability-grid";const _=new Map;for(const se of od){const oe=Tr.includes(se.id),ae=document.createElement("button");ae.type="button",ae.className="ability-card",ae.disabled=!oe;const Be=document.createElement("strong");Be.textContent=oe?se.code:`${se.code}·LOCK`;const Se=document.createElement("span");Se.textContent=se.label;const Le=document.createElement("small");Le.textContent=oe?se.description:`${se.description} Coming soon.`,ae.append(Be,Se,Le),ae.onclick=()=>{if(oe){t.ability=se.id,e(t);for(const[ot,_t]of _)_t.classList.toggle("selected",ot===se.id)}},_.set(se.id,ae),m.append(ae)}s.append(m);const g=document.createElement("div");g.className="mp-block";const h=document.createElement("div");h.className="mp-head",h.textContent="ONLINE MULTIPLAYER · WEBRTC";const S=document.createElement("div");S.className="mp-row",S.style.gridTemplateColumns="1fr 1fr 0.7fr";const M=(se,oe,ae,Be=S)=>{const Se=document.createElement("label"),Le=document.createElement("span");Le.textContent=se;const ot=document.createElement("input");return ot.type="text",ot.value=oe,ot.placeholder=ae,ot.spellcheck=!1,Se.append(Le,ot),Be.append(Se),ot};let v="PILOT";try{v=localStorage.getItem("vectorzone-mp-name")||v}catch{}const A=M("JOIN CODE","","ABCDE");A.maxLength=8;const R=M("NAME",v,"PILOT"),D=document.createElement("label"),I=document.createElement("span");I.textContent="PLAYERS";const T=document.createElement("select");for(let se=2;se<=8;se++){const oe=document.createElement("option");oe.value=String(se),oe.textContent=String(se),T.append(oe)}T.value="2",D.append(I,T),S.append(D);const E=document.createElement("div");E.className="mp-row",E.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const z=(se,oe,ae)=>{const Be=document.createElement("label"),Se=document.createElement("span");Se.textContent=se;const Le=document.createElement("select");for(const[ot,_t]of oe){const w=document.createElement("option");w.value=ot,w.textContent=_t,Le.append(w)}return Le.value=ae,Be.append(Se,Le),E.append(Be),Le},O=z("MODE",[["ffa","FFA"],["tdm","TDM"]],"ffa"),Y=z("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),q=z("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let J="",K="",U="";try{J=localStorage.getItem("vectorzone-turn")||"",K=localStorage.getItem("vectorzone-turn-user")||"",U=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const L=document.createElement("details");L.className="mp-turn";const B=document.createElement("summary");B.textContent="TURN / RELAY (OPTIONAL)";const W=document.createElement("div");W.className="mp-row",W.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const ie=M("TURN URL",J,"turns:turn.example.com:5349?transport=tcp",W),me=M("USER",K,"vz",W),Re=M("PASS",U,"secret",W),Xe=document.createElement("p");Xe.className="mp-note",Xe.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",L.append(B,W,Xe);const He=document.createElement("div");He.className="mp-actions";const Z=document.createElement("button");Z.type="button",Z.className="mp-join",Z.textContent="HOST ONLINE";const ne=document.createElement("button");ne.type="button",ne.className="mp-join",ne.textContent="JOIN ONLINE";const Me=()=>R.value.trim().slice(0,24)||"PILOT",x=(se,oe)=>{const ae=Me();try{localStorage.setItem("vectorzone-mp-name",ae)}catch{}const Be=new URL(window.location.href);Be.search="",Be.searchParams.set("webrtc",se),Be.searchParams.set("code",oe),Be.searchParams.set("name",ae),Be.searchParams.set("players",T.value),Be.searchParams.set("mode",O.value),Be.searchParams.set("map",Y.value),Be.searchParams.set("ability",q.value);const Se=ie.value.trim(),Le=me.value.trim(),ot=Re.value;if(Se&&Le&&ot){Be.searchParams.set("turn",Se),Be.searchParams.set("turnUser",Le),Be.searchParams.set("turnPass",ot);try{localStorage.setItem("vectorzone-turn",Se),localStorage.setItem("vectorzone-turn-user",Le),localStorage.setItem("vectorzone-turn-pass",ot)}catch{}}return Be.toString()};Z.onclick=()=>{const se="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let oe="";for(let ae=0;ae<5;ae++)oe+=se[Math.floor(Math.random()*se.length)];window.location.assign(x("host",oe))},ne.onclick=()=>{const se=A.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(se.length<4){A.focus();return}window.location.assign(x("join",se))},He.append(Z,ne);const P=document.createElement("p");P.className="mp-note",P.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",g.append(h,S,E,He,P,L),s.append(g);const N=document.createElement("p");N.className="menu-hint",N.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(N);const ee=document.createElement("div");ee.className="menu-footer";const C=document.createElement("span");C.textContent=`MODE: ${t.mode.toUpperCase()} · MAP: ${nl[t.map].label}`;const ge=document.createElement("button");ge.type="button",ge.id="start-match",ge.textContent="START MATCH",ge.onclick=n,ee.append(C,ge),s.append(ee);for(const[se,oe]of _)oe.classList.toggle("selected",se===t.ability);return i}function Ln(t,e,n){return t+(e-t)*n}function Nh(t,e,n){const i=Math.atan2(Math.sin(e-t),Math.cos(e-t));return t+i*n}function Tb(t){let e;return t.kind==="turret"?(e=xm(t.id,t.team,t.x,t.z,t.heading),e.dormant=!1):t.kind==="player"?e=er(t.id,t.x,t.z,t.heading,t.team,!0):e=fd(t.id,t.kind,t.x,t.z,t.heading,t.team,t.human),e.spawnTick=-1e3,e}function mc(t,e){e.reset&&(t.size.x=e.reset.size[0],t.size.y=e.reset.size[1],t.size.z=e.reset.size[2],t.cells=e.reset.cells.map(n=>n?{type:n.type,hp:n.hp}:null),t.rev++)}function bb(t,e){if(e.kind==="tank"){const i=t.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){mc(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let n=t.structures.find(i=>i.id===e.id);if(!n&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};mc(i,e),n={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},t.structures.push(n);return}if(n){if(e.reset){mc(n.grid,e);return}for(const i of e.changes??[])n.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:n.grid.cells[i.index];n.grid.rev++}}function Ab(t,e,n={}){const i=n.previous??null,s=n.alpha??1,r=n.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;t.tick=e.tick,t.phase=e.phase,t.teamScores=[e.teamScores[0],e.teamScores[1]],t.matchWinner=e.matchWinner,t.stormUntil=e.stormUntil,t.volcano.state=e.volcanoState,t.captures=e.captures.map(u=>({...u}));const a=new Map,l=new Set;for(const u of e.tanks){l.add(u.id),a.set(u.id,u.kind);let p=t.tanks.find(S=>S.id===u.id);const m=p?p.mpKind:void 0,_=p!==void 0&&!p.alive&&u.alive;if(!p||m!==u.kind||_){p=Tb(u),p.mpKind=u.kind,!u.human&&u.kind!=="player"&&t.brains.set(u.id,Ml(u.kind));const S=t.tanks.findIndex(M=>M.id===u.id);S>=0?t.tanks[S]=p:t.tanks.push(p)}const g=o?.get(u.id),h=g&&g.alive&&u.alive&&u.id!==r?s:1;p.x=g?Ln(g.x,u.x,h):u.x,p.z=g?Ln(g.z,u.z,h):u.z,p.heading=g?Nh(g.heading,u.heading,h):u.heading,p.speed=u.speed,p.turretYaw=g?Nh(g.turretYaw,u.turretYaw,h):u.turretYaw,p.gunPitch=g?Ln(g.gunPitch,u.gunPitch,h):u.gunPitch,p.alive=u.alive}t.tanks=t.tanks.filter(u=>l.has(u.id));const c=i?new Map(i.missiles.map(u=>[u.id,u])):null;t.missiles=e.missiles.map(u=>{const p=c?.get(u.id),m=p?Ln(p.x,u.x,s):u.x,_=p?Ln(p.y,u.y,s):u.y,g=p?Ln(p.z,u.z,s):u.z;return{id:u.id,pos:[m,_,g],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;t.shells=e.shells.map(u=>{const p=d?.get(u.id);return{id:u.id,owner:u.owner,pos:p?[Ln(p.x,u.x,s),Ln(p.y,u.y,s),Ln(p.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(t.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(t.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),t.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),t.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),t.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),t.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;t.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[Ln(f.x,e.bomber.x,s),Ln(f.y,e.bomber.y,s),Ln(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,t.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?t.abilities.set(u.id,{...u.ability}):t.abilities.delete(u.id);for(const u of e.gridDeltas)bb(t,u);t.events=e.events,Pm(t);for(const u of e.players)u.threat?t.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):t.threats.delete(u.id),u.lastHitSource?t.lastHitSource.set(u.id,u.lastHitSource):t.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class OA{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const n=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=n,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==z1){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,n=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:n}}sendCommand(e){if(!this.connected)return;const n=this.pendingCommand,i={...e,firePressed:e.firePressed||n?.firePressed===!0,deployPressed:e.deployPressed||n?.deployPressed===!0,selfDestruct:e.selfDestruct||n?.selfDestruct===!0,artilleryFire:e.artilleryFire||n?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||n?.artilleryCancel===!0,powerup:e.powerup??n?.powerup,aiOrder:e.aiOrder??n?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function Hh(t,e){return e<=0?0:Math.max(0,Math.min(1,t/e))}function Rb(t){const e=el(t);return{hull:Hh(Nn(t.hull,"hull")+Nn(t.turret,"hull"),t.maxHp.hull),core:Hh(Nn(t.hull,"core"),t.maxHp.core),drive:e.drive,weapon:e.weapon}}function u0(t,e=0){return t.filter(n=>n.id!==e&&n.alive).sort((n,i)=>n.id-i.id)}function Cb(t,e,n){if(t.length===0)return null;const i=t.findIndex(r=>r.id===e),s=i<0?0:(i+n+t.length)%t.length;return t[s].id}function wb(t,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${t.id}`}function Pb(t,e,n){if(n==="airburst")return 0;const i=Math.max(14,e*3.5);if(t>=i)return 0;const s=1-t/i;return Math.min(.85,s*(.25+e*.07))}function Db(t){return t<5?(1-t/5)*.18:0}const Lb=900,Ib=1400,zb=2200;function Ub(t){return t.cause==="selfDestruct"||t.source==="selfDestruct"?"SELF-DESTRUCT":t.source==="missile"?"MISSILE":t.source==="bomb"?"BOMBER":t.source==="volcano"?"VOLCANO":t.source==="meteor"?"METEOR":t.source==="artillery"?"ARTILLERY":t.source==="ammo"?"AMMO EXPLOSION":t.source==="mine"?"MINE":t.source==="caltrops"?"CALTROPS":t.source==="drone"?"BASE DRONE":t.by!==null?t.killerKind==="super"?`SUPERTANK AI-${t.by}`:`AI-${t.by}`:"THE ZONE"}function kb(t,e,n,i){return{stage:"explosion",startedAt:t,pos:[...e],killerId:n,bomberId:i}}function Nb(t,e,n){const i=e-t.startedAt;if(t.stage==="explosion"){const s=t.killerId!==null&&n;if(i>=(s?Lb:zb))return{...t,stage:s?"killer":"spectator",startedAt:e}}else if(t.stage==="killer"&&(!n||i>=Ib))return{...t,stage:"spectator",startedAt:e};return t}const Ed=3800939,rt=new Sy({antialias:!0});rt.setPixelRatio(Math.min(window.devicePixelRatio,2));rt.setSize(window.innerWidth,window.innerHeight);rt.info.autoReset=!1;document.body.appendChild(rt.domElement);const et=new Sx;et.background=new Ke(0);et.fog=new Ju(0,60,260);const no=et.fog,$e=new kn(60,window.innerWidth/window.innerHeight,.1,2e3),fo=document.getElementById("stats"),Td=new Fn({color:0,side:on}),To=ht(Ed,2.7),Ga=ht(3800939,2.7),Kr=ht(16729139,2.7),Hb=ht(1534772,2.4),Fb=ht(8002070,2.4),d0=ht(Ed,1.6),f0=ht(Ed,2),Ob=ht(16755251,2.8,{fog:!1}),Bb=new Fn({color:16739115,fog:!1,depthWrite:!1}),Gb=ht(16729139,2),Vb=ht(3531007,2),De=Sb(),At=new URLSearchParams(window.location.search);let Tl=At.get("perf")==="1";const Ut=At.get("demo")==="1"||At.get("ai")==="1",Wb=Math.max(1,Math.min(10,Number(At.get("minutes")??5)||5)),Xb=Math.round(Wb*60*Vm),Yb=At.get("seed")?Math.abs(Math.floor(Number(At.get("seed"))||0))>>>0:11827170,qb=At.get("map")==="maze"?"maze":At.get("map")==="battleground"?"battleground":"classic",Kb=At.get("mode")==="tdm"?"tdm":"ffa";Ut&&(De.map=qb,De.mode=Kb,De.ability="mines",De.director=!0,De.directorFirstPerson=!1);const ci=At.get("webrtc"),Kn=(At.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),h0=!Ut&&(ci==="host"||ci==="join")&&Kn.length>=4,bo=Kn||"LOBBY",ds=At.get("mode")==="tdm"?"tdm":"ffa",fs=Math.max(2,Math.min(8,Number(At.get("players")??2)||2)),hs=At.get("map")==="maze"?"maze":At.get("map")==="battleground"?"battleground":"classic",Ma=At.get("ability"),ps=Ma==="scanner"||Ma==="shield"||Ma==="caltrops"?Ma:"mines",Fh=(At.get("turn")??"").split(",").map(t=>t.trim()).filter(Boolean),Oh=At.get("turnUser")??"",Bh=At.get("turnPass")??"",$b=Fh.length&&Oh&&Bh?{urls:Fh,username:Oh,credential:Bh}:void 0,p0=At.get("seed")?Math.abs(Math.floor(Number(At.get("seed"))||0))>>>0:U1(Kn||bo),Zb=(At.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),jb=(()=>{try{const t="vectorzone-peer-token";let e=sessionStorage.getItem(t);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(t,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),k=h0?pc(p0,hs,ps,ds,{humanCount:fs,ffaEdgeSpawns:ds==="ffa"}):Ut?pc(Yb,De.map,De.ability,De.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:Xb}):pc(11827170,De.map,De.ability,De.mode,{denseForest:De.map==="classic",ffaEdgeSpawns:!0});if(Ut&&De.mode==="ffa"){k.lives=999;const t=k.players.get(0);t&&(t.lives=999)}const Gh=Ut?Ml("slow"):null;let he=k.tanks[0],Ze=0,je=null,In=null,ss=null,ii=null,sn=null,Va=!1,Un=new Map,Ft=null,io=0,Vh=-1,al=null,Cu=!1;const js=new Map;function wu(t){return zr(t,[0,pe,t.turret.size.z/2*pe+.15])}function Jb(){if(!al)return null;const t=wu(he),e={...he,...al},n=wu(e);return[t[0]-n[0],t[1]-n[1],t[2]-n[2]]}let Wh="",xr=null,vs="",$r="",vn=null,bn=null,Pu=null,Zr=null,Xh=0,gc=!1;function Du(t){Ft={x:t.x,z:t.z,heading:t.heading,speed:t.speed,turretYaw:t.turretYaw,gunPitch:t.gunPitch},io=0}function ll(t,e){return Math.atan2(Math.sin(t-e),Math.cos(t-e))}let Fi=1;const yt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Bt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},es={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Ye={x:0,y:0,z:0},Vn=t=>t,fn=(t,e)=>t+(e-t)*Fi,Yh=(t,e)=>t+ll(e,t)*Fi;function Qb(t){for(const e of t.tanks){if(!e.alive)continue;const n=Vn(e);n._px=e.x,n._pz=e.z,n._ph=e.heading,n._pt=e.turretYaw,n._pg=e.gunPitch}for(const e of t.shells){const n=Vn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}for(const e of t.defenseShots){const n=Vn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}for(const e of t.missiles){const n=Vn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}if(t.bomber){const e=Vn(t.bomber);e._px=t.bomber.pos[0],e._py=t.bomber.pos[1],e._pz=t.bomber.pos[2]}for(const e of t.drones){const n=Vn(e);n._px=e.x,n._py=e.y,n._pz=e.z}for(const e of t.chunks){const n=Vn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2],n._pa=e.angle}}function $s(t,e){const n=Vn(t);if(je||n._px===void 0||Fi>=1){e.x=t.x,e.z=t.z,e.heading=t.heading,e.turretYaw=t.turretYaw,e.gunPitch=t.gunPitch;return}e.x=fn(n._px,t.x),e.z=fn(n._pz,t.z),e.heading=Yh(n._ph,t.heading),e.turretYaw=Yh(n._pt,t.turretYaw),e.gunPitch=fn(n._pg,t.gunPitch)}function jr(t,e){const n=Vn(t);if(je||n._px===void 0||Fi>=1){e.x=t.pos[0],e.y=t.pos[1],e.z=t.pos[2];return}e.x=fn(n._px,t.pos[0]),e.y=fn(n._py,t.pos[1]),e.z=fn(n._pz,t.pos[2])}function eA(t,e){if(!e.alive){Du(e);return}const n=e.x-t.x,i=e.z-t.z,s=Math.hypot(n,i),r=ll(e.heading,t.heading),o=ll(e.turretYaw,t.turretYaw),a=e.gunPitch-t.gunPitch;if(s>5||Math.abs(r)>1.2){Du(e);return}(s>.6||Math.abs(r)>.3)&&(t.x+=n*.35,t.z+=i*.35,t.heading+=r*.35,t.speed+=(e.speed-t.speed)*.35),Math.abs(o)>.25&&(t.turretYaw+=o*.35),Math.abs(a)>.15&&(t.gunPitch+=a*.35)}function m0(){if(!ii)return;if(Cu){ii.textContent="RECONNECTING…";return}if(!ss){ii.textContent="CONNECTING…";return}if(ss.countdownEndsAt){const n=Math.max(0,ss.countdownEndsAt-Date.now());ii.textContent=n>0?`STARTING IN ${(n/1e3).toFixed(1)}S`:"STARTING…";return}const t=ss.players.length;if(t<2){ii.textContent="WAITING FOR PLAYERS";return}const e=ss.ready.length;ii.textContent=e<t?`${e} / ${t} READY`:"READY"}async function tA(){const t=`webrtc|${Kn}|${fs}|${hs}|${ps}`;if(Wh===t&&xr){vn&&(vn.src=xr);return}if($r!==t){$r=t,vn&&(vn.classList.add("mp-qr-loading"),vn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Kn),e.searchParams.set("players",String(fs)),e.searchParams.set("mode",ds),e.searchParams.set("map",hs),e.searchParams.set("ability",ps);for(const s of["turn","turnUser","turnPass","relay"]){const r=At.get(s);r&&e.searchParams.set(s,r)}vs=e.toString(),Pu&&(Pu.value=vs);const{renderJoinQr:n}=await Sp(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=n(vs);if($r!==t)return;Wh=t,xr=i,vn&&(vn.src=i,vn.alt=`JOIN ${Kn}`,vn.classList.remove("mp-qr-loading")),bn&&(bn.textContent=`SCAN TO JOIN · ${Kn}`)}catch{bn&&(bn.textContent="QR UNAVAILABLE"),vn&&(vn.classList.remove("mp-qr-loading"),vn.alt="QR UNAVAILABLE")}finally{$r===t&&($r="")}}}async function nA(){if(!xr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(xr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),bn&&(bn.textContent="QR IMAGE COPIED");return}}catch{}const t=document.createElement("a");t.href=xr,t.download=`vectorzone-${bo}.png`,t.click(),bn&&(bn.textContent="QR IMAGE DOWNLOADED")}async function iA(){if(vs)try{await navigator.clipboard.writeText(vs),bn&&(bn.textContent="JOIN LINK COPIED")}catch{bn&&(bn.textContent=vs)}}function sA(){if(!sn)return;const t=[...Un.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);sn.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${bo}`;const n=document.createElement("div");n.className="mp-score-head",n.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of t){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===Ze?`${s.name} (YOU)`:s.name;const l=document.createElement("span");l.textContent=String(s.score).padStart(6,"0");const c=document.createElement("span");c.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,l,c,d,f),i.append(r)}sn.append(e,n,i)}let qh=new Map,ni=null,Kh=null,dt=null,Wa=null;function ir(t,e=To,n="silhouette"){const i=Sd(t,n),s=new kt(i.faces,Td),r=ao(i.edges,e),o=new as;return o.add(s,r),{group:o,mesh:s,lines:r,rev:t.rev,grid:t,edgeStyle:n}}const Ms=[];let Cr=1/0;function Sa(t,e,n=""){if(t.rev===e.rev&&t.grid===e||Cr<=0)return;const i=performance.now(),s=Sd(e,t.edgeStyle);t.mesh.geometry.dispose(),t.lines.geometry.dispose(),t.mesh.geometry=s.faces,rd(t.lines,s.edges),t.rev=e.rev,t.grid=e,bl++,Cr-=performance.now()-i,Tl&&(Ms.push({label:n,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Ms.length>300&&Ms.shift())}function rA(t){const e={x0:0,y0:0,z0:0,x1:t.x-1,y1:t.y-1,z1:t.z-1},n=Math.max(t.x,t.y,t.z);if(n<24)return[e];const i=Math.floor(n/2),s={...e},r={...e};return t.x===n?(s.x1=i-1,r.x0=i):t.y===n?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function g0(t,e){let n=2166136261,i=!1;const s=t.size.x,r=t.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const l=a*s+o*s*r;for(let c=e.x0;c<=e.x1;c++){const d=l+c;t.cells[d]&&(i=!0,n=Math.imul(n^d+1,16777619))}}return{sig:n|0,hasCells:i}}function oA(t,e,n,i){const s=Md(t,e,i),r=new kt(s.faces,Td),o=ao(s.edges,n),a=new as;a.add(r,o);const l=g0(t,e);return a.visible=l.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:l.sig,edgeStyle:i}}function x0(t,e,n=!1,i="cells"){const s=new as,r={x0:0,y0:0,z0:0,x1:t.size.x-1,y1:t.size.y-1,z1:t.size.z-1},o=(n?[r]:rA(t.size)).map(a=>{const l=oA(t,a,e,i);return s.add(l.group),l});return{group:s,chunks:o,rev:t.rev,grid:t}}function aA(t,e,n){bl++,Tl&&(Ms.push({label:t,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-n,t:n}),Ms.length>300&&Ms.shift())}function lA(t,e,n){if(Cr<=0)return;const i=performance.now(),s=Md(e,t.bounds,t.edgeStyle);t.mesh.geometry.dispose(),t.lines.geometry.dispose(),t.mesh.geometry=s.faces,rd(t.lines,s.edges),Cr-=performance.now()-i,aA(n,t.bounds,i)}function cA(t,e,n){if(!(t.rev===e.rev&&t.grid===e)){for(const i of t.chunks){if(Cr<=0)return;const s=g0(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(lA(i,e,n),i.sig=s.sig)}t.rev=e.rev,t.grid=e}}const cl=k.mode==="tdm"?Ga:To,sr=ir(he.hull,cl),dn=ir(he.turret,cl),$h=new Map;function Zh(t){let e=$h.get(t);return e||(e=ht(t,2.4),$h.set(t,e)),e}dn.group.position.set(he.turretPivot.x,he.turretPivot.y,he.turretPivot.z);dn.group.rotation.order="YXZ";sr.group.add(dn.group);et.add(sr.group);let bl=0;const Lu=new Map,_0=t=>t==="depot"?Gb:t==="scan"||t==="beacon"?Vb:d0,v0=t=>t==="rocks"?"cells":"silhouette";for(const t of k.structures){const e=x0(t.grid,_0(t.kind),t.indestructible===!0,v0(t.kind));e.group.position.set(t.x,0,t.z),et.add(e.group),Lu.set(t.id,e)}const M0=new Fn({color:0,side:on}),bd=ht(1931834,1.2);let ul=new kt(new pt,M0),dl=$t(new Float32Array(6),bd);ul.frustumCulled=!1;dl.frustumCulled=!1;et.add(ul,dl);let jh=-1,Jh=0;const ya=new Map,Qh=ht(3800939,1.4,{transparent:!0,opacity:.4}),ep=ht(16755251,2),uA=(()=>{const t=[],e=[0,.8,0],n=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of n)t.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<n.length;i++){const s=n[i],r=n[(i+1)%n.length];t.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(t)})(),Ea=new Map,xc=new Map,tp=ht(3800939,1.2,{transparent:!0,opacity:.6}),np=ht(3531007,1.5,{transparent:!0,opacity:.55}),S0=ht(16726831,3.6,{transparent:!0,opacity:.8}),y0=new Fn({color:16726831,transparent:!0,opacity:.12,side:on,depthWrite:!1,fog:!1}),Iu=$t(new Float32Array(6),S0),rr=new kt(new pt,y0);rr.frustumCulled=!1;et.add(Iu,rr);let ip="",_c=0;const E0=ht(16758861,2,{transparent:!0,opacity:.85,fog:!1}),T0=new Fn({color:16758861,transparent:!0,opacity:.02,side:on,depthWrite:!1,fog:!1}),zu=$t(new Float32Array(6),E0),or=new kt(new pt,T0);or.frustumCulled=!1;et.add(zu,or);let sp="";const rp=t=>{const e=Math.sin(t*12.9898)*43758.5453;return e-Math.floor(e)},dA=ht(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),fA=ht(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),hA=ht(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),pA=ht(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const t of k.bases){const e=[];for(const r of t.stages){const o=r.radius;for(let a=0;a<48;a++){const l=a/48*Math.PI*2,c=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o,r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o)}}const n=t.stages[t.stages.length-1];e.push(n.x,.08,n.z,n.x,12,n.z),e.push(n.x-1,12,n.z,n.x+1,12,n.z),e.push(n.x,12,n.z-1,n.x,12,n.z+1),et.add($t(new Float32Array(e),t.team===0?dA:fA));const i=[],s=t.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(t.repairX+Math.sin(o)*s,.07,t.repairZ+Math.cos(o)*s,t.repairX+Math.sin(a)*s,.07,t.repairZ+Math.cos(a)*s)}i.push(t.repairX-1.4,.09,t.repairZ,t.repairX+1.4,.09,t.repairZ,t.repairX,.09,t.repairZ-1.4,t.repairX,.09,t.repairZ+1.4),et.add($t(new Float32Array(i),t.team===0?hA:pA))}let _n=0;const Ii=new Float32Array(432),b0=ht(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),fl=$t(Ii,b0);fl.visible=!1;et.add(fl);let vc=0;const so=new Map,Ta=new Map,ba=new Map,mA=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let gi=null;const gA=(()=>{const t=[];for(let n=0;n<24;n++){const i=n/24*Math.PI*2,s=(n+1)/24*Math.PI*2;t.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return t.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(t)})(),xA=ht(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),ar=$t(gA,xA);ar.visible=!1;et.add(ar);const _A=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),vA=ht(16755251,2.2,{fog:!1}),Aa=new Map,MA=xs+yo,SA=340,yA=(()=>{const t=[],e=(n,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=(o+1)/r*Math.PI*2;t.push(n+Math.sin(a)*s,0,i+Math.cos(a)*s,n+Math.sin(l)*s,0,i+Math.cos(l)*s)}};e(0,0,MA,48);for(let n=0;n<4;n++){const i=n/4*Math.PI*2;e(Math.sin(i)*xs,Math.cos(i)*xs,yo,20)}return t.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(t)})(),A0=ht(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),lr=$t(yA,A0);lr.visible=!1;et.add(lr);const Wn={x:0,y:0,has:!1,click:!1,cancel:!1};rt.domElement.addEventListener("pointermove",t=>{Wn.x=t.clientX/window.innerWidth*2-1,Wn.y=-(t.clientY/window.innerHeight)*2+1,Wn.has=!0});rt.domElement.addEventListener("pointerdown",t=>{t.button===0&&(Wn.click=!0)});window.addEventListener("keydown",t=>{t.code==="Escape"&&(Wn.cancel=!0)});let Mc=!1;const op=new zx,ap=new Ne,EA=new Ui(new H(0,1,0),0),Sc=new H;let Ao=!1;window.addEventListener("keydown",t=>{t.code==="KeyX"&&(Ao=!Ao)});const lp=new Float32Array(4096),hl=$t(new Float32Array(6),ht(16729139,1,{transparent:!0,opacity:.7}));hl.visible=!1;et.add(hl);const R0=ht(1931834,.9,{transparent:!0,opacity:.5}),Ht=new Float32Array(18),Xa=$t(Ht,R0);et.add(Xa);const Tt=j1();Tt.selfDestructButton.addEventListener("click",rb);let cp=-1e9;const Zs=[];let up=!1;const zi=[],dp=Math.ceil(B1/1e3*60);function C0(){if(!he.alive)return null;const t=k.threats.get(Ze);if(!t||t.from===Ze)return null;const e=k.tick-t.tick;if(e<0||e>dp)return null;const n=k.lastHitSource.get(Ze);if(n!=="shell"&&n!=="missile"&&n!=="bomb")return null;const i=k.tanks.find(a=>a.id===t.from),s=k.awareness.get(Ze)?.get(t.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:X1(r-he.x,o-he.z,yd(he.heading,he.turretYaw)),progress:e/dp}}const w0="vectorzone-scores";function TA(){try{return JSON.parse(localStorage.getItem(w0)??"[]")}catch{return[]}}function bA(){const t=qn[De.palette%qn.length],e=document.createElement("div");if(e.id="gameover",je&&k.mode==="tdm"){const r=k.teamScores[0],o=k.teamScores[1],a=k.matchWinner!==null,l=a?k.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=document.createElement("h1");c.textContent=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(c,d),ci==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>je?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(je){const r=[...Un.values()].sort((c,d)=>d.score-c.score||d.kills-c.kills||c.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),l=document.createElement("tr");for(const c of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=c,l.append(d)}a.append(l);for(const c of r){const d=document.createElement("tr");c.id===Ze&&(d.className="me");const f=document.createElement("td");f.textContent=c.id===Ze?`${c.name} (YOU)`:c.name;const u=document.createElement("td");u.textContent=String(c.score).padStart(6,"0");const p=document.createElement("td");p.textContent=`${c.kills} / ${c.deaths}`;const m=document.createElement("td");m.textContent=c.streak>0?`x${c.streak}`:"—",d.append(f,u,p,m),a.append(d)}if(e.append(a),ci==="host"){const c=document.createElement("button");c.type="button",c.textContent="REMATCH",c.onclick=()=>je?.rematch(),e.append(c)}else{const c=document.createElement("p");c.className="hint",c.textContent="WAITING FOR HOST TO REMATCH",e.append(c)}document.body.append(e);return}if(k.mode==="tdm"){const r=k.teamScores[0],o=k.teamScores[1],a=k.matchWinner!==null,l=a?k.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const n=TA();n.push({score:k.score,date:new Date().toISOString().slice(0,10)}),n.sort((r,o)=>o.score-r.score);const i=n.slice(0,5);try{localStorage.setItem(w0,JSON.stringify(i))}catch{}e.style.color=t.hud;const s=k.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(k.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===k.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",t=>{t.code!=="KeyR"||k.phase!=="over"||(je?ci==="host"&&je.rematch():location.reload())});function AA(){const t=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new pt;return e.setAttribute("position",new ct(t,3)),e}const P0=new td(.28,1.4,4);P0.rotateX(Math.PI/2);function RA(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const n=new Rx(t);return n.colorSpace=Tn,n}const CA=new Vp({map:RA(),transparent:!0,fog:!1,depthWrite:!1,blending:po});function wA(){const t=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new pt;return e.setAttribute("position",new ct(t,3)),e}const Ra=new H(0,he.turret.size.y*pe+.25,-.9),fp=new bs().setFromAxisAngle(new H(0,1,0),Math.PI);sb();const Vi=document.createElement("div");Vi.id="touch-controls";Vi.hidden=!0;const Uu=At.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,D0=[];let ku=null;const hp=t=>{const e=document.createElement("div");e.className=`touch-stick touch-${t}`;const n=document.createElement("div");n.className="touch-knob",e.append(n);let i=!1,s=-1;const r=l=>{const c=e.getBoundingClientRect(),d=Math.max(1,c.width/2);let f=(l.clientX-(c.left+d))/d,u=(l.clientY-(c.top+d))/d;const p=Math.hypot(f,u);p>1&&(f/=p,u/=p);const m=.12;f=Math.abs(f)<m?0:f,u=Math.abs(u)<m?0:u,n.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,_a(t==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,n.style.transform="translate(0, 0)",_a(t==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),i=!0,s=l.pointerId;try{e.setPointerCapture(l.pointerId)}catch{}r(l)}),e.addEventListener("pointermove",l=>{!i||l.pointerId!==s||(l.preventDefault(),r(l))});const a=l=>{l.pointerId===s&&(l.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},Nu=(t,e,n,i)=>{const s=document.createElement("button");s.type="button",s.textContent=t,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}n()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},Jr=(t,e,n="")=>Nu(t,n,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(Uu){document.body.classList.add("touch");const t=hp("drive"),e=hp("aim"),n=document.createElement("div");n.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let p=1;p<=4;p++){const m=Jr(i[p-1],`Digit${p}`,"touch-power");m.title=`${p}: ${i[p-1]}`,D0.push(m),n.append(m)}const s=document.createElement("div");s.className="touch-cluster",s.append(n,t);const r=Nu("FIRE","touch-fire",()=>va("fire",!0),()=>va("fire",!1)),o=Nu("DEPLOY","touch-deploy",()=>va("deploy",!0),()=>va("deploy",!1));ku=o;const a=Jr("VIEW","KeyC","touch-view"),l=document.createElement("div");l.className="touch-action-row",l.append(o,a);const c=document.createElement("button");c.type="button",c.className="touch-fullscreen",c.textContent="⛶",c.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(c.textContent="HOME",c.title="Add to Home Screen for fullscreen",c.onclick=()=>Tt.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):c.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const d=document.createElement("div");d.className="touch-orders",d.hidden=k.mode!=="tdm",d.append(Jr("FOLLOW","KeyF","touch-order"),Jr("CAPTURE","KeyG","touch-order"),Jr("DEFEND","KeyH","touch-order"));const f=document.createElement("div");f.className="touch-cluster",f.append(c,l,r,e),Vi.append(s,d,f),document.body.append(Vi);const u=document.createElement("div");u.id="rotate-hint",u.textContent="ROTATE TO LANDSCAPE",document.body.append(u)}const En=xb(et);let Js=En.makeGrid(qn[0].gridCenter,qn[0].grid);et.add(Js);const It=new ob(1024,!1);et.add(It.object);let yc=0;const ri=gb(rt,et,$e),Ce={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},Ya=new H1;let pp=De.map,mp=De.mode,gp=De.ability,zt=!1,xp=null;function Ad(t){if(t.map!==pp){pp=t.map,gr(t),location.reload();return}if(t.mode!==mp){mp=t.mode,gr(t),location.reload();return}if(t.ability!==gp){gp=t.ability,!zt&&Tr.includes(t.ability)&&k.abilities.set(0,br(t.ability)),gr(t);return}const e=qn[t.palette%qn.length];$e.fov=t.fov,$e.updateProjectionMatrix(),rt.setPixelRatio(Math.min(window.devicePixelRatio,2)*t.res),rt.setSize(window.innerWidth,window.innerHeight),ri.resize(window.innerWidth,window.innerHeight);const n=rt.getDrawingBufferSize(new Ne);rm(n.x,n.y,rt.getPixelRatio()),To.color.setHex(e.world),d0.color.setHex(e.world),f0.color.setHex(e.world),bd.color.setHex(e.rubble),R0.color.setHex(e.dim),En.mountainMat.color.setHex(e.dim),En.volcanoMat.color.setHex(e.dim),En.moonMat.color.setHex(e.moon),En.setSky(e.skyTop,e.skyHorizon),En.groundMat.color.setHex(e.ground),En.mountainFaceMat.color.setHex(e.mountain),En.volcanoFaceMat.color.setHex(e.volcano),no.color.setHex(e.skyHorizon),et.background.setHex(e.skyTop),et.remove(Js),Js.geometry.dispose(),Js.material.dispose(),Js=En.makeGrid(e.gridCenter,e.grid),et.add(Js);const i=new Ke(e.world);Ce.tracer=[i.r*.7+.2,i.g*.7+.2,i.b*.7+.2],Ce.spark=[i.r*.4,i.g*.9,i.b*.5],Ce.hazard=e.hazard,Ce.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const s=new Ke(e.dim);Ce.smoke=[s.r*.6,s.g*.6,s.b*.6],fo.style.color=e.hud,fo.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,ri.bloom.strength=t.bloom;const r=ri.crt.uniforms;r.uScan.value=.22*t.crt,r.uVignette.value=.6*t.crt,r.uBarrel.value=.06*t.crt,r.uPersist.value=t.safe?0:.3*t.crt,r.uRoll.value=t.safe?0:.08*t.crt,r.uSafe.value=t.safe?1:0,Td.visible=!t.wireframe,M0.visible=!t.wireframe,!t.mouseAim&&!(Ut&&t.director&&!t.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),fo.style.display=t.showUi&&t.devMode?"":"none",Ao=t.devMode,Tl=t.devMode||At.get("perf")==="1",L0()}const wr=document.createElement("button");wr.id="options-toggle";wr.textContent="OPTIONS";const pl=yb(De,qn.map(t=>t.label),Ad);wr.onclick=()=>pl.classList.toggle("open");document.body.append(wr,pl);Ad(De);let Ro=!1,Hu=!1;const st={active:!1,pos:new H,yaw:0,pitch:0,keys:new Set,dragging:!1},PA=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let ml=0,Co=0,qa=!1;const _p=.0022,Ca=.6;function DA(){st.active=!0,st.pos.copy($e.position);const t=new jn().setFromQuaternion($e.quaternion,"YXZ");st.yaw=t.y,st.pitch=t.x}function LA(t){st.active||DA();const e=(st.keys.has("ShiftLeft")||st.keys.has("ShiftRight")?70:22)*t,n=new bs().setFromEuler(new jn(st.pitch,st.yaw,0,"YXZ")),i=new H(0,0,-1).applyQuaternion(n).normalize(),s=new H(1,0,0).applyAxisAngle(new H(0,1,0),st.yaw);st.keys.has("KeyW")&&st.pos.addScaledVector(i,e),st.keys.has("KeyS")&&st.pos.addScaledVector(i,-e),st.keys.has("KeyD")&&st.pos.addScaledVector(s,e),st.keys.has("KeyA")&&st.pos.addScaledVector(s,-e),st.keys.has("KeyE")&&(st.pos.y+=e),st.keys.has("KeyQ")&&(st.pos.y-=e),$e.position.copy(st.pos),$e.quaternion.copy(n)}function L0(){const t=De.showUi;Tt.canvas&&(Tt.canvas.style.display=t?"":"none");const e=document.getElementById("alerts");e&&(e.style.display=t?"":"none"),Tt.selfDestructButton&&(Tt.selfDestructButton.style.display=t?"":"none"),typeof wr<"u"&&(wr.style.display=t?"":"none"),typeof pl<"u"&&!t&&pl.classList.remove("open"),typeof Vi<"u"&&(Vi.hidden=!t||!zt||k.phase==="over"),fo.style.display=t&&De.devMode?"":"none"}function I0(){const t=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),n=document.getElementById("setting-ui");t&&(t.checked=De.director),e&&(e.checked=De.directorFirstPerson),n&&(n.checked=De.showUi)}function IA(){De.showUi=!De.showUi,gr(De),I0(),L0()}function zA(){!Ut||!De.director||(De.directorFirstPerson=!De.directorFirstPerson,gr(De),I0(),De.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function UA(t){const n=t.target?.tagName;return n==="INPUT"||n==="SELECT"||n==="TEXTAREA"}window.addEventListener("keydown",t=>{if(!UA(t)){if(t.code==="KeyU"){IA();return}if(t.code==="KeyV"){zA();return}Ut&&De.director&&!De.directorFirstPerson&&PA.has(t.code)&&(st.keys.add(t.code),t.preventDefault())}});window.addEventListener("keyup",t=>{st.keys.delete(t.code)});window.addEventListener("blur",()=>st.keys.clear());rt.domElement.addEventListener("click",()=>{if(Ut){if(!De.director||De.directorFirstPerson)return;rt.domElement.requestPointerLock?.();return}!De.mouseAim||!zt||k.artilleryAim!==null||k.bomber?.playerControlled||rt.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===rt.domElement&&(ml=he.heading+he.turretYaw,Co=he.gunPitch,qa=!0)});document.addEventListener("mousemove",t=>{!De.mouseAim||Ut||document.pointerLockElement===rt.domElement&&(ml-=t.movementX*_p,Co=Math.max(dm,Math.min(fm,Co-t.movementY*_p)))});rt.domElement.addEventListener("pointerdown",t=>{if(!(!Ut||!De.director||De.directorFirstPerson)){st.dragging=!0;try{rt.domElement.setPointerCapture(t.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{st.dragging=!1});rt.domElement.addEventListener("pointermove",t=>{if(!Ut||!De.director||De.directorFirstPerson||!st.dragging||document.pointerLockElement===rt.domElement)return;const e=.0025;st.yaw-=t.movementX*e,st.pitch=Math.max(-1.5,Math.min(1.5,st.pitch-t.movementY*e))});document.addEventListener("mousemove",t=>{if(!Ut||!De.director||De.directorFirstPerson||document.pointerLockElement!==rt.domElement)return;const e=.0022;st.yaw-=t.movementX*e,st.pitch=Math.max(-1.5,Math.min(1.5,st.pitch-t.movementY*e))});const z0="vectorzone-radar-range";let ms=O1;try{const t=Number(localStorage.getItem(z0));uo.some(e=>e===t)&&(ms=t)}catch{}function Fu(t){const e=G1(ms,t);if(e!==ms){ms=e;try{localStorage.setItem(z0,String(ms))}catch{}}}window.addEventListener("wheel",t=>{!zt||t.ctrlKey||t.metaKey||t.deltaY===0||(t.preventDefault(),Fu(t.deltaY<0))},{passive:!1});window.addEventListener("keydown",t=>{zt&&(t.code==="BracketLeft"?Fu(!1):t.code==="BracketRight"&&Fu(!0))});window.addEventListener("keydown",t=>{t.code==="KeyC"&&(k.bomber?.playerControlled?Hu=!Hu:Ro=!Ro),!he.alive&&(t.code==="ArrowLeft"||t.code==="ArrowRight")&&(ni=Cb(u0(k.tanks,Ze),ni,t.code==="ArrowRight"?1:-1))});function Ec(t,e,n){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;It.spawn(t+Math.sin(s)*n,.02,e+Math.cos(s)*n,0,0,0,20,Ce.scorch[0],Ce.scorch[1],Ce.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const Ka={cam:null},U0=4e3,ho=[];function kA(t){ho.push(t),ho.length>U0&&ho.shift()}const NA={samples:ho,limit:U0,reset:()=>{ho.length=0}};window.__vz={world:k,renderer:rt,debug:Ka,perf:NA,hud:Tt,get radarRange(){return ms},get threatBearing(){return C0()},get killfeed(){return zi},get mpShellOffsets(){return js},get mpPrediction(){return Ft},get mpAuthTank(){return al},get chase(){return Ro},get mpSession(){return je},get mpPlayers(){return Un},get enemyBodies(){return so},get rebuildLog(){return Ms},aa:Ya,camera:$e,turretObj:dn.group,step:(t,e)=>{for(let n=0;n<e;n++)r0(k,t)},get rebuilds(){return bl},get spectatorId(){return ni},get deathStage(){return dt?.stage??null},get deathLabel(){return Wa},post:ri,scene:et,command:a0,sample:t=>{const n=rt.getDrawingBufferSize(new Ne),i=Math.floor(n.x/2-96/2),s=Math.floor(n.y/2-96/2);if(t){ri.composer.renderToScreen=!1,ri.composer.render();const a=new Uint8Array(9216*4);return rt.readRenderTargetPixels(ri.composer.readBuffer,i,s,96,96,a),ri.composer.renderToScreen=!0,vp(a,96)}const r=new Rn(n.x,n.y,{type:Zn});rt.setRenderTarget(r),rt.render(et,$e);const o=new Uint8Array(9216*4);return rt.readRenderTargetPixels(r,i,s,96,96,o),rt.setRenderTarget(null),r.dispose(),vp(o,96)}};function vp(t,e){let n=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,d=t[c]+t[c+1]+t[c+2];s[a]+=d,d>60&&(n++,i[0]+=t[c],i[1]+=t[c+1],i[2]+=t[c+2])}n&&(i[0]/=n,i[1]/=n,i[2]/=n);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:n,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let vi=0,wo=performance.now(),Tc=0,wa=0,Mp=0;const Ou=Eb(De,Ad,()=>{zt=!0,Eo(),vi=0,wo=performance.now(),Ou.remove()});if(Ut)zt=!0,Eo(),vi=0,wo=performance.now(),Ou.remove();else if(!h0)document.body.append(Ou);else{const t=document.createElement("div");t.id="mp-connect",t.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(t),sn=document.createElement("div"),sn.id="mp-scoreboard",sn.hidden=!0,document.body.append(sn),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),Va=!0,sn&&(sn.hidden=!zt))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),Va=!1,sn&&(sn.hidden=!0))}),window.addEventListener("blur",()=>{Va=!1,sn&&(sn.hidden=!0)});const e=(i,s="")=>{ss=i,t.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${bo}`;const a=document.createElement("p");a.className="mp-lobby-sub";const l=i?.mode??ds,c=i?.map??hs,d=i?.ability??ps,f=i?.capacity??fs;a.textContent=`${f} PLAYER ${l.toUpperCase()} · ${c.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const g of i.players){const h=document.createElement("li"),S=document.createElement("i");S.style.background=`#${g.color.toString(16).padStart(6,"0")}`;const M=document.createElement("span");M.textContent=g.id===Ze?`${g.name} (YOU)`:g.name;const v=document.createElement("span");v.className="mp-ready-mark",v.textContent=i.ready.includes(g.id)?"READY":"—",h.append(S,M,v),u.append(h)}else{const g=document.createElement("li");g.textContent=s||"WAITING FOR PLAYERS",u.append(g)}const p=document.createElement("p");p.className="mp-lobby-status",p.textContent="CONNECTING…",ii=p;const m=document.createElement("div");if(m.className="mp-lobby-ready",i&&i.players.some(g=>g.id===Ze)){const g=i.ready.includes(Ze),h=document.createElement("button");h.type="button",h.textContent=g?"CANCEL READY":"READY",h.onclick=()=>je?.setReady(!g),m.append(h)}const _=()=>{const g=document.createElement("div");g.className="mp-lobby-qr";const h=document.createElement("img");h.width=190,h.height=190,h.alt="BUILDING QR…",h.className="mp-qr-loading",vn=h;const S=document.createElement("p");S.className="mp-qr-note",S.textContent="SCAN TO JOIN",bn=S;const M=document.createElement("input");M.type="text",M.readOnly=!0,M.className="mp-qr-link",M.placeholder="BUILDING JOIN LINK…",M.value=vs,Pu=M;const v=document.createElement("div");v.className="mp-qr-actions";const A=document.createElement("button");A.type="button",A.textContent="COPY QR",A.onclick=()=>{nA()};const R=document.createElement("button");return R.type="button",R.textContent="COPY LINK",R.onclick=()=>{iA()},v.append(A,R),g.append(h,S,M,v),g};if(ci==="host"){const g=document.createElement("div");g.className="mp-host-settings";const h=document.createElement("p");h.className="mp-qr-note",h.textContent="HOST SETTINGS",g.append(h);const S=document.createElement("div");S.className="mp-host-setting-row";const M=(J,K,U)=>{const L=document.createElement("label"),B=document.createElement("span");B.textContent=J;const W=document.createElement("select");for(const[ie,me]of K){const Re=document.createElement("option");Re.value=ie,Re.textContent=me,W.append(Re)}return W.value=U,L.append(B,W),S.append(L),W},v=M("MODE",[["ffa","FFA"],["tdm","TDM"]],i?.mode??ds),A=M("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??hs),R=M("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??ps),D=Math.max(2,i?.players.length??2),I=M("PLAYERS",Array.from({length:9-D},(J,K)=>{const U=K+D;return[String(U),String(U)]}),String(Math.max(D,i?.capacity??fs))),T=document.createElement("button");T.type="button",T.textContent="APPLY & RESTART LOBBY",T.onclick=()=>{je?.rehost({mode:v.value==="tdm"?"tdm":"ffa",map:A.value==="maze"?"maze":A.value==="classic"?"classic":"battleground",ability:R.value,players:Number(I.value)})};const E=document.createElement("p");E.className="mp-qr-note",E.textContent="Changing settings restarts the lobby and clears ready state.",g.append(S,T,E);const z=document.createElement("div");z.className="mp-lobby-code";const O=document.createElement("p");O.className="mp-qr-note",O.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const Y=document.createElement("input");Y.type="text",Y.readOnly=!0,Y.className="mp-online-code",Y.value=Kn;const q=document.createElement("button");q.type="button",q.textContent="COPY CODE",q.onclick=()=>{navigator.clipboard.writeText(Kn).then(()=>{O.textContent="JOIN CODE COPIED"}).catch(()=>{Y.select()})},z.append(O,Y,q),r.append(o,a,u,g,m,z,_(),p),tA()}else r.append(o,a,u,m,p);t.append(r),m0()};e(null,`CONNECTING TO ${bo}…`);const n=i=>{je=i,i.onWelcome=s=>{Cu=!1,Ze=s,he=k.tanks.find(r=>r.id===s)??k.tanks[0],e(je?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(ci==="join"&&(s.mode!==ds||s.map!==hs||s.ability!==ps||s.capacity!==fs)){const r=new URL(window.location.href);r.searchParams.set("players",String(s.capacity)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(r.toString()),120);return}e(s)},i.onStarted=()=>{ss=null,ii=null,zt=!0,Eo(),vi=0,wo=performance.now(),t.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{t.isConnected||document.body.append(t),t.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,t.append(r)},i.onClose=s=>{s&&(Cu=!0,Ft=null,zt=!1,t.isConnected||document.body.append(t),e(null,"CONNECTION LOST"),ii&&(ii.textContent="RECONNECTING…"))}};{t.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=ci==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Kn}…`,t.append(i),Sp(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-DBHkHqnU.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Kn,name:Zb,players:fs,map:hs,ability:ps,mode:ds,seed:p0,relayOnly:At.get("relay")==="1",turn:$b,token:jb};n(ci==="host"?new s(o):new r(o))}).catch(()=>{t.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",t.append(s)})}}function k0(t){requestAnimationFrame(k0);const e=performance.now(),n=Math.min((t-wo)/1e3,.25);wo=t,vi+=n,(!Ut||!De.director)&&st.active&&(st.active=!1,st.keys.clear());let i=a0(n);if(Ut){const x=i.aiOrder,P=k.tanks.find(N=>N.id===Ze);P?.alive&&Gh?i=km(k,Gh,P):i={...Ni(),firePressed:!0},x&&(i.aiOrder=x)}if(he.alive||(qa=!1),De.mouseAim&&!Ut&&zt&&he.alive&&!k.artilleryAim&&!k.bomber?.playerControlled&&document.pointerLockElement===rt.domElement){qa||(ml=he.heading+he.turretYaw,Co=he.gunPitch,qa=!0);const x=ll(ml,he.heading+he.turretYaw),P=Co-he.gunPitch;i.turretYaw=Math.max(-Ca,Math.min(Ca,x*2.6)),i.gunPitch=Math.max(-Ca,Math.min(Ca,P*2.6))}if(document.pointerLockElement===rt.domElement&&(k.artilleryAim!==null||k.bomber?.playerControlled||k.phase==="over")&&document.exitPointerLock(),ci==="host"&&zt&&(document.hidden?gc=!0:gc&&(gc=!1,Tt.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),Vi&&(Vi.hidden=!De.showUi||!zt||k.phase==="over"),Uu){const x=je?In?.powerups:k.powerups;if(x){const N=[x.missile,x.supertank,x.bomber,x.artillery];D0.forEach((ee,C)=>{ee.disabled=!N[C],ee.classList.toggle("ready",N[C])})}const P=k.abilities.get(Ze);ku&&(ku.textContent=P?`DEPLOY ${P.charges}`:"DEPLOY")}je&&!zt&&m0(),je&&sn&&Va&&zt&&(sn.hidden=!1,sA()),zt&&k.artilleryAim&&Mc&&(ap.set(Wn.x,Wn.y),op.setFromCamera(ap,$e),op.ray.intersectPlane(EA,Sc)&&(i.artilleryAim={x:Sc.x,z:Sc.z}),Wn.click&&(i.artilleryFire=!0),Wn.cancel&&(i.artilleryCancel=!0));const s=[];let r=0,o=0;if(je){if(zt){const x=je.consume();if(x){qh=Ab(k,x.snapshot,{previous:x.previous,alpha:x.alpha,localTankId:Ze}),Un=new Map(x.snapshot.players.map(ge=>[ge.id,ge])),In=Un.get(Ze)??null;const P=In?.color;k.mode==="tdm"?cl.color.setHex(he.team===0?3800939:16729139):P!==void 0&&cl.color.setHex(P),k.artilleryAim=In?.artilleryAim??null,k.artilleryWatchUntil=In?.artilleryWatchUntil??0;const N=x.snapshot.tanks.find(ge=>ge.id===Ze);al=N??null;const ee=k.artilleryAim!==null||k.tick<k.artilleryWatchUntil;if(!N||!N.alive||ee||k.bomber?.playerControlled===!0)Ft=null;else if(Ft?x.snapshot.tick!==Vh&&eA(Ft,N):Du(N),Vh=x.snapshot.tick,Ft){for(io=Math.min(io+n,rn*4);io>=rn;){const ge={...he,...Ft};gm(ge,i,rn,k.arenaHalf),Ft.x=ge.x,Ft.z=ge.z,Ft.heading=ge.heading,Ft.speed=ge.speed,Ft.turretYaw=ge.turretYaw,Ft.gunPitch=ge.gunPitch,io-=rn}he.x=Ft.x,he.z=Ft.z,he.heading=Ft.heading,he.speed=Ft.speed,he.turretYaw=Ft.turretYaw,he.gunPitch=Ft.gunPitch}const C=new Set(k.shells.map(ge=>ge.id));for(const ge of js.keys())C.has(ge)||js.delete(ge);for(const ge of k.shells)if(ge.owner===Ze&&!js.has(ge.id)){const se=Jb();se&&js.set(ge.id,se)}s.push(...x.events),o=1}}zt&&je.connected&&(i.aimDir=_u(he),je.sendCommand(i),Eo(i)),zt&&performance.now()-Xh>2e3&&(Xh=performance.now(),je.connectionInfo().then(x=>{Zr=x})),vi=0}else if(zt&&k.phase!=="over"){if(!Ut&&k.tick>0){const x=yt.heading+yt.turretYaw,P=Math.cos(yt.gunPitch);i.aimDir=[P*Math.sin(x),Math.sin(yt.gunPitch),P*Math.cos(x)]}for(;vi>=rn;){const x=performance.now();je||Qb(k),r0(k,[i]),Eo(i),r+=performance.now()-x,s.push(...k.events),vi-=rn,o++}je||(Fi=Math.max(0,Math.min(1,vi/rn)))}else vi=0,Fi=1;(o>0||k.artilleryAim===null)&&(Wn.click=!1,Wn.cancel=!1);const a=performance.now();Cr=4,he=k.tanks.find(x=>x.id===Ze)??k.tanks[0],$s(he,yt),he.alive&&(dt=null,Wa=null),Sa(sr,he.hull,"player-hull"),Sa(dn,he.turret,"player-turret");const l=k.volcano.state,c=l==="erupt"?50:l==="rumble"?18:l==="cooldown"?10:3;for(yc+=n;yc>=1/c;){yc-=1/c;const x=l==="erupt",P=x?45:l==="rumble"?28:12,N=x&&Math.random()<.4;It.spawn(En.crater.x+(Math.random()-.5)*P,En.crater.y+(Math.random()-.5)*8,En.crater.z+(Math.random()-.5)*P,(Math.random()-.5)*(x?12:4)+(x?6:0),(x?16:6)+Math.random()*(x?14:5),(Math.random()-.5)*(x?12:4),(x?10:5)+Math.random()*(x?8:4),N?Ce.hazard[0]:Ce.smoke[0]*1.4,N?Ce.hazard[1]:Ce.smoke[1]*1.4,N?Ce.hazard[2]:Ce.smoke[2]*1.4,(x?12:l==="rumble"?6:2.5)+Math.random()*(x?18:5))}if(En.volcanoMat.color.setHex(l==="erupt"?16739115:l==="rumble"?9062944:qn[De.palette%qn.length].dim),zt&&k.phase==="play")for(const x of Ya.update(n,Math.random,yd(he.heading,he.turretYaw)))if(x.kind==="tracer")It.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*80,x.dir[1]*80,x.dir[2]*80,.18,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],7);else{for(let P=0;P<10;P++){const N=Math.random()*Math.PI*2,ee=(Math.random()-.5)*2,C=Math.hypot(Math.sin(N),ee,Math.cos(N))||1;It.spawn(x.pos[0],x.pos[1],x.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(N)/C,ee/C,Math.cos(N)/C)}for(let P=0;P<24;P++){const N=Math.random()*Math.PI*2,ee=(Math.random()-.5)*2,C=12+Math.random()*10;It.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(N)*C,ee*C,Math.cos(N)*C,1+Math.random()*.6,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],1.5+Math.random()*1.5)}}else Ya.clear();It.update(n);const d=k.bomber?.playerControlled?k.bomber:null,f=d?d.pos[0]:he.x,u=d?d.pos[2]:he.z,p=d?260:200,m=d?300:220;sr.group.visible=he.alive&&!k.bomber?.playerControlled;let _=0;for(const x of k.structures){let P=Lu.get(x.id);P||(P=x0(x.grid,_0(x.kind),x.indestructible===!0,v0(x.kind)),P.group.position.set(x.x,0,x.z),et.add(P.group),Lu.set(x.id,P)),cA(P,x.grid,`${x.kind}#${x.id}`),P.group.visible=Math.hypot(x.x-f,x.z-u)<p,P.group.visible&&_++}if(k.rubbleRev!==jh&&t>=Jh){jh=k.rubbleRev,Jh=t+120;const x=_b(k.rubble);ul.geometry.dispose(),dl.geometry.dispose(),ul.geometry=x.faces,rd(dl,x.edges),bl++}for(const x of k.chunks){let P=ya.get(x.id);P||(P=ao(vb(x.cells),bd),ya.set(x.id,P),et.add(P));const N=Vn(x);!je&&N._px!==void 0&&Fi<1?(Ye.x=fn(N._px,x.pos[0]),Ye.y=fn(N._py,x.pos[1]),Ye.z=fn(N._pz,x.pos[2]),P.position.set(Ye.x,Ye.y,Ye.z),P.rotation.set(fn(N._pa,x.angle)*.7,fn(N._pa,x.angle),0)):(P.position.set(x.pos[0],x.pos[1],x.pos[2]),P.rotation.set(x.angle*.7,x.angle,0))}for(const[x,P]of ya)k.chunks.some(N=>N.id===x)||(et.remove(P),P.geometry.dispose(),ya.delete(x));for(const x of k.mines){let P=Ea.get(x.id);if(!P){const N=$t(uA,x.armed?ep:Qh);et.add(N),P={lines:N,armed:x.armed},Ea.set(x.id,P)}P.armed!==x.armed&&(P.armed=x.armed,P.lines.material=x.armed?ep:Qh),P.lines.position.set(x.x,0,x.z),P.lines.visible=x.armed||Math.floor(k.tick/8)%2===0}for(const[x,P]of Ea)k.mines.some(N=>N.id===x)||(et.remove(P.lines),P.lines.geometry.dispose(),Ea.delete(x));for(const x of k.shells){const P=js.get(x.id),N=P?.[0]??0,ee=P?.[1]??0,C=P?.[2]??0;jr(x,Ye),It.spawn(Ye.x+N,Ye.y+ee,Ye.z+C,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],2.5)}for(const x of k.droneShots)It.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*45,x.dir[1]*45,x.dir[2]*45,.06,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],2);for(const x of k.tanks){if(x.id===Ze)continue;let P=so.get(x.id);if(!P){if(x.stationary){const N=ht(x.team===0?3800939:16729139,2.4),ee=x.team===0?Hb:Fb,C=x.dormant?ee:N;P={hull:ir(x.hull,C),turret:ir(x.turret,C),turretMats:{active:N,dim:ee}}}else{const N=je&&x.human?Un.get(x.id)?.color:void 0,ee=je?N!==void 0?Zh(N):Kr:k.mode==="tdm"?x.team===0?Ga:Kr:To;P={hull:ir(x.hull,ee),turret:ir(x.turret,ee)}}P.turret.group.position.set(x.turretPivot.x,x.turretPivot.y,x.turretPivot.z),P.turret.group.rotation.order="YXZ",P.hull.group.add(P.turret.group),et.add(P.hull.group),so.set(x.id,P)}if(Sa(P.hull,x.hull,`tank${x.id}-hull`),Sa(P.turret,x.turret,`tank${x.id}-turret`),!P.turretMats){const N=je&&x.human?Un.get(x.id)?.color:void 0,ee=k.mode==="tdm"?x.team===he.team?Ga:Kr:je?N!==void 0?Zh(N):Kr:To;P.hull.lines.material!==ee&&(P.hull.lines.material=ee,P.turret.lines.material=ee)}if(P.turretMats){const N=!x.dormant&&x.warmupUntil!==void 0&&k.tick<x.warmupUntil,ee=Math.floor(k.tick/5)%2===0,C=x.dormant||N&&!ee?P.turretMats.dim:P.turretMats.active;P.hull.lines.material!==C&&(P.hull.lines.material=C,P.turret.lines.material=C)}$s(x,Bt),P.hull.group.visible=x.alive&&Math.hypot(Bt.x-f,Bt.z-u)<m,P.hull.group.position.set(Bt.x,0,Bt.z),P.hull.group.rotation.y=Bt.heading,P.turret.group.rotation.y=Bt.turretYaw,P.turret.group.rotation.x=-Bt.gunPitch}for(const[x,P]of so)k.tanks.some(N=>N.id===x)||(et.remove(P.hull.group),so.delete(x));for(const x of k.missiles){let P=Ta.get(x.id);if(!P){P=ao(AA(),Ob);const ee=new kt(P0,Bb);ee.position.z=.25,P.add(ee);const C=new yx(CA);C.scale.set(1.6,1.6,1.6),P.add(C),Ta.set(x.id,P),et.add(P)}jr(x,Ye),P.position.set(Ye.x,Ye.y,Ye.z),P.scale.setScalar(x.scale);const N=new H(x.dir[0],x.dir[1],x.dir[2]).normalize();P.quaternion.setFromUnitVectors(new H(0,0,1),N);for(let ee=0;ee<2;ee++){const C=(2.2+ee*.8)*x.scale;It.spawn(Ye.x-N.x*C,Ye.y-N.y*C,Ye.z-N.z*C,-N.x*2+(Math.random()-.5),Math.random()-.5,-N.z*2+(Math.random()-.5),.45+ee*.15,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],1.3*x.scale,N.x,N.y,N.z)}}for(const[x,P]of Ta)k.missiles.some(N=>N.id===x)||(et.remove(P),P.geometry.dispose(),Ta.delete(x));for(const x of k.defenseShots)jr(x,Ye),It.spawn(Ye.x,Ye.y,Ye.z,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],1.3);k.bomber?(gi||(gi=ao(wA(),f0),et.add(gi)),jr(k.bomber,Ye),gi.position.set(Ye.x,Ye.y,Ye.z),gi.rotation.y=Math.atan2(k.bomber.dir[0],k.bomber.dir[2])):gi&&(et.remove(gi),gi.geometry.dispose(),gi=null),k.bomber?.playerControlled&&k.bomberAim?(ar.visible=!0,ar.position.set(k.bomberAim.x,.1,k.bomberAim.z),ar.rotation.y=Math.atan2(k.bomber.dir[0],k.bomber.dir[2])):ar.visible=!1,k.artilleryAim?(lr.visible=!0,lr.position.set(k.artilleryAim.x,.15,k.artilleryAim.z),lr.rotation.y=t/4e3,A0.opacity=.55+.45*(.5+.5*Math.sin(t/160))):lr.visible=!1;for(const x of k.drones){if(!x.active||!x.alive)continue;let P=ba.get(x.id);P||(P=$t(mA,x.team===0?Ga:Kr),et.add(P),ba.set(x.id,P));const N=Vn(x);!je&&N._px!==void 0&&Fi<1?(Ye.x=fn(N._px,x.x),Ye.y=fn(N._py,x.y),Ye.z=fn(N._pz,x.z)):(Ye.x=x.x,Ye.y=x.y,Ye.z=x.z),P.position.set(Ye.x,Ye.y+Math.sin(t/180+x.id)*.25,Ye.z),P.rotation.y=Math.atan2(x.dirX,x.dirZ)}for(const[x,P]of ba){const N=k.drones.find(ee=>ee.id===x);N&&N.active&&N.alive||(et.remove(P),P.geometry.dispose(),ba.delete(x))}const g=new Set;for(const x of k.telegraphs){const P=.5+.5*Math.sin(t/90),N=x.kind==="volcano"?32:x.kind==="artillery"?24:16;for(let ee=0;ee<N;ee++){const C=ee/N*Math.PI*2;It.spawn(x.x+Math.sin(C)*x.radius,.05,x.z+Math.cos(C)*x.radius,0,0,0,.12,Ce.hazard[0]*P,Ce.hazard[1]*P,Ce.hazard[2]*P,x.kind==="volcano"?1.2:x.kind==="artillery"?.9:.5,Math.cos(C),0,-Math.sin(C))}if(x.kind==="volcano"||x.kind==="meteor"||x.kind==="artillery"){const C=1-Math.max(0,x.impactTick-k.tick)/90,ge=85*(1-C)*(1-C)+1;for(let se=0;se<7;se++)It.spawn(x.x+Math.sin(se*.7+t/200)*.5,ge+se*1.4,x.z+Math.cos(se*.7+t/200)*.5,-1.5,-22,-1.5,.25,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],2.2)}if(x.kind==="bomb"){const ee=`${x.impactTick}:${x.x.toFixed(2)}:${x.z.toFixed(2)}`;g.add(ee);let C=Aa.get(ee);C||(C=$t(_A,vA),et.add(C),Aa.set(ee,C));const ge=x.startTick??x.impactTick-90,se=Math.max(1,x.impactTick-ge),oe=Math.max(0,Math.min(1,(k.tick-ge)/se)),ae=x.sx??x.x,Be=x.sy??22,Se=x.sz??x.z,Le=ae+(x.x-ae)*oe,ot=Se+(x.z-Se)*oe,_t=Be*(1-oe*oe)+.25;C.position.set(Le,_t,ot),C.rotation.set(t/90+x.x,t/140+x.z,t/110),It.spawn(Le,_t+.15,ot,0,-3,0,.12,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],.7)}}for(const[x,P]of Aa)g.has(x)||(et.remove(P),P.geometry.dispose(),Aa.delete(x));for(const x of k.fences){const P=_s(k,x);let N=xc.get(x.id);if(P&&!N){const ee=[],C=Math.hypot(x.bx-x.ax,x.bz-x.az),ge=Math.max(2,Math.floor(C/.6));for(let se=0;se<=ge;se++){const oe=se/ge,ae=x.ax+(x.bx-x.ax)*oe,Be=x.az+(x.bz-x.az)*oe;ee.push(ae,0,Be,ae,x.height,Be)}ee.push(x.ax,x.height,x.az,x.bx,x.height,x.bz),ee.push(x.ax,.05,x.az,x.bx,.05,x.bz),N=$t(ee,x.kind==="gate"?np:tp),xc.set(x.id,N),et.add(N)}else!P&&N&&(et.remove(N),N.geometry.dispose(),xc.delete(x.id))}const h=.45+.25*Math.sin(t/180);tp.opacity=h,np.opacity=h;const S=k.stormUntil>k.tick;if(fl.visible=S,S){let x=0;for(let P=0;P<3;P++)for(let N=0;N<24;N++){const ee=N/24*Math.PI*2,C=(N+1)/24*Math.PI*2,ge=130+P*18+Math.sin(ee*3+t/400+P)*10,se=130+P*18+Math.sin(C*3+t/400+P)*10;Ii[x++]=Math.sin(ee)*520,Ii[x++]=ge,Ii[x++]=Math.cos(ee)*520,Ii[x++]=Math.sin(C)*520,Ii[x++]=se,Ii[x++]=Math.cos(C)*520}Wr(fl,Ii),b0.opacity=.3+.25*Math.sin(t/300)}if(k.sky.meteors)for(vc+=n;vc>.35;){vc-=.35;const x=Math.random()*Math.PI*2;It.spawn(Math.sin(x)*400,150+Math.random()*60,Math.cos(x)*400,-Math.sin(x)*60-20,-35,-Math.cos(x)*60,1.2,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],6)}_n*=Math.exp(-n*6);const M=k.lavaPools.map(x=>`${x.x.toFixed(1)},${x.z.toFixed(1)},${x.markerRadius.toFixed(1)},${x.untilTick}`).join("|");if(M!==ip){ip=M;const x=[],P=[];for(const N of k.lavaPools){const ee=N.markerRadius;for(let C=0;C<32;C++){const ge=C/32*Math.PI*2,se=(C+1)/32*Math.PI*2;x.push(N.x+Math.sin(ge)*ee,.07,N.z+Math.cos(ge)*ee,N.x+Math.sin(se)*ee,.07,N.z+Math.cos(se)*ee),P.push(N.x,.03,N.z,N.x+Math.sin(ge)*ee,.03,N.z+Math.cos(ge)*ee,N.x+Math.sin(se)*ee,.03,N.z+Math.cos(se)*ee)}}Wr(Iu,x.length?x:new Float32Array(6)),Iu.visible=k.lavaPools.length>0,rr.geometry.dispose(),rr.geometry=new pt,rr.geometry.setAttribute("position",new ct(P,3)),rr.visible=P.length>0}for(S0.opacity=.65+.35*(.5+.5*Math.sin(t/180)),y0.opacity=.1+.06*(.5+.5*Math.sin(t/180)),_c+=n;_c>.12&&k.lavaPools.length;){_c-=.12;const x=k.lavaPools[Math.floor(Math.random()*k.lavaPools.length)];It.spawn(x.x+(Math.random()-.5)*x.radius,.1,x.z+(Math.random()-.5)*x.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],.7)}const v=k.caltrops.map(x=>`${x.id}:${x.x.toFixed(1)}:${x.z.toFixed(1)}`).join("|");if(v!==sp){sp=v;const x=[],P=[];for(const N of k.caltrops){const ee=N.radius;for(let C=0;C<16;C+=2){const ge=C/16*Math.PI*2,se=(C+1)/16*Math.PI*2;x.push(N.x+Math.sin(ge)*ee,.09,N.z+Math.cos(ge)*ee,N.x+Math.sin(se)*ee,.09,N.z+Math.cos(se)*ee)}for(let C=0;C<16;C++){const ge=C/16*Math.PI*2,se=(C+1)/16*Math.PI*2;P.push(N.x,.03,N.z,N.x+Math.sin(ge)*ee,.03,N.z+Math.cos(ge)*ee,N.x+Math.sin(se)*ee,.03,N.z+Math.cos(se)*ee)}for(let C=0;C<24;C++){const ge=rp(N.id*31+C)*Math.PI*2,se=Math.sqrt(rp(N.id*57+C+7))*ee*.82,oe=N.x+Math.sin(ge)*se,ae=N.z+Math.cos(ge)*se;x.push(oe-.26,.16,ae,oe+.26,.16,ae,oe,.16,ae-.26,oe,.16,ae+.26,oe,.02,ae,oe,.46,ae,oe-.2,.04,ae,oe+.2,.34,ae,oe+.2,.04,ae,oe-.2,.34,ae,oe,.04,ae-.2,oe,.34,ae+.2,oe,.04,ae+.2,oe,.34,ae-.2)}}Wr(zu,x.length?x:new Float32Array(6)),zu.visible=k.caltrops.length>0,or.geometry.dispose(),or.geometry=new pt,or.geometry.setAttribute("position",new ct(P,3)),or.visible=P.length>0}if(E0.opacity=.8+.2*(.5+.5*Math.sin(t/220)),T0.opacity=.04+.03*(.5+.5*Math.sin(t/220)),hl.visible=Ao,Ao){let x=0;const P=(...N)=>{for(const ee of N)lp[x++]=ee};for(const N of k.tanks){const ee=k.brains.get(N.id);if(!(!ee||!N.alive)&&(ee.debug.intent&&P(N.x,1.4,N.z,ee.debug.intent[0],1.4,ee.debug.intent[2]),ee.aim)){const C=N.heading+N.turretYaw,ge=ee.debug.err||.05;for(const se of[-1,1])P(N.x,1.4,N.z,N.x+Math.sin(C+ge*se)*20,1.4,N.z+Math.cos(C+ge*se)*20)}}Wr(hl,lp.subarray(0,x))}for(const x of s){if(x.kind==="superSpawn")Tt.alert("SUPERTANK INBOUND");else if(x.kind==="bomberInbound")Tt.alert("BOMBER RUN");else if(x.kind==="volcanoRumble")Tt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(x.kind==="volcanoErupt")Tt.alert("ERUPTION");else if(x.kind==="matchEnd")Tt.alert("MATCH COMPLETE");else if(x.kind==="kill"&&x.what==="bomber")Tt.alert("BOMBER DOWN");else if(x.kind==="scanPing")x.owner===void 0?(Tt.alert("SCAN PING"),x.pos&&Zs.push({x:x.pos[0],z:x.pos[2],born:t})):x.owner===Ze&&x.pos&&Zs.push({x:x.pos[0],z:x.pos[2],born:t});else if(x.kind==="powerupEarned"){const P=x.powerup==="missile"?"MISSILE STRIKE [1]":x.powerup==="supertank"?"SUPERTANK [2]":x.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";Tt.alert(`${P} READY`)}else if(x.kind==="powerupUsed"&&x.powerup!=="artillery"){const P=x.powerup==="missile"?"MISSILE AWAY":x.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Tt.alert(P)}else x.kind==="baseCaptured"?Tt.alert(`${x.team===0?"GREEN":"RED"} CAPTURED THE ${x.baseTeam===0?"GREEN":"RED"} BASE`):x.kind==="baseStageCaptured"?Tt.alert(`${x.team===0?"GREEN":"RED"} TOOK ${x.baseTeam===0?"GREEN":"RED"} BASE STAGE ${x.stage}/${x.stages}`):x.kind==="droneLaunched"?Tt.alert(x.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):x.kind==="aiOrder"&&x.team===he.team?(xp=x.order,Tt.alert(x.order==="follow"?"SQUAD: FOLLOW ME":x.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):x.kind==="ionStorm"?Tt.alert("ION STORM — RADAR DOWN"):x.kind==="meteorInbound"?Tt.alert("METEOR INBOUND"):x.kind==="missileLock"||(x.kind==="selfDestructArmed"&&x.id===Ze?Tt.alert("SELF-DESTRUCT ARMED — 10s"):x.kind==="bombTelegraph"?cp=t:x.kind==="artilleryCalled"&&Tt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(x.kind==="fire"&&x.owner===Ze&&(_n=Math.min(.35,_n+.035)),x.kind==="explosion"){const P=Math.hypot(x.pos[0]-he.x,x.pos[2]-he.z);_n=Math.min(1,_n+Pb(P,x.radius,x.source))}if(x.kind==="tankKilled"&&x.id===Ze&&(_n=Math.min(.8,_n+.3)),x.kind==="tankKilled"){if(x.id===Ze){Kh=x.by,dt=kb(t,x.pos,x.by,k.bomber?.id??null),Wa=`KILLED BY: ${Ub({by:x.by,cause:x.cause,source:x.source,killerKind:x.by===null?void 0:k.brains.get(x.by)?.kind})}`,ni=null;const P=x.by!==null?Un.get(x.by)?.name:null;zi.push({text:x.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":x.by===null?"THE ZONE KILLED YOU":P?`${P} KILLED YOU`:"ENEMY KILLED YOU",born:t})}else if(x.cause==="selfDestruct")zi.push({text:"ENEMY SELF-DESTRUCTED",born:t});else if(x.by===Ze){const P=Un.get(x.id)?.name;zi.push({text:P?`YOU KILLED ${P}`:`YOU KILLED ${k.brains.get(x.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:t})}else if(je){const P=x.by!==null?Un.get(x.by)?.name:null,N=Un.get(x.id)?.name;P?zi.push({text:`${P} KILLED ${N??"TANK"}`,born:t}):N&&zi.push({text:`${N} DESTROYED`,born:t})}}else x.kind==="kill"&&x.by===Ze&&zi.push({text:x.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:t});if(x.kind==="blockDestroyed"&&x.by!==Ze&&Math.hypot(x.pos[0]-he.x,x.pos[2]-he.z)<4&&(_n=Math.min(.5,_n+Db(Math.hypot(x.pos[0]-he.x,x.pos[2]-he.z)))),x.kind==="fire"){const P=x.owner===Ze?wu(he):null,N=P?.[0]??x.pos[0],ee=P?.[1]??x.pos[1],C=P?.[2]??x.pos[2];for(let ge=0;ge<8;ge++)It.spawn(N,ee,C,x.dir[0]*12+(Math.random()-.5)*6,x.dir[1]*12+(Math.random()-.5)*6,x.dir[2]*12+(Math.random()-.5)*6,.15,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],.6)}else if(x.kind==="blockDestroyed")for(let P=0;P<6;P++)It.spawn(x.pos[0],x.pos[1],x.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Ce.spark[0],Ce.spark[1],Ce.spark[2],.4);else if(x.kind==="shellImpact"){Ec(x.pos[0],x.pos[2],1.2);for(let P=0;P<10;P++)It.spawn(x.pos[0],x.pos[1]+.1,x.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Ce.spark[0],Ce.spark[1],Ce.spark[2],.4)}else if(x.kind==="explosion"){x.pos[1]<5&&Ec(x.pos[0],x.pos[2],x.radius);for(let P=0;P<40;P++){const N=Math.random()*Math.PI*2,ee=4+Math.random()*8;It.spawn(x.pos[0],x.pos[1]+.2,x.pos[2],Math.sin(N)*ee,Math.random()*9,Math.cos(N)*ee,.7,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],.8)}}else if(x.kind==="tankKilled"){Ec(x.pos[0],x.pos[2],2.5);for(let P=0;P<60;P++){const N=Math.random()*Math.PI*2,ee=3+Math.random()*10;It.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(N)*ee,Math.random()*12,Math.cos(N)*ee,1,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],.9)}}}const A=he.alive||je?[]:u0(k.tanks,Ze);if(!he.alive&&dt){const x=dt.stage,P=dt.killerId,N=P!==null&&(k.bomber?.alive===!0&&k.bomber.id===P||A.some(ee=>ee.id===P));dt=Nb(dt,t,N),x==="explosion"&&dt.stage==="killer"&&!dt.focusPos&&(dt={...dt,focusPos:[$e.position.x,$e.position.y,$e.position.z]})}const R=!dt||dt.stage==="spectator";he.alive?ni=null:R&&A.length&&(ni===null?ni=A.find(x=>x.id===Kh)?.id??A[0].id:A.some(x=>x.id===ni)||(ni=A[0].id));const D=R?A.find(x=>x.id===ni)??null:null;k.phase==="over"&&!up&&R&&(up=!0,bA()),sr.group.position.set(yt.x,0,yt.z),sr.group.rotation.y=yt.heading,dn.group.position.set(he.turretPivot.x,he.turretPivot.y,he.turretPivot.z),dn.group.rotation.y=yt.turretYaw,dn.group.rotation.x=-yt.gunPitch;const I=k.artilleryAim!==null||k.tick<k.artilleryWatchUntil;if(no.near=I?300:60,no.far=I?900:260,Mc=!1,Ut&&De.director&&(!De.directorFirstPerson||!he.alive))LA(n),no.near=300,no.far=1200;else if(Ut&&De.director&&De.directorFirstPerson)Ra.set(0,he.turret.size.y*pe+.25,-.9),dn.group.updateWorldMatrix(!0,!1),$e.position.copy(Ra).applyMatrix4(dn.group.matrixWorld),$e.quaternion.setFromRotationMatrix(dn.group.matrixWorld).multiply(fp);else if(Ka.cam)$e.position.set(...Ka.cam.p),$e.lookAt(...Ka.cam.l);else if(I)Mc=!0,$e.position.set(0,SA,.01),$e.lookAt(0,0,0);else if(!je&&dt?.stage==="explosion"){const P=(t-dt.startedAt)/1e3*.25;$e.position.set(dt.pos[0]+Math.sin(P)*7,dt.pos[1]+3.5,dt.pos[2]+Math.cos(P)*7),$e.lookAt(dt.pos[0],dt.pos[1],dt.pos[2])}else if(!je&&dt?.stage==="killer"){dt.focusPos&&$e.position.set(...dt.focusPos);const x=dt.killerId,P=k.bomber?.alive&&k.bomber.id===x?k.bomber:null,N=k.tanks.find(ee=>ee.alive&&ee.id===x);P?$e.lookAt(P.pos[0],P.pos[1],P.pos[2]):N?($s(N,Bt),$e.lookAt(Bt.x,1.2,Bt.z)):$e.lookAt(dt.pos[0],dt.pos[1],dt.pos[2])}else if(!he.alive&&D)$s(D,es),$e.position.set(es.x-Math.sin(es.heading)*12,6.5,es.z-Math.cos(es.heading)*12),$e.lookAt(es.x,1.2,es.z);else if(!he.alive)$e.position.set(yt.x+6,4,yt.z+6),$e.lookAt(yt.x,1,yt.z);else if(k.bomber?.playerControlled){const x=k.bomber;jr(x,Ye),Hu&&k.bomberAim?($e.position.set(Ye.x-x.dir[0]*1.5,Ye.y-4,Ye.z-x.dir[2]*1.5),$e.lookAt(k.bomberAim.x,.3,k.bomberAim.z)):($e.position.set(Ye.x-x.dir[0]*18,Ye.y+6,Ye.z-x.dir[2]*18),$e.lookAt(Ye.x+x.dir[0]*20,Ye.y-2,Ye.z+x.dir[2]*20))}else Ro?($e.position.set(yt.x-Math.sin(yt.heading)*12,6.5,yt.z-Math.cos(yt.heading)*12),$e.lookAt(yt.x,1.2,yt.z)):(Ra.set(0,he.turret.size.y*pe+.25,-.9),dn.group.updateWorldMatrix(!0,!1),$e.position.copy(Ra).applyMatrix4(dn.group.matrixWorld),$e.quaternion.setFromRotationMatrix(dn.group.matrixWorld).multiply(fp));De.shake&&!(Ut&&De.director&&!De.directorFirstPerson)&&_n>.001&&dt?.stage!=="killer"&&($e.position.x+=(Math.random()-.5)*_n,$e.position.y+=(Math.random()-.5)*_n,$e.position.z+=(Math.random()-.5)*_n);const T=performance.now()-a;rt.info.reset();const E=performance.now();ri.render(t/1e3);const z=performance.now()-E,O=rt.info.render.calls,Y=rt.info.render.triangles,q=performance.now();if(he.alive){const x=_u(he),P=zr(he,[0,pe,he.turret.size.z/2*pe+.15]),N=XE(k,P,x,400,0);Ht[0]=P[0],Ht[1]=P[1],Ht[2]=P[2],Ht[3]=N.pos[0],Ht[4]=N.pos[1],Ht[5]=N.pos[2];const ee=.5;Ht[6]=N.pos[0]-ee,Ht[7]=N.pos[1],Ht[8]=N.pos[2],Ht[9]=N.pos[0]+ee,Ht[10]=N.pos[1],Ht[11]=N.pos[2],Ht[12]=N.pos[0],Ht[13]=N.pos[1],Ht[14]=N.pos[2]-ee,Ht[15]=N.pos[0],Ht[16]=N.pos[1],Ht[17]=N.pos[2]+ee,Wr(Xa,Ht),Xa.visible=!0}else Xa.visible=!1;const J=performance.now()-q,K=performance.now(),U=new Set,L=new Map,B=new Map;for(const x of k.tanks)$s(x,Bt),L.set(x.id,Bt.heading),B.set(x.id,Bt.turretYaw),(k.brains.get(x.id)?.kind==="super"||x.variant==="super")&&U.add(x.id);const W=k.structures.filter(x=>(x.kind==="scan"||x.kind==="beacon"&&x.owner===Ze)&&x.grid.cells.some(P=>P)).map(x=>({x:x.x,z:x.z}));for(;Zs.length&&t-Zs[0].born>=1200;)Zs.shift();const ie=Zs.map(x=>({x:x.x,z:x.z,progress:W1(t,x.born)})).filter(x=>x.progress!==null),me=k.abilities.get(Ze),Re=k.bases.find(x=>x.team===he.team),Xe=k.mode==="tdm"&&he.alive&&Re!==void 0&&Math.hypot(he.x-Re.repairX,he.z-Re.repairZ)<=Re.repairRadius,He=k.mode==="tdm"?k.tanks.filter(x=>x.id!==Ze&&x.alive&&x.team===he.team).map(x=>($s(x,Bt),{id:x.id,x:Bt.x,z:Bt.z,heading:Bt.heading,turretYaw:Bt.turretYaw,super:k.brains.get(x.id)?.kind==="super"})):[],Z=me?od.find(x=>x.id===me.id):void 0,ne=me&&Z&&Tr.includes(me.id)?{code:Z.code,charges:me.charges,cooldownFrac:me.cooldownUntil<=k.tick?1:1-(me.cooldownUntil-k.tick)/Math.max(1,Xy(me.id))}:null;Tt.draw({tick:k.tick,heading:yt.heading,turretYaw:yt.turretYaw,x:yt.x,z:yt.z,radarRange:ms,known:k.awareness.get(Ze),contactColors:je?new Map([...Un.values()].filter(x=>x.id!==Ze).map(x=>[x.id,k.mode==="tdm"?he.team===0?16729139:3800939:x.color])):new Map,tankHeadings:L,tankTurrets:B,missiles:k.missiles.map(x=>({id:x.id,x:x.pos[0],z:x.pos[2],heading:Math.atan2(x.dir[0],x.dir[2]),targeted:x.targetId===Ze,scale:x.scale,mode:x.mode,owner:x.owner,owned:x.owner===Ze})),missileLocks:k.missiles.filter(x=>x.alive&&x.targetId===Ze).length,pointDefense:he.pointDefense===!0,scanners:W,scanPulses:ie,bomber:k.bomber?{x:k.bomber.pos[0],z:k.bomber.pos[2],heading:Math.atan2(k.bomber.dir[0],k.bomber.dir[2])}:null,bomberBlip:k.bomber?.playerControlled===!0||t-cp<3e3,superIds:U,storm:k.stormUntil>k.tick,score:je?In?.score??0:k.score,lives:je?In?.lives??0:k.lives,mode:k.mode,team:he.team,teamScores:k.teamScores,allies:He,bases:k.bases.flatMap(x=>x.stages.map(P=>({team:x.team,x:P.x,z:P.z,radius:P.radius}))),captures:k.captures,squadOrder:xp,repairing:Xe,cooldownFrac:1-Math.min(1,he.cooldown/(Sm*he.stats.fireRateMul)),secondsLeft:Math.max(0,(k.matchTicks-k.tick)/60),palette:qn[De.palette%qn.length],alive:he.alive,status:qh.get(Ze)??Rb(he),killfeed:zi,threatBearing:C0(),elevation:yt.gunPitch,selfDestructSeconds:je||he.selfDestructTick===null?null:Math.max(0,(he.selfDestructTick-k.tick)/60),spectator:!je&&D?{label:wb(D,k.brains.get(D.id)?.kind),secondsLeft:Math.max(0,(k.respawnTick-k.tick)/60)}:null,deathcam:!je&&dt&&dt.stage!=="spectator"?Wa:null,respawnReady:je?!he.alive&&In!==null&&In.respawnTick>0&&k.tick>=In.respawnTick:R&&!he.alive&&k.respawnTick>0&&k.tick>=k.respawnTick,ability:ne,mineBlips:k.mines.filter(x=>x.owner===Ze).map(x=>({x:x.x,z:x.z,armed:x.armed})),caltropBlips:k.caltrops.filter(x=>x.owner===Ze).map(x=>({x:x.x,z:x.z})),shieldLines:k.fences.filter(x=>x.owner===Ze&&_s(k,x)).map(x=>({ax:x.ax,az:x.az,bx:x.bx,bz:x.bz})),streak:je?In?.streak??0:k.playerStreak,powerups:je?In?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:k.powerups,artilleryAim:k.artilleryAim!==null,bomberRun:k.bomber?.playerControlled===!0,bomberSecondsLeft:k.bomber?.playerControlled===!0?Math.max(0,((k.bomber.runUntilTick??k.tick)-k.tick)/60):null,now:t,mobile:Uu});const Me=performance.now()-K;if(Tl&&kA({t,total:performance.now()-e,sim:r,sync:T,render:z,trace:J,hud:Me,calls:O,tris:Y,structs:k.structures.length,visibleStructs:_,tanks:k.tanks.length,shells:k.shells.length,drones:k.drones.filter(x=>x.alive&&x.active).length,x:yt.x,z:yt.z,tick:k.tick}),Tc++,wa+=n,wa>=.5&&(Mp=Math.round(Tc/wa),Tc=0,wa=0),De.devMode){const x=Zr?` · ${Zr.relay?"RELAY":"DIRECT"}${Zr.rttMs!==null?` ${Zr.rttMs}ms`:""}`:"";fo.textContent=`FPS ${Mp} · calls ${rt.info.render.calls} · tick ${k.tick} · v ${he.speed.toFixed(1)} m/s · aa ${Ya.activeCount} · ${De.mode}/${De.ability} · ${Ro?"chase":"scope"} [C]${x}`}}requestAnimationFrame(k0);window.addEventListener("resize",()=>{$e.aspect=window.innerWidth/window.innerHeight,$e.updateProjectionMatrix(),rt.setSize(window.innerWidth,window.innerHeight),ri.resize(window.innerWidth,window.innerHeight);const t=rt.getDrawingBufferSize(new Ne);rm(t.x,t.y,rt.getPixelRatio())});export{OA as M,HA as P,r0 as a,Nn as b,pc as c,z1 as d,_s as f,Ni as n,FA as s,el as t};
