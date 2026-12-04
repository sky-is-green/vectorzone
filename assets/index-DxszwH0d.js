(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const P0="modulepreload",L0=function(n,e){return new URL(n,e).href},Md={},rp=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(d=>{if(d=L0(d,i),d in Md)return;Md[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const _=o[m];if(_.href===d&&(!f||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":P0,f||(h.as="script"),h.crossOrigin="",h.href=d,l&&h.setAttribute("nonce",l),document.head.appendChild(h),f)return new Promise((m,_)=>{h.addEventListener("load",m),h.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const Pu="180",D0=0,Sd=1,I0=2,op=1,U0=2,fi=3,zi=0,sn=1,tn=2,mi=0,er=1,io=2,yd=3,Ed=4,z0=5,$i=100,k0=101,N0=102,H0=103,F0=104,O0=200,B0=201,G0=202,V0=203,pc=204,mc=205,W0=206,X0=207,Y0=208,q0=209,K0=210,$0=211,Z0=212,j0=213,J0=214,gc=0,xc=1,_c=2,cr=3,vc=4,Mc=5,Sc=6,yc=7,ap=0,Q0=1,eg=2,Ui=0,tg=1,ng=2,ig=3,sg=4,rg=5,og=6,ag=7,lp=300,ur=301,dr=302,Ec=303,Tc=304,rl=306,bc=1e3,Ji=1001,Ac=1002,yn=1003,lg=1004,Co=1005,ti=1006,gl=1007,Qi=1008,Xn=1009,cp=1010,up=1011,so=1012,Lu=1013,ps=1014,pi=1015,gi=1016,Du=1017,Iu=1018,ro=1020,dp=35902,fp=35899,hp=1021,pp=1022,Bn=1023,oo=1026,ao=1027,mp=1028,Uu=1029,gp=1030,zu=1031,ku=1033,Ma=33776,Sa=33777,ya=33778,Ea=33779,Rc=35840,Cc=35841,wc=35842,Pc=35843,Lc=36196,Dc=37492,Ic=37496,Uc=37808,zc=37809,kc=37810,Nc=37811,Hc=37812,Fc=37813,Oc=37814,Bc=37815,Gc=37816,Vc=37817,Wc=37818,Xc=37819,Yc=37820,qc=37821,Kc=36492,$c=36494,Zc=36495,jc=36283,Jc=36284,Qc=36285,eu=36286,cg=3200,ug=3201,dg=0,fg=1,Pi="",Mn="srgb",fr="srgb-linear",Ha="linear",vt="srgb",vs=7680,Td=519,hg=512,pg=513,mg=514,xp=515,gg=516,xg=517,_g=518,vg=519,tu=35044,bd=35048,Ad="300 es",ni=2e3,Fa=2001;class Sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rd=1234567;const $r=Math.PI/180,lo=180/Math.PI;function xi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Nu(n,e){return(n%e+e)%e}function Mg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Sg(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function yg(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function Eg(n,e=1){return e-Math.abs(Nu(n,e*2)-e)}function Tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ag(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Rg(n,e){return n+Math.random()*(e-n)}function Cg(n){return n*(.5-Math.random())}function wg(n){n!==void 0&&(Rd=n);let e=Rd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pg(n){return n*$r}function Lg(n){return n*lo}function Dg(n){return(n&n-1)===0&&n!==0}function Ig(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ug(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zg(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),h=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*d,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*d,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*d,a*c);break;case"XZX":n.set(a*d,l*m,l*h,a*c);break;case"YXY":n.set(l*h,a*d,l*m,a*c);break;case"ZYZ":n.set(l*m,l*h,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const kg={DEG2RAD:$r,RAD2DEG:lo,generateUUID:xi,clamp:Ze,euclideanModulo:Nu,mapLinear:Mg,inverseLerp:Sg,lerp:Zr,damp:yg,pingpong:Eg,smoothstep:Tg,smootherstep:bg,randInt:Ag,randFloat:Rg,randFloatSpread:Cg,seededRandom:wg,degToRad:Pg,radToDeg:Lg,isPowerOfTwo:Dg,ceilPowerOfTwo:Ig,floorPowerOfTwo:Ug,setQuaternionFromProperEuler:zg,normalize:gt,denormalize:On};class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],h=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=h,e[t+2]=m,e[t+3]=_;return}if(f!==_||l!==u||c!==h||d!==m){let g=1-a;const p=l*u+c*h+d*m+f*_,M=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const R=Math.sqrt(E),C=Math.atan2(R,p*M);g=Math.sin(g*C)/R,a=Math.sin(a*C)/R}const v=a*M;if(l=l*g+u*v,c=c*g+h*v,d=d*g+m*v,f=f*g+_*v,g===1-a){const R=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=R,c*=R,d*=R,f*=R}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[o],u=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+d*f+l*h-c*u,e[t+1]=l*m+d*u+c*f-a*h,e[t+2]=c*m+d*h+a*u-l*f,e[t+3]=d*m-a*f-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),f=a(r/2),u=l(i/2),h=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*d*f+c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f-u*h*m;break;case"YXZ":this._x=u*d*f+c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f+u*h*m;break;case"ZXY":this._x=u*d*f-c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f-u*h*m;break;case"ZYX":this._x=u*d*f-c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f+u*h*m;break;case"YZX":this._x=u*d*f+c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f-u*h*m;break;case"XZY":this._x=u*d*f-c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f+u*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=i+a+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(d-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),f=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),d=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*d,this.y=i+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new N,Cd=new xs;class Qe{constructor(e,t,i,s,r,o,a,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],f=i[7],u=i[2],h=i[5],m=i[8],_=s[0],g=s[3],p=s[6],M=s[1],E=s[4],v=s[7],R=s[2],C=s[5],P=s[8];return r[0]=o*_+a*M+l*R,r[3]=o*g+a*E+l*C,r[6]=o*p+a*v+l*P,r[1]=c*_+d*M+f*R,r[4]=c*g+d*E+f*C,r[7]=c*p+d*v+f*P,r[2]=u*_+h*M+m*R,r[5]=u*g+h*E+m*C,r[8]=u*p+h*v+m*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*r,h=c*r-o*l,m=t*f+i*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(s*c-d*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=h*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _l=new Qe;function _p(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ng(){const n=Oa("canvas");return n.style.display="block",n}const wd={};function co(n){n in wd||(wd[n]=!0,console.warn(n))}function Hg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Pd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){const n={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fr]:{primaries:e,whitePoint:i,transfer:Ha,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const dt=Fg();function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ms;class Og{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Oa("canvas")),Ms.width=e.width,Ms.height=e.height;const s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Oa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_i(t[i]/255)*255):t[i]=_i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bg=0;class Hu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Og.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gg=0;const Ml=new N;class Zt extends Sr{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,i=Ji,s=Ji,r=ti,o=Qi,a=Bn,l=Xn,c=Zt.DEFAULT_ANISOTROPY,d=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=xi(),this.name="",this.source=new Hu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bc:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bc:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=lp;Zt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,i=0,s=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],h=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,v=(h+1)/2,R=(p+1)/2,C=(d+u)/4,P=(f+_)/4,D=(m+g)/4;return E>v&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=C/i,r=P/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=D/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=D/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-_)/M,this.z=(u-d)/M,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vg extends Sr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Zt(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends Vg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class vp extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wg extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),Po.subVectors(this.max,Rr),Ss.subVectors(e.a,Rr),ys.subVectors(e.b,Rr),Es.subVectors(e.c,Rr),Mi.subVectors(ys,Ss),Si.subVectors(Es,ys),Bi.subVectors(Ss,Es);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Bi.z,Bi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Bi.z,0,-Bi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Bi.y,Bi.x,0];return!Sl(t,Ss,ys,Es,Po)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,Ss,ys,Es,Po))?!1:(Lo.crossVectors(Mi,Si),t=[Lo.x,Lo.y,Lo.z],Sl(t,Ss,ys,Es,Po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new N,new N,new N,new N,new N,new N,new N,new N],kn=new N,wo=new Hi,Ss=new N,ys=new N,Es=new N,Mi=new N,Si=new N,Bi=new N,Rr=new N,Po=new N,Lo=new N,Gi=new N;function Sl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gi.fromArray(n,r);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),d=i.dot(Gi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Xg=new Hi,Cr=new N,yl=new N;class yr{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Xg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);const t=Cr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(yl)),this.expandByPoint(Cr.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ai=new N,El=new N,Do=new N,yi=new N,Tl=new N,Io=new N,bl=new N;class Fu{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){El.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(El);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Do),a=yi.dot(this.direction),l=-yi.dot(Do),c=yi.lengthSq(),d=Math.abs(1-o*o);let f,u,h,m;if(d>0)if(f=o*l-a,u=o*a-l,m=r*d,f>=0)if(u>=-m)if(u<=m){const _=1/d;f*=_,u*=_,h=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(El).addScaledVector(Do,u),h}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,i,s,r){Tl.subVectors(t,e),Io.subVectors(i,e),bl.crossVectors(Tl,Io);let o=this.direction.dot(bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,e);const l=a*this.direction.dot(Io.crossVectors(yi,Io));if(l<0)return null;const c=a*this.direction.dot(Tl.cross(yi));if(c<0||l+c>o)return null;const d=-a*yi.dot(bl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,i,s,r,o,a,l,c,d,f,u,h,m,_,g){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,d,f,u,h,m,_,g)}set(e,t,i,s,r,o,a,l,c,d,f,u,h,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,h=o*f,m=a*d,_=a*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=h+m*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,h=l*f,m=c*d,_=c*f;t[0]=u+_*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=h*a-m,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,h=l*f,m=c*d,_=c*f;t[0]=u-_*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*d,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,h=o*f,m=a*d,_=a*f;t[0]=l*d,t[4]=m*c-h,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,h=o*c,m=a*l,_=a*c;t[0]=l*d,t[4]=_-u*f,t[8]=m*f+h,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=h*f+m,t[10]=u-_*f}else if(e.order==="XZY"){const u=o*l,h=o*c,m=a*l,_=a*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+_,t[5]=o*d,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*d,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yg,e,qg)}lookAt(e,t,i){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ei.crossVectors(i,fn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ei.crossVectors(i,fn)),Ei.normalize(),Uo.crossVectors(fn,Ei),s[0]=Ei.x,s[4]=Uo.x,s[8]=fn.x,s[1]=Ei.y,s[5]=Uo.y,s[9]=fn.y,s[2]=Ei.z,s[6]=Uo.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],f=i[5],u=i[9],h=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],E=i[7],v=i[11],R=i[15],C=s[0],P=s[4],D=s[8],T=s[12],y=s[1],U=s[5],F=s[9],Y=s[13],q=s[2],J=s[6],K=s[10],z=s[14],L=s[3],O=s[7],W=s[11],ne=s[15];return r[0]=o*C+a*y+l*q+c*L,r[4]=o*P+a*U+l*J+c*O,r[8]=o*D+a*F+l*K+c*W,r[12]=o*T+a*Y+l*z+c*ne,r[1]=d*C+f*y+u*q+h*L,r[5]=d*P+f*U+u*J+h*O,r[9]=d*D+f*F+u*K+h*W,r[13]=d*T+f*Y+u*z+h*ne,r[2]=m*C+_*y+g*q+p*L,r[6]=m*P+_*U+g*J+p*O,r[10]=m*D+_*F+g*K+p*W,r[14]=m*T+_*Y+g*z+p*ne,r[3]=M*C+E*y+v*q+R*L,r[7]=M*P+E*U+v*J+R*O,r[11]=M*D+E*F+v*K+R*W,r[15]=M*T+E*Y+v*z+R*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],h=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*h-i*l*h)+_*(+t*l*h-t*c*u+r*o*u-s*o*h+s*c*d-r*l*d)+g*(+t*c*f-t*a*h-r*o*f+i*o*h+r*a*d-i*c*d)+p*(-s*a*d-t*l*f+t*a*u+s*o*f-i*o*u+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],h=e[11],m=e[12],_=e[13],g=e[14],p=e[15],M=f*g*c-_*u*c+_*l*h-a*g*h-f*l*p+a*u*p,E=m*u*c-d*g*c-m*l*h+o*g*h+d*l*p-o*u*p,v=d*_*c-m*f*c+m*a*h-o*_*h-d*a*p+o*f*p,R=m*f*l-d*_*l-m*a*u+o*_*u+d*a*g-o*f*g,C=t*M+i*E+s*v+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return e[0]=M*P,e[1]=(_*u*r-f*g*r-_*s*h+i*g*h+f*s*p-i*u*p)*P,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*P,e[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*h-i*l*h)*P,e[4]=E*P,e[5]=(d*g*r-m*u*r+m*s*h-t*g*h-d*s*p+t*u*p)*P,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*P,e[7]=(o*u*r-d*l*r+d*s*c-t*u*c-o*s*h+t*l*h)*P,e[8]=v*P,e[9]=(m*f*r-d*_*r-m*i*h+t*_*h+d*i*p-t*f*p)*P,e[10]=(o*_*r-m*a*r+m*i*c-t*_*c-o*i*p+t*a*p)*P,e[11]=(d*a*r-o*f*r-d*i*c+t*f*c+o*i*h-t*a*h)*P,e[12]=R*P,e[13]=(d*_*s-m*f*s+m*i*u-t*_*u-d*i*g+t*f*g)*P,e[14]=(m*a*s-o*_*s-m*i*l+t*_*l+o*i*g-t*a*g)*P,e[15]=(o*f*s-d*a*s+d*i*l-t*f*l-o*i*u+t*a*u)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,f=a+a,u=r*c,h=r*d,m=r*f,_=o*d,g=o*f,p=a*f,M=l*c,E=l*d,v=l*f,R=i.x,C=i.y,P=i.z;return s[0]=(1-(_+p))*R,s[1]=(h+v)*R,s[2]=(m-E)*R,s[3]=0,s[4]=(h-v)*C,s[5]=(1-(u+p))*C,s[6]=(g+M)*C,s[7]=0,s[8]=(m+E)*P,s[9]=(g-M)*P,s[10]=(1-(u+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ts.set(s[0],s[1],s[2]).length();const o=Ts.set(s[4],s[5],s[6]).length(),a=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);const c=1/r,d=1/o,f=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=d,Nn.elements[5]*=d,Nn.elements[6]*=d,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ni,l=!1){const c=this.elements,d=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),h=(i+s)/(i-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===ni)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fa)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ni,l=!1){const c=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),h=-(i+s)/(i-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===ni)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fa)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ts=new N,Nn=new wt,Yg=new N(0,0,0),qg=new N(1,1,1),Ei=new N,Uo=new N,fn=new N,Dd=new wt,Id=new xs;class Yn{constructor(e=0,t=0,i=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Ou{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kg=0;const Ud=new N,bs=new xs,li=new wt,zo=new N,wr=new N,$g=new N,Zg=new xs,zd=new N(1,0,0),kd=new N(0,1,0),Nd=new N(0,0,1),Hd={type:"added"},jg={type:"removed"},As={type:"childadded",child:null},Al={type:"childremoved",child:null};class rn extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new N,t=new Yn,i=new xs,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Qe}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Nd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zo.copy(e):zo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(wr,zo,this.up):li.lookAt(zo,wr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(li),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hd),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jg),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hd),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,$g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}rn.DEFAULT_UP=new N(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new N,ci=new N,Rl=new N,ui=new N,Rs=new N,Cs=new N,Fd=new N,Cl=new N,wl=new N,Pl=new N,Ll=new Et,Dl=new Et,Il=new Et;class Un{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),ci.subVectors(i,t),Rl.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(ci),l=Hn.dot(Rl),c=ci.dot(ci),d=ci.dot(Rl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,h=(c*l-a*d)*u,m=(o*d-a*l)*u;return r.set(1-h-m,m,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ll.setScalar(0),Dl.setScalar(0),Il.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,i),Il.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Il,r.z),o}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),ci.subVectors(e,t),Hn.cross(ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Hn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Rs.subVectors(s,i),Cs.subVectors(r,i),Cl.subVectors(e,i);const l=Rs.dot(Cl),c=Cs.dot(Cl);if(l<=0&&c<=0)return t.copy(i);wl.subVectors(e,s);const d=Rs.dot(wl),f=Cs.dot(wl);if(d>=0&&f<=d)return t.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Rs,o);Pl.subVectors(e,r);const h=Rs.dot(Pl),m=Cs.dot(Pl);if(m>=0&&h<=m)return t.copy(r);const _=h*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Cs,a);const g=d*m-h*f;if(g<=0&&f-d>=0&&h-m>=0)return Fd.subVectors(r,s),a=(f-d)/(f-d+(h-m)),t.copy(s).addScaledVector(Fd,a);const p=1/(g+_+u);return o=_*p,a=u*p,t.copy(i).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Ul(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Nu(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ul(o,r,e+1/3),this.g=Ul(o,r,e),this.b=Ul(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=Mp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return dt.workingToColorSpace(Kt.copy(this),e),Math.round(Ze(Kt.r*255,0,255))*65536+Math.round(Ze(Kt.g*255,0,255))*256+Math.round(Ze(Kt.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Kt.copy(this),t);const i=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Mn){dt.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,i=Kt.g,s=Kt.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(ko);const i=Zr(Ti.h,ko.h,t),s=Zr(Ti.s,ko.s,t),r=Zr(Ti.l,ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new qe;qe.NAMES=Mp;let Jg=0;class Er extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=er,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pc&&(i.blendSrc=this.blendSrc),this.blendDst!==mc&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Td&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zn extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new N,No=new Oe;let Qg=0;class Tn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tu,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=On(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tu&&(e.usage=this.usage),e}}class Sp extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yp extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class at extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ex=0;const Rn=new wt,zl=new rn,ws=new N,hn=new Hi,Pr=new Hi,Gt=new N;class ht extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?yp:Sp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(hn.min,Pr.min),hn.expandByPoint(Gt),Gt.addVectors(hn.max,Pr.max),hn.expandByPoint(Gt)):(hn.expandByPoint(Pr.min),hn.expandByPoint(Pr.max))}hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Gt.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(e,c),Gt.add(ws)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new N,l[D]=new N;const c=new N,d=new N,f=new N,u=new Oe,h=new Oe,m=new Oe,_=new N,g=new N;function p(D,T,y){c.fromBufferAttribute(i,D),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,y),u.fromBufferAttribute(r,D),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,y),d.sub(c),f.sub(c),h.sub(u),m.sub(u);const U=1/(h.x*m.y-m.x*h.y);isFinite(U)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(U),g.copy(f).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(U),a[D].add(_),a[T].add(_),a[y].add(_),l[D].add(g),l[T].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,T=M.length;D<T;++D){const y=M[D],U=y.start,F=y.count;for(let Y=U,q=U+F;Y<q;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const E=new N,v=new N,R=new N,C=new N;function P(D){R.fromBufferAttribute(s,D),C.copy(R);const T=a[D];E.copy(T),E.sub(R.multiplyScalar(R.dot(T))).normalize(),v.crossVectors(C,T);const U=v.dot(l[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,U)}for(let D=0,T=M.length;D<T;++D){const y=M[D],U=y.start,F=y.count;for(let Y=U,q=U+F;Y<q;Y+=3)P(e.getX(Y+0)),P(e.getX(Y+1)),P(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,d=new N,f=new N;if(e)for(let u=0,h=e.count;u<h;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d);let h=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*d;for(let p=0;p<d;p++)u[m++]=c[h++]}return new Tn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const u=c[d],h=e(u,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const h=c[f];d.push(h.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],f=r[c];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Od=new wt,Vi=new Fu,Ho=new yr,Bd=new N,Fo=new N,Oo=new N,Bo=new N,kl=new N,Go=new N,Gd=new N,Vo=new N;class It extends rn{constructor(e=new ht,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(kl.fromBufferAttribute(f,e),o?Go.addScaledVector(kl,d):Go.addScaledVector(kl.sub(t),d))}t.add(Go)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(Ho.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ho,Bd)===null||Vi.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(Od.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Od),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=o[g.materialIndex],M=Math.max(g.start,h.start),E=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let v=M,R=E;v<R;v+=3){const C=a.getX(v),P=a.getX(v+1),D=a.getX(v+2);s=Wo(this,p,e,i,c,d,f,C,P,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let g=m,p=_;g<p;g+=3){const M=a.getX(g),E=a.getX(g+1),v=a.getX(g+2);s=Wo(this,o,e,i,c,d,f,M,E,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=o[g.materialIndex],M=Math.max(g.start,h.start),E=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let v=M,R=E;v<R;v+=3){const C=v,P=v+1,D=v+2;s=Wo(this,p,e,i,c,d,f,C,P,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let g=m,p=_;g<p;g+=3){const M=g,E=g+1,v=g+2;s=Wo(this,o,e,i,c,d,f,M,E,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function tx(n,e,t,i,s,r,o,a){let l;if(e.side===sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===zi,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:n}}function Wo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Fo),n.getVertexPosition(l,Oo),n.getVertexPosition(c,Bo);const d=tx(n,e,t,i,Fo,Oo,Bo,Gd);if(d){const f=new N;Un.getBarycoord(Gd,Fo,Oo,Bo,f),s&&(d.uv=Un.getInterpolatedAttribute(s,a,l,c,f,new Oe)),r&&(d.uv1=Un.getInterpolatedAttribute(r,a,l,c,f,new Oe)),o&&(d.normal=Un.getInterpolatedAttribute(o,a,l,c,f,new N),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new N,materialIndex:0};Un.getNormal(Fo,Oo,Bo,u.normal),d.face=u,d.barycoord=f}return d}class Mo extends ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let u=0,h=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function m(_,g,p,M,E,v,R,C,P,D,T){const y=v/P,U=R/D,F=v/2,Y=R/2,q=C/2,J=P+1,K=D+1;let z=0,L=0;const O=new N;for(let W=0;W<K;W++){const ne=W*U-Y;for(let _e=0;_e<J;_e++){const Ce=_e*y-F;O[_]=Ce*M,O[g]=ne*E,O[p]=q,c.push(O.x,O.y,O.z),O[_]=0,O[g]=0,O[p]=C>0?1:-1,d.push(O.x,O.y,O.z),f.push(_e/P),f.push(1-W/D),z+=1}}for(let W=0;W<D;W++)for(let ne=0;ne<P;ne++){const _e=u+ne+J*W,Ce=u+ne+J*(W+1),Xe=u+(ne+1)+J*(W+1),He=u+(ne+1)+J*W;l.push(_e,Ce,He),l.push(Ce,Xe,He),L+=6}a.addGroup(h,L,T),h+=L,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function hr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){const e={};for(let t=0;t<n.length;t++){const i=hr(n[t]);for(const s in i)e[s]=i[s]}return e}function nx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ep(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const pr={clone:hr,merge:Qt};var ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Tp extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new N,Vd=new Oe,Wd=new Oe;class Dn extends Tp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Vd,Wd),t.subVectors(Wd,Vd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ps=-90,Ls=1;class rx extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(Ps,Ls,e,t);s.layers=this.layers,this.add(s);const r=new Dn(Ps,Ls,e,t);r.layers=this.layers,this.add(r);const o=new Dn(Ps,Ls,e,t);o.layers=this.layers,this.add(o);const a=new Dn(Ps,Ls,e,t);a.layers=this.layers,this.add(a);const l=new Dn(Ps,Ls,e,t);l.layers=this.layers,this.add(l);const c=new Dn(Ps,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(f,u,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class bp extends Zt{constructor(e=[],t=ur,i,s,r,o,a,l,c,d){super(e,t,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ox extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mo(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:mi});r.uniforms.tEquirect.value=t;const o=new It(s,r),a=t.minFilter;return t.minFilter===Qi&&(t.minFilter=ti),new rx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class es extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ax={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&u>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new es;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Bu{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new Bu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lx extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ap{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new N;class ii{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=On(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ii(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rp extends Er{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ds;const Lr=new N,Is=new N,Us=new N,zs=new Oe,Dr=new Oe,Cp=new wt,Xo=new N,Ir=new N,Yo=new N,Xd=new Oe,Hl=new Oe,Yd=new Oe;class cx extends rn{constructor(e=new Rp){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ap(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new ii(i,3,0,!1)),Ds.setAttribute("uv",new ii(i,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new Oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Cp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Us.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;qo(Xo.set(-.5,-.5,0),Us,o,Is,s,r),qo(Ir.set(.5,-.5,0),Us,o,Is,s,r),qo(Yo.set(.5,.5,0),Us,o,Is,s,r),Xd.set(0,0),Hl.set(1,0),Yd.set(1,1);let a=e.ray.intersectTriangle(Xo,Ir,Yo,!1,Lr);if(a===null&&(qo(Ir.set(-.5,.5,0),Us,o,Is,s,r),Hl.set(0,1),a=e.ray.intersectTriangle(Xo,Yo,Ir,!1,Lr),a===null))return;const l=e.ray.origin.distanceTo(Lr);l<e.near||l>e.far||t.push({distance:l,point:Lr.clone(),uv:Un.getInterpolation(Lr,Xo,Ir,Yo,Xd,Hl,Yd,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function qo(n,e,t,i,s,r){zs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Dr.x=r*zs.x-s*zs.y,Dr.y=s*zs.x+r*zs.y):Dr.copy(zs),n.copy(e),n.x+=Dr.x,n.y+=Dr.y,n.applyMatrix4(Cp)}const Fl=new N,ux=new N,dx=new Qe;class wi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Fl.subVectors(i,t).cross(ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||dx.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new yr,fx=new Oe(.5,.5),Ko=new N;class wp{constructor(e=new wi,t=new wi,i=new wi,s=new wi,r=new wi,o=new wi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ni,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],h=r[7],m=r[8],_=r[9],g=r[10],p=r[11],M=r[12],E=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-o,h-d,p-m,R-M).normalize(),s[1].setComponents(c+o,h+d,p+m,R+M).normalize(),s[2].setComponents(c+a,h+f,p+_,R+E).normalize(),s[3].setComponents(c-a,h-f,p-_,R-E).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,h-u,p-g,R-v).normalize();else if(s[4].setComponents(c-l,h-u,p-g,R-v).normalize(),t===ni)s[5].setComponents(c+l,h+u,p+g,R+v).normalize();else if(t===Fa)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);const t=fx.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ko.x=s.normal.x>0?e.max.x:e.min.x,Ko.y=s.normal.y>0?e.max.y:e.min.y,Ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gu extends Er{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ba=new N,Ga=new N,qd=new wt,Ur=new Fu,$o=new yr,Ol=new N,Kd=new N;class hx extends rn{constructor(e=new ht,t=new Gu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ba.fromBufferAttribute(t,s-1),Ga.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ba.distanceTo(Ga);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;qd.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(qd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=h,g=m-1;_<g;_+=c){const p=d.getX(_),M=d.getX(_+1),E=Zo(this,e,Ur,l,p,M,_);E&&t.push(E)}if(this.isLineLoop){const _=d.getX(m-1),g=d.getX(h),p=Zo(this,e,Ur,l,_,g,m-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=h,g=m-1;_<g;_+=c){const p=Zo(this,e,Ur,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Zo(this,e,Ur,l,m-1,h,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zo(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(Ba.fromBufferAttribute(a,s),Ga.fromBufferAttribute(a,r),t.distanceSqToSegment(Ba,Ga,Ol,Kd)>i)return;Ol.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ol);if(!(c<e.near||c>e.far))return{distance:c,point:Kd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const $d=new N,Zd=new N;class Pp extends hx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)$d.fromBufferAttribute(t,s),Zd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$d.distanceTo(Zd);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jd extends Zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=yn,this.minFilter=yn,this.generateMipmaps=!1,this.needsUpdate=!0}}class px extends Zt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lp extends Zt{constructor(e,t,i=ps,s,r,o,a=yn,l=yn,c,d=oo,f=1){if(d!==oo&&d!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Dp extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vu extends ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],h=[];let m=0;const _=[],g=i/2;let p=0;M(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function M(){const v=new N,R=new N;let C=0;const P=(t-e)/i;for(let D=0;D<=r;D++){const T=[],y=D/r,U=y*(t-e)+e;for(let F=0;F<=s;F++){const Y=F/s,q=Y*l+a,J=Math.sin(q),K=Math.cos(q);R.x=U*J,R.y=-y*i+g,R.z=U*K,f.push(R.x,R.y,R.z),v.set(J,P,K).normalize(),u.push(v.x,v.y,v.z),h.push(Y,1-y),T.push(m++)}_.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){const y=_[T][D],U=_[T+1][D],F=_[T+1][D+1],Y=_[T][D+1];(e>0||T!==0)&&(d.push(y,U,Y),C+=3),(t>0||T!==r-1)&&(d.push(U,F,Y),C+=3)}c.addGroup(p,C,0),p+=C}function E(v){const R=m,C=new Oe,P=new N;let D=0;const T=v===!0?e:t,y=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*y,0),u.push(0,y,0),h.push(.5,.5),m++;const U=m;for(let F=0;F<=s;F++){const q=F/s*l+a,J=Math.cos(q),K=Math.sin(q);P.x=T*K,P.y=g*y,P.z=T*J,f.push(P.x,P.y,P.z),u.push(0,y,0),C.x=J*.5+.5,C.y=K*.5*y+.5,h.push(C.x,C.y),m++}for(let F=0;F<s;F++){const Y=R+F,q=U+F;v===!0?d.push(q,q+1,Y):d.push(q+1,q,Y),D+=3}c.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wu extends Vu{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Wu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class So extends ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,f=e/a,u=t/l,h=[],m=[],_=[],g=[];for(let p=0;p<d;p++){const M=p*u-o;for(let E=0;E<c;E++){const v=E*f-r;m.push(v,-M,0),_.push(0,0,1),g.push(E/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const E=M+c*p,v=M+c*(p+1),R=M+1+c*(p+1),C=M+1+c*p;h.push(E,v,C),h.push(v,R,C)}this.setIndex(h),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xu extends ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],f=new N,u=new N,h=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const M=[],E=p/i;let v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const C=R/t;f.x=-e*Math.cos(s+C*r)*Math.sin(o+E*a),f.y=e*Math.cos(o+E*a),f.z=e*Math.sin(s+C*r)*Math.sin(o+E*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(C+v,1-E),M.push(c++)}d.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const E=d[p][M+1],v=d[p][M],R=d[p+1][M],C=d[p+1][M+1];(p!==0||o>0)&&h.push(E,v,C),(p!==i-1||l<Math.PI)&&h.push(v,R,C)}this.setIndex(h),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mx extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new N,r=new N;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const f=l[c],u=f.start,h=f.count;for(let m=u,_=u+h;m<_;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),M=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),Jd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),Jd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new at(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Jd(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class gx extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xx extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ip extends Tp{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _x extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class vx extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Mx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class nu extends Ap{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Qd=new wt;class Sx{constructor(e,t,i=0,s=1/0){this.ray=new Fu(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ou,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,i=[]){return iu(e,this,i,t),i.sort(ef),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)iu(e[s],this,i,t);return i.sort(ef),i}}function ef(n,e){return n.distance-e.distance}function iu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)iu(r[o],e,t,!0)}}const tf=new N,jo=new N,ks=new N,Ns=new N,Bl=new N,yx=new N,Ex=new N;class Tx{constructor(e=new N,t=new N){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){tf.subVectors(e,this.start),jo.subVectors(this.end,this.start);const i=jo.dot(jo);let r=jo.dot(tf)/i;return t&&(r=Ze(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=yx,i=Ex){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,d=e.end;ks.subVectors(c,a),Ns.subVectors(d,l),Bl.subVectors(a,l);const f=ks.dot(ks),u=Ns.dot(Ns),h=Ns.dot(Bl);if(f<=s&&u<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=s)r=0,o=h/u,o=Ze(o,0,1);else{const m=ks.dot(Bl);if(u<=s)o=0,r=Ze(-m/f,0,1);else{const _=ks.dot(Ns),g=f*u-_*_;g!==0?r=Ze((_*h-m*u)/g,0,1):r=0,o=(_*r+h)/u,o<0?(o=0,r=Ze(-m/f,0,1)):o>1&&(o=1,r=Ze((_-m)/f,0,1))}}return t.copy(a).add(ks.multiplyScalar(r)),i.copy(l).add(Ns.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class bx extends Pp{constructor(e=10,t=10,i=4473924,s=8947848){i=new qe(i),s=new qe(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,h=0,m=-a;u<=t;u++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);const _=u===r?i:s;_.toArray(c,h),h+=3,_.toArray(c,h),h+=3,_.toArray(c,h),h+=3,_.toArray(c,h),h+=3}const d=new ht;d.setAttribute("position",new at(l,3)),d.setAttribute("color",new at(c,3));const f=new Gu({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function nf(n,e,t,i){const s=Ax(i);switch(t){case hp:return n*e;case mp:return n*e/s.components*s.byteLength;case Uu:return n*e/s.components*s.byteLength;case gp:return n*e*2/s.components*s.byteLength;case zu:return n*e*2/s.components*s.byteLength;case pp:return n*e*3/s.components*s.byteLength;case Bn:return n*e*4/s.components*s.byteLength;case ku:return n*e*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ya:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Pc:return Math.max(n,16)*Math.max(e,8)/4;case Rc:case wc:return Math.max(n,8)*Math.max(e,8)/2;case Lc:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Kc:case $c:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qc:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ax(n){switch(n){case Xn:case cp:return{byteLength:1,components:1};case so:case up:case gi:return{byteLength:2,components:1};case Du:case Iu:return{byteLength:2,components:4};case ps:case Lu:case pi:return{byteLength:4,components:1};case dp:case fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pu);function Up(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rx(n){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const d=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,d);else{f.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<f.length;h++){const m=f[u],_=f[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let h=0,m=f.length;h<m;h++){const _=f[h];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wx=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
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
#endif`,Nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Jx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qx=`vec3 transformedNormal = objectNormal;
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
	
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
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
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v_=`uniform bool receiveShadow;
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#endif`,U_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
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
vec3 nonPerturbedNormal = normal;`,Y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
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
#endif`,ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,zv=`#define DISTANCE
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
}`,kv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,qv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,jv=`#define STANDARD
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
}`,Jv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,eM=`#define TOON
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
}`,tM=`uniform float size;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,sM=`uniform vec3 color;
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
}`,rM=`uniform float rotation;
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
}`,oM=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Cx,alphahash_pars_fragment:wx,alphamap_fragment:Px,alphamap_pars_fragment:Lx,alphatest_fragment:Dx,alphatest_pars_fragment:Ix,aomap_fragment:Ux,aomap_pars_fragment:zx,batching_pars_vertex:kx,batching_vertex:Nx,begin_vertex:Hx,beginnormal_vertex:Fx,bsdfs:Ox,iridescence_fragment:Bx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Vx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:Xx,clipping_planes_vertex:Yx,color_fragment:qx,color_pars_fragment:Kx,color_pars_vertex:$x,color_vertex:Zx,common:jx,cube_uv_reflection_fragment:Jx,defaultnormal_vertex:Qx,displacementmap_pars_vertex:e_,displacementmap_vertex:t_,emissivemap_fragment:n_,emissivemap_pars_fragment:i_,colorspace_fragment:s_,colorspace_pars_fragment:r_,envmap_fragment:o_,envmap_common_pars_fragment:a_,envmap_pars_fragment:l_,envmap_pars_vertex:c_,envmap_physical_pars_fragment:M_,envmap_vertex:u_,fog_vertex:d_,fog_pars_vertex:f_,fog_fragment:h_,fog_pars_fragment:p_,gradientmap_pars_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:x_,lights_lambert_pars_fragment:__,lights_pars_begin:v_,lights_toon_fragment:S_,lights_toon_pars_fragment:y_,lights_phong_fragment:E_,lights_phong_pars_fragment:T_,lights_physical_fragment:b_,lights_physical_pars_fragment:A_,lights_fragment_begin:R_,lights_fragment_maps:C_,lights_fragment_end:w_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:L_,logdepthbuf_pars_vertex:D_,logdepthbuf_vertex:I_,map_fragment:U_,map_pars_fragment:z_,map_particle_fragment:k_,map_particle_pars_fragment:N_,metalnessmap_fragment:H_,metalnessmap_pars_fragment:F_,morphinstance_vertex:O_,morphcolor_vertex:B_,morphnormal_vertex:G_,morphtarget_pars_vertex:V_,morphtarget_vertex:W_,normal_fragment_begin:X_,normal_fragment_maps:Y_,normal_pars_fragment:q_,normal_pars_vertex:K_,normal_vertex:$_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:j_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:ev,opaque_fragment:tv,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:ov,roughnessmap_fragment:av,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:uv,shadowmap_vertex:dv,shadowmask_pars_fragment:fv,skinbase_vertex:hv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:xv,specularmap_pars_fragment:_v,tonemapping_fragment:vv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:yv,uv_pars_fragment:Ev,uv_pars_vertex:Tv,uv_vertex:bv,worldpos_vertex:Av,background_vert:Rv,background_frag:Cv,backgroundCube_vert:wv,backgroundCube_frag:Pv,cube_vert:Lv,cube_frag:Dv,depth_vert:Iv,depth_frag:Uv,distanceRGBA_vert:zv,distanceRGBA_frag:kv,equirect_vert:Nv,equirect_frag:Hv,linedashed_vert:Fv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:Gv,meshlambert_vert:Vv,meshlambert_frag:Wv,meshmatcap_vert:Xv,meshmatcap_frag:Yv,meshnormal_vert:qv,meshnormal_frag:Kv,meshphong_vert:$v,meshphong_frag:Zv,meshphysical_vert:jv,meshphysical_frag:Jv,meshtoon_vert:Qv,meshtoon_frag:eM,points_vert:tM,points_frag:nM,shadow_vert:iM,shadow_frag:sM,sprite_vert:rM,sprite_frag:oM},xe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ln={basic:{uniforms:Qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Qt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Qt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Qt([xe.points,xe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Qt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Qt([xe.common,xe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Qt([xe.sprite,xe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Qt([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Qt([xe.lights,xe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ln.physical={uniforms:Qt([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Jo={r:0,b:0,g:0},Xi=new Yn,aM=new wt;function lM(n,e,t,i,s,r,o){const a=new qe(0);let l=r===!0?0:1,c,d,f=null,u=0,h=null;function m(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function _(E){let v=!1;const R=m(E);R===null?p(a,l):R&&R.isColor&&(p(R,1),v=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(E,v){const R=m(v);R&&(R.isCubeTexture||R.mapping===rl)?(d===void 0&&(d=new It(new Mo(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:hr(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Xi.copy(v.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(aM.makeRotationFromEuler(Xi)),d.material.toneMapped=dt.getTransfer(R.colorSpace)!==vt,(f!==R||u!==R.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,f=R,u=R.version,h=n.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new It(new So(2,2),new nn({name:"BackgroundMaterial",uniforms:hr(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=dt.getTransfer(R.colorSpace)!==vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=R,u=R.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,v){E.getRGB(Jo,Ep(n)),i.buffers.color.setClear(Jo.r,Jo.g,Jo.b,v,o)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:g,dispose:M}}function cM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(y,U,F,Y,q){let J=!1;const K=f(Y,F,U);r!==K&&(r=K,c(r.object)),J=h(y,Y,F,q),J&&m(y,Y,F,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(y,U,F,Y),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function d(y){return n.deleteVertexArray(y)}function f(y,U,F){const Y=F.wireframe===!0;let q=i[y.id];q===void 0&&(q={},i[y.id]=q);let J=q[U.id];J===void 0&&(J={},q[U.id]=J);let K=J[Y];return K===void 0&&(K=u(l()),J[Y]=K),K}function u(y){const U=[],F=[],Y=[];for(let q=0;q<t;q++)U[q]=0,F[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:Y,object:y,attributes:{},index:null}}function h(y,U,F,Y){const q=r.attributes,J=U.attributes;let K=0;const z=F.getAttributes();for(const L in z)if(z[L].location>=0){const W=q[L];let ne=J[L];if(ne===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),W===void 0||W.attribute!==ne||ne&&W.data!==ne.data)return!0;K++}return r.attributesNum!==K||r.index!==Y}function m(y,U,F,Y){const q={},J=U.attributes;let K=0;const z=F.getAttributes();for(const L in z)if(z[L].location>=0){let W=J[L];W===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));const ne={};ne.attribute=W,W&&W.data&&(ne.data=W.data),q[L]=ne,K++}r.attributes=q,r.attributesNum=K,r.index=Y}function _(){const y=r.newAttributes;for(let U=0,F=y.length;U<F;U++)y[U]=0}function g(y){p(y,0)}function p(y,U){const F=r.newAttributes,Y=r.enabledAttributes,q=r.attributeDivisors;F[y]=1,Y[y]===0&&(n.enableVertexAttribArray(y),Y[y]=1),q[y]!==U&&(n.vertexAttribDivisor(y,U),q[y]=U)}function M(){const y=r.newAttributes,U=r.enabledAttributes;for(let F=0,Y=U.length;F<Y;F++)U[F]!==y[F]&&(n.disableVertexAttribArray(F),U[F]=0)}function E(y,U,F,Y,q,J,K){K===!0?n.vertexAttribIPointer(y,U,F,q,J):n.vertexAttribPointer(y,U,F,Y,q,J)}function v(y,U,F,Y){_();const q=Y.attributes,J=F.getAttributes(),K=U.defaultAttributeValues;for(const z in J){const L=J[z];if(L.location>=0){let O=q[z];if(O===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),O!==void 0){const W=O.normalized,ne=O.itemSize,_e=e.get(O);if(_e===void 0)continue;const Ce=_e.buffer,Xe=_e.type,He=_e.bytesPerElement,Z=Xe===n.INT||Xe===n.UNSIGNED_INT||O.gpuType===Lu;if(O.isInterleavedBufferAttribute){const ie=O.data,Me=ie.stride,De=O.offset;if(ie.isInstancedInterleavedBuffer){for(let x=0;x<L.locationSize;x++)p(L.location+x,ie.meshPerAttribute);y.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let x=0;x<L.locationSize;x++)g(L.location+x);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let x=0;x<L.locationSize;x++)E(L.location+x,ne/L.locationSize,Xe,W,Me*He,(De+ne/L.locationSize*x)*He,Z)}else{if(O.isInstancedBufferAttribute){for(let ie=0;ie<L.locationSize;ie++)p(L.location+ie,O.meshPerAttribute);y.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ie=0;ie<L.locationSize;ie++)g(L.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let ie=0;ie<L.locationSize;ie++)E(L.location+ie,ne/L.locationSize,Xe,W,ne*He,ne/L.locationSize*ie*He,Z)}}else if(K!==void 0){const W=K[z];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(L.location,W);break;case 3:n.vertexAttrib3fv(L.location,W);break;case 4:n.vertexAttrib4fv(L.location,W);break;default:n.vertexAttrib1fv(L.location,W)}}}}M()}function R(){D();for(const y in i){const U=i[y];for(const F in U){const Y=U[F];for(const q in Y)d(Y[q].object),delete Y[q];delete U[F]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;const U=i[y.id];for(const F in U){const Y=U[F];for(const q in Y)d(Y[q].object),delete Y[q];delete U[F]}delete i[y.id]}function P(y){for(const U in i){const F=i[U];if(F[y.id]===void 0)continue;const Y=F[y.id];for(const q in Y)d(Y[q].object),delete Y[q];delete F[y.id]}}function D(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function uM(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,f){f!==0&&(n.drawArraysInstanced(i,c,d,f),t.update(d,i,f))}function a(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let h=0;for(let m=0;m<f;m++)h+=d[m];t.update(h,i,1)}function l(c,d,f,u){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)o(c[m],d[m],u[m]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=d[_]*u[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Bn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const D=P===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Xn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==pi&&!D)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:R,maxSamples:C}}function fM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new wi,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||i!==0||s;return s=u,i=f.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,h){const m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?d(null):c();else{const M=r?0:i,E=M*4;let v=p.clippingState||null;l.value=v,v=d(m,u,E,h);for(let R=0;R!==E;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,h,m){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=h+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,v=h;E!==_;++E,v+=4)o.copy(f[E]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function hM(n){let e=new WeakMap;function t(o,a){return a===Ec?o.mapping=ur:a===Tc&&(o.mapping=dr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ec||a===Tc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ox(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Ws=4,sf=[.125,.215,.35,.446,.526,.582],Zi=20,Gl=new Ip,rf=new qe;let Vl=null,Wl=0,Xl=0,Yl=!1;const Ki=(1+Math.sqrt(5))/2,Hs=1/Ki,of=[new N(-Ki,Hs,0),new N(Ki,Hs,0),new N(-Hs,0,Ki),new N(Hs,0,Ki),new N(0,Ki,-Hs),new N(0,Ki,Hs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],pM=new N;class af{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=pM}=r;Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Wl,Xl),this._renderer.xr.enabled=Yl,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:gi,format:Bn,colorSpace:fr,depthBuffer:!1},s=lf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mM(r)),this._blurMaterial=gM(r,e,t)}return s}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,Gl)}_sceneToCubeUV(e,t,i,s,r){const l=new Dn(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(rf),f.toneMapping=Ui,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new zn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new It(new Mo,_);let p=!1;const M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,p=!0):(_.color.copy(rf),p=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[E],r.y,r.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[E]));const R=this._cubeSize;Qo(s,v*R,E>2?R:0,R,R),f.setRenderTarget(s),p&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ur||e.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Qo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Gl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=of[(s-r-1)%of.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new It(this._lodPlanes[s],c),u=c.uniforms,h=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Zi-1),_=r/m,g=isFinite(r)?1+Math.floor(d*_):Zi;g>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zi}`);const p=[];let M=0;for(let P=0;P<Zi;++P){const D=P/_,T=Math.exp(-D*D/2);p.push(T),P===0?M+=T:P<g&&(M+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:E}=this;u.dTheta.value=m,u.mipInt.value=E-i;const v=this._sizeLods[s],R=3*v*(s>E-Ws?s-E+Ws:0),C=4*(this._cubeSize-v);Qo(t,R,C,3*v,2*v),l.setRenderTarget(t),l.render(f,Gl)}}function mM(n){const e=[],t=[],i=[];let s=n;const r=n-Ws+1+sf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ws?l=sf[o-n+Ws-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],h=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*h),E=new Float32Array(g*m*h),v=new Float32Array(p*m*h);for(let C=0;C<h;C++){const P=C%3*2/3-1,D=C>2?0:-1,T=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];M.set(T,_*m*C),E.set(u,g*m*C);const y=[C,C,C,C,C,C];v.set(y,p*m*C)}const R=new ht;R.setAttribute("position",new Tn(M,_)),R.setAttribute("uv",new Tn(E,g)),R.setAttribute("faceIndex",new Tn(v,p)),e.push(R),s>Ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lf(n,e,t){const i=new En(n,e,t);return i.texture.mapping=rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function gM(n,e,t){const i=new Float32Array(Zi),s=new N(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function cf(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function uf(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}function xM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ec||l===Tc,d=l===ur||l===dr;if(c||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new af(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||d&&h&&s(h)?(t===null&&(t=new af(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _M(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vM(n,e,t,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const h=r.get(u);h&&(e.remove(h),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const h in u)e.update(u[h],n.ARRAY_BUFFER)}function c(f){const u=[],h=f.index,m=f.attributes.position;let _=0;if(h!==null){const M=h.array;_=h.version;for(let E=0,v=M.length;E<v;E+=3){const R=M[E+0],C=M[E+1],P=M[E+2];u.push(R,C,C,P,P,R)}}else if(m!==void 0){const M=m.array;_=m.version;for(let E=0,v=M.length/3-1;E<v;E+=3){const R=E+0,C=E+1,P=E+2;u.push(R,C,C,P,P,R)}}else return;const g=new(_p(u)?yp:Sp)(u,1);g.version=_;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function d(f){const u=r.get(f);if(u){const h=f.index;h!==null&&u.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function MM(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*o),t.update(h,i,1)}function c(u,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,u*o,m),t.update(h,i,m))}function d(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,i,1)}function f(u,h,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,h[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,u,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=h[M]*_[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function SM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yM(n,e,t){const i=new WeakMap,s=new Et;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let T=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let E=0;h===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let v=a.attributes.position.count*E,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const C=new Float32Array(v*R*4*f),P=new vp(C,v,R,f);P.type=pi,P.needsUpdate=!0;const D=E*4;for(let y=0;y<f;y++){const U=g[y],F=p[y],Y=M[y],q=v*R*4*y;for(let J=0;J<U.count;J++){const K=J*D;h===!0&&(s.fromBufferAttribute(U,J),C[q+K+0]=s.x,C[q+K+1]=s.y,C[q+K+2]=s.z,C[q+K+3]=0),m===!0&&(s.fromBufferAttribute(F,J),C[q+K+4]=s.x,C[q+K+5]=s.y,C[q+K+6]=s.z,C[q+K+7]=0),_===!0&&(s.fromBufferAttribute(Y,J),C[q+K+8]=s.x,C[q+K+9]=s.y,C[q+K+10]=s.z,C[q+K+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new Oe(v,R)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];const m=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function EM(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const zp=new Zt,df=new Lp(1,1),kp=new vp,Np=new Wg,Hp=new bp,ff=[],hf=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Tr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ol(n,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function TM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function AM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function RM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function CM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),Bt(t,i)}}function wM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),Bt(t,i)}}function PM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),Bt(t,i)}}function LM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function DM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function IM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function UM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function zM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function NM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function HM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function FM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(df.compareFunction=xp,r=df):r=zp,t.setTexture2D(e||r,s)}function OM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Np,s)}function BM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Hp,s)}function GM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kp,s)}function VM(n){switch(n){case 5126:return TM;case 35664:return bM;case 35665:return AM;case 35666:return RM;case 35674:return CM;case 35675:return wM;case 35676:return PM;case 5124:case 35670:return LM;case 35667:case 35671:return DM;case 35668:case 35672:return IM;case 35669:case 35673:return UM;case 5125:return zM;case 36294:return kM;case 36295:return NM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return GM}}function WM(n,e){n.uniform1fv(this.addr,e)}function XM(n,e){const t=Tr(e,this.size,2);n.uniform2fv(this.addr,t)}function YM(n,e){const t=Tr(e,this.size,3);n.uniform3fv(this.addr,t)}function qM(n,e){const t=Tr(e,this.size,4);n.uniform4fv(this.addr,t)}function KM(n,e){const t=Tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $M(n,e){const t=Tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ZM(n,e){const t=Tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jM(n,e){n.uniform1iv(this.addr,e)}function JM(n,e){n.uniform2iv(this.addr,e)}function QM(n,e){n.uniform3iv(this.addr,e)}function eS(n,e){n.uniform4iv(this.addr,e)}function tS(n,e){n.uniform1uiv(this.addr,e)}function nS(n,e){n.uniform2uiv(this.addr,e)}function iS(n,e){n.uniform3uiv(this.addr,e)}function sS(n,e){n.uniform4uiv(this.addr,e)}function rS(n,e,t){const i=this.cache,s=e.length,r=ol(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zp,r[o])}function oS(n,e,t){const i=this.cache,s=e.length,r=ol(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Np,r[o])}function aS(n,e,t){const i=this.cache,s=e.length,r=ol(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hp,r[o])}function lS(n,e,t){const i=this.cache,s=e.length,r=ol(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kp,r[o])}function cS(n){switch(n){case 5126:return WM;case 35664:return XM;case 35665:return YM;case 35666:return qM;case 35674:return KM;case 35675:return $M;case 35676:return ZM;case 5124:case 35670:return jM;case 35667:case 35671:return JM;case 35668:case 35672:return QM;case 35669:case 35673:return eS;case 5125:return tS;case 36294:return nS;case 36295:return iS;case 36296:return sS;case 35678:case 36198:case 36298:case 36306:case 35682:return rS;case 35679:case 36299:case 36307:return oS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return lS}}class uS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=VM(t.type)}}class dS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cS(t.type)}}class fS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ql=/(\w+)(\])?(\[|\.)?/g;function xf(n,e){n.seq.push(e),n.map[e.id]=e}function hS(n,e,t){const i=n.name,s=i.length;for(ql.lastIndex=0;;){const r=ql.exec(i),o=ql.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xf(t,c===void 0?new uS(a,n,e):new dS(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new fS(a),xf(t,f)),t=f}}}class Ta{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);hS(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function _f(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const pS=37297;let mS=0;function gS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const vf=new Qe;function xS(n){dt._getMatrix(vf,dt.workingColorSpace,n);const e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ha:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+gS(n.getShaderSource(e),a)}else return r}function _S(n,e){const t=xS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vS(n,e){let t;switch(e){case tg:t="Linear";break;case ng:t="Reinhard";break;case ig:t="Cineon";break;case sg:t="ACESFilmic";break;case og:t="AgX";break;case ag:t="Neutral";break;case rg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ea=new N;function MS(){dt.getLuminanceCoefficients(ea);const n=ea.x.toFixed(4),e=ea.y.toFixed(4),t=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function yS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ES(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Vr(n){return n!==""}function Sf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TS=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(n){return n.replace(TS,AS)}const bS=new Map;function AS(n,e){let t=et[e];if(t===void 0){const i=bS.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return su(t)}const RS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(n){return n.replace(RS,CS)}function CS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function wS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===op?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===U0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function PS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case dr:e="ENVMAP_TYPE_CUBE";break;case rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===dr&&(e="ENVMAP_MODE_REFRACTION"),e}function DS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ap:e="ENVMAP_BLENDING_MULTIPLY";break;case Q0:e="ENVMAP_BLENDING_MIX";break;case eg:e="ENVMAP_BLENDING_ADD";break}return e}function IS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function US(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=wS(t),c=PS(t),d=LS(t),f=DS(t),u=IS(t),h=SS(t),m=yS(r),_=s.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(g=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?et.tonemapping_pars_fragment:"",t.toneMapping!==Ui?vS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,_S("linearToOutputTexel",t.outputColorSpace),MS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),o=su(o),o=Sf(o,t),o=yf(o,t),a=su(a),a=Sf(a,t),a=yf(a,t),o=Ef(o),a=Ef(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=M+g+o,v=M+p+a,R=_f(s,s.VERTEX_SHADER,E),C=_f(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(U){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(R)||"",q=s.getShaderInfoLog(C)||"",J=F.trim(),K=Y.trim(),z=q.trim();let L=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,C);else{const W=Mf(s,R,"vertex"),ne=Mf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+J+`
`+W+`
`+ne)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(K===""||z==="")&&(O=!1);O&&(U.diagnostics={runnable:L,programLog:J,vertexShader:{log:K,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(R),s.deleteShader(C),D=new Ta(s,_),T=ES(s,_)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,pS)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let zS=0;class kS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new NS(e),t.set(e,i)),i}}class NS{constructor(e){this.id=zS++,this.code=e,this.usedTimes=0}}function HS(n,e,t,i,s,r,o){const a=new Ou,l=new kS,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let h=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,y,U,F,Y){const q=F.fog,J=Y.geometry,K=T.isMeshStandardMaterial?F.environment:null,z=(T.isMeshStandardMaterial?t:e).get(T.envMap||K),L=z&&z.mapping===rl?z.image.height:null,O=m[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));const W=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ne=W!==void 0?W.length:0;let _e=0;J.morphAttributes.position!==void 0&&(_e=1),J.morphAttributes.normal!==void 0&&(_e=2),J.morphAttributes.color!==void 0&&(_e=3);let Ce,Xe,He,Z;if(O){const pt=ln[O];Ce=pt.vertexShader,Xe=pt.fragmentShader}else Ce=T.vertexShader,Xe=T.fragmentShader,l.update(T),He=l.getVertexShaderID(T),Z=l.getFragmentShaderID(T);const ie=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),De=Y.isInstancedMesh===!0,x=Y.isBatchedMesh===!0,I=!!T.map,G=!!T.matcap,A=!!z,ae=!!T.aoMap,Q=!!T.lightMap,se=!!T.bumpMap,le=!!T.normalMap,Te=!!T.displacementMap,ve=!!T.emissiveMap,Ie=!!T.metalnessMap,it=!!T.roughnessMap,xt=T.anisotropy>0,w=T.clearcoat>0,S=T.dispersion>0,X=T.iridescence>0,te=T.sheen>0,ce=T.transmission>0,ee=xt&&!!T.anisotropyMap,Ne=w&&!!T.clearcoatMap,pe=w&&!!T.clearcoatNormalMap,Ue=w&&!!T.clearcoatRoughnessMap,ze=X&&!!T.iridescenceMap,fe=X&&!!T.iridescenceThicknessMap,Ee=te&&!!T.sheenColorMap,Ve=te&&!!T.sheenRoughnessMap,ke=!!T.specularMap,Se=!!T.specularColorMap,je=!!T.specularIntensityMap,H=ce&&!!T.transmissionMap,he=ce&&!!T.thicknessMap,ge=!!T.gradientMap,Ae=!!T.alphaMap,ue=T.alphaTest>0,re=!!T.alphaHash,Pe=!!T.extensions;let Ye=Ui;T.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ye=n.toneMapping);const St={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:Ce,fragmentShader:Xe,defines:T.defines,customVertexShaderID:He,customFragmentShaderID:Z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:x,batchingColor:x&&Y._colorsTexture!==null,instancing:De,instancingColor:De&&Y.instanceColor!==null,instancingMorph:De&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:fr,alphaToCoverage:!!T.alphaToCoverage,map:I,matcap:G,envMap:A,envMapMode:A&&z.mapping,envMapCubeUVHeight:L,aoMap:ae,lightMap:Q,bumpMap:se,normalMap:le,displacementMap:u&&Te,emissiveMap:ve,normalMapObjectSpace:le&&T.normalMapType===fg,normalMapTangentSpace:le&&T.normalMapType===dg,metalnessMap:Ie,roughnessMap:it,anisotropy:xt,anisotropyMap:ee,clearcoat:w,clearcoatMap:Ne,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ue,dispersion:S,iridescence:X,iridescenceMap:ze,iridescenceThicknessMap:fe,sheen:te,sheenColorMap:Ee,sheenRoughnessMap:Ve,specularMap:ke,specularColorMap:Se,specularIntensityMap:je,transmission:ce,transmissionMap:H,thicknessMap:he,gradientMap:ge,opaque:T.transparent===!1&&T.blending===er&&T.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ue,alphaHash:re,combine:T.combine,mapUv:I&&_(T.map.channel),aoMapUv:ae&&_(T.aoMap.channel),lightMapUv:Q&&_(T.lightMap.channel),bumpMapUv:se&&_(T.bumpMap.channel),normalMapUv:le&&_(T.normalMap.channel),displacementMapUv:Te&&_(T.displacementMap.channel),emissiveMapUv:ve&&_(T.emissiveMap.channel),metalnessMapUv:Ie&&_(T.metalnessMap.channel),roughnessMapUv:it&&_(T.roughnessMap.channel),anisotropyMapUv:ee&&_(T.anisotropyMap.channel),clearcoatMapUv:Ne&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&_(T.sheenRoughnessMap.channel),specularMapUv:ke&&_(T.specularMap.channel),specularColorMapUv:Se&&_(T.specularColorMap.channel),specularIntensityMapUv:je&&_(T.specularIntensityMap.channel),transmissionMapUv:H&&_(T.transmissionMap.channel),thicknessMapUv:he&&_(T.thicknessMap.channel),alphaMapUv:Ae&&_(T.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(le||xt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!J.attributes.uv&&(I||Ae),fog:!!q,useFog:T.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:Y.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:_e,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:I&&T.map.isVideoTexture===!0&&dt.getTransfer(T.map.colorSpace)===vt,decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&dt.getTransfer(T.emissiveMap.colorSpace)===vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===tn,flipSided:T.side===sn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||x)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function p(T){const y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(const U in T.defines)y.push(U),y.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(M(y,T),E(y,T),y.push(n.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function M(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function E(T,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const y=m[T.type];let U;if(y){const F=ln[y];U=pr.clone(F.uniforms)}else U=T.uniforms;return U}function R(T,y){let U;for(let F=0,Y=d.length;F<Y;F++){const q=d[F];if(q.cacheKey===y){U=q,++U.usedTimes;break}}return U===void 0&&(U=new US(n,y,T,r),d.push(U)),U}function C(T){if(--T.usedTimes===0){const y=d.indexOf(T);d[y]=d[d.length-1],d.pop(),T.destroy()}}function P(T){l.remove(T)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:d,dispose:D}}function FS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function OS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function bf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Af(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,h,m,_,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:h,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=h,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),e++,p}function a(f,u,h,m,_,g){const p=o(f,u,h,m,_,g);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function l(f,u,h,m,_,g){const p=o(f,u,h,m,_,g);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||OS),i.length>1&&i.sort(u||bf),s.length>1&&s.sort(u||bf)}function d(){for(let f=e,u=n.length;f<u;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function BS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Af,n.set(i,[o])):s>=r.length?(o=new Af,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function GS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function VS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let WS=0;function XS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function YS(n){const e=new GS,t=VS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new wt,o=new wt;function a(c){let d=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,m=0,_=0,g=0,p=0,M=0,E=0,v=0,R=0,C=0,P=0;c.sort(XS);for(let T=0,y=c.length;T<y;T++){const U=c[T],F=U.color,Y=U.intensity,q=U.distance,J=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=F.r*Y,f+=F.g*Y,u+=F.b*Y;else if(U.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(U.sh.coefficients[K],Y);P++}else if(U.isDirectionalLight){const K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const z=U.shadow,L=t.get(U);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,i.directionalShadow[h]=L,i.directionalShadowMap[h]=J,i.directionalShadowMatrix[h]=U.shadow.matrix,M++}i.directional[h]=K,h++}else if(U.isSpotLight){const K=e.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(F).multiplyScalar(Y),K.distance=q,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,i.spot[_]=K;const z=U.shadow;if(U.map&&(i.spotLightMap[R]=U.map,R++,z.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[_]=z.matrix,U.castShadow){const L=t.get(U);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,i.spotShadow[_]=L,i.spotShadowMap[_]=J,v++}_++}else if(U.isRectAreaLight){const K=e.get(U);K.color.copy(F).multiplyScalar(Y),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=K,g++}else if(U.isPointLight){const K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){const z=U.shadow,L=t.get(U);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,L.shadowCameraNear=z.camera.near,L.shadowCameraFar=z.camera.far,i.pointShadow[m]=L,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=U.shadow.matrix,E++}i.point[m]=K,m++}else if(U.isHemisphereLight){const K=e.get(U);K.skyColor.copy(U.color).multiplyScalar(Y),K.groundColor.copy(U.groundColor).multiplyScalar(Y),i.hemi[p]=K,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const D=i.hash;(D.directionalLength!==h||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==R||D.numLightProbes!==P)&&(i.directional.length=h,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=v+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,D.directionalLength=h,D.pointLength=m,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=R,D.numLightProbes=P,i.version=WS++)}function l(c,d){let f=0,u=0,h=0,m=0,_=0;const g=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const E=c[p];if(E.isDirectionalLight){const v=i.directional[f];v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(E.isSpotLight){const v=i.spot[h];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(E.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(E.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),u++}else if(E.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Rf(n){const e=new YS(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function qS(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Rf(n),e.set(s,[a])):r>=o.length?(a=new Rf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const KS=`void main() {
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
}`;function ZS(n,e,t){let i=new wp;const s=new Oe,r=new Oe,o=new Et,a=new gx({depthPacking:ug}),l=new xx,c={},d=t.maxTextureSize,f={[zi]:sn,[sn]:zi,[tn]:tn},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:KS,fragmentShader:$S}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const m=new ht;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new It(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=op;let p=this.type;this.render=function(C,P,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const T=n.getRenderTarget(),y=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),F=n.state;F.setBlending(mi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const Y=p!==fi&&this.type===fi,q=p===fi&&this.type!==fi;for(let J=0,K=C.length;J<K;J++){const z=C[J],L=z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const O=L.getFrameExtents();if(s.multiply(O),r.copy(L.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/O.x),s.x=r.x*O.x,L.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/O.y),s.y=r.y*O.y,L.mapSize.y=r.y)),L.map===null||Y===!0||q===!0){const ne=this.type!==fi?{minFilter:yn,magFilter:yn}:{};L.map!==null&&L.map.dispose(),L.map=new En(s.x,s.y,ne),L.map.texture.name=z.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();const W=L.getViewportCount();for(let ne=0;ne<W;ne++){const _e=L.getViewport(ne);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),F.viewport(o),L.updateMatrices(z,ne),i=L.getFrustum(),v(P,D,L.camera,z,this.type)}L.isPointLightShadow!==!0&&this.type===fi&&M(L,D),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,y,U)};function M(C,P){const D=e.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new En(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(P,null,D,u,_,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(P,null,D,h,_,null)}function E(C,P,D,T){let y=null;const U=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)y=U;else if(y=D.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const F=y.uuid,Y=P.uuid;let q=c[F];q===void 0&&(q={},c[F]=q);let J=q[Y];J===void 0&&(J=y.clone(),q[Y]=J,P.addEventListener("dispose",R)),y=J}if(y.visible=P.visible,y.wireframe=P.wireframe,T===fi?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:f[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=n.properties.get(y);F.light=D}return y}function v(C,P,D,T,y){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===fi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const Y=e.update(C),q=C.material;if(Array.isArray(q)){const J=Y.groups;for(let K=0,z=J.length;K<z;K++){const L=J[K],O=q[L.materialIndex];if(O&&O.visible){const W=E(C,O,T,y);C.onBeforeShadow(n,C,P,D,Y,W,L),n.renderBufferDirect(D,null,Y,W,C,L),C.onAfterShadow(n,C,P,D,Y,W,L)}}}else if(q.visible){const J=E(C,q,T,y);C.onBeforeShadow(n,C,P,D,Y,J,null),n.renderBufferDirect(D,null,Y,J,C,null),C.onAfterShadow(n,C,P,D,Y,J,null)}}const F=C.children;for(let Y=0,q=F.length;Y<q;Y++)v(F[Y],P,D,T,y)}function R(C){C.target.removeEventListener("dispose",R);for(const D in c){const T=c[D],y=C.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}const jS={[gc]:xc,[_c]:Sc,[vc]:yc,[cr]:Mc,[xc]:gc,[Sc]:_c,[yc]:vc,[Mc]:cr};function JS(n,e){function t(){let H=!1;const he=new Et;let ge=null;const Ae=new Et(0,0,0,0);return{setMask:function(ue){ge!==ue&&!H&&(n.colorMask(ue,ue,ue,ue),ge=ue)},setLocked:function(ue){H=ue},setClear:function(ue,re,Pe,Ye,St){St===!0&&(ue*=Ye,re*=Ye,Pe*=Ye),he.set(ue,re,Pe,Ye),Ae.equals(he)===!1&&(n.clearColor(ue,re,Pe,Ye),Ae.copy(he))},reset:function(){H=!1,ge=null,Ae.set(-1,0,0,0)}}}function i(){let H=!1,he=!1,ge=null,Ae=null,ue=null;return{setReversed:function(re){if(he!==re){const Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=re;const Ye=ue;ue=null,this.setClear(Ye)}},getReversed:function(){return he},setTest:function(re){re?ie(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(re){ge!==re&&!H&&(n.depthMask(re),ge=re)},setFunc:function(re){if(he&&(re=jS[re]),Ae!==re){switch(re){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case Mc:n.depthFunc(n.GEQUAL);break;case Sc:n.depthFunc(n.GREATER);break;case yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=re}},setLocked:function(re){H=re},setClear:function(re){ue!==re&&(he&&(re=1-re),n.clearDepth(re),ue=re)},reset:function(){H=!1,ge=null,Ae=null,ue=null,he=!1}}}function s(){let H=!1,he=null,ge=null,Ae=null,ue=null,re=null,Pe=null,Ye=null,St=null;return{setTest:function(pt){H||(pt?ie(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(pt){he!==pt&&!H&&(n.stencilMask(pt),he=pt)},setFunc:function(pt,ri,qn){(ge!==pt||Ae!==ri||ue!==qn)&&(n.stencilFunc(pt,ri,qn),ge=pt,Ae=ri,ue=qn)},setOp:function(pt,ri,qn){(re!==pt||Pe!==ri||Ye!==qn)&&(n.stencilOp(pt,ri,qn),re=pt,Pe=ri,Ye=qn)},setLocked:function(pt){H=pt},setClear:function(pt){St!==pt&&(n.clearStencil(pt),St=pt)},reset:function(){H=!1,he=null,ge=null,Ae=null,ue=null,re=null,Pe=null,Ye=null,St=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,h=[],m=null,_=!1,g=null,p=null,M=null,E=null,v=null,R=null,C=null,P=new qe(0,0,0),D=0,T=!1,y=null,U=null,F=null,Y=null,q=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,z=0;const L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),K=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),K=z>=2);let O=null,W={};const ne=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),Ce=new Et().fromArray(ne),Xe=new Et().fromArray(_e);function He(H,he,ge,Ae){const ue=new Uint8Array(4),re=n.createTexture();n.bindTexture(H,re),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<ge;Pe++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(he+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return re}const Z={};Z[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(cr),se(!1),le(Sd),ie(n.CULL_FACE),ae(mi);function ie(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function Me(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function De(H,he){return f[H]!==he?(n.bindFramebuffer(H,he),f[H]=he,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=he),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=he),!0):!1}function x(H,he){let ge=h,Ae=!1;if(H){ge=u.get(he),ge===void 0&&(ge=[],u.set(he,ge));const ue=H.textures;if(ge.length!==ue.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Pe=ue.length;re<Pe;re++)ge[re]=n.COLOR_ATTACHMENT0+re;ge.length=ue.length,Ae=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ge)}function I(H){return m!==H?(n.useProgram(H),m=H,!0):!1}const G={[$i]:n.FUNC_ADD,[k0]:n.FUNC_SUBTRACT,[N0]:n.FUNC_REVERSE_SUBTRACT};G[H0]=n.MIN,G[F0]=n.MAX;const A={[O0]:n.ZERO,[B0]:n.ONE,[G0]:n.SRC_COLOR,[pc]:n.SRC_ALPHA,[K0]:n.SRC_ALPHA_SATURATE,[Y0]:n.DST_COLOR,[W0]:n.DST_ALPHA,[V0]:n.ONE_MINUS_SRC_COLOR,[mc]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[X0]:n.ONE_MINUS_DST_ALPHA,[$0]:n.CONSTANT_COLOR,[Z0]:n.ONE_MINUS_CONSTANT_COLOR,[j0]:n.CONSTANT_ALPHA,[J0]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(H,he,ge,Ae,ue,re,Pe,Ye,St,pt){if(H===mi){_===!0&&(Me(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),H!==z0){if(H!==g||pt!==T){if((p!==$i||v!==$i)&&(n.blendEquation(n.FUNC_ADD),p=$i,v=$i),pt)switch(H){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case io:n.blendFunc(n.ONE,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ed:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ed:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,E=null,R=null,C=null,P.set(0,0,0),D=0,g=H,T=pt}return}ue=ue||he,re=re||ge,Pe=Pe||Ae,(he!==p||ue!==v)&&(n.blendEquationSeparate(G[he],G[ue]),p=he,v=ue),(ge!==M||Ae!==E||re!==R||Pe!==C)&&(n.blendFuncSeparate(A[ge],A[Ae],A[re],A[Pe]),M=ge,E=Ae,R=re,C=Pe),(Ye.equals(P)===!1||St!==D)&&(n.blendColor(Ye.r,Ye.g,Ye.b,St),P.copy(Ye),D=St),g=H,T=!1}function Q(H,he){H.side===tn?Me(n.CULL_FACE):ie(n.CULL_FACE);let ge=H.side===sn;he&&(ge=!ge),se(ge),H.blending===er&&H.transparent===!1?ae(mi):ae(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ae=H.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(H){y!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),y=H)}function le(H){H!==D0?(ie(n.CULL_FACE),H!==U&&(H===Sd?n.cullFace(n.BACK):H===I0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),U=H}function Te(H){H!==F&&(K&&n.lineWidth(H),F=H)}function ve(H,he,ge){H?(ie(n.POLYGON_OFFSET_FILL),(Y!==he||q!==ge)&&(n.polygonOffset(he,ge),Y=he,q=ge)):Me(n.POLYGON_OFFSET_FILL)}function Ie(H){H?ie(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function it(H){H===void 0&&(H=n.TEXTURE0+J-1),O!==H&&(n.activeTexture(H),O=H)}function xt(H,he,ge){ge===void 0&&(O===null?ge=n.TEXTURE0+J-1:ge=O);let Ae=W[ge];Ae===void 0&&(Ae={type:void 0,texture:void 0},W[ge]=Ae),(Ae.type!==H||Ae.texture!==he)&&(O!==ge&&(n.activeTexture(ge),O=ge),n.bindTexture(H,he||Z[H]),Ae.type=H,Ae.texture=he)}function w(){const H=W[O];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(H){Ce.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Ce.copy(H))}function Ve(H){Xe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Xe.copy(H))}function ke(H,he){let ge=c.get(he);ge===void 0&&(ge=new WeakMap,c.set(he,ge));let Ae=ge.get(H);Ae===void 0&&(Ae=n.getUniformBlockIndex(he,H.name),ge.set(H,Ae))}function Se(H,he){const Ae=c.get(he).get(H);l.get(he)!==Ae&&(n.uniformBlockBinding(he,Ae,H.__bindingPointIndex),l.set(he,Ae))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},O=null,W={},f={},u=new WeakMap,h=[],m=null,_=!1,g=null,p=null,M=null,E=null,v=null,R=null,C=null,P=new qe(0,0,0),D=0,T=!1,y=null,U=null,F=null,Y=null,q=null,Ce.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Me,bindFramebuffer:De,drawBuffers:x,useProgram:I,setBlending:ae,setMaterial:Q,setFlipSided:se,setCullFace:le,setLineWidth:Te,setPolygonOffset:ve,setScissorTest:Ie,activeTexture:it,bindTexture:xt,unbindTexture:w,compressedTexImage2D:S,compressedTexImage3D:X,texImage2D:ze,texImage3D:fe,updateUBOMapping:ke,uniformBlockBinding:Se,texStorage2D:pe,texStorage3D:Ue,texSubImage2D:te,texSubImage3D:ce,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ne,scissor:Ee,viewport:Ve,reset:je}}function QS(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,d=new WeakMap;let f;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return h?new OffscreenCanvas(w,S):Oa("canvas")}function _(w,S,X){let te=1;const ce=xt(w);if((ce.width>X||ce.height>X)&&(te=X/Math.max(ce.width,ce.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ee=Math.floor(te*ce.width),Ne=Math.floor(te*ce.height);f===void 0&&(f=m(ee,Ne));const pe=S?m(ee,Ne):f;return pe.width=ee,pe.height=Ne,pe.getContext("2d").drawImage(w,0,0,ee,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ee+"x"+Ne+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(w,S,X,te,ce=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ee=S;if(S===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),S===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),S===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),S===n.RGBA){const Ne=ce?Ha:dt.getTransfer(te);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=Ne===vt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(w,S){let X;return w?S===null||S===ps||S===ro?X=n.DEPTH24_STENCIL8:S===pi?X=n.DEPTH32F_STENCIL8:S===so&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ps||S===ro?X=n.DEPTH_COMPONENT24:S===pi?X=n.DEPTH_COMPONENT32F:S===so&&(X=n.DEPTH_COMPONENT16),X}function R(w,S){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==yn&&w.minFilter!==ti?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function C(w){const S=w.target;S.removeEventListener("dispose",C),D(S),S.isVideoTexture&&d.delete(S)}function P(w){const S=w.target;S.removeEventListener("dispose",P),y(S)}function D(w){const S=i.get(w);if(S.__webglInit===void 0)return;const X=w.source,te=u.get(X);if(te){const ce=te[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&T(w),Object.keys(te).length===0&&u.delete(X)}i.remove(w)}function T(w){const S=i.get(w);n.deleteTexture(S.__webglTexture);const X=w.source,te=u.get(X);delete te[S.__cacheKey],o.memory.textures--}function y(w){const S=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let ce=0;ce<S.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)n.deleteFramebuffer(S.__webglFramebuffer[te]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=w.textures;for(let te=0,ce=X.length;te<ce;te++){const ee=i.get(X[te]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(X[te])}i.remove(w)}let U=0;function F(){U=0}function Y(){const w=U;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),U+=1,w}function q(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function J(w,S){const X=i.get(w);if(w.isVideoTexture&&Ie(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){const te=w.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,w,S);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function K(w,S){const X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Z(X,w,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function z(w,S){const X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Z(X,w,S);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function L(w,S){const X=i.get(w);if(w.version>0&&X.__version!==w.version){ie(X,w,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}const O={[bc]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},W={[yn]:n.NEAREST,[lg]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[gl]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},ne={[hg]:n.NEVER,[vg]:n.ALWAYS,[pg]:n.LESS,[xp]:n.LEQUAL,[mg]:n.EQUAL,[_g]:n.GEQUAL,[gg]:n.GREATER,[xg]:n.NOTEQUAL};function _e(w,S){if(S.type===pi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ti||S.magFilter===gl||S.magFilter===Co||S.magFilter===Qi||S.minFilter===ti||S.minFilter===gl||S.minFilter===Co||S.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,O[S.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,O[S.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,O[S.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,W[S.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,W[S.minFilter]),S.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==Co&&S.minFilter!==Qi||S.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ce(w,S){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",C));const te=S.source;let ce=u.get(te);ce===void 0&&(ce={},u.set(te,ce));const ee=q(S);if(ee!==w.__cacheKey){ce[ee]===void 0&&(ce[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ce[ee].usedTimes++;const Ne=ce[w.__cacheKey];Ne!==void 0&&(ce[w.__cacheKey].usedTimes--,Ne.usedTimes===0&&T(S)),w.__cacheKey=ee,w.__webglTexture=ce[ee].texture}return X}function Xe(w,S,X){return Math.floor(Math.floor(w/X)/S)}function He(w,S,X,te){const ee=w.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,X,te,S.data);else{ee.sort((fe,Ee)=>fe.start-Ee.start);let Ne=0;for(let fe=1;fe<ee.length;fe++){const Ee=ee[Ne],Ve=ee[fe],ke=Ee.start+Ee.count,Se=Xe(Ve.start,S.width,4),je=Xe(Ee.start,S.width,4);Ve.start<=ke+1&&Se===je&&Xe(Ve.start+Ve.count-1,S.width,4)===Se?Ee.count=Math.max(Ee.count,Ve.start+Ve.count-Ee.start):(++Ne,ee[Ne]=Ve)}ee.length=Ne+1;const pe=n.getParameter(n.UNPACK_ROW_LENGTH),Ue=n.getParameter(n.UNPACK_SKIP_PIXELS),ze=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let fe=0,Ee=ee.length;fe<Ee;fe++){const Ve=ee[fe],ke=Math.floor(Ve.start/4),Se=Math.ceil(Ve.count/4),je=ke%S.width,H=Math.floor(ke/S.width),he=Se,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,je,H,he,ge,X,te,S.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,ze)}}function Z(w,S,X){let te=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=n.TEXTURE_3D);const ce=Ce(w,S),ee=S.source;t.bindTexture(te,w.__webglTexture,n.TEXTURE0+X);const Ne=i.get(ee);if(ee.version!==Ne.__version||ce===!0){t.activeTexture(n.TEXTURE0+X);const pe=dt.getPrimaries(dt.workingColorSpace),Ue=S.colorSpace===Pi?null:dt.getPrimaries(S.colorSpace),ze=S.colorSpace===Pi||pe===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let fe=_(S.image,!1,s.maxTextureSize);fe=it(S,fe);const Ee=r.convert(S.format,S.colorSpace),Ve=r.convert(S.type);let ke=E(S.internalFormat,Ee,Ve,S.colorSpace,S.isVideoTexture);_e(te,S);let Se;const je=S.mipmaps,H=S.isVideoTexture!==!0,he=Ne.__version===void 0||ce===!0,ge=ee.dataReady,Ae=R(S,fe);if(S.isDepthTexture)ke=v(S.format===ao,S.type),he&&(H?t.texStorage2D(n.TEXTURE_2D,1,ke,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,ke,fe.width,fe.height,0,Ee,Ve,null));else if(S.isDataTexture)if(je.length>0){H&&he&&t.texStorage2D(n.TEXTURE_2D,Ae,ke,je[0].width,je[0].height);for(let ue=0,re=je.length;ue<re;ue++)Se=je[ue],H?ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Se.width,Se.height,Ee,Ve,Se.data):t.texImage2D(n.TEXTURE_2D,ue,ke,Se.width,Se.height,0,Ee,Ve,Se.data);S.generateMipmaps=!1}else H?(he&&t.texStorage2D(n.TEXTURE_2D,Ae,ke,fe.width,fe.height),ge&&He(S,fe,Ee,Ve)):t.texImage2D(n.TEXTURE_2D,0,ke,fe.width,fe.height,0,Ee,Ve,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){H&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ke,je[0].width,je[0].height,fe.depth);for(let ue=0,re=je.length;ue<re;ue++)if(Se=je[ue],S.format!==Bn)if(Ee!==null)if(H){if(ge)if(S.layerUpdates.size>0){const Pe=nf(Se.width,Se.height,S.format,S.type);for(const Ye of S.layerUpdates){const St=Se.data.subarray(Ye*Pe/Se.data.BYTES_PER_ELEMENT,(Ye+1)*Pe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ye,Se.width,Se.height,1,Ee,St)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Se.width,Se.height,fe.depth,Ee,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,ke,Se.width,Se.height,fe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Se.width,Se.height,fe.depth,Ee,Ve,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,ke,Se.width,Se.height,fe.depth,0,Ee,Ve,Se.data)}else{H&&he&&t.texStorage2D(n.TEXTURE_2D,Ae,ke,je[0].width,je[0].height);for(let ue=0,re=je.length;ue<re;ue++)Se=je[ue],S.format!==Bn?Ee!==null?H?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Se.width,Se.height,Ee,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Se.width,Se.height,Ee,Ve,Se.data):t.texImage2D(n.TEXTURE_2D,ue,ke,Se.width,Se.height,0,Ee,Ve,Se.data)}else if(S.isDataArrayTexture)if(H){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ke,fe.width,fe.height,fe.depth),ge)if(S.layerUpdates.size>0){const ue=nf(fe.width,fe.height,S.format,S.type);for(const re of S.layerUpdates){const Pe=fe.data.subarray(re*ue/fe.data.BYTES_PER_ELEMENT,(re+1)*ue/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,fe.width,fe.height,1,Ee,Ve,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ee,Ve,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,fe.width,fe.height,fe.depth,0,Ee,Ve,fe.data);else if(S.isData3DTexture)H?(he&&t.texStorage3D(n.TEXTURE_3D,Ae,ke,fe.width,fe.height,fe.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ee,Ve,fe.data)):t.texImage3D(n.TEXTURE_3D,0,ke,fe.width,fe.height,fe.depth,0,Ee,Ve,fe.data);else if(S.isFramebufferTexture){if(he)if(H)t.texStorage2D(n.TEXTURE_2D,Ae,ke,fe.width,fe.height);else{let ue=fe.width,re=fe.height;for(let Pe=0;Pe<Ae;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,ke,ue,re,0,Ee,Ve,null),ue>>=1,re>>=1}}else if(je.length>0){if(H&&he){const ue=xt(je[0]);t.texStorage2D(n.TEXTURE_2D,Ae,ke,ue.width,ue.height)}for(let ue=0,re=je.length;ue<re;ue++)Se=je[ue],H?ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ee,Ve,Se):t.texImage2D(n.TEXTURE_2D,ue,ke,Ee,Ve,Se);S.generateMipmaps=!1}else if(H){if(he){const ue=xt(fe);t.texStorage2D(n.TEXTURE_2D,Ae,ke,ue.width,ue.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ve,fe)}else t.texImage2D(n.TEXTURE_2D,0,ke,Ee,Ve,fe);g(S)&&p(te),Ne.__version=ee.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ie(w,S,X){if(S.image.length!==6)return;const te=Ce(w,S),ce=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+X);const ee=i.get(ce);if(ce.version!==ee.__version||te===!0){t.activeTexture(n.TEXTURE0+X);const Ne=dt.getPrimaries(dt.workingColorSpace),pe=S.colorSpace===Pi?null:dt.getPrimaries(S.colorSpace),Ue=S.colorSpace===Pi||Ne===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const ze=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,Ee=[];for(let re=0;re<6;re++)!ze&&!fe?Ee[re]=_(S.image[re],!0,s.maxCubemapSize):Ee[re]=fe?S.image[re].image:S.image[re],Ee[re]=it(S,Ee[re]);const Ve=Ee[0],ke=r.convert(S.format,S.colorSpace),Se=r.convert(S.type),je=E(S.internalFormat,ke,Se,S.colorSpace),H=S.isVideoTexture!==!0,he=ee.__version===void 0||te===!0,ge=ce.dataReady;let Ae=R(S,Ve);_e(n.TEXTURE_CUBE_MAP,S);let ue;if(ze){H&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,je,Ve.width,Ve.height);for(let re=0;re<6;re++){ue=Ee[re].mipmaps;for(let Pe=0;Pe<ue.length;Pe++){const Ye=ue[Pe];S.format!==Bn?ke!==null?H?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,Ye.width,Ye.height,ke,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,je,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,Ye.width,Ye.height,ke,Se,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,je,Ye.width,Ye.height,0,ke,Se,Ye.data)}}}else{if(ue=S.mipmaps,H&&he){ue.length>0&&Ae++;const re=xt(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,je,re.width,re.height)}for(let re=0;re<6;re++)if(fe){H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee[re].width,Ee[re].height,ke,Se,Ee[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,je,Ee[re].width,Ee[re].height,0,ke,Se,Ee[re].data);for(let Pe=0;Pe<ue.length;Pe++){const St=ue[Pe].image[re].image;H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,St.width,St.height,ke,Se,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,je,St.width,St.height,0,ke,Se,St.data)}}else{H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ke,Se,Ee[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,je,ke,Se,Ee[re]);for(let Pe=0;Pe<ue.length;Pe++){const Ye=ue[Pe];H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,ke,Se,Ye.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,je,ke,Se,Ye.image[re])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),ee.__version=ce.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Me(w,S,X,te,ce,ee){const Ne=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),Ue=E(X.internalFormat,Ne,pe,X.colorSpace),ze=i.get(S),fe=i.get(X);if(fe.__renderTarget=S,!ze.__hasExternalTextures){const Ee=Math.max(1,S.width>>ee),Ve=Math.max(1,S.height>>ee);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ee,Ue,Ee,Ve,S.depth,0,Ne,pe,null):t.texImage2D(ce,ee,Ue,Ee,Ve,0,Ne,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ve(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ce,fe.__webglTexture,0,Te(S)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ce,fe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(w,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,w),S.depthBuffer){const te=S.depthTexture,ce=te&&te.isDepthTexture?te.type:null,ee=v(S.stencilBuffer,ce),Ne=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Te(S);ve(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,ee,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ee,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,w)}else{const te=S.textures;for(let ce=0;ce<te.length;ce++){const ee=te[ce],Ne=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),Ue=E(ee.internalFormat,Ne,pe,ee.colorSpace),ze=Te(S);X&&ve(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Ue,S.width,S.height):ve(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,Ue,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function x(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(S.depthTexture);te.__renderTarget=S,(!te.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);const ce=te.__webglTexture,ee=Te(S);if(S.depthTexture.format===oo)ve(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(S.depthTexture.format===ao)ve(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function I(w){const S=i.get(w),X=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const te=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){const ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",ce)};te.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=te}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const te=w.texture.mipmaps;te&&te.length>0?x(S.__webglFramebuffer[0],w):x(S.__webglFramebuffer,w)}else if(X){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=n.createRenderbuffer(),De(S.__webglDepthbuffer[te],w,!1);else{const ce=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ee)}}else{const te=w.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),De(S.__webglDepthbuffer,w,!1);else{const ce=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(w,S,X){const te=i.get(w);S!==void 0&&Me(te.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&I(w)}function A(w){const S=w.texture,X=i.get(w),te=i.get(S);w.addEventListener("dispose",P);const ce=w.textures,ee=w.isWebGLCubeRenderTarget===!0,Ne=ce.length>1;if(Ne||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=S.version,o.memory.textures++),ee){X.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[pe]=[];for(let Ue=0;Ue<S.mipmaps.length;Ue++)X.__webglFramebuffer[pe][Ue]=n.createFramebuffer()}else X.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)X.__webglFramebuffer[pe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let pe=0,Ue=ce.length;pe<Ue;pe++){const ze=i.get(ce[pe]);ze.__webglTexture===void 0&&(ze.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&ve(w)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<ce.length;pe++){const Ue=ce[pe];X.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);const ze=r.convert(Ue.format,Ue.colorSpace),fe=r.convert(Ue.type),Ee=E(Ue.internalFormat,ze,fe,Ue.colorSpace,w.isXRRenderTarget===!0),Ve=Te(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ee,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),De(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),_e(n.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ue=0;Ue<S.mipmaps.length;Ue++)Me(X.__webglFramebuffer[pe][Ue],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue);else Me(X.__webglFramebuffer[pe],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let pe=0,Ue=ce.length;pe<Ue;pe++){const ze=ce[pe],fe=i.get(ze);let Ee=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ee=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,fe.__webglTexture),_e(Ee,ze),Me(X.__webglFramebuffer,w,ze,n.COLOR_ATTACHMENT0+pe,Ee,0),g(ze)&&p(Ee)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,te.__webglTexture),_e(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ue=0;Ue<S.mipmaps.length;Ue++)Me(X.__webglFramebuffer[Ue],w,S,n.COLOR_ATTACHMENT0,pe,Ue);else Me(X.__webglFramebuffer,w,S,n.COLOR_ATTACHMENT0,pe,0);g(S)&&p(pe),t.unbindTexture()}w.depthBuffer&&I(w)}function ae(w){const S=w.textures;for(let X=0,te=S.length;X<te;X++){const ce=S[X];if(g(ce)){const ee=M(w),Ne=i.get(ce).__webglTexture;t.bindTexture(ee,Ne),p(ee),t.unbindTexture()}}}const Q=[],se=[];function le(w){if(w.samples>0){if(ve(w)===!1){const S=w.textures,X=w.width,te=w.height;let ce=n.COLOR_BUFFER_BIT;const ee=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(w),pe=S.length>1;if(pe)for(let ze=0;ze<S.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const Ue=w.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let ze=0;ze<S.length;ze++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[ze]);const fe=i.get(S[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,X,te,0,0,X,te,ce,n.NEAREST),l===!0&&(Q.length=0,se.length=0,Q.push(n.COLOR_ATTACHMENT0+ze),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Q.push(ee),se.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let ze=0;ze<S.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[ze]);const fe=i.get(S[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const S=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Te(w){return Math.min(s.maxSamples,w.samples)}function ve(w){const S=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(w){const S=o.render.frame;d.get(w)!==S&&(d.set(w,S),w.update())}function it(w,S){const X=w.colorSpace,te=w.format,ce=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==fr&&X!==Pi&&(dt.getTransfer(X)===vt?(te!==Bn||ce!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function xt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=F,this.setTexture2D=J,this.setTexture2DArray=K,this.setTexture3D=z,this.setTextureCube=L,this.rebindTextures=G,this.setupRenderTarget=A,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ve}function ey(n,e){function t(i,s=Pi){let r;const o=dt.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===Du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Iu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cp)return n.BYTE;if(i===up)return n.SHORT;if(i===so)return n.UNSIGNED_SHORT;if(i===Lu)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===hp)return n.ALPHA;if(i===pp)return n.RGB;if(i===Bn)return n.RGBA;if(i===oo)return n.DEPTH_COMPONENT;if(i===ao)return n.DEPTH_STENCIL;if(i===mp)return n.RED;if(i===Uu)return n.RED_INTEGER;if(i===gp)return n.RG;if(i===zu)return n.RG_INTEGER;if(i===ku)return n.RGBA_INTEGER;if(i===Ma||i===Sa||i===ya||i===Ea)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Cc||i===wc||i===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===Dc||i===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lc||i===Dc)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ic)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uc||i===zc||i===kc||i===Nc||i===Hc||i===Fc||i===Oc||i===Bc||i===Gc||i===Vc||i===Wc||i===Xc||i===Yc||i===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kc||i===$c||i===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Kc)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===Jc||i===Qc||i===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`;class iy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Dp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new nn({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new So(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sy extends Sr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,h=null,m=null;const _=typeof XRWebGLBinding<"u",g=new iy,p={},M=t.getContextAttributes();let E=null,v=null;const R=[],C=[],P=new Oe;let D=null;const T=new Dn;T.viewport=new Et;const y=new Dn;y.viewport=new Et;const U=[T,y],F=new vx;let Y=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=R[Z];return ie===void 0&&(ie=new Nl,R[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=R[Z];return ie===void 0&&(ie=new Nl,R[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=R[Z];return ie===void 0&&(ie=new Nl,R[Z]=ie),ie.getHandSpace()};function J(Z){const ie=C.indexOf(Z.inputSource);if(ie===-1)return;const Me=R[ie];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||o),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<R.length;Z++){const ie=C[Z];ie!==null&&(C[Z]=null,R[Z].disconnect(ie))}Y=null,q=null,g.reset();for(const Z in p)delete p[Z];e.setRenderTarget(E),h=null,u=null,f=null,s=null,v=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",K),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,De=null,x=null;M.depth&&(x=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=M.stencil?ao:oo,De=M.stencil?ro:ps);const I={colorFormat:t.RGBA8,depthFormat:x,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(I),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new En(u.textureWidth,u.textureHeight,{format:Bn,type:Xn,depthTexture:new Lp(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new En(h.framebufferWidth,h.framebufferHeight,{format:Bn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Z){for(let ie=0;ie<Z.removed.length;ie++){const Me=Z.removed[ie],De=C.indexOf(Me);De>=0&&(C[De]=null,R[De].disconnect(Me))}for(let ie=0;ie<Z.added.length;ie++){const Me=Z.added[ie];let De=C.indexOf(Me);if(De===-1){for(let I=0;I<R.length;I++)if(I>=C.length){C.push(Me),De=I;break}else if(C[I]===null){C[I]=Me,De=I;break}if(De===-1)break}const x=R[De];x&&x.connect(Me)}}const L=new N,O=new N;function W(Z,ie,Me){L.setFromMatrixPosition(ie.matrixWorld),O.setFromMatrixPosition(Me.matrixWorld);const De=L.distanceTo(O),x=ie.projectionMatrix.elements,I=Me.projectionMatrix.elements,G=x[14]/(x[10]-1),A=x[14]/(x[10]+1),ae=(x[9]+1)/x[5],Q=(x[9]-1)/x[5],se=(x[8]-1)/x[0],le=(I[8]+1)/I[0],Te=G*se,ve=G*le,Ie=De/(-se+le),it=Ie*-se;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(it),Z.translateZ(Ie),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),x[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const xt=G+Ie,w=A+Ie,S=Te-it,X=ve+(De-it),te=ae*A/w*xt,ce=Q*A/w*xt;Z.projectionMatrix.makePerspective(S,X,te,ce,xt,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ne(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ie=Z.near,Me=Z.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),F.near=y.near=T.near=ie,F.far=y.far=T.far=Me,(Y!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),Y=F.near,q=F.far),F.layers.mask=Z.layers.mask|6,T.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;const De=Z.parent,x=F.cameras;ne(F,De);for(let I=0;I<x.length;I++)ne(x[I],De);x.length===2?W(F,T,y):F.projectionMatrix.copy(T.projectionMatrix),_e(Z,F,De)};function _e(Z,ie,Me){Me===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=lo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Z){return p[Z]};let Ce=null;function Xe(Z,ie){if(d=ie.getViewerPose(c||o),m=ie,d!==null){const Me=d.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let De=!1;Me.length!==F.cameras.length&&(F.cameras.length=0,De=!0);for(let A=0;A<Me.length;A++){const ae=Me[A];let Q=null;if(h!==null)Q=h.getViewport(ae);else{const le=f.getViewSubImage(u,ae);Q=le.viewport,A===0&&(e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v))}let se=U[A];se===void 0&&(se=new Dn,se.layers.enable(A),se.viewport=new Et,U[A]=se),se.matrix.fromArray(ae.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ae.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Q.x,Q.y,Q.width,Q.height),A===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),De===!0&&F.cameras.push(se)}const x=s.enabledFeatures;if(x&&x.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const A=f.getDepthInformation(Me[0]);A&&A.isValid&&A.texture&&g.init(A,s.renderState)}if(x&&x.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let A=0;A<Me.length;A++){const ae=Me[A].camera;if(ae){let Q=p[ae];Q||(Q=new Dp,p[ae]=Q);const se=f.getCameraImage(ae);Q.sourceTexture=se}}}}for(let Me=0;Me<R.length;Me++){const De=C[Me],x=R[Me];De!==null&&x!==void 0&&x.update(De,ie,c||o)}Ce&&Ce(Z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}const He=new Up;He.setAnimationLoop(Xe),this.setAnimationLoop=function(Z){Ce=Z},this.dispose=function(){}}}const Yi=new Yn,ry=new wt;function oy(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ep(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,E,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&h(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),E=M.envMap,v=M.envMapRotation;E&&(g.envMap.value=E,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),g.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(Yi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ay(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,E){const v=E.program;i.uniformBlockBinding(M,v)}function c(M,E){let v=s[M.id];v===void 0&&(m(M),v=d(M),s[M.id]=v,M.addEventListener("dispose",g));const R=E.program;i.updateUBOMapping(M,R);const C=e.render.frame;r[M.id]!==C&&(u(M),r[M.id]=C)}function d(M){const E=f();M.__bindingPointIndex=E;const v=n.createBuffer(),R=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,v),v}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const E=s[M.id],v=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,P=v.length;C<P;C++){const D=Array.isArray(v[C])?v[C]:[v[C]];for(let T=0,y=D.length;T<y;T++){const U=D[T];if(h(U,C,T,R)===!0){const F=U.__offset,Y=Array.isArray(U.value)?U.value:[U.value];let q=0;for(let J=0;J<Y.length;J++){const K=Y[J],z=_(K);typeof K=="number"||typeof K=="boolean"?(U.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,F+q,U.__data)):K.isMatrix3?(U.__data[0]=K.elements[0],U.__data[1]=K.elements[1],U.__data[2]=K.elements[2],U.__data[3]=0,U.__data[4]=K.elements[3],U.__data[5]=K.elements[4],U.__data[6]=K.elements[5],U.__data[7]=0,U.__data[8]=K.elements[6],U.__data[9]=K.elements[7],U.__data[10]=K.elements[8],U.__data[11]=0):(K.toArray(U.__data,q),q+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,E,v,R){const C=M.value,P=E+"_"+v;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{const D=R[P];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return R[P]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function m(M){const E=M.uniforms;let v=0;const R=16;for(let P=0,D=E.length;P<D;P++){const T=Array.isArray(E[P])?E[P]:[E[P]];for(let y=0,U=T.length;y<U;y++){const F=T[y],Y=Array.isArray(F.value)?F.value:[F.value];for(let q=0,J=Y.length;q<J;q++){const K=Y[q],z=_(K),L=v%R,O=L%z.boundary,W=L+O;v+=O,W!==0&&R-W<z.storage&&(v+=R-W),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=z.storage}}}const C=v%R;return C>0&&(v+=R-C),M.__size=v,M.__cache={},this}function _(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function g(M){const E=M.target;E.removeEventListener("dispose",g);const v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class ly{constructor(e={}){const{canvas:t=Ng(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=Mn;let C=0,P=0,D=null,T=-1,y=null;const U=new Et,F=new Et;let Y=null;const q=new qe(0);let J=0,K=t.width,z=t.height,L=1,O=null,W=null;const ne=new Et(0,0,K,z),_e=new Et(0,0,K,z);let Ce=!1;const Xe=new wp;let He=!1,Z=!1;const ie=new wt,Me=new N,De=new Et,x={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let I=!1;function G(){return D===null?L:1}let A=i;function ae(b,B){return t.getContext(b,B)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pu}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ue,!1),A===null){const B="webgl2";if(A=ae(B,b),A===null)throw ae(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Q,se,le,Te,ve,Ie,it,xt,w,S,X,te,ce,ee,Ne,pe,Ue,ze,fe,Ee,Ve,ke,Se,je;function H(){Q=new _M(A),Q.init(),ke=new ey(A,Q),se=new dM(A,Q,e,ke),le=new JS(A,Q),se.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),Te=new SM(A),ve=new FS,Ie=new QS(A,Q,le,ve,se,ke,Te),it=new hM(v),xt=new xM(v),w=new Rx(A),Se=new cM(A,w),S=new vM(A,w,Te,Se),X=new EM(A,S,w,Te),fe=new yM(A,se,Ie),pe=new fM(ve),te=new HS(v,it,xt,Q,se,Se,pe),ce=new oy(v,ve),ee=new BS,Ne=new qS(Q),ze=new lM(v,it,xt,le,X,h,l),Ue=new ZS(v,X,se),je=new ay(A,Te,se,le),Ee=new uM(A,Q,Te),Ve=new MM(A,Q,Te),Te.programs=te.programs,v.capabilities=se,v.extensions=Q,v.properties=ve,v.renderLists=ee,v.shadowMap=Ue,v.state=le,v.info=Te}H();const he=new sy(v,A);this.xr=he,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const b=Q.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Q.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(b){b!==void 0&&(L=b,this.setSize(K,z,!1))},this.getSize=function(b){return b.set(K,z)},this.setSize=function(b,B,$=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,z=B,t.width=Math.floor(b*L),t.height=Math.floor(B*L),$===!0&&(t.style.width=b+"px",t.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(K*L,z*L).floor()},this.setDrawingBufferSize=function(b,B,$){K=b,z=B,L=$,t.width=Math.floor(b*$),t.height=Math.floor(B*$),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,B,$,j){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,B,$,j),le.viewport(U.copy(ne).multiplyScalar(L).round())},this.getScissor=function(b){return b.copy(_e)},this.setScissor=function(b,B,$,j){b.isVector4?_e.set(b.x,b.y,b.z,b.w):_e.set(b,B,$,j),le.scissor(F.copy(_e).multiplyScalar(L).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(b){le.setScissorTest(Ce=b)},this.setOpaqueSort=function(b){O=b},this.setTransparentSort=function(b){W=b},this.getClearColor=function(b){return b.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,$=!0){let j=0;if(b){let V=!1;if(D!==null){const de=D.texture.format;V=de===ku||de===zu||de===Uu}if(V){const de=D.texture.type,ye=de===Xn||de===ps||de===so||de===ro||de===Du||de===Iu,we=ze.getClearColor(),be=ze.getClearAlpha(),Ge=we.r,We=we.g,Fe=we.b;ye?(m[0]=Ge,m[1]=We,m[2]=Fe,m[3]=be,A.clearBufferuiv(A.COLOR,0,m)):(_[0]=Ge,_[1]=We,_[2]=Fe,_[3]=be,A.clearBufferiv(A.COLOR,0,_))}else j|=A.COLOR_BUFFER_BIT}B&&(j|=A.DEPTH_BUFFER_BIT),$&&(j|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ze.dispose(),ee.dispose(),Ne.dispose(),ve.dispose(),it.dispose(),xt.dispose(),X.dispose(),Se.dispose(),je.dispose(),te.dispose(),he.dispose(),he.removeEventListener("sessionstart",qn),he.removeEventListener("sessionend",pd),Fi.stop()};function ge(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=Te.autoReset,B=Ue.enabled,$=Ue.autoUpdate,j=Ue.needsUpdate,V=Ue.type;H(),Te.autoReset=b,Ue.enabled=B,Ue.autoUpdate=$,Ue.needsUpdate=j,Ue.type=V}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function re(b){const B=b.target;B.removeEventListener("dispose",re),Pe(B)}function Pe(b){Ye(b),ve.remove(b)}function Ye(b){const B=ve.get(b).programs;B!==void 0&&(B.forEach(function($){te.releaseProgram($)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,$,j,V,de){B===null&&(B=x);const ye=V.isMesh&&V.matrixWorld.determinant()<0,we=T0(b,B,$,j,V);le.setMaterial(j,ye);let be=$.index,Ge=1;if(j.wireframe===!0){if(be=S.getWireframeAttribute($),be===void 0)return;Ge=2}const We=$.drawRange,Fe=$.attributes.position;let st=We.start*Ge,_t=(We.start+We.count)*Ge;de!==null&&(st=Math.max(st,de.start*Ge),_t=Math.min(_t,(de.start+de.count)*Ge)),be!==null?(st=Math.max(st,0),_t=Math.min(_t,be.count)):Fe!=null&&(st=Math.max(st,0),_t=Math.min(_t,Fe.count));const Pt=_t-st;if(Pt<0||Pt===1/0)return;Se.setup(V,j,we,$,be);let Tt,Mt=Ee;if(be!==null&&(Tt=w.get(be),Mt=Ve,Mt.setIndex(Tt)),V.isMesh)j.wireframe===!0?(le.setLineWidth(j.wireframeLinewidth*G()),Mt.setMode(A.LINES)):Mt.setMode(A.TRIANGLES);else if(V.isLine){let Be=j.linewidth;Be===void 0&&(Be=1),le.setLineWidth(Be*G()),V.isLineSegments?Mt.setMode(A.LINES):V.isLineLoop?Mt.setMode(A.LINE_LOOP):Mt.setMode(A.LINE_STRIP)}else V.isPoints?Mt.setMode(A.POINTS):V.isSprite&&Mt.setMode(A.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Be=V._multiDrawStarts,Rt=V._multiDrawCounts,ct=V._multiDrawCount,un=be?w.get(be).bytesPerElement:1,_s=ve.get(j).currentProgram.getUniforms();for(let dn=0;dn<ct;dn++)_s.setValue(A,"_gl_DrawID",dn),Mt.render(Be[dn]/un,Rt[dn])}else if(V.isInstancedMesh)Mt.renderInstances(st,Pt,V.count);else if($.isInstancedBufferGeometry){const Be=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,Be);Mt.renderInstances(st,Pt,Rt)}else Mt.render(st,Pt)};function St(b,B,$){b.transparent===!0&&b.side===tn&&b.forceSinglePass===!1?(b.side=sn,b.needsUpdate=!0,Ro(b,B,$),b.side=zi,b.needsUpdate=!0,Ro(b,B,$),b.side=tn):Ro(b,B,$)}this.compile=function(b,B,$=null){$===null&&($=b),p=Ne.get($),p.init(B),E.push(p),$.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),b!==$&&b.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const j=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const de=V.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){const we=de[ye];St(we,$,V),j.add(we)}else St(de,$,V),j.add(de)}),p=E.pop(),j},this.compileAsync=function(b,B,$=null){const j=this.compile(b,B,$);return new Promise(V=>{function de(){if(j.forEach(function(ye){ve.get(ye).currentProgram.isReady()&&j.delete(ye)}),j.size===0){V(b);return}setTimeout(de,10)}Q.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let pt=null;function ri(b){pt&&pt(b)}function qn(){Fi.stop()}function pd(){Fi.start()}const Fi=new Up;Fi.setAnimationLoop(ri),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(b){pt=b,he.setAnimationLoop(b),b===null?Fi.stop():Fi.start()},he.addEventListener("sessionstart",qn),he.addEventListener("sessionend",pd),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(B),B=he.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,B,D),p=Ne.get(b,E.length),p.init(B),E.push(p),ie.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Xe.setFromProjectionMatrix(ie,ni,B.reversedDepth),Z=this.localClippingEnabled,He=pe.init(this.clippingPlanes,Z),g=ee.get(b,M.length),g.init(),M.push(g),he.enabled===!0&&he.isPresenting===!0){const de=v.xr.getDepthSensingMesh();de!==null&&pl(de,B,-1/0,v.sortObjects)}pl(b,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(O,W),I=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,I&&ze.addToRenderList(g,b),this.info.render.frame++,He===!0&&pe.beginShadows();const $=p.state.shadowsArray;Ue.render($,b,B),He===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,V=g.transmissive;if(p.setupLights(),B.isArrayCamera){const de=B.cameras;if(V.length>0)for(let ye=0,we=de.length;ye<we;ye++){const be=de[ye];gd(j,V,b,be)}I&&ze.render(b);for(let ye=0,we=de.length;ye<we;ye++){const be=de[ye];md(g,b,be,be.viewport)}}else V.length>0&&gd(j,V,b,B),I&&ze.render(b),md(g,b,B);D!==null&&P===0&&(Ie.updateMultisampleRenderTarget(D),Ie.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(v,b,B),Se.resetDefaultState(),T=-1,y=null,E.pop(),E.length>0?(p=E[E.length-1],He===!0&&pe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function pl(b,B,$,j){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Xe.intersectsSprite(b)){j&&De.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ie);const ye=X.update(b),we=b.material;we.visible&&g.push(b,ye,we,$,De.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Xe.intersectsObject(b))){const ye=X.update(b),we=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),De.copy(b.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),De.copy(ye.boundingSphere.center)),De.applyMatrix4(b.matrixWorld).applyMatrix4(ie)),Array.isArray(we)){const be=ye.groups;for(let Ge=0,We=be.length;Ge<We;Ge++){const Fe=be[Ge],st=we[Fe.materialIndex];st&&st.visible&&g.push(b,ye,st,$,De.z,Fe)}}else we.visible&&g.push(b,ye,we,$,De.z,null)}}const de=b.children;for(let ye=0,we=de.length;ye<we;ye++)pl(de[ye],B,$,j)}function md(b,B,$,j){const V=b.opaque,de=b.transmissive,ye=b.transparent;p.setupLightsView($),He===!0&&pe.setGlobalState(v.clippingPlanes,$),j&&le.viewport(U.copy(j)),V.length>0&&Ao(V,B,$),de.length>0&&Ao(de,B,$),ye.length>0&&Ao(ye,B,$),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function gd(b,B,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new En(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?gi:Xn,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const de=p.state.transmissionRenderTarget[j.id],ye=j.viewport||U;de.setSize(ye.z*v.transmissionResolutionScale,ye.w*v.transmissionResolutionScale);const we=v.getRenderTarget(),be=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(de),v.getClearColor(q),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),I&&ze.render($);const We=v.toneMapping;v.toneMapping=Ui;const Fe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),He===!0&&pe.setGlobalState(v.clippingPlanes,j),Ao(b,$,j),Ie.updateMultisampleRenderTarget(de),Ie.updateRenderTargetMipmap(de),Q.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,Pt=B.length;_t<Pt;_t++){const Tt=B[_t],Mt=Tt.object,Be=Tt.geometry,Rt=Tt.material,ct=Tt.group;if(Rt.side===tn&&Mt.layers.test(j.layers)){const un=Rt.side;Rt.side=sn,Rt.needsUpdate=!0,xd(Mt,$,j,Be,Rt,ct),Rt.side=un,Rt.needsUpdate=!0,st=!0}}st===!0&&(Ie.updateMultisampleRenderTarget(de),Ie.updateRenderTargetMipmap(de))}v.setRenderTarget(we,be,Ge),v.setClearColor(q,J),Fe!==void 0&&(j.viewport=Fe),v.toneMapping=We}function Ao(b,B,$){const j=B.isScene===!0?B.overrideMaterial:null;for(let V=0,de=b.length;V<de;V++){const ye=b[V],we=ye.object,be=ye.geometry,Ge=ye.group;let We=ye.material;We.allowOverride===!0&&j!==null&&(We=j),we.layers.test($.layers)&&xd(we,B,$,be,We,Ge)}}function xd(b,B,$,j,V,de){b.onBeforeRender(v,B,$,j,V,de),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(v,B,$,j,b,de),V.transparent===!0&&V.side===tn&&V.forceSinglePass===!1?(V.side=sn,V.needsUpdate=!0,v.renderBufferDirect($,B,j,V,b,de),V.side=zi,V.needsUpdate=!0,v.renderBufferDirect($,B,j,V,b,de),V.side=tn):v.renderBufferDirect($,B,j,V,b,de),b.onAfterRender(v,B,$,j,V,de)}function Ro(b,B,$){B.isScene!==!0&&(B=x);const j=ve.get(b),V=p.state.lights,de=p.state.shadowsArray,ye=V.state.version,we=te.getParameters(b,V.state,de,B,$),be=te.getProgramCacheKey(we);let Ge=j.programs;j.environment=b.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(b.isMeshStandardMaterial?xt:it).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",re),Ge=new Map,j.programs=Ge);let We=Ge.get(be);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===ye)return vd(b,we),We}else we.uniforms=te.getUniforms(b),b.onBeforeCompile(we,v),We=te.acquireProgram(we,be),Ge.set(be,We),j.uniforms=we.uniforms;const Fe=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=pe.uniform),vd(b,we),j.needsLights=A0(b),j.lightsStateVersion=ye,j.needsLights&&(Fe.ambientLightColor.value=V.state.ambient,Fe.lightProbe.value=V.state.probe,Fe.directionalLights.value=V.state.directional,Fe.directionalLightShadows.value=V.state.directionalShadow,Fe.spotLights.value=V.state.spot,Fe.spotLightShadows.value=V.state.spotShadow,Fe.rectAreaLights.value=V.state.rectArea,Fe.ltc_1.value=V.state.rectAreaLTC1,Fe.ltc_2.value=V.state.rectAreaLTC2,Fe.pointLights.value=V.state.point,Fe.pointLightShadows.value=V.state.pointShadow,Fe.hemisphereLights.value=V.state.hemi,Fe.directionalShadowMap.value=V.state.directionalShadowMap,Fe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Fe.spotShadowMap.value=V.state.spotShadowMap,Fe.spotLightMatrix.value=V.state.spotLightMatrix,Fe.spotLightMap.value=V.state.spotLightMap,Fe.pointShadowMap.value=V.state.pointShadowMap,Fe.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function _d(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=Ta.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function vd(b,B){const $=ve.get(b);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function T0(b,B,$,j,V){B.isScene!==!0&&(B=x),Ie.resetTextureUnits();const de=B.fog,ye=j.isMeshStandardMaterial?B.environment:null,we=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fr,be=(j.isMeshStandardMaterial?xt:it).get(j.envMap||ye),Ge=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,We=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Fe=!!$.morphAttributes.position,st=!!$.morphAttributes.normal,_t=!!$.morphAttributes.color;let Pt=Ui;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Pt=v.toneMapping);const Tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=Tt!==void 0?Tt.length:0,Be=ve.get(j),Rt=p.state.lights;if(He===!0&&(Z===!0||b!==y)){const jt=b===y&&j.id===T;pe.setState(j,b,jt)}let ct=!1;j.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Rt.state.version||Be.outputColorSpace!==we||V.isBatchedMesh&&Be.batching===!1||!V.isBatchedMesh&&Be.batching===!0||V.isBatchedMesh&&Be.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Be.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Be.instancing===!1||!V.isInstancedMesh&&Be.instancing===!0||V.isSkinnedMesh&&Be.skinning===!1||!V.isSkinnedMesh&&Be.skinning===!0||V.isInstancedMesh&&Be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Be.instancingMorph===!1&&V.morphTexture!==null||Be.envMap!==be||j.fog===!0&&Be.fog!==de||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==pe.numPlanes||Be.numIntersection!==pe.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==We||Be.morphTargets!==Fe||Be.morphNormals!==st||Be.morphColors!==_t||Be.toneMapping!==Pt||Be.morphTargetsCount!==Mt)&&(ct=!0):(ct=!0,Be.__version=j.version);let un=Be.currentProgram;ct===!0&&(un=Ro(j,B,V));let _s=!1,dn=!1,Ar=!1;const Ct=un.getUniforms(),bn=Be.uniforms;if(le.useProgram(un.program)&&(_s=!0,dn=!0,Ar=!0),j.id!==T&&(T=j.id,dn=!0),_s||y!==b){le.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ct.setValue(A,"projectionMatrix",b.projectionMatrix),Ct.setValue(A,"viewMatrix",b.matrixWorldInverse);const on=Ct.map.cameraPosition;on!==void 0&&on.setValue(A,Me.setFromMatrixPosition(b.matrixWorld)),se.logarithmicDepthBuffer&&Ct.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ct.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,dn=!0,Ar=!0)}if(V.isSkinnedMesh){Ct.setOptional(A,V,"bindMatrix"),Ct.setOptional(A,V,"bindMatrixInverse");const jt=V.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Ct.setValue(A,"boneTexture",jt.boneTexture,Ie))}V.isBatchedMesh&&(Ct.setOptional(A,V,"batchingTexture"),Ct.setValue(A,"batchingTexture",V._matricesTexture,Ie),Ct.setOptional(A,V,"batchingIdTexture"),Ct.setValue(A,"batchingIdTexture",V._indirectTexture,Ie),Ct.setOptional(A,V,"batchingColorTexture"),V._colorsTexture!==null&&Ct.setValue(A,"batchingColorTexture",V._colorsTexture,Ie));const An=$.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&fe.update(V,$,un),(dn||Be.receiveShadow!==V.receiveShadow)&&(Be.receiveShadow=V.receiveShadow,Ct.setValue(A,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(bn.envMap.value=be,bn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),dn&&(Ct.setValue(A,"toneMappingExposure",v.toneMappingExposure),Be.needsLights&&b0(bn,Ar),de&&j.fog===!0&&ce.refreshFogUniforms(bn,de),ce.refreshMaterialUniforms(bn,j,L,z,p.state.transmissionRenderTarget[b.id]),Ta.upload(A,_d(Be),bn,Ie)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ta.upload(A,_d(Be),bn,Ie),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ct.setValue(A,"center",V.center),Ct.setValue(A,"modelViewMatrix",V.modelViewMatrix),Ct.setValue(A,"normalMatrix",V.normalMatrix),Ct.setValue(A,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const jt=j.uniformsGroups;for(let on=0,ml=jt.length;on<ml;on++){const Oi=jt[on];je.update(Oi,un),je.bind(Oi,un)}}return un}function b0(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function A0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,B,$){const j=ve.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ve.get(b.texture).__webglTexture=B,ve.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){const $=ve.get(b);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};const R0=A.createFramebuffer();this.setRenderTarget=function(b,B=0,$=0){D=b,C=B,P=$;let j=!0,V=null,de=!1,ye=!1;if(b){const be=ve.get(b);if(be.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(A.FRAMEBUFFER,null),j=!1;else if(be.__webglFramebuffer===void 0)Ie.setupRenderTarget(b);else if(be.__hasExternalTextures)Ie.rebindTextures(b,ve.get(b.texture).__webglTexture,ve.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Fe=b.depthTexture;if(be.__boundDepthTexture!==Fe){if(Fe!==null&&ve.has(Fe)&&(b.width!==Fe.image.width||b.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ye=!0);const We=ve.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[B])?V=We[B][$]:V=We[B],de=!0):b.samples>0&&Ie.useMultisampledRTT(b)===!1?V=ve.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[$]:V=We,U.copy(b.viewport),F.copy(b.scissor),Y=b.scissorTest}else U.copy(ne).multiplyScalar(L).floor(),F.copy(_e).multiplyScalar(L).floor(),Y=Ce;if($!==0&&(V=R0),le.bindFramebuffer(A.FRAMEBUFFER,V)&&j&&le.drawBuffers(b,V),le.viewport(U),le.scissor(F),le.setScissorTest(Y),de){const be=ve.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,$)}else if(ye){const be=B;for(let Ge=0;Ge<b.textures.length;Ge++){const We=ve.get(b.textures[Ge]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ge,We.__webglTexture,$,be)}}else if(b!==null&&$!==0){const be=ve.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,be.__webglTexture,$)}T=-1},this.readRenderTargetPixels=function(b,B,$,j,V,de,ye,we=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(be=be[ye]),be){le.bindFramebuffer(A.FRAMEBUFFER,be);try{const Ge=b.textures[we],We=Ge.format,Fe=Ge.type;if(!se.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-j&&$>=0&&$<=b.height-V&&(b.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+we),A.readPixels(B,$,j,V,ke.convert(We),ke.convert(Fe),de))}finally{const Ge=D!==null?ve.get(D).__webglFramebuffer:null;le.bindFramebuffer(A.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,B,$,j,V,de,ye,we=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(be=be[ye]),be)if(B>=0&&B<=b.width-j&&$>=0&&$<=b.height-V){le.bindFramebuffer(A.FRAMEBUFFER,be);const Ge=b.textures[we],We=Ge.format,Fe=Ge.type;if(!se.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,st),A.bufferData(A.PIXEL_PACK_BUFFER,de.byteLength,A.STREAM_READ),b.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+we),A.readPixels(B,$,j,V,ke.convert(We),ke.convert(Fe),0);const _t=D!==null?ve.get(D).__webglFramebuffer:null;le.bindFramebuffer(A.FRAMEBUFFER,_t);const Pt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Hg(A,Pt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,st),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,de),A.deleteBuffer(st),A.deleteSync(Pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,$=0){const j=Math.pow(2,-$),V=Math.floor(b.image.width*j),de=Math.floor(b.image.height*j),ye=B!==null?B.x:0,we=B!==null?B.y:0;Ie.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,$,0,0,ye,we,V,de),le.unbindTexture()};const C0=A.createFramebuffer(),w0=A.createFramebuffer();this.copyTextureToTexture=function(b,B,$=null,j=null,V=0,de=null){de===null&&(V!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=V,V=0):de=0);let ye,we,be,Ge,We,Fe,st,_t,Pt;const Tt=b.isCompressedTexture?b.mipmaps[de]:b.image;if($!==null)ye=$.max.x-$.min.x,we=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,We=$.min.y,Fe=$.isBox3?$.min.z:0;else{const An=Math.pow(2,-V);ye=Math.floor(Tt.width*An),we=Math.floor(Tt.height*An),b.isDataArrayTexture?be=Tt.depth:b.isData3DTexture?be=Math.floor(Tt.depth*An):be=1,Ge=0,We=0,Fe=0}j!==null?(st=j.x,_t=j.y,Pt=j.z):(st=0,_t=0,Pt=0);const Mt=ke.convert(B.format),Be=ke.convert(B.type);let Rt;B.isData3DTexture?(Ie.setTexture3D(B,0),Rt=A.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ie.setTexture2DArray(B,0),Rt=A.TEXTURE_2D_ARRAY):(Ie.setTexture2D(B,0),Rt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,B.unpackAlignment);const ct=A.getParameter(A.UNPACK_ROW_LENGTH),un=A.getParameter(A.UNPACK_IMAGE_HEIGHT),_s=A.getParameter(A.UNPACK_SKIP_PIXELS),dn=A.getParameter(A.UNPACK_SKIP_ROWS),Ar=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Tt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Tt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ge),A.pixelStorei(A.UNPACK_SKIP_ROWS,We),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Fe);const Ct=b.isDataArrayTexture||b.isData3DTexture,bn=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const An=ve.get(b),jt=ve.get(B),on=ve.get(An.__renderTarget),ml=ve.get(jt.__renderTarget);le.bindFramebuffer(A.READ_FRAMEBUFFER,on.__webglFramebuffer),le.bindFramebuffer(A.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let Oi=0;Oi<be;Oi++)Ct&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ve.get(b).__webglTexture,V,Fe+Oi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ve.get(B).__webglTexture,de,Pt+Oi)),A.blitFramebuffer(Ge,We,ye,we,st,_t,ye,we,A.DEPTH_BUFFER_BIT,A.NEAREST);le.bindFramebuffer(A.READ_FRAMEBUFFER,null),le.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||ve.has(b)){const An=ve.get(b),jt=ve.get(B);le.bindFramebuffer(A.READ_FRAMEBUFFER,C0),le.bindFramebuffer(A.DRAW_FRAMEBUFFER,w0);for(let on=0;on<be;on++)Ct?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,An.__webglTexture,V,Fe+on):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,An.__webglTexture,V),bn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,jt.__webglTexture,de,Pt+on):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,jt.__webglTexture,de),V!==0?A.blitFramebuffer(Ge,We,ye,we,st,_t,ye,we,A.COLOR_BUFFER_BIT,A.NEAREST):bn?A.copyTexSubImage3D(Rt,de,st,_t,Pt+on,Ge,We,ye,we):A.copyTexSubImage2D(Rt,de,st,_t,Ge,We,ye,we);le.bindFramebuffer(A.READ_FRAMEBUFFER,null),le.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else bn?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(Rt,de,st,_t,Pt,ye,we,be,Mt,Be,Tt.data):B.isCompressedArrayTexture?A.compressedTexSubImage3D(Rt,de,st,_t,Pt,ye,we,be,Mt,Tt.data):A.texSubImage3D(Rt,de,st,_t,Pt,ye,we,be,Mt,Be,Tt):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,de,st,_t,ye,we,Mt,Be,Tt.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,de,st,_t,Tt.width,Tt.height,Mt,Tt.data):A.texSubImage2D(A.TEXTURE_2D,de,st,_t,ye,we,Mt,Be,Tt);A.pixelStorei(A.UNPACK_ROW_LENGTH,ct),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,un),A.pixelStorei(A.UNPACK_SKIP_PIXELS,_s),A.pixelStorei(A.UNPACK_SKIP_ROWS,dn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ar),de===0&&B.generateMipmaps&&A.generateMipmap(Rt),le.unbindTexture()},this.initRenderTarget=function(b){ve.get(b).__webglFramebuffer===void 0&&Ie.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ie.setTextureCube(b,0):b.isData3DTexture?Ie.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ie.setTexture2DArray(b,0):Ie.setTexture2D(b,0),le.unbindTexture()},this.resetState=function(){C=0,P=0,D=null,le.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const Cf=new Hi,ta=new N;class qu extends _x{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new at(e,3)),this.setAttribute("uv",new at(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new nu(t,6,1);return this.setAttribute("instanceStart",new ii(i,3,0)),this.setAttribute("instanceEnd",new ii(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new nu(t,6,1);return this.setAttribute("instanceColorStart",new ii(i,3,0)),this.setAttribute("instanceColorEnd",new ii(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new mx(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Cf.setFromBufferAttribute(t),this.boundingBox.union(Cf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ta.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ta)),ta.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ta));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}xe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Oe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ln.line={uniforms:pr.merge([xe.common,xe.fog,xe.line]),vertexShader:`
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
		`};class Fp extends nn{constructor(e){super({type:"LineMaterial",uniforms:pr.clone(ln.line.uniforms),vertexShader:ln.line.vertexShader,fragmentShader:ln.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Kl=new Et,wf=new N,Pf=new N,Vt=new Et,Wt=new Et,Kn=new Et,$l=new N,Zl=new wt,Xt=new Tx,Lf=new N,na=new Hi,ia=new yr,$n=new Et;let Qn,cs;function Df(n,e,t){return $n.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),$n.multiplyScalar(1/$n.w),$n.x=cs/t.width,$n.y=cs/t.height,$n.applyMatrix4(n.projectionMatrixInverse),$n.multiplyScalar(1/$n.w),Math.abs(Math.max($n.x,$n.y))}function cy(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Xt.start.fromBufferAttribute(s,a),Xt.end.fromBufferAttribute(r,a),Xt.applyMatrix4(t);const c=new N,d=new N;Qn.distanceSqToSegment(Xt.start,Xt.end,d,c),d.distanceTo(c)<cs*.5&&e.push({point:d,pointOnLine:c,distance:Qn.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function uy(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),f=-e.near;Qn.at(1,Kn),Kn.w=1,Kn.applyMatrix4(e.matrixWorldInverse),Kn.applyMatrix4(i),Kn.multiplyScalar(1/Kn.w),Kn.x*=r.x/2,Kn.y*=r.y/2,Kn.z=0,$l.copy(Kn),Zl.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,h=d;u<h;u++){if(Vt.fromBufferAttribute(l,u),Wt.fromBufferAttribute(c,u),Vt.w=1,Wt.w=1,Vt.applyMatrix4(Zl),Wt.applyMatrix4(Zl),Vt.z>f&&Wt.z>f)continue;if(Vt.z>f){const E=Vt.z-Wt.z,v=(Vt.z-f)/E;Vt.lerp(Wt,v)}else if(Wt.z>f){const E=Wt.z-Vt.z,v=(Wt.z-f)/E;Wt.lerp(Vt,v)}Vt.applyMatrix4(i),Wt.applyMatrix4(i),Vt.multiplyScalar(1/Vt.w),Wt.multiplyScalar(1/Wt.w),Vt.x*=r.x/2,Vt.y*=r.y/2,Wt.x*=r.x/2,Wt.y*=r.y/2,Xt.start.copy(Vt),Xt.start.z=0,Xt.end.copy(Wt),Xt.end.z=0;const _=Xt.closestPointToPointParameter($l,!0);Xt.at(_,Lf);const g=kg.lerp(Vt.z,Wt.z,_),p=g>=-1&&g<=1,M=$l.distanceTo(Lf)<cs*.5;if(p&&M){Xt.start.fromBufferAttribute(l,u),Xt.end.fromBufferAttribute(c,u),Xt.start.applyMatrix4(o),Xt.end.applyMatrix4(o);const E=new N,v=new N;Qn.distanceSqToSegment(Xt.start,Xt.end,v,E),t.push({point:v,pointOnLine:E,distance:Qn.origin.distanceTo(v),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Op extends It{constructor(e=new qu,t=new Fp({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)wf.fromBufferAttribute(t,o),Pf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+wf.distanceTo(Pf);const r=new nu(s,2,1);return e.setAttribute("instanceDistanceStart",new ii(r,1,0)),e.setAttribute("instanceDistanceEnd",new ii(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Qn=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;cs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ia.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=cs*.5;else{const f=Math.max(s.near,ia.distanceToPoint(Qn.origin));c=Df(s,f,l.resolution)}if(ia.radius+=c,Qn.intersectsSphere(ia)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),na.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=cs*.5;else{const f=Math.max(s.near,na.distanceToPoint(Qn.origin));d=Df(s,f,l.resolution)}na.expandByScalar(d),Qn.intersectsBox(na)!==!1&&(i?cy(this,t):uy(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Kl),this.material.uniforms.resolution.value.set(Kl.z,Kl.w))}}const Bp=[];function ft(n,e,t={}){const i=new Fp({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1});return Bp.push(i),i}function Gp(n){return n.attributes.position.array}function jr(n,e){const t=new qu,i=Gp(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new Op(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Yt(n,e){const t=new qu;t.setPositions(n);const i=new Op(t,e);return i.frustumCulled=!1,i}function Ku(n,e){const t=Gp(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function zr(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function Vp(n,e){for(const t of Bp)t.resolution.set(n,e)}const dy=["mines","scanner","shield","caltrops"],mr=["mines","caltrops","scanner","shield"],fy=3,Wp=90,hy=60,py=3600,my=1.6,Xp=2.2,Yp=3,gy=2,qp=120,xy=2.2,_y=1800,vy=2,My=5,Sy=.97,yy=1,Ey=1800,Ty=90,by=90,Ay=1,Ry=3,Cy=1200,wy=6,Py=2,If=5.5;function Ly(n){return n==="mines"?fy:n==="caltrops"?gy:n==="scanner"?yy:n==="shield"?Ay:0}function Dy(n){return n==="mines"?Wp:n==="caltrops"?qp:0}function gr(n){return{id:n,charges:Ly(n),cooldownUntil:0}}const $u=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function Kp(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const me=.3,al={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},Iy={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},Uy={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function $p(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function Zu(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function ju(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Ft(n,e,t,i){return Zu(n,e,t,i)?n.cells[ju(n,e,t,i)]:null}function xr(n,e,t,i,s){Zu(n,e,t,i)&&(n.cells[ju(n,e,t,i)]=s,n.rev++)}function Ju(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function mt(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=$p({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let l=0;l<i;l++){const c=Uy[a[l]??"."];c&&(s.cells[ju(s,l,r,o)]={type:c,hp:al[c]})}}return s.rev=1,s}function In(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function Qu(n,e){return{hull:In(n,"hull")+In(e,"hull"),core:In(n,"core"),tread:In(n,"tread"),gun:In(e,"gun"),engine:In(n,"engine")}}function jl(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function Va(n){if(n.systems)return n.systems;const e=jl(In(n.hull,"tread"),n.maxHp.tread),t=jl(In(n.hull,"engine"),n.maxHp.engine),i=jl(In(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function zy(n){return Math.max(0,Math.min(1,n))}function ky(n){return Math.max(0,Math.min(1,n))}function Ny(n){return .3+.7*Math.max(0,Math.min(1,n))}function Hy(n){return .4+.6*Math.max(0,Math.min(1,n))}function Fy(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const Li=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),ru=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],ou=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],Zp=-.09,jp=1.05,Oy=1.4,hi=(n,e,t)=>n<e?e:n>t?t:n;function Jp(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=Iy[o.type]);const i=90/Math.sqrt(t),s=Ju(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*hi(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function Xs(n,e,t,i,s=0,r=n===0){const o=mt(ru),a=mt(ou);return{id:n,team:s,hull:o,turret:a,hullBlueprint:mt(ru),turretBlueprint:mt(ou),x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:Jp(o,a),maxHp:Qu(o,a),turretPivot:{x:0,y:o.size.y*me,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r,variant:"player"}}const By=ru,Gy=ou,Vy=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],Wy=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function ed(n,e,t,i,s,r=1,o=!1){const a=e==="slow"?By:Vy,l=e==="slow"?Gy:Wy,c=mt(a),d=mt(l),f=Jp(c,d),u=e==="super",h=u?1.8:1;return f.topSpeed*=h,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:n,team:r,hull:c,turret:d,hullBlueprint:mt(a),turretBlueprint:mt(l),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:Qu(c,d),turretPivot:{x:0,y:c.size.y*me,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:u,human:o,variant:e}}function Qp(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function ll(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function br(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return Qp(n,[l+n.turretPivot.x,s+n.turretPivot.y,c+n.turretPivot.z])}function em(n,e){const t=ll(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=i*o-r*a,c=i*a+r*o,d=Math.cos(n.gunPitch),f=Math.sin(n.gunPitch);return[l,s*d-c*f,s*f+c*d]}function au(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function tm(n,e,t,i){const s=Va(n),r=hi(e.throttle,-1,1)*n.stats.topSpeed*zy(s.drive),o=n.stats.accel*Ny(s.drive)*t;n.speed+=hi(r-n.speed,-o,o),n.heading+=hi(e.turn,-1,1)*n.stats.turnRate*ky(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=hi(n.x,-a,a),n.z=hi(n.z,-a,a),n.turretYaw+=hi(e.turretYaw,-1,1)*n.stats.turretSlew*Hy(s.weapon)*t,n.gunPitch=hi(n.gunPitch+hi(e.gunPitch,-1,1)*Oy*t,Zp,jp)}const Uf=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],zf=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function nm(n,e,t,i,s){const r=mt(Uf),o=mt(zf);return{id:n,team:e,hull:r,turret:o,hullBlueprint:mt(Uf),turretBlueprint:mt(zf),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:Qu(r,o),turretPivot:{x:0,y:r.size.y*me,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const nr=17,Jl=5;function Xy(n,e,t){const i=(nr-1)/2;for(let s=0;s<nr;s++)for(let r=0;r<nr;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&xr(n,r,e,s,{type:"hull",hp:al.hull})}}function Yy(){const n=$p({x:nr,y:40,z:nr}),e=Math.floor((nr-Jl)/2);for(let t=e;t<e+Jl;t++)for(let i=e;i<e+Jl;i++)for(let s=0;s<=18;s++)xr(n,i,s,t,{type:"hull",hp:al.hull});for(let t=14;t<40;t++){const i=(t-14)/25;Xy(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function qy(n){return Yy()}const im=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],Ky=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],$y=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],Zy=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],jy=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],Jy=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),Qy=Array.from({length:12},()=>Array(40).fill("HHH")),eE=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],tE=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],nE=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],iE=[["HH.","HHH",".HH"],["HH.",".H.","..."]],sE=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],rE=[["H"],["H"],["H"],["G"]],oE=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]],aE=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),lE=Array.from({length:12},()=>Array(60).fill("HHH")),cE=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),uE=Array.from({length:12},()=>Array(100).fill("HHH"));function dE(n){switch(n){case"mazeWallX":return mt(aE);case"mazeWallZ":return mt(lE);case"mazeWallX30":return mt(cE);case"mazeWallZ30":return mt(uE);case"wall":return mt(Ky);case"wallZ":return mt($y);case"wallLong":return mt(Zy);case"wallZLong":return mt(jy);case"baseWallX":return mt(Jy);case"baseWallZ":return mt(Qy);case"bunker":return mt(eE);case"tower":return mt(tE);case"depot":return mt(nE);case"rocks":return mt(iE);case"scan":return mt(sE);case"beacon":return mt(oE);case"pylon":return mt(rE);case"pine":return qy()}}function Nt(n,e,t,i,s,r=!1){return{id:n,kind:e,grid:dE(e),x:t,z:i,owner:s,indestructible:r}}[Nt(100,"wall",-20,-35),Nt(101,"wall",35,55),Nt(102,"bunker",-55,40),Nt(103,"tower",70,-70),Nt(104,"depot",15,-55),Nt(105,"scan",-40,-80),Nt(106,"pylon",-6,70),Nt(107,"pylon",6,70),...im.map((n,e)=>Nt(200+e,n.kind,n.x,n.z))];function sm(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Ft(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const fE=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function ba(n,e){if(e.length===0){const c=[];for(let d=0;d<n.size.z;d++)for(let f=0;f<n.size.y;f++)for(let u=0;u<n.size.x;u++)Ft(n,u,f,d)&&c.push([u,f,d]);for(const d of c)xr(n,d[0],d[1],d[2],null);return c}const t=n.size.x,i=n.size.y,s=n.size.z,r=new Uint8Array(t*i*s),o=(c,d,f)=>c+d*t+f*t*i,a=[];for(const c of e){const d=c[0],f=c[1],u=c[2];if(d<0||f<0||u<0||d>=t||f>=i||u>=s)continue;const h=o(d,f,u);r[h]||(r[h]=1,a.push(h))}for(;a.length;){const c=a.pop(),d=c%t,f=Math.floor(c/t)%i,u=Math.floor(c/(t*i));for(const h of fE){const m=d+h[0],_=f+h[1],g=u+h[2];if(m<0||_<0||g<0||m>=t||_>=i||g>=s)continue;const p=o(m,_,g);r[p]||!n.cells[p]||(r[p]=1,a.push(p))}}const l=[];for(let c=0;c<s;c++)for(let d=0;d<i;d++)for(let f=0;f<t;f++){const u=o(f,d,c);n.cells[u]&&!r[u]&&l.push([f,d,c])}for(const c of l)xr(n,c[0],c[1],c[2],null);return l}function uo(n,e,t,i,s=!1){const r=me,o=[e[0]/r+n.size.x/2,e[1]/r,e[2]/r+n.size.z/2],a=[t[0]/r,t[1]/r,t[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let l=0,c=i;for(let p=0;p<3;p++){const E=p===0?n.size.x:p===1?n.size.y:n.size.z;if(Math.abs(a[p])<1e-12){if(o[p]<0||o[p]>E)return[];continue}let v=(0-o[p])/a[p],R=(E-o[p])/a[p];if(v>R&&([v,R]=[R,v]),v>l&&(l=v),R<c&&(c=R),l>c)return[]}if(c<0)return[];const d=Math.min(i,c),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],h=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],m=[0,1,2].map(p=>a[p]===0?1/0:((u[p]>0?f[p]+1:f[p])-o[p])/a[p]),_=[];let g=0;for(let p=0;p<1024&&!(g>d||Zu(n,f[0],f[1],f[2])&&Ft(n,f[0],f[1],f[2])&&(_.push({cell:[f[0],f[1],f[2]],t:g}),s));p++){const M=m[0]<=m[1]?m[0]<=m[2]?0:2:m[1]<=m[2]?1:2;g=m[M],f[M]+=u[M],m[M]+=h[M]}return _}const rm=120,om=.9,hE=6,pE=1,am=2.5,lm=3,cm=400,mE=72,Wa=36e3,um=7200,gE=45,xE={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},dm=7,_E=6,Ql=4,us=9,fo=6.5,vE=7,kf=100,Nf=12,ME=6,SE=2400,yE=3,EE=8,fm=600,TE=8,bE=8,AE=180,RE=60,CE=5;function lu(n){const e=Math.max(0,Math.min(n,CE));return AE+e*RE}const wE=30,hm=150,PE=300,cu=180,LE=120;function ts(n,e){const t=e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id;return e.alive&&n.tick-e.spawnTick>=LE&&!t}function td(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function pm(n,e,t=cu){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function ms(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(uo(o.grid,a,r,s,!0).length)return!1}return!0}function DE(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(d=>!d))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=uo(a.grid,l,t,r,!0);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,d=l==="hull"?ll:em,f=d(a,e),u=IE(d(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),f),h=uo(c,f,u,r,!0);h.length&&h[0].t<r&&(r=h[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const IE=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function kr(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function mm(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>cu&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?cu:PE;n.tick-a.tick>l&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!ts(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=wE?kr(n,s,o,"proximity"):i&&a<=hm&&ms(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&kr(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!ts(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;kr(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),td(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&ts(n,o)&&kr(n,r,o,"ping");if(n.tick%by===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=n.mode==="tdm"?n.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of n.tanks)if(ts(n,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>Ty))for(const l of o)l.id===a.id||!t(l,a)||kr(n,l,a,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function gm(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=t.stages[0],s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=1+n.rng.next()*6,l=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let d=!0;for(const f of n.structures){if(!f.grid.cells.some(m=>m))continue;const u=f.grid.size.x*me/2+2.5,h=f.grid.size.z*me/2+2.5;if(Math.abs(l-f.x)<u&&Math.abs(c-f.z)<h){d=!1;break}}if(d&&!n.tanks.some(f=>f.alive&&Math.hypot(f.x-l,f.z-c)<4))return{x:l,z:c,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const xm=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function _m(n){let e=null,t=-1/0;for(const s of n.spawns){let r=!0;for(const a of n.structures){if(!a.grid.cells.some(d=>d))continue;const l=a.grid.size.x*me/2+3,c=a.grid.size.z*me/2+3;if(Math.abs(s.x-a.x)<l&&Math.abs(s.z-a.z)<c){r=!1;break}}if(!r)continue;for(const a of n.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of n.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of n.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>t&&(t=o,e={x:s.x,z:s.z,heading:s.heading})}const i=n.spawns[0]??{x:0,z:0,heading:0};return e??i}function ds(n,e){if(e.untilTick!==void 0&&n.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function UE(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],l=n.az-e[2],c=(a*r-l*s)/o,d=(a*t[2]-l*t[0])/o;return c<0||c>i||d<0||d>1?null:c}function zE(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=n.ax+s*a,c=n.az+r*a,d=e-l,f=t-c,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const h=(i-u)/u;return{x:d*h,z:f*h}}const ki={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function cl(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const ot=(n,e,t)=>n<e?e:n>t?t:n,Wr=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Ii=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},bt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Aa=n=>n.id*37%9-4,Wn=2.4,ns=24,Zn=Math.ceil(380/ns),Hf=new WeakMap;function yo(n){const e=Hf.get(n);if(e&&e.tick===n.tick)return e.list;const t=n.structures.filter(i=>i.grid.cells.some(s=>s));return Hf.set(n,{tick:n.tick,list:t}),t}const Ff=new WeakMap;function kE(n){const e=Ff.get(n);if(e&&e.tick===n.tick)return e.buckets;const t=Array.from({length:Zn*Zn},()=>[]);for(const i of yo(n)){const s=i.grid.size.x*me/2+Wn,r=i.grid.size.z*me/2+Wn,o=ot(Math.floor((i.x-s+190)/ns),0,Zn-1),a=ot(Math.floor((i.x+s+190)/ns),0,Zn-1),l=ot(Math.floor((i.z-r+190)/ns),0,Zn-1),c=ot(Math.floor((i.z+r+190)/ns),0,Zn-1);for(let d=l;d<=c;d++)for(let f=o;f<=a;f++)t[d*Zn+f].push(i)}return Ff.set(n,{tick:n.tick,buckets:t}),t}function nd(n,e,t,i,s){if(Math.abs(t)>n.arenaHalf-s||Math.abs(i)>n.arenaHalf-s)return!0;const r=s===Wn?kE(n)[ot(Math.floor((i+190)/ns),0,Zn-1)*Zn+ot(Math.floor((t+190)/ns),0,Zn-1)]:e;for(const o of r){const a=o.grid.size.x*me/2+s,l=o.grid.size.z*me/2+s;if(Math.abs(t-o.x)<a&&Math.abs(i-o.z)<l)return!0}return!1}function vm(n,e,t,i=Wn){return nd(n,yo(n),e,t,i)}function gs(n,e,t,i=Wn,s=yo(n)){const r=bt(e,t),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const l=a/o;if(nd(n,s,e.x+(t.x-e.x)*l,e.z+(t.z-e.z)*l,i))return!1}return!0}function NE(n,e,t,i){const s=i.x-t.x,r=i.z-t.z,o=Math.hypot(s,r);if(o<.001)return i;const a=Aa(e)*1.1,l={x:i.x+-r/o*a,z:i.z+s/o*a};return gs(n,t,l)?l:i}function HE(n,e){let t=0;for(const i of n.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=Ii(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(t+=a>0?-.35:.35)}return ot(t,-.5,.5)}function Of(n,e,t,i,s){const r=Wr(e,t),o=yo(n);if(gs(n,e,t,Wn,o)){const d=Ii(r+HE(n,e)-e.heading);s.turn=Math.abs(d)<.025?0:ot(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const l=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of l){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(nd(n,o,u.x,u.z,Wn)||!gs(n,e,u,Wn,o))continue;const h=Math.abs(d)*1.4-Math.cos(Ii(f-r))*.5;(!a||h<a.score)&&(a={angle:f,score:h})}if(!a){const d=Ii(r+Math.PI-e.heading);s.turn=ot(d*1.6,-1,1),s.throttle=-.35;return}const c=Ii(a.angle-e.heading);s.turn=Math.abs(c)<.025?0:ot(c*1.6,-1,1),s.throttle=Math.abs(c)>1.1?Math.min(i*.7,.2):i*.75}function FE(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const h=n.tanks.find(g=>g.id===f);if(!h||!ts(n,h))continue;const m=bt(e,h)<=hm&&ms(n,[e.x,1.2,e.z],[h.x,1.2,h.z]),_=m?bt(e,h):bt(e,u);t.kind==="turret"&&_>ki.turret.range[1]||s.push({id:f,k:u,target:h,visual:m,distance:_})}const r=s.find(f=>f.id===t.targetId),o=s.filter(f=>f.visual),a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const l=new Set(pm(n,e.id));if(l.size>1){t.debug.outnumbered=!0;const f=s.filter(m=>l.has(m.id)),u=f.filter(m=>m.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(m=>m.id===r.id)){const m=[...u].sort((g,p)=>g.distance-p.distance)[0],_=n.tick-t.lastTargetSwitchTick<60;return!m||_||m.distance+12>=r.distance?r:m}const h=[...u.length?u:f].sort((m,_)=>m.distance-_.distance)[0];if(h)return h}t.debug.outnumbered=!1;const c=f=>n.tanks.find(u=>u.id===f)?.human===!0;if(t.playerTracker){const f=s.find(u=>c(u.id));if(f)return f}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(f=>!c(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const xn=4,_n=-190,nt=Math.ceil((190-_n)/xn),Bf=new WeakMap;function OE(n){const e=Bf.get(n);if(e&&n.tick-e.tick<60)return e.blocked;const t=new Uint8Array(nt*nt),i=yo(n),s=n.arenaHalf-Wn;for(let r=0;r<nt;r++){const o=_n+(r+.5)*xn,a=Math.abs(o)>s;for(let l=0;l<nt;l++){const c=_n+(l+.5)*xn;(a||Math.abs(c)>s)&&(t[r*nt+l]=1)}}for(const r of i){const o=r.grid.size.x*me/2+Wn,a=r.grid.size.z*me/2+Wn,l=ot(Math.floor((r.x-o-_n)/xn),0,nt-1),c=ot(Math.floor((r.x+o-_n)/xn),0,nt-1),d=ot(Math.floor((r.z-a-_n)/xn),0,nt-1),f=ot(Math.floor((r.z+a-_n)/xn),0,nt-1);for(let u=d;u<=f;u++){const h=_n+(u+.5)*xn;if(!(Math.abs(h-r.z)>=a))for(let m=l;m<=c;m++){const _=_n+(m+.5)*xn;Math.abs(_-r.x)<o&&(t[u*nt+m]=1)}}}return Bf.set(n,{tick:n.tick,blocked:t}),t}function Gf(n,e){const t=ot(Math.floor((n-_n)/xn),0,nt-1);return ot(Math.floor((e-_n)/xn),0,nt-1)*nt+t}function Vf(n,e){if(!n[e])return e;const t=e%nt,i=Math.floor(e/nt);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=t+o,l=i+r;if(a<0||l<0||a>=nt||l>=nt)continue;const c=l*nt+a;if(!n[c])return c}return null}const BE=new Float32Array(nt*nt),GE=new Float32Array(nt*nt),VE=new Int32Array(nt*nt),WE=new Uint8Array(nt*nt);let XE=[];function YE(n,e,t){const i=OE(n),s=Vf(i,Gf(e.x,e.z)),r=Vf(i,Gf(t.x,t.z));if(s===null||r===null)return[];if(s===r)return[t];const o=BE.fill(1/0),a=GE.fill(1/0),l=VE.fill(-1),c=WE.fill(0),d=XE;d.length=0;const f=r%nt,u=Math.floor(r/nt),h=p=>{const M=Math.abs(p%nt-f),E=Math.abs(Math.floor(p/nt)-u);return Math.max(M,E)+.4142*Math.min(M,E)},m=p=>{d.push(p);let M=d.length-1;for(;M>0;){const E=M-1>>1;if(a[d[E]]<=a[d[M]])break;[d[E],d[M]]=[d[M],d[E]],M=E}},_=()=>{const p=d[0],M=d.pop();if(d.length){d[0]=M;let E=0;for(;;){const v=E*2+1,R=v+1;let C=E;if(v<d.length&&a[d[v]]<a[d[C]]&&(C=v),R<d.length&&a[d[R]]<a[d[C]]&&(C=R),C===E)break;[d[E],d[C]]=[d[C],d[E]],E=C}}return p};o[s]=0,a[s]=h(s),m(s);let g=0;for(;d.length&&g++<18e3;){const p=_();if(c[p])continue;if(c[p]=1,p===r){const v=[];for(let D=p;D!==-1;D=l[D])v.push(D);v.reverse();const R=v.map(D=>({x:_n+(D%nt+.5)*xn,z:_n+(Math.floor(D/nt)+.5)*xn})),C=[];let P=0;for(;P<R.length-1;){let D=P+1;const T=Math.min(R.length-1,P+12);for(let y=T;y>P;y--)if(gs(n,R[P],R[y])){D=y;break}C.push(R[D]),P=D}return C}const M=p%nt,E=Math.floor(p/nt);for(let v=-1;v<=1;v++)for(let R=-1;R<=1;R++){if(R===0&&v===0)continue;const C=M+R,P=E+v;if(C<0||P<0||C>=nt||P>=nt)continue;const D=P*nt+C;if(i[D]||c[D]||R!==0&&v!==0&&(i[E*nt+C]||i[P*nt+M]))continue;const T=R!==0&&v!==0?1.4142:1;o[p]+T>=o[D]||(l[D]=p,o[D]=o[p]+T,a[D]=o[D]+h(D),m(D))}}return[]}function qE(n,e,t,i,s,r){if((!t.path.length||n.tick-t.pathTick>15)&&gs(n,e,i)){t.path=[],t.pathGoal=null,Of(n,e,i,s,r);return}for((!t.pathGoal||bt(t.pathGoal,i)>4||n.tick-t.pathTick>120)&&(t.path=YE(n,e,i),t.pathGoal={x:i.x,z:i.z},t.pathTick=n.tick);t.path.length&&bt(e,t.path[0])<2.5;)t.path.shift();Of(n,e,NE(n,e,e,t.path[0]??i),s,r)}function uu(n,e){let t={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=n.rng.next()*Math.PI*2,r=45+n.rng.next()*65;if(t={x:ot(e.x+Math.sin(s)*r,-190,190),z:ot(e.z+Math.cos(s)*r,-190,190)},!vm(n,t.x,t.z)&&gs(n,e,t))break}return t}function KE(n,e){let t={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=n.rng.next()*Math.PI*2,r=18+n.rng.next()*22;if(t={x:ot(e.x+Math.sin(s)*r,-190,190),z:ot(e.z+Math.cos(s)*r,-190,190)},!vm(n,t.x,t.z))break}return t}function $E(n){const e=n.kind==="pine",t=(e?1.5:n.grid.size.x*me)/2+2.2,i=(e?1.5:n.grid.size.z*me)/2+2.2,s=ot(Math.ceil(n.grid.size.x*me/4),2,4),r=ot(Math.ceil(n.grid.size.z*me/4),2,4),o=[];for(let a=0;a<=s;a++){const l=-t+2*t*a/s;o.push({x:n.x+l,z:n.z-i},{x:n.x+l,z:n.z+i})}for(let a=1;a<r;a++){const l=-i+2*i*a/r;o.push({x:n.x-t,z:n.z+l},{x:n.x+t,z:n.z+l})}return o.map(a=>({x:ot(a.x,-190,190),z:ot(a.z,-190,190)}))}function Mm(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*me/2+1.7,r=i.grid.size.z*me/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function Wf(n,e,t){return!ms(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function ZE(n,e,t){for(const[i,s]of n.brains){if(i===e.id||s.coverStructureId!==t)continue;const r=n.tanks.find(o=>o.id===i);if(r?.alive&&(n.mode!=="tdm"||r.team===e.team))return!0}return!1}function jE(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,l=1/0;for(const c of n.structures)if(!(!c.grid.cells.some(d=>d)||bt(e,c)>55||ZE(n,e,c.id)))for(const d of $E(c)){const f=bt(e,d),u=bt(t,d);if(f>45||u<i[0]-15||u>i[1]+15||Mm(n,d,c.id)||!ms(n,[d.x,1.2,d.z],[t.x,.45,t.z])||!Wf(n,d,t))continue;const h=o.filter(_=>Wf(n,d,_)).length,m=f+Math.abs(u-r)*.7-h*4;m<l&&(l=m,a={x:d.x,z:d.z,structureId:c.id})}return a}function JE(n,e,t){const s=ki[e.kind].turretShotChance*(n.tanks.find(r=>r.id===t)?.human?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function Xf(n,e,t){return n.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(bt(e,t)*24)))}function QE(n){const{x:e,y:t,z:i}=n.grid.size;for(let s=0;s<t;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Ft(n.grid,o,s,r))return{x:n.x+(o-e/2+.5)*me,z:n.z+(r-i/2+.5)*me,y:(s+.5)*me};return{x:n.x,z:n.z,y:1.2}}function eT(n,e){if(n.mode!=="tdm"||e.team<0||e.team>1)return null;const t=n.teamOrders.get(e.team);if(t?.order==="follow"){const l=n.tanks.find(c=>c.id===t.sourceId&&c.alive);if(l){const c=Aa(e)*1.4,d=9;return{x:ot(l.x-Math.sin(l.heading)*d+Math.cos(l.heading)*c,-190,190),z:ot(l.z-Math.cos(l.heading)*d-Math.sin(l.heading)*c,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(t?.order==="defend"){const l=n.bases.find(d=>d.team===e.team),c=l?n.captures.find(d=>d.baseTeam===l.team):void 0;if(l&&c&&c.stage<l.stages.length){const d=l.stages[c.stage];return{x:d.x,z:d.z+Aa(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=n.bases.find(l=>l.team!==e.team);if(!i)return null;const s=n.captures.find(l=>l.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=n.fences.find(l=>l.kind==="gate"&&l.passTeam===i.team);if(o&&ds(n,o)){const l=[o.pylonA,o.pylonB].map(c=>n.structures.find(d=>d.id===c)).filter(c=>!!c&&c.grid.cells.some(Boolean));if(l.length){const c=l.sort((m,_)=>bt(e,m)-bt(e,_))[0],d=-c.x,f=-c.z,u=Math.hypot(d,f)||1,h=12;return{x:c.x+d/u*h,z:c.z+f/u*h,holdRadius:2.5,siegeId:c.id,aim:QE(c)}}}const a=Aa(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function Yf(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function Sm(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return Fs(n,e,t,i);e.nextThink=n.tick+ki[e.kind].thinkTicks;const s=bt(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+ki[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const f=n.rng.next()*Math.PI*2;let u={x:ot(t.x+Math.sin(f)*30,-190,190),z:ot(t.z+Math.cos(f)*30,-190,190)};for(let h=0;h<12&&(Mm(n,u,-1)||!gs(n,t,u));h++){const m=n.rng.next()*Math.PI*2;u={x:ot(t.x+Math.sin(m)*30,-190,190),z:ot(t.z+Math.cos(m)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:eT(n,t);const r=n.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=FE(n,t,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&n.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],Fs(n,e,t,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||bt(t,e.patrolGoal)<8)&&(e.patrolGoal=uu(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,Fs(n,e,t,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&JE(n,e,l.id);const u=bt(t,l)/rm*(e.kind==="super"?.85:.65),h=l.x+Math.sin(l.heading)*l.speed*u,m=l.z+Math.cos(l.heading)*l.speed*u;return Yf(e,h,m,e.aimY,e.aim?.35:1),e.debug.intent=[h,m,e.aimY],Fs(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=n.tick+Xf(n,t,c),e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=Math.max(e.searchUntilTick,n.tick+Xf(n,t,c)),(!e.investigateGoal||bt(t,e.investigateGoal)<6)&&(e.investigateGoal=KE(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=uu(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],Fs(n,e,t,i)):(Yf(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],Fs(n,e,t,i))}function tT(n,e){const t=n.awareness.get(e.id);return t?pm(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function Fs(n,e,t,i){const s=nT(n,e,t,i);return e.lastThrottle=s.throttle,s}function nT(n,e,t,i){const s=ki[e.kind];e.debug.leash=!1;const r=n.tanks.find(M=>M.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,l=Ju(t.turret,"gun")===0,c=tT(n,t),d=c.length>1,f=n.threats.get(t.id),u=f!==void 0&&n.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let h=null,m=0;const _=n.mode==="tdm"?n.teamOrders.get(t.team)?.order:void 0,g=(_==="follow"||_==="defend")&&e.mode==="engage"?e.objective:null,p=!!g&&bt(t,g)>(_==="follow"?20:18);if(e.debug.leash=p,l)h=e.aim??e.investigateGoal??e.patrolGoal,m=1;else if(e.avoidGoal)h=e.avoidGoal,m=.8,bt(t,h)<3&&(e.avoidGoal=null);else if(p&&g)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,h=g,m=.95;else if(d){if(e.fleeGoal=null,h=null,i.throttle=-.8,r){const M=Ii(Wr(t,r)-t.heading);i.turn=Math.abs(M)>1.2?ot(M*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,h=bt(t,e.objective)<=e.objective.holdRadius?null:e.objective,m=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||bt(t,e.patrolGoal)<8)&&(e.patrolGoal=uu(n,t)),h=e.patrolGoal,m=.85;else if(e.mode==="investigate")e.fleeGoal=null,h=e.investigateGoal,m=.95;else if(e.mode==="reposition")e.fleeGoal=null,h=e.reposition,m=.75,h&&bt(t,h)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const M=bt(t,r);if(e.coverStructureId!==null&&!n.structures.some(v=>v.id===e.coverStructureId&&v.grid.cells.some(R=>R))||n.tick>=e.nextCoverSeekTick){const v=jE(n,t,r,s.range,c);e.coverGoal=v?{x:v.x,z:v.z}:null,e.coverStructureId=v?.structureId??null,e.nextCoverSeekTick=n.tick+(u?45:90)}if(u&&M<s.range[1]+20&&(!e.coverGoal||bt(t,e.coverGoal)>18))h=null,i.throttle=-.8,i.turn=0;else if(M<s.range[0])e.coverGoal=null,h=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&bt(t,e.coverGoal)<3)h=e.coverGoal,m=0;else if(e.coverGoal)h=e.coverGoal,m=.55;else if(M>s.range[1])e.coverGoal=null,h=r,m=.95;else if(e.coverGoal)h=e.coverGoal,m=.45;else{e.orbitAngle===null&&(e.orbitAngle=Wr(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const v=(s.range[0]+s.range[1])/2;h={x:ot(r.x+Math.sin(e.orbitAngle)*v,-190,190),z:ot(r.z+Math.cos(e.orbitAngle)*v,-190,190)},m=u?.5:.35}}if(h&&qE(n,t,e,h,m,i),l||e.mode==="patrol"&&(i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,!a))return i;if(e.aim){const M=Ii(Wr(t,e.aim)-t.heading),E=Ii(M-t.turretYaw);i.turretYaw=Math.abs(E)<.015?0:ot(E*3,-1,1);const v=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),R=t.turretPivot.y+me,C=Math.atan2(e.aim.y-R,v);i.gunPitch=ot((C-t.gunPitch)*3,-1,1);const P=s.range[1]+(e.kind==="turret"?0:40),D=!!r&&e.debug.los&&ms(n,[t.x,1.2,t.z],[r.x,1.2,r.z]);let T=!1;if(a&&o){const y=t.x-o.x,U=t.z-o.z,F=Math.hypot(y,U)||1,Y=[o.x+y/F*1.2,o.y,o.z+U/F*1.2];T=ms(n,[t.x,1.2,t.z],Y)}if((D||T)&&Math.abs(E)<.1&&v<P&&t.cooldown===0){const y=1+v/100+(r?r.speed*Math.abs(Math.sin(r.heading-Wr(t,r)))/10:0),U=e.shotsAtContact===0?2:1,F=a?s.err*.2:s.err*y*U;e.debug.err=F,t.turretYaw+=(n.rng.next()-.5)*2*F,i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function iT(n=Wa){return{state:"dormant",untilTick:n-um,nextBomb:0,bombsLeft:0}}function sT(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<n.matchTicks-um))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:dm,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function rT(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:ME+n.rng.next()*2,markerRadius:dm,untilTick:n.tick+SE}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(Nt(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(Nt(n.nextId++,"rocks",s,r))}}const qf=3,Kf=4,Jr={slow:100,missile:250,super:500,bomber:1e3,block:5},ym=7200,$f=90,oT=4,aT=1200,lT=3e3,Zf=280,jf=240,cT=.45,sa=1/60,ra={player:2,light:1,super:6,bomber:5},vi=(n,e,t)=>n<e?e:n>t?t:n,_r=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function du(n,e,t){const i=vi(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return _r([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function Em(n){const e=n.tanks.filter(t=>t.human&&t.alive);return e.length<=1?e[0]??n.tanks.find(t=>t.human):e[Math.floor(n.rng.next()*e.length)]}function uT(n,e){for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=vi(e.x+Math.sin(s)*r,-190,190),a=vi(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of n.structures){if(!c.grid.cells.some(u=>u))continue;const d=c.grid.size.x*me/2+5,f=c.grid.size.z*me/2+5;if(Math.abs(o-c.x)<d&&Math.abs(a-c.z)<f){l=!1;break}}if(l&&n.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function Ys(n,e,t=1,i){const s=Em(n)??n.tanks[0];let r;if(n.mode==="tdm")r=gm(n,t);else if(n.ffaEdgeSpawns)r=_m(n);else{const c=uT(n,s);r={...c,heading:Math.atan2(s.x-c.x,s.z-c.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=ed(n.nextId++,e,r.x,r.z,o,t);a.spawnTick=n.tick,n.tanks.push(a);const l=cl(e);if(l.nextThink=a.id*13%ki[e].thinkTicks,n.brains.set(a.id,l),e==="slow"){const c=["scanner","mines","shield"][(a.id-1)%3];n.abilities.set(a.id,gr(c))}else e==="super"&&n.abilities.set(a.id,gr("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),n.nextSuperVolleyTick=n.tick+480)}function dT(n){const e=n.tanks.filter(s=>!s.human&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function fT(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.human?ra.player:i==="super"?ra.super:ra.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:ra.bomber,pos:[...n.bomber.pos]}),e}function hT(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function id(n,e={}){const t=fT(n);if(!t.length&&!e.target)return;const i=t.filter(p=>p.kind==="tank"&&n.tanks.find(M=>M.id===p.id)?.human===!0),s=i.length?i[Math.floor(n.rng.next()*i.length)]:void 0,r=e.target??(s&&n.rng.next()<.55?s:hT(n,t)),o=n.rng.next()*Math.PI*2,a=e.small?20+n.rng.next()*4:18+n.rng.next()*6,l=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,c=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[vi(c.x+Math.sin(o)*l,-250,250),a,vi(c.z+Math.cos(o)*l,-250,250)],f=e.small?!0:n.rng.next()<.6,u=e.speed??[14,18],h=u[0]+n.rng.next()*(u[1]-u[0]),m=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),_=vi(Math.ceil(m/h*60*1.6)+240,aT,lT),g=n.nextId++;n.missiles.push({id:g,pos:d,dir:_r([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:h,age:0,maxAge:_,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&n.tanks.find(p=>p.id===r.id)?.human&&n.events.push({kind:"missileLock",id:g,pos:d,targetId:r.id})}function Jf(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)id(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function Qf(n,e){return n.tanks.filter(t=>t.alive&&!t.human&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function pT(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<qf;t++)Ys(n,"slow",0);for(let t=0;t<Kf;t++)Ys(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;Qf(n,0)<qf&&n.tick>=n.aiRespawnTick[0]&&(Ys(n,"slow",0),n.aiRespawnTick[0]=n.tick+90,e=!0),Qf(n,1)<Kf&&n.tick>=n.aiRespawnTick[1]&&(Ys(n,"slow",1),n.aiRespawnTick[1]=n.tick+90,e=!0),e&&(n.nextSpawnTick=n.tick+90)}function mT(n){if(n.mode==="tdm"){pT(n),th(n),eh(n),nh(n),ih(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<oT&&n.tick>=n.nextSpawnTick&&n.tick>=n.aiRespawnTick[1];)Ys(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(Ys(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),dT(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(id(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=Em(n)??n.tanks.find(m=>m.alive)??n.tanks[0],a=o.x,l=o.z,d=Math.hypot(a,l)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,l),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,h=o.z-f[2]*205;n.bomber={id:n.nextId++,pos:[u,15,h],dir:f,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+ym,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[u,15,h]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?Jf(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?Jf(n,o):n.nextSuperVolleyTick=n.tick+120}}th(n),eh(n),nh(n),ih(n)}function gT(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function fu(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=vi(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function xT(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?br(i,[0,me,i.turret.size.z/2*me+.15]):null}function _T(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||t.pointDefense!==!0||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function vT(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/jf,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=_r([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=c[0]*d*.9,r[1]+=d*.35,r[2]+=c[2]*d*.9}const l=_r([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:l,speed:jf,life:cT,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function MT(n,e){if(_T(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=xT(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){vT(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function eh(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=sa;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*sa,e.pos[1]+=e.dir[1]*e.speed*sa,e.pos[2]+=e.dir[2]*e.speed*sa,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&fu(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function ST(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of n.structures){if(!l.grid.cells.some(f=>f))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],d=uo(l.grid,c,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function th(n){for(const e of n.missiles){if(!e.alive||(e.age++,MT(n,e),!e.alive))continue;const t=gT(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=_r([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=du(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=_r([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=du(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=ST(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&fu([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&fu(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>Zf||Math.abs(e.pos[2])>Zf)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function nh(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+$f,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:n.tick}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+gE};if(e.playerControlled){const i=n.bomberCommand??Li(),s=Math.atan2(e.dir[0],e.dir[2])+vi(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*vi(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*($f/60);n.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks.find(s=>s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=du(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function ih(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor",r=t.kind==="artillery";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i||r?t.radius:s?4:t.radius,damage:i?_E:r?vE:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:t.ownerId??null}),(t.kind==="volcano"||t.kind==="meteor")&&rT(n,t.x,t.z,t.kind)}}}const yT={missile:3,supertank:5,bomber:7,artillery:9};function sh(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const rh=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],ET=()=>({n:!1,e:!1,s:!1,w:!1}),TT=n=>(n.n?1:0)+(n.e?1:0)+(n.s?1:0)+(n.w?1:0);function Tm(n=7,e=334542){if(n<2)throw new Error("maze needs at least 2 cells per side");const t=Kp(e),i=Array.from({length:n*n},ET),s=(l,c)=>c*n+l,r=(l,c)=>l>=0&&c>=0&&l<n&&c<n,o=new Uint8Array(n*n),a=[s(0,0)];for(o[0]=1;a.length;){const l=a[a.length-1],c=l%n,d=Math.floor(l/n),f=rh.filter(m=>r(c+m.dc,d+m.dr)&&!o[s(c+m.dc,d+m.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(t.next()*f.length)],h=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[h][u.to]=!0,o[h]=1,a.push(h)}for(;;){const l=i.findIndex(m=>TT(m)<=1);if(l<0)break;const c=l%n,d=Math.floor(l/n),f=rh.filter(m=>r(c+m.dc,d+m.dr)&&!i[l][m.from]);if(!f.length)break;const u=f[Math.floor(t.next()*f.length)],h=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[h][u.to]=!0}return{n,cells:i}}const sd=Tm(7),bT=Tm(7,1217),AT=()=>im.map(n=>({kind:n.kind,x:n.x,z:n.z})),RT=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),ul=18,bm=30,dl=sd.n,Am=dl*ul/2,CT=dl*bm/2,Rm=(n,e=ul)=>(n-(dl-1)/2)*e,wT=(n,e=ul)=>(n+.5-(dl-1)/2)*e,hu=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],PT=[{side:"w",index:3},{side:"e",index:3}],oh=n=>{const e=sd.n-1;return n.side==="w"?{c:0,r:n.index}:n.side==="e"?{c:e,r:n.index}:n.side==="s"?{c:n.index,r:0}:{c:n.index,r:e}},LT=n=>{const e=Am+12,t=Rm(n.index);return n.side==="w"?{x:-e,z:t,heading:Math.PI/2}:n.side==="e"?{x:e,z:t,heading:-Math.PI/2}:n.side==="s"?{x:t,z:-e,heading:0}:{x:t,z:e,heading:Math.PI}},DT=hu.map(LT),ah=n=>{const e=[],t=(m,_,g)=>{e.push({kind:m,x:_,z:g,indestructible:!0})},i=n==="ffa"?sd:bT,s=i.n,r=n==="ffa"?ul:bm,o=n==="ffa"?Am:CT,a=n==="ffa"?"mazeWallX":"mazeWallX30",l=n==="ffa"?"mazeWallZ":"mazeWallZ30",c=m=>Rm(m,r),d=m=>wT(m,r),f=n==="ffa"?hu:PT,u=new Set(f.map(m=>{const{c:_,r:g}=oh(m);return`${_},${g}`})),h=(m,_)=>u.has(`${m},${_}`);for(let m=0;m<s;m++)for(let _=0;_<s;_++){const g=i.cells[m*s+_];_<s-1&&!g.e&&t(l,d(_),c(m)),m<s-1&&!g.n&&t(a,c(_),d(m)),_===0&&!g.w&&!h(_,m)&&t(l,-o,c(m)),_===s-1&&!g.e&&!h(_,m)&&t(l,o,c(m)),m===0&&!g.s&&!h(_,m)&&t(a,c(_),-o),m===s-1&&!g.n&&!h(_,m)&&t(a,c(_),o)}if(n==="ffa")for(const m of hu){const{c:_,r:g}=oh(m);if(m.side==="w"||m.side==="e"){const p=m.side==="w"?-1:1,M=c(g);t(a,p*(o+9),M-9),t(a,p*(o+9),M+9),t(l,p*(o+18),M)}else{const p=m.side==="s"?-1:1,M=c(_);t(l,M-9,p*(o+9)),t(l,M+9,p*(o+9)),t(a,M,p*(o+18))}}else for(const m of[-1,1])t(a,m*(o+15),-12),t(a,m*(o+15),12);return e},IT=()=>{const n=[];for(let e=-60;e<=60;e+=30)for(let t=-60;t<=60;t+=30)e===0&&t===0||n.push({kind:"pine",x:e,z:t});for(const e of[-150,150])for(const t of[-150,150])n.push({kind:"pine",x:e,z:t});return n},Xa={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...AT(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:IT(),fences:[RT(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},maze:{id:"maze",label:"MAZE",placements:ah("ffa"),tdmPlacements:ah("tdm"),fences:[],sky:{storm:!1,meteors:!1,volcano:!1},spawns:DT}},rd=["classic","battleground","maze"],UT=420,zT=9e3;function kT(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+UT,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+zT+Math.floor(n.rng.next()*3e3)}}const Ra=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],ec=Ra.map(n=>({...n,x:-n.x})),NT=[{team:0,x:Ra[0].x,z:0,radius:Ra[0].radius,stages:Ra,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:ec[0].x,z:0,radius:ec[0].radius,stages:ec,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],Cm=60,cn=1/Cm,lh=30,tc=4;function HT(n,e,t,i=3){for(const s of n.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*me/2+i,o=s.grid.size.z*me/2+i;if(Math.abs(e-s.x)<r&&Math.abs(t-s.z)<o)return!0}return!1}function FT(n){for(const t of n.bases){const i=t.team===0?-1:1,s=-i,r=t.stages,o=r[0],a=r[r.length-1],l=12,c=36,d=a.x+i*12,f=a.x-i*12;for(let p=-30;p<=30;p+=12)n.structures.push(Nt(n.nextId++,"baseWallZ",d,p));for(const p of[-c,c])for(const M of[6,18])n.structures.push(Nt(n.nextId++,"baseWallX",d+s*M,p));for(const p of[-30,-18,18,30])n.structures.push(Nt(n.nextId++,"baseWallZ",f,p));for(const p of[-l,l])for(const M of[6,18,30,42])n.structures.push(Nt(n.nextId++,"baseWallX",f+s*M,p));const u=o.x-i*16,h=Nt(n.nextId++,"pylon",u,-l),m=Nt(n.nextId++,"pylon",u,l);n.structures.push(h,m),n.fences.push({id:n.nextId++,ax:u,az:-l,bx:u,bz:l,pylonA:h.id,pylonB:m.id,height:3,kind:"gate",charges:300,passTeam:t.team});const _=(p,M,E)=>{const v=n.nextId++,R=nm(v,t.team,M,E,s*Math.PI/2);R.defenseStage=p,R.defenseBaseTeam=t.team,R.dormant=p>0,n.tanks.push(R);const C=cl("turret");C.nextThink=v*7%ki.turret.thinkTicks,n.brains.set(v,C)},g=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let p=0;p<g.length;p++)for(const M of g[p])_(p,M.x,M.z);for(let p=0;p<r.length;p++){const M=r[p];if(M.drones<=0)continue;const E=M.x+i*9.5,v=M.z;for(let R=0;R<M.drones;R++){const C=(R+.5)/Math.max(1,M.drones)*Math.PI*2;n.drones.push({id:n.nextId++,team:t.team,baseTeam:t.team,stage:p,x:E+i*Math.sin(C)*.7,y:1.2,z:v+Math.cos(C)*.7,dirX:i*Math.sin(C),dirZ:Math.cos(C),hp:3,alive:!0,active:!1,cooldown:0,angle:C*i,orbitDir:R%2===0?1:-1,targetId:null})}}}}const OT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],BT=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],GT=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],VT=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],WT=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],XT=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],wm=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],Pm=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],YT=[...wm,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],qT=[...Pm,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function KT(n,e,t){const i=e==="battleground",s=i&&t==="ffa",r=!i&&t==="ffa",o=e==="classic"&&t==="tdm",a=s?YT:i?wm:o?WT:r?GT:OT,l=s?qT:i?Pm:o?XT:r?VT:BT,c=i?5:4,d=(f,u,h)=>t!=="ffa"||xm.every(m=>Math.hypot(f-m.x,u-m.z)>h);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<c;u++){const h=u/c*Math.PI*2;n.mines.push({id:n.nextId++,owner:-1,x:f.x+Math.sin(h)*2.2,z:f.z+Math.cos(h)*2.2,armedTick:0,untilTick:Wa+600,armed:!0})}for(const f of l)d(f.x,f.z,28)&&n.caltrops.push({id:n.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:Wa+600})}function $T(n){const e=n.bases;for(let t=0;t<28;t++)for(let i=0;i<40;i++){const s=(n.rng.next()*2-1)*185,r=(n.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,l=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<l&&Math.abs(r)<44})&&!n.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!HT(n,s,r,3)){n.structures.push(Nt(n.nextId++,"pine",s,r));break}}}function nc(n,e="classic",t="mines",i="ffa",s={}){const r=Xa[e],o=Math.max(60,Math.floor(s.matchTicks??Wa)),a=r.spawns??xm.map(R=>({x:R.x,z:R.z,heading:Math.atan2(-R.x,-R.z)})),l=Math.max(1,Math.min(a.length,Math.floor(s.humanCount??1))),c=l>1,d=i==="tdm"&&e==="classic",f=i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||c),u=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,h=d?u.filter(R=>R.kind==="pine"):u,m=i==="tdm"?NT.map(R=>({...R})):[],_=m[0],g=a[0],p=_?_.spawnX:f?g.x:0,M=_?_.spawnZ:f?g.z:0,E=_?Math.atan2(_.stages[0].x-_.spawnX,_.stages[0].z-_.spawnZ):f?g.heading:0,v={seed:n,mapId:e,matchTicks:o,spawns:a,teamOrders:new Map,mode:i,tick:0,rng:Kp(n),arenaHalf:200,ffaEdgeSpawns:f,tanks:Array.from({length:l},(R,C)=>{if(i==="tdm"){if(l===1)return Xs(0,p,M,E,0,!0);const D=C%2,T=m[D],y=Math.floor(C/2),U=Math.max(-195,Math.min(195,T.spawnX+(D===0?-1:1)*y*5)),F=T.spawnZ+(y===0?0:(y%2===0?1:-1)*Math.ceil(y/2)*5);return Xs(C,U,F,D===0?Math.PI/2:-Math.PI/2,D,!0)}if(C===0)return Xs(0,p,M,E,0,!0);const P=a[C];return Xs(C,P.x,P.z,P.heading,0,!0)}),players:new Map,multiplayer:c,bases:m,structures:h.map((R,C)=>Nt(100+C,R.kind,R.x,R.z,void 0,R.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:l},(R,C)=>[C,gr(t)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:d?[]:r.fences.map(R=>({...R})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:iT(o),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:sh(),captures:m.map(R=>({baseTeam:R.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:ym,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const R of v.tanks)R.human&&v.players.set(R.id,{tankId:R.id,human:!0,score:0,lives:3,streak:0,powerups:R.id===0?v.powerups:sh(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&FT(v),s.denseForest&&e==="classic"&&$T(v),e!=="maze"&&(d||e==="battleground"||i==="ffa"&&f)&&KT(v,e,i),v}function Ya(n,e){return e==null?!1:n.tanks.find(t=>t.id===e)?.human===!0}function ZT(n,e,t){return n.mode==="ffa"?e.id!==t.id:e.team!==t.team}function ir(n,e){return e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id}function Lm(n,e){return e===0?n.powerups:n.players.get(e)?.powerups}function Dm(n,e){return e===0?n.playerStreak:n.players.get(e)?.streak??0}function Im(n,e,t){const i=n.players.get(e);i&&(i.streak=t),e===0&&(n.playerStreak=t)}function jT(n,e){return e===0?n.score:n.players.get(e)?.score??0}function pu(n,e,t){const i=n.players.get(e);i&&(i.score+=t),e===0&&(n.score+=t)}function JT(n,e){return e===0?n.lives:n.players.get(e)?.lives??0}function QT(n,e,t){const i=n.players.get(e);i&&(i.lives=t),e===0&&(n.lives=t)}function e1(n,e){return e===0?n.respawnTick:n.players.get(e)?.respawnTick??0}function mu(n,e,t){const i=n.players.get(e);i&&(i.respawnTick=t),e===0&&(n.respawnTick=t)}function ch(n,e){return e===0?n.nextLifeAt:n.players.get(e)?.nextLifeAt??1e4}function t1(n,e,t){const i=n.players.get(e);i&&(i.nextLifeAt=t),e===0&&(n.nextLifeAt=t)}function Ca(n,e){return e===0?n.artilleryAim:n.players.get(e)?.artilleryAim??null}function qa(n,e,t){const i=n.players.get(e);i&&(i.artilleryAim=t),e===0&&(n.artilleryAim=t)}function uh(n,e){return e===0?n.artilleryWatchUntil:n.players.get(e)?.artilleryWatchUntil??0}function Um(n,e,t){const i=n.players.get(e);i&&(i.artilleryWatchUntil=t),e===0&&(n.artilleryWatchUntil=t)}function ic(n,e,t,i){const s=Math.hypot(n.size.x*me/2,n.size.y*me/2,n.size.z*me/2)+me/2;if(i)return{cx:i.x,cy:n.size.y*me/2,cz:i.z,r:s};if(t==="turret"&&e){const r=br(e,[0,0,0]);return{cx:r[0],cy:r[1],cz:r[2],r:s}}return{cx:e.x,cy:n.size.y*me/2,cz:e.z,r:s}}function od(n){const e=n.structures.map(t=>({g:t.grid,structure:t,bounds:ic(t.grid,void 0,void 0,t)}));for(const t of n.tanks)t.alive&&e.push({g:t.hull,tank:t,part:"hull",bounds:ic(t.hull,t,"hull")},{g:t.turret,tank:t,part:"turret",bounds:ic(t.turret,t,"turret")});return e}function n1(n,e,t,i,s,r,o){const a=i-n,l=s-e,c=r-t,d=n-o.cx,f=e-o.cy,u=t-o.cz,h=a*a+l*l+c*c;let m=h>1e-9?-(d*a+f*l+u*c)/h:0;m=m<0?0:m>1?1:m;const _=d+a*m,g=f+l*m,p=u+c*m;return _*_+g*g+p*p<=o.r*o.r}function i1(n,e){return[(e[0]-n.size.x/2+.5)*me,(e[1]+.5)*me,(e[2]-n.size.z/2+.5)*me]}function Eo(n,e){const t=i1(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?br(n.tank,t):Qp(n.tank,t)}const Xr=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],zm=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],wa=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],s1=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function ad(n,e,t,i,s,r="shell"){const o=Ft(e.g,t[0],t[1],t[2]);if(!o)return;const a=Eo(e,t);xr(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),td(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:am,damage:lm,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[t[0]+l[0],t[1]+l[1],t[2]+l[2]],d=Ft(e.g,c[0],c[1],c[2]);d&&(d.hp-=pE*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),i.set(e.g,e),d.hp<=0&&ad(n,e,c,i,s,r))}}function To(n,e,t,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&ir(n,e.tank))return;const a=Ft(e.g,t[0],t[1],t[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),s.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),td(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&ad(n,e,t,s,r,o))}function dh(n,e,t,i,s,r,o){const a=t-n,l=i-e,c=a*a+l*l,d=c>1e-9?Math.max(0,Math.min(1,((s-n)*a+(r-e)*l)/c)):1,f=n+a*d,u=e+l*d;return Math.hypot(s-f,r-u)<=o}function r1(n,e){const t=rm*cn,i=od(n);for(const s of n.shells){if(!s.alive||s.spawnedTick===n.tick)continue;let r=1/0,o=null;for(const h of n.fences){if(!ds(n,h)||h.owner===s.owner||h.passTeam!==void 0&&n.tanks.find(g=>g.id===s.owner)?.team===h.passTeam)continue;const m=UE(h,s.pos,s.dir,t);m!==null&&m<r&&(r=m,o=h)}const a=s.pos[0]+s.dir[0]*t,l=s.pos[2]+s.dir[2]*t;let c=!1;if(s.pos[1]<1.5)for(let h=0;h<n.mines.length;h++){const m=n.mines[h];if(dh(s.pos[0],s.pos[2],a,l,m.x,m.z,.85)){n.mines.splice(h,1),n.pendingExplosions.push({pos:[m.x,.4,m.z],radius:Xp,damage:Yp,source:"mine",by:m.owner<0?null:m.owner}),s.alive=!1,n.events.push({kind:"shellImpact",pos:[m.x,.4,m.z]}),c=!0;break}}if(!c&&s.pos[1]<.9)for(let h=0;h<n.caltrops.length;h++){const m=n.caltrops[h];if(dh(s.pos[0],s.pos[2],a,l,m.x,m.z,m.radius)){n.caltrops.splice(h,1),n.pendingExplosions.push({pos:[m.x,.4,m.z],radius:3,damage:6,source:"caltrops",by:m.owner<0?null:m.owner}),s.alive=!1,n.events.push({kind:"shellImpact",pos:[m.x,.4,m.z]}),c=!0;break}}if(c)continue;const d=[],f=s.pos[1]+s.dir[1]*t;for(const h of i){if(h.tank&&h.tank.id===s.owner||h.bounds&&!n1(s.pos[0],s.pos[1],s.pos[2],a,f,l,h.bounds))continue;let m,_;if(h.structure)m=[s.pos[0]-h.structure.x,s.pos[1],s.pos[2]-h.structure.z],_=s.dir;else{const g=h.part==="turret"?em:ll;m=g(h.tank,s.pos),_=zm(g(h.tank,Xr(s.pos,s.dir)),m)}for(const g of uo(h.g,m,_,t))d.push({t:g.t,ctx:h,cell:g.cell})}if(d.sort((h,m)=>h.t-m.t),r!==1/0&&o&&(!d.length||r<=d[0].t)&&o){s.pos=Xr(s.pos,wa(s.dir,r)),s.alive=!1,o.charges!==void 0&&o.charges--,n.events.push({kind:"shellImpact",pos:[...s.pos]});continue}for(const h of d){if(!s.alive||o&&ds(n,o)&&h.t>=r)break;const m=Ft(h.ctx.g,h.cell[0],h.cell[1],h.cell[2]);if(!m)continue;const _=Eo(h.ctx,h.cell);if(h.ctx.tank&&(n.lastHitBy.set(h.ctx.tank.id,s.owner),n.lastHitSource.set(h.ctx.tank.id,"shell")),h.ctx.structure?.indestructible){s.alive=!1,n.events.push({kind:"shellImpact",pos:_});break}const g=xE[m.type];if(s.budget<g){To(n,h.ctx,h.cell,1,e,s.owner),s.alive=!1,n.events.push({kind:"shellImpact",pos:_});break}s.budget-=g,ad(n,h.ctx,h.cell,e,s.owner)}if(s.alive){if(r!==1/0&&o&&ds(n,o)&&r<t){s.pos=Xr(s.pos,wa(s.dir,r)),s.alive=!1,o.charges!==void 0&&o.charges--,n.events.push({kind:"shellImpact",pos:[...s.pos]});continue}s.pos=Xr(s.pos,wa(s.dir,t)),s.pos[1]<0?(s.alive=!1,n.events.push({kind:"shellImpact",pos:[s.pos[0],0,s.pos[2]]})):(Math.abs(s.pos[0])>n.arenaHalf||Math.abs(s.pos[2])>n.arenaHalf)&&(s.alive=!1)}}n.shells=n.shells.filter(s=>s.alive)}function o1(n,e){const t=od(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Ft(s.g,a,o,r))continue;const l=[a,o,r];s1(Eo(s,l),i.pos)<=i.radius&&To(n,s,l,i.damage,e,i.by??null,i.source)}}}}function Ka(n){const e=new Map;for(let t=0;t<n.size.z;t++)for(let i=0;i<n.size.y;i++)for(let s=0;s<n.size.x;s++){const r=Ft(n,s,i,t);r&&e.set(`${s},${i},${t}`,r.type)}return e}function Qr(n,e,t,i){if(!t.length)return;const s=t.map(a=>Eo(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+mE,cells:t.map((a,l)=>({off:zm(s[l],r),type:i.get(a.join(","))??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id})}function a1(n,e){const t=new Set,i=od(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=Ka(s),l=sm(s,o);if(l.length===0){if(Qr(n,r,ba(s,[]),a),r.tank&&r.part==="hull"){r.tank.alive=!1;const c=n.lastHitBy.get(r.tank.id)??null,d=c===null?void 0:n.tanks.find(u=>u.id===c);if(n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:c,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),n.mode==="tdm"&&d&&d.team!==r.tank.team&&(n.teamScores[d.team]+=1),c!==null&&Ya(n,c)&&d&&ZT(n,d,r.tank)&&(Om(n,c),!r.tank.human)){const u=n.brains.get(r.tank.id);pu(n,c,u?.kind==="super"?Jr.super:Jr.slow)}r.tank.human?Gm(n,r.tank):Bm(n,r.tank);const f=i.find(u=>u.tank===r.tank&&u.part==="turret");f&&!t.has(f.g)&&(t.add(f.g),Qr(n,f,ba(f.g,[]),Ka(f.g)))}}else{const c=ba(s,l);c.length&&Qr(n,r,c,a)}}}function l1(n,e){for(const t of n.tanks)if(t.alive){if(t.selfDestructTick===null){if(Ju(t.turret,"gun")>0)continue;t.selfDestructTick=n.tick+fm,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(!(n.tick<t.selfDestructTick)){n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:TE,damage:bE,source:"selfDestruct"});for(const[i,s]of[[t.hull,"hull"],[t.turret,"turret"]]){const r={g:i,tank:t,part:s};Qr(n,r,ba(i,[]),Ka(i)),e.set(i,r)}t.alive=!1,n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),t.human?Gm(n,t):Bm(n,t)}}}function c1(n){const e=[];for(const t of n.chunks)t.vel[1]-=9.8*cn,t.pos=Xr(t.pos,wa(t.vel,cn)),t.angle+=t.spin*cn,(t.pos[1]<=.2||n.tick>=t.settleTick)&&e.push(t);if(e.length){n.chunks=n.chunks.filter(t=>!e.includes(t));for(const t of e)for(const i of t.cells)n.rubble.push({x:t.pos[0]+i.off[0],z:t.pos[2]+i.off[2],type:i.type,born:n.tick});for(;n.rubble.length>cm;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function km(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.filter(s=>s.owner>=0).length>=12)return;t.charges--,t.cooldownUntil=n.tick+Wp;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+hy,untilTick:n.tick+py,armed:!1})}function u1(n){if(n.tick%60===0)for(const e of n.tanks){if(e.human||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i)continue;if(t.id==="scanner"){if(n.structures.some(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||n.tick%600!==0)continue;Hm(n,e);continue}if(i.targetId===null)continue;const s=n.tanks.find(l=>l.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=n.threats.get(e.id),a=o!==void 0&&n.tick-o.tick<120;if(t.id==="shield"){if(!a&&i.mode!=="engage")continue;Fm(n,e)}else if(t.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;Nm(n,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;km(n,e)}}}function Nm(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+qp;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:xy,untilTick:n.tick+_y})}function Hm(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||t.charges<=0||n.tick<t.cooldownUntil||n.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;t.charges--,t.cooldownUntil=n.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=Nt(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+Ey,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function Fm(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||t.charges<=0||n.tick<t.cooldownUntil)return;t.charges--,t.cooldownUntil=n.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*If)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*If)),o=wy/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+l)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-l));n.fences.push({id:n.nextId++,ax:c,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:Py,owner:e.id,kind:"shield",charges:Ry,untilTick:n.tick+Cy})}function oa(n,e,t){const i=Lm(n,e);if(!i||i[t])return;const s=Dm(n,e);s===yT[t]&&(t==="artillery"&&n.artilleryUsed||(i[t]=!0,n.events.push({kind:"powerupEarned",powerup:t,streak:s,owner:e})))}function Om(n,e){const t=n.players.get(e);t&&(t.kills++,Im(n,e,Dm(n,e)+1),oa(n,e,"missile"),oa(n,e,"supertank"),oa(n,e,"bomber"),oa(n,e,"artillery"))}function Bm(n,e){e.team<0||e.team>1||e.stationary||n.brains.get(e.id)?.kind==="slow"&&(n.aiDeaths[e.team]++,n.aiRespawnTick[e.team]=Math.max(n.aiRespawnTick[e.team],n.tick+lu(n.aiDeaths[e.team])))}function Gm(n,e){const t=n.players.get(e.id);if(!t)return;if(t.deaths++,Im(n,e.id,0),qa(n,e.id,null),Um(n,e.id,0),n.mode==="tdm"||n.multiplayer){mu(n,e.id,n.tick+lu(t.deaths));return}const i=JT(n,e.id)-1;QT(n,e.id,i),i<=0?n.phase="over":mu(n,e.id,n.tick+lu(t.deaths))}function d1(n,e,t){const i=Lm(n,e.id);if(!i||!i[t]||!e.alive)return!1;if(t==="artillery")return n.artilleryUsed||Ca(n,e.id)?!1:(n.artilleryUsed=!0,i.artillery=!1,qa(n,e.id,{x:e.x,z:e.z}),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=n.tanks.filter(o=>o.alive&&o.id!==e.id&&(n.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(t==="missile"){if(!r)return!1;id(n,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(t==="supertank"){const o=ed(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=n.tanks.findIndex(l=>l.id===e.id);a>=0&&(n.tanks[a]=o),n.abilities.set(e.id,gr(n.abilities.get(e.id)?.id??"mines"))}else{if(n.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),l=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));n.bomber={id:n.nextId++,pos:[a,22,l],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:n.tick+1500}}return i[t]=!1,n.events.push({kind:"powerupUsed",powerup:t,owner:e.id}),!0}function f1(n,e,t,i){const s=n.arenaHalf-(us+fo),r=Math.max(-s,Math.min(s,t)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<Ql;a++){const l=a/Ql*Math.PI*2,c=r+Math.sin(l)*us,d=o+Math.cos(l)*us;n.telegraphs.push({x:c,z:d,impactTick:n.tick+kf+a*Nf,radius:fo,kind:"artillery",ownerId:e}),n.events.push({kind:"bombTelegraph",pos:[c,0,d]})}Um(n,e,n.tick+kf+Nf*(Ql-1)+30),n.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function h1(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const i of n.caltrops){if(n.tick>=i.untilTick)continue;const s=n.tanks.find(r=>r.id===i.owner);for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-i.x,r.z-i.z)>i.radius||n.mode==="tdm"&&s&&r.team===s.team||(r.speed*=Sy,!t))continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Ft(r.hull,c,l,a)?.type==="tread"&&o.push([c,l,a]);if(o.length)for(let a=0;a<My&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];To(n,{g:r.hull,tank:r,part:"hull"},l,vy,e,i.owner<0?null:i.owner,"caltrops")}}}n.caltrops=n.caltrops.filter(i=>n.tick<i.untilTick)}function p1(n){const e=[];for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!ts(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=my){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:Xp,damage:Yp,source:"mine",by:t.owner<0?null:t.owner}):e.push(t)}n.mines=e}function m1(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(e>=tc)break;if(!i)continue;const s=al[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<tc){const t=[[n.hull,n.hullBlueprint],[n.turret,n.turretBlueprint]];for(const[i,s]of t)for(let r=0;r<i.cells.length&&e<tc;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(n.systems=void 0)}function g1(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||ir(n,t)||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||m1(t);for(const e of n.bases){const t=n.captures.find(o=>o.baseTeam===e.team);if(!t||t.stage>=e.stages.length)continue;const i=e.stages[t.stage];let s=0,r=0;for(const o of n.tanks)o.alive&&(ir(n,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(t.attackers=s,t.defenders=r,s>0&&r===0?t.progress+=cn/lh*(1+.7*(s-1)):r>0&&(t.progress-=cn/(lh*2)),t.progress=Math.max(0,Math.min(1,t.progress)),t.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(t.stage+=1,t.progress=0,n.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:t.stage,stages:e.stages.length}),t.stage>=e.stages.length&&(n.matchWinner=o,n.phase="over",n.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):t.progress=0}}}function x1(n,e){const t=[];for(const i of n.droneShots){if(i.life-=1,i.pos[0]+=i.dir[0]*i.speed/60,i.pos[1]+=i.dir[1]*i.speed/60,i.pos[2]+=i.dir[2]*i.speed/60,i.life<=0)continue;let s=!1;for(const r of n.tanks){if(!r.alive||r.team===i.team||ir(n,r)||Math.hypot(r.x-i.pos[0],1-i.pos[1],r.z-i.pos[2])>1.8)continue;const o={g:r.hull,tank:r,part:"hull"},a=[];for(let l=0;l<r.hull.size.z;l++)for(let c=0;c<r.hull.size.y;c++)for(let d=0;d<r.hull.size.x;d++)Ft(r.hull,d,c,l)&&a.push([d,c,l]);if(a.length){const l=a[Math.floor(n.rng.next()*a.length)];To(n,o,l,2,e,null,"drone")}n.events.push({kind:"explosion",pos:[...i.pos],radius:.5,damage:0,source:"airburst"}),s=!0;break}s||t.push(i)}n.droneShots=t;for(const i of n.drones)if(i.alive){for(const s of n.shells)if(s.alive&&!(Math.hypot(s.pos[0]-i.x,s.pos[1]-i.y,s.pos[2]-i.z)>2.4)){if(s.alive=!1,i.hp-=1,i.hp<=0){i.alive=!1;const r=n.tanks.find(o=>o.id===s.owner);r&&r.team!==i.team&&(n.teamScores[r.team]+=1),s.owner!==void 0&&Ya(n,s.owner)&&r&&r.team!==i.team&&Om(n,s.owner),n.events.push({kind:"droneKilled",id:i.id,team:i.team,by:s.owner,pos:[i.x,i.y,i.z]}),n.events.push({kind:"explosion",pos:[i.x,i.y,i.z],radius:2,damage:0,source:"airburst"})}break}}for(const i of n.drones){if(!i.alive)continue;const s=n.bases.find(p=>p.team===i.baseTeam),r=n.captures.find(p=>p.baseTeam===i.baseTeam);if(!s||!r)continue;if(!i.active){if(r.stage<i.stage||!s.stages[i.stage]||!n.tanks.some(E=>E.alive&&E.team!==i.baseTeam&&!ir(n,E)&&Math.hypot(E.x-s.x,E.z-s.z)<=62))continue;i.active=!0,i.cooldown=n.tick+30,n.events.push({kind:"droneLaunched",id:i.id,team:i.team,pos:[i.x,i.y,i.z]})}let o=null,a=25;for(const p of n.tanks){if(!p.alive||p.team===i.baseTeam||!ts(n,p)||ir(n,p))continue;const M=Math.hypot(p.x-i.x,p.z-i.z);M>=a||ms(n,[i.x,i.y,i.z],[p.x,1.2,p.z])&&(a=M,o=p)}i.targetId=o?.id??null,i.angle+=i.orbitDir*.45/60;const l=s.stages[Math.min(i.stage,s.stages.length-1)],c=o??l,d=o?26:16,f=c.x+Math.sin(i.angle)*d,u=c.z+Math.cos(i.angle)*d,h=f-i.x,m=u-i.z,_=Math.hypot(h,m),g=Math.min(_,14/60);if(_>1e-6&&(i.dirX=h/_,i.dirZ=m/_,i.x+=i.dirX*g,i.z+=i.dirZ*g),i.x=Math.max(-190,Math.min(190,i.x)),i.z=Math.max(-190,Math.min(190,i.z)),i.y+=((o?9:8)-i.y)*.05,o&&n.tick>=i.cooldown&&a<=25){const p=Math.hypot(o.x-i.x,1.2-i.y,o.z-i.z)||1;n.droneShots.push({id:n.nextId++,droneId:i.id,team:i.team,pos:[i.x,i.y,i.z],dir:[(o.x-i.x)/p,(1.2-i.y)/p,(o.z-i.z)/p],speed:60,life:90}),i.cooldown=n.tick+90+Math.floor(n.rng.next()*60)}}n.drones=n.drones.filter(i=>i.alive)}function Vm(n){return n.kind==="baseWallX"||n.kind==="baseWallZ"}function fh(n){return Math.max(n.hull.size.x,n.hull.size.z)*me*.45}function _1(n){for(let e=0;e<n.tanks.length;e++){const t=n.tanks[e];if(t.alive)for(let i=e+1;i<n.tanks.length;i++){const s=n.tanks[i];if(!s.alive||t.stationary&&s.stationary)continue;const r=fh(t),o=fh(s),a=r+o;let l=s.x-t.x,c=s.z-t.z,d=Math.hypot(l,c);if(d>=a)continue;if(d<1e-5){const g=(t.id*37+s.id*91)%360*(Math.PI/180);l=Math.sin(g),c=Math.cos(g),d=1}const f=l/d,u=c/d,h=a-d,m=t.stationary?0:s.stationary?1:.5,_=s.stationary?0:t.stationary?1:.5;t.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.x-f*h*m)),t.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.z-u*h*m)),s.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.x+f*h*_)),s.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.z+u*h*_))}}}function v1(n,e){const t=e.hull.size.x*me/2,i=e.hull.size.z*me/2,s=Math.hypot(t,i)*.9,r=me/2,o=e.hull.size.y*me,a=Math.sin(e.heading),l=Math.cos(e.heading);for(let c=0;c<6;c++){let d=0,f=0,u=0;for(const m of n.structures){if(!Vm(m)&&!m.indestructible||!m.grid.cells.some(R=>R))continue;const _=m.grid.size.x*me/2,g=m.grid.size.z*me/2;if(e.x<m.x-_-s||e.x>m.x+_+s||e.z<m.z-g-s||e.z>m.z+g+s)continue;const p=Math.max(0,Math.floor((e.x-s-m.x)/me+m.grid.size.x/2)),M=Math.min(m.grid.size.x-1,Math.floor((e.x+s-m.x)/me+m.grid.size.x/2)),E=Math.max(0,Math.floor((e.z-s-m.z)/me+m.grid.size.z/2)),v=Math.min(m.grid.size.z-1,Math.floor((e.z+s-m.z)/me+m.grid.size.z/2));for(let R=E;R<=v;R++)for(let C=p;C<=M;C++){let P=!1;for(let L=0;L<m.grid.size.y&&L*me<o;L++)if(Ft(m.grid,C,L,R)){P=!0;break}if(!P)continue;const D=m.x+(C-m.grid.size.x/2+.5)*me,T=m.z+(R-m.grid.size.z/2+.5)*me,y=Math.max(D-r,Math.min(e.x,D+r)),U=Math.max(T-r,Math.min(e.z,T+r)),F=e.x-y,Y=e.z-U,q=Math.hypot(F,Y);if(q>=s)continue;let J,K,z;if(q>1e-6)J=F/q,K=Y/q,z=s-q;else{const L=r+s-Math.abs(e.x-D),O=r+s-Math.abs(e.z-T);L<O?(J=e.x>=D?1:-1,K=0,z=L):(J=0,K=e.z>=T?1:-1,z=O)}z>d&&(d=z,f=J,u=K)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+l*u<-.995&&(e.speed*=.5)}}function Wm(n,e=[]){if(n.events=[],n.phase==="over")return;n.tick+=1;const t=new Map;if(n.mode==="tdm")for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(n.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:n.tick}),n.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(n.phase==="play")for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.human||r.alive)continue;const o=e1(n,r.id);if(o<=0||n.tick<o)continue;const a=e[r.id];if(n.mode!=="tdm"&&!a?.firePressed)continue;let l,c,d;if(n.mode==="tdm"){const u=gm(n,r.team);l=u.x,c=u.z,d=u.heading}else if(n.ffaEdgeSpawns){const u=_m(n);l=u.x,c=u.z,d=u.heading}else{const u=n.rng.next()*Math.PI*2;l=Math.sin(u)*120,c=Math.cos(u)*120,d=n.rng.next()*Math.PI*2}const f=Xs(r.id,l,c,d,r.team,!0);f.spawnTick=n.tick,n.tanks[s]=f,n.abilities.set(r.id,gr(n.abilities.get(r.id)?.id??"mines")),mu(n,r.id,0)}if(n.mode==="tdm")for(const s of n.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=n.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=n.tick+90)}for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=n.bomber?.playerControlled===!0&&n.bomber.owner===s.id,a=Ca(n,s.id)!==null||n.tick<uh(n,s.id);r?.powerup&&!o&&!a&&d1(n,s,r.powerup)}for(const s of n.tanks){if(!s.human)continue;const r=Ca(n,s.id);if(!r)continue;const o=e[s.id]??Li();if(!s.alive||o.artilleryCancel){qa(n,s.id,null);continue}if(o.artilleryAim){const a=n.arenaHalf-(us+fo);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(f1(n,s.id,r.x,r.z),qa(n,s.id,null))}const i=n.bomber?.playerControlled===!0?n.bomber.owner:void 0;n.bomberCommand=i!==void 0?e[i]??Li():null;for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&n.tick<r.warmupUntil)continue;const o=n.brains.get(r.id),a=n.bomber?.playerControlled===!0&&n.bomber.owner===r.id,l=Ca(n,r.id)!==null||n.tick<uh(n,r.id),c=r.human?a||l?Li():e[r.id]??Li():o?Sm(n,o,r):Li();if(r.human&&c.selfDestruct&&r.selfDestructTick===null&&Va(r).drive<=0&&(r.selfDestructTick=n.tick+fm,n.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),c.deployPressed){const d=n.abilities.get(r.id);d?.id==="caltrops"?Nm(n,r):d?.id==="scanner"?Hm(n,r):d?.id==="shield"?Fm(n,r):km(n,r)}if(tm(r,c,cn,n.arenaHalf),r.cooldown=Math.max(0,r.cooldown-cn),c.fire&&r.cooldown===0&&sm(r.turret,"turret").length>0){const d=c.aimDir??au(r),f=br(r,[0,me,r.turret.size.z/2*me+.15]);n.shells.push({id:n.nextId++,owner:r.id,pos:f,dir:d,budget:hE,alive:!0,spawnedTick:n.tick});const u=n.brains.get(r.id)?.kind,h=u?ki[u].cooldown:null,m=Fy(Va(r).weapon);r.cooldown=(h?h[0]+n.rng.next()*(h[1]-h[0]):om)*m*r.stats.fireRateMul,n.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if(r1(n,t),mT(n),sT(n),kT(n),u1(n),p1(n),n.tick%600===0){for(const s of n.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){n.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}o1(n,t),_1(n);for(const s of n.tanks)s.alive&&v1(n,s);for(const s of n.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*me/2,o=s.hull.size.z*me/2,a=Math.hypot(r,o)+me,l=s.hull.size.y*me;for(const c of n.structures){if(Vm(c)||c.indestructible)continue;const d=c.grid.size.x*me/2+a,f=c.grid.size.z*me/2+a;if(Math.abs(s.x-c.x)>d||Math.abs(s.z-c.z)>f)continue;const u=s.x-c.x,h=s.z-c.z,m=Math.max(0,Math.floor((u-a)/me+c.grid.size.x/2)),_=Math.min(c.grid.size.x-1,Math.ceil((u+a)/me+c.grid.size.x/2)),g=Math.max(0,Math.floor((h-a)/me+c.grid.size.z/2)),p=Math.min(c.grid.size.z-1,Math.ceil((h+a)/me+c.grid.size.z/2)),M=[];for(let C=g;C<=p;C++)for(let P=m;P<=_;P++)for(let D=0;D<c.grid.size.y&&!(D*me>=l);D++){if(!Ft(c.grid,P,D,C))continue;const T=c.x+(P-c.grid.size.x/2+.5)*me,y=c.z+(C-c.grid.size.z/2+.5)*me,U=ll(s,[T,0,y]);Math.abs(U[0])<=r+me*.5&&Math.abs(U[2])<=o+me*.5&&M.push([P,D,C])}if(!M.length)continue;const E={g:c.grid,structure:c},v=Ka(c.grid),R=[];for(const C of M)Ft(c.grid,C[0],C[1],C[2])?.type==="ammo"?n.pendingExplosions.push({pos:Eo(E,C),radius:am,damage:lm,source:"ammo",by:s.id}):R.push(C),xr(c.grid,C[0],C[1],C[2],null);t.set(c.grid,E),Qr(n,E,R,v),s.speed*=.85}for(const c of n.fences){if(!ds(n,c)||c.owner===s.id||c.passTeam!==void 0&&s.team===c.passTeam)continue;const d=zE(c,s.x,s.z,s.hull.size.z*me/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(n.tick%30===0){for(const s of n.lavaPools)if(!(n.tick>=s.untilTick))for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-s.x,r.z-s.z)>s.radius)continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Ft(r.hull,c,l,a)&&o.push([c,l,a]);if(o.length)for(let a=0;a<EE&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];To(n,{g:r.hull,tank:r,part:"hull"},l,yE,t,null,"volcano")}}n.lavaPools=n.lavaPools.filter(s=>n.tick<s.untilTick)}h1(n,t),x1(n,t),a1(n,t),l1(n,t),c1(n),mm(n),n.mode==="tdm"&&g1(n);for(const s of n.events)s.kind==="blockDestroyed"&&s.by!==null&&Ya(n,s.by)?pu(n,s.by,Jr.block):s.kind==="kill"&&s.by!==null&&Ya(n,s.by)&&pu(n,s.by,s.what==="bomber"?Jr.bomber:Jr.missile);for(const s of n.tanks)if(s.human)for(;jT(n,s.id)>=ch(n,s.id);){const r=n.players.get(s.id);r&&r.lives++,s.id===0&&n.lives++,t1(n,s.id,ch(n,s.id)+1e4)}for(;n.rubble.length>cm;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=n.matchTicks&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const M1=5;function S1(n){const e=n.toUpperCase();let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0||42}const yA=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],y1=["missile","supertank","bomber","artillery"];function aa(n){return typeof n!="number"||!Number.isFinite(n)?0:Math.max(-1,Math.min(1,n))}function qi(n){return n===!0}function EA(n){const e=y1.includes(n.powerup)?n.powerup:void 0,t=n.artilleryAim,i=t&&Number.isFinite(t.x)&&Number.isFinite(t.z)?{x:t.x,z:t.z}:void 0,s=n.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:aa(n.throttle),turn:aa(n.turn),turretYaw:aa(n.turretYaw),gunPitch:aa(n.gunPitch),fire:qi(n.fire),firePressed:qi(n.firePressed),deploy:qi(n.deploy),deployPressed:qi(n.deployPressed),selfDestruct:qi(n.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:qi(n.artilleryFire),artilleryCancel:qi(n.artilleryCancel),aiOrder:n.aiOrder==="follow"||n.aiOrder==="capture"||n.aiOrder==="defend"?n.aiOrder:void 0,aimDir:r}}const E1=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class T1{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(c)*d,160+e()*80,Math.cos(c)*d],u=E1([f[0]-l[0],f[1]-l[1],f[2]-l[2]]),h=85+e()*35;this.shells.push({pos:l,dir:u,speed:h,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const b1=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function ld(n,e,t="cells"){const i=[],s=new Map,r=me,o=g=>(g-n.size.x/2)*r,a=g=>g*r,l=g=>(g-n.size.z/2)*r,c=(g,p,M,E)=>[o(p+g[0]),a(M+g[1]),l(E+g[2])],d=128,f=d*d*d,u=(g,p,M)=>(g*d+p)*d+M;for(let g=e.z0;g<=e.z1;g++)for(let p=e.y0;p<=e.y1;p++)for(let M=e.x0;M<=e.x1;M++)if(Ft(n,M,p,g))for(const{d:E,corners:v}of b1){if(Ft(n,M+E[0],p+E[1],g+E[2]))continue;const R=v.map(C=>c(C,M,p,g));for(const C of[0,1,2,0,2,3])i.push(...R[C]);for(let C=0;C<4;C++){const P=v[C],D=v[(C+1)%4];if(t==="silhouette"){const L=P[0]!==D[0]?0:P[1]!==D[1]?1:2,O=E[0]!==0?0:E[1]!==0?1:2,W=3-L-O,ne=[0,0,0];if(ne[W]=P[W]===1?1:-1,Ft(n,M+ne[0],p+ne[1],g+ne[2])&&!Ft(n,M+ne[0]+E[0],p+ne[1]+E[1],g+ne[2]+E[2]))continue}const T=M+P[0],y=p+P[1],U=g+P[2],F=M+D[0],Y=p+D[1],q=g+D[2],J=u(T,y,U),K=u(F,Y,q),z=J<K?J*f+K:K*f+J;s.has(z)||s.set(z,[o(T),a(y),l(U),o(F),a(Y),l(q)])}}const h=new ht;h.setAttribute("position",new at(i,3));const m=[];for(const g of s.values())m.push(...g);const _=new ht;return _.setAttribute("position",new at(m,3)),{faces:h,edges:_}}function Xm(n,e="cells"){return ld(n,{x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},e)}const eo=[200,140,90,50,30],A1=eo[0],R1=4e3;function C1(n,e){const t=eo.indexOf(n),i=t<0?0:t,s=Math.max(0,Math.min(eo.length-1,i+(e?1:-1)));return eo[s]}function w1(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),l=-(n*o+e*r)*(s/i);const c=Math.hypot(a,l),d=c>s;return d&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:d}}function hh(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function cd(n,e){return n+e}function Ai(n,e=0){return e-n}function P1(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function L1(n,e,t){return t-Math.atan2(n,e)}const Pn=58,Ym=12,ph=Ym+Pn*2+18,D1=62,mh=[16729139,16723245,13840175,12986408,12000284];function I1(n,e=255,t=!1){return"#"+(t?16723245:mh[Math.abs(n)%mh.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function U1(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function z1(n){return .35+.65*(.5+.5*Math.sin(n/120))}function k1(n,e){return n&&e>0}function N1(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{n.width=window.innerWidth,n.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(l){const c=document.createElement("div");for(c.className="alert",c.textContent=l,t.append(c),setTimeout(()=>c.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function o(l,c,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(l+Math.sin(d)*f,c-Math.cos(d)*f),e.lineTo(l+Math.sin(d+2.55)*f*.75,c-Math.cos(d+2.55)*f*.75),e.lineTo(l+Math.sin(d-2.55)*f*.75,c-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(l){const c=n.width,d=n.height;e.clearRect(0,0,c,d);const f=l.palette,u=f.hud,h=cd(l.heading,l.turretYaw);l.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",c/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",c/2,60),e.shadowBlur=0,e.textAlign="left");const m=c/2,_=Ym+Pn;e.save(),e.beginPath(),e.arc(m,_,Pn+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(m,_,Pn,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(m,_,Pn*30/l.radarRange,0,Math.PI*2),e.stroke();const g=Ai(h,h),p=hh(g,Pn);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(m,_),e.lineTo(m+p.x,_+p.y),e.stroke();const M=(z,L)=>{const O=w1(z-l.x,L-l.z,h,l.radarRange,Pn-3);return{x:m+O.x,y:_+O.y}},E=l.team===0?"#39ff6b":"#ff4433",v=l.team===0?"#ff4433":"#39ff6b";if(l.storm){e.fillStyle=u+"66";for(let z=0;z<60;z++){const L=Math.random()*Math.PI*2,O=Math.random()*Pn;e.fillRect(m+Math.sin(L)*O,_-Math.cos(L)*O,1.5,1.5)}}else{for(const z of l.bases){if(Math.hypot(z.x-l.x,z.z-l.z)>l.radarRange)continue;const L=M(z.x,z.z),O=z.team===l.team?E:v;e.fillStyle=O+"22",e.fillRect(L.x-4,L.y-4,8,8),e.strokeStyle=O+"cc",e.lineWidth=2,e.strokeRect(L.x-4,L.y-4,8,8)}for(const z of l.allies){const L=M(z.x,z.z),O=Ai(z.heading,h),W=Ai(z.heading+z.turretYaw,h);o(L.x,L.y,O,z.super?8.5:6,E),e.strokeStyle=E+"cc",e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(L.x+Math.sin(W)*11,L.y-Math.cos(W)*11),e.stroke()}if(l.known)for(const[z,L]of l.known){const O=M(L.x,L.z),W=l.tick-L.tick,ne=L.source==="gunfire"||L.source==="ping"?Math.max(0,1-W/180):1,_e=Math.floor(ne*255),Ce=l.superIds.has(z),Xe=l.contactColors.get(z),He=Xe!==void 0?`#${Xe.toString(16).padStart(6,"0")}${_e.toString(16).padStart(2,"0")}`:I1(z,_e,Ce),Z=l.tankHeadings.get(z)??L.heading,ie=l.tankTurrets.get(z)??L.turretYaw??0;o(O.x,O.y,Ai(Z,h),Ce?8.5:6,He);const Me=Ai(Z+ie,h);e.strokeStyle=He,e.beginPath(),e.moveTo(O.x,O.y),e.lineTo(O.x+Math.sin(Me)*11,O.y-Math.cos(Me)*11),e.stroke()}e.fillStyle="#35e0ff";for(const z of l.scanners){const L=M(z.x,z.z);e.beginPath(),e.moveTo(L.x,L.y-6),e.lineTo(L.x+6,L.y),e.lineTo(L.x,L.y+6),e.lineTo(L.x-6,L.y),e.closePath(),e.fill()}if(l.scanPulses.length){e.save(),e.beginPath(),e.arc(m,_,Pn,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const z of l.scanPulses){const L=M(z.x,z.z),O=Math.max(0,Math.min(1,z.progress));e.strokeStyle=`rgba(53,224,255,${(1-O).toFixed(3)})`,e.beginPath(),e.arc(L.x,L.y,5+O*26,0,Math.PI*2),e.stroke()}e.restore()}for(const z of l.mineBlips){const L=M(z.x,z.z);e.fillStyle=z.armed?f.worldCss:f.worldCss+"55",e.fillRect(L.x-2.5,L.y-2.5,5,5)}for(const z of l.caltropBlips){const L=M(z.x,z.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(L.x-3,L.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const z of l.shieldLines){const L=M(z.ax,z.az),O=M(z.bx,z.bz);e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(O.x,O.y),e.stroke()}for(const z of l.missiles){const L=M(z.x,z.z),O=(z.targeted?7+Math.sin(l.tick*.4)*2:5)*z.scale,W=z.owned?f.worldCss:"#ff4433";o(L.x,L.y,Ai(z.heading,h),O,W)}if(l.bomber&&l.bomberBlip){const z=M(l.bomber.x,l.bomber.z);o(z.x,z.y,Ai(l.bomber.heading,h),8,l.bomberRun?f.worldCss:"#ff4433")}}if(l.threatBearing){const z=l.threatBearing.angle,L=Pn-5,O=m+Math.sin(z)*L,W=_-Math.cos(z)*L,ne=Math.max(0,Math.min(1,l.threatBearing.progress)),_e=ne<.55?1:Math.max(0,(1-ne)/.45),Ce=11+Math.sin(l.now/110)*2;o(O,W,z,Ce+4,`rgba(0,0,0,${(_e*.75).toFixed(3)})`),o(O,W,z,Ce,`rgba(255,204,0,${_e.toFixed(3)})`)}o(m,_,Ai(l.heading,h),8,f.worldCss);const R=hh(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(m,_),e.lineTo(m+R.x,_+R.y),e.stroke(),e.font="13px monospace",e.textAlign="left",l.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(l.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(l.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(l.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${l.lives}`,12,52));const C=Math.floor(l.secondsLeft/60),P=Math.floor(l.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(C).padStart(2,"0")}:${String(P).padStart(2,"0")}`,m-Pn-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(l.radarRange)}M`,m-Pn-14,48),l.mode==="tdm"&&l.squadOrder&&(e.textAlign="left",e.fillStyle=E,e.fillText(`SQUAD · ${l.squadOrder==="follow"?"FOLLOW ME":l.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const D=l.mode==="tdm"?l.captures.filter(z=>z.progress>0||z.attackers>0):[];if(D.length){e.font="bold 11px monospace",e.textAlign="center";let z=ph;for(const L of D){const O=L.baseTeam===l.team,W=L.attackers>0&&L.defenders>0,ne=W?"#ffaa33":O?v:E,_e=O?W?"BASE CONTESTED":"BASE UNDER ATTACK":W?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=ne,e.fillText(`${_e} · STAGE ${Math.min(L.stage+1,3)}/3 · ${Math.round(L.progress*100)}%`,c/2,z),e.fillStyle=ne+"33",e.fillRect(c/2-120,z+5,240,5),e.fillStyle=ne,e.fillRect(c/2-120,z+5,240*L.progress,5),z+=24}e.textAlign="left"}const T=`${ph+D.length*24+8}px`;if(t.style.top!==T&&(t.style.top=T),l.alive&&!l.bomberRun){const z=c/2,L=d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(z-10,L),e.lineTo(z-4,L),e.moveTo(z+4,L),e.lineTo(z+10,L),e.moveTo(z,L-10),e.lineTo(z,L-4),e.moveTo(z,L+4),e.lineTo(z,L+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(z,L,15,-Math.PI/2,-Math.PI/2+Math.PI*2*l.cooldownFrac),e.stroke();const O=L-l.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(z-6,O),e.lineTo(z+6,O),e.stroke(),l.threatBearing){const W=Math.max(0,Math.min(1,l.threatBearing.progress)),ne=W<.55?1:Math.max(0,(1-W)/.45),_e=l.threatBearing.angle,Ce=27,Xe=z+Math.sin(_e)*Ce,He=L-Math.cos(_e)*Ce,Z=z+Math.sin(_e)*(Ce-8),ie=L-Math.cos(_e)*(Ce-8),Me=Math.cos(_e)*6,De=Math.sin(_e)*6;e.strokeStyle=`rgba(0,0,0,${(ne*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(Z+Me,ie+De),e.lineTo(Xe,He),e.lineTo(Z-Me,ie-De),e.stroke(),e.strokeStyle=`rgba(255,204,0,${ne.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(Z+Me,ie+De),e.lineTo(Xe,He),e.lineTo(Z-Me,ie-De),e.stroke()}}if(l.deathcam){const z=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const L=e.measureText(l.deathcam).width;e.fillStyle=u+"20",e.fillRect(c/2-L/2-16,z-22,L+32,32),e.fillStyle=u,e.fillText(l.deathcam,c/2,z),e.textAlign="left"}if(l.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",c/2,d*.28),l.bomberSecondsLeft!==null){const z=Math.max(0,Math.ceil(l.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=z<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${z}s`,c/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",c/2,d*.28+38),e.textAlign="left"}if(l.alive&&l.missileLocks>0){const z=d*.82,L=z1(l.now),O=U1(l.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const W=e.measureText(O).width;e.fillStyle=u+Math.floor(L*32).toString(16).padStart(2,"0"),e.fillRect(c/2-W/2-16,z-22,W+32,32),e.strokeStyle=u+Math.floor(L*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(c/2-W/2-16,z-22,W+32,32),e.fillStyle=u+Math.floor(L*255).toString(16).padStart(2,"0"),e.fillText(O,c/2,z),e.textAlign="left"}if(l.alive&&k1(l.pointDefense,l.missileLocks)){const z=.7+.3*(.5+.5*Math.sin(l.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(z*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",c/2,d*.82+30),e.textAlign="left"}const y=d*.68,U=z=>{e.font="bold 13px monospace",e.textAlign="center";const L=e.measureText(z).width;e.fillStyle=u+"18",e.fillRect(c/2-L/2-12,y-19,L+24,28),e.fillStyle=u,e.fillText(z,c/2,y),e.textAlign="left"};if(l.spectator?U(l.respawnReady?`SPECTATING ${l.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${l.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(l.spectator.secondsLeft)}s`):l.respawnReady&&U("PRESS SPACE TO RESPAWN"),l.alive&&!l.bomberRun&&l.status.drive<=0){const z=l.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==z&&(i.textContent=z),i.style.display="block"}else i.style.display="none";l.alive&&l.selfDestructSeconds!==null&&l.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`,c/2,d-96),e.textAlign="left");const Y=[["HULL",l.status.hull],["CORE",l.status.core],["DRIVE",l.status.drive],["WEAPON",l.status.weapon]],q=50,J=78,K=l.mobile?62:d-78;if(e.font="10px monospace",Y.forEach(([z,L],O)=>{const W=K+O*14;e.fillStyle=u+"cc",e.fillText(z,12,W+4),e.fillStyle=u+"22",e.fillRect(q,W-3,J,7),e.fillStyle=L<.35?u:f.worldCss,e.fillRect(q,W-3,J*L,7),e.strokeStyle=u+"77",e.strokeRect(q+.5,W-2.5,J-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(L*100)}%`,q+J+7,W+4)}),!l.mobile){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${l.streak}`,c-12,d-108);const z=[];if(l.powerups.missile&&z.push("1 MISSILE"),l.powerups.supertank&&z.push("2 SUPERTANK"),l.powerups.bomber&&z.push("3 BOMBER"),l.powerups.artillery&&z.push("4 ARTILLERY"),z.length&&(e.fillStyle="#ffaa33",e.fillText(z.join(" · "),c-12,d-94)),e.textAlign="left",l.ability){const L=l.ability.charges>0&&l.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=L?u:u+"77";const O=l.ability.charges<=0?" · EMPTY":l.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${l.ability.code} ×${l.ability.charges}${O}`,c-12,d-80),e.textAlign="left"}}l.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",c/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",l.killfeed.slice(-4).forEach((z,L)=>{const O=l.now-z.born,W=Math.max(0,1-O/6e3);e.fillStyle=u+Math.floor(W*220).toString(16).padStart(2,"0"),e.fillText(z.text,c-12,D1+L*14)}),e.textAlign="left"}return{canvas:n,selfDestructButton:i,draw:a,alert:r}}function H1(n,e){return(n?1:0)-(e?1:0)}function F1(n,e){return(n?1:0)-(e?1:0)}function gh(n,e,t,i=3.2,s=9){const o=(e===0||n!==0&&Math.sign(e)!==Math.sign(n)?s:i)*Math.max(0,Math.min(t,.1));return n+Math.max(-o,Math.min(o,e-n))}const gn=new Set;let xh=!1,_h=!1,vh=!1,Mh=!1,sr=!1,rr=!1,is=null,or=null,fl=!1;const $t={throttle:0,turn:0,turretYaw:0,gunPitch:0};let $a=!1,Za=!1,Nr=0,Hr=0;const O1=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyG","KeyH"]);function B1(n){const e=n.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||O1.has(n.code)&&(n.preventDefault(),gn.add(n.code),n.repeat||(n.code==="Space"?sr=!0:n.code==="KeyE"?rr=!0:n.code==="Digit1"?is="missile":n.code==="Digit2"?is="supertank":n.code==="Digit3"?is="bomber":n.code==="Digit4"?is="artillery":n.code==="KeyB"?fl=!0:n.code==="KeyF"?or="follow":n.code==="KeyG"?or="capture":n.code==="KeyH"&&(or="defend")))}function G1(n){gn.delete(n.code)}function V1(){gn.clear(),$t.throttle=0,$t.turn=0,$t.turretYaw=0,$t.gunPitch=0,$a=!1,Za=!1}function la(n){const e=t=>Math.max(-1,Math.min(1,t));n.throttle!==void 0&&($t.throttle=e(n.throttle)),n.turn!==void 0&&($t.turn=e(n.turn)),n.turretYaw!==void 0&&($t.turretYaw=e(n.turretYaw)),n.gunPitch!==void 0&&($t.gunPitch=e(n.gunPitch))}function ca(n,e){n==="fire"?(e&&!$a&&(sr=!0),$a=e):(e&&!Za&&(rr=!0),Za=e)}function W1(){window.addEventListener("keydown",B1),window.addEventListener("keyup",G1),window.addEventListener("blur",V1)}function X1(){fl=!0}function qm(n=1/60){const e=Li();e.throttle=(gn.has("KeyW")?1:0)-(gn.has("KeyS")?1:0),e.turn=F1(gn.has("KeyA"),gn.has("KeyD"));const t=H1(gn.has("ArrowLeft"),gn.has("ArrowRight")),i=(gn.has("ArrowUp")?1:0)-(gn.has("ArrowDown")?1:0);Nr=gh(Nr,t,n),Hr=gh(Hr,i,n),e.turretYaw=Nr,e.gunPitch=Hr,($t.throttle!==0||$t.turn!==0||$t.turretYaw!==0||$t.gunPitch!==0)&&(e.throttle=$t.throttle,e.turn=$t.turn,e.turretYaw=$t.turretYaw,e.gunPitch=$t.gunPitch,Nr=e.turretYaw,Hr=e.gunPitch);const s=gn.has("Space")||$a;s&&!xh&&(sr=!0),xh=s,e.fire=s;const r=gn.has("KeyE")||Za;r&&!_h&&(rr=!0),_h=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const l=_=>Math.abs(_)>.15?_:0,c=l(a.axes[0]??0),d=l(a.axes[1]??0),f=l(a.axes[2]??0),u=l(a.axes[3]??0),h=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,m=!!a.buttons[2]?.pressed;if(h&&!vh&&(sr=!0),m&&!Mh&&(rr=!0),vh=h,Mh=m,c||d||f||u||h||m){e.throttle=-d,e.turn=-c,e.turretYaw=-f,e.gunPitch=-u,Nr=e.turretYaw,Hr=e.gunPitch,e.fire=h,e.deploy=m;break}}return e.firePressed=sr,e.deployPressed=rr,is&&(e.powerup=is),fl&&(e.selfDestruct=!0),or&&(e.aiOrder=or),e}function ho(n){sr=!1,rr=!1,is=null,or=null,fl=!1,n&&(n.firePressed=!1,n.deployPressed=!1,n.powerup=void 0,n.selfDestruct=!1,n.aiOrder=void 0)}const Gn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class Y1{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new ht;i.setAttribute("position",new Tn(this.pos,3).setUsage(bd)),i.setAttribute("color",new Tn(this.col,3).setUsage(bd));const s=new Gu({vertexColors:!0,blending:io,depthWrite:!1,transparent:!0,fog:t});this.object=new Pp(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,l,c,d,f=.5,u=0,h=0,m=0){const _=this.cursor++%this.max*15,g=this.p;g[_]=e,g[_+1]=t,g[_+2]=i,g[_+3]=s,g[_+4]=r,g[_+5]=o,g[_+6]=a,g[_+7]=a,g[_+8]=f,g[_+9]=l,g[_+10]=c,g[_+11]=d,g[_+12]=u,g[_+13]=h,g[_+14]=m}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],l=t[s+14];o===0&&a===0&&l===0&&(o=t[s+3],a=t[s+4],l=t[s+5]);const c=Math.hypot(o,a,l)||1,d=t[s+8]/c;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*d,this.pos[r+4]=t[s+1]-a*d,this.pos[r+5]=t[s+2]-l*d;const f=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*f,this.col[r+1]=this.col[r+4]=t[s+10]*f,this.col[r+2]=this.col[r+5]=t[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const Pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class bo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const q1=new Ip(-1,1,1,-1,0,1);class K1 extends ht{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const $1=new K1;class Km{constructor(e){this._mesh=new It($1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,q1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $m extends bo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pr.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Km(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sh extends bo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Z1 extends bo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class j1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Oe);this._width=i.width,this._height=i.height,t=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $m(Pa),this.copyPass.material.blending=mi,this.clock=new Mx}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sh!==void 0&&(o instanceof Sh?i=!0:o instanceof Z1&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class J1 extends bo{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Q1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vr extends bo{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new En(r,o,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new En(r,o,{type:gi});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new En(r,o,{type:gi});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=Q1;this.highPassUniforms=pr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pr.clone(Pa.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,blending:io,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new zn,this._fsQuad=new Km(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=vr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}vr.BlurDirectionX=new Oe(1,0);vr.BlurDirectionY=new Oe(0,1);const eb={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new Oe(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function tb(n,e,t){const i=n.getDrawingBufferSize(new Oe),s=new En(i.x,i.y,{type:Xn}),r=new j1(n,s);r.addPass(new J1(e,t));const o=new vr(new Oe(i.x,i.y),.9,.5,0);r.addPass(o);const a=new $m(eb);a.uniforms.uRes.value.set(i.x,i.y),r.addPass(a);let l=new jd(i.x,i.y);return a.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:a,render(c){a.uniforms.uTime.value=c,r.render(),n.copyFramebufferToTexture(l)},resize(c,d){r.setSize(c,d);const f=n.getDrawingBufferSize(new Oe);a.uniforms.uRes.value.set(f.x,f.y),l.dispose(),l=new jd(f.x,f.y),a.uniforms.tPrev.value=l}}}const yh=1931834,Os=Math.PI*2;function nb(n){const e=(O,W)=>new bx(400,80,O,W),t=new Xu(900,32,16);t.setAttribute("color",new at(new Float32Array(t.attributes.position.count*3),3));const i=new zn({vertexColors:!0,side:sn,depthWrite:!1,depthTest:!1,fog:!1}),s=new It(t,i);s.renderOrder=-100,s.frustumCulled=!1,n.add(s);const r=(O,W)=>{const ne=t.attributes.position,_e=t.attributes.color,Ce=new qe(O),Xe=new qe(W),He=new qe;for(let Z=0;Z<ne.count;Z++){const ie=Math.max(0,Math.min(1,ne.getY(Z)/900));He.copy(Xe).lerp(Ce,Math.pow(ie,.55)),_e.setXYZ(Z,He.r,He.g,He.b)}_e.needsUpdate=!0};r(198405,726800);const o=new zn({color:593418}),a=new It(new So(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,n.add(a);const l=[],c=256;for(let O=0;O<c;O++){const W=O/c*Os,ne=14+22*Math.abs(Math.sin(W*3.1))+12*Math.abs(Math.sin(W*7.3+1.7))+6*Math.sin(W*13.7);l.push(Math.sin(W)*620,ne,Math.cos(W)*620)}new ht().setAttribute("position",new at(l,3));const f=[];for(let O=0;O<c;O++){const W=O*3,ne=(O+1)%c*3;f.push(l[W],l[W+1],l[W+2],l[ne],l[ne+1],l[ne+2])}const u=ft(yh,1.1,{fog:!1});n.add(Yt(f,u));const h=[];for(let O=0;O<c;O++){const W=O*3,ne=(O+1)%c*3;h.push(l[W],-2,l[W+2],l[ne],-2,l[ne+2],l[ne],l[ne+1],l[ne+2],l[W],-2,l[W+2],l[ne],l[ne+1],l[ne+2],l[W],l[W+1],l[W+2])}const m=new ht;m.setAttribute("position",new at(h,3));const _=new zn({color:1055251,side:tn,fog:!1}),g=new It(m,_);n.add(g);const p=.9,M=Math.sin(p)*620,E=Math.cos(p)*620,v=[[0,95],[22,64],[44,40],[64,24],[76,15]],R=10,C=[];for(const[O,W]of v)for(let ne=0;ne<R;ne++){const _e=ne/R*Os,Ce=(ne+1)/R*Os;C.push(M+Math.sin(_e)*W,O,E+Math.cos(_e)*W,M+Math.sin(Ce)*W,O,E+Math.cos(Ce)*W)}const P=[];for(let O=0;O<v.length-1;O++){const[W,ne]=v[O],[_e,Ce]=v[O+1];for(let Xe=0;Xe<R;Xe++){const He=Xe/R*Os,Z=(Xe+1)/R*Os,ie=[M+Math.sin(He)*ne,W,E+Math.cos(He)*ne],Me=[M+Math.sin(Z)*ne,W,E+Math.cos(Z)*ne],De=[M+Math.sin(Z)*Ce,_e,E+Math.cos(Z)*Ce],x=[M+Math.sin(He)*Ce,_e,E+Math.cos(He)*Ce];P.push(...ie,...Me,...De,...ie,...De,...x)}}for(let O=0;O<R;O++){const W=O/R*Os;for(let ne=0;ne<v.length-1;ne++){const[_e,Ce]=v[ne],[Xe,He]=v[ne+1];C.push(M+Math.sin(W)*Ce,_e,E+Math.cos(W)*Ce,M+Math.sin(W)*He,Xe,E+Math.cos(W)*He)}}const D=new ht;D.setAttribute("position",new at(P,3));const T=new zn({color:1445643,side:tn,fog:!1});n.add(new It(D,T));const y=ft(yh,1.2,{fog:!1});n.add(Yt(C,y));const U=new N(M,78,E),F=[],Y=-350,q=210,J=-520,K=14;for(let O=0;O<=40;O++){const W=Math.PI*.25+O/40*Math.PI*1.5;F.push(Y+Math.cos(W)*K,q+Math.sin(W)*K,J)}for(let O=40;O>=0;O--){const W=Math.PI*.25+O/40*Math.PI*1.5;F.push(Y+6+Math.cos(W)*K*.92,q+Math.sin(W)*K*.92,J)}const z=[];for(let O=0;O<F.length/3-1;O++){const W=O*3,ne=W+3;z.push(F[W],F[W+1],F[W+2],F[ne],F[ne+1],F[ne+2])}const L=ft(10485696,1.2,{fog:!1});return n.add(Yt(z,L)),{crater:U,mountainMat:u,mountainFaceMat:_,volcanoMat:y,volcanoFaceMat:T,moonMat:L,setSky:r,groundMat:o,makeGrid:e}}function ib(n){const e=[],t=[],i=me;for(const o of n){const a=o.x-i/2,l=o.x+i/2,c=0,d=i,f=o.z-i/2,u=o.z+i/2,h=[[a,c,f],[l,c,f],[l,c,u],[a,c,u],[a,d,f],[l,d,f],[l,d,u],[a,d,u]],m=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const _ of m){for(const g of[0,1,2,0,2,3])e.push(...h[_[g]]);for(let g=0;g<4;g++)t.push(...h[_[g]],...h[_[(g+1)%4]])}}const s=new ht;s.setAttribute("position",new at(e,3));const r=new ht;return r.setAttribute("position",new at(t,3)),{faces:s,edges:r}}function sb(n){const e=[],t=me/2;for(const{off:s}of n){const[r,o,a]=s,l=[[r-t,o-t,a-t],[r+t,o-t,a-t],[r+t,o-t,a+t],[r-t,o-t,a+t],[r-t,o+t,a-t],[r+t,o+t,a-t],[r+t,o+t,a+t],[r-t,o+t,a+t]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of c)e.push(...l[d],...l[f])}const i=new ht;return i.setAttribute("position",new at(e,3)),i}const qs={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,mouseAim:!1,volMaster:.8,volSfx:.8},Zm="vectorzone-settings";function rb(n){const e={...qs,...n??{}};return dy.includes(e.ability)||(e.ability=qs.ability),mr.includes(e.ability)||(e.ability=qs.ability),rd.includes(e.map)||(e.map=qs.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function ob(){try{const n=localStorage.getItem(Zm);return n?rb(JSON.parse(n)):{...qs}}catch{return{...qs}}}function ar(n){try{localStorage.setItem(Zm,JSON.stringify(n))}catch{}}function ab(n,e,t){const i=document.createElement("div");i.id="panel";const s=()=>{ar(n),t(n)},r=(T,y)=>{const U=document.createElement("label");U.className="row";const F=document.createElement("span");F.textContent=T,U.append(F,y),i.append(U)},o=document.createElement("button"),a=()=>{o.textContent=e[n.palette%e.length]};a(),o.onclick=()=>{n.palette=(n.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=n.safe,c.onchange=()=>{n.safe=c.checked,s()},r("safe mode",c);const d=document.createElement("input");d.type="range",d.min="0",d.max="2",d.step="0.1",d.value=String(n.bloom),d.oninput=()=>{n.bloom=Number(d.value),s()},r("bloom",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="1",f.step="0.1",f.value=String(n.crt),f.oninput=()=>{n.crt=Number(f.value),s()},r("crt",f);const u=document.createElement("input");u.type="checkbox",u.checked=n.shake,u.onchange=()=>{n.shake=u.checked,s()},r("shake",u);const h=document.createElement("input");h.type="range",h.min="50",h.max="90",h.step="5",h.value=String(n.fov),h.oninput=()=>{n.fov=Number(h.value),s()},r("fov",h);const m=document.createElement("input");m.type="range",m.min="0.5",m.max="1",m.step="0.25",m.value=String(n.res),m.oninput=()=>{n.res=Number(m.value),s()},r("res",m);const _=document.createElement("select");for(const T of rd){const y=document.createElement("option");y.value=T,y.textContent=Xa[T].label,_.append(y)}_.value=n.map,_.onchange=()=>{n.map=_.value,s()},r("map",_);const g=document.createElement("select");{const T=document.createElement("option");T.value="ffa",T.textContent="FFA";const y=document.createElement("option");y.value="tdm",y.textContent="TDM",g.append(T,y)}g.value=n.mode,g.onchange=()=>{n.mode=g.value,s()},r("mode",g);const p=document.createElement("select");for(const T of $u){const y=document.createElement("option");y.value=T.id,y.textContent=mr.includes(T.id)?T.label:`${T.label} (LOCKED)`,y.disabled=!mr.includes(T.id),p.append(y)}p.value=n.ability,p.onchange=()=>{n.ability=p.value,s()},r("loadout",p);const M=document.createElement("input");M.type="checkbox",M.checked=n.devMode,M.onchange=()=>{n.devMode=M.checked,s()},r("dev mode",M);const E=document.createElement("input");E.type="checkbox",E.id="setting-director",E.checked=n.director,E.onchange=()=>{n.director=E.checked,s()},r("director cam",E);const v=document.createElement("input");v.type="checkbox",v.id="setting-director-first",v.checked=n.directorFirstPerson,v.onchange=()=>{n.directorFirstPerson=v.checked,s()},r("director 1P",v);const R=document.createElement("input");R.type="checkbox",R.id="setting-ui",R.checked=n.showUi,R.onchange=()=>{n.showUi=R.checked,s()},r("ui",R);const C=document.createElement("input");C.type="checkbox",C.id="setting-mouse-aim",C.checked=n.mouseAim,C.onchange=()=>{n.mouseAim=C.checked,s()},r("mouse aim (slower)",C);const P=document.createElement("input");P.type="range",P.min="0",P.max="1",P.step="0.1",P.value=String(n.volMaster),P.oninput=()=>{n.volMaster=Number(P.value),s()},r("vol",P);const D=document.createElement("input");return D.type="range",D.min="0",D.max="1",D.step="0.1",D.value=String(n.volSfx),D.oninput=()=>{n.volSfx=Number(D.value),s()},r("sfx",D),i}function lb(n,e,t){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const d=()=>{l.classList.toggle("active",n.mode==="ffa"),c.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),d())},c.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),d())},d(),a.append(l,c),s.append(a);const f=document.createElement("div");f.className="mode-row map-row";const u=new Map,h=()=>{for(const[Q,se]of u)se.classList.toggle("active",n.map===Q)};for(const Q of rd){const se=document.createElement("button");se.type="button",se.className="mode-card",se.textContent=Xa[Q].label,se.onclick=()=>{n.map!==Q&&(n.map=Q,e(n),h())},u.set(Q,se),f.append(se)}h(),s.append(f);const m=document.createElement("div");m.className="ability-grid";const _=new Map;for(const Q of $u){const se=mr.includes(Q.id),le=document.createElement("button");le.type="button",le.className="ability-card",le.disabled=!se;const Te=document.createElement("strong");Te.textContent=se?Q.code:`${Q.code}·LOCK`;const ve=document.createElement("span");ve.textContent=Q.label;const Ie=document.createElement("small");Ie.textContent=se?Q.description:`${Q.description} Coming soon.`,le.append(Te,ve,Ie),le.onclick=()=>{if(se){n.ability=Q.id,e(n);for(const[it,xt]of _)xt.classList.toggle("selected",it===Q.id)}},_.set(Q.id,le),m.append(le)}s.append(m);const g=document.createElement("div");g.className="mp-block";const p=document.createElement("div");p.className="mp-head",p.textContent="ONLINE MULTIPLAYER · WEBRTC";const M=document.createElement("div");M.className="mp-row",M.style.gridTemplateColumns="1fr 1fr 0.7fr";const E=(Q,se,le,Te=M)=>{const ve=document.createElement("label"),Ie=document.createElement("span");Ie.textContent=Q;const it=document.createElement("input");return it.type="text",it.value=se,it.placeholder=le,it.spellcheck=!1,ve.append(Ie,it),Te.append(ve),it};let v="PILOT";try{v=localStorage.getItem("vectorzone-mp-name")||v}catch{}const R=E("JOIN CODE","","ABCDE");R.maxLength=8;const C=E("NAME",v,"PILOT"),P=document.createElement("label"),D=document.createElement("span");D.textContent="PLAYERS";const T=document.createElement("select");for(let Q=2;Q<=8;Q++){const se=document.createElement("option");se.value=String(Q),se.textContent=String(Q),T.append(se)}T.value="2",P.append(D,T),M.append(P);const y=document.createElement("div");y.className="mp-row",y.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const U=(Q,se,le)=>{const Te=document.createElement("label"),ve=document.createElement("span");ve.textContent=Q;const Ie=document.createElement("select");for(const[it,xt]of se){const w=document.createElement("option");w.value=it,w.textContent=xt,Ie.append(w)}return Ie.value=le,Te.append(ve,Ie),y.append(Te),Ie},F=U("MODE",[["ffa","FFA"],["tdm","TDM"]],"ffa"),Y=U("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),q=U("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let J="",K="",z="";try{J=localStorage.getItem("vectorzone-turn")||"",K=localStorage.getItem("vectorzone-turn-user")||"",z=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const L=document.createElement("details");L.className="mp-turn";const O=document.createElement("summary");O.textContent="TURN / RELAY (OPTIONAL)";const W=document.createElement("div");W.className="mp-row",W.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const ne=E("TURN URL",J,"turns:turn.example.com:5349?transport=tcp",W),_e=E("USER",K,"vz",W),Ce=E("PASS",z,"secret",W),Xe=document.createElement("p");Xe.className="mp-note",Xe.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",L.append(O,W,Xe);const He=document.createElement("div");He.className="mp-actions";const Z=document.createElement("button");Z.type="button",Z.className="mp-join",Z.textContent="HOST ONLINE";const ie=document.createElement("button");ie.type="button",ie.className="mp-join",ie.textContent="JOIN ONLINE";const Me=()=>C.value.trim().slice(0,24)||"PILOT",De=(Q,se)=>{const le=Me();try{localStorage.setItem("vectorzone-mp-name",le)}catch{}const Te=new URL(window.location.href);Te.search="",Te.searchParams.set("webrtc",Q),Te.searchParams.set("code",se),Te.searchParams.set("name",le),Te.searchParams.set("players",T.value),Te.searchParams.set("mode",F.value),Te.searchParams.set("map",Y.value),Te.searchParams.set("ability",q.value);const ve=ne.value.trim(),Ie=_e.value.trim(),it=Ce.value;if(ve&&Ie&&it){Te.searchParams.set("turn",ve),Te.searchParams.set("turnUser",Ie),Te.searchParams.set("turnPass",it);try{localStorage.setItem("vectorzone-turn",ve),localStorage.setItem("vectorzone-turn-user",Ie),localStorage.setItem("vectorzone-turn-pass",it)}catch{}}return Te.toString()};Z.onclick=()=>{const Q="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let se="";for(let le=0;le<5;le++)se+=Q[Math.floor(Math.random()*Q.length)];window.location.assign(De("host",se))},ie.onclick=()=>{const Q=R.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(Q.length<4){R.focus();return}window.location.assign(De("join",Q))},He.append(Z,ie);const x=document.createElement("p");x.className="mp-note",x.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",g.append(p,M,y,He,x,L),s.append(g);const I=document.createElement("p");I.className="menu-hint",I.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(I);const G=document.createElement("div");G.className="menu-footer";const A=document.createElement("span");A.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${Xa[n.map].label}`;const ae=document.createElement("button");ae.type="button",ae.id="start-match",ae.textContent="START MATCH",ae.onclick=t,G.append(A,ae),s.append(G);for(const[Q,se]of _)se.classList.toggle("selected",Q===n.ability);return i}function Cn(n,e,t){return n+(e-n)*t}function Eh(n,e,t){const i=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+i*t}function cb(n){let e;return n.kind==="turret"?(e=nm(n.id,n.team,n.x,n.z,n.heading),e.dormant=!1):n.kind==="player"?e=Xs(n.id,n.x,n.z,n.heading,n.team,!0):e=ed(n.id,n.kind,n.x,n.z,n.heading,n.team,n.human),e.spawnTick=-1e3,e}function sc(n,e){e.reset&&(n.size.x=e.reset.size[0],n.size.y=e.reset.size[1],n.size.z=e.reset.size[2],n.cells=e.reset.cells.map(t=>t?{type:t.type,hp:t.hp}:null),n.rev++)}function ub(n,e){if(e.kind==="tank"){const i=n.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){sc(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let t=n.structures.find(i=>i.id===e.id);if(!t&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};sc(i,e),t={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},n.structures.push(t);return}if(t){if(e.reset){sc(t.grid,e);return}for(const i of e.changes??[])t.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:t.grid.cells[i.index];t.grid.rev++}}function db(n,e,t={}){const i=t.previous??null,s=t.alpha??1,r=t.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;n.tick=e.tick,n.phase=e.phase,n.teamScores=[e.teamScores[0],e.teamScores[1]],n.matchWinner=e.matchWinner,n.stormUntil=e.stormUntil,n.volcano.state=e.volcanoState,n.captures=e.captures.map(u=>({...u}));const a=new Map,l=new Set;for(const u of e.tanks){l.add(u.id),a.set(u.id,u.kind);let h=n.tanks.find(M=>M.id===u.id);const m=h?h.mpKind:void 0,_=h!==void 0&&!h.alive&&u.alive;if(!h||m!==u.kind||_){h=cb(u),h.mpKind=u.kind,!u.human&&u.kind!=="player"&&n.brains.set(u.id,cl(u.kind));const M=n.tanks.findIndex(E=>E.id===u.id);M>=0?n.tanks[M]=h:n.tanks.push(h)}const g=o?.get(u.id),p=g&&g.alive&&u.alive&&u.id!==r?s:1;h.x=g?Cn(g.x,u.x,p):u.x,h.z=g?Cn(g.z,u.z,p):u.z,h.heading=g?Eh(g.heading,u.heading,p):u.heading,h.speed=u.speed,h.turretYaw=g?Eh(g.turretYaw,u.turretYaw,p):u.turretYaw,h.gunPitch=g?Cn(g.gunPitch,u.gunPitch,p):u.gunPitch,h.alive=u.alive}n.tanks=n.tanks.filter(u=>l.has(u.id));const c=i?new Map(i.missiles.map(u=>[u.id,u])):null;n.missiles=e.missiles.map(u=>{const h=c?.get(u.id),m=h?Cn(h.x,u.x,s):u.x,_=h?Cn(h.y,u.y,s):u.y,g=h?Cn(h.z,u.z,s):u.z;return{id:u.id,pos:[m,_,g],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;n.shells=e.shells.map(u=>{const h=d?.get(u.id);return{id:u.id,owner:u.owner,pos:h?[Cn(h.x,u.x,s),Cn(h.y,u.y,s),Cn(h.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(n.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(n.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),n.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),n.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),n.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),n.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;n.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[Cn(f.x,e.bomber.x,s),Cn(f.y,e.bomber.y,s),Cn(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,n.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?n.abilities.set(u.id,{...u.ability}):n.abilities.delete(u.id);for(const u of e.gridDeltas)ub(n,u);n.events=e.events,mm(n);for(const u of e.players)u.threat?n.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):n.threats.delete(u.id),u.lastHitSource?n.lastHitSource.set(u.id,u.lastHitSource):n.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class TA{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const t=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=t,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==M1){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,t=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:t}}sendCommand(e){if(!this.connected)return;const t=this.pendingCommand,i={...e,firePressed:e.firePressed||t?.firePressed===!0,deployPressed:e.deployPressed||t?.deployPressed===!0,selfDestruct:e.selfDestruct||t?.selfDestruct===!0,artilleryFire:e.artilleryFire||t?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||t?.artilleryCancel===!0,powerup:e.powerup??t?.powerup,aiOrder:e.aiOrder??t?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function Th(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function fb(n){const e=Va(n);return{hull:Th(In(n.hull,"hull")+In(n.turret,"hull"),n.maxHp.hull),core:Th(In(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function jm(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function hb(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function pb(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function mb(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function gb(n){return n<5?(1-n/5)*.18:0}const xb=900,_b=1400,vb=2200;function Mb(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="artillery"?"ARTILLERY":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.source==="drone"?"BASE DRONE":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function Sb(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function yb(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?xb:vb))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=_b))return{...n,stage:"spectator",startedAt:e};return n}const ud=3800939,lt=new ly({antialias:!0});lt.setPixelRatio(Math.min(window.devicePixelRatio,2));lt.setSize(window.innerWidth,window.innerHeight);lt.info.autoReset=!1;document.body.appendChild(lt.domElement);const Je=new lx;Je.background=new qe(0);Je.fog=new Bu(0,60,260);const Yr=Je.fog,Ke=new Dn(60,window.innerWidth/window.innerHeight,.1,2e3),to=document.getElementById("stats"),dd=new zn({color:0,side:tn}),po=ft(ud,2.4),La=ft(3800939,2.4),Fr=ft(16729139,2.4),Eb=ft(1534772,2.2),Tb=ft(8002070,2.2),Jm=ft(ud,1.4),Qm=ft(ud,1.8),bb=ft(16755251,2.6,{fog:!1}),Ab=new zn({color:16739115,fog:!1,depthWrite:!1}),Rb=ft(16729139,1.8),Cb=ft(3531007,1.8),Le=ob(),At=new URLSearchParams(window.location.search),Ht=At.get("demo")==="1"||At.get("ai")==="1",wb=Math.max(1,Math.min(10,Number(At.get("minutes")??5)||5)),Pb=Math.round(wb*60*Cm),Lb=At.get("seed")?Math.abs(Math.floor(Number(At.get("seed"))||0))>>>0:11827170,Db=At.get("map")==="maze"?"maze":At.get("map")==="battleground"?"battleground":"classic",Ib=At.get("mode")==="tdm"?"tdm":"ffa";Ht&&(Le.map=Db,Le.mode=Ib,Le.ability="mines",Le.director=!0,Le.directorFirstPerson=!1);const si=At.get("webrtc"),Vn=(At.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),e0=!Ht&&(si==="host"||si==="join")&&Vn.length>=4,mo=Vn||"LOBBY",ss=At.get("mode")==="tdm"?"tdm":"ffa",rs=Math.max(2,Math.min(8,Number(At.get("players")??2)||2)),os=At.get("map")==="maze"?"maze":At.get("map")==="battleground"?"battleground":"classic",ua=At.get("ability"),as=ua==="scanner"||ua==="shield"||ua==="caltrops"?ua:"mines",bh=(At.get("turn")??"").split(",").map(n=>n.trim()).filter(Boolean),Ah=At.get("turnUser")??"",Rh=At.get("turnPass")??"",Ub=bh.length&&Ah&&Rh?{urls:bh,username:Ah,credential:Rh}:void 0,t0=At.get("seed")?Math.abs(Math.floor(Number(At.get("seed"))||0))>>>0:S1(Vn||mo),zb=(At.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),kb=(()=>{try{const n="vectorzone-peer-token";let e=sessionStorage.getItem(n);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(n,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),k=e0?nc(t0,os,as,ss,{humanCount:rs,ffaEdgeSpawns:ss==="ffa"}):Ht?nc(Lb,Le.map,Le.ability,Le.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:Pb}):nc(11827170,Le.map,Le.ability,Le.mode,{denseForest:Le.map==="classic",ffaEdgeSpawns:!0});if(Ht&&Le.mode==="ffa"){k.lives=999;const n=k.players.get(0);n&&(n.lives=999)}const Ch=Ht?cl("slow"):null;let oe=k.tanks[0],$e=0,rt=null,wn=null,ji=null,Jn=null,en=null,Da=!1,Ln=new Map,kt=null,qr=0,wh=-1,ja=null,gu=!1;const Gs=new Map;function xu(n){return br(n,[0,me,n.turret.size.z/2*me+.15])}function Nb(){if(!ja)return null;const n=xu(oe),e={...oe,...ja},t=xu(e);return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}let Ph="",lr=null,fs="",Or="",mn=null,Sn=null,_u=null,Br=null,Lh=0,rc=!1;function vu(n){kt={x:n.x,z:n.z,heading:n.heading,speed:n.speed,turretYaw:n.turretYaw,gunPitch:n.gunPitch},qr=0}function Mu(n,e){return Math.atan2(Math.sin(n-e),Math.cos(n-e))}function Hb(n,e){if(!e.alive){vu(e);return}const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=Mu(e.heading,n.heading),o=Mu(e.turretYaw,n.turretYaw),a=e.gunPitch-n.gunPitch;if(s>5||Math.abs(r)>1.2){vu(e);return}(s>.6||Math.abs(r)>.3)&&(n.x+=t*.35,n.z+=i*.35,n.heading+=r*.35,n.speed+=(e.speed-n.speed)*.35),Math.abs(o)>.25&&(n.turretYaw+=o*.35),Math.abs(a)>.15&&(n.gunPitch+=a*.35)}function n0(){if(!Jn)return;if(gu){Jn.textContent="RECONNECTING…";return}if(!ji){Jn.textContent="CONNECTING…";return}if(ji.countdownEndsAt){const t=Math.max(0,ji.countdownEndsAt-Date.now());Jn.textContent=t>0?`STARTING IN ${(t/1e3).toFixed(1)}S`:"STARTING…";return}const n=ji.players.length;if(n<2){Jn.textContent="WAITING FOR PLAYERS";return}const e=ji.ready.length;Jn.textContent=e<n?`${e} / ${n} READY`:"READY"}async function Fb(){const n=`webrtc|${Vn}|${rs}|${os}|${as}`;if(Ph===n&&lr){mn&&(mn.src=lr);return}if(Or!==n){Or=n,mn&&(mn.classList.add("mp-qr-loading"),mn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Vn),e.searchParams.set("players",String(rs)),e.searchParams.set("mode",ss),e.searchParams.set("map",os),e.searchParams.set("ability",as);for(const s of["turn","turnUser","turnPass","relay"]){const r=At.get(s);r&&e.searchParams.set(s,r)}fs=e.toString(),_u&&(_u.value=fs);const{renderJoinQr:t}=await rp(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=t(fs);if(Or!==n)return;Ph=n,lr=i,mn&&(mn.src=i,mn.alt=`JOIN ${Vn}`,mn.classList.remove("mp-qr-loading")),Sn&&(Sn.textContent=`SCAN TO JOIN · ${Vn}`)}catch{Sn&&(Sn.textContent="QR UNAVAILABLE"),mn&&(mn.classList.remove("mp-qr-loading"),mn.alt="QR UNAVAILABLE")}finally{Or===n&&(Or="")}}}async function Ob(){if(!lr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(lr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),Sn&&(Sn.textContent="QR IMAGE COPIED");return}}catch{}const n=document.createElement("a");n.href=lr,n.download=`vectorzone-${mo}.png`,n.click(),Sn&&(Sn.textContent="QR IMAGE DOWNLOADED")}async function Bb(){if(fs)try{await navigator.clipboard.writeText(fs),Sn&&(Sn.textContent="JOIN LINK COPIED")}catch{Sn&&(Sn.textContent=fs)}}function Gb(){if(!en)return;const n=[...Ln.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);en.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${mo}`;const t=document.createElement("div");t.className="mp-score-head",t.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of n){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===$e?`${s.name} (YOU)`:s.name;const l=document.createElement("span");l.textContent=String(s.score).padStart(6,"0");const c=document.createElement("span");c.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,l,c,d,f),i.append(r)}en.append(e,t,i)}let Dh=new Map,jn=null,Ih=null,ut=null,Ia=null;function Ks(n,e=po,t="silhouette"){const i=Xm(n,t),s=new It(i.faces,dd),r=jr(i.edges,e),o=new es;return o.add(s,r),{group:o,mesh:s,lines:r,rev:n.rev,grid:n,edgeStyle:t}}const hs=[];function da(n,e,t=""){if(n.rev===e.rev&&n.grid===e)return;const i=performance.now(),s=Xm(e,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Ku(n.lines,s.edges),n.rev=e.rev,n.grid=e,hl++,hs.push({label:t,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),hs.length>300&&hs.shift()}function Vb(n){const e={x0:0,y0:0,z0:0,x1:n.x-1,y1:n.y-1,z1:n.z-1},t=Math.max(n.x,n.y,n.z);if(t<24)return[e];const i=Math.floor(t/2),s={...e},r={...e};return n.x===t?(s.x1=i-1,r.x0=i):n.y===t?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function i0(n,e){let t=2166136261,i=!1;const s=n.size.x,r=n.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const l=a*s+o*s*r;for(let c=e.x0;c<=e.x1;c++){const d=l+c;n.cells[d]&&(i=!0,t=Math.imul(t^d+1,16777619))}}return{sig:t|0,hasCells:i}}function Wb(n,e,t,i){const s=ld(n,e,i),r=new It(s.faces,dd),o=jr(s.edges,t),a=new es;a.add(r,o);const l=i0(n,e);return a.visible=l.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:l.sig,edgeStyle:i}}function s0(n,e,t=!1,i="cells"){const s=new es,r={x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},o=(t?[r]:Vb(n.size)).map(a=>{const l=Wb(n,a,e,i);return s.add(l.group),l});return{group:s,chunks:o,rev:n.rev,grid:n}}function Xb(n,e,t){hl++,hs.push({label:n,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-t,t}),hs.length>300&&hs.shift()}function Yb(n,e,t){const i=performance.now(),s=ld(e,n.bounds,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Ku(n.lines,s.edges),Xb(t,n.bounds,i)}function qb(n,e,t){if(!(n.rev===e.rev&&n.grid===e)){for(const i of n.chunks){const s=i0(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(i.sig=s.sig,Yb(i,e,t))}n.rev=e.rev,n.grid=e}}const Ja=k.mode==="tdm"?La:po,$s=Ks(oe.hull,Ja),an=Ks(oe.turret,Ja),Uh=new Map;function zh(n){let e=Uh.get(n);return e||(e=ft(n,2.4),Uh.set(n,e)),e}an.group.position.set(oe.turretPivot.x,oe.turretPivot.y,oe.turretPivot.z);an.group.rotation.order="YXZ";$s.group.add(an.group);Je.add($s.group);let hl=0;const Su=new Map,r0=n=>n==="depot"?Rb:n==="scan"||n==="beacon"?Cb:Jm,o0=n=>n==="rocks"?"cells":"silhouette";for(const n of k.structures){const e=s0(n.grid,r0(n.kind),n.indestructible===!0,o0(n.kind));e.group.position.set(n.x,0,n.z),Je.add(e.group),Su.set(n.id,e)}const a0=new zn({color:0,side:tn}),fd=ft(1931834,1);let Qa=new It(new ht,a0),el=Yt(new Float32Array(6),fd);Qa.frustumCulled=!1;el.frustumCulled=!1;Je.add(Qa,el);let kh=-1;const fa=new Map,Nh=ft(3800939,1.4,{transparent:!0,opacity:.4}),Hh=ft(16755251,2),Kb=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),ha=new Map,oc=new Map,Fh=ft(3800939,1.2,{transparent:!0,opacity:.6}),Oh=ft(3531007,1.5,{transparent:!0,opacity:.55}),l0=ft(16726831,3.6,{transparent:!0,opacity:.8}),c0=new zn({color:16726831,transparent:!0,opacity:.12,side:tn,depthWrite:!1,fog:!1}),yu=Yt(new Float32Array(6),l0),Zs=new It(new ht,c0);Zs.frustumCulled=!1;Je.add(yu,Zs);let Bh="",ac=0;const u0=ft(16758861,2,{transparent:!0,opacity:.85,fog:!1}),d0=new zn({color:16758861,transparent:!0,opacity:.02,side:tn,depthWrite:!1,fog:!1}),Eu=Yt(new Float32Array(6),u0),js=new It(new ht,d0);js.frustumCulled=!1;Je.add(Eu,js);let Gh="";const Vh=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},$b=ft(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),Zb=ft(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),jb=ft(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),Jb=ft(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of k.bases){const e=[];for(const r of n.stages){const o=r.radius;for(let a=0;a<48;a++){const l=a/48*Math.PI*2,c=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o,r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o)}}const t=n.stages[n.stages.length-1];e.push(t.x,.08,t.z,t.x,12,t.z),e.push(t.x-1,12,t.z,t.x+1,12,t.z),e.push(t.x,12,t.z-1,t.x,12,t.z+1),Je.add(Yt(new Float32Array(e),n.team===0?$b:Zb));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),Je.add(Yt(new Float32Array(i),n.team===0?jb:Jb))}let pn=0;const Ri=new Float32Array(432),f0=ft(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),tl=Yt(Ri,f0);tl.visible=!1;Je.add(tl);let lc=0;const Kr=new Map,pa=new Map,ma=new Map,Qb=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let di=null;const eA=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),tA=ft(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),Js=Yt(eA,tA);Js.visible=!1;Je.add(Js);const nA=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),iA=ft(16755251,2.2,{fog:!1}),ga=new Map,sA=us+fo,rA=340,oA=(()=>{const n=[],e=(t,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=(o+1)/r*Math.PI*2;n.push(t+Math.sin(a)*s,0,i+Math.cos(a)*s,t+Math.sin(l)*s,0,i+Math.cos(l)*s)}};e(0,0,sA,48);for(let t=0;t<4;t++){const i=t/4*Math.PI*2;e(Math.sin(i)*us,Math.cos(i)*us,fo,20)}return n.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(n)})(),h0=ft(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),Qs=Yt(oA,h0);Qs.visible=!1;Je.add(Qs);const Fn={x:0,y:0,has:!1,click:!1,cancel:!1};lt.domElement.addEventListener("pointermove",n=>{Fn.x=n.clientX/window.innerWidth*2-1,Fn.y=-(n.clientY/window.innerHeight)*2+1,Fn.has=!0});lt.domElement.addEventListener("pointerdown",n=>{n.button===0&&(Fn.click=!0)});window.addEventListener("keydown",n=>{n.code==="Escape"&&(Fn.cancel=!0)});let cc=!1;const Wh=new Sx,Xh=new Oe,aA=new wi(new N(0,1,0),0),uc=new N;let go=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(go=!go)});const Yh=new Float32Array(4096),nl=Yt(new Float32Array(6),ft(16729139,1,{transparent:!0,opacity:.7}));nl.visible=!1;Je.add(nl);const p0=ft(1931834,.9,{transparent:!0,opacity:.5}),zt=new Float32Array(18),Ua=Yt(zt,p0);Je.add(Ua);const yt=N1();yt.selfDestructButton.addEventListener("click",X1);let qh=-1e9;const Bs=[];let Kh=!1;const Ci=[],$h=Math.ceil(R1/1e3*60);function m0(){if(!oe.alive)return null;const n=k.threats.get($e);if(!n||n.from===$e)return null;const e=k.tick-n.tick;if(e<0||e>$h)return null;const t=k.lastHitSource.get($e);if(t!=="shell"&&t!=="missile"&&t!=="bomb")return null;const i=k.tanks.find(a=>a.id===n.from),s=k.awareness.get($e)?.get(n.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:L1(r-oe.x,o-oe.z,cd(oe.heading,oe.turretYaw)),progress:e/$h}}const g0="vectorzone-scores";function lA(){try{return JSON.parse(localStorage.getItem(g0)??"[]")}catch{return[]}}function cA(){const n=Gn[Le.palette%Gn.length],e=document.createElement("div");if(e.id="gameover",rt&&k.mode==="tdm"){const r=k.teamScores[0],o=k.teamScores[1],a=k.matchWinner!==null,l=a?k.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=document.createElement("h1");c.textContent=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(c,d),si==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>rt?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(rt){const r=[...Ln.values()].sort((c,d)=>d.score-c.score||d.kills-c.kills||c.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),l=document.createElement("tr");for(const c of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=c,l.append(d)}a.append(l);for(const c of r){const d=document.createElement("tr");c.id===$e&&(d.className="me");const f=document.createElement("td");f.textContent=c.id===$e?`${c.name} (YOU)`:c.name;const u=document.createElement("td");u.textContent=String(c.score).padStart(6,"0");const h=document.createElement("td");h.textContent=`${c.kills} / ${c.deaths}`;const m=document.createElement("td");m.textContent=c.streak>0?`x${c.streak}`:"—",d.append(f,u,h,m),a.append(d)}if(e.append(a),si==="host"){const c=document.createElement("button");c.type="button",c.textContent="REMATCH",c.onclick=()=>rt?.rematch(),e.append(c)}else{const c=document.createElement("p");c.className="hint",c.textContent="WAITING FOR HOST TO REMATCH",e.append(c)}document.body.append(e);return}if(k.mode==="tdm"){const r=k.teamScores[0],o=k.teamScores[1],a=k.matchWinner!==null,l=a?k.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=lA();t.push({score:k.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem(g0,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=k.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(k.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===k.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code!=="KeyR"||k.phase!=="over"||(rt?si==="host"&&rt.rematch():location.reload())});function uA(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new ht;return e.setAttribute("position",new at(n,3)),e}const x0=new Wu(.28,1.4,4);x0.rotateX(Math.PI/2);function dA(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new px(n);return t.colorSpace=Mn,t}const fA=new Rp({map:dA(),transparent:!0,fog:!1,depthWrite:!1,blending:io});function hA(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new ht;return e.setAttribute("position",new at(n,3)),e}const xa=new N(0,oe.turret.size.y*me+.25,-.9),Zh=new xs().setFromAxisAngle(new N(0,1,0),Math.PI);W1();const Ni=document.createElement("div");Ni.id="touch-controls";Ni.hidden=!0;const Tu=At.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,_0=[];let bu=null;const jh=n=>{const e=document.createElement("div");e.className=`touch-stick touch-${n}`;const t=document.createElement("div");t.className="touch-knob",e.append(t);let i=!1,s=-1;const r=l=>{const c=e.getBoundingClientRect(),d=Math.max(1,c.width/2);let f=(l.clientX-(c.left+d))/d,u=(l.clientY-(c.top+d))/d;const h=Math.hypot(f,u);h>1&&(f/=h,u/=h);const m=.12;f=Math.abs(f)<m?0:f,u=Math.abs(u)<m?0:u,t.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,la(n==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,t.style.transform="translate(0, 0)",la(n==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),i=!0,s=l.pointerId;try{e.setPointerCapture(l.pointerId)}catch{}r(l)}),e.addEventListener("pointermove",l=>{!i||l.pointerId!==s||(l.preventDefault(),r(l))});const a=l=>{l.pointerId===s&&(l.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},Au=(n,e,t,i)=>{const s=document.createElement("button");s.type="button",s.textContent=n,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}t()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},Gr=(n,e,t="")=>Au(n,t,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(Tu){document.body.classList.add("touch");const n=jh("drive"),e=jh("aim"),t=document.createElement("div");t.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let h=1;h<=4;h++){const m=Gr(i[h-1],`Digit${h}`,"touch-power");m.title=`${h}: ${i[h-1]}`,_0.push(m),t.append(m)}const s=document.createElement("div");s.className="touch-cluster",s.append(t,n);const r=Au("FIRE","touch-fire",()=>ca("fire",!0),()=>ca("fire",!1)),o=Au("DEPLOY","touch-deploy",()=>ca("deploy",!0),()=>ca("deploy",!1));bu=o;const a=Gr("VIEW","KeyC","touch-view"),l=document.createElement("div");l.className="touch-action-row",l.append(o,a);const c=document.createElement("button");c.type="button",c.className="touch-fullscreen",c.textContent="⛶",c.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(c.textContent="HOME",c.title="Add to Home Screen for fullscreen",c.onclick=()=>yt.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):c.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const d=document.createElement("div");d.className="touch-orders",d.hidden=k.mode!=="tdm",d.append(Gr("FOLLOW","KeyF","touch-order"),Gr("CAPTURE","KeyG","touch-order"),Gr("DEFEND","KeyH","touch-order"));const f=document.createElement("div");f.className="touch-cluster",f.append(c,l,r,e),Ni.append(s,d,f),document.body.append(Ni);const u=document.createElement("div");u.id="rotate-hint",u.textContent="ROTATE TO LANDSCAPE",document.body.append(u)}const vn=nb(Je);let Vs=vn.makeGrid(Gn[0].gridCenter,Gn[0].grid);Je.add(Vs);const Lt=new Y1(1024,!1);Je.add(Lt.object);let dc=0;const ei=tb(lt,Je,Ke),Re={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},za=new T1;let Jh=Le.map,Qh=Le.mode,ep=Le.ability,Dt=!1,tp=null;function hd(n){if(n.map!==Jh){Jh=n.map,ar(n),location.reload();return}if(n.mode!==Qh){Qh=n.mode,ar(n),location.reload();return}if(n.ability!==ep){ep=n.ability,!Dt&&mr.includes(n.ability)&&k.abilities.set(0,gr(n.ability)),ar(n);return}const e=Gn[n.palette%Gn.length];Ke.fov=n.fov,Ke.updateProjectionMatrix(),lt.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),lt.setSize(window.innerWidth,window.innerHeight),ei.resize(window.innerWidth,window.innerHeight),Vp(window.innerWidth,window.innerHeight),po.color.setHex(e.world),Jm.color.setHex(e.world),Qm.color.setHex(e.world),fd.color.setHex(e.rubble),p0.color.setHex(e.dim),vn.mountainMat.color.setHex(e.dim),vn.volcanoMat.color.setHex(e.dim),vn.moonMat.color.setHex(e.moon),vn.setSky(e.skyTop,e.skyHorizon),vn.groundMat.color.setHex(e.ground),vn.mountainFaceMat.color.setHex(e.mountain),vn.volcanoFaceMat.color.setHex(e.volcano),Yr.color.setHex(e.skyHorizon),Je.background.setHex(e.skyTop),Je.remove(Vs),Vs.geometry.dispose(),Vs.material.dispose(),Vs=vn.makeGrid(e.gridCenter,e.grid),Je.add(Vs);const t=new qe(e.world);Re.tracer=[t.r*.7+.2,t.g*.7+.2,t.b*.7+.2],Re.spark=[t.r*.4,t.g*.9,t.b*.5],Re.hazard=e.hazard,Re.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const i=new qe(e.dim);Re.smoke=[i.r*.6,i.g*.6,i.b*.6],to.style.color=e.hud,to.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,ei.bloom.strength=n.bloom;const s=ei.crt.uniforms;s.uScan.value=.3*n.crt,s.uVignette.value=.6*n.crt,s.uBarrel.value=.06*n.crt,s.uPersist.value=n.safe?0:.55*n.crt,s.uRoll.value=n.safe?0:.15*n.crt,s.uSafe.value=n.safe?1:0,dd.visible=!n.wireframe,a0.visible=!n.wireframe,!n.mouseAim&&!(Ht&&n.director&&!n.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),to.style.display=n.showUi&&n.devMode?"":"none",go=n.devMode,v0()}const Mr=document.createElement("button");Mr.id="options-toggle";Mr.textContent="OPTIONS";const il=ab(Le,Gn.map(n=>n.label),hd);Mr.onclick=()=>il.classList.toggle("open");document.body.append(Mr,il);hd(Le);let xo=!1,Ru=!1;const tt={active:!1,pos:new N,yaw:0,pitch:0,keys:new Set,dragging:!1},pA=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let sl=0,_o=0,ka=!1;const np=.0022,_a=.6;function mA(){tt.active=!0,tt.pos.copy(Ke.position);const n=new Yn().setFromQuaternion(Ke.quaternion,"YXZ");tt.yaw=n.y,tt.pitch=n.x}function gA(n){tt.active||mA();const e=(tt.keys.has("ShiftLeft")||tt.keys.has("ShiftRight")?70:22)*n,t=new xs().setFromEuler(new Yn(tt.pitch,tt.yaw,0,"YXZ")),i=new N(0,0,-1).applyQuaternion(t);i.y=0,i.lengthSq()<1e-4&&i.set(0,0,-1).applyAxisAngle(new N(0,1,0),tt.yaw),i.normalize();const s=new N(1,0,0).applyAxisAngle(new N(0,1,0),tt.yaw);tt.keys.has("KeyW")&&tt.pos.addScaledVector(i,e),tt.keys.has("KeyS")&&tt.pos.addScaledVector(i,-e),tt.keys.has("KeyD")&&tt.pos.addScaledVector(s,e),tt.keys.has("KeyA")&&tt.pos.addScaledVector(s,-e),tt.keys.has("KeyE")&&(tt.pos.y+=e),tt.keys.has("KeyQ")&&(tt.pos.y-=e),Ke.position.copy(tt.pos),Ke.quaternion.copy(t)}function v0(){const n=Le.showUi;yt.canvas&&(yt.canvas.style.display=n?"":"none");const e=document.getElementById("alerts");e&&(e.style.display=n?"":"none"),yt.selfDestructButton&&(yt.selfDestructButton.style.display=n?"":"none"),typeof Mr<"u"&&(Mr.style.display=n?"":"none"),typeof il<"u"&&!n&&il.classList.remove("open"),typeof Ni<"u"&&(Ni.hidden=!n||!Dt||k.phase==="over"),to.style.display=n&&Le.devMode?"":"none"}function M0(){const n=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),t=document.getElementById("setting-ui");n&&(n.checked=Le.director),e&&(e.checked=Le.directorFirstPerson),t&&(t.checked=Le.showUi)}function xA(){Le.showUi=!Le.showUi,ar(Le),M0(),v0()}function _A(){!Ht||!Le.director||(Le.directorFirstPerson=!Le.directorFirstPerson,ar(Le),M0(),Le.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function vA(n){const t=n.target?.tagName;return t==="INPUT"||t==="SELECT"||t==="TEXTAREA"}window.addEventListener("keydown",n=>{if(!vA(n)){if(n.code==="KeyU"){xA();return}if(n.code==="KeyV"){_A();return}Ht&&Le.director&&!Le.directorFirstPerson&&pA.has(n.code)&&(tt.keys.add(n.code),n.preventDefault())}});window.addEventListener("keyup",n=>{tt.keys.delete(n.code)});window.addEventListener("blur",()=>tt.keys.clear());lt.domElement.addEventListener("click",()=>{if(Ht){if(!Le.director||Le.directorFirstPerson)return;lt.domElement.requestPointerLock?.();return}!Le.mouseAim||!Dt||k.artilleryAim!==null||k.bomber?.playerControlled||lt.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===lt.domElement&&(sl=oe.heading+oe.turretYaw,_o=oe.gunPitch,ka=!0)});document.addEventListener("mousemove",n=>{!Le.mouseAim||Ht||document.pointerLockElement===lt.domElement&&(sl-=n.movementX*np,_o=Math.max(Zp,Math.min(jp,_o-n.movementY*np)))});lt.domElement.addEventListener("pointerdown",n=>{if(!(!Ht||!Le.director||Le.directorFirstPerson)){tt.dragging=!0;try{lt.domElement.setPointerCapture(n.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{tt.dragging=!1});lt.domElement.addEventListener("pointermove",n=>{if(!Ht||!Le.director||Le.directorFirstPerson||!tt.dragging||document.pointerLockElement===lt.domElement)return;const e=.0025;tt.yaw-=n.movementX*e,tt.pitch=Math.max(-1.5,Math.min(1.5,tt.pitch-n.movementY*e))});document.addEventListener("mousemove",n=>{if(!Ht||!Le.director||Le.directorFirstPerson||document.pointerLockElement!==lt.domElement)return;const e=.0022;tt.yaw-=n.movementX*e,tt.pitch=Math.max(-1.5,Math.min(1.5,tt.pitch-n.movementY*e))});const S0="vectorzone-radar-range";let ls=A1;try{const n=Number(localStorage.getItem(S0));eo.some(e=>e===n)&&(ls=n)}catch{}function Cu(n){const e=C1(ls,n);if(e!==ls){ls=e;try{localStorage.setItem(S0,String(ls))}catch{}}}window.addEventListener("wheel",n=>{!Dt||n.ctrlKey||n.metaKey||n.deltaY===0||(n.preventDefault(),Cu(n.deltaY<0))},{passive:!1});window.addEventListener("keydown",n=>{Dt&&(n.code==="BracketLeft"?Cu(!1):n.code==="BracketRight"&&Cu(!0))});window.addEventListener("keydown",n=>{n.code==="KeyC"&&(k.bomber?.playerControlled?Ru=!Ru:xo=!xo),!oe.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(jn=hb(jm(k.tanks,$e),jn,n.code==="ArrowRight"?1:-1))});function fc(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;Lt.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Re.scorch[0],Re.scorch[1],Re.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const Na={cam:null},y0=4e3,no=[];function MA(n){no.push(n),no.length>y0&&no.shift()}const SA={samples:no,limit:y0,reset:()=>{no.length=0}};window.__vz={world:k,renderer:lt,debug:Na,perf:SA,hud:yt,get radarRange(){return ls},get threatBearing(){return m0()},get killfeed(){return Ci},get mpShellOffsets(){return Gs},get mpPrediction(){return kt},get mpAuthTank(){return ja},get chase(){return xo},get mpSession(){return rt},get mpPlayers(){return Ln},get enemyBodies(){return Kr},get rebuildLog(){return hs},aa:za,camera:Ke,turretObj:an.group,step:(n,e)=>{for(let t=0;t<e;t++)Wm(k,n)},get rebuilds(){return hl},get spectatorId(){return jn},get deathStage(){return ut?.stage??null},get deathLabel(){return Ia},post:ei,scene:Je,command:qm,sample:n=>{const t=lt.getDrawingBufferSize(new Oe),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){ei.composer.renderToScreen=!1,ei.composer.render();const a=new Uint8Array(9216*4);return lt.readRenderTargetPixels(ei.composer.readBuffer,i,s,96,96,a),ei.composer.renderToScreen=!0,ip(a,96)}const r=new En(t.x,t.y,{type:Xn});lt.setRenderTarget(r),lt.render(Je,Ke);const o=new Uint8Array(9216*4);return lt.readRenderTargetPixels(r,i,s,96,96,o),lt.setRenderTarget(null),r.dispose(),ip(o,96)}};function ip(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,d=n[c]+n[c+1]+n[c+2];s[a]+=d,d>60&&(t++,i[0]+=n[c],i[1]+=n[c+1],i[2]+=n[c+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let Di=0,vo=performance.now(),hc=0,va=0,sp=0;const wu=lb(Le,hd,()=>{Dt=!0,ho(),Di=0,vo=performance.now(),wu.remove()});if(Ht)Dt=!0,ho(),Di=0,vo=performance.now(),wu.remove();else if(!e0)document.body.append(wu);else{const n=document.createElement("div");n.id="mp-connect",n.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(n),en=document.createElement("div"),en.id="mp-scoreboard",en.hidden=!0,document.body.append(en),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),Da=!0,en&&(en.hidden=!Dt))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),Da=!1,en&&(en.hidden=!0))}),window.addEventListener("blur",()=>{Da=!1,en&&(en.hidden=!0)});const e=(i,s="")=>{ji=i,n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${mo}`;const a=document.createElement("p");a.className="mp-lobby-sub";const l=i?.mode??ss,c=i?.map??os,d=i?.ability??as,f=i?.capacity??rs;a.textContent=`${f} PLAYER ${l.toUpperCase()} · ${c.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const g of i.players){const p=document.createElement("li"),M=document.createElement("i");M.style.background=`#${g.color.toString(16).padStart(6,"0")}`;const E=document.createElement("span");E.textContent=g.id===$e?`${g.name} (YOU)`:g.name;const v=document.createElement("span");v.className="mp-ready-mark",v.textContent=i.ready.includes(g.id)?"READY":"—",p.append(M,E,v),u.append(p)}else{const g=document.createElement("li");g.textContent=s||"WAITING FOR PLAYERS",u.append(g)}const h=document.createElement("p");h.className="mp-lobby-status",h.textContent="CONNECTING…",Jn=h;const m=document.createElement("div");if(m.className="mp-lobby-ready",i&&i.players.some(g=>g.id===$e)){const g=i.ready.includes($e),p=document.createElement("button");p.type="button",p.textContent=g?"CANCEL READY":"READY",p.onclick=()=>rt?.setReady(!g),m.append(p)}const _=()=>{const g=document.createElement("div");g.className="mp-lobby-qr";const p=document.createElement("img");p.width=190,p.height=190,p.alt="BUILDING QR…",p.className="mp-qr-loading",mn=p;const M=document.createElement("p");M.className="mp-qr-note",M.textContent="SCAN TO JOIN",Sn=M;const E=document.createElement("input");E.type="text",E.readOnly=!0,E.className="mp-qr-link",E.placeholder="BUILDING JOIN LINK…",E.value=fs,_u=E;const v=document.createElement("div");v.className="mp-qr-actions";const R=document.createElement("button");R.type="button",R.textContent="COPY QR",R.onclick=()=>{Ob()};const C=document.createElement("button");return C.type="button",C.textContent="COPY LINK",C.onclick=()=>{Bb()},v.append(R,C),g.append(p,M,E,v),g};if(si==="host"){const g=document.createElement("div");g.className="mp-host-settings";const p=document.createElement("p");p.className="mp-qr-note",p.textContent="HOST SETTINGS",g.append(p);const M=document.createElement("div");M.className="mp-host-setting-row";const E=(J,K,z)=>{const L=document.createElement("label"),O=document.createElement("span");O.textContent=J;const W=document.createElement("select");for(const[ne,_e]of K){const Ce=document.createElement("option");Ce.value=ne,Ce.textContent=_e,W.append(Ce)}return W.value=z,L.append(O,W),M.append(L),W},v=E("MODE",[["ffa","FFA"],["tdm","TDM"]],i?.mode??ss),R=E("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??os),C=E("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??as),P=Math.max(2,i?.players.length??2),D=E("PLAYERS",Array.from({length:9-P},(J,K)=>{const z=K+P;return[String(z),String(z)]}),String(Math.max(P,i?.capacity??rs))),T=document.createElement("button");T.type="button",T.textContent="APPLY & RESTART LOBBY",T.onclick=()=>{rt?.rehost({mode:v.value==="tdm"?"tdm":"ffa",map:R.value==="maze"?"maze":R.value==="classic"?"classic":"battleground",ability:C.value,players:Number(D.value)})};const y=document.createElement("p");y.className="mp-qr-note",y.textContent="Changing settings restarts the lobby and clears ready state.",g.append(M,T,y);const U=document.createElement("div");U.className="mp-lobby-code";const F=document.createElement("p");F.className="mp-qr-note",F.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const Y=document.createElement("input");Y.type="text",Y.readOnly=!0,Y.className="mp-online-code",Y.value=Vn;const q=document.createElement("button");q.type="button",q.textContent="COPY CODE",q.onclick=()=>{navigator.clipboard.writeText(Vn).then(()=>{F.textContent="JOIN CODE COPIED"}).catch(()=>{Y.select()})},U.append(F,Y,q),r.append(o,a,u,g,m,U,_(),h),Fb()}else r.append(o,a,u,m,h);n.append(r),n0()};e(null,`CONNECTING TO ${mo}…`);const t=i=>{rt=i,i.onWelcome=s=>{gu=!1,$e=s,oe=k.tanks.find(r=>r.id===s)??k.tanks[0],e(rt?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(si==="join"&&(s.mode!==ss||s.map!==os||s.ability!==as||s.capacity!==rs)){const r=new URL(window.location.href);r.searchParams.set("players",String(s.capacity)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(r.toString()),120);return}e(s)},i.onStarted=()=>{ji=null,Jn=null,Dt=!0,ho(),Di=0,vo=performance.now(),n.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{n.isConnected||document.body.append(n),n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,n.append(r)},i.onClose=s=>{s&&(gu=!0,kt=null,Dt=!1,n.isConnected||document.body.append(n),e(null,"CONNECTION LOST"),Jn&&(Jn.textContent="RECONNECTING…"))}};{n.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=si==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Vn}…`,n.append(i),rp(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-DAbD7dY_.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Vn,name:zb,players:rs,map:os,ability:as,mode:ss,seed:t0,relayOnly:At.get("relay")==="1",turn:Ub,token:kb};t(si==="host"?new s(o):new r(o))}).catch(()=>{n.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",n.append(s)})}}function E0(n){requestAnimationFrame(E0);const e=performance.now(),t=Math.min((n-vo)/1e3,.25);vo=n,Di+=t,(!Ht||!Le.director)&&tt.active&&(tt.active=!1,tt.keys.clear());let i=qm(t);if(Ht){const x=i.aiOrder,I=k.tanks.find(G=>G.id===$e);I?.alive&&Ch?i=Sm(k,Ch,I):i={...Li(),firePressed:!0},x&&(i.aiOrder=x)}if(oe.alive||(ka=!1),Le.mouseAim&&!Ht&&Dt&&oe.alive&&!k.artilleryAim&&!k.bomber?.playerControlled&&document.pointerLockElement===lt.domElement){ka||(sl=oe.heading+oe.turretYaw,_o=oe.gunPitch,ka=!0);const x=Mu(sl,oe.heading+oe.turretYaw),I=_o-oe.gunPitch;i.turretYaw=Math.max(-_a,Math.min(_a,x*2.6)),i.gunPitch=Math.max(-_a,Math.min(_a,I*2.6))}if(document.pointerLockElement===lt.domElement&&(k.artilleryAim!==null||k.bomber?.playerControlled||k.phase==="over")&&document.exitPointerLock(),si==="host"&&Dt&&(document.hidden?rc=!0:rc&&(rc=!1,yt.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),Ni&&(Ni.hidden=!Le.showUi||!Dt||k.phase==="over"),Tu){const x=rt?wn?.powerups:k.powerups;if(x){const G=[x.missile,x.supertank,x.bomber,x.artillery];_0.forEach((A,ae)=>{A.disabled=!G[ae],A.classList.toggle("ready",G[ae])})}const I=k.abilities.get($e);bu&&(bu.textContent=I?`DEPLOY ${I.charges}`:"DEPLOY")}rt&&!Dt&&n0(),rt&&en&&Da&&Dt&&(en.hidden=!1,Gb()),Dt&&k.artilleryAim&&cc&&(Xh.set(Fn.x,Fn.y),Wh.setFromCamera(Xh,Ke),Wh.ray.intersectPlane(aA,uc)&&(i.artilleryAim={x:uc.x,z:uc.z}),Fn.click&&(i.artilleryFire=!0),Fn.cancel&&(i.artilleryCancel=!0));const s=[];let r=0,o=0;if(rt){if(Dt){const x=rt.consume();if(x){Dh=db(k,x.snapshot,{previous:x.previous,alpha:x.alpha,localTankId:$e}),Ln=new Map(x.snapshot.players.map(Q=>[Q.id,Q])),wn=Ln.get($e)??null;const I=wn?.color;k.mode==="tdm"?Ja.color.setHex(oe.team===0?3800939:16729139):I!==void 0&&Ja.color.setHex(I),k.artilleryAim=wn?.artilleryAim??null,k.artilleryWatchUntil=wn?.artilleryWatchUntil??0;const G=x.snapshot.tanks.find(Q=>Q.id===$e);ja=G??null;const A=k.artilleryAim!==null||k.tick<k.artilleryWatchUntil;if(!G||!G.alive||A||k.bomber?.playerControlled===!0)kt=null;else if(kt?x.snapshot.tick!==wh&&Hb(kt,G):vu(G),wh=x.snapshot.tick,kt){for(qr=Math.min(qr+t,cn*4);qr>=cn;){const Q={...oe,...kt};tm(Q,i,cn,k.arenaHalf),kt.x=Q.x,kt.z=Q.z,kt.heading=Q.heading,kt.speed=Q.speed,kt.turretYaw=Q.turretYaw,kt.gunPitch=Q.gunPitch,qr-=cn}oe.x=kt.x,oe.z=kt.z,oe.heading=kt.heading,oe.speed=kt.speed,oe.turretYaw=kt.turretYaw,oe.gunPitch=kt.gunPitch}const ae=new Set(k.shells.map(Q=>Q.id));for(const Q of Gs.keys())ae.has(Q)||Gs.delete(Q);for(const Q of k.shells)if(Q.owner===$e&&!Gs.has(Q.id)){const se=Nb();se&&Gs.set(Q.id,se)}s.push(...x.events),o=1}}Dt&&rt.connected&&(i.aimDir=au(oe),rt.sendCommand(i),ho(i)),Dt&&performance.now()-Lh>2e3&&(Lh=performance.now(),rt.connectionInfo().then(x=>{Br=x})),Di=0}else if(Dt&&k.phase!=="over")for(;Di>=cn;){const x=performance.now();Wm(k,[i]),ho(i),r+=performance.now()-x,s.push(...k.events),Di-=cn,o++}else Di=0;(o>0||k.artilleryAim===null)&&(Fn.click=!1,Fn.cancel=!1);const a=performance.now();oe=k.tanks.find(x=>x.id===$e)??k.tanks[0],oe.alive&&(ut=null,Ia=null),da($s,oe.hull,"player-hull"),da(an,oe.turret,"player-turret");const l=k.volcano.state,c=l==="erupt"?50:l==="rumble"?18:l==="cooldown"?10:3;for(dc+=t;dc>=1/c;){dc-=1/c;const x=l==="erupt",I=x?45:l==="rumble"?28:12,G=x&&Math.random()<.4;Lt.spawn(vn.crater.x+(Math.random()-.5)*I,vn.crater.y+(Math.random()-.5)*8,vn.crater.z+(Math.random()-.5)*I,(Math.random()-.5)*(x?12:4)+(x?6:0),(x?16:6)+Math.random()*(x?14:5),(Math.random()-.5)*(x?12:4),(x?10:5)+Math.random()*(x?8:4),G?Re.hazard[0]:Re.smoke[0]*1.4,G?Re.hazard[1]:Re.smoke[1]*1.4,G?Re.hazard[2]:Re.smoke[2]*1.4,(x?12:l==="rumble"?6:2.5)+Math.random()*(x?18:5))}if(vn.volcanoMat.color.setHex(l==="erupt"?16739115:l==="rumble"?9062944:Gn[Le.palette%Gn.length].dim),Dt&&k.phase==="play")for(const x of za.update(t,Math.random,cd(oe.heading,oe.turretYaw)))if(x.kind==="tracer")Lt.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*80,x.dir[1]*80,x.dir[2]*80,.18,Re.tracer[0],Re.tracer[1],Re.tracer[2],7);else{for(let I=0;I<10;I++){const G=Math.random()*Math.PI*2,A=(Math.random()-.5)*2,ae=Math.hypot(Math.sin(G),A,Math.cos(G))||1;Lt.spawn(x.pos[0],x.pos[1],x.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(G)/ae,A/ae,Math.cos(G)/ae)}for(let I=0;I<24;I++){const G=Math.random()*Math.PI*2,A=(Math.random()-.5)*2,ae=12+Math.random()*10;Lt.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(G)*ae,A*ae,Math.cos(G)*ae,1+Math.random()*.6,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.5+Math.random()*1.5)}}else za.clear();Lt.update(t);const d=k.bomber?.playerControlled?k.bomber:null,f=d?d.pos[0]:oe.x,u=d?d.pos[2]:oe.z,h=d?260:200,m=d?300:220;$s.group.visible=oe.alive&&!k.bomber?.playerControlled;let _=0;for(const x of k.structures){let I=Su.get(x.id);I||(I=s0(x.grid,r0(x.kind),x.indestructible===!0,o0(x.kind)),I.group.position.set(x.x,0,x.z),Je.add(I.group),Su.set(x.id,I)),qb(I,x.grid,`${x.kind}#${x.id}`),I.group.visible=Math.hypot(x.x-f,x.z-u)<h,I.group.visible&&_++}if(k.rubbleRev!==kh){kh=k.rubbleRev;const x=ib(k.rubble);Qa.geometry.dispose(),el.geometry.dispose(),Qa.geometry=x.faces,Ku(el,x.edges),hl++}for(const x of k.chunks){let I=fa.get(x.id);I||(I=jr(sb(x.cells),fd),fa.set(x.id,I),Je.add(I)),I.position.set(x.pos[0],x.pos[1],x.pos[2]),I.rotation.set(x.angle*.7,x.angle,0)}for(const[x,I]of fa)k.chunks.some(G=>G.id===x)||(Je.remove(I),I.geometry.dispose(),fa.delete(x));for(const x of k.mines){let I=ha.get(x.id);if(!I){const G=Yt(Kb,x.armed?Hh:Nh);Je.add(G),I={lines:G,armed:x.armed},ha.set(x.id,I)}I.armed!==x.armed&&(I.armed=x.armed,I.lines.material=x.armed?Hh:Nh),I.lines.position.set(x.x,0,x.z),I.lines.visible=x.armed||Math.floor(k.tick/8)%2===0}for(const[x,I]of ha)k.mines.some(G=>G.id===x)||(Je.remove(I.lines),I.lines.geometry.dispose(),ha.delete(x));for(const x of k.shells){const I=Gs.get(x.id),G=I?.[0]??0,A=I?.[1]??0,ae=I?.[2]??0;Lt.spawn(x.pos[0]+G,x.pos[1]+A,x.pos[2]+ae,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],2.5)}for(const x of k.droneShots)Lt.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*45,x.dir[1]*45,x.dir[2]*45,.06,Re.hazard[0],Re.hazard[1],Re.hazard[2],2);for(const x of k.tanks){if(x.id===$e)continue;let I=Kr.get(x.id);if(!I){if(x.stationary){const G=ft(x.team===0?3800939:16729139,2.4),A=x.team===0?Eb:Tb,ae=x.dormant?A:G;I={hull:Ks(x.hull,ae),turret:Ks(x.turret,ae),turretMats:{active:G,dim:A}}}else{const G=rt&&x.human?Ln.get(x.id)?.color:void 0,A=rt?G!==void 0?zh(G):Fr:k.mode==="tdm"?x.team===0?La:Fr:po;I={hull:Ks(x.hull,A),turret:Ks(x.turret,A)}}I.turret.group.position.set(x.turretPivot.x,x.turretPivot.y,x.turretPivot.z),I.turret.group.rotation.order="YXZ",I.hull.group.add(I.turret.group),Je.add(I.hull.group),Kr.set(x.id,I)}if(da(I.hull,x.hull,`tank${x.id}-hull`),da(I.turret,x.turret,`tank${x.id}-turret`),!I.turretMats){const G=rt&&x.human?Ln.get(x.id)?.color:void 0,A=k.mode==="tdm"?x.team===oe.team?La:Fr:rt?G!==void 0?zh(G):Fr:po;I.hull.lines.material!==A&&(I.hull.lines.material=A,I.turret.lines.material=A)}if(I.turretMats){const G=!x.dormant&&x.warmupUntil!==void 0&&k.tick<x.warmupUntil,A=Math.floor(k.tick/5)%2===0,ae=x.dormant||G&&!A?I.turretMats.dim:I.turretMats.active;I.hull.lines.material!==ae&&(I.hull.lines.material=ae,I.turret.lines.material=ae)}I.hull.group.visible=x.alive&&Math.hypot(x.x-f,x.z-u)<m,I.hull.group.position.set(x.x,0,x.z),I.hull.group.rotation.y=x.heading,I.turret.group.rotation.y=x.turretYaw,I.turret.group.rotation.x=-x.gunPitch}for(const[x,I]of Kr)k.tanks.some(G=>G.id===x)||(Je.remove(I.hull.group),Kr.delete(x));for(const x of k.missiles){let I=pa.get(x.id);if(!I){I=jr(uA(),bb);const A=new It(x0,Ab);A.position.z=.25,I.add(A);const ae=new cx(fA);ae.scale.set(1.6,1.6,1.6),I.add(ae),pa.set(x.id,I),Je.add(I)}I.position.set(x.pos[0],x.pos[1],x.pos[2]),I.scale.setScalar(x.scale);const G=new N(x.dir[0],x.dir[1],x.dir[2]).normalize();I.quaternion.setFromUnitVectors(new N(0,0,1),G);for(let A=0;A<2;A++){const ae=(2.2+A*.8)*x.scale;Lt.spawn(x.pos[0]-G.x*ae,x.pos[1]-G.y*ae,x.pos[2]-G.z*ae,-G.x*2+(Math.random()-.5),Math.random()-.5,-G.z*2+(Math.random()-.5),.45+A*.15,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.3*x.scale,G.x,G.y,G.z)}}for(const[x,I]of pa)k.missiles.some(G=>G.id===x)||(Je.remove(I),I.geometry.dispose(),pa.delete(x));for(const x of k.defenseShots)Lt.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],1.3);k.bomber?(di||(di=jr(hA(),Qm),Je.add(di)),di.position.set(k.bomber.pos[0],k.bomber.pos[1],k.bomber.pos[2]),di.rotation.y=Math.atan2(k.bomber.dir[0],k.bomber.dir[2])):di&&(Je.remove(di),di.geometry.dispose(),di=null),k.bomber?.playerControlled&&k.bomberAim?(Js.visible=!0,Js.position.set(k.bomberAim.x,.1,k.bomberAim.z),Js.rotation.y=Math.atan2(k.bomber.dir[0],k.bomber.dir[2])):Js.visible=!1,k.artilleryAim?(Qs.visible=!0,Qs.position.set(k.artilleryAim.x,.15,k.artilleryAim.z),Qs.rotation.y=n/4e3,h0.opacity=.55+.45*(.5+.5*Math.sin(n/160))):Qs.visible=!1;for(const x of k.drones){if(!x.active||!x.alive)continue;let I=ma.get(x.id);I||(I=Yt(Qb,x.team===0?La:Fr),Je.add(I),ma.set(x.id,I)),I.position.set(x.x,x.y+Math.sin(n/180+x.id)*.25,x.z),I.rotation.y=Math.atan2(x.dirX,x.dirZ)}for(const[x,I]of ma){const G=k.drones.find(A=>A.id===x);G&&G.active&&G.alive||(Je.remove(I),I.geometry.dispose(),ma.delete(x))}const g=new Set;for(const x of k.telegraphs){const I=.5+.5*Math.sin(n/90),G=x.kind==="volcano"?32:x.kind==="artillery"?24:16;for(let A=0;A<G;A++){const ae=A/G*Math.PI*2;Lt.spawn(x.x+Math.sin(ae)*x.radius,.05,x.z+Math.cos(ae)*x.radius,0,0,0,.12,Re.hazard[0]*I,Re.hazard[1]*I,Re.hazard[2]*I,x.kind==="volcano"?1.2:x.kind==="artillery"?.9:.5,Math.cos(ae),0,-Math.sin(ae))}if(x.kind==="volcano"||x.kind==="meteor"||x.kind==="artillery"){const ae=1-Math.max(0,x.impactTick-k.tick)/90,Q=85*(1-ae)*(1-ae)+1;for(let se=0;se<7;se++)Lt.spawn(x.x+Math.sin(se*.7+n/200)*.5,Q+se*1.4,x.z+Math.cos(se*.7+n/200)*.5,-1.5,-22,-1.5,.25,Re.hazard[0],Re.hazard[1],Re.hazard[2],2.2)}if(x.kind==="bomb"){const A=`${x.impactTick}:${x.x.toFixed(2)}:${x.z.toFixed(2)}`;g.add(A);let ae=ga.get(A);ae||(ae=Yt(nA,iA),Je.add(ae),ga.set(A,ae));const Q=x.startTick??x.impactTick-90,se=Math.max(1,x.impactTick-Q),le=Math.max(0,Math.min(1,(k.tick-Q)/se)),Te=x.sx??x.x,ve=x.sy??22,Ie=x.sz??x.z,it=Te+(x.x-Te)*le,xt=Ie+(x.z-Ie)*le,w=ve*(1-le*le)+.25;ae.position.set(it,w,xt),ae.rotation.set(n/90+x.x,n/140+x.z,n/110),Lt.spawn(it,w+.15,xt,0,-3,0,.12,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}}for(const[x,I]of ga)g.has(x)||(Je.remove(I),I.geometry.dispose(),ga.delete(x));for(const x of k.fences){const I=ds(k,x);let G=oc.get(x.id);if(I&&!G){const A=[],ae=Math.hypot(x.bx-x.ax,x.bz-x.az),Q=Math.max(2,Math.floor(ae/.6));for(let se=0;se<=Q;se++){const le=se/Q,Te=x.ax+(x.bx-x.ax)*le,ve=x.az+(x.bz-x.az)*le;A.push(Te,0,ve,Te,x.height,ve)}A.push(x.ax,x.height,x.az,x.bx,x.height,x.bz),A.push(x.ax,.05,x.az,x.bx,.05,x.bz),G=Yt(A,x.kind==="gate"?Oh:Fh),oc.set(x.id,G),Je.add(G)}else!I&&G&&(Je.remove(G),G.geometry.dispose(),oc.delete(x.id))}const p=.45+.25*Math.sin(n/180);Fh.opacity=p,Oh.opacity=p;const M=k.stormUntil>k.tick;if(tl.visible=M,M){let x=0;for(let I=0;I<3;I++)for(let G=0;G<24;G++){const A=G/24*Math.PI*2,ae=(G+1)/24*Math.PI*2,Q=130+I*18+Math.sin(A*3+n/400+I)*10,se=130+I*18+Math.sin(ae*3+n/400+I)*10;Ri[x++]=Math.sin(A)*520,Ri[x++]=Q,Ri[x++]=Math.cos(A)*520,Ri[x++]=Math.sin(ae)*520,Ri[x++]=se,Ri[x++]=Math.cos(ae)*520}zr(tl,Ri),f0.opacity=.3+.25*Math.sin(n/300)}if(k.sky.meteors)for(lc+=t;lc>.35;){lc-=.35;const x=Math.random()*Math.PI*2;Lt.spawn(Math.sin(x)*400,150+Math.random()*60,Math.cos(x)*400,-Math.sin(x)*60-20,-35,-Math.cos(x)*60,1.2,Re.tracer[0],Re.tracer[1],Re.tracer[2],6)}pn*=Math.exp(-t*6);const E=k.lavaPools.map(x=>`${x.x.toFixed(1)},${x.z.toFixed(1)},${x.markerRadius.toFixed(1)},${x.untilTick}`).join("|");if(E!==Bh){Bh=E;const x=[],I=[];for(const G of k.lavaPools){const A=G.markerRadius;for(let ae=0;ae<32;ae++){const Q=ae/32*Math.PI*2,se=(ae+1)/32*Math.PI*2;x.push(G.x+Math.sin(Q)*A,.07,G.z+Math.cos(Q)*A,G.x+Math.sin(se)*A,.07,G.z+Math.cos(se)*A),I.push(G.x,.03,G.z,G.x+Math.sin(Q)*A,.03,G.z+Math.cos(Q)*A,G.x+Math.sin(se)*A,.03,G.z+Math.cos(se)*A)}}zr(yu,x.length?x:new Float32Array(6)),yu.visible=k.lavaPools.length>0,Zs.geometry.dispose(),Zs.geometry=new ht,Zs.geometry.setAttribute("position",new at(I,3)),Zs.visible=I.length>0}for(l0.opacity=.65+.35*(.5+.5*Math.sin(n/180)),c0.opacity=.1+.06*(.5+.5*Math.sin(n/180)),ac+=t;ac>.12&&k.lavaPools.length;){ac-=.12;const x=k.lavaPools[Math.floor(Math.random()*k.lavaPools.length)];Lt.spawn(x.x+(Math.random()-.5)*x.radius,.1,x.z+(Math.random()-.5)*x.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}const v=k.caltrops.map(x=>`${x.id}:${x.x.toFixed(1)}:${x.z.toFixed(1)}`).join("|");if(v!==Gh){Gh=v;const x=[],I=[];for(const G of k.caltrops){const A=G.radius;for(let ae=0;ae<16;ae+=2){const Q=ae/16*Math.PI*2,se=(ae+1)/16*Math.PI*2;x.push(G.x+Math.sin(Q)*A,.09,G.z+Math.cos(Q)*A,G.x+Math.sin(se)*A,.09,G.z+Math.cos(se)*A)}for(let ae=0;ae<16;ae++){const Q=ae/16*Math.PI*2,se=(ae+1)/16*Math.PI*2;I.push(G.x,.03,G.z,G.x+Math.sin(Q)*A,.03,G.z+Math.cos(Q)*A,G.x+Math.sin(se)*A,.03,G.z+Math.cos(se)*A)}for(let ae=0;ae<24;ae++){const Q=Vh(G.id*31+ae)*Math.PI*2,se=Math.sqrt(Vh(G.id*57+ae+7))*A*.82,le=G.x+Math.sin(Q)*se,Te=G.z+Math.cos(Q)*se;x.push(le-.26,.16,Te,le+.26,.16,Te,le,.16,Te-.26,le,.16,Te+.26,le,.02,Te,le,.46,Te,le-.2,.04,Te,le+.2,.34,Te,le+.2,.04,Te,le-.2,.34,Te,le,.04,Te-.2,le,.34,Te+.2,le,.04,Te+.2,le,.34,Te-.2)}}zr(Eu,x.length?x:new Float32Array(6)),Eu.visible=k.caltrops.length>0,js.geometry.dispose(),js.geometry=new ht,js.geometry.setAttribute("position",new at(I,3)),js.visible=I.length>0}if(u0.opacity=.8+.2*(.5+.5*Math.sin(n/220)),d0.opacity=.04+.03*(.5+.5*Math.sin(n/220)),nl.visible=go,go){let x=0;const I=(...G)=>{for(const A of G)Yh[x++]=A};for(const G of k.tanks){const A=k.brains.get(G.id);if(!(!A||!G.alive)&&(A.debug.intent&&I(G.x,1.4,G.z,A.debug.intent[0],1.4,A.debug.intent[2]),A.aim)){const ae=G.heading+G.turretYaw,Q=A.debug.err||.05;for(const se of[-1,1])I(G.x,1.4,G.z,G.x+Math.sin(ae+Q*se)*20,1.4,G.z+Math.cos(ae+Q*se)*20)}}zr(nl,Yh.subarray(0,x))}for(const x of s){if(x.kind==="superSpawn")yt.alert("SUPERTANK INBOUND");else if(x.kind==="bomberInbound")yt.alert("BOMBER RUN");else if(x.kind==="volcanoRumble")yt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(x.kind==="volcanoErupt")yt.alert("ERUPTION");else if(x.kind==="matchEnd")yt.alert("MATCH COMPLETE");else if(x.kind==="kill"&&x.what==="bomber")yt.alert("BOMBER DOWN");else if(x.kind==="scanPing")x.owner===void 0?(yt.alert("SCAN PING"),x.pos&&Bs.push({x:x.pos[0],z:x.pos[2],born:n})):x.owner===$e&&x.pos&&Bs.push({x:x.pos[0],z:x.pos[2],born:n});else if(x.kind==="powerupEarned"){const I=x.powerup==="missile"?"MISSILE STRIKE [1]":x.powerup==="supertank"?"SUPERTANK [2]":x.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";yt.alert(`${I} READY`)}else if(x.kind==="powerupUsed"&&x.powerup!=="artillery"){const I=x.powerup==="missile"?"MISSILE AWAY":x.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";yt.alert(I)}else x.kind==="baseCaptured"?yt.alert(`${x.team===0?"GREEN":"RED"} CAPTURED THE ${x.baseTeam===0?"GREEN":"RED"} BASE`):x.kind==="baseStageCaptured"?yt.alert(`${x.team===0?"GREEN":"RED"} TOOK ${x.baseTeam===0?"GREEN":"RED"} BASE STAGE ${x.stage}/${x.stages}`):x.kind==="droneLaunched"?yt.alert(x.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):x.kind==="aiOrder"&&x.team===oe.team?(tp=x.order,yt.alert(x.order==="follow"?"SQUAD: FOLLOW ME":x.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):x.kind==="ionStorm"?yt.alert("ION STORM — RADAR DOWN"):x.kind==="meteorInbound"?yt.alert("METEOR INBOUND"):x.kind==="missileLock"||(x.kind==="selfDestructArmed"&&x.id===$e?yt.alert("SELF-DESTRUCT ARMED — 10s"):x.kind==="bombTelegraph"?qh=n:x.kind==="artilleryCalled"&&yt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(x.kind==="fire"&&x.owner===$e&&(pn=Math.min(.35,pn+.035)),x.kind==="explosion"){const I=Math.hypot(x.pos[0]-oe.x,x.pos[2]-oe.z);pn=Math.min(1,pn+mb(I,x.radius,x.source))}if(x.kind==="tankKilled"&&x.id===$e&&(pn=Math.min(.8,pn+.3)),x.kind==="tankKilled"){if(x.id===$e){Ih=x.by,ut=Sb(n,x.pos,x.by,k.bomber?.id??null),Ia=`KILLED BY: ${Mb({by:x.by,cause:x.cause,source:x.source,killerKind:x.by===null?void 0:k.brains.get(x.by)?.kind})}`,jn=null;const I=x.by!==null?Ln.get(x.by)?.name:null;Ci.push({text:x.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":x.by===null?"THE ZONE KILLED YOU":I?`${I} KILLED YOU`:"ENEMY KILLED YOU",born:n})}else if(x.cause==="selfDestruct")Ci.push({text:"ENEMY SELF-DESTRUCTED",born:n});else if(x.by===$e){const I=Ln.get(x.id)?.name;Ci.push({text:I?`YOU KILLED ${I}`:`YOU KILLED ${k.brains.get(x.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n})}else if(rt){const I=x.by!==null?Ln.get(x.by)?.name:null,G=Ln.get(x.id)?.name;I?Ci.push({text:`${I} KILLED ${G??"TANK"}`,born:n}):G&&Ci.push({text:`${G} DESTROYED`,born:n})}}else x.kind==="kill"&&x.by===$e&&Ci.push({text:x.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n});if(x.kind==="blockDestroyed"&&x.by!==$e&&Math.hypot(x.pos[0]-oe.x,x.pos[2]-oe.z)<4&&(pn=Math.min(.5,pn+gb(Math.hypot(x.pos[0]-oe.x,x.pos[2]-oe.z)))),x.kind==="fire"){const I=x.owner===$e?xu(oe):null,G=I?.[0]??x.pos[0],A=I?.[1]??x.pos[1],ae=I?.[2]??x.pos[2];for(let Q=0;Q<8;Q++)Lt.spawn(G,A,ae,x.dir[0]*12+(Math.random()-.5)*6,x.dir[1]*12+(Math.random()-.5)*6,x.dir[2]*12+(Math.random()-.5)*6,.15,Re.tracer[0],Re.tracer[1],Re.tracer[2],.6)}else if(x.kind==="blockDestroyed")for(let I=0;I<6;I++)Lt.spawn(x.pos[0],x.pos[1],x.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Re.spark[0],Re.spark[1],Re.spark[2],.4);else if(x.kind==="shellImpact"){fc(x.pos[0],x.pos[2],1.2);for(let I=0;I<10;I++)Lt.spawn(x.pos[0],x.pos[1]+.1,x.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Re.spark[0],Re.spark[1],Re.spark[2],.4)}else if(x.kind==="explosion"){x.pos[1]<5&&fc(x.pos[0],x.pos[2],x.radius);for(let I=0;I<40;I++){const G=Math.random()*Math.PI*2,A=4+Math.random()*8;Lt.spawn(x.pos[0],x.pos[1]+.2,x.pos[2],Math.sin(G)*A,Math.random()*9,Math.cos(G)*A,.7,Re.hazard[0],Re.hazard[1],Re.hazard[2],.8)}}else if(x.kind==="tankKilled"){fc(x.pos[0],x.pos[2],2.5);for(let I=0;I<60;I++){const G=Math.random()*Math.PI*2,A=3+Math.random()*10;Lt.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(G)*A,Math.random()*12,Math.cos(G)*A,1,Re.hazard[0],Re.hazard[1],Re.hazard[2],.9)}}}const R=oe.alive||rt?[]:jm(k.tanks,$e);if(!oe.alive&&ut){const x=ut.stage,I=ut.killerId,G=I!==null&&(k.bomber?.alive===!0&&k.bomber.id===I||R.some(A=>A.id===I));ut=yb(ut,n,G),x==="explosion"&&ut.stage==="killer"&&!ut.focusPos&&(ut={...ut,focusPos:[Ke.position.x,Ke.position.y,Ke.position.z]})}const C=!ut||ut.stage==="spectator";oe.alive?jn=null:C&&R.length&&(jn===null?jn=R.find(x=>x.id===Ih)?.id??R[0].id:R.some(x=>x.id===jn)||(jn=R[0].id));const P=C?R.find(x=>x.id===jn)??null:null;k.phase==="over"&&!Kh&&C&&(Kh=!0,cA()),$s.group.position.set(oe.x,0,oe.z),$s.group.rotation.y=oe.heading,an.group.position.set(oe.turretPivot.x,oe.turretPivot.y,oe.turretPivot.z),an.group.rotation.y=oe.turretYaw,an.group.rotation.x=-oe.gunPitch;const D=k.artilleryAim!==null||k.tick<k.artilleryWatchUntil;if(Yr.near=D?300:60,Yr.far=D?900:260,cc=!1,Ht&&Le.director&&(!Le.directorFirstPerson||!oe.alive))gA(t),Yr.near=300,Yr.far=1200;else if(Ht&&Le.director&&Le.directorFirstPerson)xa.set(0,oe.turret.size.y*me+.25,-.9),an.group.updateWorldMatrix(!0,!1),Ke.position.copy(xa).applyMatrix4(an.group.matrixWorld),Ke.quaternion.setFromRotationMatrix(an.group.matrixWorld).multiply(Zh);else if(Na.cam)Ke.position.set(...Na.cam.p),Ke.lookAt(...Na.cam.l);else if(D)cc=!0,Ke.position.set(0,rA,.01),Ke.lookAt(0,0,0);else if(!rt&&ut?.stage==="explosion"){const I=(n-ut.startedAt)/1e3*.25;Ke.position.set(ut.pos[0]+Math.sin(I)*7,ut.pos[1]+3.5,ut.pos[2]+Math.cos(I)*7),Ke.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!rt&&ut?.stage==="killer"){ut.focusPos&&Ke.position.set(...ut.focusPos);const x=ut.killerId,I=k.bomber?.alive&&k.bomber.id===x?k.bomber:null,G=k.tanks.find(A=>A.alive&&A.id===x);I?Ke.lookAt(I.pos[0],I.pos[1],I.pos[2]):G?Ke.lookAt(G.x,1.2,G.z):Ke.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!oe.alive&&P)Ke.position.set(P.x-Math.sin(P.heading)*12,6.5,P.z-Math.cos(P.heading)*12),Ke.lookAt(P.x,1.2,P.z);else if(!oe.alive)Ke.position.set(oe.x+6,4,oe.z+6),Ke.lookAt(oe.x,1,oe.z);else if(k.bomber?.playerControlled){const x=k.bomber;Ru&&k.bomberAim?(Ke.position.set(x.pos[0]-x.dir[0]*1.5,x.pos[1]-4,x.pos[2]-x.dir[2]*1.5),Ke.lookAt(k.bomberAim.x,.3,k.bomberAim.z)):(Ke.position.set(x.pos[0]-x.dir[0]*18,x.pos[1]+6,x.pos[2]-x.dir[2]*18),Ke.lookAt(x.pos[0]+x.dir[0]*20,x.pos[1]-2,x.pos[2]+x.dir[2]*20))}else xo?(Ke.position.set(oe.x-Math.sin(oe.heading)*12,6.5,oe.z-Math.cos(oe.heading)*12),Ke.lookAt(oe.x,1.2,oe.z)):(xa.set(0,oe.turret.size.y*me+.25,-.9),an.group.updateWorldMatrix(!0,!1),Ke.position.copy(xa).applyMatrix4(an.group.matrixWorld),Ke.quaternion.setFromRotationMatrix(an.group.matrixWorld).multiply(Zh));Le.shake&&!(Ht&&Le.director&&!Le.directorFirstPerson)&&pn>.001&&ut?.stage!=="killer"&&(Ke.position.x+=(Math.random()-.5)*pn,Ke.position.y+=(Math.random()-.5)*pn,Ke.position.z+=(Math.random()-.5)*pn);const T=performance.now()-a;lt.info.reset();const y=performance.now();ei.render(n/1e3);const U=performance.now()-y,F=lt.info.render.calls,Y=lt.info.render.triangles,q=performance.now();if(oe.alive){const x=au(oe),I=br(oe,[0,me,oe.turret.size.z/2*me+.15]),G=DE(k,I,x,400,0);zt[0]=I[0],zt[1]=I[1],zt[2]=I[2],zt[3]=G.pos[0],zt[4]=G.pos[1],zt[5]=G.pos[2];const A=.5;zt[6]=G.pos[0]-A,zt[7]=G.pos[1],zt[8]=G.pos[2],zt[9]=G.pos[0]+A,zt[10]=G.pos[1],zt[11]=G.pos[2],zt[12]=G.pos[0],zt[13]=G.pos[1],zt[14]=G.pos[2]-A,zt[15]=G.pos[0],zt[16]=G.pos[1],zt[17]=G.pos[2]+A,zr(Ua,zt),Ua.visible=!0}else Ua.visible=!1;const J=performance.now()-q,K=performance.now(),z=new Set,L=new Map,O=new Map;for(const x of k.tanks)L.set(x.id,x.heading),O.set(x.id,x.turretYaw),(k.brains.get(x.id)?.kind==="super"||x.variant==="super")&&z.add(x.id);const W=k.structures.filter(x=>(x.kind==="scan"||x.kind==="beacon"&&x.owner===$e)&&x.grid.cells.some(I=>I)).map(x=>({x:x.x,z:x.z}));for(;Bs.length&&n-Bs[0].born>=1200;)Bs.shift();const ne=Bs.map(x=>({x:x.x,z:x.z,progress:P1(n,x.born)})).filter(x=>x.progress!==null),_e=k.abilities.get($e),Ce=k.bases.find(x=>x.team===oe.team),Xe=k.mode==="tdm"&&oe.alive&&Ce!==void 0&&Math.hypot(oe.x-Ce.repairX,oe.z-Ce.repairZ)<=Ce.repairRadius,He=k.mode==="tdm"?k.tanks.filter(x=>x.id!==$e&&x.alive&&x.team===oe.team).map(x=>({id:x.id,x:x.x,z:x.z,heading:x.heading,turretYaw:x.turretYaw,super:k.brains.get(x.id)?.kind==="super"})):[],Z=_e?$u.find(x=>x.id===_e.id):void 0,ie=_e&&Z&&mr.includes(_e.id)?{code:Z.code,charges:_e.charges,cooldownFrac:_e.cooldownUntil<=k.tick?1:1-(_e.cooldownUntil-k.tick)/Math.max(1,Dy(_e.id))}:null;yt.draw({tick:k.tick,heading:oe.heading,turretYaw:oe.turretYaw,x:oe.x,z:oe.z,radarRange:ls,known:k.awareness.get($e),contactColors:rt?new Map([...Ln.values()].filter(x=>x.id!==$e).map(x=>[x.id,k.mode==="tdm"?oe.team===0?16729139:3800939:x.color])):new Map,tankHeadings:L,tankTurrets:O,missiles:k.missiles.map(x=>({id:x.id,x:x.pos[0],z:x.pos[2],heading:Math.atan2(x.dir[0],x.dir[2]),targeted:x.targetId===$e,scale:x.scale,mode:x.mode,owner:x.owner,owned:x.owner===$e})),missileLocks:k.missiles.filter(x=>x.alive&&x.targetId===$e).length,pointDefense:oe.pointDefense===!0,scanners:W,scanPulses:ne,bomber:k.bomber?{x:k.bomber.pos[0],z:k.bomber.pos[2],heading:Math.atan2(k.bomber.dir[0],k.bomber.dir[2])}:null,bomberBlip:k.bomber?.playerControlled===!0||n-qh<3e3,superIds:z,storm:k.stormUntil>k.tick,score:rt?wn?.score??0:k.score,lives:rt?wn?.lives??0:k.lives,mode:k.mode,team:oe.team,teamScores:k.teamScores,allies:He,bases:k.bases.flatMap(x=>x.stages.map(I=>({team:x.team,x:I.x,z:I.z,radius:I.radius}))),captures:k.captures,squadOrder:tp,repairing:Xe,cooldownFrac:1-Math.min(1,oe.cooldown/(om*oe.stats.fireRateMul)),secondsLeft:Math.max(0,(k.matchTicks-k.tick)/60),palette:Gn[Le.palette%Gn.length],alive:oe.alive,status:Dh.get($e)??fb(oe),killfeed:Ci,threatBearing:m0(),elevation:oe.gunPitch,selfDestructSeconds:rt||oe.selfDestructTick===null?null:Math.max(0,(oe.selfDestructTick-k.tick)/60),spectator:!rt&&P?{label:pb(P,k.brains.get(P.id)?.kind),secondsLeft:Math.max(0,(k.respawnTick-k.tick)/60)}:null,deathcam:!rt&&ut&&ut.stage!=="spectator"?Ia:null,respawnReady:rt?!oe.alive&&wn!==null&&wn.respawnTick>0&&k.tick>=wn.respawnTick:C&&!oe.alive&&k.respawnTick>0&&k.tick>=k.respawnTick,ability:ie,mineBlips:k.mines.filter(x=>x.owner===$e).map(x=>({x:x.x,z:x.z,armed:x.armed})),caltropBlips:k.caltrops.filter(x=>x.owner===$e).map(x=>({x:x.x,z:x.z})),shieldLines:k.fences.filter(x=>x.owner===$e&&ds(k,x)).map(x=>({ax:x.ax,az:x.az,bx:x.bx,bz:x.bz})),streak:rt?wn?.streak??0:k.playerStreak,powerups:rt?wn?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:k.powerups,artilleryAim:k.artilleryAim!==null,bomberRun:k.bomber?.playerControlled===!0,bomberSecondsLeft:k.bomber?.playerControlled===!0?Math.max(0,((k.bomber.runUntilTick??k.tick)-k.tick)/60):null,now:n,mobile:Tu});const Me=performance.now()-K;MA({t:n,total:performance.now()-e,sim:r,sync:T,render:U,trace:J,hud:Me,calls:F,tris:Y,structs:k.structures.length,visibleStructs:_,tanks:k.tanks.length,shells:k.shells.length,drones:k.drones.filter(x=>x.alive&&x.active).length,x:oe.x,z:oe.z,tick:k.tick}),hc++,va+=t,va>=.5&&(sp=Math.round(hc/va),hc=0,va=0);const De=Br?` · ${Br.relay?"RELAY":"DIRECT"}${Br.rttMs!==null?` ${Br.rttMs}ms`:""}`:"";to.textContent=`FPS ${sp} · calls ${lt.info.render.calls} · tick ${k.tick} · v ${oe.speed.toFixed(1)} m/s · aa ${za.activeCount} · ${Le.mode}/${Le.ability} · ${xo?"chase":"scope"} [C]${De}`}requestAnimationFrame(E0);window.addEventListener("resize",()=>{Ke.aspect=window.innerWidth/window.innerHeight,Ke.updateProjectionMatrix(),lt.setSize(window.innerWidth,window.innerHeight),ei.resize(window.innerWidth,window.innerHeight),Vp(window.innerWidth,window.innerHeight)});export{TA as M,yA as P,Wm as a,In as b,nc as c,M1 as d,ds as f,Li as n,EA as s,Va as t};
