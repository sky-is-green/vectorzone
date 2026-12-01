(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const sc="180",up=0,Xc=1,fp=2,nd=1,dp=2,Bn=3,ui=0,Zt=1,$t=2,Yn=0,ps=1,ir=2,Yc=3,qc=4,hp=5,Si=100,pp=101,mp=102,gp=103,_p=104,xp=200,vp=201,Mp=202,Sp=203,$a=204,Za=205,yp=206,Tp=207,Ep=208,bp=209,Ap=210,Rp=211,Cp=212,wp=213,Pp=214,ja=0,Ja=1,Qa=2,xs=3,el=4,tl=5,nl=6,il=7,id=0,Dp=1,Lp=2,ci=0,Ip=1,Up=2,zp=3,Np=4,kp=5,Hp=6,Fp=7,sd=300,vs=301,Ms=302,sl=303,rl=304,Vo=306,ol=1e3,Ei=1001,al=1002,rn=1003,Op=1004,Mr=1005,Pn=1006,ea=1007,bi=1008,Tn=1009,rd=1010,od=1011,sr=1012,rc=1013,Ui=1014,Wn=1015,qn=1016,oc=1017,ac=1018,rr=1020,ad=35902,ld=35899,cd=1021,ud=1022,Sn=1023,or=1026,ar=1027,fd=1028,lc=1029,dd=1030,cc=1031,uc=1033,co=33776,uo=33777,fo=33778,ho=33779,ll=35840,cl=35841,ul=35842,fl=35843,dl=36196,hl=37492,pl=37496,ml=37808,gl=37809,_l=37810,xl=37811,vl=37812,Ml=37813,Sl=37814,yl=37815,Tl=37816,El=37817,bl=37818,Al=37819,Rl=37820,Cl=37821,wl=36492,Pl=36494,Dl=36495,Ll=36283,Il=36284,Ul=36285,zl=36286,Bp=3200,Gp=3201,Vp=0,Wp=1,li="",sn="srgb",Ss="srgb-linear",Ao="linear",lt="srgb",Ni=7680,Kc=519,Xp=512,Yp=513,qp=514,hd=515,Kp=516,$p=517,Zp=518,jp=519,Nl=35044,$c=35048,Zc="300 es",Dn=2e3,Ro=2001;class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jc=1234567;const Zs=Math.PI/180,lr=180/Math.PI;function Kn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Be(n,e,t){return Math.max(e,Math.min(t,n))}function fc(n,e){return(n%e+e)%e}function Jp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Qp(n,e,t){return n!==e?(t-n)/(e-n):0}function js(n,e,t){return(1-t)*n+t*e}function em(n,e,t,i){return js(n,e,1-Math.exp(-t*i))}function tm(n,e=1){return e-Math.abs(fc(n,e*2)-e)}function nm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function rm(n,e){return n+Math.random()*(e-n)}function om(n){return n*(.5-Math.random())}function am(n){n!==void 0&&(jc=n);let e=jc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lm(n){return n*Zs}function cm(n){return n*lr}function um(n){return(n&n-1)===0&&n!==0}function fm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hm(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),f=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*f,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*f,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*f,a*c);break;case"XZX":n.set(a*f,l*_,l*p,a*c);break;case"YXY":n.set(l*p,a*f,l*_,a*c);break;case"ZYZ":n.set(l*_,l*p,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const pm={DEG2RAD:Zs,RAD2DEG:lr,generateUUID:Kn,clamp:Be,euclideanModulo:fc,mapLinear:Jp,inverseLerp:Qp,lerp:js,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:am,degToRad:lm,radToDeg:cm,isPowerOfTwo:um,ceilPowerOfTwo:fm,floorPowerOfTwo:dm,setQuaternionFromProperEuler:hm,normalize:rt,denormalize:Mn};class Ue{constructor(e=0,t=0){Ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Be(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ls{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3];const d=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(u!==x||l!==d||c!==p||f!==_){let m=1-a;const h=l*d+c*p+f*_+u*x,E=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const A=Math.sqrt(b),R=Math.atan2(A,h*E);m=Math.sin(m*R)/A,a=Math.sin(a*R)/A}const M=a*E;if(l=l*m+d*M,c=c*m+p*M,f=f*m+_*M,u=u*m+x*M,m===1-a){const A=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=A,c*=A,f*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[o],d=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+f*u+l*p-c*d,e[t+1]=l*_+f*d+c*u-a*p,e[t+2]=c*_+f*p+a*d-l*u,e[t+3]=f*_-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*f*u+c*p*_,this._y=c*p*u-d*f*_,this._z=c*f*_+d*p*u,this._w=c*f*u-d*p*_;break;case"YXZ":this._x=d*f*u+c*p*_,this._y=c*p*u-d*f*_,this._z=c*f*_-d*p*u,this._w=c*f*u+d*p*_;break;case"ZXY":this._x=d*f*u-c*p*_,this._y=c*p*u+d*f*_,this._z=c*f*_+d*p*u,this._w=c*f*u-d*p*_;break;case"ZYX":this._x=d*f*u-c*p*_,this._y=c*p*u+d*f*_,this._z=c*f*_-d*p*u,this._w=c*f*u+d*p*_;break;case"YZX":this._x=d*f*u+c*p*_,this._y=c*p*u+d*f*_,this._z=c*f*_-d*p*u,this._w=c*f*u-d*p*_;break;case"XZY":this._x=d*f*u-c*p*_,this._y=c*p*u-d*f*_,this._z=c*f*_+d*p*u,this._w=c*f*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=i+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Be(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),u=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,i=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*f,this.y=i+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ta.copy(this).projectOnVector(e),this.sub(ta)}reflect(e){return this.sub(ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Be(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ta=new H,Jc=new Ls;class We{constructor(e,t,i,s,r,o,a,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],p=i[5],_=i[8],x=s[0],m=s[3],h=s[6],E=s[1],b=s[4],M=s[7],A=s[2],R=s[5],L=s[8];return r[0]=o*x+a*E+l*A,r[3]=o*m+a*b+l*R,r[6]=o*h+a*M+l*L,r[1]=c*x+f*E+u*A,r[4]=c*m+f*b+u*R,r[7]=c*h+f*M+u*L,r[2]=d*x+p*E+_*A,r[5]=d*m+p*b+_*R,r[8]=d*h+p*M+_*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,d=a*l-f*r,p=c*r-o*l,_=t*u+i*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=u*x,e[1]=(s*c-f*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(na.makeScale(e,t)),this}rotate(e){return this.premultiply(na.makeRotation(-e)),this}translate(e,t){return this.premultiply(na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const na=new We;function pd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mm(){const n=Co("canvas");return n.style.display="block",n}const Qc={};function cr(n){n in Qc||(Qc[n]=!0,console.warn(n))}function gm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const eu=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){const n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:e,whitePoint:i,transfer:Ao,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}const tt=_m();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ki;class xm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ki===void 0&&(ki=Co("canvas")),ki.width=e.width,ki.height=e.height;const s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ki}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Co("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($n(t[i]/255)*255):t[i]=$n(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vm=0;class dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ia(s[o].image)):r.push(ia(s[o]))}else r=ia(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mm=0;const sa=new H;class Ot extends Ds{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=Ei,s=Ei,r=Pn,o=bi,a=Sn,l=Tn,c=Ot.DEFAULT_ANISOTROPY,f=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Kn(),this.name="",this.source=new dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sa).x}get height(){return this.source.getSize(sa).y}get depth(){return this.source.getSize(sa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ol:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ol:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=sd;Ot.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],p=l[5],_=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,M=(p+1)/2,A=(h+1)/2,R=(f+d)/4,L=(u+x)/4,z=(_+m)/4;return b>M&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=R/i,r=L/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=R/s,r=z/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=L/r,s=z/r),this.set(i,s,r,t),this}let E=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(u-x)/E,this.z=(d-f)/E,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this.w=Be(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this.w=Be(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sm extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Ot(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new dc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends Sm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class md extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ym extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),yr.subVectors(this.max,ks),Hi.subVectors(e.a,ks),Fi.subVectors(e.b,ks),Oi.subVectors(e.c,ks),Qn.subVectors(Fi,Hi),ei.subVectors(Oi,Fi),pi.subVectors(Hi,Oi);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-pi.z,pi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,pi.z,0,-pi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-pi.y,pi.x,0];return!ra(t,Hi,Fi,Oi,yr)||(t=[1,0,0,0,1,0,0,0,1],!ra(t,Hi,Fi,Oi,yr))?!1:(Tr.crossVectors(Qn,ei),t=[Tr.x,Tr.y,Tr.z],ra(t,Hi,Fi,Oi,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new H,new H,new H,new H,new H,new H,new H,new H],pn=new H,Sr=new fi,Hi=new H,Fi=new H,Oi=new H,Qn=new H,ei=new H,pi=new H,ks=new H,yr=new H,Tr=new H,mi=new H;function ra(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){mi.fromArray(n,r);const a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),f=i.dot(mi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Tm=new fi,Hs=new H,oa=new H;class Is{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Tm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);const t=Hs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Hs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(oa)),this.expandByPoint(Hs.copy(e.center).sub(oa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Nn=new H,aa=new H,Er=new H,ti=new H,la=new H,br=new H,ca=new H;class hc{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){aa.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(aa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Er),a=ti.dot(this.direction),l=-ti.dot(Er),c=ti.lengthSq(),f=Math.abs(1-o*o);let u,d,p,_;if(f>0)if(u=o*l-a,d=o*a-l,_=r*f,u>=0)if(d>=-_)if(d<=_){const x=1/f;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(aa).addScaledVector(Er,d),p}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);const i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,i,s,r){la.subVectors(t,e),br.subVectors(i,e),ca.crossVectors(la,br);let o=this.direction.dot(ca),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,e);const l=a*this.direction.dot(br.crossVectors(ti,br));if(l<0)return null;const c=a*this.direction.dot(la.cross(ti));if(c<0||l+c>o)return null;const f=-a*ti.dot(ca);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,s,r,o,a,l,c,f,u,d,p,_,x,m){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,f,u,d,p,_,x,m)}set(e,t,i,s,r,o,a,l,c,f,u,d,p,_,x,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=u,h[14]=d,h[3]=p,h[7]=_,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*f,p=o*u,_=a*f,x=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=p+_*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=_+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*f,p=l*u,_=c*f,x=c*u;t[0]=d+x*a,t[4]=_*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=p*a-_,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*f,p=l*u,_=c*f,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*f,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*f,p=o*u,_=a*f,x=a*u;t[0]=l*f,t[4]=_*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,_=a*l,x=a*c;t[0]=l*f,t[4]=x-d*u,t[8]=_*u+p,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=p*u+_,t[10]=d-x*u}else if(e.order==="XZY"){const d=o*l,p=o*c,_=a*l,x=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+x,t[5]=o*f,t[9]=p*u-_,t[2]=_*u-p,t[6]=a*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Em,e,bm)}lookAt(e,t,i){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ni.crossVectors(i,Qt),ni.lengthSq()===0&&(Math.abs(i.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ni.crossVectors(i,Qt)),ni.normalize(),Ar.crossVectors(Qt,ni),s[0]=ni.x,s[4]=Ar.x,s[8]=Qt.x,s[1]=ni.y,s[5]=Ar.y,s[9]=Qt.y,s[2]=ni.z,s[6]=Ar.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],p=i[13],_=i[2],x=i[6],m=i[10],h=i[14],E=i[3],b=i[7],M=i[11],A=i[15],R=s[0],L=s[4],z=s[8],T=s[12],S=s[1],w=s[5],N=s[9],Y=s[13],$=s[2],D=s[6],I=s[10],X=s[14],G=s[3],ie=s[7],le=s[11],he=s[15];return r[0]=o*R+a*S+l*$+c*G,r[4]=o*L+a*w+l*D+c*ie,r[8]=o*z+a*N+l*I+c*le,r[12]=o*T+a*Y+l*X+c*he,r[1]=f*R+u*S+d*$+p*G,r[5]=f*L+u*w+d*D+p*ie,r[9]=f*z+u*N+d*I+p*le,r[13]=f*T+u*Y+d*X+p*he,r[2]=_*R+x*S+m*$+h*G,r[6]=_*L+x*w+m*D+h*ie,r[10]=_*z+x*N+m*I+h*le,r[14]=_*T+x*Y+m*X+h*he,r[3]=E*R+b*S+M*$+A*G,r[7]=E*L+b*w+M*D+A*ie,r[11]=E*z+b*N+M*I+A*le,r[15]=E*T+b*Y+M*X+A*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],p=e[14],_=e[3],x=e[7],m=e[11],h=e[15];return _*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*f-r*l*f)+m*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*f-i*c*f)+h*(-s*a*f-t*l*u+t*a*d+s*o*u-i*o*d+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],p=e[11],_=e[12],x=e[13],m=e[14],h=e[15],E=u*m*c-x*d*c+x*l*p-a*m*p-u*l*h+a*d*h,b=_*d*c-f*m*c-_*l*p+o*m*p+f*l*h-o*d*h,M=f*x*c-_*u*c+_*a*p-o*x*p-f*a*h+o*u*h,A=_*u*l-f*x*l-_*a*d+o*x*d+f*a*m-o*u*m,R=t*E+i*b+s*M+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return e[0]=E*L,e[1]=(x*d*r-u*m*r-x*s*p+i*m*p+u*s*h-i*d*h)*L,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*h+i*l*h)*L,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*L,e[4]=b*L,e[5]=(f*m*r-_*d*r+_*s*p-t*m*p-f*s*h+t*d*h)*L,e[6]=(_*l*r-o*m*r-_*s*c+t*m*c+o*s*h-t*l*h)*L,e[7]=(o*d*r-f*l*r+f*s*c-t*d*c-o*s*p+t*l*p)*L,e[8]=M*L,e[9]=(_*u*r-f*x*r-_*i*p+t*x*p+f*i*h-t*u*h)*L,e[10]=(o*x*r-_*a*r+_*i*c-t*x*c-o*i*h+t*a*h)*L,e[11]=(f*a*r-o*u*r-f*i*c+t*u*c+o*i*p-t*a*p)*L,e[12]=A*L,e[13]=(f*x*s-_*u*s+_*i*d-t*x*d-f*i*m+t*u*m)*L,e[14]=(_*a*s-o*x*s-_*i*l+t*x*l+o*i*m-t*a*m)*L,e[15]=(o*u*s-f*a*s+f*i*l-t*u*l-o*i*d+t*a*d)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,u=a+a,d=r*c,p=r*f,_=r*u,x=o*f,m=o*u,h=a*u,E=l*c,b=l*f,M=l*u,A=i.x,R=i.y,L=i.z;return s[0]=(1-(x+h))*A,s[1]=(p+M)*A,s[2]=(_-b)*A,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(d+h))*R,s[6]=(m+E)*R,s[7]=0,s[8]=(_+b)*L,s[9]=(m-E)*L,s[10]=(1-(d+x))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Bi.set(s[0],s[1],s[2]).length();const o=Bi.set(s[4],s[5],s[6]).length(),a=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);const c=1/r,f=1/o,u=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=f,mn.elements[5]*=f,mn.elements[6]*=f,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Dn,l=!1){const c=this.elements,f=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let _,x;if(l)_=r/(o-r),x=o*r/(o-r);else if(a===Dn)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ro)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Dn,l=!1){const c=this.elements,f=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let _,x;if(l)_=1/(o-r),x=o/(o-r);else if(a===Dn)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ro)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bi=new H,mn=new _t,Em=new H(0,0,0),bm=new H(1,1,1),ni=new H,Ar=new H,Qt=new H,nu=new _t,iu=new Ls;class jn{constructor(e=0,t=0,i=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class pc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Am=0;const su=new H,Gi=new Ls,kn=new _t,Rr=new H,Fs=new H,Rm=new H,Cm=new Ls,ru=new H(1,0,0),ou=new H(0,1,0),au=new H(0,0,1),lu={type:"added"},wm={type:"removed"},Vi={type:"childadded",child:null},ua={type:"childremoved",child:null};class Yt extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new H,t=new jn,i=new Ls,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new We}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rr.copy(e):Rr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Fs,Rr,this.up):kn.lookAt(Rr,Fs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(kn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),ua.child=e,this.dispatchEvent(ua),ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Yt.DEFAULT_UP=new H(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new H,Hn=new H,fa=new H,Fn=new H,Wi=new H,Xi=new H,cu=new H,da=new H,ha=new H,pa=new H,ma=new ft,ga=new ft,_a=new ft;class hn{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gn.subVectors(s,t),Hn.subVectors(i,t),fa.subVectors(e,t);const o=gn.dot(gn),a=gn.dot(Hn),l=gn.dot(fa),c=Hn.dot(Hn),f=Hn.dot(fa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-a*f)*d,_=(o*f-a*l)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ma.setScalar(0),ga.setScalar(0),_a.setScalar(0),ma.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,i),_a.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ma,r.x),o.addScaledVector(ga,r.y),o.addScaledVector(_a,r.z),o}static isFrontFacing(e,t,i,s){return gn.subVectors(i,t),Hn.subVectors(e,t),gn.cross(Hn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),gn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return hn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Wi.subVectors(s,i),Xi.subVectors(r,i),da.subVectors(e,i);const l=Wi.dot(da),c=Xi.dot(da);if(l<=0&&c<=0)return t.copy(i);ha.subVectors(e,s);const f=Wi.dot(ha),u=Xi.dot(ha);if(f>=0&&u<=f)return t.copy(s);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Wi,o);pa.subVectors(e,r);const p=Wi.dot(pa),_=Xi.dot(pa);if(_>=0&&p<=_)return t.copy(r);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Xi,a);const m=f*_-p*u;if(m<=0&&u-f>=0&&p-_>=0)return cu.subVectors(r,s),a=(u-f)/(u-f+(p-_)),t.copy(s).addScaledVector(cu,a);const h=1/(m+x+d);return o=x*h,a=d*h,t.copy(i).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function xa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=fc(e,1),t=Be(t,0,1),i=Be(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xa(o,r,e+1/3),this.g=xa(o,r,e),this.b=xa(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){const i=gd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return tt.workingToColorSpace(Ht.copy(this),e),Math.round(Be(Ht.r*255,0,255))*65536+Math.round(Be(Ht.g*255,0,255))*256+Math.round(Be(Ht.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ht.copy(this),t);const i=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=sn){tt.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,s=Ht.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(Cr);const i=js(ii.h,Cr.h,t),s=js(ii.s,Cr.s,t),r=js(ii.l,Cr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new qe;qe.NAMES=gd;let Pm=0;class Us extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=ps,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Za,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$a&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Jn extends Us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new H,wr=new Ue;let Dm=0;class an{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}}class _d extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xd extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class it extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Lm=0;const un=new _t,va=new Yt,Yi=new H,en=new fi,Os=new fi,Dt=new H;class ot extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pd(e)?xd:_d)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(en.min,Os.min),en.expandByPoint(Dt),Dt.addVectors(en.max,Os.max),en.expandByPoint(Dt)):(en.expandByPoint(Os.min),en.expandByPoint(Os.max))}en.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Dt.fromBufferAttribute(a,c),l&&(Yi.fromBufferAttribute(e,c),Dt.add(Yi)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let z=0;z<i.count;z++)a[z]=new H,l[z]=new H;const c=new H,f=new H,u=new H,d=new Ue,p=new Ue,_=new Ue,x=new H,m=new H;function h(z,T,S){c.fromBufferAttribute(i,z),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,z),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,S),f.sub(c),u.sub(c),p.sub(d),_.sub(d);const w=1/(p.x*_.y-_.x*p.y);isFinite(w)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(w),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(w),a[z].add(x),a[T].add(x),a[S].add(x),l[z].add(m),l[T].add(m),l[S].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let z=0,T=E.length;z<T;++z){const S=E[z],w=S.start,N=S.count;for(let Y=w,$=w+N;Y<$;Y+=3)h(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const b=new H,M=new H,A=new H,R=new H;function L(z){A.fromBufferAttribute(s,z),R.copy(A);const T=a[z];b.copy(T),b.sub(A.multiplyScalar(A.dot(T))).normalize(),M.crossVectors(R,T);const w=M.dot(l[z])<0?-1:1;o.setXYZW(z,b.x,b.y,b.z,w)}for(let z=0,T=E.length;z<T;++z){const S=E[z],w=S.start,N=S.count;for(let Y=w,$=w+N;Y<$;Y+=3)L(e.getX(Y+0)),L(e.getX(Y+1)),L(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,f=new H,u=new H;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,u=a.normalized,d=new c.constructor(l.length*f);let p=0,_=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*f;for(let h=0;h<f;h++)d[_++]=c[p++]}return new an(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ot,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){const d=c[f],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uu=new _t,gi=new hc,Pr=new Is,fu=new H,Dr=new H,Lr=new H,Ir=new H,Ma=new H,Ur=new H,du=new H,zr=new H;class Lt extends Yt{constructor(e=new ot,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],u=r[l];f!==0&&(Ma.fromBufferAttribute(u,e),o?Ur.addScaledVector(Ma,f):Ur.addScaledVector(Ma.sub(t),f))}t.add(Ur)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(Pr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Pr,fu)===null||gi.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(uu.copy(r).invert(),gi.copy(e.ray).applyMatrix4(uu),!(i.boundingBox!==null&&gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const m=d[_],h=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,A=b;M<A;M+=3){const R=a.getX(M),L=a.getX(M+1),z=a.getX(M+2);s=Nr(this,h,e,i,c,f,u,R,L,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=_,h=x;m<h;m+=3){const E=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=Nr(this,o,e,i,c,f,u,E,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const m=d[_],h=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,A=b;M<A;M+=3){const R=M,L=M+1,z=M+2;s=Nr(this,h,e,i,c,f,u,R,L,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=_,h=x;m<h;m+=3){const E=m,b=m+1,M=m+2;s=Nr(this,o,e,i,c,f,u,E,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Im(n,e,t,i,s,r,o,a){let l;if(e.side===Zt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ui,a),l===null)return null;zr.copy(a),zr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(zr);return c<t.near||c>t.far?null:{distance:c,point:zr.clone(),object:n}}function Nr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Dr),n.getVertexPosition(l,Lr),n.getVertexPosition(c,Ir);const f=Im(n,e,t,i,Dr,Lr,Ir,du);if(f){const u=new H;hn.getBarycoord(du,Dr,Lr,Ir,u),s&&(f.uv=hn.getInterpolatedAttribute(s,a,l,c,u,new Ue)),r&&(f.uv1=hn.getInterpolatedAttribute(r,a,l,c,u,new Ue)),o&&(f.normal=hn.getInterpolatedAttribute(o,a,l,c,u,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new H,materialIndex:0};hn.getNormal(Dr,Lr,Ir,d.normal),f.face=d,f.barycoord=u}return f}class hr extends ot{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],u=[];let d=0,p=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(u,2));function _(x,m,h,E,b,M,A,R,L,z,T){const S=M/L,w=A/z,N=M/2,Y=A/2,$=R/2,D=L+1,I=z+1;let X=0,G=0;const ie=new H;for(let le=0;le<I;le++){const he=le*w-Y;for(let ke=0;ke<D;ke++){const je=ke*S-N;ie[x]=je*E,ie[m]=he*b,ie[h]=$,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[m]=0,ie[h]=R>0?1:-1,f.push(ie.x,ie.y,ie.z),u.push(ke/L),u.push(1-le/z),X+=1}}for(let le=0;le<z;le++)for(let he=0;he<L;he++){const ke=d+he+D*le,je=d+he+D*(le+1),Je=d+(he+1)+D*(le+1),Ge=d+(he+1)+D*le;l.push(ke,je,Ge),l.push(je,Je,Ge),G+=6}a.addGroup(p,G,T),p+=G,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ys(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){const e={};for(let t=0;t<n.length;t++){const i=ys(n[t]);for(const s in i)e[s]=i[s]}return e}function Um(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Ts={clone:ys,merge:Wt};var zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends Us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Md extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new H,hu=new Ue,pu=new Ue;class fn extends Md{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,hu,pu),t.subVectors(pu,hu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qi=-90,Ki=1;class km extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(qi,Ki,e,t);s.layers=this.layers,this.add(s);const r=new fn(qi,Ki,e,t);r.layers=this.layers,this.add(r);const o=new fn(qi,Ki,e,t);o.layers=this.layers,this.add(o);const a=new fn(qi,Ki,e,t);a.layers=this.layers,this.add(a);const l=new fn(qi,Ki,e,t);l.layers=this.layers,this.add(l);const c=new fn(qi,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(u,d,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Sd extends Ot{constructor(e=[],t=vs,i,s,r,o,a,l,c,f){super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hm extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Sd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Yn});r.uniforms.tEquirect.value=t;const o=new Lt(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=Pn),new km(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class Ai extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fm={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class mc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new mc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Om extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class yd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new H;class Ln{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Mn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ln(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Td extends Us{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $i;const Bs=new H,Zi=new H,ji=new H,Ji=new Ue,Gs=new Ue,Ed=new _t,kr=new H,Vs=new H,Hr=new H,mu=new Ue,ya=new Ue,gu=new Ue;class Bm extends Yt{constructor(e=new Td){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yd(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new Ln(i,3,0,!1)),$i.setAttribute("uv",new Ln(i,2,3,!1))}this.geometry=$i,this.material=e,this.center=new Ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zi.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zi.multiplyScalar(-ji.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Fr(kr.set(-.5,-.5,0),ji,o,Zi,s,r),Fr(Vs.set(.5,-.5,0),ji,o,Zi,s,r),Fr(Hr.set(.5,.5,0),ji,o,Zi,s,r),mu.set(0,0),ya.set(1,0),gu.set(1,1);let a=e.ray.intersectTriangle(kr,Vs,Hr,!1,Bs);if(a===null&&(Fr(Vs.set(-.5,.5,0),ji,o,Zi,s,r),ya.set(0,1),a=e.ray.intersectTriangle(kr,Hr,Vs,!1,Bs),a===null))return;const l=e.ray.origin.distanceTo(Bs);l<e.near||l>e.far||t.push({distance:l,point:Bs.clone(),uv:hn.getInterpolation(Bs,kr,Vs,Hr,mu,ya,gu,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Fr(n,e,t,i,s,r){Ji.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Gs.x=r*Ji.x-s*Ji.y,Gs.y=s*Ji.x+r*Ji.y):Gs.copy(Ji),n.copy(e),n.x+=Gs.x,n.y+=Gs.y,n.applyMatrix4(Ed)}const Ta=new H,Gm=new H,Vm=new We;class ai{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ta.subVectors(i,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ta),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Vm.getNormalMatrix(e),s=this.coplanarPoint(Ta).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Is,Wm=new Ue(.5,.5),Or=new H;class bd{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,o=new ai){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dn,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],u=r[5],d=r[6],p=r[7],_=r[8],x=r[9],m=r[10],h=r[11],E=r[12],b=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,p-f,h-_,A-E).normalize(),s[1].setComponents(c+o,p+f,h+_,A+E).normalize(),s[2].setComponents(c+a,p+u,h+x,A+b).normalize(),s[3].setComponents(c-a,p-u,h-x,A-b).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,p-d,h-m,A-M).normalize();else if(s[4].setComponents(c-l,p-d,h-m,A-M).normalize(),t===Dn)s[5].setComponents(c+l,p+d,h+m,A+M).normalize();else if(t===Ro)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=Wm.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Or.x=s.normal.x>0?e.max.x:e.min.x,Or.y=s.normal.y>0?e.max.y:e.min.y,Or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gc extends Us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wo=new H,Po=new H,_u=new _t,Ws=new hc,Br=new Is,Ea=new H,xu=new H;class Xm extends Yt{constructor(e=new ot,t=new gc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)wo.fromBufferAttribute(t,s-1),Po.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=wo.distanceTo(Po);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,e.ray.intersectsSphere(Br)===!1)return;_u.copy(s).invert(),Ws.copy(e.ray).applyMatrix4(_u);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let x=p,m=_-1;x<m;x+=c){const h=f.getX(x),E=f.getX(x+1),b=Gr(this,e,Ws,l,h,E,x);b&&t.push(b)}if(this.isLineLoop){const x=f.getX(_-1),m=f.getX(p),h=Gr(this,e,Ws,l,x,m,_-1);h&&t.push(h)}}else{const p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let x=p,m=_-1;x<m;x+=c){const h=Gr(this,e,Ws,l,x,x+1,x);h&&t.push(h)}if(this.isLineLoop){const x=Gr(this,e,Ws,l,_-1,p,_-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gr(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(wo.fromBufferAttribute(a,s),Po.fromBufferAttribute(a,r),t.distanceSqToSegment(wo,Po,Ea,xu)>i)return;Ea.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ea);if(!(c<e.near||c>e.far))return{distance:c,point:xu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const vu=new H,Mu=new H;class Ad extends Xm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)vu.fromBufferAttribute(t,s),Mu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vu.distanceTo(Mu);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Su extends Ot{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=rn,this.minFilter=rn,this.generateMipmaps=!1,this.needsUpdate=!0}}class Ym extends Ot{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rd extends Ot{constructor(e,t,i=Ui,s,r,o,a=rn,l=rn,c,f=or,u=1){if(f!==or&&f!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Cd extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _c extends ot{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],d=[],p=[];let _=0;const x=[],m=i/2;let h=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(p,2));function E(){const M=new H,A=new H;let R=0;const L=(t-e)/i;for(let z=0;z<=r;z++){const T=[],S=z/r,w=S*(t-e)+e;for(let N=0;N<=s;N++){const Y=N/s,$=Y*l+a,D=Math.sin($),I=Math.cos($);A.x=w*D,A.y=-S*i+m,A.z=w*I,u.push(A.x,A.y,A.z),M.set(D,L,I).normalize(),d.push(M.x,M.y,M.z),p.push(Y,1-S),T.push(_++)}x.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){const S=x[T][z],w=x[T+1][z],N=x[T+1][z+1],Y=x[T][z+1];(e>0||T!==0)&&(f.push(S,w,Y),R+=3),(t>0||T!==r-1)&&(f.push(w,N,Y),R+=3)}c.addGroup(h,R,0),h+=R}function b(M){const A=_,R=new Ue,L=new H;let z=0;const T=M===!0?e:t,S=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),_++;const w=_;for(let N=0;N<=s;N++){const $=N/s*l+a,D=Math.cos($),I=Math.sin($);L.x=T*I,L.y=m*S,L.z=T*D,u.push(L.x,L.y,L.z),d.push(0,S,0),R.x=D*.5+.5,R.y=I*.5*S+.5,p.push(R.x,R.y),_++}for(let N=0;N<s;N++){const Y=A+N,$=w+N;M===!0?f.push($,$+1,Y):f.push($+1,$,Y),z+=3}c.addGroup(h,z,M===!0?1:2),h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xc extends _c{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new xc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wo extends ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,u=e/a,d=t/l,p=[],_=[],x=[],m=[];for(let h=0;h<f;h++){const E=h*d-o;for(let b=0;b<c;b++){const M=b*u-r;_.push(M,-E,0),x.push(0,0,1),m.push(b/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let E=0;E<a;E++){const b=E+c*h,M=E+c*(h+1),A=E+1+c*(h+1),R=E+1+c*h;p.push(b,M,R),p.push(M,A,R)}this.setIndex(p),this.setAttribute("position",new it(_,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.width,e.height,e.widthSegments,e.heightSegments)}}class qm extends ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new H,r=new H;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,f=l.length;c<f;++c){const u=l[c],d=u.start,p=u.count;for(let _=d,x=d+p;_<x;_+=3)for(let m=0;m<3;m++){const h=a.getX(_+m),E=a.getX(_+(m+1)%3);s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,E),yu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const f=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,u),yu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new it(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function yu(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class Km extends Us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $m extends Us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class wd extends Md{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zm extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class jm extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Jm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class kl extends yd{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Tu=new _t;class Qm{constructor(e,t,i=0,s=1/0){this.ray=new hc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(e,t=!0,i=[]){return Hl(e,this,i,t),i.sort(Eu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hl(e[s],this,i,t);return i.sort(Eu),i}}function Eu(n,e){return n.distance-e.distance}function Hl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Hl(r[o],e,t,!0)}}const bu=new H,Vr=new H,Qi=new H,es=new H,ba=new H,e0=new H,t0=new H;class n0{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){bu.subVectors(e,this.start),Vr.subVectors(this.end,this.start);const i=Vr.dot(Vr);let r=Vr.dot(bu)/i;return t&&(r=Be(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=e0,i=t0){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,f=e.end;Qi.subVectors(c,a),es.subVectors(f,l),ba.subVectors(a,l);const u=Qi.dot(Qi),d=es.dot(es),p=es.dot(ba);if(u<=s&&d<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(u<=s)r=0,o=p/d,o=Be(o,0,1);else{const _=Qi.dot(ba);if(d<=s)o=0,r=Be(-_/u,0,1);else{const x=Qi.dot(es),m=u*d-x*x;m!==0?r=Be((x*p-_*d)/m,0,1):r=0,o=(x*r+p)/d,o<0?(o=0,r=Be(-_/u,0,1)):o>1&&(o=1,r=Be((x-_)/u,0,1))}}return t.copy(a).add(Qi.multiplyScalar(r)),i.copy(l).add(es.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class i0 extends Ad{constructor(e=10,t=10,i=4473924,s=8947848){i=new qe(i),s=new qe(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,p=0,_=-a;d<=t;d++,_+=o){l.push(-a,0,_,a,0,_),l.push(_,0,-a,_,0,a);const x=d===r?i:s;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}const f=new ot;f.setAttribute("position",new it(l,3)),f.setAttribute("color",new it(c,3));const u=new gc({vertexColors:!0,toneMapped:!1});super(f,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Au(n,e,t,i){const s=s0(i);switch(t){case cd:return n*e;case fd:return n*e/s.components*s.byteLength;case lc:return n*e/s.components*s.byteLength;case dd:return n*e*2/s.components*s.byteLength;case cc:return n*e*2/s.components*s.byteLength;case ud:return n*e*3/s.components*s.byteLength;case Sn:return n*e*4/s.components*s.byteLength;case uc:return n*e*4/s.components*s.byteLength;case co:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fo:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:case fl:return Math.max(n,16)*Math.max(e,8)/4;case ll:case ul:return Math.max(n,8)*Math.max(e,8)/2;case dl:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wl:case Pl:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ll:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ul:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(n){switch(n){case Tn:case rd:return{byteLength:1,components:1};case sr:case od:case qn:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case Ui:case rc:case Wn:return{byteLength:4,components:1};case ad:case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);function Pd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function r0(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,f);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){const _=u[d],x=u[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){const x=u[p];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,P0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,sg=`struct PhysicalMaterial {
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
}`,rg=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,D_=`#define TOON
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
}`,L_=`#define TOON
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
}`,I_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,H_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:h0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:_0,bsdfs:x0,iridescence_fragment:v0,bumpmap_pars_fragment:M0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:b0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:w0,cube_uv_reflection_fragment:P0,defaultnormal_vertex:D0,displacementmap_pars_vertex:L0,displacementmap_vertex:I0,emissivemap_fragment:U0,emissivemap_pars_fragment:z0,colorspace_fragment:N0,colorspace_pars_fragment:k0,envmap_fragment:H0,envmap_common_pars_fragment:F0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:J0,envmap_vertex:G0,fog_vertex:V0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:Y0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:K0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:Z0,lights_pars_begin:j0,lights_toon_fragment:Q0,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:og,lights_fragment_end:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:fg,map_fragment:dg,map_pars_fragment:hg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:_g,morphinstance_vertex:xg,morphcolor_vertex:vg,morphnormal_vertex:Mg,morphtarget_pars_vertex:Sg,morphtarget_vertex:yg,normal_fragment_begin:Tg,normal_fragment_maps:Eg,normal_pars_fragment:bg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Lg,opaque_fragment:Ig,packing:Ug,premultiplied_alpha_fragment:zg,project_vertex:Ng,dithering_fragment:kg,dithering_pars_fragment:Hg,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:Yg,skinning_vertex:qg,skinnormal_vertex:Kg,specularmap_fragment:$g,specularmap_pars_fragment:Zg,tonemapping_fragment:jg,tonemapping_pars_fragment:Jg,transmission_fragment:Qg,transmission_pars_fragment:e_,uv_pars_fragment:t_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:u_,depth_vert:f_,depth_frag:d_,distanceRGBA_vert:h_,distanceRGBA_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:__,linedashed_frag:x_,meshbasic_vert:v_,meshbasic_frag:M_,meshlambert_vert:S_,meshlambert_frag:y_,meshmatcap_vert:T_,meshmatcap_frag:E_,meshnormal_vert:b_,meshnormal_frag:A_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:w_,meshphysical_frag:P_,meshtoon_vert:D_,meshtoon_frag:L_,points_vert:I_,points_frag:U_,shadow_vert:z_,shadow_frag:N_,sprite_vert:k_,sprite_frag:H_},fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Kt={basic:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Wt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Wt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Wt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Wt([fe.points,fe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Wt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Wt([fe.common,fe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Wt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Wt([fe.sprite,fe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Wt([fe.common,fe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Wt([fe.lights,fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Kt.physical={uniforms:Wt([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Wr={r:0,b:0,g:0},xi=new jn,F_=new _t;function O_(n,e,t,i,s,r,o){const a=new qe(0);let l=r===!0?0:1,c,f,u=null,d=0,p=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function x(b){let M=!1;const A=_(b);A===null?h(a,l):A&&A.isColor&&(h(A,1),M=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){const A=_(M);A&&(A.isCubeTexture||A.mapping===Vo)?(f===void 0&&(f=new Lt(new hr(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ys(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,L,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),xi.copy(M.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(xi)),f.material.toneMapped=tt.getTransfer(A.colorSpace)!==lt,(u!==A||d!==A.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,u=A,d=A.version,p=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Lt(new Wo(2,2),new Xt({name:"BackgroundMaterial",uniforms:ys(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=tt.getTransfer(A.colorSpace)!==lt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,M){b.getRGB(Wr,vd(n)),i.buffers.color.setClear(Wr.r,Wr.g,Wr.b,M,o)}function E(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:x,addToRenderList:m,dispose:E}}function B_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,w,N,Y,$){let D=!1;const I=u(Y,N,w);r!==I&&(r=I,c(r.object)),D=p(S,Y,N,$),D&&_(S,Y,N,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,M(S,w,N,Y),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function u(S,w,N){const Y=N.wireframe===!0;let $=i[S.id];$===void 0&&($={},i[S.id]=$);let D=$[w.id];D===void 0&&(D={},$[w.id]=D);let I=D[Y];return I===void 0&&(I=d(l()),D[Y]=I),I}function d(S){const w=[],N=[],Y=[];for(let $=0;$<t;$++)w[$]=0,N[$]=0,Y[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:Y,object:S,attributes:{},index:null}}function p(S,w,N,Y){const $=r.attributes,D=w.attributes;let I=0;const X=N.getAttributes();for(const G in X)if(X[G].location>=0){const le=$[G];let he=D[G];if(he===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),le===void 0||le.attribute!==he||he&&le.data!==he.data)return!0;I++}return r.attributesNum!==I||r.index!==Y}function _(S,w,N,Y){const $={},D=w.attributes;let I=0;const X=N.getAttributes();for(const G in X)if(X[G].location>=0){let le=D[G];le===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(le=S.instanceColor));const he={};he.attribute=le,le&&le.data&&(he.data=le.data),$[G]=he,I++}r.attributes=$,r.attributesNum=I,r.index=Y}function x(){const S=r.newAttributes;for(let w=0,N=S.length;w<N;w++)S[w]=0}function m(S){h(S,0)}function h(S,w){const N=r.newAttributes,Y=r.enabledAttributes,$=r.attributeDivisors;N[S]=1,Y[S]===0&&(n.enableVertexAttribArray(S),Y[S]=1),$[S]!==w&&(n.vertexAttribDivisor(S,w),$[S]=w)}function E(){const S=r.newAttributes,w=r.enabledAttributes;for(let N=0,Y=w.length;N<Y;N++)w[N]!==S[N]&&(n.disableVertexAttribArray(N),w[N]=0)}function b(S,w,N,Y,$,D,I){I===!0?n.vertexAttribIPointer(S,w,N,$,D):n.vertexAttribPointer(S,w,N,Y,$,D)}function M(S,w,N,Y){x();const $=Y.attributes,D=N.getAttributes(),I=w.defaultAttributeValues;for(const X in D){const G=D[X];if(G.location>=0){let ie=$[X];if(ie===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){const le=ie.normalized,he=ie.itemSize,ke=e.get(ie);if(ke===void 0)continue;const je=ke.buffer,Je=ke.type,Ge=ke.bytesPerElement,j=Je===n.INT||Je===n.UNSIGNED_INT||ie.gpuType===rc;if(ie.isInterleavedBufferAttribute){const te=ie.data,g=te.stride,U=ie.offset;if(te.isInstancedInterleavedBuffer){for(let F=0;F<G.locationSize;F++)h(G.location+F,te.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let F=0;F<G.locationSize;F++)m(G.location+F);n.bindBuffer(n.ARRAY_BUFFER,je);for(let F=0;F<G.locationSize;F++)b(G.location+F,he/G.locationSize,Je,le,g*Ge,(U+he/G.locationSize*F)*Ge,j)}else{if(ie.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)h(G.location+te,ie.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);n.bindBuffer(n.ARRAY_BUFFER,je);for(let te=0;te<G.locationSize;te++)b(G.location+te,he/G.locationSize,Je,le,he*Ge,he/G.locationSize*te*Ge,j)}}else if(I!==void 0){const le=I[X];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(G.location,le);break;case 3:n.vertexAttrib3fv(G.location,le);break;case 4:n.vertexAttrib4fv(G.location,le);break;default:n.vertexAttrib1fv(G.location,le)}}}}E()}function A(){z();for(const S in i){const w=i[S];for(const N in w){const Y=w[N];for(const $ in Y)f(Y[$].object),delete Y[$];delete w[N]}delete i[S]}}function R(S){if(i[S.id]===void 0)return;const w=i[S.id];for(const N in w){const Y=w[N];for(const $ in Y)f(Y[$].object),delete Y[$];delete w[N]}delete i[S.id]}function L(S){for(const w in i){const N=i[w];if(N[S.id]===void 0)continue;const Y=N[S.id];for(const $ in Y)f(Y[$].object),delete Y[$];delete N[S.id]}}function z(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function G_(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),t.update(f,i,u))}function a(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=f[_];t.update(p,i,1)}function l(c,f,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],f[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,u);let _=0;for(let x=0;x<u;x++)_+=f[x]*d[x];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function V_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Sn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const z=L===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Tn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Wn&&!z)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:A,maxSamples:R}}function W_(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new ai,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,p){const _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!s||_===null||_.length===0||r&&!m)r?f(null):c();else{const E=r?0:i,b=E*4;let M=h.clippingState||null;l.value=M,M=f(_,d,b,p);for(let A=0;A!==b;++A)M[A]=t[A];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,p,_){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const h=p+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,M=p;b!==x;++b,M+=4)o.copy(u[b]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function X_(n){let e=new WeakMap;function t(o,a){return a===sl?o.mapping=vs:a===rl&&(o.mapping=Ms),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===sl||a===rl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Hm(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const rs=4,Ru=[.125,.215,.35,.446,.526,.582],yi=20,Aa=new wd,Cu=new qe;let Ra=null,Ca=0,wa=0,Pa=!1;const Mi=(1+Math.sqrt(5))/2,ts=1/Mi,wu=[new H(-Mi,ts,0),new H(Mi,ts,0),new H(-ts,0,Mi),new H(ts,0,Mi),new H(0,Mi,-ts),new H(0,Mi,ts),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Y_=new H;class Pu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=Y_}=r;Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ra,Ca,wa),this._renderer.xr.enabled=Pa,e.scissorTest=!1,Xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:qn,format:Sn,colorSpace:Ss,depthBuffer:!1},s=Du(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q_(r)),this._blurMaterial=K_(r,e,t)}return s}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Aa)}_sceneToCubeUV(e,t,i,s,r){const l=new fn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Cu),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new Jn({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new Lt(new hr,x);let h=!1;const E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,h=!0):(x.color.copy(Cu),h=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[b]));const A=this._cubeSize;Xr(s,M*A,b>2?A:0,A,A),u.setRenderTarget(s),h&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===vs||e.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Xr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Aa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wu[(s-r-1)%wu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Lt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*yi-1),x=r/_,m=isFinite(r)?1+Math.floor(f*x):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);const h=[];let E=0;for(let L=0;L<yi;++L){const z=L/x,T=Math.exp(-z*z/2);h.push(T),L===0?E+=T:L<m&&(E+=2*T)}for(let L=0;L<h.length;L++)h[L]=h[L]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=_,d.mipInt.value=b-i;const M=this._sizeLods[s],A=3*M*(s>b-rs?s-b+rs:0),R=4*(this._cubeSize-M);Xr(t,A,R,3*M,2*M),l.setRenderTarget(t),l.render(u,Aa)}}function q_(n){const e=[],t=[],i=[];let s=n;const r=n-rs+1+Ru.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-rs?l=Ru[o-n+rs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,_=6,x=3,m=2,h=1,E=new Float32Array(x*_*p),b=new Float32Array(m*_*p),M=new Float32Array(h*_*p);for(let R=0;R<p;R++){const L=R%3*2/3-1,z=R>2?0:-1,T=[L,z,0,L+2/3,z,0,L+2/3,z+1,0,L,z,0,L+2/3,z+1,0,L,z+1,0];E.set(T,x*_*R),b.set(d,m*_*R);const S=[R,R,R,R,R,R];M.set(S,h*_*R)}const A=new ot;A.setAttribute("position",new an(E,x)),A.setAttribute("uv",new an(b,m)),A.setAttribute("faceIndex",new an(M,h)),e.push(A),s>rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Du(n,e,t){const i=new on(n,e,t);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function K_(n,e,t){const i=new Float32Array(yi),s=new H(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Lu(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Iu(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function $_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===sl||l===rl,f=l===vs||l===Ms;if(c||f){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Pu(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new Pu(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Z_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&cr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function j_(n,e,t,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,_=u.attributes.position;let x=0;if(p!==null){const E=p.array;x=p.version;for(let b=0,M=E.length;b<M;b+=3){const A=E[b+0],R=E[b+1],L=E[b+2];d.push(A,R,R,L,L,A)}}else if(_!==void 0){const E=_.array;x=_.version;for(let b=0,M=E.length/3-1;b<M;b+=3){const A=b+0,R=b+1,L=b+2;d.push(A,R,R,L,L,A)}}else return;const m=new(pd(d)?xd:_d)(d,1);m.version=x;const h=r.get(u);h&&e.remove(h),r.set(u,m)}function f(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function J_(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function c(d,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,d*o,_),t.update(p,i,_))}function f(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,_);let m=0;for(let h=0;h<_;h++)m+=p[h];t.update(m,i,1)}function u(d,p,_,x){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,_);let h=0;for(let E=0;E<_;E++)h+=p[E]*x[E];t.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Q_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ex(n,e,t){const i=new WeakMap,s=new ft;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let S=function(){z.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let A=a.attributes.position.count*M,R=1;A>e.maxTextureSize&&(R=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const L=new Float32Array(A*R*4*u),z=new md(L,A,R,u);z.type=Wn,z.needsUpdate=!0;const T=M*4;for(let w=0;w<u;w++){const N=h[w],Y=E[w],$=b[w],D=A*R*4*w;for(let I=0;I<N.count;I++){const X=I*T;_===!0&&(s.fromBufferAttribute(N,I),L[D+X+0]=s.x,L[D+X+1]=s.y,L[D+X+2]=s.z,L[D+X+3]=0),x===!0&&(s.fromBufferAttribute(Y,I),L[D+X+4]=s.x,L[D+X+5]=s.y,L[D+X+6]=s.z,L[D+X+7]=0),m===!0&&(s.fromBufferAttribute($,I),L[D+X+8]=s.x,L[D+X+9]=s.y,L[D+X+10]=s.z,L[D+X+11]=$.itemSize===4?s.w:1)}}d={count:u,texture:z,size:new Ue(A,R)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const x=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function tx(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,u=e.get(l,f);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Dd=new Ot,Uu=new Rd(1,1),Ld=new md,Id=new ym,Ud=new Sd,zu=[],Nu=[],ku=new Float32Array(16),Hu=new Float32Array(9),Fu=new Float32Array(4);function zs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xo(n,e){let t=Nu[e];t===void 0&&(t=new Int32Array(e),Nu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function ox(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Ct(t,i))return;Fu.set(i),n.uniformMatrix2fv(this.addr,!1,Fu),wt(t,i)}}function ax(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Ct(t,i))return;Hu.set(i),n.uniformMatrix3fv(this.addr,!1,Hu),wt(t,i)}}function lx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Ct(t,i))return;ku.set(i),n.uniformMatrix4fv(this.addr,!1,ku),wt(t,i)}}function cx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function fx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function hx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function _x(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Uu.compareFunction=hd,r=Uu):r=Dd,t.setTexture2D(e||r,s)}function xx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Id,s)}function vx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ud,s)}function Mx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ld,s)}function Sx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return hx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return Mx}}function yx(n,e){n.uniform1fv(this.addr,e)}function Tx(n,e){const t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function Ex(n,e){const t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function bx(n,e){const t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function Ax(n,e){const t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rx(n,e){const t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cx(n,e){const t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wx(n,e){n.uniform1iv(this.addr,e)}function Px(n,e){n.uniform2iv(this.addr,e)}function Dx(n,e){n.uniform3iv(this.addr,e)}function Lx(n,e){n.uniform4iv(this.addr,e)}function Ix(n,e){n.uniform1uiv(this.addr,e)}function Ux(n,e){n.uniform2uiv(this.addr,e)}function zx(n,e){n.uniform3uiv(this.addr,e)}function Nx(n,e){n.uniform4uiv(this.addr,e)}function kx(n,e,t){const i=this.cache,s=e.length,r=Xo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Dd,r[o])}function Hx(n,e,t){const i=this.cache,s=e.length,r=Xo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Id,r[o])}function Fx(n,e,t){const i=this.cache,s=e.length,r=Xo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ud,r[o])}function Ox(n,e,t){const i=this.cache,s=e.length,r=Xo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ld,r[o])}function Bx(n){switch(n){case 5126:return yx;case 35664:return Tx;case 35665:return Ex;case 35666:return bx;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return wx;case 35667:case 35671:return Px;case 35668:case 35672:return Dx;case 35669:case 35673:return Lx;case 5125:return Ix;case 36294:return Ux;case 36295:return zx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}class Gx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}}class Vx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bx(t.type)}}class Wx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function Ou(n,e){n.seq.push(e),n.map[e.id]=e}function Xx(n,e,t){const i=n.name,s=i.length;for(Da.lastIndex=0;;){const r=Da.exec(i),o=Da.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ou(t,c===void 0?new Gx(a,n,e):new Vx(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Wx(a),Ou(t,u)),t=u}}}class po{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Xx(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Bu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Yx=37297;let qx=0;function Kx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Gu=new We;function $x(n){tt._getMatrix(Gu,tt.workingColorSpace,n);const e=`mat3( ${Gu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Ao:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Kx(n.getShaderSource(e),a)}else return r}function Zx(n,e){const t=$x(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jx(n,e){let t;switch(e){case Ip:t="Linear";break;case Up:t="Reinhard";break;case zp:t="Cineon";break;case Np:t="ACESFilmic";break;case Hp:t="AgX";break;case Fp:t="Neutral";break;case kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yr=new H;function Jx(){tt.getLuminanceCoefficients(Yr);const n=Yr.x.toFixed(4),e=Yr.y.toFixed(4),t=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function ev(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ks(n){return n!==""}function Wu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(n){return n.replace(nv,sv)}const iv=new Map;function sv(n,e){let t=Ye[e];if(t===void 0){const i=iv.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fl(t)}const rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(n){return n.replace(rv,ov)}function ov(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function av(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===dp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function lv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case Ms:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ms&&(e="ENVMAP_MODE_REFRACTION"),e}function uv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case id:e="ENVMAP_BLENDING_MULTIPLY";break;case Dp:e="ENVMAP_BLENDING_MIX";break;case Lp:e="ENVMAP_BLENDING_ADD";break}return e}function fv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function dv(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=av(t),c=lv(t),f=cv(t),u=uv(t),d=fv(t),p=Qx(t),_=ev(r),x=s.createProgram();let m,h,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ks).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ks).join(`
`),h.length>0&&(h+=`
`)):(m=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),h=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ci?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Zx("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),o=Fl(o),o=Wu(o,t),o=Xu(o,t),a=Fl(a),a=Wu(a,t),a=Xu(a,t),o=Yu(o),a=Yu(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=E+m+o,M=E+h+a,A=Bu(s,s.VERTEX_SHADER,b),R=Bu(s,s.FRAGMENT_SHADER,M);s.attachShader(x,A),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(w){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(A)||"",$=s.getShaderInfoLog(R)||"",D=N.trim(),I=Y.trim(),X=$.trim();let G=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,R);else{const le=Vu(s,A,"vertex"),he=Vu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+le+`
`+he)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||X==="")&&(ie=!1);ie&&(w.diagnostics={runnable:G,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:X,prefix:h}})}s.deleteShader(A),s.deleteShader(R),z=new po(s,x),T=tv(s,x)}let z;this.getUniforms=function(){return z===void 0&&L(this),z};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Yx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=R,this}let hv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mv(e),t.set(e,i)),i}}class mv{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}}function gv(n,e,t,i,s,r,o){const a=new pc,l=new pv,c=new Set,f=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,S,w,N,Y){const $=N.fog,D=Y.geometry,I=T.isMeshStandardMaterial?N.environment:null,X=(T.isMeshStandardMaterial?t:e).get(T.envMap||I),G=X&&X.mapping===Vo?X.image.height:null,ie=_[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const le=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,he=le!==void 0?le.length:0;let ke=0;D.morphAttributes.position!==void 0&&(ke=1),D.morphAttributes.normal!==void 0&&(ke=2),D.morphAttributes.color!==void 0&&(ke=3);let je,Je,Ge,j;if(ie){const nt=Kt[ie];je=nt.vertexShader,Je=nt.fragmentShader}else je=T.vertexShader,Je=T.fragmentShader,l.update(T),Ge=l.getVertexShaderID(T),j=l.getFragmentShaderID(T);const te=n.getRenderTarget(),g=n.state.buffers.depth.getReversed(),U=Y.isInstancedMesh===!0,F=Y.isBatchedMesh===!0,Q=!!T.map,de=!!T.matcap,P=!!X,Le=!!T.aoMap,Ee=!!T.lightMap,xe=!!T.bumpMap,Se=!!T.normalMap,pt=!!T.displacementMap,Ae=!!T.emissiveMap,Xe=!!T.metalnessMap,Pt=!!T.roughnessMap,vt=T.anisotropy>0,C=T.clearcoat>0,v=T.dispersion>0,W=T.iridescence>0,J=T.sheen>0,ne=T.transmission>0,Z=vt&&!!T.anisotropyMap,De=C&&!!T.clearcoatMap,ce=C&&!!T.clearcoatNormalMap,Ce=C&&!!T.clearcoatRoughnessMap,we=W&&!!T.iridescenceMap,oe=W&&!!T.iridescenceThicknessMap,_e=J&&!!T.sheenColorMap,He=J&&!!T.sheenRoughnessMap,Pe=!!T.specularMap,me=!!T.specularColorMap,Ve=!!T.specularIntensityMap,k=ne&&!!T.transmissionMap,ae=ne&&!!T.thicknessMap,ue=!!T.gradientMap,Me=!!T.alphaMap,se=T.alphaTest>0,ee=!!T.alphaHash,be=!!T.extensions;let Oe=ci;T.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Oe=n.toneMapping);const ut={shaderID:ie,shaderType:T.type,shaderName:T.name,vertexShader:je,fragmentShader:Je,defines:T.defines,customVertexShaderID:Ge,customFragmentShaderID:j,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:F,batchingColor:F&&Y._colorsTexture!==null,instancing:U,instancingColor:U&&Y.instanceColor!==null,instancingMorph:U&&Y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ss,alphaToCoverage:!!T.alphaToCoverage,map:Q,matcap:de,envMap:P,envMapMode:P&&X.mapping,envMapCubeUVHeight:G,aoMap:Le,lightMap:Ee,bumpMap:xe,normalMap:Se,displacementMap:d&&pt,emissiveMap:Ae,normalMapObjectSpace:Se&&T.normalMapType===Wp,normalMapTangentSpace:Se&&T.normalMapType===Vp,metalnessMap:Xe,roughnessMap:Pt,anisotropy:vt,anisotropyMap:Z,clearcoat:C,clearcoatMap:De,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ce,dispersion:v,iridescence:W,iridescenceMap:we,iridescenceThicknessMap:oe,sheen:J,sheenColorMap:_e,sheenRoughnessMap:He,specularMap:Pe,specularColorMap:me,specularIntensityMap:Ve,transmission:ne,transmissionMap:k,thicknessMap:ae,gradientMap:ue,opaque:T.transparent===!1&&T.blending===ps&&T.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:ee,combine:T.combine,mapUv:Q&&x(T.map.channel),aoMapUv:Le&&x(T.aoMap.channel),lightMapUv:Ee&&x(T.lightMap.channel),bumpMapUv:xe&&x(T.bumpMap.channel),normalMapUv:Se&&x(T.normalMap.channel),displacementMapUv:pt&&x(T.displacementMap.channel),emissiveMapUv:Ae&&x(T.emissiveMap.channel),metalnessMapUv:Xe&&x(T.metalnessMap.channel),roughnessMapUv:Pt&&x(T.roughnessMap.channel),anisotropyMapUv:Z&&x(T.anisotropyMap.channel),clearcoatMapUv:De&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(T.sheenRoughnessMap.channel),specularMapUv:Pe&&x(T.specularMap.channel),specularColorMapUv:me&&x(T.specularColorMap.channel),specularIntensityMapUv:Ve&&x(T.specularIntensityMap.channel),transmissionMapUv:k&&x(T.transmissionMap.channel),thicknessMapUv:ae&&x(T.thicknessMap.channel),alphaMapUv:Me&&x(T.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Se||vt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!D.attributes.uv&&(Q||Me),fog:!!$,useFog:T.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:g,skinning:Y.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Q&&T.map.isVideoTexture===!0&&tt.getTransfer(T.map.colorSpace)===lt,decodeVideoTextureEmissive:Ae&&T.emissiveMap.isVideoTexture===!0&&tt.getTransfer(T.emissiveMap.colorSpace)===lt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===$t,flipSided:T.side===Zt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:be&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&T.extensions.multiDraw===!0||F)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function h(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const w in T.defines)S.push(w),S.push(T.defines[w]);return T.isRawShaderMaterial===!1&&(E(S,T),b(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function E(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function b(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){const S=_[T.type];let w;if(S){const N=Kt[S];w=Ts.clone(N.uniforms)}else w=T.uniforms;return w}function A(T,S){let w;for(let N=0,Y=f.length;N<Y;N++){const $=f[N];if($.cacheKey===S){w=$,++w.usedTimes;break}}return w===void 0&&(w=new dv(n,S,T,r),f.push(w)),w}function R(T){if(--T.usedTimes===0){const S=f.indexOf(T);f[S]=f[f.length-1],f.pop(),T.destroy()}}function L(T){l.remove(T)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:A,releaseProgram:R,releaseShaderCache:L,programs:f,dispose:z}}function _v(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ku(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $u(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,_,x,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=_,h.renderOrder=u.renderOrder,h.z=x,h.group=m),e++,h}function a(u,d,p,_,x,m){const h=o(u,d,p,_,x,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(u,d,p,_,x,m){const h=o(u,d,p,_,x,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(u,d){t.length>1&&t.sort(u||xv),i.length>1&&i.sort(d||Ku),s.length>1&&s.sort(d||Ku)}function f(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function vv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new $u,n.set(i,[o])):s>=r.length?(o=new $u,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new qe};break;case"SpotLight":t={position:new H,direction:new H,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Sv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let yv=0;function Tv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ev(n){const e=new Mv,t=Sv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const s=new H,r=new _t,o=new _t;function a(c){let f=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,_=0,x=0,m=0,h=0,E=0,b=0,M=0,A=0,R=0,L=0;c.sort(Tv);for(let T=0,S=c.length;T<S;T++){const w=c[T],N=w.color,Y=w.intensity,$=w.distance,D=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=N.r*Y,u+=N.g*Y,d+=N.b*Y;else if(w.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(w.sh.coefficients[I],Y);L++}else if(w.isDirectionalLight){const I=e.get(w);if(I.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const X=w.shadow,G=t.get(w);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=w.shadow.matrix,E++}i.directional[p]=I,p++}else if(w.isSpotLight){const I=e.get(w);I.position.setFromMatrixPosition(w.matrixWorld),I.color.copy(N).multiplyScalar(Y),I.distance=$,I.coneCos=Math.cos(w.angle),I.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),I.decay=w.decay,i.spot[x]=I;const X=w.shadow;if(w.map&&(i.spotLightMap[A]=w.map,A++,X.updateMatrices(w),w.castShadow&&R++),i.spotLightMatrix[x]=X.matrix,w.castShadow){const G=t.get(w);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=D,M++}x++}else if(w.isRectAreaLight){const I=e.get(w);I.color.copy(N).multiplyScalar(Y),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=I,m++}else if(w.isPointLight){const I=e.get(w);if(I.color.copy(w.color).multiplyScalar(w.intensity),I.distance=w.distance,I.decay=w.decay,w.castShadow){const X=w.shadow,G=t.get(w);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,i.pointShadow[_]=G,i.pointShadowMap[_]=D,i.pointShadowMatrix[_]=w.shadow.matrix,b++}i.point[_]=I,_++}else if(w.isHemisphereLight){const I=e.get(w);I.skyColor.copy(w.color).multiplyScalar(Y),I.groundColor.copy(w.groundColor).multiplyScalar(Y),i.hemi[h]=I,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const z=i.hash;(z.directionalLength!==p||z.pointLength!==_||z.spotLength!==x||z.rectAreaLength!==m||z.hemiLength!==h||z.numDirectionalShadows!==E||z.numPointShadows!==b||z.numSpotShadows!==M||z.numSpotMaps!==A||z.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,z.directionalLength=p,z.pointLength=_,z.spotLength=x,z.rectAreaLength=m,z.hemiLength=h,z.numDirectionalShadows=E,z.numPointShadows=b,z.numSpotShadows=M,z.numSpotMaps=A,z.numLightProbes=L,i.version=yv++)}function l(c,f){let u=0,d=0,p=0,_=0,x=0;const m=f.matrixWorldInverse;for(let h=0,E=c.length;h<E;h++){const b=c[h];if(b.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Zu(n){const e=new Ev(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function bv(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Zu(n),e.set(s,[a])):r>=o.length?(a=new Zu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`;function Cv(n,e,t){let i=new bd;const s=new Ue,r=new Ue,o=new ft,a=new Km({depthPacking:Gp}),l=new $m,c={},f=t.maxTextureSize,u={[ui]:Zt,[Zt]:ui,[$t]:$t},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new ot;_.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Lt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let h=this.type;this.render=function(R,L,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const T=n.getRenderTarget(),S=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Yn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const Y=h!==Bn&&this.type===Bn,$=h===Bn&&this.type!==Bn;for(let D=0,I=R.length;D<I;D++){const X=R[D],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ie=G.getFrameExtents();if(s.multiply(ie),r.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ie.x),s.x=r.x*ie.x,G.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ie.y),s.y=r.y*ie.y,G.mapSize.y=r.y)),G.map===null||Y===!0||$===!0){const he=this.type!==Bn?{minFilter:rn,magFilter:rn}:{};G.map!==null&&G.map.dispose(),G.map=new on(s.x,s.y,he),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const le=G.getViewportCount();for(let he=0;he<le;he++){const ke=G.getViewport(he);o.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),N.viewport(o),G.updateMatrices(X,he),i=G.getFrustum(),M(L,z,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===Bn&&E(G,z),G.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(T,S,w)};function E(R,L){const z=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new on(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,z,d,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,z,p,x,null)}function b(R,L,z,T){let S=null;const w=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)S=w;else if(S=z.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const N=S.uuid,Y=L.uuid;let $=c[N];$===void 0&&($={},c[N]=$);let D=$[Y];D===void 0&&(D=S.clone(),$[Y]=D,L.addEventListener("dispose",A)),S=D}if(S.visible=L.visible,S.wireframe=L.wireframe,T===Bn?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:u[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=n.properties.get(S);N.light=z}return S}function M(R,L,z,T,S){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Bn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);const Y=e.update(R),$=R.material;if(Array.isArray($)){const D=Y.groups;for(let I=0,X=D.length;I<X;I++){const G=D[I],ie=$[G.materialIndex];if(ie&&ie.visible){const le=b(R,ie,T,S);R.onBeforeShadow(n,R,L,z,Y,le,G),n.renderBufferDirect(z,null,Y,le,R,G),R.onAfterShadow(n,R,L,z,Y,le,G)}}}else if($.visible){const D=b(R,$,T,S);R.onBeforeShadow(n,R,L,z,Y,D,null),n.renderBufferDirect(z,null,Y,D,R,null),R.onAfterShadow(n,R,L,z,Y,D,null)}}const N=R.children;for(let Y=0,$=N.length;Y<$;Y++)M(N[Y],L,z,T,S)}function A(R){R.target.removeEventListener("dispose",A);for(const z in c){const T=c[z],S=R.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const wv={[ja]:Ja,[Qa]:nl,[el]:il,[xs]:tl,[Ja]:ja,[nl]:Qa,[il]:el,[tl]:xs};function Pv(n,e){function t(){let k=!1;const ae=new ft;let ue=null;const Me=new ft(0,0,0,0);return{setMask:function(se){ue!==se&&!k&&(n.colorMask(se,se,se,se),ue=se)},setLocked:function(se){k=se},setClear:function(se,ee,be,Oe,ut){ut===!0&&(se*=Oe,ee*=Oe,be*=Oe),ae.set(se,ee,be,Oe),Me.equals(ae)===!1&&(n.clearColor(se,ee,be,Oe),Me.copy(ae))},reset:function(){k=!1,ue=null,Me.set(-1,0,0,0)}}}function i(){let k=!1,ae=!1,ue=null,Me=null,se=null;return{setReversed:function(ee){if(ae!==ee){const be=e.get("EXT_clip_control");ee?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ae=ee;const Oe=se;se=null,this.setClear(Oe)}},getReversed:function(){return ae},setTest:function(ee){ee?te(n.DEPTH_TEST):g(n.DEPTH_TEST)},setMask:function(ee){ue!==ee&&!k&&(n.depthMask(ee),ue=ee)},setFunc:function(ee){if(ae&&(ee=wv[ee]),Me!==ee){switch(ee){case ja:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ee}},setLocked:function(ee){k=ee},setClear:function(ee){se!==ee&&(ae&&(ee=1-ee),n.clearDepth(ee),se=ee)},reset:function(){k=!1,ue=null,Me=null,se=null,ae=!1}}}function s(){let k=!1,ae=null,ue=null,Me=null,se=null,ee=null,be=null,Oe=null,ut=null;return{setTest:function(nt){k||(nt?te(n.STENCIL_TEST):g(n.STENCIL_TEST))},setMask:function(nt){ae!==nt&&!k&&(n.stencilMask(nt),ae=nt)},setFunc:function(nt,Un,En){(ue!==nt||Me!==Un||se!==En)&&(n.stencilFunc(nt,Un,En),ue=nt,Me=Un,se=En)},setOp:function(nt,Un,En){(ee!==nt||be!==Un||Oe!==En)&&(n.stencilOp(nt,Un,En),ee=nt,be=Un,Oe=En)},setLocked:function(nt){k=nt},setClear:function(nt){ut!==nt&&(n.clearStencil(nt),ut=nt)},reset:function(){k=!1,ae=null,ue=null,Me=null,se=null,ee=null,be=null,Oe=null,ut=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let f={},u={},d=new WeakMap,p=[],_=null,x=!1,m=null,h=null,E=null,b=null,M=null,A=null,R=null,L=new qe(0,0,0),z=0,T=!1,S=null,w=null,N=null,Y=null,$=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,X=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),I=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),I=X>=2);let ie=null,le={};const he=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),je=new ft().fromArray(he),Je=new ft().fromArray(ke);function Ge(k,ae,ue,Me){const se=new Uint8Array(4),ee=n.createTexture();n.bindTexture(k,ee),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<ue;be++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(ae+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return ee}const j={};j[n.TEXTURE_2D]=Ge(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(xs),xe(!1),Se(Xc),te(n.CULL_FACE),Le(Yn);function te(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function g(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function U(k,ae){return u[k]!==ae?(n.bindFramebuffer(k,ae),u[k]=ae,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function F(k,ae){let ue=p,Me=!1;if(k){ue=d.get(ae),ue===void 0&&(ue=[],d.set(ae,ue));const se=k.textures;if(ue.length!==se.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,be=se.length;ee<be;ee++)ue[ee]=n.COLOR_ATTACHMENT0+ee;ue.length=se.length,Me=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ue)}function Q(k){return _!==k?(n.useProgram(k),_=k,!0):!1}const de={[Si]:n.FUNC_ADD,[pp]:n.FUNC_SUBTRACT,[mp]:n.FUNC_REVERSE_SUBTRACT};de[gp]=n.MIN,de[_p]=n.MAX;const P={[xp]:n.ZERO,[vp]:n.ONE,[Mp]:n.SRC_COLOR,[$a]:n.SRC_ALPHA,[Ap]:n.SRC_ALPHA_SATURATE,[Ep]:n.DST_COLOR,[yp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[bp]:n.ONE_MINUS_DST_COLOR,[Tp]:n.ONE_MINUS_DST_ALPHA,[Rp]:n.CONSTANT_COLOR,[Cp]:n.ONE_MINUS_CONSTANT_COLOR,[wp]:n.CONSTANT_ALPHA,[Pp]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(k,ae,ue,Me,se,ee,be,Oe,ut,nt){if(k===Yn){x===!0&&(g(n.BLEND),x=!1);return}if(x===!1&&(te(n.BLEND),x=!0),k!==hp){if(k!==m||nt!==T){if((h!==Si||M!==Si)&&(n.blendEquation(n.FUNC_ADD),h=Si,M=Si),nt)switch(k){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFunc(n.ONE,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,b=null,A=null,R=null,L.set(0,0,0),z=0,m=k,T=nt}return}se=se||ae,ee=ee||ue,be=be||Me,(ae!==h||se!==M)&&(n.blendEquationSeparate(de[ae],de[se]),h=ae,M=se),(ue!==E||Me!==b||ee!==A||be!==R)&&(n.blendFuncSeparate(P[ue],P[Me],P[ee],P[be]),E=ue,b=Me,A=ee,R=be),(Oe.equals(L)===!1||ut!==z)&&(n.blendColor(Oe.r,Oe.g,Oe.b,ut),L.copy(Oe),z=ut),m=k,T=!1}function Ee(k,ae){k.side===$t?g(n.CULL_FACE):te(n.CULL_FACE);let ue=k.side===Zt;ae&&(ue=!ue),xe(ue),k.blending===ps&&k.transparent===!1?Le(Yn):Le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Me=k.stencilWrite;a.setTest(Me),Me&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ae(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):g(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function Se(k){k!==up?(te(n.CULL_FACE),k!==w&&(k===Xc?n.cullFace(n.BACK):k===fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):g(n.CULL_FACE),w=k}function pt(k){k!==N&&(I&&n.lineWidth(k),N=k)}function Ae(k,ae,ue){k?(te(n.POLYGON_OFFSET_FILL),(Y!==ae||$!==ue)&&(n.polygonOffset(ae,ue),Y=ae,$=ue)):g(n.POLYGON_OFFSET_FILL)}function Xe(k){k?te(n.SCISSOR_TEST):g(n.SCISSOR_TEST)}function Pt(k){k===void 0&&(k=n.TEXTURE0+D-1),ie!==k&&(n.activeTexture(k),ie=k)}function vt(k,ae,ue){ue===void 0&&(ie===null?ue=n.TEXTURE0+D-1:ue=ie);let Me=le[ue];Me===void 0&&(Me={type:void 0,texture:void 0},le[ue]=Me),(Me.type!==k||Me.texture!==ae)&&(ie!==ue&&(n.activeTexture(ue),ie=ue),n.bindTexture(k,ae||j[k]),Me.type=k,Me.texture=ae)}function C(){const k=le[ie];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(k){je.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),je.copy(k))}function He(k){Je.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Je.copy(k))}function Pe(k,ae){let ue=c.get(ae);ue===void 0&&(ue=new WeakMap,c.set(ae,ue));let Me=ue.get(k);Me===void 0&&(Me=n.getUniformBlockIndex(ae,k.name),ue.set(k,Me))}function me(k,ae){const Me=c.get(ae).get(k);l.get(ae)!==Me&&(n.uniformBlockBinding(ae,Me,k.__bindingPointIndex),l.set(ae,Me))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ie=null,le={},u={},d=new WeakMap,p=[],_=null,x=!1,m=null,h=null,E=null,b=null,M=null,A=null,R=null,L=new qe(0,0,0),z=0,T=!1,S=null,w=null,N=null,Y=null,$=null,je.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:g,bindFramebuffer:U,drawBuffers:F,useProgram:Q,setBlending:Le,setMaterial:Ee,setFlipSided:xe,setCullFace:Se,setLineWidth:pt,setPolygonOffset:Ae,setScissorTest:Xe,activeTexture:Pt,bindTexture:vt,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:W,texImage2D:we,texImage3D:oe,updateUBOMapping:Pe,uniformBlockBinding:me,texStorage2D:ce,texStorage3D:Ce,texSubImage2D:J,texSubImage3D:ne,compressedTexSubImage2D:Z,compressedTexSubImage3D:De,scissor:_e,viewport:He,reset:Ve}}function Dv(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,f=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return p?new OffscreenCanvas(C,v):Co("canvas")}function x(C,v,W){let J=1;const ne=vt(C);if((ne.width>W||ne.height>W)&&(J=W/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(J*ne.width),De=Math.floor(J*ne.height);u===void 0&&(u=_(Z,De));const ce=v?_(Z,De):u;return ce.width=Z,ce.height=De,ce.getContext("2d").drawImage(C,0,0,Z,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+De+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function m(C){return C.generateMipmaps}function h(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,v,W,J,ne=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=v;if(v===n.RED&&(W===n.FLOAT&&(Z=n.R32F),W===n.HALF_FLOAT&&(Z=n.R16F),W===n.UNSIGNED_BYTE&&(Z=n.R8)),v===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.R8UI),W===n.UNSIGNED_SHORT&&(Z=n.R16UI),W===n.UNSIGNED_INT&&(Z=n.R32UI),W===n.BYTE&&(Z=n.R8I),W===n.SHORT&&(Z=n.R16I),W===n.INT&&(Z=n.R32I)),v===n.RG&&(W===n.FLOAT&&(Z=n.RG32F),W===n.HALF_FLOAT&&(Z=n.RG16F),W===n.UNSIGNED_BYTE&&(Z=n.RG8)),v===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RG8UI),W===n.UNSIGNED_SHORT&&(Z=n.RG16UI),W===n.UNSIGNED_INT&&(Z=n.RG32UI),W===n.BYTE&&(Z=n.RG8I),W===n.SHORT&&(Z=n.RG16I),W===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),W===n.UNSIGNED_INT&&(Z=n.RGB32UI),W===n.BYTE&&(Z=n.RGB8I),W===n.SHORT&&(Z=n.RGB16I),W===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),W===n.UNSIGNED_INT&&(Z=n.RGBA32UI),W===n.BYTE&&(Z=n.RGBA8I),W===n.SHORT&&(Z=n.RGBA16I),W===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){const De=ne?Ao:tt.getTransfer(J);W===n.FLOAT&&(Z=n.RGBA32F),W===n.HALF_FLOAT&&(Z=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Z=De===lt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(C,v){let W;return C?v===null||v===Ui||v===rr?W=n.DEPTH24_STENCIL8:v===Wn?W=n.DEPTH32F_STENCIL8:v===sr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ui||v===rr?W=n.DEPTH_COMPONENT24:v===Wn?W=n.DEPTH_COMPONENT32F:v===sr&&(W=n.DEPTH_COMPONENT16),W}function A(C,v){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==Pn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function R(C){const v=C.target;v.removeEventListener("dispose",R),z(v),v.isVideoTexture&&f.delete(v)}function L(C){const v=C.target;v.removeEventListener("dispose",L),S(v)}function z(C){const v=i.get(C);if(v.__webglInit===void 0)return;const W=C.source,J=d.get(W);if(J){const ne=J[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&T(C),Object.keys(J).length===0&&d.delete(W)}i.remove(C)}function T(C){const v=i.get(C);n.deleteTexture(v.__webglTexture);const W=C.source,J=d.get(W);delete J[v.__cacheKey],o.memory.textures--}function S(C){const v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let ne=0;ne<v.__webglFramebuffer[J].length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[J][ne]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const W=C.textures;for(let J=0,ne=W.length;J<ne;J++){const Z=i.get(W[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(W[J])}i.remove(C)}let w=0;function N(){w=0}function Y(){const C=w;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),w+=1,C}function $(C){const v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function D(C,v){const W=i.get(C);if(C.isVideoTexture&&Xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,C,v);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+v)}function I(C,v){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){j(W,C,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+v)}function X(C,v){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){j(W,C,v);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+v)}function G(C,v){const W=i.get(C);if(C.version>0&&W.__version!==C.version){te(W,C,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+v)}const ie={[ol]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},le={[rn]:n.NEAREST,[Op]:n.NEAREST_MIPMAP_NEAREST,[Mr]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[ea]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},he={[Xp]:n.NEVER,[jp]:n.ALWAYS,[Yp]:n.LESS,[hd]:n.LEQUAL,[qp]:n.EQUAL,[Zp]:n.GEQUAL,[Kp]:n.GREATER,[$p]:n.NOTEQUAL};function ke(C,v){if(v.type===Wn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Pn||v.magFilter===ea||v.magFilter===Mr||v.magFilter===bi||v.minFilter===Pn||v.minFilter===ea||v.minFilter===Mr||v.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ie[v.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ie[v.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ie[v.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,le[v.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,le[v.minFilter]),v.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,he[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==Mr&&v.minFilter!==bi||v.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function je(C,v){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",R));const J=v.source;let ne=d.get(J);ne===void 0&&(ne={},d.set(J,ne));const Z=$(v);if(Z!==C.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ne[Z].usedTimes++;const De=ne[C.__cacheKey];De!==void 0&&(ne[C.__cacheKey].usedTimes--,De.usedTimes===0&&T(v)),C.__cacheKey=Z,C.__webglTexture=ne[Z].texture}return W}function Je(C,v,W){return Math.floor(Math.floor(C/W)/v)}function Ge(C,v,W,J){const Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,W,J,v.data);else{Z.sort((oe,_e)=>oe.start-_e.start);let De=0;for(let oe=1;oe<Z.length;oe++){const _e=Z[De],He=Z[oe],Pe=_e.start+_e.count,me=Je(He.start,v.width,4),Ve=Je(_e.start,v.width,4);He.start<=Pe+1&&me===Ve&&Je(He.start+He.count-1,v.width,4)===me?_e.count=Math.max(_e.count,He.start+He.count-_e.start):(++De,Z[De]=He)}Z.length=De+1;const ce=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),we=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let oe=0,_e=Z.length;oe<_e;oe++){const He=Z[oe],Pe=Math.floor(He.start/4),me=Math.ceil(He.count/4),Ve=Pe%v.width,k=Math.floor(Pe/v.width),ae=me,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Ve,k,ae,ue,W,J,v.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function j(C,v,W){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);const ne=je(C,v),Z=v.source;t.bindTexture(J,C.__webglTexture,n.TEXTURE0+W);const De=i.get(Z);if(Z.version!==De.__version||ne===!0){t.activeTexture(n.TEXTURE0+W);const ce=tt.getPrimaries(tt.workingColorSpace),Ce=v.colorSpace===li?null:tt.getPrimaries(v.colorSpace),we=v.colorSpace===li||ce===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let oe=x(v.image,!1,s.maxTextureSize);oe=Pt(v,oe);const _e=r.convert(v.format,v.colorSpace),He=r.convert(v.type);let Pe=b(v.internalFormat,_e,He,v.colorSpace,v.isVideoTexture);ke(J,v);let me;const Ve=v.mipmaps,k=v.isVideoTexture!==!0,ae=De.__version===void 0||ne===!0,ue=Z.dataReady,Me=A(v,oe);if(v.isDepthTexture)Pe=M(v.format===ar,v.type),ae&&(k?t.texStorage2D(n.TEXTURE_2D,1,Pe,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Pe,oe.width,oe.height,0,_e,He,null));else if(v.isDataTexture)if(Ve.length>0){k&&ae&&t.texStorage2D(n.TEXTURE_2D,Me,Pe,Ve[0].width,Ve[0].height);for(let se=0,ee=Ve.length;se<ee;se++)me=Ve[se],k?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,_e,He,me.data):t.texImage2D(n.TEXTURE_2D,se,Pe,me.width,me.height,0,_e,He,me.data);v.generateMipmaps=!1}else k?(ae&&t.texStorage2D(n.TEXTURE_2D,Me,Pe,oe.width,oe.height),ue&&Ge(v,oe,_e,He)):t.texImage2D(n.TEXTURE_2D,0,Pe,oe.width,oe.height,0,_e,He,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){k&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Pe,Ve[0].width,Ve[0].height,oe.depth);for(let se=0,ee=Ve.length;se<ee;se++)if(me=Ve[se],v.format!==Sn)if(_e!==null)if(k){if(ue)if(v.layerUpdates.size>0){const be=Au(me.width,me.height,v.format,v.type);for(const Oe of v.layerUpdates){const ut=me.data.subarray(Oe*be/me.data.BYTES_PER_ELEMENT,(Oe+1)*be/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Oe,me.width,me.height,1,_e,ut)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,oe.depth,_e,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Pe,me.width,me.height,oe.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,oe.depth,_e,He,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Pe,me.width,me.height,oe.depth,0,_e,He,me.data)}else{k&&ae&&t.texStorage2D(n.TEXTURE_2D,Me,Pe,Ve[0].width,Ve[0].height);for(let se=0,ee=Ve.length;se<ee;se++)me=Ve[se],v.format!==Sn?_e!==null?k?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,_e,me.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,_e,He,me.data):t.texImage2D(n.TEXTURE_2D,se,Pe,me.width,me.height,0,_e,He,me.data)}else if(v.isDataArrayTexture)if(k){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Pe,oe.width,oe.height,oe.depth),ue)if(v.layerUpdates.size>0){const se=Au(oe.width,oe.height,v.format,v.type);for(const ee of v.layerUpdates){const be=oe.data.subarray(ee*se/oe.data.BYTES_PER_ELEMENT,(ee+1)*se/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,_e,He,be)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,He,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,oe.width,oe.height,oe.depth,0,_e,He,oe.data);else if(v.isData3DTexture)k?(ae&&t.texStorage3D(n.TEXTURE_3D,Me,Pe,oe.width,oe.height,oe.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,He,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,oe.width,oe.height,oe.depth,0,_e,He,oe.data);else if(v.isFramebufferTexture){if(ae)if(k)t.texStorage2D(n.TEXTURE_2D,Me,Pe,oe.width,oe.height);else{let se=oe.width,ee=oe.height;for(let be=0;be<Me;be++)t.texImage2D(n.TEXTURE_2D,be,Pe,se,ee,0,_e,He,null),se>>=1,ee>>=1}}else if(Ve.length>0){if(k&&ae){const se=vt(Ve[0]);t.texStorage2D(n.TEXTURE_2D,Me,Pe,se.width,se.height)}for(let se=0,ee=Ve.length;se<ee;se++)me=Ve[se],k?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,_e,He,me):t.texImage2D(n.TEXTURE_2D,se,Pe,_e,He,me);v.generateMipmaps=!1}else if(k){if(ae){const se=vt(oe);t.texStorage2D(n.TEXTURE_2D,Me,Pe,se.width,se.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,He,oe)}else t.texImage2D(n.TEXTURE_2D,0,Pe,_e,He,oe);m(v)&&h(J),De.__version=Z.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function te(C,v,W){if(v.image.length!==6)return;const J=je(C,v),ne=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);const Z=i.get(ne);if(ne.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+W);const De=tt.getPrimaries(tt.workingColorSpace),ce=v.colorSpace===li?null:tt.getPrimaries(v.colorSpace),Ce=v.colorSpace===li||De===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const we=v.isCompressedTexture||v.image[0].isCompressedTexture,oe=v.image[0]&&v.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++)!we&&!oe?_e[ee]=x(v.image[ee],!0,s.maxCubemapSize):_e[ee]=oe?v.image[ee].image:v.image[ee],_e[ee]=Pt(v,_e[ee]);const He=_e[0],Pe=r.convert(v.format,v.colorSpace),me=r.convert(v.type),Ve=b(v.internalFormat,Pe,me,v.colorSpace),k=v.isVideoTexture!==!0,ae=Z.__version===void 0||J===!0,ue=ne.dataReady;let Me=A(v,He);ke(n.TEXTURE_CUBE_MAP,v);let se;if(we){k&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ve,He.width,He.height);for(let ee=0;ee<6;ee++){se=_e[ee].mipmaps;for(let be=0;be<se.length;be++){const Oe=se[be];v.format!==Sn?Pe!==null?k?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,0,0,Oe.width,Oe.height,Pe,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,Ve,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,0,0,Oe.width,Oe.height,Pe,me,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,Ve,Oe.width,Oe.height,0,Pe,me,Oe.data)}}}else{if(se=v.mipmaps,k&&ae){se.length>0&&Me++;const ee=vt(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ve,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Pe,me,_e[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ve,_e[ee].width,_e[ee].height,0,Pe,me,_e[ee].data);for(let be=0;be<se.length;be++){const ut=se[be].image[ee].image;k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,0,0,ut.width,ut.height,Pe,me,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,Ve,ut.width,ut.height,0,Pe,me,ut.data)}}else{k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Pe,me,_e[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ve,Pe,me,_e[ee]);for(let be=0;be<se.length;be++){const Oe=se[be];k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,0,0,Pe,me,Oe.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,Ve,Pe,me,Oe.image[ee])}}}m(v)&&h(n.TEXTURE_CUBE_MAP),Z.__version=ne.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function g(C,v,W,J,ne,Z){const De=r.convert(W.format,W.colorSpace),ce=r.convert(W.type),Ce=b(W.internalFormat,De,ce,W.colorSpace),we=i.get(v),oe=i.get(W);if(oe.__renderTarget=v,!we.__hasExternalTextures){const _e=Math.max(1,v.width>>Z),He=Math.max(1,v.height>>Z);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,Ce,_e,He,v.depth,0,De,ce,null):t.texImage2D(ne,Z,Ce,_e,He,0,De,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Ae(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ne,oe.__webglTexture,0,pt(v)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ne,oe.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function U(C,v,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),v.depthBuffer){const J=v.depthTexture,ne=J&&J.isDepthTexture?J.type:null,Z=M(v.stencilBuffer,ne),De=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=pt(v);Ae(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,Z,v.width,v.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,C)}else{const J=v.textures;for(let ne=0;ne<J.length;ne++){const Z=J[ne],De=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),Ce=b(Z.internalFormat,De,ce,Z.colorSpace),we=pt(v);W&&Ae(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Ce,v.width,v.height):Ae(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,Ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function F(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),D(v.depthTexture,0);const ne=J.__webglTexture,Z=pt(v);if(v.depthTexture.format===or)Ae(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(v.depthTexture.format===ar)Ae(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Q(C){const v=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){const ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=J}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const J=C.texture.mipmaps;J&&J.length>0?F(v.__webglFramebuffer[0],C):F(v.__webglFramebuffer,C)}else if(W){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),U(v.__webglDepthbuffer[J],C,!1);else{const ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Z)}}else{const J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),U(v.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(C,v,W){const J=i.get(C);v!==void 0&&g(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Q(C)}function P(C){const v=C.texture,W=i.get(C),J=i.get(v);C.addEventListener("dispose",L);const ne=C.textures,Z=C.isWebGLCubeRenderTarget===!0,De=ne.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,o.memory.textures++),Z){W.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer[ce]=[];for(let Ce=0;Ce<v.mipmaps.length;Ce++)W.__webglFramebuffer[ce][Ce]=n.createFramebuffer()}else W.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)W.__webglFramebuffer[ce]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(De)for(let ce=0,Ce=ne.length;ce<Ce;ce++){const we=i.get(ne[ce]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Ae(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ce=0;ce<ne.length;ce++){const Ce=ne[ce];W.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ce]);const we=r.convert(Ce.format,Ce.colorSpace),oe=r.convert(Ce.type),_e=b(Ce.internalFormat,we,oe,Ce.colorSpace,C.isXRRenderTarget===!0),He=pt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,_e,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,W.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),U(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ke(n.TEXTURE_CUBE_MAP,v);for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ce=0;Ce<v.mipmaps.length;Ce++)g(W.__webglFramebuffer[ce][Ce],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce);else g(W.__webglFramebuffer[ce],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(v)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ce=0,Ce=ne.length;ce<Ce;ce++){const we=ne[ce],oe=i.get(we);let _e=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,oe.__webglTexture),ke(_e,we),g(W.__webglFramebuffer,C,we,n.COLOR_ATTACHMENT0+ce,_e,0),m(we)&&h(_e)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,J.__webglTexture),ke(ce,v),v.mipmaps&&v.mipmaps.length>0)for(let Ce=0;Ce<v.mipmaps.length;Ce++)g(W.__webglFramebuffer[Ce],C,v,n.COLOR_ATTACHMENT0,ce,Ce);else g(W.__webglFramebuffer,C,v,n.COLOR_ATTACHMENT0,ce,0);m(v)&&h(ce),t.unbindTexture()}C.depthBuffer&&Q(C)}function Le(C){const v=C.textures;for(let W=0,J=v.length;W<J;W++){const ne=v[W];if(m(ne)){const Z=E(C),De=i.get(ne).__webglTexture;t.bindTexture(Z,De),h(Z),t.unbindTexture()}}}const Ee=[],xe=[];function Se(C){if(C.samples>0){if(Ae(C)===!1){const v=C.textures,W=C.width,J=C.height;let ne=n.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(C),ce=v.length>1;if(ce)for(let we=0;we<v.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Ce=C.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let we=0;we<v.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[we]);const oe=i.get(v[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,W,J,0,0,W,J,ne,n.NEAREST),l===!0&&(Ee.length=0,xe.length=0,Ee.push(n.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ee.push(Z),xe.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let we=0;we<v.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,De.__webglColorRenderbuffer[we]);const oe=i.get(v[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const v=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function pt(C){return Math.min(s.maxSamples,C.samples)}function Ae(C){const v=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Xe(C){const v=o.render.frame;f.get(C)!==v&&(f.set(C,v),C.update())}function Pt(C,v){const W=C.colorSpace,J=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Ss&&W!==li&&(tt.getTransfer(W)===lt?(J!==Sn||ne!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),v}function vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=N,this.setTexture2D=D,this.setTexture2DArray=I,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=de,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=g,this.useMultisampledRTT=Ae}function Lv(n,e){function t(i,s=li){let r;const o=tt.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ad)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ld)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rd)return n.BYTE;if(i===od)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===rc)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===cd)return n.ALPHA;if(i===ud)return n.RGB;if(i===Sn)return n.RGBA;if(i===or)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===fd)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===dd)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===co||i===uo||i===fo||i===ho)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===cl||i===ul||i===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dl||i===hl||i===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dl||i===hl)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ml||i===gl||i===_l||i===xl||i===vl||i===Ml||i===Sl||i===yl||i===Tl||i===El||i===bl||i===Al||i===Rl||i===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ml)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===Pl||i===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wl)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Il||i===Ul||i===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`;class zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Cd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Xt({vertexShader:Iv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Wo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nv extends Ds{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,d=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",m=new zv,h={},E=t.getContextAttributes();let b=null,M=null;const A=[],R=[],L=new Ue;let z=null;const T=new fn;T.viewport=new ft;const S=new fn;S.viewport=new ft;const w=[T,S],N=new jm;let Y=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=A[j];return te===void 0&&(te=new Sa,A[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=A[j];return te===void 0&&(te=new Sa,A[j]=te),te.getGripSpace()},this.getHand=function(j){let te=A[j];return te===void 0&&(te=new Sa,A[j]=te),te.getHandSpace()};function D(j){const te=R.indexOf(j.inputSource);if(te===-1)return;const g=A[te];g!==void 0&&(g.update(j.inputSource,j.frame,c||o),g.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",X);for(let j=0;j<A.length;j++){const te=R[j];te!==null&&(R[j]=null,A[j].disconnect(te))}Y=null,$=null,m.reset();for(const j in h)delete h[j];e.setRenderTarget(b),p=null,d=null,u=null,s=null,M=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(z),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",I),s.addEventListener("inputsourceschange",X),E.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let g=null,U=null,F=null;E.depth&&(F=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,g=E.stencil?ar:or,U=E.stencil?rr:Ui);const Q={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Q),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new on(d.textureWidth,d.textureHeight,{format:Sn,type:Tn,depthTexture:new Rd(d.textureWidth,d.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,g),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const g={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,g),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new on(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(j){for(let te=0;te<j.removed.length;te++){const g=j.removed[te],U=R.indexOf(g);U>=0&&(R[U]=null,A[U].disconnect(g))}for(let te=0;te<j.added.length;te++){const g=j.added[te];let U=R.indexOf(g);if(U===-1){for(let Q=0;Q<A.length;Q++)if(Q>=R.length){R.push(g),U=Q;break}else if(R[Q]===null){R[Q]=g,U=Q;break}if(U===-1)break}const F=A[U];F&&F.connect(g)}}const G=new H,ie=new H;function le(j,te,g){G.setFromMatrixPosition(te.matrixWorld),ie.setFromMatrixPosition(g.matrixWorld);const U=G.distanceTo(ie),F=te.projectionMatrix.elements,Q=g.projectionMatrix.elements,de=F[14]/(F[10]-1),P=F[14]/(F[10]+1),Le=(F[9]+1)/F[5],Ee=(F[9]-1)/F[5],xe=(F[8]-1)/F[0],Se=(Q[8]+1)/Q[0],pt=de*xe,Ae=de*Se,Xe=U/(-xe+Se),Pt=Xe*-xe;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Pt),j.translateZ(Xe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),F[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const vt=de+Xe,C=P+Xe,v=pt-Pt,W=Ae+(U-Pt),J=Le*P/C*vt,ne=Ee*P/C*vt;j.projectionMatrix.makePerspective(v,W,J,ne,vt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function he(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,g=j.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(g=m.depthFar)),N.near=S.near=T.near=te,N.far=S.far=T.far=g,(Y!==N.near||$!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),Y=N.near,$=N.far),N.layers.mask=j.layers.mask|6,T.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;const U=j.parent,F=N.cameras;he(N,U);for(let Q=0;Q<F.length;Q++)he(F[Q],U);F.length===2?le(N,T,S):N.projectionMatrix.copy(T.projectionMatrix),ke(j,N,U)};function ke(j,te,g){g===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(g.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=lr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return h[j]};let je=null;function Je(j,te){if(f=te.getViewerPose(c||o),_=te,f!==null){const g=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let U=!1;g.length!==N.cameras.length&&(N.cameras.length=0,U=!0);for(let P=0;P<g.length;P++){const Le=g[P];let Ee=null;if(p!==null)Ee=p.getViewport(Le);else{const Se=u.getViewSubImage(d,Le);Ee=Se.viewport,P===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let xe=w[P];xe===void 0&&(xe=new fn,xe.layers.enable(P),xe.viewport=new ft,w[P]=xe),xe.matrix.fromArray(Le.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Le.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),P===0&&(N.matrix.copy(xe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),U===!0&&N.cameras.push(xe)}const F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const P=u.getDepthInformation(g[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(F&&F.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<g.length;P++){const Le=g[P].camera;if(Le){let Ee=h[Le];Ee||(Ee=new Cd,h[Le]=Ee);const xe=u.getCameraImage(Le);Ee.sourceTexture=xe}}}}for(let g=0;g<A.length;g++){const U=R[g],F=A[g];U!==null&&F!==void 0&&F.update(U,te,c||o)}je&&je(j,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),_=null}const Ge=new Pd;Ge.setAnimationLoop(Je),this.setAnimationLoop=function(j){je=j},this.dispose=function(){}}}const vi=new jn,kv=new _t;function Hv(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,vd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,E,b,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),u(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h)):h.isMeshStandardMaterial?(r(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),_(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),x(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,E,b):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Zt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Zt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const E=e.get(h),b=E.envMap,M=E.envMapRotation;b&&(m.envMap.value=b,vi.copy(M),vi.x*=-1,vi.y*=-1,vi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(vi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,E,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*E,m.scale.value=b*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,E){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Zt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){const E=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fv(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){const M=b.program;i.uniformBlockBinding(E,M)}function c(E,b){let M=s[E.id];M===void 0&&(_(E),M=f(E),s[E.id]=M,E.addEventListener("dispose",m));const A=b.program;i.updateUBOMapping(E,A);const R=e.render.frame;r[E.id]!==R&&(d(E),r[E.id]=R)}function f(E){const b=u();E.__bindingPointIndex=b;const M=n.createBuffer(),A=E.__size,R=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const b=s[E.id],M=E.uniforms,A=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let R=0,L=M.length;R<L;R++){const z=Array.isArray(M[R])?M[R]:[M[R]];for(let T=0,S=z.length;T<S;T++){const w=z[T];if(p(w,R,T,A)===!0){const N=w.__offset,Y=Array.isArray(w.value)?w.value:[w.value];let $=0;for(let D=0;D<Y.length;D++){const I=Y[D],X=x(I);typeof I=="number"||typeof I=="boolean"?(w.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,N+$,w.__data)):I.isMatrix3?(w.__data[0]=I.elements[0],w.__data[1]=I.elements[1],w.__data[2]=I.elements[2],w.__data[3]=0,w.__data[4]=I.elements[3],w.__data[5]=I.elements[4],w.__data[6]=I.elements[5],w.__data[7]=0,w.__data[8]=I.elements[6],w.__data[9]=I.elements[7],w.__data[10]=I.elements[8],w.__data[11]=0):(I.toArray(w.__data,$),$+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,b,M,A){const R=E.value,L=b+"_"+M;if(A[L]===void 0)return typeof R=="number"||typeof R=="boolean"?A[L]=R:A[L]=R.clone(),!0;{const z=A[L];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return A[L]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function _(E){const b=E.uniforms;let M=0;const A=16;for(let L=0,z=b.length;L<z;L++){const T=Array.isArray(b[L])?b[L]:[b[L]];for(let S=0,w=T.length;S<w;S++){const N=T[S],Y=Array.isArray(N.value)?N.value:[N.value];for(let $=0,D=Y.length;$<D;$++){const I=Y[$],X=x(I),G=M%A,ie=G%X.boundary,le=G+ie;M+=ie,le!==0&&A-le<X.storage&&(M+=A-le),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=X.storage}}}const R=M%A;return R>0&&(M+=A-R),E.__size=M,E.__cache={},this}function x(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class Ov{constructor(e={}){const{canvas:t=mm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),x=new Int32Array(4);let m=null,h=null;const E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let A=!1;this._outputColorSpace=sn;let R=0,L=0,z=null,T=-1,S=null;const w=new ft,N=new ft;let Y=null;const $=new qe(0);let D=0,I=t.width,X=t.height,G=1,ie=null,le=null;const he=new ft(0,0,I,X),ke=new ft(0,0,I,X);let je=!1;const Je=new bd;let Ge=!1,j=!1;const te=new _t,g=new H,U=new ft,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function de(){return z===null?G:1}let P=i;function Le(y,O){return t.getContext(y,O)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sc}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",se,!1),P===null){const O="webgl2";if(P=Le(O,y),P===null)throw Le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ee,xe,Se,pt,Ae,Xe,Pt,vt,C,v,W,J,ne,Z,De,ce,Ce,we,oe,_e,He,Pe,me,Ve;function k(){Ee=new Z_(P),Ee.init(),Pe=new Lv(P,Ee),xe=new V_(P,Ee,e,Pe),Se=new Pv(P,Ee),xe.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),pt=new Q_(P),Ae=new _v,Xe=new Dv(P,Ee,Se,Ae,xe,Pe,pt),Pt=new X_(M),vt=new $_(M),C=new r0(P),me=new B_(P,C),v=new j_(P,C,pt,me),W=new tx(P,v,C,pt),oe=new ex(P,xe,Xe),ce=new W_(Ae),J=new gv(M,Pt,vt,Ee,xe,me,ce),ne=new Hv(M,Ae),Z=new vv,De=new bv(Ee),we=new O_(M,Pt,vt,Se,W,p,l),Ce=new Cv(M,W,xe),Ve=new Fv(P,pt,xe,Se),_e=new G_(P,Ee,pt),He=new J_(P,Ee,pt),pt.programs=J.programs,M.capabilities=xe,M.extensions=Ee,M.properties=Ae,M.renderLists=Z,M.shadowMap=Ce,M.state=Se,M.info=pt}k();const ae=new Nv(M,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=Ee.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ee.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(y){y!==void 0&&(G=y,this.setSize(I,X,!1))},this.getSize=function(y){return y.set(I,X)},this.setSize=function(y,O,q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=y,X=O,t.width=Math.floor(y*G),t.height=Math.floor(O*G),q===!0&&(t.style.width=y+"px",t.style.height=O+"px"),this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(I*G,X*G).floor()},this.setDrawingBufferSize=function(y,O,q){I=y,X=O,G=q,t.width=Math.floor(y*q),t.height=Math.floor(O*q),this.setViewport(0,0,y,O)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(he)},this.setViewport=function(y,O,q,K){y.isVector4?he.set(y.x,y.y,y.z,y.w):he.set(y,O,q,K),Se.viewport(w.copy(he).multiplyScalar(G).round())},this.getScissor=function(y){return y.copy(ke)},this.setScissor=function(y,O,q,K){y.isVector4?ke.set(y.x,y.y,y.z,y.w):ke.set(y,O,q,K),Se.scissor(N.copy(ke).multiplyScalar(G).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(y){Se.setScissorTest(je=y)},this.setOpaqueSort=function(y){ie=y},this.setTransparentSort=function(y){le=y},this.getClearColor=function(y){return y.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(y=!0,O=!0,q=!0){let K=0;if(y){let B=!1;if(z!==null){const re=z.texture.format;B=re===uc||re===cc||re===lc}if(B){const re=z.texture.type,ge=re===Tn||re===Ui||re===sr||re===rr||re===oc||re===ac,Te=we.getClearColor(),ve=we.getClearAlpha(),Ne=Te.r,Fe=Te.g,Ie=Te.b;ge?(_[0]=Ne,_[1]=Fe,_[2]=Ie,_[3]=ve,P.clearBufferuiv(P.COLOR,0,_)):(x[0]=Ne,x[1]=Fe,x[2]=Ie,x[3]=ve,P.clearBufferiv(P.COLOR,0,x))}else K|=P.COLOR_BUFFER_BIT}O&&(K|=P.DEPTH_BUFFER_BIT),q&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),we.dispose(),Z.dispose(),De.dispose(),Ae.dispose(),Pt.dispose(),vt.dispose(),W.dispose(),me.dispose(),Ve.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",En),ae.removeEventListener("sessionend",Fc),di.stop()};function ue(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const y=pt.autoReset,O=Ce.enabled,q=Ce.autoUpdate,K=Ce.needsUpdate,B=Ce.type;k(),pt.autoReset=y,Ce.enabled=O,Ce.autoUpdate=q,Ce.needsUpdate=K,Ce.type=B}function se(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ee(y){const O=y.target;O.removeEventListener("dispose",ee),be(O)}function be(y){Oe(y),Ae.remove(y)}function Oe(y){const O=Ae.get(y).programs;O!==void 0&&(O.forEach(function(q){J.releaseProgram(q)}),y.isShaderMaterial&&J.releaseShaderCache(y))}this.renderBufferDirect=function(y,O,q,K,B,re){O===null&&(O=F);const ge=B.isMesh&&B.matrixWorld.determinant()<0,Te=sp(y,O,q,K,B);Se.setMaterial(K,ge);let ve=q.index,Ne=1;if(K.wireframe===!0){if(ve=v.getWireframeAttribute(q),ve===void 0)return;Ne=2}const Fe=q.drawRange,Ie=q.attributes.position;let $e=Fe.start*Ne,at=(Fe.start+Fe.count)*Ne;re!==null&&($e=Math.max($e,re.start*Ne),at=Math.min(at,(re.start+re.count)*Ne)),ve!==null?($e=Math.max($e,0),at=Math.min(at,ve.count)):Ie!=null&&($e=Math.max($e,0),at=Math.min(at,Ie.count));const xt=at-$e;if(xt<0||xt===1/0)return;me.setup(B,K,Te,q,ve);let dt,ct=_e;if(ve!==null&&(dt=C.get(ve),ct=He,ct.setIndex(dt)),B.isMesh)K.wireframe===!0?(Se.setLineWidth(K.wireframeLinewidth*de()),ct.setMode(P.LINES)):ct.setMode(P.TRIANGLES);else if(B.isLine){let ze=K.linewidth;ze===void 0&&(ze=1),Se.setLineWidth(ze*de()),B.isLineSegments?ct.setMode(P.LINES):B.isLineLoop?ct.setMode(P.LINE_LOOP):ct.setMode(P.LINE_STRIP)}else B.isPoints?ct.setMode(P.POINTS):B.isSprite&&ct.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))ct.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ze=B._multiDrawStarts,mt=B._multiDrawCounts,Qe=B._multiDrawCount,jt=ve?C.get(ve).bytesPerElement:1,zi=Ae.get(K).currentProgram.getUniforms();for(let Jt=0;Jt<Qe;Jt++)zi.setValue(P,"_gl_DrawID",Jt),ct.render(ze[Jt]/jt,mt[Jt])}else if(B.isInstancedMesh)ct.renderInstances($e,xt,B.count);else if(q.isInstancedBufferGeometry){const ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,mt=Math.min(q.instanceCount,ze);ct.renderInstances($e,xt,mt)}else ct.render($e,xt)};function ut(y,O,q){y.transparent===!0&&y.side===$t&&y.forceSinglePass===!1?(y.side=Zt,y.needsUpdate=!0,vr(y,O,q),y.side=ui,y.needsUpdate=!0,vr(y,O,q),y.side=$t):vr(y,O,q)}this.compile=function(y,O,q=null){q===null&&(q=y),h=De.get(q),h.init(O),b.push(h),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),y!==q&&y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),h.setupLights();const K=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const re=B.material;if(re)if(Array.isArray(re))for(let ge=0;ge<re.length;ge++){const Te=re[ge];ut(Te,q,B),K.add(Te)}else ut(re,q,B),K.add(re)}),h=b.pop(),K},this.compileAsync=function(y,O,q=null){const K=this.compile(y,O,q);return new Promise(B=>{function re(){if(K.forEach(function(ge){Ae.get(ge).currentProgram.isReady()&&K.delete(ge)}),K.size===0){B(y);return}setTimeout(re,10)}Ee.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let nt=null;function Un(y){nt&&nt(y)}function En(){di.stop()}function Fc(){di.start()}const di=new Pd;di.setAnimationLoop(Un),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(y){nt=y,ae.setAnimationLoop(y),y===null?di.stop():di.start()},ae.addEventListener("sessionstart",En),ae.addEventListener("sessionend",Fc),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,O,z),h=De.get(y,b.length),h.init(O),b.push(h),te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Je.setFromProjectionMatrix(te,Dn,O.reversedDepth),j=this.localClippingEnabled,Ge=ce.init(this.clippingPlanes,j),m=Z.get(y,E.length),m.init(),E.push(m),ae.enabled===!0&&ae.isPresenting===!0){const re=M.xr.getDepthSensingMesh();re!==null&&Jo(re,O,-1/0,M.sortObjects)}Jo(y,O,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ie,le),Q=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Q&&we.addToRenderList(m,y),this.info.render.frame++,Ge===!0&&ce.beginShadows();const q=h.state.shadowsArray;Ce.render(q,y,O),Ge===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,B=m.transmissive;if(h.setupLights(),O.isArrayCamera){const re=O.cameras;if(B.length>0)for(let ge=0,Te=re.length;ge<Te;ge++){const ve=re[ge];Bc(K,B,y,ve)}Q&&we.render(y);for(let ge=0,Te=re.length;ge<Te;ge++){const ve=re[ge];Oc(m,y,ve,ve.viewport)}}else B.length>0&&Bc(K,B,y,O),Q&&we.render(y),Oc(m,y,O);z!==null&&L===0&&(Xe.updateMultisampleRenderTarget(z),Xe.updateRenderTargetMipmap(z)),y.isScene===!0&&y.onAfterRender(M,y,O),me.resetDefaultState(),T=-1,S=null,b.pop(),b.length>0?(h=b[b.length-1],Ge===!0&&ce.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Jo(y,O,q,K){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(O);else if(y.isLight)h.pushLight(y),y.castShadow&&h.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Je.intersectsSprite(y)){K&&U.setFromMatrixPosition(y.matrixWorld).applyMatrix4(te);const ge=W.update(y),Te=y.material;Te.visible&&m.push(y,ge,Te,q,U.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Je.intersectsObject(y))){const ge=W.update(y),Te=y.material;if(K&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),U.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),U.copy(ge.boundingSphere.center)),U.applyMatrix4(y.matrixWorld).applyMatrix4(te)),Array.isArray(Te)){const ve=ge.groups;for(let Ne=0,Fe=ve.length;Ne<Fe;Ne++){const Ie=ve[Ne],$e=Te[Ie.materialIndex];$e&&$e.visible&&m.push(y,ge,$e,q,U.z,Ie)}}else Te.visible&&m.push(y,ge,Te,q,U.z,null)}}const re=y.children;for(let ge=0,Te=re.length;ge<Te;ge++)Jo(re[ge],O,q,K)}function Oc(y,O,q,K){const B=y.opaque,re=y.transmissive,ge=y.transparent;h.setupLightsView(q),Ge===!0&&ce.setGlobalState(M.clippingPlanes,q),K&&Se.viewport(w.copy(K)),B.length>0&&xr(B,O,q),re.length>0&&xr(re,O,q),ge.length>0&&xr(ge,O,q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Bc(y,O,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[K.id]===void 0&&(h.state.transmissionRenderTarget[K.id]=new on(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?qn:Tn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const re=h.state.transmissionRenderTarget[K.id],ge=K.viewport||w;re.setSize(ge.z*M.transmissionResolutionScale,ge.w*M.transmissionResolutionScale);const Te=M.getRenderTarget(),ve=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(re),M.getClearColor($),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear(),Q&&we.render(q);const Fe=M.toneMapping;M.toneMapping=ci;const Ie=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),h.setupLightsView(K),Ge===!0&&ce.setGlobalState(M.clippingPlanes,K),xr(y,q,K),Xe.updateMultisampleRenderTarget(re),Xe.updateRenderTargetMipmap(re),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let at=0,xt=O.length;at<xt;at++){const dt=O[at],ct=dt.object,ze=dt.geometry,mt=dt.material,Qe=dt.group;if(mt.side===$t&&ct.layers.test(K.layers)){const jt=mt.side;mt.side=Zt,mt.needsUpdate=!0,Gc(ct,q,K,ze,mt,Qe),mt.side=jt,mt.needsUpdate=!0,$e=!0}}$e===!0&&(Xe.updateMultisampleRenderTarget(re),Xe.updateRenderTargetMipmap(re))}M.setRenderTarget(Te,ve,Ne),M.setClearColor($,D),Ie!==void 0&&(K.viewport=Ie),M.toneMapping=Fe}function xr(y,O,q){const K=O.isScene===!0?O.overrideMaterial:null;for(let B=0,re=y.length;B<re;B++){const ge=y[B],Te=ge.object,ve=ge.geometry,Ne=ge.group;let Fe=ge.material;Fe.allowOverride===!0&&K!==null&&(Fe=K),Te.layers.test(q.layers)&&Gc(Te,O,q,ve,Fe,Ne)}}function Gc(y,O,q,K,B,re){y.onBeforeRender(M,O,q,K,B,re),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(M,O,q,K,y,re),B.transparent===!0&&B.side===$t&&B.forceSinglePass===!1?(B.side=Zt,B.needsUpdate=!0,M.renderBufferDirect(q,O,K,B,y,re),B.side=ui,B.needsUpdate=!0,M.renderBufferDirect(q,O,K,B,y,re),B.side=$t):M.renderBufferDirect(q,O,K,B,y,re),y.onAfterRender(M,O,q,K,B,re)}function vr(y,O,q){O.isScene!==!0&&(O=F);const K=Ae.get(y),B=h.state.lights,re=h.state.shadowsArray,ge=B.state.version,Te=J.getParameters(y,B.state,re,O,q),ve=J.getProgramCacheKey(Te);let Ne=K.programs;K.environment=y.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(y.isMeshStandardMaterial?vt:Pt).get(y.envMap||K.environment),K.envMapRotation=K.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",ee),Ne=new Map,K.programs=Ne);let Fe=Ne.get(ve);if(Fe!==void 0){if(K.currentProgram===Fe&&K.lightsStateVersion===ge)return Wc(y,Te),Fe}else Te.uniforms=J.getUniforms(y),y.onBeforeCompile(Te,M),Fe=J.acquireProgram(Te,ve),Ne.set(ve,Fe),K.uniforms=Te.uniforms;const Ie=K.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),Wc(y,Te),K.needsLights=op(y),K.lightsStateVersion=ge,K.needsLights&&(Ie.ambientLightColor.value=B.state.ambient,Ie.lightProbe.value=B.state.probe,Ie.directionalLights.value=B.state.directional,Ie.directionalLightShadows.value=B.state.directionalShadow,Ie.spotLights.value=B.state.spot,Ie.spotLightShadows.value=B.state.spotShadow,Ie.rectAreaLights.value=B.state.rectArea,Ie.ltc_1.value=B.state.rectAreaLTC1,Ie.ltc_2.value=B.state.rectAreaLTC2,Ie.pointLights.value=B.state.point,Ie.pointLightShadows.value=B.state.pointShadow,Ie.hemisphereLights.value=B.state.hemi,Ie.directionalShadowMap.value=B.state.directionalShadowMap,Ie.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ie.spotShadowMap.value=B.state.spotShadowMap,Ie.spotLightMatrix.value=B.state.spotLightMatrix,Ie.spotLightMap.value=B.state.spotLightMap,Ie.pointShadowMap.value=B.state.pointShadowMap,Ie.pointShadowMatrix.value=B.state.pointShadowMatrix),K.currentProgram=Fe,K.uniformsList=null,Fe}function Vc(y){if(y.uniformsList===null){const O=y.currentProgram.getUniforms();y.uniformsList=po.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function Wc(y,O){const q=Ae.get(y);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function sp(y,O,q,K,B){O.isScene!==!0&&(O=F),Xe.resetTextureUnits();const re=O.fog,ge=K.isMeshStandardMaterial?O.environment:null,Te=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ss,ve=(K.isMeshStandardMaterial?vt:Pt).get(K.envMap||ge),Ne=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Fe=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ie=!!q.morphAttributes.position,$e=!!q.morphAttributes.normal,at=!!q.morphAttributes.color;let xt=ci;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(xt=M.toneMapping);const dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ct=dt!==void 0?dt.length:0,ze=Ae.get(K),mt=h.state.lights;if(Ge===!0&&(j===!0||y!==S)){const Gt=y===S&&K.id===T;ce.setState(K,y,Gt)}let Qe=!1;K.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==mt.state.version||ze.outputColorSpace!==Te||B.isBatchedMesh&&ze.batching===!1||!B.isBatchedMesh&&ze.batching===!0||B.isBatchedMesh&&ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ze.instancing===!1||!B.isInstancedMesh&&ze.instancing===!0||B.isSkinnedMesh&&ze.skinning===!1||!B.isSkinnedMesh&&ze.skinning===!0||B.isInstancedMesh&&ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ze.instancingMorph===!1&&B.morphTexture!==null||ze.envMap!==ve||K.fog===!0&&ze.fog!==re||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==Ne||ze.vertexTangents!==Fe||ze.morphTargets!==Ie||ze.morphNormals!==$e||ze.morphColors!==at||ze.toneMapping!==xt||ze.morphTargetsCount!==ct)&&(Qe=!0):(Qe=!0,ze.__version=K.version);let jt=ze.currentProgram;Qe===!0&&(jt=vr(K,O,B));let zi=!1,Jt=!1,Ns=!1;const gt=jt.getUniforms(),ln=ze.uniforms;if(Se.useProgram(jt.program)&&(zi=!0,Jt=!0,Ns=!0),K.id!==T&&(T=K.id,Jt=!0),zi||S!==y){Se.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),gt.setValue(P,"projectionMatrix",y.projectionMatrix),gt.setValue(P,"viewMatrix",y.matrixWorldInverse);const qt=gt.map.cameraPosition;qt!==void 0&&qt.setValue(P,g.setFromMatrixPosition(y.matrixWorld)),xe.logarithmicDepthBuffer&&gt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&gt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,Jt=!0,Ns=!0)}if(B.isSkinnedMesh){gt.setOptional(P,B,"bindMatrix"),gt.setOptional(P,B,"bindMatrixInverse");const Gt=B.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),gt.setValue(P,"boneTexture",Gt.boneTexture,Xe))}B.isBatchedMesh&&(gt.setOptional(P,B,"batchingTexture"),gt.setValue(P,"batchingTexture",B._matricesTexture,Xe),gt.setOptional(P,B,"batchingIdTexture"),gt.setValue(P,"batchingIdTexture",B._indirectTexture,Xe),gt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&gt.setValue(P,"batchingColorTexture",B._colorsTexture,Xe));const cn=q.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&oe.update(B,q,jt),(Jt||ze.receiveShadow!==B.receiveShadow)&&(ze.receiveShadow=B.receiveShadow,gt.setValue(P,"receiveShadow",B.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ln.envMap.value=ve,ln.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(ln.envMapIntensity.value=O.environmentIntensity),Jt&&(gt.setValue(P,"toneMappingExposure",M.toneMappingExposure),ze.needsLights&&rp(ln,Ns),re&&K.fog===!0&&ne.refreshFogUniforms(ln,re),ne.refreshMaterialUniforms(ln,K,G,X,h.state.transmissionRenderTarget[y.id]),po.upload(P,Vc(ze),ln,Xe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(po.upload(P,Vc(ze),ln,Xe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&gt.setValue(P,"center",B.center),gt.setValue(P,"modelViewMatrix",B.modelViewMatrix),gt.setValue(P,"normalMatrix",B.normalMatrix),gt.setValue(P,"modelMatrix",B.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Gt=K.uniformsGroups;for(let qt=0,Qo=Gt.length;qt<Qo;qt++){const hi=Gt[qt];Ve.update(hi,jt),Ve.bind(hi,jt)}}return jt}function rp(y,O){y.ambientLightColor.needsUpdate=O,y.lightProbe.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function op(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(y,O,q){const K=Ae.get(y);K.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ae.get(y.texture).__webglTexture=O,Ae.get(y.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,O){const q=Ae.get(y);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const ap=P.createFramebuffer();this.setRenderTarget=function(y,O=0,q=0){z=y,R=O,L=q;let K=!0,B=null,re=!1,ge=!1;if(y){const ve=Ae.get(y);if(ve.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(ve.__webglFramebuffer===void 0)Xe.setupRenderTarget(y);else if(ve.__hasExternalTextures)Xe.rebindTextures(y,Ae.get(y.texture).__webglTexture,Ae.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ie=y.depthTexture;if(ve.__boundDepthTexture!==Ie){if(Ie!==null&&Ae.has(Ie)&&(y.width!==Ie.image.width||y.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(y)}}const Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ge=!0);const Fe=Ae.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?B=Fe[O][q]:B=Fe[O],re=!0):y.samples>0&&Xe.useMultisampledRTT(y)===!1?B=Ae.get(y).__webglMultisampledFramebuffer:Array.isArray(Fe)?B=Fe[q]:B=Fe,w.copy(y.viewport),N.copy(y.scissor),Y=y.scissorTest}else w.copy(he).multiplyScalar(G).floor(),N.copy(ke).multiplyScalar(G).floor(),Y=je;if(q!==0&&(B=ap),Se.bindFramebuffer(P.FRAMEBUFFER,B)&&K&&Se.drawBuffers(y,B),Se.viewport(w),Se.scissor(N),Se.setScissorTest(Y),re){const ve=Ae.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,q)}else if(ge){const ve=O;for(let Ne=0;Ne<y.textures.length;Ne++){const Fe=Ae.get(y.textures[Ne]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ne,Fe.__webglTexture,q,ve)}}else if(y!==null&&q!==0){const ve=Ae.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ve.__webglTexture,q)}T=-1},this.readRenderTargetPixels=function(y,O,q,K,B,re,ge,Te=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ae.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0&&(ve=ve[ge]),ve){Se.bindFramebuffer(P.FRAMEBUFFER,ve);try{const Ne=y.textures[Te],Fe=Ne.format,Ie=Ne.type;if(!xe.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=y.width-K&&q>=0&&q<=y.height-B&&(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(O,q,K,B,Pe.convert(Fe),Pe.convert(Ie),re))}finally{const Ne=z!==null?Ae.get(z).__webglFramebuffer:null;Se.bindFramebuffer(P.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,O,q,K,B,re,ge,Te=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ae.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0&&(ve=ve[ge]),ve)if(O>=0&&O<=y.width-K&&q>=0&&q<=y.height-B){Se.bindFramebuffer(P.FRAMEBUFFER,ve);const Ne=y.textures[Te],Fe=Ne.format,Ie=Ne.type;if(!xe.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,$e),P.bufferData(P.PIXEL_PACK_BUFFER,re.byteLength,P.STREAM_READ),y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(O,q,K,B,Pe.convert(Fe),Pe.convert(Ie),0);const at=z!==null?Ae.get(z).__webglFramebuffer:null;Se.bindFramebuffer(P.FRAMEBUFFER,at);const xt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gm(P,xt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,$e),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,re),P.deleteBuffer($e),P.deleteSync(xt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,O=null,q=0){const K=Math.pow(2,-q),B=Math.floor(y.image.width*K),re=Math.floor(y.image.height*K),ge=O!==null?O.x:0,Te=O!==null?O.y:0;Xe.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,ge,Te,B,re),Se.unbindTexture()};const lp=P.createFramebuffer(),cp=P.createFramebuffer();this.copyTextureToTexture=function(y,O,q=null,K=null,B=0,re=null){re===null&&(B!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=B,B=0):re=0);let ge,Te,ve,Ne,Fe,Ie,$e,at,xt;const dt=y.isCompressedTexture?y.mipmaps[re]:y.image;if(q!==null)ge=q.max.x-q.min.x,Te=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,Fe=q.min.y,Ie=q.isBox3?q.min.z:0;else{const cn=Math.pow(2,-B);ge=Math.floor(dt.width*cn),Te=Math.floor(dt.height*cn),y.isDataArrayTexture?ve=dt.depth:y.isData3DTexture?ve=Math.floor(dt.depth*cn):ve=1,Ne=0,Fe=0,Ie=0}K!==null?($e=K.x,at=K.y,xt=K.z):($e=0,at=0,xt=0);const ct=Pe.convert(O.format),ze=Pe.convert(O.type);let mt;O.isData3DTexture?(Xe.setTexture3D(O,0),mt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xe.setTexture2DArray(O,0),mt=P.TEXTURE_2D_ARRAY):(Xe.setTexture2D(O,0),mt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const Qe=P.getParameter(P.UNPACK_ROW_LENGTH),jt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),zi=P.getParameter(P.UNPACK_SKIP_PIXELS),Jt=P.getParameter(P.UNPACK_SKIP_ROWS),Ns=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ne),P.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ie);const gt=y.isDataArrayTexture||y.isData3DTexture,ln=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){const cn=Ae.get(y),Gt=Ae.get(O),qt=Ae.get(cn.__renderTarget),Qo=Ae.get(Gt.__renderTarget);Se.bindFramebuffer(P.READ_FRAMEBUFFER,qt.__webglFramebuffer),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qo.__webglFramebuffer);for(let hi=0;hi<ve;hi++)gt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.get(y).__webglTexture,B,Ie+hi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.get(O).__webglTexture,re,xt+hi)),P.blitFramebuffer(Ne,Fe,ge,Te,$e,at,ge,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);Se.bindFramebuffer(P.READ_FRAMEBUFFER,null),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||Ae.has(y)){const cn=Ae.get(y),Gt=Ae.get(O);Se.bindFramebuffer(P.READ_FRAMEBUFFER,lp),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,cp);for(let qt=0;qt<ve;qt++)gt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,B,Ie+qt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,B),ln?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.__webglTexture,re,xt+qt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gt.__webglTexture,re),B!==0?P.blitFramebuffer(Ne,Fe,ge,Te,$e,at,ge,Te,P.COLOR_BUFFER_BIT,P.NEAREST):ln?P.copyTexSubImage3D(mt,re,$e,at,xt+qt,Ne,Fe,ge,Te):P.copyTexSubImage2D(mt,re,$e,at,Ne,Fe,ge,Te);Se.bindFramebuffer(P.READ_FRAMEBUFFER,null),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ln?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(mt,re,$e,at,xt,ge,Te,ve,ct,ze,dt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(mt,re,$e,at,xt,ge,Te,ve,ct,dt.data):P.texSubImage3D(mt,re,$e,at,xt,ge,Te,ve,ct,ze,dt):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,re,$e,at,ge,Te,ct,ze,dt.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,re,$e,at,dt.width,dt.height,ct,dt.data):P.texSubImage2D(P.TEXTURE_2D,re,$e,at,ge,Te,ct,ze,dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,jt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ns),re===0&&O.generateMipmaps&&P.generateMipmap(mt),Se.unbindTexture()},this.initRenderTarget=function(y){Ae.get(y).__webglFramebuffer===void 0&&Xe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Xe.setTextureCube(y,0):y.isData3DTexture?Xe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Xe.setTexture2DArray(y,0):Xe.setTexture2D(y,0),Se.unbindTexture()},this.resetState=function(){R=0,L=0,z=null,Se.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const ju=new fi,qr=new H;class Mc extends Zm{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new it(e,3)),this.setAttribute("uv",new it(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new kl(t,6,1);return this.setAttribute("instanceStart",new Ln(i,3,0)),this.setAttribute("instanceEnd",new Ln(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new kl(t,6,1);return this.setAttribute("instanceColorStart",new Ln(i,3,0)),this.setAttribute("instanceColorEnd",new Ln(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new qm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ju.setFromBufferAttribute(t),this.boundingBox.union(ju))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)qr.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qr)),qr.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qr));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}fe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ue(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Kt.line={uniforms:Ts.merge([fe.common,fe.fog,fe.line]),vertexShader:`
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
		`};class zd extends Xt{constructor(e){super({type:"LineMaterial",uniforms:Ts.clone(Kt.line.uniforms),vertexShader:Kt.line.vertexShader,fragmentShader:Kt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const La=new ft,Ju=new H,Qu=new H,It=new ft,Ut=new ft,bn=new ft,Ia=new H,Ua=new _t,zt=new n0,ef=new H,Kr=new fi,$r=new Is,An=new ft;let Cn,Pi;function tf(n,e,t){return An.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),An.multiplyScalar(1/An.w),An.x=Pi/t.width,An.y=Pi/t.height,An.applyMatrix4(n.projectionMatrixInverse),An.multiplyScalar(1/An.w),Math.abs(Math.max(An.x,An.y))}function Bv(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){zt.start.fromBufferAttribute(s,a),zt.end.fromBufferAttribute(r,a),zt.applyMatrix4(t);const c=new H,f=new H;Cn.distanceSqToSegment(zt.start,zt.end,f,c),f.distanceTo(c)<Pi*.5&&e.push({point:f,pointOnLine:c,distance:Cn.origin.distanceTo(f),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Gv(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,f=Math.min(a.instanceCount,l.count),u=-e.near;Cn.at(1,bn),bn.w=1,bn.applyMatrix4(e.matrixWorldInverse),bn.applyMatrix4(i),bn.multiplyScalar(1/bn.w),bn.x*=r.x/2,bn.y*=r.y/2,bn.z=0,Ia.copy(bn),Ua.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,p=f;d<p;d++){if(It.fromBufferAttribute(l,d),Ut.fromBufferAttribute(c,d),It.w=1,Ut.w=1,It.applyMatrix4(Ua),Ut.applyMatrix4(Ua),It.z>u&&Ut.z>u)continue;if(It.z>u){const b=It.z-Ut.z,M=(It.z-u)/b;It.lerp(Ut,M)}else if(Ut.z>u){const b=Ut.z-It.z,M=(Ut.z-u)/b;Ut.lerp(It,M)}It.applyMatrix4(i),Ut.applyMatrix4(i),It.multiplyScalar(1/It.w),Ut.multiplyScalar(1/Ut.w),It.x*=r.x/2,It.y*=r.y/2,Ut.x*=r.x/2,Ut.y*=r.y/2,zt.start.copy(It),zt.start.z=0,zt.end.copy(Ut),zt.end.z=0;const x=zt.closestPointToPointParameter(Ia,!0);zt.at(x,ef);const m=pm.lerp(It.z,Ut.z,x),h=m>=-1&&m<=1,E=Ia.distanceTo(ef)<Pi*.5;if(h&&E){zt.start.fromBufferAttribute(l,d),zt.end.fromBufferAttribute(c,d),zt.start.applyMatrix4(o),zt.end.applyMatrix4(o);const b=new H,M=new H;Cn.distanceSqToSegment(zt.start,zt.end,M,b),t.push({point:M,pointOnLine:b,distance:Cn.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class Nd extends Lt{constructor(e=new Mc,t=new zd({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Ju.fromBufferAttribute(t,o),Qu.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Ju.distanceTo(Qu);const r=new kl(s,2,1);return e.setAttribute("instanceDistanceStart",new Ln(r,1,0)),e.setAttribute("instanceDistanceEnd",new Ln(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Cn=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;Pi=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),$r.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=Pi*.5;else{const u=Math.max(s.near,$r.distanceToPoint(Cn.origin));c=tf(s,u,l.resolution)}if($r.radius+=c,Cn.intersectsSphere($r)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Kr.copy(a.boundingBox).applyMatrix4(o);let f;if(i)f=Pi*.5;else{const u=Math.max(s.near,Kr.distanceToPoint(Cn.origin));f=tf(s,u,l.resolution)}Kr.expandByScalar(f),Cn.intersectsBox(Kr)!==!1&&(i?Bv(this,t):Gv(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(La),this.material.uniforms.resolution.value.set(La.z,La.w))}}const kd=[];function st(n,e,t={}){const i=new zd({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1});return kd.push(i),i}function Hd(n){return n.attributes.position.array}function Js(n,e){const t=new Mc,i=Hd(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new Nd(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Bt(n,e){const t=new Mc;t.setPositions(n);const i=new Nd(t,e);return i.frustumCulled=!1,i}function Sc(n,e){const t=Hd(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function Xs(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function Fd(n,e){for(const t of kd)t.resolution.set(n,e)}const Vv=["mines","scanner","shield","caltrops"],Es=["mines","caltrops","scanner","shield"],Wv=3,Od=90,Xv=60,Yv=3600,qv=1.6,Bd=2.2,Gd=3,Kv=2,Vd=120,$v=2.2,Zv=1800,jv=2,Jv=5,Qv=.97,eM=1,tM=1800,nM=45,iM=120,sM=1,rM=3,oM=1200,aM=6,lM=2,nf=5.5;function cM(n){return n==="mines"?Wv:n==="caltrops"?Kv:n==="scanner"?eM:n==="shield"?sM:0}function uM(n){return n==="mines"?Od:n==="caltrops"?Vd:0}function bs(n){return{id:n,charges:cM(n),cooldownUntil:0}}const yc=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible local scanner pulse."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function fM(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const ye=.3,Yo={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},dM={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},hM={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function Wd(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function Tc(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function Ec(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Nt(n,e,t,i){return Tc(n,e,t,i)?n.cells[Ec(n,e,t,i)]:null}function As(n,e,t,i,s){Tc(n,e,t,i)&&(n.cells[Ec(n,e,t,i)]=s,n.rev++)}function bc(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function ht(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=Wd({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let l=0;l<i;l++){const c=hM[a[l]??"."];c&&(s.cells[Ec(s,l,r,o)]={type:c,hp:Yo[c]})}}return s.rev=1,s}function dn(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function Ac(n,e){return{hull:dn(n,"hull")+dn(e,"hull"),core:dn(n,"core"),tread:dn(n,"tread"),gun:dn(e,"gun"),engine:dn(n,"engine")}}function za(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function Do(n){if(n.systems)return n.systems;const e=za(dn(n.hull,"tread"),n.maxHp.tread),t=za(dn(n.hull,"engine"),n.maxHp.engine),i=za(dn(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function pM(n){return Math.max(0,Math.min(1,n))}function mM(n){return Math.max(0,Math.min(1,n))}function gM(n){return .3+.7*Math.max(0,Math.min(1,n))}function _M(n){return .4+.6*Math.max(0,Math.min(1,n))}function xM(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const Ti=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),Ol=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["...........",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHCHHTT.",".TTHHCHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],Bl=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],vM=-.09,MM=1.05,SM=1.4,Gn=(n,e,t)=>n<e?e:n>t?t:n;function Xd(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=dM[o.type]);const i=90/Math.sqrt(t),s=bc(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*Gn(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function Gl(n,e,t,i,s=0,r=n===0){const o=ht(Ol),a=ht(Bl);return{id:n,team:s,hull:o,turret:a,hullBlueprint:ht(Ol),turretBlueprint:ht(Bl),x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:Xd(o,a),maxHp:Ac(o,a),turretPivot:{x:0,y:o.size.y*ye,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r}}const yM=Ol,TM=Bl,EM=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],bM=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function Yd(n,e,t,i,s,r=1,o=!1){const a=e==="slow"?yM:EM,l=e==="slow"?TM:bM,c=ht(a),f=ht(l),u=Xd(c,f),d=e==="super",p=d?1.8:.5;return u.topSpeed*=p,u.accel=u.topSpeed/(d?1.8:2.5),u.turretSlew=d?2.8:.785,d&&(u.turnRate*=1.12,u.fireRateMul=.5,u.damageTakenMul=.5),{id:n,team:r,hull:c,turret:f,hullBlueprint:ht(a),turretBlueprint:ht(l),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:u,maxHp:Ac(c,f),turretPivot:{x:0,y:c.size.y*ye,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:d,human:o}}function qd(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function qo(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function Ko(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return qd(n,[l+n.turretPivot.x,s+n.turretPivot.y,c+n.turretPivot.z])}function Kd(n,e){const t=qo(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=i*o-r*a,c=i*a+r*o,f=Math.cos(n.gunPitch),u=Math.sin(n.gunPitch);return[l,s*f-c*u,s*u+c*f]}function $d(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function AM(n,e,t,i){const s=Do(n),r=Gn(e.throttle,-1,1)*n.stats.topSpeed*pM(s.drive),o=n.stats.accel*gM(s.drive)*t;n.speed+=Gn(r-n.speed,-o,o),n.heading+=Gn(e.turn,-1,1)*n.stats.turnRate*mM(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=Gn(n.x,-a,a),n.z=Gn(n.z,-a,a),n.turretYaw+=Gn(e.turretYaw,-1,1)*n.stats.turretSlew*_M(s.weapon)*t,n.gunPitch=Gn(n.gunPitch+Gn(e.gunPitch,-1,1)*SM*t,vM,MM)}const sf=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],rf=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function RM(n,e,t,i,s){const r=ht(sf),o=ht(rf);return{id:n,team:e,hull:r,turret:o,hullBlueprint:ht(sf),turretBlueprint:ht(rf),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:Ac(r,o),turretPivot:{x:0,y:r.size.y*ye,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const gs=17,Na=5;function CM(n,e,t){const i=(gs-1)/2;for(let s=0;s<gs;s++)for(let r=0;r<gs;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&As(n,r,e,s,{type:"hull",hp:Yo.hull})}}function wM(){const n=Wd({x:gs,y:40,z:gs}),e=Math.floor((gs-Na)/2);for(let t=e;t<e+Na;t++)for(let i=e;i<e+Na;i++)for(let s=0;s<=18;s++)As(n,i,s,t,{type:"hull",hp:Yo.hull});for(let t=14;t<40;t++){const i=(t-14)/25;CM(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function PM(n){return wM()}const Zd=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],DM=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],LM=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],IM=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],UM=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],zM=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),NM=Array.from({length:12},()=>Array(40).fill("HHH")),kM=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],HM=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],FM=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],OM=[["HH.","HHH",".HH"],["HH.",".H.","..."]],BM=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],GM=[["H"],["H"],["H"],["G"]],VM=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]];function WM(n){switch(n){case"wall":return ht(DM);case"wallZ":return ht(LM);case"wallLong":return ht(IM);case"wallZLong":return ht(UM);case"baseWallX":return ht(zM);case"baseWallZ":return ht(NM);case"bunker":return ht(kM);case"tower":return ht(HM);case"depot":return ht(FM);case"rocks":return ht(OM);case"scan":return ht(BM);case"beacon":return ht(VM);case"pylon":return ht(GM);case"pine":return PM()}}function bt(n,e,t,i,s){return{id:n,kind:e,grid:WM(e),x:t,z:i,owner:s}}[bt(100,"wall",-20,-35),bt(101,"wall",35,55),bt(102,"bunker",-55,40),bt(103,"tower",70,-70),bt(104,"depot",15,-55),bt(105,"scan",-40,-80),bt(106,"pylon",-6,70),bt(107,"pylon",6,70),...Zd.map((n,e)=>bt(200+e,n.kind,n.x,n.z))];function jd(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Nt(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const XM=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function mo(n,e){if(e.length===0){const c=[];for(let f=0;f<n.size.z;f++)for(let u=0;u<n.size.y;u++)for(let d=0;d<n.size.x;d++)Nt(n,d,u,f)&&c.push([d,u,f]);for(const f of c)As(n,f[0],f[1],f[2],null);return c}const t=n.size.x,i=n.size.y,s=n.size.z,r=new Uint8Array(t*i*s),o=(c,f,u)=>c+f*t+u*t*i,a=[];for(const c of e){const f=c[0],u=c[1],d=c[2];if(f<0||u<0||d<0||f>=t||u>=i||d>=s)continue;const p=o(f,u,d);r[p]||(r[p]=1,a.push(p))}for(;a.length;){const c=a.pop(),f=c%t,u=Math.floor(c/t)%i,d=Math.floor(c/(t*i));for(const p of XM){const _=f+p[0],x=u+p[1],m=d+p[2];if(_<0||x<0||m<0||_>=t||x>=i||m>=s)continue;const h=o(_,x,m);r[h]||!n.cells[h]||(r[h]=1,a.push(h))}}const l=[];for(let c=0;c<s;c++)for(let f=0;f<i;f++)for(let u=0;u<t;u++){const d=o(u,f,c);n.cells[d]&&!r[d]&&l.push([u,f,c])}for(const c of l)As(n,c[0],c[1],c[2],null);return l}function ur(n,e,t,i,s=!1){const r=ye,o=[e[0]/r+n.size.x/2,e[1]/r,e[2]/r+n.size.z/2],a=[t[0]/r,t[1]/r,t[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let l=0,c=i;for(let h=0;h<3;h++){const b=h===0?n.size.x:h===1?n.size.y:n.size.z;if(Math.abs(a[h])<1e-12){if(o[h]<0||o[h]>b)return[];continue}let M=(0-o[h])/a[h],A=(b-o[h])/a[h];if(M>A&&([M,A]=[A,M]),M>l&&(l=M),A<c&&(c=A),l>c)return[]}if(c<0)return[];const f=Math.min(i,c),u=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],d=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],p=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],_=[0,1,2].map(h=>a[h]===0?1/0:((d[h]>0?u[h]+1:u[h])-o[h])/a[h]),x=[];let m=0;for(let h=0;h<1024&&!(m>f||Tc(n,u[0],u[1],u[2])&&Nt(n,u[0],u[1],u[2])&&(x.push({cell:[u[0],u[1],u[2]],t:m}),s));h++){const E=_[0]<=_[1]?_[0]<=_[2]?0:2:_[1]<=_[2]?1:2;m=_[E],u[E]+=d[E],_[E]+=p[E]}return x}const Jd=120,Qd=.9,YM=6,qM=1,eh=2.5,th=3,nh=400,KM=72,Rs=36e3,ih=7200,$M=45,ZM={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},sh=7,jM=6,ka=4,Di=9,fr=6.5,JM=7,of=100,af=12,QM=6,eS=2400,tS=3,nS=8,rh=600,iS=4.5,sS=6,lf=180,rS=30,oh=150,oS=300,Vl=180,aS=120;function Ri(n,e){const t=e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id;return e.alive&&n.tick-e.spawnTick>=aS&&!t}function Rc(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function ah(n,e,t=Vl){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function pr(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(ur(o.grid,a,r,s,!0).length)return!1}return!0}function lS(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(f=>!f))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=ur(a.grid,l,t,r,!0);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,f=l==="hull"?qo:Kd,u=f(a,e),d=cS(f(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),u),p=ur(c,u,d,r,!0);p.length&&p[0].t<r&&(r=p[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const cS=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function Ys(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function uS(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>Vl&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?Vl:oS;n.tick-a.tick>l&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!Ri(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=rS?Ys(n,s,o,"proximity"):i&&a<=oh&&pr(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&Ys(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!Ri(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;Ys(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),Rc(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&Ri(n,o)&&Ys(n,r,o,"ping");if(n.tick%iM===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(o=>o.id===s.owner&&o.alive);if(r){for(const o of n.tanks)o.id===r.id||!t(r,o)||!Ri(n,o)||Math.hypot(o.x-s.x,o.z-s.z)<=nM&&Ys(n,r,o,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}}function lh(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=t.stages[0],s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=1+n.rng.next()*6,l=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let f=!0;for(const u of n.structures){if(!u.grid.cells.some(_=>_))continue;const d=u.grid.size.x*ye/2+2.5,p=u.grid.size.z*ye/2+2.5;if(Math.abs(l-u.x)<d&&Math.abs(c-u.z)<p){f=!1;break}}if(f&&!n.tanks.some(u=>u.alive&&Math.hypot(u.x-l,u.z-c)<4))return{x:l,z:c,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const Vn=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function ch(n){let e=null,t=-1/0;for(const i of Vn){let s=!0;for(const o of n.structures){if(!o.grid.cells.some(c=>c))continue;const a=o.grid.size.x*ye/2+3,l=o.grid.size.z*ye/2+3;if(Math.abs(i.x-o.x)<a&&Math.abs(i.z-o.z)<l){s=!1;break}}if(!s)continue;for(const o of n.mines)if(Math.hypot(i.x-o.x,i.z-o.z)<7){s=!1;break}if(!s)continue;for(const o of n.caltrops)if(Math.hypot(i.x-o.x,i.z-o.z)<o.radius+2){s=!1;break}if(!s)continue;let r=1/0;for(const o of n.tanks)o.alive&&(r=Math.min(r,Math.hypot(o.x-i.x,o.z-i.z)));r>t&&(t=r,e={x:i.x,z:i.z,heading:Math.atan2(-i.x,-i.z)})}return e??{x:Vn[0].x,z:Vn[0].z,heading:Math.atan2(-Vn[0].x,-Vn[0].z)}}const Cs={slow:{speedMul:.5,slew:.785,thinkTicks:24,err:.105,cooldown:[2.5,3.5],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[1.4,2],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[1.2,2],range:[0,50],turretShotChance:.2}};function uh(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1}}}const Mt=(n,e,t)=>n<e?e:n>t?t:n,Zr=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Ha=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},At=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function fS(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[u,d]of i){const p=n.tanks.find(m=>m.id===u);if(!p||!Ri(n,p))continue;const _=At(e,p)<=oh&&pr(n,[e.x,1.2,e.z],[p.x,1.2,p.z]),x=_?At(e,p):At(e,d);t.kind==="turret"&&x>Cs.turret.range[1]||s.push({id:u,k:d,target:p,visual:_,distance:x})}const r=s.find(u=>u.id===t.targetId),o=s.filter(u=>u.visual),a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const u=s.find(d=>d.id===a.from);if(u&&(u.visual||!o.length))return u}const l=new Set(ah(n,e.id));if(l.size>1){t.debug.outnumbered=!0;const u=s.filter(_=>l.has(_.id)),d=u.filter(_=>_.visual);if(r?.visual&&!d.length)return r;if(r?.visual&&d.some(_=>_.id===r.id)){const _=[...d].sort((m,h)=>m.distance-h.distance)[0],x=n.tick-t.lastTargetSwitchTick<60;return!_||x||_.distance+12>=r.distance?r:_}const p=[...d.length?d:u].sort((_,x)=>_.distance-x.distance)[0];if(p)return p}t.debug.outnumbered=!1;const c=u=>n.tanks.find(d=>d.id===u)?.human===!0;if(t.playerTracker){const u=s.find(d=>c(d.id));if(u)return u}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(u=>!c(u.id)).sort((u,d)=>d.k.tick-u.k.tick)[0]??s.sort((u,d)=>d.k.tick-u.k.tick)[0]??null}function Wl(n,e){const t=n.rng.next()*Math.PI*2,i=45+n.rng.next()*65;return{x:Mt(e.x+Math.sin(t)*i,-190,190),z:Mt(e.z+Math.cos(t)*i,-190,190)}}function dS(n,e){const t=n.rng.next()*Math.PI*2,i=18+n.rng.next()*22;return{x:Mt(e.x+Math.sin(t)*i,-190,190),z:Mt(e.z+Math.cos(t)*i,-190,190)}}function fh(n){const e=n.grid.size.x*ye/2+2.2,t=n.grid.size.z*ye/2+2.2,i=Mt(Math.ceil(n.grid.size.x*ye/4),2,4),s=Mt(Math.ceil(n.grid.size.z*ye/4),2,4),r=[];for(let o=0;o<=i;o++){const a=-e+2*e*o/i;r.push({x:n.x+a,z:n.z-t},{x:n.x+a,z:n.z+t})}for(let o=1;o<s;o++){const a=-t+2*t*o/s;r.push({x:n.x-e,z:n.z+a},{x:n.x+e,z:n.z+a})}return r.map(o=>({x:Mt(o.x,-190,190),z:Mt(o.z,-190,190)}))}function Cc(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*ye/2+1.7,r=i.grid.size.z*ye/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function Xl(n,e,t){return!pr(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function hS(n,e,t){if(!t.length)return null;const i=Math.min(...t.map(o=>At(e,o)));let s=null,r=1/0;for(const o of n.structures)if(!(!o.grid.cells.some(a=>a)||At(e,o)>70))for(const a of fh(o)){const l=At(e,a);if(l>60||Cc(n,a,o.id))continue;const c=t.map(p=>At(p,a)),f=Math.min(...c);if(f<i+3)continue;const u=t.filter(p=>Xl(n,a,p)).length;if(!u)continue;const d=l*.55-f*.9-u*8;d<r&&(r=d,s=a)}return s}function pS(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,l=1/0;for(const c of n.structures)if(!(!c.grid.cells.some(f=>f)||At(e,c)>55))for(const f of fh(c)){const u=At(e,f),d=At(t,f);if(u>45||d<i[0]-15||d>i[1]+15||Cc(n,f,c.id)||!pr(n,[f.x,1.2,f.z],[t.x,.45,t.z])||!Xl(n,f,t))continue;const p=o.filter(x=>Xl(n,f,x)).length,_=u+Math.abs(d-r)*.7-p*4;_<l&&(l=_,a={x:f.x,z:f.z,structureId:c.id})}return a}function mS(n,e,t){const s=Cs[e.kind].turretShotChance*(n.tanks.find(r=>r.id===t)?.human?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function cf(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function gS(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return qs(n,e,t,i);e.nextThink=n.tick+Cs[e.kind].thinkTicks;const s=At(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Cs[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const u=n.rng.next()*Math.PI*2;let d={x:Mt(t.x+Math.sin(u)*30,-190,190),z:Mt(t.z+Math.cos(u)*30,-190,190)};for(let p=0;p<6&&Cc(n,d,-1);p++){const _=n.rng.next()*Math.PI*2;d={x:Mt(t.x+Math.sin(_)*30,-190,190),z:Mt(t.z+Math.cos(_)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=d:(e.mode="reposition",e.reposition=d)}const r=n.tanks.find(u=>u.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=fS(n,t,e);if(!o)return e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||At(t,e.patrolGoal)<8)&&(e.patrolGoal=Wl(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,qs(n,e,t,i);const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,f=o.visual;if(e.debug.los=f,f){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&mS(n,e,l.id);const d=At(t,l)/Jd*(e.kind==="super"?.85:.65),p=l.x+Math.sin(l.heading)*l.speed*d,_=l.z+Math.cos(l.heading)*l.speed*d;return cf(e,p,_,e.aimY,e.aim?.35:1),e.debug.intent=[p,_,e.aimY],qs(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=n.tick+480,e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},(!e.investigateGoal||At(t,e.investigateGoal)<6)&&(e.investigateGoal=dS(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Wl(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],qs(n,e,t,i)):(cf(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],qs(n,e,t,i))}function _S(n,e){const t=n.awareness.get(e.id);return t?ah(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function qs(n,e,t,i){const s=xS(n,e,t,i);return e.lastThrottle=s.throttle,s}function xS(n,e,t,i){const s=Cs[e.kind],r=n.tanks.find(p=>p.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=bc(t.turret,"gun")===0,a=_S(n,t),l=a.length>1,c=n.threats.get(t.id),f=c!==void 0&&n.tick-c.tick<90;e.debug.outnumbered=l,e.debug.evading=f;let u=null,d=0;if(o)u=e.aim??e.investigateGoal??e.patrolGoal,d=1;else if(e.avoidGoal)u=e.avoidGoal,d=.8,At(t,u)<3&&(e.avoidGoal=null);else if(l){if(n.tick>=e.nextFleeSeekTick&&(e.fleeGoal=hS(n,t,a),e.nextFleeSeekTick=n.tick+90),e.fleeGoal&&At(t,e.fleeGoal)<3)u=e.fleeGoal,d=0,n.tick>=e.nextFleeSeekTick&&(e.fleeGoal=null,e.nextFleeSeekTick=n.tick+30);else if(e.fleeGoal)u=e.fleeGoal,d=.85;else{let p=0,_=0;for(const h of a){const E=t.x-h.x,b=t.z-h.z,M=Math.hypot(E,b)||1;p+=E/M,_+=b/M}Math.hypot(p,_)<.2&&r&&(p=t.x-r.x,_=t.z-r.z);const m=Math.hypot(p,_)||1;u={x:Mt(t.x+p/m*30,-190,190),z:Mt(t.z+_/m*30,-190,190)},d=.85}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||At(t,e.patrolGoal)<8)&&(e.patrolGoal=Wl(n,t)),u=e.patrolGoal,d=.55;else if(e.mode==="investigate")e.fleeGoal=null,u=e.investigateGoal,d=.7;else if(e.mode==="reposition")e.fleeGoal=null,u=e.reposition,d=.75,u&&At(t,u)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const p=At(t,r);if(e.coverStructureId!==null&&!n.structures.some(x=>x.id===e.coverStructureId&&x.grid.cells.some(m=>m))||n.tick>=e.nextCoverSeekTick){const x=pS(n,t,r,s.range,a);e.coverGoal=x?{x:x.x,z:x.z}:null,e.coverStructureId=x?.structureId??null,e.nextCoverSeekTick=n.tick+(f?45:90)}if(e.coverGoal&&At(t,e.coverGoal)<3)u=e.coverGoal,d=0;else if(f&&e.coverGoal)u=e.coverGoal,d=.7;else if(p>s.range[1])e.coverGoal=null,u=r,d=.65;else if(p<s.range[0]){e.coverGoal=null;const x=Math.atan2(t.x-r.x,t.z-r.z);u={x:Mt(t.x+Math.sin(x)*25,-190,190),z:Mt(t.z+Math.cos(x)*25,-190,190)},d=.55}else if(e.coverGoal)u=e.coverGoal,d=.45;else{e.orbitAngle===null&&(e.orbitAngle=Zr(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const x=(s.range[0]+s.range[1])/2;u={x:Mt(r.x+Math.sin(e.orbitAngle)*x,-190,190),z:Mt(r.z+Math.cos(e.orbitAngle)*x,-190,190)},d=f?.5:.35}}if(u){const p=Ha(Zr(t,u)-t.heading);i.turn=Math.abs(p)<.025?0:Mt(p*1.6,-1,1),i.throttle=Math.abs(p)>1.1?Math.min(d,.2):d}if(o)return i;if(e.mode==="patrol")return i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,i;if(e.aim){const p=Ha(Zr(t,e.aim)-t.heading),_=Ha(p-t.turretYaw);i.turretYaw=Math.abs(_)<.015?0:Mt(_*3,-1,1);const x=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),m=t.turretPivot.y+ye,h=Math.atan2(e.aim.y-m,x);i.gunPitch=Mt((h-t.gunPitch)*3,-1,1);const E=s.range[1]+(e.kind==="turret"?0:40);if(e.mode==="engage"&&e.debug.los&&Math.abs(_)<.1&&x<E&&t.cooldown===0){const b=1+x/100+(r?r.speed*Math.abs(Math.sin(r.heading-Zr(t,r)))/10:0),M=e.shotsAtContact===0?2:1,A=s.err*b*M;e.debug.err=A,t.turretYaw+=(n.rng.next()-.5)*2*A,i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function vS(){return{state:"dormant",untilTick:Rs-ih,nextBomb:0,bombsLeft:0}}function MS(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<Rs-ih))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:sh,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function SS(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:QM+n.rng.next()*2,markerRadius:sh,untilTick:n.tick+eS}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(bt(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(bt(n.nextId++,"rocks",s,r))}}const uf=3,ff=4,Qs={slow:100,missile:250,super:500,bomber:1e3,block:5},dh=7200,df=90,yS=4,TS=1200,ES=3e3,hf=280,pf=240,bS=.45,jr=1/60,Jr={player:2,light:1,super:6,bomber:5},Zn=(n,e,t)=>n<e?e:n>t?t:n,ws=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function Yl(n,e,t){const i=Zn(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return ws([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function hh(n){const e=n.tanks.filter(t=>t.human&&t.alive);return e.length<=1?e[0]??n.tanks.find(t=>t.human):e[Math.floor(n.rng.next()*e.length)]}function AS(n,e){for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=Zn(e.x+Math.sin(s)*r,-190,190),a=Zn(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of n.structures){if(!c.grid.cells.some(d=>d))continue;const f=c.grid.size.x*ye/2+5,u=c.grid.size.z*ye/2+5;if(Math.abs(o-c.x)<f&&Math.abs(a-c.z)<u){l=!1;break}}if(l&&n.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function os(n,e,t=1,i){const s=hh(n)??n.tanks[0];let r;if(n.mode==="tdm")r=lh(n,t);else if(n.ffaEdgeSpawns)r=ch(n);else{const l=AS(n,s);r={...l,heading:Math.atan2(s.x-l.x,s.z-l.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=Yd(n.nextId++,e,r.x,r.z,o,t);if(a.spawnTick=n.tick,n.tanks.push(a),n.brains.set(a.id,uh(e)),e==="slow"){const l=["scanner","mines","shield"][(a.id-1)%3];n.abilities.set(a.id,bs(l))}else e==="super"&&n.abilities.set(a.id,bs("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),n.nextSuperVolleyTick=n.tick+480)}function RS(n){const e=n.tanks.filter(s=>!s.human&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function CS(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.human?Jr.player:i==="super"?Jr.super:Jr.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:Jr.bomber,pos:[...n.bomber.pos]}),e}function wS(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function wc(n,e={}){const t=CS(n);if(!t.length&&!e.target)return;const i=t.filter(h=>h.kind==="tank"&&n.tanks.find(E=>E.id===h.id)?.human===!0),s=i.length?i[Math.floor(n.rng.next()*i.length)]:void 0,r=e.target??(s&&n.rng.next()<.55?s:wS(n,t)),o=n.rng.next()*Math.PI*2,a=e.small?20+n.rng.next()*4:18+n.rng.next()*6,l=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,c=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},f=[Zn(c.x+Math.sin(o)*l,-250,250),a,Zn(c.z+Math.cos(o)*l,-250,250)],u=e.small?!0:n.rng.next()<.6,d=e.speed??[14,18],p=d[0]+n.rng.next()*(d[1]-d[0]),_=Math.hypot(r.pos[0]-f[0],r.pos[1]-f[1],r.pos[2]-f[2]),x=Zn(Math.ceil(_/p*60*1.6)+240,TS,ES),m=n.nextId++;n.missiles.push({id:m,pos:f,dir:ws([r.pos[0]-f[0],0,r.pos[2]-f[2]]),speed:p,age:0,maxAge:x,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:u,turnRate:u?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&n.tanks.find(h=>h.id===r.id)?.human&&n.events.push({kind:"missileLock",id:m,pos:f,targetId:r.id})}function mf(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)wc(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function gf(n,e){return n.tanks.filter(t=>t.alive&&!t.human&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function PS(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<uf;t++)os(n,"slow",0);for(let t=0;t<ff;t++)os(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;gf(n,0)<uf&&(os(n,"slow",0),e=!0),gf(n,1)<ff&&(os(n,"slow",1),e=!0),e&&(n.nextSpawnTick=n.tick+90)}function DS(n){if(n.mode==="tdm"){PS(n),xf(n),_f(n),vf(n),Mf(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<yS&&n.tick>=n.nextSpawnTick;)os(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(os(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),RS(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(wc(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=hh(n)??n.tanks.find(_=>_.alive)??n.tanks[0],a=o.x,l=o.z,f=Math.hypot(a,l)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,l),u=[Math.sin(f),0,Math.cos(f)],d=o.x-u[0]*205,p=o.z-u[2]*205;n.bomber={id:n.nextId++,pos:[d,15,p],dir:u,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+dh,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[d,15,p]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?mf(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?mf(n,o):n.nextSuperVolleyTick=n.tick+120}}xf(n),_f(n),vf(n),Mf(n)}function LS(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function ql(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=Zn(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function IS(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?Ko(i,[0,ye,i.turret.size.z/2*ye+.15]):null}function US(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||t.pointDefense!==!0||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function zS(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/pf,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=ws([e.dir[2],0,-e.dir[0]]),f=4-o;r[0]+=c[0]*f*.9,r[1]+=f*.35,r[2]+=c[2]*f*.9}const l=ws([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:l,speed:pf,life:bS,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function NS(n,e){if(US(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=IS(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){zS(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function _f(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=jr;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*jr,e.pos[1]+=e.dir[1]*e.speed*jr,e.pos[2]+=e.dir[2]*e.speed*jr,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&ql(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function kS(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of n.structures){if(!l.grid.cells.some(u=>u))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],f=ur(l.grid,c,r,o,!0);f.length&&f[0].t<o&&(o=f[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function xf(n){for(const e of n.missiles){if(!e.alive||(e.age++,NS(n,e),!e.alive))continue;const t=LS(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=ws([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=Yl(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=ws([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=Yl(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=kS(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&ql([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&ql(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>hf||Math.abs(e.pos[2])>hf)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function vf(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+df,radius:2,kind:"bomb",ownerId:e.owner??e.id}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+$M};if(e.playerControlled){const i=n.bomberCommand??Ti(),s=Math.atan2(e.dir[0],e.dir[2])+Zn(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*Zn(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(df/60);n.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks.find(s=>s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=Yl(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function Mf(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor",r=t.kind==="artillery";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i||r?t.radius:s?4:t.radius,damage:i?jM:r?JM:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:t.ownerId??null}),(t.kind==="volcano"||t.kind==="meteor")&&SS(n,t.x,t.z,t.kind)}}}const HS={missile:3,supertank:5,bomber:7,artillery:9};function Sf(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}function Lo(n,e){if(e.untilTick!==void 0&&n.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function FS(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],l=n.az-e[2],c=(a*r-l*s)/o,f=(a*t[2]-l*t[0])/o;return c<0||c>i||f<0||f>1?null:c}function OS(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=n.ax+s*a,c=n.az+r*a,f=e-l,u=t-c,d=Math.hypot(f,u);if(d>=i||d<1e-9)return null;const p=(i-d)/d;return{x:f*p,z:u*p}}const BS=()=>Zd.map(n=>({kind:n.kind,x:n.x,z:n.z})),GS=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Io={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...BS(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],fences:[GS(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}}},Pc=["classic","battleground"],VS=420,WS=9e3;function XS(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+VS,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+WS+Math.floor(n.rng.next()*3e3)}}const go=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],Fa=go.map(n=>({...n,x:-n.x})),YS=[{team:0,x:go[0].x,z:0,radius:go[0].radius,stages:go,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:Fa[0].x,z:0,radius:Fa[0].radius,stages:Fa,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],qS=60,In=1/qS,yf=30,Oa=4;function KS(n,e,t,i=3){for(const s of n.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*ye/2+i,o=s.grid.size.z*ye/2+i;if(Math.abs(e-s.x)<r&&Math.abs(t-s.z)<o)return!0}return!1}function $S(n){for(const t of n.bases){const i=t.team===0?-1:1,s=-i,r=t.stages,o=r[0],a=r[r.length-1],l=12,c=36,f=a.x+i*12,u=a.x-i*12;for(let h=-30;h<=30;h+=12)n.structures.push(bt(n.nextId++,"baseWallZ",f,h));for(const h of[-c,c])for(const E of[6,18])n.structures.push(bt(n.nextId++,"baseWallX",f+s*E,h));for(const h of[-30,-18,18,30])n.structures.push(bt(n.nextId++,"baseWallZ",u,h));for(const h of[-l,l])for(const E of[6,18,30,42])n.structures.push(bt(n.nextId++,"baseWallX",u+s*E,h));const d=o.x-i*16,p=bt(n.nextId++,"pylon",d,-l),_=bt(n.nextId++,"pylon",d,l);n.structures.push(p,_),n.fences.push({id:n.nextId++,ax:d,az:-l,bx:d,bz:l,pylonA:p.id,pylonB:_.id,height:3,kind:"gate",charges:300,passTeam:t.team});const x=(h,E,b)=>{const M=n.nextId++,A=RM(M,t.team,E,b,s*Math.PI/2);A.defenseStage=h,A.defenseBaseTeam=t.team,A.dormant=h>0,n.tanks.push(A),n.brains.set(M,uh("turret"))},m=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let h=0;h<m.length;h++)for(const E of m[h])x(h,E.x,E.z);for(let h=0;h<r.length;h++){const E=r[h];if(E.drones<=0)continue;const b=E.x+i*9.5,M=E.z;for(let A=0;A<E.drones;A++){const R=(A+.5)/Math.max(1,E.drones)*Math.PI*2;n.drones.push({id:n.nextId++,team:t.team,baseTeam:t.team,stage:h,x:b+i*Math.sin(R)*.7,y:1.2,z:M+Math.cos(R)*.7,dirX:i*Math.sin(R),dirZ:Math.cos(R),hp:3,alive:!0,active:!1,cooldown:0,angle:R*i,orbitDir:A%2===0?1:-1,targetId:null})}}}}const ZS=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],jS=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],JS=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],QS=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],ph=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],mh=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],ey=[...ph,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],ty=[...mh,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function ny(n,e,t){const i=e==="battleground",s=i&&t==="ffa",r=!i&&t==="ffa",o=s?ey:i?ph:r?JS:ZS,a=s?ty:i?mh:r?QS:jS,l=i?5:4,c=(f,u,d)=>t!=="ffa"||Vn.every(p=>Math.hypot(f-p.x,u-p.z)>d);for(const f of o)if(c(f.x,f.z,30))for(let u=0;u<l;u++){const d=u/l*Math.PI*2;n.mines.push({id:n.nextId++,owner:-1,x:f.x+Math.sin(d)*2.2,z:f.z+Math.cos(d)*2.2,armedTick:0,untilTick:Rs+600,armed:!0})}for(const f of a)c(f.x,f.z,28)&&n.caltrops.push({id:n.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:Rs+600})}function iy(n){const e=n.bases;for(let t=0;t<28;t++)for(let i=0;i<40;i++){const s=(n.rng.next()*2-1)*185,r=(n.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,l=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<l&&Math.abs(r)<44})&&!n.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!KS(n,s,r,3)){n.structures.push(bt(n.nextId++,"pine",s,r));break}}}function sy(n,e="classic",t="mines",i="ffa",s={}){const r=Io[e],o=Math.max(1,Math.min(Vn.length,Math.floor(s.humanCount??1))),a=o>1;if(a&&i!=="ffa")throw new Error("multi-human TDM is not implemented yet");const l=i==="tdm"&&e==="classic",c=i==="ffa"&&(e==="battleground"||s.ffaEdgeSpawns===!0||a),f=l?r.placements.filter(E=>E.kind==="pine"):r.placements,u=i==="tdm"?YS.map(E=>({...E})):[],d=u[0],p=Vn[0],_=d?d.spawnX:c?p.x:0,x=d?d.spawnZ:c?p.z:0,m=d?Math.atan2(d.stages[0].x-d.spawnX,d.stages[0].z-d.spawnZ):c?Math.atan2(-_,-x):0,h={seed:n,mode:i,tick:0,rng:fM(n),arenaHalf:200,ffaEdgeSpawns:c,tanks:Array.from({length:o},(E,b)=>{if(b===0)return Gl(0,_,x,m,0,!0);const M=Vn[b];return Gl(b,M.x,M.z,Math.atan2(-M.x,-M.z),0,!0)}),players:new Map,multiplayer:a,bases:u,structures:f.map((E,b)=>bt(100+b,E.kind,E.x,E.z)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+r.placements.length,awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:o},(E,b)=>[b,bs(t)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:l?[]:r.fences.map(E=>({...E})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:vS(),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],playerStreak:0,powerups:Sf(),captures:u.map(E=>({baseTeam:E.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:dh,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const E of h.tanks)E.human&&h.players.set(E.id,{tankId:E.id,human:!0,score:0,lives:3,streak:0,powerups:E.id===0?h.powerups:Sf(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&$S(h),s.denseForest&&e==="classic"&&iy(h),(l||e==="battleground"||i==="ffa"&&c)&&ny(h,e,i),h}function Uo(n,e){return e==null?!1:n.tanks.find(t=>t.id===e)?.human===!0}function ry(n,e,t){return n.mode==="ffa"?e.id!==t.id:e.team!==t.team}function _s(n,e){return e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id}function gh(n,e){return e===0?n.powerups:n.players.get(e)?.powerups}function _h(n,e){return e===0?n.playerStreak:n.players.get(e)?.streak??0}function xh(n,e,t){const i=n.players.get(e);i&&(i.streak=t),e===0&&(n.playerStreak=t)}function oy(n,e){return e===0?n.score:n.players.get(e)?.score??0}function Kl(n,e,t){const i=n.players.get(e);i&&(i.score+=t),e===0&&(n.score+=t)}function ay(n,e){return e===0?n.lives:n.players.get(e)?.lives??0}function ly(n,e,t){const i=n.players.get(e);i&&(i.lives=t),e===0&&(n.lives=t)}function cy(n,e){return e===0?n.respawnTick:n.players.get(e)?.respawnTick??0}function $l(n,e,t){const i=n.players.get(e);i&&(i.respawnTick=t),e===0&&(n.respawnTick=t)}function Tf(n,e){return e===0?n.nextLifeAt:n.players.get(e)?.nextLifeAt??1e4}function uy(n,e,t){const i=n.players.get(e);i&&(i.nextLifeAt=t),e===0&&(n.nextLifeAt=t)}function _o(n,e){return e===0?n.artilleryAim:n.players.get(e)?.artilleryAim??null}function zo(n,e,t){const i=n.players.get(e);i&&(i.artilleryAim=t),e===0&&(n.artilleryAim=t)}function Ef(n,e){return e===0?n.artilleryWatchUntil:n.players.get(e)?.artilleryWatchUntil??0}function vh(n,e,t){const i=n.players.get(e);i&&(i.artilleryWatchUntil=t),e===0&&(n.artilleryWatchUntil=t)}function Dc(n){const e=n.structures.map(t=>({g:t.grid,structure:t}));for(const t of n.tanks)t.alive&&e.push({g:t.hull,tank:t,part:"hull"},{g:t.turret,tank:t,part:"turret"});return e}function fy(n,e){return[(e[0]-n.size.x/2+.5)*ye,(e[1]+.5)*ye,(e[2]-n.size.z/2+.5)*ye]}function mr(n,e){const t=fy(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?Ko(n.tank,t):qd(n.tank,t)}const xo=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Mh=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Zl=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],dy=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function Lc(n,e,t,i,s,r="shell"){const o=Nt(e.g,t[0],t[1],t[2]);if(!o)return;const a=mr(e,t);As(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),Rc(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:eh,damage:th,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[t[0]+l[0],t[1]+l[1],t[2]+l[2]],f=Nt(e.g,c[0],c[1],c[2]);f&&(f.hp-=qM*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),i.set(e.g,e),f.hp<=0&&Lc(n,e,c,i,s,r))}}function gr(n,e,t,i,s,r,o="shell"){if(e.tank&&_s(n,e.tank))return;const a=Nt(e.g,t[0],t[1],t[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),s.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),Rc(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&Lc(n,e,t,s,r,o))}function bf(n,e,t,i,s,r,o){const a=t-n,l=i-e,c=a*a+l*l,f=c>1e-9?Math.max(0,Math.min(1,((s-n)*a+(r-e)*l)/c)):1,u=n+a*f,d=e+l*f;return Math.hypot(s-u,r-d)<=o}function hy(n,e){const t=Jd*In,i=Dc(n);for(const s of n.shells){if(!s.alive)continue;let r=1/0,o=null;for(const u of n.fences){if(!Lo(n,u)||u.owner===s.owner||u.passTeam!==void 0&&n.tanks.find(_=>_.id===s.owner)?.team===u.passTeam)continue;const d=FS(u,s.pos,s.dir,t);d!==null&&d<r&&(r=d,o=u)}if(r!==1/0&&o){s.pos=xo(s.pos,Zl(s.dir,r)),s.alive=!1,o.charges!==void 0&&o.charges--,n.events.push({kind:"shellImpact",pos:[...s.pos]});continue}const a=s.pos[0]+s.dir[0]*t,l=s.pos[2]+s.dir[2]*t;let c=!1;if(s.pos[1]<1.5)for(let u=0;u<n.mines.length;u++){const d=n.mines[u];if(bf(s.pos[0],s.pos[2],a,l,d.x,d.z,.85)){n.mines.splice(u,1),n.pendingExplosions.push({pos:[d.x,.4,d.z],radius:Bd,damage:Gd,source:"mine",by:d.owner<0?null:d.owner}),s.alive=!1,n.events.push({kind:"shellImpact",pos:[d.x,.4,d.z]}),c=!0;break}}if(!c&&s.pos[1]<.9)for(let u=0;u<n.caltrops.length;u++){const d=n.caltrops[u];if(bf(s.pos[0],s.pos[2],a,l,d.x,d.z,d.radius)){n.caltrops.splice(u,1),n.pendingExplosions.push({pos:[d.x,.4,d.z],radius:3,damage:6,source:"caltrops",by:d.owner<0?null:d.owner}),s.alive=!1,n.events.push({kind:"shellImpact",pos:[d.x,.4,d.z]}),c=!0;break}}if(c)continue;const f=[];for(const u of i){if(u.tank&&u.tank.id===s.owner)continue;let d,p;if(u.structure)d=[s.pos[0]-u.structure.x,s.pos[1],s.pos[2]-u.structure.z],p=s.dir;else{const _=u.part==="turret"?Kd:qo;d=_(u.tank,s.pos),p=Mh(_(u.tank,xo(s.pos,s.dir)),d)}for(const _ of ur(u.g,d,p,t))f.push({t:_.t,ctx:u,cell:_.cell})}f.sort((u,d)=>u.t-d.t);for(const u of f){if(!s.alive)break;const d=Nt(u.ctx.g,u.cell[0],u.cell[1],u.cell[2]);if(!d)continue;const p=mr(u.ctx,u.cell);u.ctx.tank&&(n.lastHitBy.set(u.ctx.tank.id,s.owner),n.lastHitSource.set(u.ctx.tank.id,"shell"));const _=ZM[d.type];if(s.budget<_){gr(n,u.ctx,u.cell,1,e,s.owner),s.alive=!1,n.events.push({kind:"shellImpact",pos:p});break}s.budget-=_,Lc(n,u.ctx,u.cell,e,s.owner)}s.alive&&(s.pos=xo(s.pos,Zl(s.dir,t)),s.pos[1]<0?(s.alive=!1,n.events.push({kind:"shellImpact",pos:[s.pos[0],0,s.pos[2]]})):(Math.abs(s.pos[0])>n.arenaHalf||Math.abs(s.pos[2])>n.arenaHalf)&&(s.alive=!1))}n.shells=n.shells.filter(s=>s.alive)}function py(n,e){const t=Dc(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t)for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Nt(s.g,a,o,r))continue;const l=[a,o,r];dy(mr(s,l),i.pos)<=i.radius&&gr(n,s,l,i.damage,e,i.by??null,i.source)}}}function No(n){const e=new Map;for(let t=0;t<n.size.z;t++)for(let i=0;i<n.size.y;i++)for(let s=0;s<n.size.x;s++){const r=Nt(n,s,i,t);r&&e.set(`${s},${i},${t}`,r.type)}return e}function er(n,e,t,i){if(!t.length)return;const s=t.map(a=>mr(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+KM,cells:t.map((a,l)=>({off:Mh(s[l],r),type:i.get(a.join(","))??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id})}function my(n,e){const t=new Set,i=Dc(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=No(s),l=jd(s,o);if(l.length===0){if(er(n,r,mo(s,[]),a),r.tank&&r.part==="hull"){r.tank.alive=!1;const c=n.lastHitBy.get(r.tank.id)??null,f=c===null?void 0:n.tanks.find(d=>d.id===c);if(n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:c,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),n.mode==="tdm"&&f&&f.team!==r.tank.team&&(n.teamScores[f.team]+=1),c!==null&&Uo(n,c)&&f&&ry(n,f,r.tank)&&(bh(n,c),!r.tank.human)){const d=n.brains.get(r.tank.id);Kl(n,c,d?.kind==="super"?Qs.super:Qs.slow)}r.tank.human&&Ah(n,r.tank);const u=i.find(d=>d.tank===r.tank&&d.part==="turret");u&&!t.has(u.g)&&(t.add(u.g),er(n,u,mo(u.g,[]),No(u.g)))}}else{const c=mo(s,l);c.length&&er(n,r,c,a)}}}function gy(n,e){for(const t of n.tanks)if(t.alive){if(t.selfDestructTick===null){if(bc(t.turret,"gun")>0)continue;t.selfDestructTick=n.tick+rh,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(!(n.tick<t.selfDestructTick)){n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:iS,damage:sS,source:"selfDestruct"});for(const[i,s]of[[t.hull,"hull"],[t.turret,"turret"]]){const r={g:i,tank:t,part:s};er(n,r,mo(i,[]),No(i)),e.set(i,r)}t.alive=!1,n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),t.human&&Ah(n,t)}}}function _y(n){const e=[];for(const t of n.chunks)t.vel[1]-=9.8*In,t.pos=xo(t.pos,Zl(t.vel,In)),t.angle+=t.spin*In,(t.pos[1]<=.2||n.tick>=t.settleTick)&&e.push(t);if(e.length){n.chunks=n.chunks.filter(t=>!e.includes(t));for(const t of e)for(const i of t.cells)n.rubble.push({x:t.pos[0]+i.off[0],z:t.pos[2]+i.off[2],type:i.type,born:n.tick});for(;n.rubble.length>nh;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function Sh(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.length>=12)return;t.charges--,t.cooldownUntil=n.tick+Od;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+Xv,untilTick:n.tick+Yv,armed:!1})}function xy(n){if(n.tick%60===0)for(const e of n.tanks){if(e.human||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i||i.targetId===null||i.mode!=="engage"&&i.mode!=="reposition")continue;const s=n.tanks.find(o=>o.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);r<10||r>45||n.rng.next()>.18||(t.id==="caltrops"?yh(n,e):t.id==="scanner"?Th(n,e):t.id==="shield"?Eh(n,e):Sh(n,e))}}function yh(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+Vd;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:$v,untilTick:n.tick+Zv})}function Th(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||t.charges<=0||n.tick<t.cooldownUntil||n.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;t.charges--,t.cooldownUntil=n.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=bt(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+tM,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function Eh(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||t.charges<=0||n.tick<t.cooldownUntil)return;t.charges--,t.cooldownUntil=n.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*nf)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*nf)),o=aM/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),f=Math.max(-190,Math.min(190,r+l)),u=Math.max(-190,Math.min(190,s-a)),d=Math.max(-190,Math.min(190,r-l));n.fences.push({id:n.nextId++,ax:c,az:f,bx:u,bz:d,pylonA:0,pylonB:0,height:lM,owner:e.id,kind:"shield",charges:rM,untilTick:n.tick+oM})}function Qr(n,e,t){const i=gh(n,e);if(!i||i[t])return;const s=_h(n,e);s===HS[t]&&(t==="artillery"&&n.artilleryUsed||(i[t]=!0,n.events.push({kind:"powerupEarned",powerup:t,streak:s,owner:e})))}function bh(n,e){const t=n.players.get(e);t&&(t.kills++,xh(n,e,_h(n,e)+1),Qr(n,e,"missile"),Qr(n,e,"supertank"),Qr(n,e,"bomber"),Qr(n,e,"artillery"))}function Ah(n,e){const t=n.players.get(e.id);if(!t)return;if(t.deaths++,xh(n,e.id,0),zo(n,e.id,null),vh(n,e.id,0),n.mode==="tdm"||n.multiplayer){$l(n,e.id,n.tick+lf);return}const i=ay(n,e.id)-1;ly(n,e.id,i),i<=0?n.phase="over":$l(n,e.id,n.tick+lf)}function vy(n,e,t){const i=gh(n,e.id);if(!i||!i[t]||!e.alive)return!1;if(t==="artillery")return n.artilleryUsed||_o(n,e.id)?!1:(n.artilleryUsed=!0,i.artillery=!1,zo(n,e.id,{x:e.x,z:e.z}),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=n.tanks.filter(o=>o.alive&&o.id!==e.id&&(n.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(t==="missile"){if(!r)return!1;wc(n,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(t==="supertank"){const o=Yd(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=n.tanks.findIndex(l=>l.id===e.id);a>=0&&(n.tanks[a]=o),n.abilities.set(e.id,bs(n.abilities.get(e.id)?.id??"mines"))}else{if(n.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),l=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));n.bomber={id:n.nextId++,pos:[a,22,l],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:n.tick+1500}}return i[t]=!1,n.events.push({kind:"powerupUsed",powerup:t,owner:e.id}),!0}function My(n,e,t,i){const s=n.arenaHalf-(Di+fr),r=Math.max(-s,Math.min(s,t)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<ka;a++){const l=a/ka*Math.PI*2,c=r+Math.sin(l)*Di,f=o+Math.cos(l)*Di;n.telegraphs.push({x:c,z:f,impactTick:n.tick+of+a*af,radius:fr,kind:"artillery",ownerId:e}),n.events.push({kind:"bombTelegraph",pos:[c,0,f]})}vh(n,e,n.tick+of+af*(ka-1)+30),n.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function Sy(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const i of n.caltrops){if(n.tick>=i.untilTick)continue;const s=n.tanks.find(r=>r.id===i.owner);for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-i.x,r.z-i.z)>i.radius||n.mode==="tdm"&&s&&r.team===s.team||(r.speed*=Qv,!t))continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Nt(r.hull,c,l,a)?.type==="tread"&&o.push([c,l,a]);if(o.length)for(let a=0;a<Jv&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];gr(n,{g:r.hull,tank:r,part:"hull"},l,jv,e,i.owner<0?null:i.owner,"caltrops")}}}n.caltrops=n.caltrops.filter(i=>n.tick<i.untilTick)}function yy(n){const e=[];for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!Ri(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=qv){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:Bd,damage:Gd,source:"mine",by:t.owner<0?null:t.owner}):e.push(t)}n.mines=e}function Ty(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(e>=Oa)break;if(!i)continue;const s=Yo[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<Oa){const t=[[n.hull,n.hullBlueprint],[n.turret,n.turretBlueprint]];for(const[i,s]of t)for(let r=0;r<i.cells.length&&e<Oa;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(n.systems=void 0)}function Ey(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||_s(n,t)||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||Ty(t);for(const e of n.bases){const t=n.captures.find(o=>o.baseTeam===e.team);if(!t||t.stage>=e.stages.length)continue;const i=e.stages[t.stage];let s=0,r=0;for(const o of n.tanks)o.alive&&(_s(n,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(t.attackers=s,t.defenders=r,s>0&&r===0?t.progress+=In/yf*(1+.7*(s-1)):r>0&&(t.progress-=In/(yf*2)),t.progress=Math.max(0,Math.min(1,t.progress)),t.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(t.stage+=1,t.progress=0,n.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:t.stage,stages:e.stages.length}),t.stage>=e.stages.length&&(n.matchWinner=o,n.phase="over",n.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):t.progress=0}}}function by(n,e){const t=[];for(const i of n.droneShots){if(i.life-=1,i.pos[0]+=i.dir[0]*i.speed/60,i.pos[1]+=i.dir[1]*i.speed/60,i.pos[2]+=i.dir[2]*i.speed/60,i.life<=0)continue;let s=!1;for(const r of n.tanks){if(!r.alive||r.team===i.team||_s(n,r)||Math.hypot(r.x-i.pos[0],1-i.pos[1],r.z-i.pos[2])>1.8)continue;const o={g:r.hull,tank:r,part:"hull"},a=[];for(let l=0;l<r.hull.size.z;l++)for(let c=0;c<r.hull.size.y;c++)for(let f=0;f<r.hull.size.x;f++)Nt(r.hull,f,c,l)&&a.push([f,c,l]);if(a.length){const l=a[Math.floor(n.rng.next()*a.length)];gr(n,o,l,2,e,null,"drone")}n.events.push({kind:"explosion",pos:[...i.pos],radius:.5,damage:0,source:"airburst"}),s=!0;break}s||t.push(i)}n.droneShots=t;for(const i of n.drones)if(i.alive){for(const s of n.shells)if(s.alive&&!(Math.hypot(s.pos[0]-i.x,s.pos[1]-i.y,s.pos[2]-i.z)>2.4)){if(s.alive=!1,i.hp-=1,i.hp<=0){i.alive=!1;const r=n.tanks.find(o=>o.id===s.owner);r&&r.team!==i.team&&(n.teamScores[r.team]+=1),s.owner!==void 0&&Uo(n,s.owner)&&r&&r.team!==i.team&&bh(n,s.owner),n.events.push({kind:"droneKilled",id:i.id,team:i.team,by:s.owner,pos:[i.x,i.y,i.z]}),n.events.push({kind:"explosion",pos:[i.x,i.y,i.z],radius:2,damage:0,source:"airburst"})}break}}for(const i of n.drones){if(!i.alive)continue;const s=n.bases.find(h=>h.team===i.baseTeam),r=n.captures.find(h=>h.baseTeam===i.baseTeam);if(!s||!r)continue;if(!i.active){if(r.stage<i.stage)continue;const h=s.stages[i.stage];if(!h||!n.tanks.some(b=>b.alive&&b.team!==i.baseTeam&&!_s(n,b)&&Math.hypot(b.x-h.x,b.z-h.z)<=h.radius+6))continue;i.active=!0,i.cooldown=n.tick+30,n.events.push({kind:"droneLaunched",id:i.id,team:i.team,pos:[i.x,i.y,i.z]})}let o=null,a=25;for(const h of n.tanks){if(!h.alive||h.team===i.baseTeam||!Ri(n,h)||_s(n,h))continue;const E=Math.hypot(h.x-i.x,h.z-i.z);E>=a||pr(n,[i.x,i.y,i.z],[h.x,1.2,h.z])&&(a=E,o=h)}i.targetId=o?.id??null,i.angle+=i.orbitDir*.45/60;const l=s.stages[Math.min(i.stage,s.stages.length-1)],c=o??l,f=o?26:16,u=c.x+Math.sin(i.angle)*f,d=c.z+Math.cos(i.angle)*f,p=u-i.x,_=d-i.z,x=Math.hypot(p,_),m=Math.min(x,14/60);if(x>1e-6&&(i.dirX=p/x,i.dirZ=_/x,i.x+=i.dirX*m,i.z+=i.dirZ*m),i.x=Math.max(-190,Math.min(190,i.x)),i.z=Math.max(-190,Math.min(190,i.z)),i.y+=((o?9:8)-i.y)*.05,o&&n.tick>=i.cooldown&&a<=25){const h=Math.hypot(o.x-i.x,1.2-i.y,o.z-i.z)||1;n.droneShots.push({id:n.nextId++,droneId:i.id,team:i.team,pos:[i.x,i.y,i.z],dir:[(o.x-i.x)/h,(1.2-i.y)/h,(o.z-i.z)/h],speed:60,life:90}),i.cooldown=n.tick+90+Math.floor(n.rng.next()*60)}}n.drones=n.drones.filter(i=>i.alive)}function Rh(n){return n.kind==="baseWallX"||n.kind==="baseWallZ"}function Ay(n,e){const t=e.hull.size.x*ye/2,i=e.hull.size.z*ye/2,s=Math.hypot(t,i)*.9,r=ye/2,o=e.hull.size.y*ye,a=Math.sin(e.heading),l=Math.cos(e.heading);for(let c=0;c<6;c++){let f=0,u=0,d=0;for(const _ of n.structures){if(!Rh(_)||!_.grid.cells.some(A=>A))continue;const x=_.grid.size.x*ye/2,m=_.grid.size.z*ye/2;if(e.x<_.x-x-s||e.x>_.x+x+s||e.z<_.z-m-s||e.z>_.z+m+s)continue;const h=Math.max(0,Math.floor((e.x-s-_.x)/ye+_.grid.size.x/2)),E=Math.min(_.grid.size.x-1,Math.floor((e.x+s-_.x)/ye+_.grid.size.x/2)),b=Math.max(0,Math.floor((e.z-s-_.z)/ye+_.grid.size.z/2)),M=Math.min(_.grid.size.z-1,Math.floor((e.z+s-_.z)/ye+_.grid.size.z/2));for(let A=b;A<=M;A++)for(let R=h;R<=E;R++){let L=!1;for(let G=0;G<_.grid.size.y&&G*ye<o;G++)if(Nt(_.grid,R,G,A)){L=!0;break}if(!L)continue;const z=_.x+(R-_.grid.size.x/2+.5)*ye,T=_.z+(A-_.grid.size.z/2+.5)*ye,S=Math.max(z-r,Math.min(e.x,z+r)),w=Math.max(T-r,Math.min(e.z,T+r)),N=e.x-S,Y=e.z-w,$=Math.hypot(N,Y);if($>=s)continue;let D,I,X;if($>1e-6)D=N/$,I=Y/$,X=s-$;else{const G=r+s-Math.abs(e.x-z),ie=r+s-Math.abs(e.z-T);G<ie?(D=e.x>=z?1:-1,I=0,X=G):(D=0,I=e.z>=T?1:-1,X=ie)}X>f&&(f=X,u=D,d=I)}}if(f<=0)break;e.x+=u*f,e.z+=d*f,a*u+l*d<-.995&&(e.speed*=.5)}}function Ch(n,e=[]){if(n.events=[],n.phase==="over")return;n.tick+=1;const t=new Map;if(n.phase==="play")for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.human||r.alive)continue;const o=cy(n,r.id);if(o<=0||n.tick<o)continue;const a=e[r.id];if(n.mode!=="tdm"&&!a?.firePressed)continue;let l,c,f;if(n.mode==="tdm"){const d=lh(n,r.team);l=d.x,c=d.z,f=d.heading}else if(n.ffaEdgeSpawns){const d=ch(n);l=d.x,c=d.z,f=d.heading}else{const d=n.rng.next()*Math.PI*2;l=Math.sin(d)*120,c=Math.cos(d)*120,f=n.rng.next()*Math.PI*2}const u=Gl(r.id,l,c,f,r.team,!0);u.spawnTick=n.tick,n.tanks[s]=u,n.abilities.set(r.id,bs(n.abilities.get(r.id)?.id??"mines")),$l(n,r.id,0)}if(n.mode==="tdm")for(const s of n.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=n.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=n.tick+90)}for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=n.bomber?.playerControlled===!0&&n.bomber.owner===s.id,a=_o(n,s.id)!==null||n.tick<Ef(n,s.id);r?.powerup&&!o&&!a&&vy(n,s,r.powerup)}for(const s of n.tanks){if(!s.human)continue;const r=_o(n,s.id);if(!r)continue;const o=e[s.id]??Ti();if(!s.alive||o.artilleryCancel){zo(n,s.id,null);continue}if(o.artilleryAim){const a=n.arenaHalf-(Di+fr);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(My(n,s.id,r.x,r.z),zo(n,s.id,null))}const i=n.bomber?.playerControlled===!0?n.bomber.owner:void 0;n.bomberCommand=i!==void 0?e[i]??Ti():null;for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&n.tick<r.warmupUntil)continue;const o=n.brains.get(r.id),a=n.bomber?.playerControlled===!0&&n.bomber.owner===r.id,l=_o(n,r.id)!==null||n.tick<Ef(n,r.id),c=r.human?a||l?Ti():e[r.id]??Ti():o?gS(n,o,r):Ti();if(r.human&&c.selfDestruct&&r.selfDestructTick===null&&Do(r).drive<=0&&(r.selfDestructTick=n.tick+rh,n.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),c.deployPressed){const f=n.abilities.get(r.id);f?.id==="caltrops"?yh(n,r):f?.id==="scanner"?Th(n,r):f?.id==="shield"?Eh(n,r):Sh(n,r)}if(AM(r,c,In,n.arenaHalf),r.cooldown=Math.max(0,r.cooldown-In),c.fire&&r.cooldown===0&&jd(r.turret,"turret").length>0){const f=$d(r),u=Ko(r,[0,ye,r.turret.size.z/2*ye+.15]);n.shells.push({id:n.nextId++,owner:r.id,pos:u,dir:f,budget:YM,alive:!0});const d=n.brains.get(r.id)?.kind,p=d?Cs[d].cooldown:null,_=xM(Do(r).weapon);r.cooldown=(p?p[0]+n.rng.next()*(p[1]-p[0]):Qd)*_*r.stats.fireRateMul,n.events.push({kind:"fire",pos:u,dir:f,owner:r.id})}}if(hy(n,t),DS(n),MS(n),XS(n),xy(n),yy(n),n.tick%600===0){for(const s of n.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){n.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}py(n,t);for(const s of n.tanks)s.alive&&Ay(n,s);for(const s of n.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*ye/2,o=s.hull.size.z*ye/2,a=Math.hypot(r,o)+ye,l=s.hull.size.y*ye;for(const c of n.structures){if(Rh(c))continue;const f=c.grid.size.x*ye/2+a,u=c.grid.size.z*ye/2+a;if(Math.abs(s.x-c.x)>f||Math.abs(s.z-c.z)>u)continue;const d=s.x-c.x,p=s.z-c.z,_=Math.max(0,Math.floor((d-a)/ye+c.grid.size.x/2)),x=Math.min(c.grid.size.x-1,Math.ceil((d+a)/ye+c.grid.size.x/2)),m=Math.max(0,Math.floor((p-a)/ye+c.grid.size.z/2)),h=Math.min(c.grid.size.z-1,Math.ceil((p+a)/ye+c.grid.size.z/2)),E=[];for(let R=m;R<=h;R++)for(let L=_;L<=x;L++)for(let z=0;z<c.grid.size.y&&!(z*ye>=l);z++){if(!Nt(c.grid,L,z,R))continue;const T=c.x+(L-c.grid.size.x/2+.5)*ye,S=c.z+(R-c.grid.size.z/2+.5)*ye,w=qo(s,[T,0,S]);Math.abs(w[0])<=r+ye*.5&&Math.abs(w[2])<=o+ye*.5&&E.push([L,z,R])}if(!E.length)continue;const b={g:c.grid,structure:c},M=No(c.grid),A=[];for(const R of E)Nt(c.grid,R[0],R[1],R[2])?.type==="ammo"?n.pendingExplosions.push({pos:mr(b,R),radius:eh,damage:th,source:"ammo",by:s.id}):A.push(R),As(c.grid,R[0],R[1],R[2],null);t.set(c.grid,b),er(n,b,A,M),s.speed*=.85}for(const c of n.fences){if(!Lo(n,c)||c.owner===s.id||c.passTeam!==void 0&&s.team===c.passTeam)continue;const f=OS(c,s.x,s.z,s.hull.size.z*ye/2);f&&(s.x+=f.x,s.z+=f.z,s.speed*=.5)}}if(n.tick%30===0){for(const s of n.lavaPools)if(!(n.tick>=s.untilTick))for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-s.x,r.z-s.z)>s.radius)continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Nt(r.hull,c,l,a)&&o.push([c,l,a]);if(o.length)for(let a=0;a<nS&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];gr(n,{g:r.hull,tank:r,part:"hull"},l,tS,t,null,"volcano")}}n.lavaPools=n.lavaPools.filter(s=>n.tick<s.untilTick)}Sy(n,t),by(n,t),my(n,t),gy(n,t),_y(n),uS(n),n.mode==="tdm"&&Ey(n);for(const s of n.events)s.kind==="blockDestroyed"&&s.by!==null&&Uo(n,s.by)?Kl(n,s.by,Qs.block):s.kind==="kill"&&s.by!==null&&Uo(n,s.by)&&Kl(n,s.by,s.what==="bomber"?Qs.bomber:Qs.missile);for(const s of n.tanks)if(s.human)for(;oy(n,s.id)>=Tf(n,s.id);){const r=n.players.get(s.id);r&&r.lives++,s.id===0&&n.lives++,uy(n,s.id,Tf(n,s.id)+1e4)}for(;n.rubble.length>nh;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=Rs&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const Ry=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class Cy{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,f=a+(e()-.5)*80,u=[Math.sin(c)*f,160+e()*80,Math.cos(c)*f],d=Ry([u[0]-l[0],u[1]-l[1],u[2]-l[2]]),p=85+e()*35;this.shells.push({pos:l,dir:d,speed:p,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const wy=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function Ic(n,e){const t=[],i=new Map,s=ye,r=x=>(x-n.size.x/2)*s,o=x=>x*s,a=x=>(x-n.size.z/2)*s,l=(x,m,h,E)=>[r(m+x[0]),o(h+x[1]),a(E+x[2])],c=128,f=c*c*c,u=(x,m,h)=>(x*c+m)*c+h;for(let x=e.z0;x<=e.z1;x++)for(let m=e.y0;m<=e.y1;m++)for(let h=e.x0;h<=e.x1;h++)if(Nt(n,h,m,x))for(const{d:E,corners:b}of wy){if(Nt(n,h+E[0],m+E[1],x+E[2]))continue;const M=b.map(A=>l(A,h,m,x));for(const A of[0,1,2,0,2,3])t.push(...M[A]);for(let A=0;A<4;A++){const R=b[A],L=b[(A+1)%4],z=h+R[0],T=m+R[1],S=x+R[2],w=h+L[0],N=m+L[1],Y=x+L[2],$=u(z,T,S),D=u(w,N,Y),I=$<D?$*f+D:D*f+$;i.has(I)||i.set(I,[r(z),o(T),a(S),r(w),o(N),a(Y)])}}const d=new ot;d.setAttribute("position",new it(t,3));const p=[];for(const x of i.values())p.push(...x);const _=new ot;return _.setAttribute("position",new it(p,3)),{faces:d,edges:_}}function wh(n){return Ic(n,{x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1})}const tr=[200,140,90,50,30],Py=tr[0],Dy=4e3;function Ly(n,e){const t=tr.indexOf(n),i=t<0?0:t,s=Math.max(0,Math.min(tr.length-1,i+(e?1:-1)));return tr[s]}function Iy(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),l=-(n*o+e*r)*(s/i);const c=Math.hypot(a,l),f=c>s;return f&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:f}}function Af(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function Uc(n,e){return n+e}function ri(n,e=0){return e-n}function Uy(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function zy(n,e,t){return t-Math.atan2(n,e)}const _n=58,Ph=12,Rf=Ph+_n*2+18,Ny=62,Cf=[16729139,16723245,13840175,12986408,12000284];function ky(n,e=255,t=!1){return"#"+(t?16723245:Cf[Math.abs(n)%Cf.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function Hy(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function Fy(n){return .35+.65*(.5+.5*Math.sin(n/120))}function Oy(n,e){return n&&e>0}function By(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{n.width=window.innerWidth,n.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(l){const c=document.createElement("div");for(c.className="alert",c.textContent=l,t.append(c),setTimeout(()=>c.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function o(l,c,f,u,d){e.fillStyle=d,e.beginPath(),e.moveTo(l+Math.sin(f)*u,c-Math.cos(f)*u),e.lineTo(l+Math.sin(f+2.55)*u*.75,c-Math.cos(f+2.55)*u*.75),e.lineTo(l+Math.sin(f-2.55)*u*.75,c-Math.cos(f-2.55)*u*.75),e.closePath(),e.fill()}function a(l){const c=n.width,f=n.height;e.clearRect(0,0,c,f);const u=l.palette,d=u.hud,p=Uc(l.heading,l.turretYaw);l.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",c/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",c/2,60),e.shadowBlur=0,e.textAlign="left");const _=c/2,x=Ph+_n;e.strokeStyle=d+"aa",e.beginPath(),e.arc(_,x,_n,0,Math.PI*2),e.stroke(),e.strokeStyle=d+"44",e.beginPath(),e.arc(_,x,_n*30/l.radarRange,0,Math.PI*2),e.stroke();const m=ri(p,p),h=Af(m,_n);e.strokeStyle=d+"55",e.beginPath(),e.moveTo(_,x),e.lineTo(_+h.x,x+h.y),e.stroke();const E=(D,I)=>{const X=Iy(D-l.x,I-l.z,p,l.radarRange,_n-3);return{x:_+X.x,y:x+X.y}};if(l.storm){e.fillStyle=d+"66";for(let D=0;D<60;D++){const I=Math.random()*Math.PI*2,X=Math.random()*_n;e.fillRect(_+Math.sin(I)*X,x-Math.cos(I)*X,1.5,1.5)}}else{for(const D of l.bases){if(Math.hypot(D.x-l.x,D.z-l.z)>l.radarRange)continue;const I=E(D.x,D.z),X=D.team===0?"#39ff6b":"#ff4433";e.fillStyle=X+"22",e.fillRect(I.x-4,I.y-4,8,8),e.strokeStyle=X+"cc",e.lineWidth=2,e.strokeRect(I.x-4,I.y-4,8,8)}for(const D of l.allies){const I=E(D.x,D.z),X=ri(D.heading,p),G=ri(D.heading+D.turretYaw,p);o(I.x,I.y,X,D.super?8.5:6,"#39ff6b"),e.strokeStyle="#39ff6bcc",e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(I.x+Math.sin(G)*11,I.y-Math.cos(G)*11),e.stroke()}if(l.known)for(const[D,I]of l.known){const X=E(I.x,I.z),G=l.tick-I.tick,ie=I.source==="gunfire"||I.source==="ping"?Math.max(0,1-G/180):1,le=Math.floor(ie*255),he=l.superIds.has(D),ke=ky(D,le,he),je=l.tankHeadings.get(D)??I.heading,Je=l.tankTurrets.get(D)??I.turretYaw??0;o(X.x,X.y,ri(je,p),he?8.5:6,ke);const Ge=ri(je+Je,p);e.strokeStyle=ke,e.beginPath(),e.moveTo(X.x,X.y),e.lineTo(X.x+Math.sin(Ge)*11,X.y-Math.cos(Ge)*11),e.stroke()}e.fillStyle="#35e0ff";for(const D of l.scanners){const I=E(D.x,D.z);e.beginPath(),e.moveTo(I.x,I.y-6),e.lineTo(I.x+6,I.y),e.lineTo(I.x,I.y+6),e.lineTo(I.x-6,I.y),e.closePath(),e.fill()}if(l.scanPulses.length){e.save(),e.beginPath(),e.arc(_,x,_n,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const D of l.scanPulses){const I=E(D.x,D.z),X=Math.max(0,Math.min(1,D.progress));e.strokeStyle=`rgba(53,224,255,${(1-X).toFixed(3)})`,e.beginPath(),e.arc(I.x,I.y,5+X*26,0,Math.PI*2),e.stroke()}e.restore()}for(const D of l.mineBlips){const I=E(D.x,D.z);e.fillStyle=D.armed?u.worldCss:u.worldCss+"55",e.fillRect(I.x-2.5,I.y-2.5,5,5)}for(const D of l.caltropBlips){const I=E(D.x,D.z);e.strokeStyle=u.worldCss+"cc",e.strokeRect(I.x-3,I.y-3,6,6)}e.strokeStyle=u.worldCss+"bb",e.lineWidth=1.5;for(const D of l.shieldLines){const I=E(D.ax,D.az),X=E(D.bx,D.bz);e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(X.x,X.y),e.stroke()}for(const D of l.missiles){const I=E(D.x,D.z),X=(D.targeted?7+Math.sin(l.tick*.4)*2:5)*D.scale,G=D.owner===0?u.worldCss:"#ff4433";o(I.x,I.y,ri(D.heading,p),X,G)}if(l.bomber&&l.bomberBlip){const D=E(l.bomber.x,l.bomber.z);o(D.x,D.y,ri(l.bomber.heading,p),8,l.bomberRun?u.worldCss:"#ff4433")}}if(l.threatBearing){const D=l.threatBearing.angle,I=_n-5,X=_+Math.sin(D)*I,G=x-Math.cos(D)*I,ie=Math.max(0,Math.min(1,l.threatBearing.progress)),le=ie<.55?1:Math.max(0,(1-ie)/.45),he=11+Math.sin(l.now/110)*2;o(X,G,D,he+4,`rgba(0,0,0,${(le*.75).toFixed(3)})`),o(X,G,D,he,`rgba(255,204,0,${le.toFixed(3)})`)}o(_,x,ri(l.heading,p),8,u.worldCss);const b=Af(0,14);e.strokeStyle=u.worldCss,e.beginPath(),e.moveTo(_,x),e.lineTo(_+b.x,x+b.y),e.stroke(),e.font="13px monospace",e.textAlign="left",l.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(l.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(l.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=d,e.fillText(`SCORE ${String(l.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${l.lives}`,12,52));const M=Math.floor(l.secondsLeft/60),A=Math.floor(l.secondsLeft%60);e.textAlign="right",e.fillStyle=d,e.fillText(`T-${String(M).padStart(2,"0")}:${String(A).padStart(2,"0")}`,_-_n-14,32),e.font="10px monospace",e.fillStyle=d+"99",e.fillText(`RADAR ${Math.round(l.radarRange)}M`,_-_n-14,48),e.textAlign="left";const R=l.mode==="tdm"?l.captures.filter(D=>D.progress>0||D.attackers>0):[];if(R.length){e.font="bold 11px monospace",e.textAlign="center";let D=Rf;for(const I of R){const X=I.baseTeam===0,G=I.attackers>0&&I.defenders>0,ie=G?"#ffaa33":X?"#ff4433":"#39ff6b",le=X?G?"BASE CONTESTED":"BASE UNDER ATTACK":G?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=ie,e.fillText(`${le} · STAGE ${Math.min(I.stage+1,3)}/3 · ${Math.round(I.progress*100)}%`,c/2,D),e.fillStyle=ie+"33",e.fillRect(c/2-120,D+5,240,5),e.fillStyle=ie,e.fillRect(c/2-120,D+5,240*I.progress,5),D+=24}e.textAlign="left"}const L=`${Rf+R.length*24+8}px`;if(t.style.top!==L&&(t.style.top=L),l.alive&&!l.bomberRun){const D=c/2,I=f/2;e.strokeStyle=u.worldCss+"cc",e.beginPath(),e.moveTo(D-10,I),e.lineTo(D-4,I),e.moveTo(D+4,I),e.lineTo(D+10,I),e.moveTo(D,I-10),e.lineTo(D,I-4),e.moveTo(D,I+4),e.lineTo(D,I+10),e.stroke(),e.strokeStyle=d+"aa",e.beginPath(),e.arc(D,I,15,-Math.PI/2,-Math.PI/2+Math.PI*2*l.cooldownFrac),e.stroke();const X=I-l.elevation*40;if(e.strokeStyle=u.worldCss+"88",e.beginPath(),e.moveTo(D-6,X),e.lineTo(D+6,X),e.stroke(),l.threatBearing){const G=Math.max(0,Math.min(1,l.threatBearing.progress)),ie=G<.55?1:Math.max(0,(1-G)/.45),le=l.threatBearing.angle,he=27,ke=D+Math.sin(le)*he,je=I-Math.cos(le)*he,Je=D+Math.sin(le)*(he-8),Ge=I-Math.cos(le)*(he-8),j=Math.cos(le)*6,te=Math.sin(le)*6;e.strokeStyle=`rgba(0,0,0,${(ie*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(Je+j,Ge+te),e.lineTo(ke,je),e.lineTo(Je-j,Ge-te),e.stroke(),e.strokeStyle=`rgba(255,204,0,${ie.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(Je+j,Ge+te),e.lineTo(ke,je),e.lineTo(Je-j,Ge-te),e.stroke()}}if(l.deathcam){const D=Math.max(120,f*.24);e.font="bold 16px monospace",e.textAlign="center";const I=e.measureText(l.deathcam).width;e.fillStyle=d+"20",e.fillRect(c/2-I/2-16,D-22,I+32,32),e.fillStyle=d,e.fillText(l.deathcam,c/2,D),e.textAlign="left"}if(l.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",c/2,f*.28),l.bomberSecondsLeft!==null){const D=Math.max(0,Math.ceil(l.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=D<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${D}s`,c/2,f*.28+20)}e.font="11px monospace",e.fillStyle=d+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",c/2,f*.28+38),e.textAlign="left"}if(l.alive&&l.missileLocks>0){const D=f*.82,I=Fy(l.now),X=Hy(l.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const G=e.measureText(X).width;e.fillStyle=d+Math.floor(I*32).toString(16).padStart(2,"0"),e.fillRect(c/2-G/2-16,D-22,G+32,32),e.strokeStyle=d+Math.floor(I*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(c/2-G/2-16,D-22,G+32,32),e.fillStyle=d+Math.floor(I*255).toString(16).padStart(2,"0"),e.fillText(X,c/2,D),e.textAlign="left"}if(l.alive&&Oy(l.pointDefense,l.missileLocks)){const D=.7+.3*(.5+.5*Math.sin(l.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(D*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",c/2,f*.82+30),e.textAlign="left"}const z=f*.68,T=D=>{e.font="bold 13px monospace",e.textAlign="center";const I=e.measureText(D).width;e.fillStyle=d+"18",e.fillRect(c/2-I/2-12,z-19,I+24,28),e.fillStyle=d,e.fillText(D,c/2,z),e.textAlign="left"};if(l.spectator?T(l.respawnReady?`SPECTATING ${l.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${l.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(l.spectator.secondsLeft)}s`):l.respawnReady&&T("PRESS SPACE TO RESPAWN"),l.alive&&!l.bomberRun&&l.status.drive<=0){const D=l.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==D&&(i.textContent=D),i.style.display="block"}else i.style.display="none";l.alive&&l.selfDestructSeconds!==null&&l.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=d,e.fillText(`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`,c/2,f-96),e.textAlign="left");const w=[["HULL",l.status.hull],["CORE",l.status.core],["DRIVE",l.status.drive],["WEAPON",l.status.weapon]],N=50,Y=78;e.font="10px monospace",w.forEach(([D,I],X)=>{const G=f-78+X*14;e.fillStyle=d+"cc",e.fillText(D,12,G+4),e.fillStyle=d+"22",e.fillRect(N,G-3,Y,7),e.fillStyle=I<.35?d:u.worldCss,e.fillRect(N,G-3,Y*I,7),e.strokeStyle=d+"77",e.strokeRect(N+.5,G-2.5,Y-1,6),e.fillStyle=d+"cc",e.fillText(`${Math.round(I*100)}%`,N+Y+7,G+4)}),e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=d+"cc",e.fillText(`STREAK ${l.streak}`,c-12,f-108);const $=[];if(l.powerups.missile&&$.push("1 MISSILE"),l.powerups.supertank&&$.push("2 SUPERTANK"),l.powerups.bomber&&$.push("3 BOMBER"),l.powerups.artillery&&$.push("4 ARTILLERY"),$.length&&(e.fillStyle="#ffaa33",e.fillText($.join(" · "),c-12,f-94)),e.textAlign="left",l.ability){const D=l.ability.charges>0&&l.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=D?d:d+"77";const I=l.ability.charges<=0?" · EMPTY":l.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${l.ability.code} ×${l.ability.charges}${I}`,c-12,f-80),e.textAlign="left"}l.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",c/2,f-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",l.killfeed.slice(-4).forEach((D,I)=>{const X=l.now-D.born,G=Math.max(0,1-X/6e3);e.fillStyle=d+Math.floor(G*220).toString(16).padStart(2,"0"),e.fillText(D.text,c-12,Ny+I*14)}),e.textAlign="left"}return{canvas:n,selfDestructButton:i,draw:a,alert:r}}function Gy(n,e){return(n?1:0)-(e?1:0)}function Vy(n,e){return(n?1:0)-(e?1:0)}const nn=new Set;let wf=!1,eo=!1,Ci=null,ko=!1;const Wy=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB"]);function Xy(n){Wy.has(n.code)&&(n.preventDefault(),nn.add(n.code),n.repeat||(n.code==="Digit1"?Ci="missile":n.code==="Digit2"?Ci="supertank":n.code==="Digit3"?Ci="bomber":n.code==="Digit4"?Ci="artillery":n.code==="KeyB"&&(ko=!0)))}function Yy(n){nn.delete(n.code)}function qy(){nn.clear()}function Ky(){window.addEventListener("keydown",Xy),window.addEventListener("keyup",Yy),window.addEventListener("blur",qy)}function $y(){ko=!0}function Dh(){const n=Ti();n.throttle=(nn.has("KeyW")?1:0)-(nn.has("KeyS")?1:0),n.turn=Vy(nn.has("KeyA"),nn.has("KeyD")),n.turretYaw=Gy(nn.has("ArrowLeft"),nn.has("ArrowRight")),n.gunPitch=(nn.has("ArrowUp")?1:0)-(nn.has("ArrowDown")?1:0);const e=nn.has("Space");n.fire=e,n.firePressed=e&&!wf,wf=e;const t=nn.has("KeyE");n.deploy=t,n.deployPressed=t&&!eo,eo=t,Ci&&(n.powerup=Ci,Ci=null),ko&&(n.selfDestruct=!0,ko=!1);const i=navigator.getGamepads?navigator.getGamepads():[];for(const s of i){if(!s)continue;const r=d=>Math.abs(d)>.15?d:0,o=r(s.axes[0]??0),a=r(s.axes[1]??0),l=r(s.axes[2]??0),c=r(s.axes[3]??0),f=!!s.buttons[0]?.pressed||!!s.buttons[7]?.pressed,u=!!s.buttons[2]?.pressed;if(o||a||l||c||f||u){n.throttle=-a,n.turn=-o,n.turretYaw=-l,n.gunPitch=-c,n.fire=f,n.deploy=u,n.deployPressed=u&&!eo,eo=u;break}}return n}const yn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1]},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1]},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1]},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1]}];class Zy{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new ot;i.setAttribute("position",new an(this.pos,3).setUsage($c)),i.setAttribute("color",new an(this.col,3).setUsage($c));const s=new gc({vertexColors:!0,blending:ir,depthWrite:!1,transparent:!0,fog:t});this.object=new Ad(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,l,c,f,u=.5,d=0,p=0,_=0){const x=this.cursor++%this.max*15,m=this.p;m[x]=e,m[x+1]=t,m[x+2]=i,m[x+3]=s,m[x+4]=r,m[x+5]=o,m[x+6]=a,m[x+7]=a,m[x+8]=u,m[x+9]=l,m[x+10]=c,m[x+11]=f,m[x+12]=d,m[x+13]=p,m[x+14]=_}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],l=t[s+14];o===0&&a===0&&l===0&&(o=t[s+3],a=t[s+4],l=t[s+5]);const c=Math.hypot(o,a,l)||1,f=t[s+8]/c;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*f,this.pos[r+4]=t[s+1]-a*f,this.pos[r+5]=t[s+2]-l*f;const u=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*u,this.col[r+1]=this.col[r+4]=t[s+10]*u,this.col[r+2]=this.col[r+5]=t[s+11]*u}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const vo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _r{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jy=new wd(-1,1,1,-1,0,1);class Jy extends ot{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}}const Qy=new Jy;class Lh{constructor(e){this._mesh=new Lt(Qy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ih extends _r{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ts.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Lh(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Pf extends _r{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class eT extends _r{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class tT{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ue);this._width=i.width,this._height=i.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ih(vo),this.copyPass.material.blending=Yn,this.clock=new Jm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pf!==void 0&&(o instanceof Pf?i=!0:o instanceof eT&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class nT extends _r{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const iT={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ps extends _r{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,o,{type:qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new on(r,o,{type:qn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new on(r,o,{type:qn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=iT;this.highPassUniforms=Ts.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ts.clone(vo.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader,blending:ir,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Jn,this._fsQuad=new Lh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ue(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ps.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ps.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ps.BlurDirectionX=new Ue(1,0);Ps.BlurDirectionY=new Ue(0,1);const sT={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new Ue(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function rT(n,e,t){const i=n.getDrawingBufferSize(new Ue),s=new on(i.x,i.y,{type:Tn}),r=new tT(n,s);r.addPass(new nT(e,t));const o=new Ps(new Ue(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Ih(sT);a.uniforms.uRes.value.set(i.x,i.y),r.addPass(a);let l=new Su(i.x,i.y);return a.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:a,render(c){a.uniforms.uTime.value=c,r.render(),n.copyFramebufferToTexture(l)},resize(c,f){r.setSize(c,f);const u=n.getDrawingBufferSize(new Ue);a.uniforms.uRes.value.set(u.x,u.y),l.dispose(),l=new Su(u.x,u.y),a.uniforms.tPrev.value=l}}}const Df=1931834,to=Math.PI*2;function oT(n){const e=(S,w)=>new i0(400,80,S,w),t=[];for(let S=0;S<256;S++){const w=S/256*to,N=14+22*Math.abs(Math.sin(w*3.1))+12*Math.abs(Math.sin(w*7.3+1.7))+6*Math.sin(w*13.7);t.push(Math.sin(w)*620,N,Math.cos(w)*620)}new ot().setAttribute("position",new it(t,3));const r=[];for(let S=0;S<256;S++){const w=S*3,N=(S+1)%256*3;r.push(t[w],t[w+1],t[w+2],t[N],t[N+1],t[N+2])}const o=st(Df,1.1,{fog:!1});n.add(Bt(r,o));const a=[];for(let S=0;S<256;S++){const w=S*3,N=(S+1)%256*3;a.push(t[w],-2,t[w+2],t[N],-2,t[N+2],t[N],t[N+1],t[N+2],t[w],-2,t[w+2],t[N],t[N+1],t[N+2],t[w],t[w+1],t[w+2])}const l=new ot;l.setAttribute("position",new it(a,3));const c=new Jn({color:0,side:$t,fog:!1}),f=new Lt(l,c);n.add(f);const u=.9,d=Math.sin(u)*620,p=Math.cos(u)*620,_=[[0,95],[22,64],[44,40],[64,24],[76,15]],x=10,m=[];for(const[S,w]of _)for(let N=0;N<x;N++){const Y=N/x*to,$=(N+1)/x*to;m.push(d+Math.sin(Y)*w,S,p+Math.cos(Y)*w,d+Math.sin($)*w,S,p+Math.cos($)*w)}for(let S=0;S<x;S++){const w=S/x*to;for(let N=0;N<_.length-1;N++){const[Y,$]=_[N],[D,I]=_[N+1];m.push(d+Math.sin(w)*$,Y,p+Math.cos(w)*$,d+Math.sin(w)*I,D,p+Math.cos(w)*I)}}const h=st(Df,1.2,{fog:!1});n.add(Bt(m,h));const E=new H(d,78,p),b=[],M=-350,A=210,R=-520,L=14;for(let S=0;S<=40;S++){const w=Math.PI*.25+S/40*Math.PI*1.5;b.push(M+Math.cos(w)*L,A+Math.sin(w)*L,R)}for(let S=40;S>=0;S--){const w=Math.PI*.25+S/40*Math.PI*1.5;b.push(M+6+Math.cos(w)*L*.92,A+Math.sin(w)*L*.92,R)}const z=[];for(let S=0;S<b.length/3-1;S++){const w=S*3,N=w+3;z.push(b[w],b[w+1],b[w+2],b[N],b[N+1],b[N+2])}const T=st(10485696,1.2,{fog:!1});return n.add(Bt(z,T)),{crater:E,mountainMat:o,volcanoMat:h,moonMat:T,makeGrid:e}}function aT(n){const e=[],t=[],i=ye;for(const o of n){const a=o.x-i/2,l=o.x+i/2,c=0,f=i,u=o.z-i/2,d=o.z+i/2,p=[[a,c,u],[l,c,u],[l,c,d],[a,c,d],[a,f,u],[l,f,u],[l,f,d],[a,f,d]],_=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const x of _){for(const m of[0,1,2,0,2,3])e.push(...p[x[m]]);for(let m=0;m<4;m++)t.push(...p[x[m]],...p[x[(m+1)%4]])}}const s=new ot;s.setAttribute("position",new it(e,3));const r=new ot;return r.setAttribute("position",new it(t,3)),{faces:s,edges:r}}function lT(n){const e=[],t=ye/2;for(const{off:s}of n){const[r,o,a]=s,l=[[r-t,o-t,a-t],[r+t,o-t,a-t],[r+t,o-t,a+t],[r-t,o-t,a+t],[r-t,o+t,a-t],[r+t,o+t,a-t],[r+t,o+t,a+t],[r-t,o+t,a+t]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[f,u]of c)e.push(...l[f],...l[u])}const i=new ot;return i.setAttribute("position",new it(e,3)),i}const as={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,volMaster:.8,volSfx:.8},Uh="vectorzone-settings";function cT(n){const e={...as,...n??{}};return Vv.includes(e.ability)||(e.ability=as.ability),Es.includes(e.ability)||(e.ability=as.ability),Pc.includes(e.map)||(e.map=as.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function uT(){try{const n=localStorage.getItem(Uh);return n?cT(JSON.parse(n)):{...as}}catch{return{...as}}}function Mo(n){try{localStorage.setItem(Uh,JSON.stringify(n))}catch{}}function fT(n,e,t){const i=document.createElement("div");i.id="panel";const s=()=>{Mo(n),t(n)},r=(A,R)=>{const L=document.createElement("label");L.className="row";const z=document.createElement("span");z.textContent=A,L.append(z,R),i.append(L)},o=document.createElement("button"),a=()=>{o.textContent=e[n.palette%e.length]};a(),o.onclick=()=>{n.palette=(n.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=n.safe,c.onchange=()=>{n.safe=c.checked,s()},r("safe mode",c);const f=document.createElement("input");f.type="range",f.min="0",f.max="2",f.step="0.1",f.value=String(n.bloom),f.oninput=()=>{n.bloom=Number(f.value),s()},r("bloom",f);const u=document.createElement("input");u.type="range",u.min="0",u.max="1",u.step="0.1",u.value=String(n.crt),u.oninput=()=>{n.crt=Number(u.value),s()},r("crt",u);const d=document.createElement("input");d.type="checkbox",d.checked=n.shake,d.onchange=()=>{n.shake=d.checked,s()},r("shake",d);const p=document.createElement("input");p.type="range",p.min="50",p.max="90",p.step="5",p.value=String(n.fov),p.oninput=()=>{n.fov=Number(p.value),s()},r("fov",p);const _=document.createElement("input");_.type="range",_.min="0.5",_.max="1",_.step="0.25",_.value=String(n.res),_.oninput=()=>{n.res=Number(_.value),s()},r("res",_);const x=document.createElement("select");for(const A of Pc){const R=document.createElement("option");R.value=A,R.textContent=Io[A].label,x.append(R)}x.value=n.map,x.onchange=()=>{n.map=x.value,s()},r("map",x);const m=document.createElement("select");{const A=document.createElement("option");A.value="ffa",A.textContent="FFA";const R=document.createElement("option");R.value="tdm",R.textContent="TDM",m.append(A,R)}m.value=n.mode,m.onchange=()=>{n.mode=m.value,s()},r("mode",m);const h=document.createElement("select");for(const A of yc){const R=document.createElement("option");R.value=A.id,R.textContent=Es.includes(A.id)?A.label:`${A.label} (LOCKED)`,R.disabled=!Es.includes(A.id),h.append(R)}h.value=n.ability,h.onchange=()=>{n.ability=h.value,s()},r("loadout",h);const E=document.createElement("input");E.type="checkbox",E.checked=n.devMode,E.onchange=()=>{n.devMode=E.checked,s()},r("dev mode",E);const b=document.createElement("input");b.type="range",b.min="0",b.max="1",b.step="0.1",b.value=String(n.volMaster),b.oninput=()=>{n.volMaster=Number(b.value),s()},r("vol",b);const M=document.createElement("input");return M.type="range",M.min="0",M.max="1",M.step="0.1",M.value=String(n.volSfx),M.oninput=()=>{n.volSfx=Number(M.value),s()},r("sfx",M),i}function dT(n,e,t){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const f=()=>{l.classList.toggle("active",n.mode==="ffa"),c.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),f())},c.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),f())},f(),a.append(l,c),s.append(a);const u=document.createElement("div");u.className="mode-row map-row";const d=new Map,p=()=>{for(const[M,A]of d)A.classList.toggle("active",n.map===M)};for(const M of Pc){const A=document.createElement("button");A.type="button",A.className="mode-card",A.textContent=Io[M].label,A.onclick=()=>{n.map!==M&&(n.map=M,e(n),p())},d.set(M,A),u.append(A)}p(),s.append(u);const _=document.createElement("div");_.className="ability-grid";const x=new Map;for(const M of yc){const A=Es.includes(M.id),R=document.createElement("button");R.type="button",R.className="ability-card",R.disabled=!A;const L=document.createElement("strong");L.textContent=A?M.code:`${M.code}·LOCK`;const z=document.createElement("span");z.textContent=M.label;const T=document.createElement("small");T.textContent=A?M.description:`${M.description} Coming soon.`,R.append(L,z,T),R.onclick=()=>{if(A){n.ability=M.id,e(n);for(const[S,w]of x)w.classList.toggle("selected",S===M.id)}},x.set(M.id,R),_.append(R)}s.append(_);const m=document.createElement("p");m.className="menu-hint",m.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(m);const h=document.createElement("div");h.className="menu-footer";const E=document.createElement("span");E.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${Io[n.map].label}`;const b=document.createElement("button");b.type="button",b.id="start-match",b.textContent="START MATCH",b.onclick=t,h.append(E,b),s.append(h);for(const[M,A]of x)A.classList.toggle("selected",M===n.ability);return i}function Lf(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function hT(n){const e=Do(n);return{hull:Lf(dn(n.hull,"hull")+dn(n.turret,"hull"),n.maxHp.hull),core:Lf(dn(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function zh(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function pT(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function mT(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function gT(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function _T(n){return n<5?(1-n/5)*.18:0}const xT=900,vT=1400,MT=2200;function ST(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="artillery"?"ARTILLERY":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.source==="drone"?"BASE DRONE":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function yT(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function TT(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?xT:MT))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=vT))return{...n,stage:"spectator",startedAt:e};return n}const zc=3800939,St=new Ov({antialias:!0});St.setPixelRatio(Math.min(window.devicePixelRatio,2));St.setSize(window.innerWidth,window.innerHeight);St.info.autoReset=!1;document.body.appendChild(St.domElement);const Ke=new Om;Ke.background=new qe(0);Ke.fog=new mc(0,60,260);const If=Ke.fog,Ze=new fn(60,window.innerWidth/window.innerHeight,.1,2e3),So=document.getElementById("stats"),Nc=new Jn({color:0,side:$t}),$o=st(zc,2.4),jl=st(3800939,2.4),Uf=st(16729139,2.4),ET=st(1534772,2.2),bT=st(8002070,2.2),Nh=st(zc,1.4),kh=st(zc,1.8),AT=st(16755251,2.6,{fog:!1}),RT=new Jn({color:16739115,fog:!1,depthWrite:!1}),CT=st(16729139,1.8),wT=st(3531007,1.8),Ft=uT(),V=sy(11827170,Ft.map,Ft.ability,Ft.mode,{denseForest:Ft.map==="classic",ffaEdgeSpawns:!0});let pe=V.tanks[0],Rn=null,zf=null,et=null,yo=null;function ls(n,e=$o){const t=wh(n),i=new Lt(t.faces,Nc),s=Js(t.edges,e),r=new Ai;return r.add(i,s),{group:r,mesh:i,lines:s,rev:n.rev,grid:n}}const Li=[];function no(n,e,t=""){if(n.rev===e.rev&&n.grid===e)return;const i=performance.now(),s=wh(e);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Sc(n.lines,s.edges),n.rev=e.rev,n.grid=e,Zo++,Li.push({label:t,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Li.length>300&&Li.shift()}function PT(n){const e={x0:0,y0:0,z0:0,x1:n.x-1,y1:n.y-1,z1:n.z-1},t=Math.max(n.x,n.y,n.z);if(t<24)return[e];const i=Math.floor(t/2),s={...e},r={...e};return n.x===t?(s.x1=i-1,r.x0=i):n.y===t?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function Hh(n,e){let t=2166136261,i=!1;const s=n.size.x,r=n.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const l=a*s+o*s*r;for(let c=e.x0;c<=e.x1;c++){const f=l+c;n.cells[f]&&(i=!0,t=Math.imul(t^f+1,16777619))}}return{sig:t|0,hasCells:i}}function DT(n,e,t){const i=Ic(n,e),s=new Lt(i.faces,Nc),r=Js(i.edges,t),o=new Ai;o.add(s,r);const a=Hh(n,e);return o.visible=a.hasCells,{group:o,mesh:s,lines:r,bounds:e,sig:a.sig}}function Fh(n,e){const t=new Ai,i=PT(n.size).map(s=>{const r=DT(n,s,e);return t.add(r.group),r});return{group:t,chunks:i,rev:n.rev,grid:n}}function LT(n,e,t){Zo++,Li.push({label:n,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-t,t}),Li.length>300&&Li.shift()}function IT(n,e,t){const i=performance.now(),s=Ic(e,n.bounds);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Sc(n.lines,s.edges),LT(t,n.bounds,i)}function UT(n,e,t){if(!(n.rev===e.rev&&n.grid===e)){for(const i of n.chunks){const s=Hh(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(i.sig=s.sig,IT(i,e,t))}n.rev=e.rev,n.grid=e}}const Oh=V.mode==="tdm"?jl:$o,cs=ls(pe.hull,Oh),xn=ls(pe.turret,Oh);xn.group.position.set(pe.turretPivot.x,pe.turretPivot.y,pe.turretPivot.z);xn.group.rotation.order="YXZ";cs.group.add(xn.group);Ke.add(cs.group);let Zo=0;const Jl=new Map,Bh=n=>n==="depot"?CT:n==="scan"||n==="beacon"?wT:Nh;for(const n of V.structures){const e=Fh(n.grid,Bh(n.kind));e.group.position.set(n.x,0,n.z),Ke.add(e.group),Jl.set(n.id,e)}const Gh=new Jn({color:0,side:$t}),kc=st(1931834,1);let Ho=new Lt(new ot,Gh),Fo=Bt(new Float32Array(6),kc);Ho.frustumCulled=!1;Fo.frustumCulled=!1;Ke.add(Ho,Fo);let Nf=-1;const io=new Map,kf=st(3800939,1.4,{transparent:!0,opacity:.4}),Hf=st(16755251,2),zT=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),so=new Map,Ba=new Map,Ff=st(3800939,1.2,{transparent:!0,opacity:.6}),Of=st(3531007,1.5,{transparent:!0,opacity:.55}),Vh=st(16726831,3.6,{transparent:!0,opacity:.8}),Wh=new Jn({color:16726831,transparent:!0,opacity:.12,side:$t,depthWrite:!1,fog:!1}),Ql=Bt(new Float32Array(6),Vh),us=new Lt(new ot,Wh);us.frustumCulled=!1;Ke.add(Ql,us);let Bf="",Ga=0;const Xh=st(16758861,2,{transparent:!0,opacity:.85,fog:!1}),Yh=new Jn({color:16758861,transparent:!0,opacity:.02,side:$t,depthWrite:!1,fog:!1}),ec=Bt(new Float32Array(6),Xh),fs=new Lt(new ot,Yh);fs.frustumCulled=!1;Ke.add(ec,fs);let Gf="";const Vf=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},NT=st(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),kT=st(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),HT=st(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),FT=st(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of V.bases){const e=[];for(const r of n.stages){const o=r.radius;for(let a=0;a<48;a++){const l=a/48*Math.PI*2,c=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o,r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o)}}const t=n.stages[n.stages.length-1];e.push(t.x,.08,t.z,t.x,12,t.z),e.push(t.x-1,12,t.z,t.x+1,12,t.z),e.push(t.x,12,t.z-1,t.x,12,t.z+1),Ke.add(Bt(new Float32Array(e),n.team===0?NT:kT));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),Ke.add(Bt(new Float32Array(i),n.team===0?HT:FT))}let tn=0;const oi=new Float32Array(432),qh=st(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),Oo=Bt(oi,qh);Oo.visible=!1;Ke.add(Oo);let Va=0;const ro=new Map,oo=new Map,ao=new Map,OT=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let On=null;const BT=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),GT=st(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),ds=Bt(BT,GT);ds.visible=!1;Ke.add(ds);const VT=Di+fr,WT=340,XT=(()=>{const n=[],e=(t,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=(o+1)/r*Math.PI*2;n.push(t+Math.sin(a)*s,0,i+Math.cos(a)*s,t+Math.sin(l)*s,0,i+Math.cos(l)*s)}};e(0,0,VT,48);for(let t=0;t<4;t++){const i=t/4*Math.PI*2;e(Math.sin(i)*Di,Math.cos(i)*Di,fr,20)}return n.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(n)})(),Kh=st(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),hs=Bt(XT,Kh);hs.visible=!1;Ke.add(hs);const vn={x:0,y:0,has:!1,click:!1,cancel:!1};St.domElement.addEventListener("pointermove",n=>{vn.x=n.clientX/window.innerWidth*2-1,vn.y=-(n.clientY/window.innerHeight)*2+1,vn.has=!0});St.domElement.addEventListener("pointerdown",n=>{n.button===0&&(vn.click=!0)});window.addEventListener("keydown",n=>{n.code==="Escape"&&(vn.cancel=!0)});let Wa=!1;const Wf=new Qm,Xf=new Ue,YT=new ai(new H(0,1,0),0),Xa=new H;let dr=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(dr=!dr)});const Yf=new Float32Array(4096),Bo=Bt(new Float32Array(6),st(16729139,1,{transparent:!0,opacity:.7}));Bo.visible=!1;Ke.add(Bo);const $h=st(1931834,.9,{transparent:!0,opacity:.5}),Tt=new Float32Array(18),To=Bt(Tt,$h);Ke.add(To);const Rt=By();Rt.selfDestructButton.addEventListener("click",$y);let qf=-1e9;const ns=[];let Kf=!1;const is=[],$f=Math.ceil(Dy/1e3*60);function Zh(){if(!pe.alive)return null;const n=V.threats.get(0);if(!n||n.from===0)return null;const e=V.tick-n.tick;if(e<0||e>$f)return null;const t=V.lastHitSource.get(0);if(t!=="shell"&&t!=="missile"&&t!=="bomb")return null;const i=V.tanks.find(a=>a.id===n.from),s=V.awareness.get(0)?.get(n.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:zy(r-pe.x,o-pe.z,Uc(pe.heading,pe.turretYaw)),progress:e/$f}}const jh="vectorzone-scores";function qT(){try{return JSON.parse(localStorage.getItem(jh)??"[]")}catch{return[]}}function KT(){const n=yn[Ft.palette%yn.length],e=document.createElement("div");if(e.id="gameover",V.mode==="tdm"){const r=V.teamScores[0],o=V.teamScores[1],a=V.matchWinner!==null,l=a?V.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=qT();t.push({score:V.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem(jh,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=V.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(V.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===V.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code==="KeyR"&&V.phase==="over"&&location.reload()});function $T(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new ot;return e.setAttribute("position",new it(n,3)),e}const Jh=new xc(.28,1.4,4);Jh.rotateX(Math.PI/2);function ZT(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new Ym(n);return t.colorSpace=sn,t}const jT=new Td({map:ZT(),transparent:!0,fog:!1,depthWrite:!1,blending:ir});function JT(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new ot;return e.setAttribute("position",new it(n,3)),e}const Zf=new H(0,pe.turret.size.y*ye+.25,-.9),QT=new Ls().setFromAxisAngle(new H(0,1,0),Math.PI);Ky();const Xn=oT(Ke);let ss=Xn.makeGrid(yn[0].gridCenter,yn[0].grid);Ke.add(ss);const Et=new Zy(1024,!1);Ke.add(Et.object);let Ya=0;const wn=rT(St,Ke,Ze),Re={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},Eo=new Cy;let jf=Ft.map,Jf=Ft.mode,Qf=Ft.ability,Ii=!1;function Hc(n){if(n.map!==jf){jf=n.map,Mo(n),location.reload();return}if(n.mode!==Jf){Jf=n.mode,Mo(n),location.reload();return}if(n.ability!==Qf){Qf=n.ability,!Ii&&Es.includes(n.ability)&&V.abilities.set(0,bs(n.ability)),Mo(n);return}const e=yn[n.palette%yn.length];Ze.fov=n.fov,Ze.updateProjectionMatrix(),St.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),St.setSize(window.innerWidth,window.innerHeight),wn.resize(window.innerWidth,window.innerHeight),Fd(window.innerWidth,window.innerHeight),$o.color.setHex(e.world),Nh.color.setHex(e.world),kh.color.setHex(e.world),kc.color.setHex(e.rubble),$h.color.setHex(e.dim),Xn.mountainMat.color.setHex(e.dim),Xn.volcanoMat.color.setHex(e.dim),Xn.moonMat.color.setHex(e.moon),Ke.remove(ss),ss.geometry.dispose(),ss.material.dispose(),ss=Xn.makeGrid(e.gridCenter,e.grid),Ke.add(ss);const t=new qe(e.world);Re.tracer=[t.r*.7+.2,t.g*.7+.2,t.b*.7+.2],Re.spark=[t.r*.4,t.g*.9,t.b*.5],Re.hazard=e.hazard,Re.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const i=new qe(e.dim);Re.smoke=[i.r*.6,i.g*.6,i.b*.6],So.style.color=e.hud,So.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,wn.bloom.strength=n.bloom;const s=wn.crt.uniforms;s.uScan.value=.3*n.crt,s.uVignette.value=.6*n.crt,s.uBarrel.value=.06*n.crt,s.uPersist.value=n.safe?0:.55*n.crt,s.uRoll.value=n.safe?0:.15*n.crt,s.uSafe.value=n.safe?1:0,Nc.visible=!n.wireframe,Gh.visible=!n.wireframe,So.style.display=n.devMode?"":"none",dr=n.devMode}const jo=document.createElement("button");jo.id="options-toggle";jo.textContent="OPTIONS";const Qh=fT(Ft,yn.map(n=>n.label),Hc);jo.onclick=()=>Qh.classList.toggle("open");document.body.append(jo,Qh);Hc(Ft);let Go=!1,tc=!1;const ep="vectorzone-radar-range";let wi=Py;try{const n=Number(localStorage.getItem(ep));tr.some(e=>e===n)&&(wi=n)}catch{}function nc(n){const e=Ly(wi,n);if(e!==wi){wi=e;try{localStorage.setItem(ep,String(wi))}catch{}}}window.addEventListener("wheel",n=>{!Ii||n.ctrlKey||n.metaKey||n.deltaY===0||(n.preventDefault(),nc(n.deltaY<0))},{passive:!1});window.addEventListener("keydown",n=>{Ii&&(n.code==="BracketLeft"?nc(!1):n.code==="BracketRight"&&nc(!0))});window.addEventListener("keydown",n=>{n.code==="KeyC"&&(V.bomber?.playerControlled?tc=!tc:Go=!Go),!pe.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(Rn=pT(zh(V.tanks,0),Rn,n.code==="ArrowRight"?1:-1))});function qa(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;Et.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Re.scorch[0],Re.scorch[1],Re.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const bo={cam:null},tp=4e3,nr=[];function eE(n){nr.push(n),nr.length>tp&&nr.shift()}const tE={samples:nr,limit:tp,reset:()=>{nr.length=0}};window.__vz={world:V,renderer:St,debug:bo,perf:tE,hud:Rt,get radarRange(){return wi},get threatBearing(){return Zh()},get killfeed(){return is},get rebuildLog(){return Li},aa:Eo,camera:Ze,turretObj:xn.group,step:(n,e)=>{for(let t=0;t<e;t++)Ch(V,n)},get rebuilds(){return Zo},get spectatorId(){return Rn},get deathStage(){return et?.stage??null},get deathLabel(){return yo},post:wn,scene:Ke,command:Dh,sample:n=>{const t=St.getDrawingBufferSize(new Ue),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){wn.composer.renderToScreen=!1,wn.composer.render();const a=new Uint8Array(9216*4);return St.readRenderTargetPixels(wn.composer.readBuffer,i,s,96,96,a),wn.composer.renderToScreen=!0,ed(a,96)}const r=new on(t.x,t.y,{type:Tn});St.setRenderTarget(r),St.render(Ke,Ze);const o=new Uint8Array(9216*4);return St.readRenderTargetPixels(r,i,s,96,96,o),St.setRenderTarget(null),r.dispose(),ed(o,96)}};function ed(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,f=n[c]+n[c+1]+n[c+2];s[a]+=f,f>60&&(t++,i[0]+=n[c],i[1]+=n[c+1],i[2]+=n[c+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let $s=0,ic=performance.now(),Ka=0,lo=0,td=0;const np=dT(Ft,Hc,()=>{Ii=!0,$s=0,ic=performance.now(),np.remove()});document.body.append(np);function ip(n){requestAnimationFrame(ip);const e=performance.now(),t=Math.min((n-ic)/1e3,.25);ic=n,$s+=t;const i=Dh();Ii&&V.artilleryAim&&Wa&&(Xf.set(vn.x,vn.y),Wf.setFromCamera(Xf,Ze),Wf.ray.intersectPlane(YT,Xa)&&(i.artilleryAim={x:Xa.x,z:Xa.z}),vn.click&&(i.artilleryFire=!0),vn.cancel&&(i.artilleryCancel=!0));const s=[];let r=0,o=0;if(Ii&&V.phase!=="over")for(;$s>=In;){const g=performance.now();Ch(V,[i]),r+=performance.now()-g,s.push(...V.events),$s-=In,o++}else $s=0;(o>0||V.artilleryAim===null)&&(vn.click=!1,vn.cancel=!1);const a=performance.now();pe=V.tanks[0],pe.alive&&(et=null,yo=null),no(cs,pe.hull,"player-hull"),no(xn,pe.turret,"player-turret");const l=V.volcano.state,c=l==="erupt"?50:l==="rumble"?18:l==="cooldown"?10:3;for(Ya+=t;Ya>=1/c;){Ya-=1/c;const g=l==="erupt",U=g?45:l==="rumble"?28:12,F=g&&Math.random()<.4;Et.spawn(Xn.crater.x+(Math.random()-.5)*U,Xn.crater.y+(Math.random()-.5)*8,Xn.crater.z+(Math.random()-.5)*U,(Math.random()-.5)*(g?12:4)+(g?6:0),(g?16:6)+Math.random()*(g?14:5),(Math.random()-.5)*(g?12:4),(g?10:5)+Math.random()*(g?8:4),F?Re.hazard[0]:Re.smoke[0]*1.4,F?Re.hazard[1]:Re.smoke[1]*1.4,F?Re.hazard[2]:Re.smoke[2]*1.4,(g?12:l==="rumble"?6:2.5)+Math.random()*(g?18:5))}if(Xn.volcanoMat.color.setHex(l==="erupt"?16739115:l==="rumble"?9062944:yn[Ft.palette%yn.length].dim),Ii&&V.phase==="play")for(const g of Eo.update(t,Math.random,Uc(pe.heading,pe.turretYaw)))if(g.kind==="tracer")Et.spawn(g.pos[0],g.pos[1],g.pos[2],g.dir[0]*80,g.dir[1]*80,g.dir[2]*80,.18,Re.tracer[0],Re.tracer[1],Re.tracer[2],7);else{for(let U=0;U<10;U++){const F=Math.random()*Math.PI*2,Q=(Math.random()-.5)*2,de=Math.hypot(Math.sin(F),Q,Math.cos(F))||1;Et.spawn(g.pos[0],g.pos[1],g.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(F)/de,Q/de,Math.cos(F)/de)}for(let U=0;U<24;U++){const F=Math.random()*Math.PI*2,Q=(Math.random()-.5)*2,de=12+Math.random()*10;Et.spawn(g.pos[0],g.pos[1],g.pos[2],Math.sin(F)*de,Q*de,Math.cos(F)*de,1+Math.random()*.6,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.5+Math.random()*1.5)}}else Eo.clear();Et.update(t);const f=V.bomber?.playerControlled?V.bomber:null,u=f?f.pos[0]:pe.x,d=f?f.pos[2]:pe.z,p=f?260:200,_=f?300:220;cs.group.visible=pe.alive&&!V.bomber?.playerControlled;let x=0;for(const g of V.structures){let U=Jl.get(g.id);U||(U=Fh(g.grid,Bh(g.kind)),U.group.position.set(g.x,0,g.z),Ke.add(U.group),Jl.set(g.id,U)),UT(U,g.grid,`${g.kind}#${g.id}`),U.group.visible=Math.hypot(g.x-u,g.z-d)<p,U.group.visible&&x++}if(V.rubbleRev!==Nf){Nf=V.rubbleRev;const g=aT(V.rubble);Ho.geometry.dispose(),Fo.geometry.dispose(),Ho.geometry=g.faces,Sc(Fo,g.edges),Zo++}for(const g of V.chunks){let U=io.get(g.id);U||(U=Js(lT(g.cells),kc),io.set(g.id,U),Ke.add(U)),U.position.set(g.pos[0],g.pos[1],g.pos[2]),U.rotation.set(g.angle*.7,g.angle,0)}for(const[g,U]of io)V.chunks.some(F=>F.id===g)||(Ke.remove(U),U.geometry.dispose(),io.delete(g));for(const g of V.mines){let U=so.get(g.id);if(!U){const F=Bt(zT,g.armed?Hf:kf);Ke.add(F),U={lines:F,armed:g.armed},so.set(g.id,U)}U.armed!==g.armed&&(U.armed=g.armed,U.lines.material=g.armed?Hf:kf),U.lines.position.set(g.x,0,g.z),U.lines.visible=g.armed||Math.floor(V.tick/8)%2===0}for(const[g,U]of so)V.mines.some(F=>F.id===g)||(Ke.remove(U.lines),U.lines.geometry.dispose(),so.delete(g));for(const g of V.shells)Et.spawn(g.pos[0],g.pos[1],g.pos[2],g.dir[0]*60,g.dir[1]*60,g.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],2.5);for(const g of V.droneShots)Et.spawn(g.pos[0],g.pos[1],g.pos[2],g.dir[0]*45,g.dir[1]*45,g.dir[2]*45,.06,Re.hazard[0],Re.hazard[1],Re.hazard[2],2);for(const g of V.tanks){if(g.id===0)continue;let U=ro.get(g.id);if(!U){if(g.stationary){const F=st(g.team===0?3800939:16729139,2.4),Q=g.team===0?ET:bT,de=g.dormant?Q:F;U={hull:ls(g.hull,de),turret:ls(g.turret,de),turretMats:{active:F,dim:Q}}}else{const F=V.mode==="tdm"?g.team===0?jl:Uf:$o;U={hull:ls(g.hull,F),turret:ls(g.turret,F)}}U.turret.group.position.set(g.turretPivot.x,g.turretPivot.y,g.turretPivot.z),U.turret.group.rotation.order="YXZ",U.hull.group.add(U.turret.group),Ke.add(U.hull.group),ro.set(g.id,U)}if(no(U.hull,g.hull,`tank${g.id}-hull`),no(U.turret,g.turret,`tank${g.id}-turret`),U.turretMats){const F=!g.dormant&&g.warmupUntil!==void 0&&V.tick<g.warmupUntil,Q=Math.floor(V.tick/5)%2===0,de=g.dormant||F&&!Q?U.turretMats.dim:U.turretMats.active;U.hull.lines.material!==de&&(U.hull.lines.material=de,U.turret.lines.material=de)}U.hull.group.visible=g.alive&&Math.hypot(g.x-u,g.z-d)<_,U.hull.group.position.set(g.x,0,g.z),U.hull.group.rotation.y=g.heading,U.turret.group.rotation.y=g.turretYaw,U.turret.group.rotation.x=-g.gunPitch}for(const[g,U]of ro)V.tanks.some(F=>F.id===g)||(Ke.remove(U.hull.group),ro.delete(g));for(const g of V.missiles){let U=oo.get(g.id);if(!U){U=Js($T(),AT);const Q=new Lt(Jh,RT);Q.position.z=.25,U.add(Q);const de=new Bm(jT);de.scale.set(1.6,1.6,1.6),U.add(de),oo.set(g.id,U),Ke.add(U)}U.position.set(g.pos[0],g.pos[1],g.pos[2]),U.scale.setScalar(g.scale);const F=new H(g.dir[0],g.dir[1],g.dir[2]).normalize();U.quaternion.setFromUnitVectors(new H(0,0,1),F);for(let Q=0;Q<2;Q++){const de=(2.2+Q*.8)*g.scale;Et.spawn(g.pos[0]-F.x*de,g.pos[1]-F.y*de,g.pos[2]-F.z*de,-F.x*2+(Math.random()-.5),Math.random()-.5,-F.z*2+(Math.random()-.5),.45+Q*.15,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.3*g.scale,F.x,F.y,F.z)}}for(const[g,U]of oo)V.missiles.some(F=>F.id===g)||(Ke.remove(U),U.geometry.dispose(),oo.delete(g));for(const g of V.defenseShots)Et.spawn(g.pos[0],g.pos[1],g.pos[2],g.dir[0]*60,g.dir[1]*60,g.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],1.3);V.bomber?(On||(On=Js(JT(),kh),Ke.add(On)),On.position.set(V.bomber.pos[0],V.bomber.pos[1],V.bomber.pos[2]),On.rotation.y=Math.atan2(V.bomber.dir[0],V.bomber.dir[2])):On&&(Ke.remove(On),On.geometry.dispose(),On=null),V.bomber?.playerControlled&&V.bomberAim?(ds.visible=!0,ds.position.set(V.bomberAim.x,.1,V.bomberAim.z),ds.rotation.y=Math.atan2(V.bomber.dir[0],V.bomber.dir[2])):ds.visible=!1,V.artilleryAim?(hs.visible=!0,hs.position.set(V.artilleryAim.x,.15,V.artilleryAim.z),hs.rotation.y=n/4e3,Kh.opacity=.55+.45*(.5+.5*Math.sin(n/160))):hs.visible=!1;for(const g of V.drones){if(!g.active||!g.alive)continue;let U=ao.get(g.id);U||(U=Bt(OT,g.team===0?jl:Uf),Ke.add(U),ao.set(g.id,U)),U.position.set(g.x,g.y+Math.sin(n/180+g.id)*.25,g.z),U.rotation.y=Math.atan2(g.dirX,g.dirZ)}for(const[g,U]of ao){const F=V.drones.find(Q=>Q.id===g);F&&F.active&&F.alive||(Ke.remove(U),U.geometry.dispose(),ao.delete(g))}for(const g of V.telegraphs){const U=.5+.5*Math.sin(n/90),F=g.kind==="volcano"?32:g.kind==="artillery"?24:16;for(let Q=0;Q<F;Q++){const de=Q/F*Math.PI*2;Et.spawn(g.x+Math.sin(de)*g.radius,.05,g.z+Math.cos(de)*g.radius,0,0,0,.12,Re.hazard[0]*U,Re.hazard[1]*U,Re.hazard[2]*U,g.kind==="volcano"?1.2:g.kind==="artillery"?.9:.5,Math.cos(de),0,-Math.sin(de))}if(g.kind==="volcano"||g.kind==="meteor"||g.kind==="artillery"){const de=1-Math.max(0,g.impactTick-V.tick)/90,P=85*(1-de)*(1-de)+1;for(let Le=0;Le<7;Le++)Et.spawn(g.x+Math.sin(Le*.7+n/200)*.5,P+Le*1.4,g.z+Math.cos(Le*.7+n/200)*.5,-1.5,-22,-1.5,.25,Re.hazard[0],Re.hazard[1],Re.hazard[2],2.2)}}for(const g of V.fences){const U=Lo(V,g);let F=Ba.get(g.id);if(U&&!F){const Q=[],de=Math.hypot(g.bx-g.ax,g.bz-g.az),P=Math.max(2,Math.floor(de/.6));for(let Le=0;Le<=P;Le++){const Ee=Le/P,xe=g.ax+(g.bx-g.ax)*Ee,Se=g.az+(g.bz-g.az)*Ee;Q.push(xe,0,Se,xe,g.height,Se)}Q.push(g.ax,g.height,g.az,g.bx,g.height,g.bz),Q.push(g.ax,.05,g.az,g.bx,.05,g.bz),F=Bt(Q,g.kind==="gate"?Of:Ff),Ba.set(g.id,F),Ke.add(F)}else!U&&F&&(Ke.remove(F),F.geometry.dispose(),Ba.delete(g.id))}const m=.45+.25*Math.sin(n/180);Ff.opacity=m,Of.opacity=m;const h=V.stormUntil>V.tick;if(Oo.visible=h,h){let g=0;for(let U=0;U<3;U++)for(let F=0;F<24;F++){const Q=F/24*Math.PI*2,de=(F+1)/24*Math.PI*2,P=130+U*18+Math.sin(Q*3+n/400+U)*10,Le=130+U*18+Math.sin(de*3+n/400+U)*10;oi[g++]=Math.sin(Q)*520,oi[g++]=P,oi[g++]=Math.cos(Q)*520,oi[g++]=Math.sin(de)*520,oi[g++]=Le,oi[g++]=Math.cos(de)*520}Xs(Oo,oi),qh.opacity=.3+.25*Math.sin(n/300)}if(V.sky.meteors)for(Va+=t;Va>.35;){Va-=.35;const g=Math.random()*Math.PI*2;Et.spawn(Math.sin(g)*400,150+Math.random()*60,Math.cos(g)*400,-Math.sin(g)*60-20,-35,-Math.cos(g)*60,1.2,Re.tracer[0],Re.tracer[1],Re.tracer[2],6)}tn*=Math.exp(-t*6);const E=V.lavaPools.map(g=>`${g.x.toFixed(1)},${g.z.toFixed(1)},${g.markerRadius.toFixed(1)},${g.untilTick}`).join("|");if(E!==Bf){Bf=E;const g=[],U=[];for(const F of V.lavaPools){const Q=F.markerRadius;for(let de=0;de<32;de++){const P=de/32*Math.PI*2,Le=(de+1)/32*Math.PI*2;g.push(F.x+Math.sin(P)*Q,.07,F.z+Math.cos(P)*Q,F.x+Math.sin(Le)*Q,.07,F.z+Math.cos(Le)*Q),U.push(F.x,.03,F.z,F.x+Math.sin(P)*Q,.03,F.z+Math.cos(P)*Q,F.x+Math.sin(Le)*Q,.03,F.z+Math.cos(Le)*Q)}}Xs(Ql,g.length?g:new Float32Array(6)),Ql.visible=V.lavaPools.length>0,us.geometry.dispose(),us.geometry=new ot,us.geometry.setAttribute("position",new it(U,3)),us.visible=U.length>0}for(Vh.opacity=.65+.35*(.5+.5*Math.sin(n/180)),Wh.opacity=.1+.06*(.5+.5*Math.sin(n/180)),Ga+=t;Ga>.12&&V.lavaPools.length;){Ga-=.12;const g=V.lavaPools[Math.floor(Math.random()*V.lavaPools.length)];Et.spawn(g.x+(Math.random()-.5)*g.radius,.1,g.z+(Math.random()-.5)*g.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}const b=V.caltrops.map(g=>`${g.id}:${g.x.toFixed(1)}:${g.z.toFixed(1)}`).join("|");if(b!==Gf){Gf=b;const g=[],U=[];for(const F of V.caltrops){const Q=F.radius;for(let de=0;de<16;de+=2){const P=de/16*Math.PI*2,Le=(de+1)/16*Math.PI*2;g.push(F.x+Math.sin(P)*Q,.09,F.z+Math.cos(P)*Q,F.x+Math.sin(Le)*Q,.09,F.z+Math.cos(Le)*Q)}for(let de=0;de<16;de++){const P=de/16*Math.PI*2,Le=(de+1)/16*Math.PI*2;U.push(F.x,.03,F.z,F.x+Math.sin(P)*Q,.03,F.z+Math.cos(P)*Q,F.x+Math.sin(Le)*Q,.03,F.z+Math.cos(Le)*Q)}for(let de=0;de<24;de++){const P=Vf(F.id*31+de)*Math.PI*2,Le=Math.sqrt(Vf(F.id*57+de+7))*Q*.82,Ee=F.x+Math.sin(P)*Le,xe=F.z+Math.cos(P)*Le;g.push(Ee-.26,.16,xe,Ee+.26,.16,xe,Ee,.16,xe-.26,Ee,.16,xe+.26,Ee,.02,xe,Ee,.46,xe,Ee-.2,.04,xe,Ee+.2,.34,xe,Ee+.2,.04,xe,Ee-.2,.34,xe,Ee,.04,xe-.2,Ee,.34,xe+.2,Ee,.04,xe+.2,Ee,.34,xe-.2)}}Xs(ec,g.length?g:new Float32Array(6)),ec.visible=V.caltrops.length>0,fs.geometry.dispose(),fs.geometry=new ot,fs.geometry.setAttribute("position",new it(U,3)),fs.visible=U.length>0}if(Xh.opacity=.8+.2*(.5+.5*Math.sin(n/220)),Yh.opacity=.04+.03*(.5+.5*Math.sin(n/220)),Bo.visible=dr,dr){let g=0;const U=(...F)=>{for(const Q of F)Yf[g++]=Q};for(const F of V.tanks){const Q=V.brains.get(F.id);if(!(!Q||!F.alive)&&(Q.debug.intent&&U(F.x,1.4,F.z,Q.debug.intent[0],1.4,Q.debug.intent[2]),Q.aim)){const de=F.heading+F.turretYaw,P=Q.debug.err||.05;for(const Le of[-1,1])U(F.x,1.4,F.z,F.x+Math.sin(de+P*Le)*20,1.4,F.z+Math.cos(de+P*Le)*20)}}Xs(Bo,Yf.subarray(0,g))}for(const g of s){if(g.kind==="superSpawn")Rt.alert("SUPERTANK INBOUND");else if(g.kind==="bomberInbound")Rt.alert("BOMBER RUN");else if(g.kind==="volcanoRumble")Rt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(g.kind==="volcanoErupt")Rt.alert("ERUPTION");else if(g.kind==="matchEnd")Rt.alert("MATCH COMPLETE");else if(g.kind==="kill"&&g.what==="bomber")Rt.alert("BOMBER DOWN");else if(g.kind==="scanPing")g.owner===void 0?(Rt.alert("SCAN PING"),g.pos&&ns.push({x:g.pos[0],z:g.pos[2],born:n})):g.owner===0&&g.pos&&ns.push({x:g.pos[0],z:g.pos[2],born:n});else if(g.kind==="powerupEarned"){const U=g.powerup==="missile"?"MISSILE STRIKE [1]":g.powerup==="supertank"?"SUPERTANK [2]":g.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";Rt.alert(`${U} READY`)}else if(g.kind==="powerupUsed"&&g.powerup!=="artillery"){const U=g.powerup==="missile"?"MISSILE AWAY":g.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Rt.alert(U)}else g.kind==="baseCaptured"?Rt.alert(`${g.team===0?"GREEN":"RED"} CAPTURED THE ${g.baseTeam===0?"GREEN":"RED"} BASE`):g.kind==="baseStageCaptured"?Rt.alert(`${g.team===0?"GREEN":"RED"} TOOK ${g.baseTeam===0?"GREEN":"RED"} BASE STAGE ${g.stage}/${g.stages}`):g.kind==="droneLaunched"?Rt.alert(g.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):g.kind==="ionStorm"?Rt.alert("ION STORM — RADAR DOWN"):g.kind==="meteorInbound"?Rt.alert("METEOR INBOUND"):g.kind==="missileLock"||(g.kind==="selfDestructArmed"&&g.id===0?Rt.alert("SELF-DESTRUCT ARMED — 10s"):g.kind==="bombTelegraph"?qf=n:g.kind==="artilleryCalled"&&Rt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(g.kind==="fire"&&g.owner===0&&(tn=Math.min(.35,tn+.035)),g.kind==="explosion"){const U=Math.hypot(g.pos[0]-pe.x,g.pos[2]-pe.z);tn=Math.min(1,tn+gT(U,g.radius,g.source))}if(g.kind==="tankKilled"&&g.id===0&&(tn=Math.min(.8,tn+.3)),g.kind==="tankKilled"?g.id===0?(zf=g.by,et=yT(n,g.pos,g.by,V.bomber?.id??null),yo=`KILLED BY: ${ST({by:g.by,cause:g.cause,source:g.source,killerKind:g.by===null?void 0:V.brains.get(g.by)?.kind})}`,Rn=null,is.push({text:g.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":g.by===null?"THE ZONE KILLED YOU":"ENEMY KILLED YOU",born:n})):g.cause==="selfDestruct"?is.push({text:"ENEMY SELF-DESTRUCTED",born:n}):g.by===0&&is.push({text:`YOU KILLED ${V.brains.get(g.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n}):g.kind==="kill"&&g.by===0&&is.push({text:g.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n}),g.kind==="blockDestroyed"&&g.by!==0&&Math.hypot(g.pos[0]-pe.x,g.pos[2]-pe.z)<4&&(tn=Math.min(.5,tn+_T(Math.hypot(g.pos[0]-pe.x,g.pos[2]-pe.z)))),g.kind==="fire")for(let U=0;U<8;U++)Et.spawn(g.pos[0],g.pos[1],g.pos[2],g.dir[0]*12+(Math.random()-.5)*6,g.dir[1]*12+(Math.random()-.5)*6,g.dir[2]*12+(Math.random()-.5)*6,.15,Re.tracer[0],Re.tracer[1],Re.tracer[2],.6);else if(g.kind==="blockDestroyed")for(let U=0;U<6;U++)Et.spawn(g.pos[0],g.pos[1],g.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Re.spark[0],Re.spark[1],Re.spark[2],.4);else if(g.kind==="shellImpact"){qa(g.pos[0],g.pos[2],1.2);for(let U=0;U<10;U++)Et.spawn(g.pos[0],g.pos[1]+.1,g.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Re.spark[0],Re.spark[1],Re.spark[2],.4)}else if(g.kind==="explosion"){g.pos[1]<5&&qa(g.pos[0],g.pos[2],g.radius);for(let U=0;U<40;U++){const F=Math.random()*Math.PI*2,Q=4+Math.random()*8;Et.spawn(g.pos[0],g.pos[1]+.2,g.pos[2],Math.sin(F)*Q,Math.random()*9,Math.cos(F)*Q,.7,Re.hazard[0],Re.hazard[1],Re.hazard[2],.8)}}else if(g.kind==="tankKilled"){qa(g.pos[0],g.pos[2],2.5);for(let U=0;U<60;U++){const F=Math.random()*Math.PI*2,Q=3+Math.random()*10;Et.spawn(g.pos[0],g.pos[1],g.pos[2],Math.sin(F)*Q,Math.random()*12,Math.cos(F)*Q,1,Re.hazard[0],Re.hazard[1],Re.hazard[2],.9)}}}const M=pe.alive?[]:zh(V.tanks,0);if(!pe.alive&&et){const g=et.stage,U=et.killerId,F=U!==null&&(V.bomber?.alive===!0&&V.bomber.id===U||M.some(Q=>Q.id===U));et=TT(et,n,F),g==="explosion"&&et.stage==="killer"&&!et.focusPos&&(et={...et,focusPos:[Ze.position.x,Ze.position.y,Ze.position.z]})}const A=!et||et.stage==="spectator";pe.alive?Rn=null:A&&M.length&&(Rn===null?Rn=M.find(g=>g.id===zf)?.id??M[0].id:M.some(g=>g.id===Rn)||(Rn=M[0].id));const R=A?M.find(g=>g.id===Rn)??null:null;V.phase==="over"&&!Kf&&A&&(Kf=!0,KT()),cs.group.position.set(pe.x,0,pe.z),cs.group.rotation.y=pe.heading,xn.group.position.set(pe.turretPivot.x,pe.turretPivot.y,pe.turretPivot.z),xn.group.rotation.y=pe.turretYaw,xn.group.rotation.x=-pe.gunPitch;const L=V.artilleryAim!==null||V.tick<V.artilleryWatchUntil;if(If.near=L?300:60,If.far=L?900:260,Wa=!1,bo.cam)Ze.position.set(...bo.cam.p),Ze.lookAt(...bo.cam.l);else if(L)Wa=!0,Ze.position.set(0,WT,.01),Ze.lookAt(0,0,0);else if(et?.stage==="explosion"){const U=(n-et.startedAt)/1e3*.25;Ze.position.set(et.pos[0]+Math.sin(U)*7,et.pos[1]+3.5,et.pos[2]+Math.cos(U)*7),Ze.lookAt(et.pos[0],et.pos[1],et.pos[2])}else if(et?.stage==="killer"){et.focusPos&&Ze.position.set(...et.focusPos);const g=et.killerId,U=V.bomber?.alive&&V.bomber.id===g?V.bomber:null,F=V.tanks.find(Q=>Q.alive&&Q.id===g);U?Ze.lookAt(U.pos[0],U.pos[1],U.pos[2]):F?Ze.lookAt(F.x,1.2,F.z):Ze.lookAt(et.pos[0],et.pos[1],et.pos[2])}else if(!pe.alive&&R)Ze.position.set(R.x-Math.sin(R.heading)*12,6.5,R.z-Math.cos(R.heading)*12),Ze.lookAt(R.x,1.2,R.z);else if(!pe.alive)Ze.position.set(pe.x+6,4,pe.z+6),Ze.lookAt(pe.x,1,pe.z);else if(V.bomber?.playerControlled){const g=V.bomber;tc&&V.bomberAim?(Ze.position.set(g.pos[0]-g.dir[0]*1.5,g.pos[1]-4,g.pos[2]-g.dir[2]*1.5),Ze.lookAt(V.bomberAim.x,.3,V.bomberAim.z)):(Ze.position.set(g.pos[0]-g.dir[0]*18,g.pos[1]+6,g.pos[2]-g.dir[2]*18),Ze.lookAt(g.pos[0]+g.dir[0]*20,g.pos[1]-2,g.pos[2]+g.dir[2]*20))}else Go?(Ze.position.set(pe.x-Math.sin(pe.heading)*12,6.5,pe.z-Math.cos(pe.heading)*12),Ze.lookAt(pe.x,1.2,pe.z)):(Zf.set(0,pe.turret.size.y*ye+.25,-.9),xn.group.updateWorldMatrix(!0,!1),Ze.position.copy(Zf).applyMatrix4(xn.group.matrixWorld),Ze.quaternion.setFromRotationMatrix(xn.group.matrixWorld).multiply(QT));Ft.shake&&tn>.001&&et?.stage!=="killer"&&(Ze.position.x+=(Math.random()-.5)*tn,Ze.position.y+=(Math.random()-.5)*tn,Ze.position.z+=(Math.random()-.5)*tn);const z=performance.now()-a;St.info.reset();const T=performance.now();wn.render(n/1e3);const S=performance.now()-T,w=St.info.render.calls,N=St.info.render.triangles,Y=performance.now();if(pe.alive){const g=$d(pe),U=Ko(pe,[0,ye,pe.turret.size.z/2*ye+.15]),F=lS(V,U,g,400,0);Tt[0]=U[0],Tt[1]=U[1],Tt[2]=U[2],Tt[3]=F.pos[0],Tt[4]=F.pos[1],Tt[5]=F.pos[2];const Q=.5;Tt[6]=F.pos[0]-Q,Tt[7]=F.pos[1],Tt[8]=F.pos[2],Tt[9]=F.pos[0]+Q,Tt[10]=F.pos[1],Tt[11]=F.pos[2],Tt[12]=F.pos[0],Tt[13]=F.pos[1],Tt[14]=F.pos[2]-Q,Tt[15]=F.pos[0],Tt[16]=F.pos[1],Tt[17]=F.pos[2]+Q,Xs(To,Tt),To.visible=!0}else To.visible=!1;const $=performance.now()-Y,D=performance.now(),I=new Set,X=new Map,G=new Map;for(const g of V.tanks)X.set(g.id,g.heading),G.set(g.id,g.turretYaw),V.brains.get(g.id)?.kind==="super"&&I.add(g.id);const ie=V.structures.filter(g=>(g.kind==="scan"||g.kind==="beacon"&&g.owner===0)&&g.grid.cells.some(U=>U)).map(g=>({x:g.x,z:g.z}));for(;ns.length&&n-ns[0].born>=1200;)ns.shift();const le=ns.map(g=>({x:g.x,z:g.z,progress:Uy(n,g.born)})).filter(g=>g.progress!==null),he=V.abilities.get(0),ke=V.bases.find(g=>g.team===0),je=V.mode==="tdm"&&pe.alive&&ke!==void 0&&Math.hypot(pe.x-ke.repairX,pe.z-ke.repairZ)<=ke.repairRadius,Je=V.mode==="tdm"?V.tanks.filter(g=>g.id!==0&&g.alive&&g.team===0).map(g=>({id:g.id,x:g.x,z:g.z,heading:g.heading,turretYaw:g.turretYaw,super:V.brains.get(g.id)?.kind==="super"})):[],Ge=he?yc.find(g=>g.id===he.id):void 0,j=he&&Ge&&Es.includes(he.id)?{code:Ge.code,charges:he.charges,cooldownFrac:he.cooldownUntil<=V.tick?1:1-(he.cooldownUntil-V.tick)/Math.max(1,uM(he.id))}:null;Rt.draw({tick:V.tick,heading:pe.heading,turretYaw:pe.turretYaw,x:pe.x,z:pe.z,radarRange:wi,known:V.awareness.get(0),tankHeadings:X,tankTurrets:G,missiles:V.missiles.map(g=>({id:g.id,x:g.pos[0],z:g.pos[2],heading:Math.atan2(g.dir[0],g.dir[2]),targeted:g.targetId===0,scale:g.scale,mode:g.mode,owner:g.owner})),missileLocks:V.missiles.filter(g=>g.alive&&g.targetId===0).length,pointDefense:pe.pointDefense===!0,scanners:ie,scanPulses:le,bomber:V.bomber?{x:V.bomber.pos[0],z:V.bomber.pos[2],heading:Math.atan2(V.bomber.dir[0],V.bomber.dir[2])}:null,bomberBlip:V.bomber?.playerControlled===!0||n-qf<3e3,superIds:I,storm:V.stormUntil>V.tick,score:V.score,lives:V.lives,mode:V.mode,teamScores:V.teamScores,allies:Je,bases:V.bases.flatMap(g=>g.stages.map(U=>({team:g.team,x:U.x,z:U.z,radius:U.radius}))),captures:V.captures,repairing:je,cooldownFrac:1-Math.min(1,pe.cooldown/(Qd*pe.stats.fireRateMul)),secondsLeft:Math.max(0,(Rs-V.tick)/60),palette:yn[Ft.palette%yn.length],alive:pe.alive,status:hT(pe),killfeed:is,threatBearing:Zh(),elevation:pe.gunPitch,selfDestructSeconds:pe.selfDestructTick===null?null:Math.max(0,(pe.selfDestructTick-V.tick)/60),spectator:R?{label:mT(R,V.brains.get(R.id)?.kind),secondsLeft:Math.max(0,(V.respawnTick-V.tick)/60)}:null,deathcam:et&&et.stage!=="spectator"?yo:null,respawnReady:A&&!pe.alive&&V.respawnTick>0&&V.tick>=V.respawnTick,ability:j,mineBlips:V.mines.filter(g=>g.owner===0).map(g=>({x:g.x,z:g.z,armed:g.armed})),caltropBlips:V.caltrops.filter(g=>g.owner===0).map(g=>({x:g.x,z:g.z})),shieldLines:V.fences.filter(g=>g.owner===0&&Lo(V,g)).map(g=>({ax:g.ax,az:g.az,bx:g.bx,bz:g.bz})),streak:V.playerStreak,powerups:V.powerups,artilleryAim:V.artilleryAim!==null,bomberRun:V.bomber?.playerControlled===!0,bomberSecondsLeft:V.bomber?.playerControlled===!0?Math.max(0,((V.bomber.runUntilTick??V.tick)-V.tick)/60):null,now:n});const te=performance.now()-D;eE({t:n,total:performance.now()-e,sim:r,sync:z,render:S,trace:$,hud:te,calls:w,tris:N,structs:V.structures.length,visibleStructs:x,tanks:V.tanks.length,shells:V.shells.length,drones:V.drones.filter(g=>g.alive&&g.active).length,x:pe.x,z:pe.z,tick:V.tick}),Ka++,lo+=t,lo>=.5&&(td=Math.round(Ka/lo),Ka=0,lo=0),So.textContent=`FPS ${td} · calls ${St.info.render.calls} · tick ${V.tick} · v ${pe.speed.toFixed(1)} m/s · aa ${Eo.activeCount} · ${Ft.mode}/${Ft.ability} · ${Go?"chase":"scope"} [C]`}requestAnimationFrame(ip);window.addEventListener("resize",()=>{Ze.aspect=window.innerWidth/window.innerHeight,Ze.updateProjectionMatrix(),St.setSize(window.innerWidth,window.innerHeight),wn.resize(window.innerWidth,window.innerHeight),Fd(window.innerWidth,window.innerHeight)});
