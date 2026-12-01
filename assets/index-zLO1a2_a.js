(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ul="180",oh=0,xc=1,ah=2,dd=1,lh=2,Hn=3,ai=0,$t=1,Kt=2,Vn=0,is=1,qs=2,vc=3,Sc=4,ch=5,vi=100,uh=101,dh=102,fh=103,hh=104,ph=200,mh=201,gh=202,_h=203,La=204,Ua=205,xh=206,vh=207,Sh=208,Mh=209,yh=210,Th=211,Eh=212,bh=213,Ah=214,Na=0,Fa=1,ka=2,ls=3,za=4,Ha=5,Oa=6,Ba=7,fd=0,Rh=1,Ch=2,oi=0,wh=1,Ph=2,Dh=3,Ih=4,Lh=5,Uh=6,Nh=7,hd=300,cs=301,us=302,Ga=303,Va=304,Ro=306,Wa=1e3,Mi=1001,Xa=1002,rn=1003,Fh=1004,lr=1005,Cn=1006,Oo=1007,yi=1008,Mn=1009,pd=1010,md=1011,Ks=1012,Nl=1013,Ei=1014,Bn=1015,Wn=1016,Fl=1017,kl=1018,$s=1020,gd=35902,_d=35899,xd=1021,vd=1022,vn=1023,Zs=1026,js=1027,Sd=1028,zl=1029,Md=1030,Hl=1031,Ol=1033,jr=33776,Jr=33777,Qr=33778,eo=33779,Ya=35840,qa=35841,Ka=35842,$a=35843,Za=36196,ja=37492,Ja=37496,Qa=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,ul=37819,dl=37820,fl=37821,hl=36492,pl=36494,ml=36495,gl=36283,_l=36284,xl=36285,vl=36286,kh=3200,zh=3201,Hh=0,Oh=1,ri="",sn="srgb",ds="srgb-linear",ho="linear",it="srgb",Ai=7680,Mc=519,Bh=512,Gh=513,Vh=514,yd=515,Wh=516,Xh=517,Yh=518,qh=519,Sl=35044,yc=35048,Tc="300 es",wn=2e3,po=2001;class vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const Bs=Math.PI/180,Js=180/Math.PI;function Xn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function ke(n,e,t){return Math.max(e,Math.min(t,n))}function Bl(n,e){return(n%e+e)%e}function Kh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $h(n,e,t){return n!==e?(t-n)/(e-n):0}function Gs(n,e,t){return(1-t)*n+t*e}function Zh(n,e,t,i){return Gs(n,e,1-Math.exp(-t*i))}function jh(n,e=1){return e-Math.abs(Bl(n,e*2)-e)}function Jh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ep(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tp(n,e){return n+Math.random()*(e-n)}function np(n){return n*(.5-Math.random())}function ip(n){n!==void 0&&(Ec=n);let e=Ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sp(n){return n*Bs}function rp(n){return n*Js}function op(n){return(n&n-1)===0&&n!==0}function ap(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cp(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),m=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function et(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const up={DEG2RAD:Bs,RAD2DEG:Js,generateUUID:Xn,clamp:ke,euclideanModulo:Bl,mapLinear:Kh,inverseLerp:$h,lerp:Gs,damp:Zh,pingpong:jh,smoothstep:Jh,smootherstep:Qh,randInt:ep,randFloat:tp,randFloatSpread:np,seededRandom:ip,degToRad:sp,radToDeg:rp,isPowerOfTwo:op,ceilPowerOfTwo:ap,floorPowerOfTwo:lp,setQuaternionFromProperEuler:cp,normalize:et,denormalize:xn};class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ss{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3];const h=r[o+0],m=r[o+1],x=r[o+2],M=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=M;return}if(d!==M||l!==h||c!==m||u!==x){let g=1-a;const p=l*h+c*m+u*x+d*M,w=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){const D=Math.sqrt(R),P=Math.atan2(D,p*w);g=Math.sin(g*P)/D,a=Math.sin(a*P)/D}const b=a*w;if(l=l*g+h*b,c=c*g+m*b,u=u*g+x*b,d=d*g+M*b,g===1-a){const D=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=D,c*=D,u*=D,d*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*d+l*m-c*h,e[t+1]=l*x+u*h+c*d-a*m,e[t+2]=c*x+u*m+a*h-l*d,e[t+3]=u*x-a*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"YXZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"ZXY":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"ZYX":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"YZX":this._x=h*u*d+c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d-h*m*x;break;case"XZY":this._x=h*u*d-c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d+h*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>d){const m=2*Math.sqrt(1+i-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-i-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bo=new N,bc=new Ss;class He{constructor(e,t,i,s,r,o,a,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],m=i[5],x=i[8],M=s[0],g=s[3],p=s[6],w=s[1],R=s[4],b=s[7],D=s[2],P=s[5],f=s[8];return r[0]=o*M+a*w+l*D,r[3]=o*g+a*R+l*P,r[6]=o*p+a*b+l*f,r[1]=c*M+u*w+d*D,r[4]=c*g+u*R+d*P,r[7]=c*p+u*b+d*f,r[2]=h*M+m*w+x*D,r[5]=h*g+m*R+x*P,r[8]=h*p+m*b+x*f,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,m=c*r-o*l,x=t*d+i*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=d*M,e[1]=(s*c-u*i)*M,e[2]=(a*i-s*o)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=m*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Go.makeScale(e,t)),this}rotate(e){return this.premultiply(Go.makeRotation(-e)),this}translate(e,t){return this.premultiply(Go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Go=new He;function Td(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dp(){const n=mo("canvas");return n.style.display="block",n}const Ac={};function Qs(n){n in Ac||(Ac[n]=!0,console.warn(n))}function fp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Rc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){const n={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ds]:{primaries:e,whitePoint:i,transfer:ho,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}const Ze=hp();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ri;class pp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ri===void 0&&(Ri=mo("canvas")),Ri.width=e.width,Ri.height=e.height;const s=Ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ri}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yn(t[i]/255)*255):t[i]=Yn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mp=0;class Gl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vo(s[o].image)):r.push(Vo(s[o]))}else r=Vo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Vo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gp=0;const Wo=new N;class kt extends vs{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,i=Mi,s=Mi,r=Cn,o=yi,a=vn,l=Mn,c=kt.DEFAULT_ANISOTROPY,u=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Xn(),this.name="",this.source=new Gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=hd;kt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,i=0,s=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],x=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(x+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,b=(m+1)/2,D=(p+1)/2,P=(u+h)/4,f=(d+M)/4,T=(x+g)/4;return R>b&&R>D?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=P/i,r=f/i):b>D?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=P/s,r=T/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=f/r,s=T/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-x)*(g-x)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-x)/w,this.y=(d-M)/w,this.z=(h-u)/w,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _p extends vs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new kt(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends _p{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ed extends kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xp extends kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),ur.subVectors(this.max,bs),Ci.subVectors(e.a,bs),wi.subVectors(e.b,bs),Pi.subVectors(e.c,bs),Zn.subVectors(wi,Ci),jn.subVectors(Pi,wi),di.subVectors(Ci,Pi);let t=[0,-Zn.z,Zn.y,0,-jn.z,jn.y,0,-di.z,di.y,Zn.z,0,-Zn.x,jn.z,0,-jn.x,di.z,0,-di.x,-Zn.y,Zn.x,0,-jn.y,jn.x,0,-di.y,di.x,0];return!Xo(t,Ci,wi,Pi,ur)||(t=[1,0,0,0,1,0,0,0,1],!Xo(t,Ci,wi,Pi,ur))?!1:(dr.crossVectors(Zn,jn),t=[dr.x,dr.y,dr.z],Xo(t,Ci,wi,Pi,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ln=[new N,new N,new N,new N,new N,new N,new N,new N],pn=new N,cr=new li,Ci=new N,wi=new N,Pi=new N,Zn=new N,jn=new N,di=new N,bs=new N,ur=new N,dr=new N,fi=new N;function Xo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fi.fromArray(n,r);const a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=e.dot(fi),c=t.dot(fi),u=i.dot(fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const vp=new li,As=new N,Yo=new N;class Ms{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):vp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);const t=As.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(As,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(Yo)),this.expandByPoint(As.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Un=new N,qo=new N,fr=new N,Jn=new N,Ko=new N,hr=new N,$o=new N;class bd{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qo.copy(e).add(t).multiplyScalar(.5),fr.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(qo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(fr),a=Jn.dot(this.direction),l=-Jn.dot(fr),c=Jn.lengthSq(),u=Math.abs(1-o*o);let d,h,m,x;if(u>0)if(d=o*l-a,h=o*a-l,x=r*u,d>=0)if(h>=-x)if(h<=x){const M=1/u;d*=M,h*=M,m=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qo).addScaledVector(fr,h),m}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const i=Un.dot(this.direction),s=Un.dot(Un)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,i,s,r){Ko.subVectors(t,e),hr.subVectors(i,e),$o.crossVectors(Ko,hr);let o=this.direction.dot($o),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);const l=a*this.direction.dot(hr.crossVectors(Jn,hr));if(l<0)return null;const c=a*this.direction.dot(Ko.cross(Jn));if(c<0||l+c>o)return null;const u=-a*Jn.dot($o);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,i,s,r,o,a,l,c,u,d,h,m,x,M,g){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,m,x,M,g)}set(e,t,i,s,r,o,a,l,c,u,d,h,m,x,M,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=m,p[7]=x,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),o=1/Di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=o*u,m=o*d,x=a*u,M=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+x*c,t[5]=h-M*c,t[9]=-a*l,t[2]=M-h*c,t[6]=x+m*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,m=l*d,x=c*u,M=c*d;t[0]=h+M*a,t[4]=x*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=M+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,m=l*d,x=c*u,M=c*d;t[0]=h-M*a,t[4]=-o*d,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=M-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,m=o*d,x=a*u,M=a*d;t[0]=l*u,t[4]=x*c-m,t[8]=h*c+M,t[1]=l*d,t[5]=M*c+h,t[9]=m*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*c,x=a*l,M=a*c;t[0]=l*u,t[4]=M-h*d,t[8]=x*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*d+x,t[10]=h-M*d}else if(e.order==="XZY"){const h=o*l,m=o*c,x=a*l,M=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+M,t[5]=o*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=a*u,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,Mp)}lookAt(e,t,i){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Qn.crossVectors(i,Qt),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Qn.crossVectors(i,Qt)),Qn.normalize(),pr.crossVectors(Qt,Qn),s[0]=Qn.x,s[4]=pr.x,s[8]=Qt.x,s[1]=Qn.y,s[5]=pr.y,s[9]=Qt.y,s[2]=Qn.z,s[6]=pr.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],m=i[13],x=i[2],M=i[6],g=i[10],p=i[14],w=i[3],R=i[7],b=i[11],D=i[15],P=s[0],f=s[4],T=s[8],_=s[12],v=s[1],S=s[5],A=s[9],L=s[13],z=s[2],O=s[6],X=s[10],Z=s[14],W=s[3],oe=s[7],de=s[11],Se=s[15];return r[0]=o*P+a*v+l*z+c*W,r[4]=o*f+a*S+l*O+c*oe,r[8]=o*T+a*A+l*X+c*de,r[12]=o*_+a*L+l*Z+c*Se,r[1]=u*P+d*v+h*z+m*W,r[5]=u*f+d*S+h*O+m*oe,r[9]=u*T+d*A+h*X+m*de,r[13]=u*_+d*L+h*Z+m*Se,r[2]=x*P+M*v+g*z+p*W,r[6]=x*f+M*S+g*O+p*oe,r[10]=x*T+M*A+g*X+p*de,r[14]=x*_+M*L+g*Z+p*Se,r[3]=w*P+R*v+b*z+D*W,r[7]=w*f+R*S+b*O+D*oe,r[11]=w*T+R*A+b*X+D*de,r[15]=w*_+R*L+b*Z+D*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],x=e[3],M=e[7],g=e[11],p=e[15];return x*(+r*l*d-s*c*d-r*a*h+i*c*h+s*a*m-i*l*m)+M*(+t*l*m-t*c*h+r*o*h-s*o*m+s*c*u-r*l*u)+g*(+t*c*d-t*a*m-r*o*d+i*o*m+r*a*u-i*c*u)+p*(-s*a*u-t*l*d+t*a*h+s*o*d-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],x=e[12],M=e[13],g=e[14],p=e[15],w=d*g*c-M*h*c+M*l*m-a*g*m-d*l*p+a*h*p,R=x*h*c-u*g*c-x*l*m+o*g*m+u*l*p-o*h*p,b=u*M*c-x*d*c+x*a*m-o*M*m-u*a*p+o*d*p,D=x*d*l-u*M*l-x*a*h+o*M*h+u*a*g-o*d*g,P=t*w+i*R+s*b+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const f=1/P;return e[0]=w*f,e[1]=(M*h*r-d*g*r-M*s*m+i*g*m+d*s*p-i*h*p)*f,e[2]=(a*g*r-M*l*r+M*s*c-i*g*c-a*s*p+i*l*p)*f,e[3]=(d*l*r-a*h*r-d*s*c+i*h*c+a*s*m-i*l*m)*f,e[4]=R*f,e[5]=(u*g*r-x*h*r+x*s*m-t*g*m-u*s*p+t*h*p)*f,e[6]=(x*l*r-o*g*r-x*s*c+t*g*c+o*s*p-t*l*p)*f,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*m+t*l*m)*f,e[8]=b*f,e[9]=(x*d*r-u*M*r-x*i*m+t*M*m+u*i*p-t*d*p)*f,e[10]=(o*M*r-x*a*r+x*i*c-t*M*c-o*i*p+t*a*p)*f,e[11]=(u*a*r-o*d*r-u*i*c+t*d*c+o*i*m-t*a*m)*f,e[12]=D*f,e[13]=(u*M*s-x*d*s+x*i*h-t*M*h-u*i*g+t*d*g)*f,e[14]=(x*a*s-o*M*s-x*i*l+t*M*l+o*i*g-t*a*g)*f,e[15]=(o*d*s-u*a*s+u*i*l-t*d*l-o*i*h+t*a*h)*f,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,m=r*u,x=r*d,M=o*u,g=o*d,p=a*d,w=l*c,R=l*u,b=l*d,D=i.x,P=i.y,f=i.z;return s[0]=(1-(M+p))*D,s[1]=(m+b)*D,s[2]=(x-R)*D,s[3]=0,s[4]=(m-b)*P,s[5]=(1-(h+p))*P,s[6]=(g+w)*P,s[7]=0,s[8]=(x+R)*f,s[9]=(g-w)*f,s[10]=(1-(h+M))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);const c=1/r,u=1/o,d=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,t.setFromRotationMatrix(mn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=wn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s);let x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===wn)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===po)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=wn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s);let x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===wn)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===po)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Di=new N,mn=new gt,Sp=new N(0,0,0),Mp=new N(1,1,1),Qn=new N,pr=new N,Qt=new N,wc=new gt,Pc=new Ss;class Kn{constructor(e=0,t=0,i=0,s=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class Ad{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yp=0;const Dc=new N,Ii=new Ss,Nn=new gt,mr=new N,Rs=new N,Tp=new N,Ep=new Ss,Ic=new N(1,0,0),Lc=new N(0,1,0),Uc=new N(0,0,1),Nc={type:"added"},bp={type:"removed"},Li={type:"childadded",child:null},Zo={type:"childremoved",child:null};class Wt extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new N,t=new Kn,i=new Ss,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new He}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ad,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(Ic,e)}rotateY(e){return this.rotateOnAxis(Lc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ic,e)}translateY(e){return this.translateOnAxis(Lc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mr.copy(e):mr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Rs,mr,this.up):Nn.lookAt(mr,Rs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),Li.child=e,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),Li.child=e,this.dispatchEvent(Li),Li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Wt.DEFAULT_UP=new N(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new N,Fn=new N,jo=new N,kn=new N,Ui=new N,Ni=new N,Fc=new N,Jo=new N,Qo=new N,ea=new N,ta=new at,na=new at,ia=new at;class hn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gn.subVectors(s,t),Fn.subVectors(i,t),jo.subVectors(e,t);const o=gn.dot(gn),a=gn.dot(Fn),l=gn.dot(jo),c=Fn.dot(Fn),u=Fn.dot(jo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,m=(c*l-a*u)*h,x=(o*u-a*l)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(o,kn.y),l.addScaledVector(a,kn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ta.setScalar(0),na.setScalar(0),ia.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,i),ia.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ta,r.x),o.addScaledVector(na,r.y),o.addScaledVector(ia,r.z),o}static isFrontFacing(e,t,i,s){return gn.subVectors(i,t),Fn.subVectors(e,t),gn.cross(Fn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),gn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return hn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,i),Ni.subVectors(r,i),Jo.subVectors(e,i);const l=Ui.dot(Jo),c=Ni.dot(Jo);if(l<=0&&c<=0)return t.copy(i);Qo.subVectors(e,s);const u=Ui.dot(Qo),d=Ni.dot(Qo);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ui,o);ea.subVectors(e,r);const m=Ui.dot(ea),x=Ni.dot(ea);if(x>=0&&m<=x)return t.copy(r);const M=m*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Ni,a);const g=u*x-m*d;if(g<=0&&d-u>=0&&m-x>=0)return Fc.subVectors(r,s),a=(d-u)/(d-u+(m-x)),t.copy(s).addScaledVector(Fc,a);const p=1/(g+M+h);return o=M*p,a=h*p,t.copy(i).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},gr={h:0,s:0,l:0};function sa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=Bl(e,1),t=ke(t,0,1),i=ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=sa(o,r,e+1/3),this.g=sa(o,r,e),this.b=sa(o,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){const i=Rd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Ze.workingToColorSpace(Ft.copy(this),e),Math.round(ke(Ft.r*255,0,255))*65536+Math.round(ke(Ft.g*255,0,255))*256+Math.round(ke(Ft.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ft.copy(this),t);const i=Ft.r,s=Ft.g,r=Ft.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=sn){Ze.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,i=Ft.g,s=Ft.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(gr);const i=Gs(ei.h,gr.h,t),s=Gs(ei.s,gr.s,t),r=Gs(ei.l,gr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Ge;Ge.NAMES=Rd;let Ap=0;class ys extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=is,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Ua,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Ua&&(i.blendDst=this.blendDst),this.blendEquation!==vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class $n extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new N,_r=new Re;let Rp=0;class an{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sl,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),s=et(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),s=et(s,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sl&&(e.usage=this.usage),e}}class Cd extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wd extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qe extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Cp=0;const un=new gt,ra=new Wt,Fi=new N,en=new li,Cs=new li,At=new N;class tt extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Td(e)?wd:Cd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return ra.lookAt(e),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(en.min,Cs.min),en.expandByPoint(At),At.addVectors(en.max,Cs.max),en.expandByPoint(At)):(en.expandByPoint(Cs.min),en.expandByPoint(Cs.max))}en.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)At.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(At));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)At.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(e,c),At.add(Fi)),s=Math.max(s,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new N,l[T]=new N;const c=new N,u=new N,d=new N,h=new Re,m=new Re,x=new Re,M=new N,g=new N;function p(T,_,v){c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,_),d.fromBufferAttribute(i,v),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,_),x.fromBufferAttribute(r,v),u.sub(c),d.sub(c),m.sub(h),x.sub(h);const S=1/(m.x*x.y-x.x*m.y);isFinite(S)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(S),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(S),a[T].add(M),a[_].add(M),a[v].add(M),l[T].add(g),l[_].add(g),l[v].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,_=w.length;T<_;++T){const v=w[T],S=v.start,A=v.count;for(let L=S,z=S+A;L<z;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const R=new N,b=new N,D=new N,P=new N;function f(T){D.fromBufferAttribute(s,T),P.copy(D);const _=a[T];R.copy(_),R.sub(D.multiplyScalar(D.dot(_))).normalize(),b.crossVectors(P,_);const S=b.dot(l[T])<0?-1:1;o.setXYZW(T,R.x,R.y,R.z,S)}for(let T=0,_=w.length;T<_;++T){const v=w[T],S=v.start,A=v.count;for(let L=S,z=S+A;L<z;L+=3)f(e.getX(L+0)),f(e.getX(L+1)),f(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let m=0,x=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*u;for(let p=0;p<u;p++)h[x++]=c[m++]}return new an(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kc=new gt,hi=new bd,xr=new Ms,zc=new N,vr=new N,Sr=new N,Mr=new N,oa=new N,yr=new N,Hc=new N,Tr=new N;class It extends Wt{constructor(e=new tt,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(oa.fromBufferAttribute(d,e),o?yr.addScaledVector(oa,u):yr.addScaledVector(oa.sub(t),u))}t.add(yr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(xr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(xr,zc)===null||hi.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(kc.copy(r).invert(),hi.copy(e.ray).applyMatrix4(kc),!(i.boundingBox!==null&&hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const g=h[x],p=o[g.materialIndex],w=Math.max(g.start,m.start),R=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let b=w,D=R;b<D;b+=3){const P=a.getX(b),f=a.getX(b+1),T=a.getX(b+2);s=Er(this,p,e,i,c,u,d,P,f,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const w=a.getX(g),R=a.getX(g+1),b=a.getX(g+2);s=Er(this,o,e,i,c,u,d,w,R,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const g=h[x],p=o[g.materialIndex],w=Math.max(g.start,m.start),R=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=w,D=R;b<D;b+=3){const P=b,f=b+1,T=b+2;s=Er(this,p,e,i,c,u,d,P,f,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const w=g,R=g+1,b=g+2;s=Er(this,o,e,i,c,u,d,w,R,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function wp(n,e,t,i,s,r,o,a){let l;if(e.side===$t?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ai,a),l===null)return null;Tr.copy(a),Tr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Tr);return c<t.near||c>t.far?null:{distance:c,point:Tr.clone(),object:n}}function Er(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,vr),n.getVertexPosition(l,Sr),n.getVertexPosition(c,Mr);const u=wp(n,e,t,i,vr,Sr,Mr,Hc);if(u){const d=new N;hn.getBarycoord(Hc,vr,Sr,Mr,d),s&&(u.uv=hn.getInterpolatedAttribute(s,a,l,c,d,new Re)),r&&(u.uv1=hn.getInterpolatedAttribute(r,a,l,c,d,new Re)),o&&(u.normal=hn.getInterpolatedAttribute(o,a,l,c,d,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new N,materialIndex:0};hn.getNormal(vr,Sr,Mr,h.normal),u.face=h,u.barycoord=d}return u}class ir extends tt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,m=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2));function x(M,g,p,w,R,b,D,P,f,T,_){const v=b/f,S=D/T,A=b/2,L=D/2,z=P/2,O=f+1,X=T+1;let Z=0,W=0;const oe=new N;for(let de=0;de<X;de++){const Se=de*S-L;for(let Ve=0;Ve<O;Ve++){const rt=Ve*v-A;oe[M]=rt*w,oe[g]=Se*R,oe[p]=z,c.push(oe.x,oe.y,oe.z),oe[M]=0,oe[g]=0,oe[p]=P>0?1:-1,u.push(oe.x,oe.y,oe.z),d.push(Ve/f),d.push(1-de/T),Z+=1}}for(let de=0;de<T;de++)for(let Se=0;Se<f;Se++){const Ve=h+Se+O*de,rt=h+Se+O*(de+1),ut=h+(Se+1)+O*(de+1),je=h+(Se+1)+O*de;l.push(Ve,rt,je),l.push(rt,ut,je),W+=6}a.addGroup(m,W,_),m+=W,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ot(n){const e={};for(let t=0;t<n.length;t++){const i=fs(n[t]);for(const s in i)e[s]=i[s]}return e}function Pp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const hs={clone:fs,merge:Ot};var Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Dd extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new N,Oc=new Re,Bc=new Re;class dn extends Dd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Oc,Bc),t.subVectors(Bc,Oc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ki=-90,zi=1;class Lp extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ki,zi,e,t);s.layers=this.layers,this.add(s);const r=new dn(ki,zi,e,t);r.layers=this.layers,this.add(r);const o=new dn(ki,zi,e,t);o.layers=this.layers,this.add(o);const a=new dn(ki,zi,e,t);a.layers=this.layers,this.add(a);const l=new dn(ki,zi,e,t);l.layers=this.layers,this.add(l);const c=new dn(ki,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Id extends kt{constructor(e=[],t=cs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Up extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Id(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ir(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:Vn});r.uniforms.tEquirect.value=t;const o=new It(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=Cn),new Lp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class zs extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Np={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new zs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Vl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new Vl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fp extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ld{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ht=new N;class Pn{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=xn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array),s=et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array),s=et(s,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ud extends ys{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hi;const ws=new N,Oi=new N,Bi=new N,Gi=new Re,Ps=new Re,Nd=new gt,br=new N,Ds=new N,Ar=new N,Gc=new Re,la=new Re,Vc=new Re;class kp extends Wt{constructor(e=new Ud){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ld(t,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new Pn(i,3,0,!1)),Hi.setAttribute("uv",new Pn(i,2,3,!1))}this.geometry=Hi,this.material=e,this.center=new Re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Nd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Bi.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Rr(br.set(-.5,-.5,0),Bi,o,Oi,s,r),Rr(Ds.set(.5,-.5,0),Bi,o,Oi,s,r),Rr(Ar.set(.5,.5,0),Bi,o,Oi,s,r),Gc.set(0,0),la.set(1,0),Vc.set(1,1);let a=e.ray.intersectTriangle(br,Ds,Ar,!1,ws);if(a===null&&(Rr(Ds.set(-.5,.5,0),Bi,o,Oi,s,r),la.set(0,1),a=e.ray.intersectTriangle(br,Ar,Ds,!1,ws),a===null))return;const l=e.ray.origin.distanceTo(ws);l<e.near||l>e.far||t.push({distance:l,point:ws.clone(),uv:hn.getInterpolation(ws,br,Ds,Ar,Gc,la,Vc,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Rr(n,e,t,i,s,r){Gi.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ps.x=r*Gi.x-s*Gi.y,Ps.y=s*Gi.x+r*Gi.y):Ps.copy(Gi),n.copy(e),n.x+=Ps.x,n.y+=Ps.y,n.applyMatrix4(Nd)}const ca=new N,zp=new N,Hp=new He;class _i{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ca.subVectors(i,t).cross(zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ca),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hp.getNormalMatrix(e),s=this.coplanarPoint(ca).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Ms,Op=new Re(.5,.5),Cr=new N;class Fd{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wn,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],x=r[8],M=r[9],g=r[10],p=r[11],w=r[12],R=r[13],b=r[14],D=r[15];if(s[0].setComponents(c-o,m-u,p-x,D-w).normalize(),s[1].setComponents(c+o,m+u,p+x,D+w).normalize(),s[2].setComponents(c+a,m+d,p+M,D+R).normalize(),s[3].setComponents(c-a,m-d,p-M,D-R).normalize(),i)s[4].setComponents(l,h,g,b).normalize(),s[5].setComponents(c-l,m-h,p-g,D-b).normalize();else if(s[4].setComponents(c-l,m-h,p-g,D-b).normalize(),t===wn)s[5].setComponents(c+l,m+h,p+g,D+b).normalize();else if(t===po)s[5].setComponents(l,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);const t=Op.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wl extends ys{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const go=new N,_o=new N,Wc=new gt,Is=new bd,wr=new Ms,ua=new N,Xc=new N;class Bp extends Wt{constructor(e=new tt,t=new Wl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)go.fromBufferAttribute(t,s-1),_o.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=go.distanceTo(_o);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;Wc.copy(s).invert(),Is.copy(e.ray).applyMatrix4(Wc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=c){const p=u.getX(M),w=u.getX(M+1),R=Pr(this,e,Is,l,p,w,M);R&&t.push(R)}if(this.isLineLoop){const M=u.getX(x-1),g=u.getX(m),p=Pr(this,e,Is,l,M,g,x-1);p&&t.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=c){const p=Pr(this,e,Is,l,M,M+1,M);p&&t.push(p)}if(this.isLineLoop){const M=Pr(this,e,Is,l,x-1,m,x-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Pr(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(go.fromBufferAttribute(a,s),_o.fromBufferAttribute(a,r),t.distanceSqToSegment(go,_o,ua,Xc)>i)return;ua.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ua);if(!(c<e.near||c>e.far))return{distance:c,point:Xc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Yc=new N,qc=new N;class kd extends Bp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Yc.fromBufferAttribute(t,s),qc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yc.distanceTo(qc);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kc extends kt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=rn,this.minFilter=rn,this.generateMipmaps=!1,this.needsUpdate=!0}}class Gp extends kt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zd extends kt{constructor(e,t,i=Ei,s,r,o,a=rn,l=rn,c,u=Zs,d=1){if(u!==Zs&&u!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Hd extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xl extends tt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],m=[];let x=0;const M=[],g=i/2;let p=0;w(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(m,2));function w(){const b=new N,D=new N;let P=0;const f=(t-e)/i;for(let T=0;T<=r;T++){const _=[],v=T/r,S=v*(t-e)+e;for(let A=0;A<=s;A++){const L=A/s,z=L*l+a,O=Math.sin(z),X=Math.cos(z);D.x=S*O,D.y=-v*i+g,D.z=S*X,d.push(D.x,D.y,D.z),b.set(O,f,X).normalize(),h.push(b.x,b.y,b.z),m.push(L,1-v),_.push(x++)}M.push(_)}for(let T=0;T<s;T++)for(let _=0;_<r;_++){const v=M[_][T],S=M[_+1][T],A=M[_+1][T+1],L=M[_][T+1];(e>0||_!==0)&&(u.push(v,S,L),P+=3),(t>0||_!==r-1)&&(u.push(S,A,L),P+=3)}c.addGroup(p,P,0),p+=P}function R(b){const D=x,P=new Re,f=new N;let T=0;const _=b===!0?e:t,v=b===!0?1:-1;for(let A=1;A<=s;A++)d.push(0,g*v,0),h.push(0,v,0),m.push(.5,.5),x++;const S=x;for(let A=0;A<=s;A++){const z=A/s*l+a,O=Math.cos(z),X=Math.sin(z);f.x=_*X,f.y=g*v,f.z=_*O,d.push(f.x,f.y,f.z),h.push(0,v,0),P.x=O*.5+.5,P.y=X*.5*v+.5,m.push(P.x,P.y),x++}for(let A=0;A<s;A++){const L=D+A,z=S+A;b===!0?u.push(z,z+1,L):u.push(z+1,z,L),T+=3}c.addGroup(p,T,b===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yl extends Xl{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Yl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Co extends tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,m=[],x=[],M=[],g=[];for(let p=0;p<u;p++){const w=p*h-o;for(let R=0;R<c;R++){const b=R*d-r;x.push(b,-w,0),M.push(0,0,1),g.push(R/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const R=w+c*p,b=w+c*(p+1),D=w+1+c*(p+1),P=w+1+c*p;m.push(R,b,P),m.push(b,D,P)}this.setIndex(m),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(M,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vp extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new N,r=new N;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){const d=l[c],h=d.start,m=d.count;for(let x=h,M=h+m;x<M;x+=3)for(let g=0;g<3;g++){const p=a.getX(x+g),w=a.getX(x+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,w),$c(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const u=3*a+c,d=3*a+(c+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),$c(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function $c(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class Wp extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xp extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Od extends Dd{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yp extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class qp extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Kp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Ml extends Ld{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Zc=new N,Dr=new N,Vi=new N,Wi=new N,da=new N,$p=new N,Zp=new N;class jp{constructor(e=new N,t=new N){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Zc.subVectors(e,this.start),Dr.subVectors(this.end,this.start);const i=Dr.dot(Dr);let r=Dr.dot(Zc)/i;return t&&(r=ke(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=$p,i=Zp){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,u=e.end;Vi.subVectors(c,a),Wi.subVectors(u,l),da.subVectors(a,l);const d=Vi.dot(Vi),h=Wi.dot(Wi),m=Wi.dot(da);if(d<=s&&h<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(d<=s)r=0,o=m/h,o=ke(o,0,1);else{const x=Vi.dot(da);if(h<=s)o=0,r=ke(-x/d,0,1);else{const M=Vi.dot(Wi),g=d*h-M*M;g!==0?r=ke((M*m-x*h)/g,0,1):r=0,o=(M*r+m)/h,o<0?(o=0,r=ke(-x/d,0,1)):o>1&&(o=1,r=ke((M-x)/d,0,1))}}return t.copy(a).add(Vi.multiplyScalar(r)),i.copy(l).add(Wi.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Jp extends kd{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ge(i),s=new Ge(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let h=0,m=0,x=-a;h<=t;h++,x+=o){l.push(-a,0,x,a,0,x),l.push(x,0,-a,x,0,a);const M=h===r?i:s;M.toArray(c,m),m+=3,M.toArray(c,m),m+=3,M.toArray(c,m),m+=3,M.toArray(c,m),m+=3}const u=new tt;u.setAttribute("position",new Qe(l,3)),u.setAttribute("color",new Qe(c,3));const d=new Wl({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function jc(n,e,t,i){const s=Qp(i);switch(t){case xd:return n*e;case Sd:return n*e/s.components*s.byteLength;case zl:return n*e/s.components*s.byteLength;case Md:return n*e*2/s.components*s.byteLength;case Hl:return n*e*2/s.components*s.byteLength;case vd:return n*e*3/s.components*s.byteLength;case vn:return n*e*4/s.components*s.byteLength;case Ol:return n*e*4/s.components*s.byteLength;case jr:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qr:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:case $a:return Math.max(n,16)*Math.max(e,8)/4;case Ya:case Ka:return Math.max(n,8)*Math.max(e,8)/2;case Za:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hl:case pl:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(n){switch(n){case Mn:case pd:return{byteLength:1,components:1};case Ks:case md:case Wn:return{byteLength:2,components:1};case Fl:case kl:return{byteLength:2,components:4};case Ei:case Nl:case Bn:return{byteLength:4,components:1};case gd:case _d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);function Bd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function em(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<d.length;m++){const x=d[h],M=d[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,d[h]=M)}d.length=h+1;for(let m=0,x=d.length;m<x;m++){const M=d[m];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:tm,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:om,aomap_fragment:am,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:hm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:xm,clipping_planes_vertex:vm,color_fragment:Sm,color_pars_fragment:Mm,color_pars_vertex:ym,color_vertex:Tm,common:Em,cube_uv_reflection_fragment:bm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:wm,emissivemap_pars_fragment:Pm,colorspace_fragment:Dm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:qm,envmap_vertex:km,fog_vertex:zm,fog_pars_vertex:Hm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:Ym,lights_toon_fragment:Km,lights_toon_pars_fragment:$m,lights_phong_fragment:Zm,lights_phong_pars_fragment:jm,lights_physical_fragment:Jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:e0,lights_fragment_maps:t0,lights_fragment_end:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:o0,map_fragment:a0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:u0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:f0,morphinstance_vertex:h0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:_0,normal_fragment_begin:x0,normal_fragment_maps:v0,normal_pars_fragment:S0,normal_pars_vertex:M0,normal_vertex:y0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:w0,premultiplied_alpha_fragment:P0,project_vertex:D0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:k0,shadowmap_vertex:z0,shadowmask_pars_fragment:H0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:G0,skinnormal_vertex:V0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:Y0,tonemapping_pars_fragment:q0,transmission_fragment:K0,transmission_pars_fragment:$0,uv_pars_fragment:Z0,uv_pars_vertex:j0,uv_vertex:J0,worldpos_vertex:Q0,background_vert:eg,background_frag:tg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:og,depth_frag:ag,distanceRGBA_vert:lg,distanceRGBA_frag:cg,equirect_vert:ug,equirect_frag:dg,linedashed_vert:fg,linedashed_frag:hg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:_g,meshmatcap_vert:xg,meshmatcap_frag:vg,meshnormal_vert:Sg,meshnormal_frag:Mg,meshphong_vert:yg,meshphong_frag:Tg,meshphysical_vert:Eg,meshphysical_frag:bg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:wg,shadow_vert:Pg,shadow_frag:Dg,sprite_vert:Ig,sprite_frag:Lg},re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},qt={basic:{uniforms:Ot([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Ot([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Ot([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Ot([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Ot([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Ot([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Ot([re.points,re.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Ot([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Ot([re.common,re.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Ot([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Ot([re.sprite,re.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Ot([re.common,re.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Ot([re.lights,re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};qt.physical={uniforms:Ot([qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Ir={r:0,b:0,g:0},mi=new Kn,Ug=new gt;function Ng(n,e,t,i,s,r,o){const a=new Ge(0);let l=r===!0?0:1,c,u,d=null,h=0,m=null;function x(R){let b=R.isScene===!0?R.background:null;return b&&b.isTexture&&(b=(R.backgroundBlurriness>0?t:e).get(b)),b}function M(R){let b=!1;const D=x(R);D===null?p(a,l):D&&D.isColor&&(p(D,1),b=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(R,b){const D=x(b);D&&(D.isCubeTexture||D.mapping===Ro)?(u===void 0&&(u=new It(new ir(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:fs(qt.backgroundCube.uniforms),vertexShader:qt.backgroundCube.vertexShader,fragmentShader:qt.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,f,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),mi.copy(b.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(mi)),u.material.toneMapped=Ze.getTransfer(D.colorSpace)!==it,(d!==D||h!==D.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=D,h=D.version,m=n.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new It(new Co(2,2),new Vt({name:"BackgroundMaterial",uniforms:fs(qt.background.uniforms),vertexShader:qt.background.vertexShader,fragmentShader:qt.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(D.colorSpace)!==it,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||h!==D.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=D,h=D.version,m=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function p(R,b){R.getRGB(Ir,Pd(n)),i.buffers.color.setClear(Ir.r,Ir.g,Ir.b,b,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,p(a,l)},render:M,addToRenderList:g,dispose:w}}function Fg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(v,S,A,L,z){let O=!1;const X=d(L,A,S);r!==X&&(r=X,c(r.object)),O=m(v,L,A,z),O&&x(v,L,A,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(v,S,A,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function d(v,S,A){const L=A.wireframe===!0;let z=i[v.id];z===void 0&&(z={},i[v.id]=z);let O=z[S.id];O===void 0&&(O={},z[S.id]=O);let X=O[L];return X===void 0&&(X=h(l()),O[L]=X),X}function h(v){const S=[],A=[],L=[];for(let z=0;z<t;z++)S[z]=0,A[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:A,attributeDivisors:L,object:v,attributes:{},index:null}}function m(v,S,A,L){const z=r.attributes,O=S.attributes;let X=0;const Z=A.getAttributes();for(const W in Z)if(Z[W].location>=0){const de=z[W];let Se=O[W];if(Se===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),de===void 0||de.attribute!==Se||Se&&de.data!==Se.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function x(v,S,A,L){const z={},O=S.attributes;let X=0;const Z=A.getAttributes();for(const W in Z)if(Z[W].location>=0){let de=O[W];de===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(de=v.instanceColor));const Se={};Se.attribute=de,de&&de.data&&(Se.data=de.data),z[W]=Se,X++}r.attributes=z,r.attributesNum=X,r.index=L}function M(){const v=r.newAttributes;for(let S=0,A=v.length;S<A;S++)v[S]=0}function g(v){p(v,0)}function p(v,S){const A=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;A[v]=1,L[v]===0&&(n.enableVertexAttribArray(v),L[v]=1),z[v]!==S&&(n.vertexAttribDivisor(v,S),z[v]=S)}function w(){const v=r.newAttributes,S=r.enabledAttributes;for(let A=0,L=S.length;A<L;A++)S[A]!==v[A]&&(n.disableVertexAttribArray(A),S[A]=0)}function R(v,S,A,L,z,O,X){X===!0?n.vertexAttribIPointer(v,S,A,z,O):n.vertexAttribPointer(v,S,A,L,z,O)}function b(v,S,A,L){M();const z=L.attributes,O=A.getAttributes(),X=S.defaultAttributeValues;for(const Z in O){const W=O[Z];if(W.location>=0){let oe=z[Z];if(oe===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor)),oe!==void 0){const de=oe.normalized,Se=oe.itemSize,Ve=e.get(oe);if(Ve===void 0)continue;const rt=Ve.buffer,ut=Ve.type,je=Ve.bytesPerElement,K=ut===n.INT||ut===n.UNSIGNED_INT||oe.gpuType===Nl;if(oe.isInterleavedBufferAttribute){const J=oe.data,pe=J.stride,Le=oe.offset;if(J.isInstancedInterleavedBuffer){for(let be=0;be<W.locationSize;be++)p(W.location+be,J.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let be=0;be<W.locationSize;be++)g(W.location+be);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let be=0;be<W.locationSize;be++)R(W.location+be,Se/W.locationSize,ut,de,pe*je,(Le+Se/W.locationSize*be)*je,K)}else{if(oe.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)p(W.location+J,oe.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let J=0;J<W.locationSize;J++)g(W.location+J);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let J=0;J<W.locationSize;J++)R(W.location+J,Se/W.locationSize,ut,de,Se*je,Se/W.locationSize*J*je,K)}}else if(X!==void 0){const de=X[Z];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(W.location,de);break;case 3:n.vertexAttrib3fv(W.location,de);break;case 4:n.vertexAttrib4fv(W.location,de);break;default:n.vertexAttrib1fv(W.location,de)}}}}w()}function D(){T();for(const v in i){const S=i[v];for(const A in S){const L=S[A];for(const z in L)u(L[z].object),delete L[z];delete S[A]}delete i[v]}}function P(v){if(i[v.id]===void 0)return;const S=i[v.id];for(const A in S){const L=S[A];for(const z in L)u(L[z].object),delete L[z];delete S[A]}delete i[v.id]}function f(v){for(const S in i){const A=i[S];if(A[v.id]===void 0)continue;const L=A[v.id];for(const z in L)u(L[z].object),delete L[z];delete A[v.id]}}function T(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:g,disableUnusedAttributes:w}}function kg(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x];t.update(m,i,1)}function l(c,u,d,h){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)o(c[x],u[x],h[x]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let x=0;for(let M=0;M<d;M++)x+=u[M]*h[M];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==vn&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){const T=f===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Mn&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&f!==Bn&&!T)}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:b,vertexTextures:D,maxSamples:P}}function Hg(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new _i,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){const x=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{const w=r?0:i,R=w*4;let b=p.clippingState||null;l.value=b,b=u(x,h,R,m);for(let D=0;D!==R;++D)b[D]=t[D];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,m,x){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=l.value,x!==!0||g===null){const p=m+M*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,b=m;R!==M;++R,b+=4)o.copy(d[R]).applyMatrix4(w,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function Og(n){let e=new WeakMap;function t(o,a){return a===Ga?o.mapping=cs:a===Va&&(o.mapping=us),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ga||a===Va)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Up(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Zi=4,Jc=[.125,.215,.35,.446,.526,.582],Si=20,fa=new Od,Qc=new Ge;let ha=null,pa=0,ma=0,ga=!1;const xi=(1+Math.sqrt(5))/2,Xi=1/xi,eu=[new N(-xi,Xi,0),new N(xi,Xi,0),new N(-Xi,0,xi),new N(Xi,0,xi),new N(0,xi,-Xi),new N(0,xi,Xi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Bg=new N;class tu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=Bg}=r;ha=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ha,pa,ma),this._renderer.xr.enabled=ga,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ha=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Wn,format:vn,colorSpace:ds,depthBuffer:!1},s=nu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=Vg(r,e,t)}return s}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,i,s,r){const l=new dn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,m=d.toneMapping;d.getClearColor(Qc),d.toneMapping=oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const M=new $n({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new It(new ir,M);let p=!1;const w=e.background;w?w.isColor&&(M.color.copy(w),e.background=null,p=!0):(M.color.copy(Qc),p=!0);for(let R=0;R<6;R++){const b=R%3;b===0?(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[R],r.y,r.z)):b===1?(l.up.set(0,0,c[R]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[R],r.z)):(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[R]));const D=this._cubeSize;Lr(s,b*D,R>2?D:0,D,D),d.setRenderTarget(s),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=m,d.autoClear=h,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===cs||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Lr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,fa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eu[(s-r-1)%eu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new It(this._lodPlanes[s],c),h=c.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Si-1),M=r/x,g=isFinite(r)?1+Math.floor(u*M):Si;g>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Si}`);const p=[];let w=0;for(let f=0;f<Si;++f){const T=f/M,_=Math.exp(-T*T/2);p.push(_),f===0?w+=_:f<g&&(w+=2*_)}for(let f=0;f<p.length;f++)p[f]=p[f]/w;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:R}=this;h.dTheta.value=x,h.mipInt.value=R-i;const b=this._sizeLods[s],D=3*b*(s>R-Zi?s-R+Zi:0),P=4*(this._cubeSize-b);Lr(t,D,P,3*b,2*b),l.setRenderTarget(t),l.render(d,fa)}}function Gg(n){const e=[],t=[],i=[];let s=n;const r=n-Zi+1+Jc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Zi?l=Jc[o-n+Zi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,x=6,M=3,g=2,p=1,w=new Float32Array(M*x*m),R=new Float32Array(g*x*m),b=new Float32Array(p*x*m);for(let P=0;P<m;P++){const f=P%3*2/3-1,T=P>2?0:-1,_=[f,T,0,f+2/3,T,0,f+2/3,T+1,0,f,T,0,f+2/3,T+1,0,f,T+1,0];w.set(_,M*x*P),R.set(h,g*x*P);const v=[P,P,P,P,P,P];b.set(v,p*x*P)}const D=new tt;D.setAttribute("position",new an(w,M)),D.setAttribute("uv",new an(R,g)),D.setAttribute("faceIndex",new an(b,p)),e.push(D),s>Zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function nu(n,e,t){const i=new on(n,e,t);return i.texture.mapping=Ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Vg(n,e,t){const i=new Float32Array(Si),s=new N(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function iu(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function su(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function Wg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ga||l===Va,u=l===cs||l===us;if(c||u){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new tu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new tu(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Xg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Yg(n,e,t,i){const s={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete s[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER)}function c(d){const h=[],m=d.index,x=d.attributes.position;let M=0;if(m!==null){const w=m.array;M=m.version;for(let R=0,b=w.length;R<b;R+=3){const D=w[R+0],P=w[R+1],f=w[R+2];h.push(D,P,P,f,f,D)}}else if(x!==void 0){const w=x.array;M=x.version;for(let R=0,b=w.length/3-1;R<b;R+=3){const D=R+0,P=R+1,f=R+2;h.push(D,P,P,f,f,D)}}else return;const g=new(Td(h)?wd:Cd)(h,1);g.version=M;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){const h=r.get(d);if(h){const m=d.index;m!==null&&h.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function qg(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,m){n.drawElements(i,m,r,h*o),t.update(m,i,1)}function c(h,m,x){x!==0&&(n.drawElementsInstanced(i,m,r,h*o,x),t.update(m,i,x))}function u(h,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,h,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,i,1)}function d(h,m,x,M){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/o,m[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,h,0,M,0,x);let p=0;for(let w=0;w<x;w++)p+=m[w]*M[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Kg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $g(n,e,t){const i=new WeakMap,s=new at;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let v=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var m=v;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],R=a.morphAttributes.color||[];let b=0;x===!0&&(b=1),M===!0&&(b=2),g===!0&&(b=3);let D=a.attributes.position.count*b,P=1;D>e.maxTextureSize&&(P=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const f=new Float32Array(D*P*4*d),T=new Ed(f,D,P,d);T.type=Bn,T.needsUpdate=!0;const _=b*4;for(let S=0;S<d;S++){const A=p[S],L=w[S],z=R[S],O=D*P*4*S;for(let X=0;X<A.count;X++){const Z=X*_;x===!0&&(s.fromBufferAttribute(A,X),f[O+Z+0]=s.x,f[O+Z+1]=s.y,f[O+Z+2]=s.z,f[O+Z+3]=0),M===!0&&(s.fromBufferAttribute(L,X),f[O+Z+4]=s.x,f[O+Z+5]=s.y,f[O+Z+6]=s.z,f[O+Z+7]=0),g===!0&&(s.fromBufferAttribute(z,X),f[O+Z+8]=s.x,f[O+Z+9]=s.y,f[O+Z+10]=s.z,f[O+Z+11]=z.itemSize===4?s.w:1)}}h={count:d,texture:T,size:new Re(D,P)},i.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];const M=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Zg(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Gd=new kt,ru=new zd(1,1),Vd=new Ed,Wd=new xp,Xd=new Id,ou=[],au=[],lu=new Float32Array(16),cu=new Float32Array(9),uu=new Float32Array(4);function Ts(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wo(n,e){let t=au[e];t===void 0&&(t=new Int32Array(e),au[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function Qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function e_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function t_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,i))return;uu.set(i),n.uniformMatrix2fv(this.addr,!1,uu),Et(t,i)}}function n_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,i))return;cu.set(i),n.uniformMatrix3fv(this.addr,!1,cu),Et(t,i)}}function i_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,i))return;lu.set(i),n.uniformMatrix4fv(this.addr,!1,lu),Et(t,i)}}function s_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function r_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function o_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function a_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function l_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function c_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function u_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function d_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function f_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ru.compareFunction=yd,r=ru):r=Gd,t.setTexture2D(e||r,s)}function h_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wd,s)}function p_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Xd,s)}function m_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vd,s)}function g_(n){switch(n){case 5126:return jg;case 35664:return Jg;case 35665:return Qg;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function __(n,e){n.uniform1fv(this.addr,e)}function x_(n,e){const t=Ts(e,this.size,2);n.uniform2fv(this.addr,t)}function v_(n,e){const t=Ts(e,this.size,3);n.uniform3fv(this.addr,t)}function S_(n,e){const t=Ts(e,this.size,4);n.uniform4fv(this.addr,t)}function M_(n,e){const t=Ts(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y_(n,e){const t=Ts(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T_(n,e){const t=Ts(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function E_(n,e){n.uniform1iv(this.addr,e)}function b_(n,e){n.uniform2iv(this.addr,e)}function A_(n,e){n.uniform3iv(this.addr,e)}function R_(n,e){n.uniform4iv(this.addr,e)}function C_(n,e){n.uniform1uiv(this.addr,e)}function w_(n,e){n.uniform2uiv(this.addr,e)}function P_(n,e){n.uniform3uiv(this.addr,e)}function D_(n,e){n.uniform4uiv(this.addr,e)}function I_(n,e,t){const i=this.cache,s=e.length,r=wo(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gd,r[o])}function L_(n,e,t){const i=this.cache,s=e.length,r=wo(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wd,r[o])}function U_(n,e,t){const i=this.cache,s=e.length,r=wo(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Xd,r[o])}function N_(n,e,t){const i=this.cache,s=e.length,r=wo(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vd,r[o])}function F_(n){switch(n){case 5126:return __;case 35664:return x_;case 35665:return v_;case 35666:return S_;case 35674:return M_;case 35675:return y_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return b_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return w_;case 36295:return P_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}class k_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}}class z_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}}class H_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const _a=/(\w+)(\])?(\[|\.)?/g;function du(n,e){n.seq.push(e),n.map[e.id]=e}function O_(n,e,t){const i=n.name,s=i.length;for(_a.lastIndex=0;;){const r=_a.exec(i),o=_a.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){du(t,c===void 0?new k_(a,n,e):new z_(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new H_(a),du(t,d)),t=d}}}class to{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);O_(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function fu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const B_=37297;let G_=0;function V_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const hu=new He;function W_(n){Ze._getMatrix(hu,Ze.workingColorSpace,n);const e=`mat3( ${hu.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case ho:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+V_(n.getShaderSource(e),a)}else return r}function X_(n,e){const t=W_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y_(n,e){let t;switch(e){case wh:t="Linear";break;case Ph:t="Reinhard";break;case Dh:t="Cineon";break;case Ih:t="ACESFilmic";break;case Uh:t="AgX";break;case Nh:t="Neutral";break;case Lh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ur=new N;function q_(){Ze.getLuminanceCoefficients(Ur);const n=Ur.x.toFixed(4),e=Ur.y.toFixed(4),t=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function $_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Z_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Hs(n){return n!==""}function mu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(n){return n.replace(j_,Q_)}const J_=new Map;function Q_(n,e){let t=Be[e];if(t===void 0){const i=J_.get(e);if(i!==void 0)t=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yl(t)}const ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(n){return n.replace(ex,tx)}function tx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function nx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function ix(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cs:case us:e="ENVMAP_TYPE_CUBE";break;case Ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===us&&(e="ENVMAP_MODE_REFRACTION"),e}function rx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fd:e="ENVMAP_BLENDING_MULTIPLY";break;case Rh:e="ENVMAP_BLENDING_MIX";break;case Ch:e="ENVMAP_BLENDING_ADD";break}return e}function ox(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ax(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=nx(t),c=ix(t),u=sx(t),d=rx(t),h=ox(t),m=K_(t),x=$_(r),M=s.createProgram();let g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(g=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Be.tonemapping_pars_fragment:"",t.toneMapping!==oi?Y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),q_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),o=yl(o),o=mu(o,t),o=gu(o,t),a=yl(a),a=mu(a,t),a=gu(a,t),o=_u(o),a=_u(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const R=w+g+o,b=w+p+a,D=fu(s,s.VERTEX_SHADER,R),P=fu(s,s.FRAGMENT_SHADER,b);s.attachShader(M,D),s.attachShader(M,P),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function f(S){if(n.debug.checkShaderErrors){const A=s.getProgramInfoLog(M)||"",L=s.getShaderInfoLog(D)||"",z=s.getShaderInfoLog(P)||"",O=A.trim(),X=L.trim(),Z=z.trim();let W=!0,oe=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,D,P);else{const de=pu(s,D,"vertex"),Se=pu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+de+`
`+Se)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(X===""||Z==="")&&(oe=!1);oe&&(S.diagnostics={runnable:W,programLog:O,vertexShader:{log:X,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(D),s.deleteShader(P),T=new to(s,M),_=Z_(s,M)}let T;this.getUniforms=function(){return T===void 0&&f(this),T};let _;this.getAttributes=function(){return _===void 0&&f(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(M,B_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G_++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=P,this}let lx=0;class cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ux(e),t.set(e,i)),i}}class ux{constructor(e){this.id=lx++,this.code=e,this.usedTimes=0}}function dx(n,e,t,i,s,r,o){const a=new Ad,l=new cx,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures;let m=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,v,S,A,L){const z=A.fog,O=L.geometry,X=_.isMeshStandardMaterial?A.environment:null,Z=(_.isMeshStandardMaterial?t:e).get(_.envMap||X),W=Z&&Z.mapping===Ro?Z.image.height:null,oe=x[_.type];_.precision!==null&&(m=s.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));const de=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Se=de!==void 0?de.length:0;let Ve=0;O.morphAttributes.position!==void 0&&(Ve=1),O.morphAttributes.normal!==void 0&&(Ve=2),O.morphAttributes.color!==void 0&&(Ve=3);let rt,ut,je,K;if(oe){const Je=qt[oe];rt=Je.vertexShader,ut=Je.fragmentShader}else rt=_.vertexShader,ut=_.fragmentShader,l.update(_),je=l.getVertexShaderID(_),K=l.getFragmentShaderID(_);const J=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Le=L.isInstancedMesh===!0,be=L.isBatchedMesh===!0,Xe=!!_.map,Ut=!!_.matcap,I=!!Z,dt=!!_.aoMap,Fe=!!_.lightMap,De=!!_.bumpMap,_e=!!_.normalMap,ft=!!_.displacementMap,xe=!!_.emissiveMap,Oe=!!_.metalnessMap,bt=!!_.roughnessMap,_t=_.anisotropy>0,C=_.clearcoat>0,y=_.dispersion>0,H=_.iridescence>0,q=_.sheen>0,j=_.transmission>0,Y=_t&&!!_.anisotropyMap,Te=C&&!!_.clearcoatMap,ie=C&&!!_.clearcoatNormalMap,ve=C&&!!_.clearcoatRoughnessMap,Me=H&&!!_.iridescenceMap,te=H&&!!_.iridescenceThicknessMap,ue=q&&!!_.sheenColorMap,Pe=q&&!!_.sheenRoughnessMap,ye=!!_.specularMap,le=!!_.specularColorMap,ze=!!_.specularIntensityMap,U=j&&!!_.transmissionMap,ne=j&&!!_.thicknessMap,se=!!_.gradientMap,he=!!_.alphaMap,Q=_.alphaTest>0,$=!!_.alphaHash,ge=!!_.extensions;let Ne=oi;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ne=n.toneMapping);const ot={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:rt,fragmentShader:ut,defines:_.defines,customVertexShaderID:je,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:be,batchingColor:be&&L._colorsTexture!==null,instancing:Le,instancingColor:Le&&L.instanceColor!==null,instancingMorph:Le&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ds,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:Ut,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:W,aoMap:dt,lightMap:Fe,bumpMap:De,normalMap:_e,displacementMap:h&&ft,emissiveMap:xe,normalMapObjectSpace:_e&&_.normalMapType===Oh,normalMapTangentSpace:_e&&_.normalMapType===Hh,metalnessMap:Oe,roughnessMap:bt,anisotropy:_t,anisotropyMap:Y,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:ie,clearcoatRoughnessMap:ve,dispersion:y,iridescence:H,iridescenceMap:Me,iridescenceThicknessMap:te,sheen:q,sheenColorMap:ue,sheenRoughnessMap:Pe,specularMap:ye,specularColorMap:le,specularIntensityMap:ze,transmission:j,transmissionMap:U,thicknessMap:ne,gradientMap:se,opaque:_.transparent===!1&&_.blending===is&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:Q,alphaHash:$,combine:_.combine,mapUv:Xe&&M(_.map.channel),aoMapUv:dt&&M(_.aoMap.channel),lightMapUv:Fe&&M(_.lightMap.channel),bumpMapUv:De&&M(_.bumpMap.channel),normalMapUv:_e&&M(_.normalMap.channel),displacementMapUv:ft&&M(_.displacementMap.channel),emissiveMapUv:xe&&M(_.emissiveMap.channel),metalnessMapUv:Oe&&M(_.metalnessMap.channel),roughnessMapUv:bt&&M(_.roughnessMap.channel),anisotropyMapUv:Y&&M(_.anisotropyMap.channel),clearcoatMapUv:Te&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&M(_.sheenRoughnessMap.channel),specularMapUv:ye&&M(_.specularMap.channel),specularColorMapUv:le&&M(_.specularColorMap.channel),specularIntensityMapUv:ze&&M(_.specularIntensityMap.channel),transmissionMapUv:U&&M(_.transmissionMap.channel),thicknessMapUv:ne&&M(_.thicknessMap.channel),alphaMapUv:he&&M(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_e||_t),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Xe||he),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ve,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&Ze.getTransfer(_.map.colorSpace)===it,decodeVideoTextureEmissive:xe&&_.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(_.emissiveMap.colorSpace)===it,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===$t,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function p(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const S in _.defines)v.push(S),v.push(_.defines[S]);return _.isRawShaderMaterial===!1&&(w(v,_),R(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function w(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function R(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function b(_){const v=x[_.type];let S;if(v){const A=qt[v];S=hs.clone(A.uniforms)}else S=_.uniforms;return S}function D(_,v){let S;for(let A=0,L=u.length;A<L;A++){const z=u[A];if(z.cacheKey===v){S=z,++S.usedTimes;break}}return S===void 0&&(S=new ax(n,v,_,r),u.push(S)),S}function P(_){if(--_.usedTimes===0){const v=u.indexOf(_);u[v]=u[u.length-1],u.pop(),_.destroy()}}function f(_){l.remove(_)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:D,releaseProgram:P,releaseShaderCache:f,programs:u,dispose:T}}function fx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function hx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function vu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Su(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,m,x,M,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:m,groupOrder:x,renderOrder:d.renderOrder,z:M,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=m,p.groupOrder=x,p.renderOrder=d.renderOrder,p.z=M,p.group=g),e++,p}function a(d,h,m,x,M,g){const p=o(d,h,m,x,M,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function l(d,h,m,x,M,g){const p=o(d,h,m,x,M,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||hx),i.length>1&&i.sort(h||vu),s.length>1&&s.sort(h||vu)}function u(){for(let d=e,h=n.length;d<h;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function px(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Su,n.set(i,[o])):s>=r.length?(o=new Su,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function mx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ge};break;case"SpotLight":t={position:new N,direction:new N,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function gx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let _x=0;function xx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vx(n){const e=new mx,t=gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new gt,o=new gt;function a(c){let u=0,d=0,h=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let m=0,x=0,M=0,g=0,p=0,w=0,R=0,b=0,D=0,P=0,f=0;c.sort(xx);for(let _=0,v=c.length;_<v;_++){const S=c[_],A=S.color,L=S.intensity,z=S.distance,O=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=A.r*L,d+=A.g*L,h+=A.b*L;else if(S.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(S.sh.coefficients[X],L);f++}else if(S.isDirectionalLight){const X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const Z=S.shadow,W=t.get(S);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=S.shadow.matrix,w++}i.directional[m]=X,m++}else if(S.isSpotLight){const X=e.get(S);X.position.setFromMatrixPosition(S.matrixWorld),X.color.copy(A).multiplyScalar(L),X.distance=z,X.coneCos=Math.cos(S.angle),X.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),X.decay=S.decay,i.spot[M]=X;const Z=S.shadow;if(S.map&&(i.spotLightMap[D]=S.map,D++,Z.updateMatrices(S),S.castShadow&&P++),i.spotLightMatrix[M]=Z.matrix,S.castShadow){const W=t.get(S);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[M]=W,i.spotShadowMap[M]=O,b++}M++}else if(S.isRectAreaLight){const X=e.get(S);X.color.copy(A).multiplyScalar(L),X.halfWidth.set(S.width*.5,0,0),X.halfHeight.set(0,S.height*.5,0),i.rectArea[g]=X,g++}else if(S.isPointLight){const X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),X.distance=S.distance,X.decay=S.decay,S.castShadow){const Z=S.shadow,W=t.get(S);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[x]=W,i.pointShadowMap[x]=O,i.pointShadowMatrix[x]=S.shadow.matrix,R++}i.point[x]=X,x++}else if(S.isHemisphereLight){const X=e.get(S);X.skyColor.copy(S.color).multiplyScalar(L),X.groundColor.copy(S.groundColor).multiplyScalar(L),i.hemi[p]=X,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const T=i.hash;(T.directionalLength!==m||T.pointLength!==x||T.spotLength!==M||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==w||T.numPointShadows!==R||T.numSpotShadows!==b||T.numSpotMaps!==D||T.numLightProbes!==f)&&(i.directional.length=m,i.spot.length=M,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=b+D-P,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=f,T.directionalLength=m,T.pointLength=x,T.spotLength=M,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=w,T.numPointShadows=R,T.numSpotShadows=b,T.numSpotMaps=D,T.numLightProbes=f,i.version=_x++)}function l(c,u){let d=0,h=0,m=0,x=0,M=0;const g=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const R=c[p];if(R.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(R.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(R.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(R.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(R.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(g),h++}else if(R.isHemisphereLight){const b=i.hemi[M];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(g),M++}}}return{setup:a,setupView:l,state:i}}function Mu(n){const e=new vx(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sx(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Mu(n),e.set(s,[a])):r>=o.length?(a=new Mu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;function Tx(n,e,t){let i=new Fd;const s=new Re,r=new Re,o=new at,a=new Wp({depthPacking:zh}),l=new Xp,c={},u=t.maxTextureSize,d={[ai]:$t,[$t]:ai,[Kt]:Kt},h=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Mx,fragmentShader:yx}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new tt;x.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new It(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dd;let p=this.type;this.render=function(P,f,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;const _=n.getRenderTarget(),v=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Vn),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const L=p!==Hn&&this.type===Hn,z=p===Hn&&this.type!==Hn;for(let O=0,X=P.length;O<X;O++){const Z=P[O],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const oe=W.getFrameExtents();if(s.multiply(oe),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,W.mapSize.y=r.y)),W.map===null||L===!0||z===!0){const Se=this.type!==Hn?{minFilter:rn,magFilter:rn}:{};W.map!==null&&W.map.dispose(),W.map=new on(s.x,s.y,Se),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const de=W.getViewportCount();for(let Se=0;Se<de;Se++){const Ve=W.getViewport(Se);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),A.viewport(o),W.updateMatrices(Z,Se),i=W.getFrustum(),b(f,T,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Hn&&w(W,T),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(_,v,S)};function w(P,f){const T=e.update(M);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new on(s.x,s.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(f,null,T,h,M,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(f,null,T,m,M,null)}function R(P,f,T,_){let v=null;const S=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(S!==void 0)v=S;else if(v=T.isPointLight===!0?l:a,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const A=v.uuid,L=f.uuid;let z=c[A];z===void 0&&(z={},c[A]=z);let O=z[L];O===void 0&&(O=v.clone(),z[L]=O,f.addEventListener("dispose",D)),v=O}if(v.visible=f.visible,v.wireframe=f.wireframe,_===Hn?v.side=f.shadowSide!==null?f.shadowSide:f.side:v.side=f.shadowSide!==null?f.shadowSide:d[f.side],v.alphaMap=f.alphaMap,v.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,v.map=f.map,v.clipShadows=f.clipShadows,v.clippingPlanes=f.clippingPlanes,v.clipIntersection=f.clipIntersection,v.displacementMap=f.displacementMap,v.displacementScale=f.displacementScale,v.displacementBias=f.displacementBias,v.wireframeLinewidth=f.wireframeLinewidth,v.linewidth=f.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const A=n.properties.get(v);A.light=T}return v}function b(P,f,T,_,v){if(P.visible===!1)return;if(P.layers.test(f.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===Hn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);const L=e.update(P),z=P.material;if(Array.isArray(z)){const O=L.groups;for(let X=0,Z=O.length;X<Z;X++){const W=O[X],oe=z[W.materialIndex];if(oe&&oe.visible){const de=R(P,oe,_,v);P.onBeforeShadow(n,P,f,T,L,de,W),n.renderBufferDirect(T,null,L,de,P,W),P.onAfterShadow(n,P,f,T,L,de,W)}}}else if(z.visible){const O=R(P,z,_,v);P.onBeforeShadow(n,P,f,T,L,O,null),n.renderBufferDirect(T,null,L,O,P,null),P.onAfterShadow(n,P,f,T,L,O,null)}}const A=P.children;for(let L=0,z=A.length;L<z;L++)b(A[L],f,T,_,v)}function D(P){P.target.removeEventListener("dispose",D);for(const T in c){const _=c[T],v=P.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}const Ex={[Na]:Fa,[ka]:Oa,[za]:Ba,[ls]:Ha,[Fa]:Na,[Oa]:ka,[Ba]:za,[Ha]:ls};function bx(n,e){function t(){let U=!1;const ne=new at;let se=null;const he=new at(0,0,0,0);return{setMask:function(Q){se!==Q&&!U&&(n.colorMask(Q,Q,Q,Q),se=Q)},setLocked:function(Q){U=Q},setClear:function(Q,$,ge,Ne,ot){ot===!0&&(Q*=Ne,$*=Ne,ge*=Ne),ne.set(Q,$,ge,Ne),he.equals(ne)===!1&&(n.clearColor(Q,$,ge,Ne),he.copy(ne))},reset:function(){U=!1,se=null,he.set(-1,0,0,0)}}}function i(){let U=!1,ne=!1,se=null,he=null,Q=null;return{setReversed:function($){if(ne!==$){const ge=e.get("EXT_clip_control");$?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ne=$;const Ne=Q;Q=null,this.setClear(Ne)}},getReversed:function(){return ne},setTest:function($){$?J(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function($){se!==$&&!U&&(n.depthMask($),se=$)},setFunc:function($){if(ne&&($=Ex[$]),he!==$){switch($){case Na:n.depthFunc(n.NEVER);break;case Fa:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case ls:n.depthFunc(n.LEQUAL);break;case za:n.depthFunc(n.EQUAL);break;case Ha:n.depthFunc(n.GEQUAL);break;case Oa:n.depthFunc(n.GREATER);break;case Ba:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=$}},setLocked:function($){U=$},setClear:function($){Q!==$&&(ne&&($=1-$),n.clearDepth($),Q=$)},reset:function(){U=!1,se=null,he=null,Q=null,ne=!1}}}function s(){let U=!1,ne=null,se=null,he=null,Q=null,$=null,ge=null,Ne=null,ot=null;return{setTest:function(Je){U||(Je?J(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Je){ne!==Je&&!U&&(n.stencilMask(Je),ne=Je)},setFunc:function(Je,In,yn){(se!==Je||he!==In||Q!==yn)&&(n.stencilFunc(Je,In,yn),se=Je,he=In,Q=yn)},setOp:function(Je,In,yn){($!==Je||ge!==In||Ne!==yn)&&(n.stencilOp(Je,In,yn),$=Je,ge=In,Ne=yn)},setLocked:function(Je){U=Je},setClear:function(Je){ot!==Je&&(n.clearStencil(Je),ot=Je)},reset:function(){U=!1,ne=null,se=null,he=null,Q=null,$=null,ge=null,Ne=null,ot=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,m=[],x=null,M=!1,g=null,p=null,w=null,R=null,b=null,D=null,P=null,f=new Ge(0,0,0),T=0,_=!1,v=null,S=null,A=null,L=null,z=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Z=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=Z>=2);let oe=null,de={};const Se=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),rt=new at().fromArray(Se),ut=new at().fromArray(Ve);function je(U,ne,se,he){const Q=new Uint8Array(4),$=n.createTexture();n.bindTexture(U,$),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<se;ge++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(ne+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return $}const K={};K[n.TEXTURE_2D]=je(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(ls),De(!1),_e(xc),J(n.CULL_FACE),dt(Vn);function J(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function pe(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Le(U,ne){return d[U]!==ne?(n.bindFramebuffer(U,ne),d[U]=ne,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ne),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function be(U,ne){let se=m,he=!1;if(U){se=h.get(ne),se===void 0&&(se=[],h.set(ne,se));const Q=U.textures;if(se.length!==Q.length||se[0]!==n.COLOR_ATTACHMENT0){for(let $=0,ge=Q.length;$<ge;$++)se[$]=n.COLOR_ATTACHMENT0+$;se.length=Q.length,he=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,he=!0);he&&n.drawBuffers(se)}function Xe(U){return x!==U?(n.useProgram(U),x=U,!0):!1}const Ut={[vi]:n.FUNC_ADD,[uh]:n.FUNC_SUBTRACT,[dh]:n.FUNC_REVERSE_SUBTRACT};Ut[fh]=n.MIN,Ut[hh]=n.MAX;const I={[ph]:n.ZERO,[mh]:n.ONE,[gh]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[yh]:n.SRC_ALPHA_SATURATE,[Sh]:n.DST_COLOR,[xh]:n.DST_ALPHA,[_h]:n.ONE_MINUS_SRC_COLOR,[Ua]:n.ONE_MINUS_SRC_ALPHA,[Mh]:n.ONE_MINUS_DST_COLOR,[vh]:n.ONE_MINUS_DST_ALPHA,[Th]:n.CONSTANT_COLOR,[Eh]:n.ONE_MINUS_CONSTANT_COLOR,[bh]:n.CONSTANT_ALPHA,[Ah]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(U,ne,se,he,Q,$,ge,Ne,ot,Je){if(U===Vn){M===!0&&(pe(n.BLEND),M=!1);return}if(M===!1&&(J(n.BLEND),M=!0),U!==ch){if(U!==g||Je!==_){if((p!==vi||b!==vi)&&(n.blendEquation(n.FUNC_ADD),p=vi,b=vi),Je)switch(U){case is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFunc(n.ONE,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,R=null,D=null,P=null,f.set(0,0,0),T=0,g=U,_=Je}return}Q=Q||ne,$=$||se,ge=ge||he,(ne!==p||Q!==b)&&(n.blendEquationSeparate(Ut[ne],Ut[Q]),p=ne,b=Q),(se!==w||he!==R||$!==D||ge!==P)&&(n.blendFuncSeparate(I[se],I[he],I[$],I[ge]),w=se,R=he,D=$,P=ge),(Ne.equals(f)===!1||ot!==T)&&(n.blendColor(Ne.r,Ne.g,Ne.b,ot),f.copy(Ne),T=ot),g=U,_=!1}function Fe(U,ne){U.side===Kt?pe(n.CULL_FACE):J(n.CULL_FACE);let se=U.side===$t;ne&&(se=!se),De(se),U.blending===is&&U.transparent===!1?dt(Vn):dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const he=U.stencilWrite;a.setTest(he),he&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function _e(U){U!==oh?(J(n.CULL_FACE),U!==S&&(U===xc?n.cullFace(n.BACK):U===ah?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),S=U}function ft(U){U!==A&&(X&&n.lineWidth(U),A=U)}function xe(U,ne,se){U?(J(n.POLYGON_OFFSET_FILL),(L!==ne||z!==se)&&(n.polygonOffset(ne,se),L=ne,z=se)):pe(n.POLYGON_OFFSET_FILL)}function Oe(U){U?J(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function bt(U){U===void 0&&(U=n.TEXTURE0+O-1),oe!==U&&(n.activeTexture(U),oe=U)}function _t(U,ne,se){se===void 0&&(oe===null?se=n.TEXTURE0+O-1:se=oe);let he=de[se];he===void 0&&(he={type:void 0,texture:void 0},de[se]=he),(he.type!==U||he.texture!==ne)&&(oe!==se&&(n.activeTexture(se),oe=se),n.bindTexture(U,ne||K[U]),he.type=U,he.texture=ne)}function C(){const U=de[oe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(U){rt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),rt.copy(U))}function Pe(U){ut.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function ye(U,ne){let se=c.get(ne);se===void 0&&(se=new WeakMap,c.set(ne,se));let he=se.get(U);he===void 0&&(he=n.getUniformBlockIndex(ne,U.name),se.set(U,he))}function le(U,ne){const he=c.get(ne).get(U);l.get(ne)!==he&&(n.uniformBlockBinding(ne,he,U.__bindingPointIndex),l.set(ne,he))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,de={},d={},h=new WeakMap,m=[],x=null,M=!1,g=null,p=null,w=null,R=null,b=null,D=null,P=null,f=new Ge(0,0,0),T=0,_=!1,v=null,S=null,A=null,L=null,z=null,rt.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:pe,bindFramebuffer:Le,drawBuffers:be,useProgram:Xe,setBlending:dt,setMaterial:Fe,setFlipSided:De,setCullFace:_e,setLineWidth:ft,setPolygonOffset:xe,setScissorTest:Oe,activeTexture:bt,bindTexture:_t,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:Me,texImage3D:te,updateUBOMapping:ye,uniformBlockBinding:le,texStorage2D:ie,texStorage3D:ve,texSubImage2D:q,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:Te,scissor:ue,viewport:Pe,reset:ze}}function Ax(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap;let d;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,y){return m?new OffscreenCanvas(C,y):mo("canvas")}function M(C,y,H){let q=1;const j=_t(C);if((j.width>H||j.height>H)&&(q=H/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(q*j.width),Te=Math.floor(q*j.height);d===void 0&&(d=x(Y,Te));const ie=y?x(Y,Te):d;return ie.width=Y,ie.height=Te,ie.getContext("2d").drawImage(C,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Te+")."),ie}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(C,y,H,q,j=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=y;if(y===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),y===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){const Te=j?ho:Ze.getTransfer(q);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=Te===it?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,y){let H;return C?y===null||y===Ei||y===$s?H=n.DEPTH24_STENCIL8:y===Bn?H=n.DEPTH32F_STENCIL8:y===Ks&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ei||y===$s?H=n.DEPTH_COMPONENT24:y===Bn?H=n.DEPTH_COMPONENT32F:y===Ks&&(H=n.DEPTH_COMPONENT16),H}function D(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==Cn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function P(C){const y=C.target;y.removeEventListener("dispose",P),T(y),y.isVideoTexture&&u.delete(y)}function f(C){const y=C.target;y.removeEventListener("dispose",f),v(y)}function T(C){const y=i.get(C);if(y.__webglInit===void 0)return;const H=C.source,q=h.get(H);if(q){const j=q[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(C),Object.keys(q).length===0&&h.delete(H)}i.remove(C)}function _(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const H=C.source,q=h.get(H);delete q[y.__cacheKey],o.memory.textures--}function v(C){const y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let j=0;j<y.__webglFramebuffer[q].length;j++)n.deleteFramebuffer(y.__webglFramebuffer[q][j]);else n.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)n.deleteFramebuffer(y.__webglFramebuffer[q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=C.textures;for(let q=0,j=H.length;q<j;q++){const Y=i.get(H[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(H[q])}i.remove(C)}let S=0;function A(){S=0}function L(){const C=S;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),S+=1,C}function z(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function O(C,y){const H=i.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function X(C,y){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){K(H,C,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function Z(C,y){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){K(H,C,y);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function W(C,y){const H=i.get(C);if(C.version>0&&H.__version!==C.version){J(H,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}const oe={[Wa]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},de={[rn]:n.NEAREST,[Fh]:n.NEAREST_MIPMAP_NEAREST,[lr]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[Oo]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},Se={[Bh]:n.NEVER,[qh]:n.ALWAYS,[Gh]:n.LESS,[yd]:n.LEQUAL,[Vh]:n.EQUAL,[Yh]:n.GEQUAL,[Wh]:n.GREATER,[Xh]:n.NOTEQUAL};function Ve(C,y){if(y.type===Bn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Cn||y.magFilter===Oo||y.magFilter===lr||y.magFilter===yi||y.minFilter===Cn||y.minFilter===Oo||y.minFilter===lr||y.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,oe[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,oe[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,oe[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,de[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Se[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===rn||y.minFilter!==lr&&y.minFilter!==yi||y.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function rt(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",P));const q=y.source;let j=h.get(q);j===void 0&&(j={},h.set(q,j));const Y=z(y);if(Y!==C.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[Y].usedTimes++;const Te=j[C.__cacheKey];Te!==void 0&&(j[C.__cacheKey].usedTimes--,Te.usedTimes===0&&_(y)),C.__cacheKey=Y,C.__webglTexture=j[Y].texture}return H}function ut(C,y,H){return Math.floor(Math.floor(C/H)/y)}function je(C,y,H,q){const Y=C.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,q,y.data);else{Y.sort((te,ue)=>te.start-ue.start);let Te=0;for(let te=1;te<Y.length;te++){const ue=Y[Te],Pe=Y[te],ye=ue.start+ue.count,le=ut(Pe.start,y.width,4),ze=ut(ue.start,y.width,4);Pe.start<=ye+1&&le===ze&&ut(Pe.start+Pe.count-1,y.width,4)===le?ue.count=Math.max(ue.count,Pe.start+Pe.count-ue.start):(++Te,Y[Te]=Pe)}Y.length=Te+1;const ie=n.getParameter(n.UNPACK_ROW_LENGTH),ve=n.getParameter(n.UNPACK_SKIP_PIXELS),Me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let te=0,ue=Y.length;te<ue;te++){const Pe=Y[te],ye=Math.floor(Pe.start/4),le=Math.ceil(Pe.count/4),ze=ye%y.width,U=Math.floor(ye/y.width),ne=le,se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,ze,U,ne,se,H,q,y.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ie),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function K(C,y,H){let q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=n.TEXTURE_3D);const j=rt(C,y),Y=y.source;t.bindTexture(q,C.__webglTexture,n.TEXTURE0+H);const Te=i.get(Y);if(Y.version!==Te.__version||j===!0){t.activeTexture(n.TEXTURE0+H);const ie=Ze.getPrimaries(Ze.workingColorSpace),ve=y.colorSpace===ri?null:Ze.getPrimaries(y.colorSpace),Me=y.colorSpace===ri||ie===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let te=M(y.image,!1,s.maxTextureSize);te=bt(y,te);const ue=r.convert(y.format,y.colorSpace),Pe=r.convert(y.type);let ye=R(y.internalFormat,ue,Pe,y.colorSpace,y.isVideoTexture);Ve(q,y);let le;const ze=y.mipmaps,U=y.isVideoTexture!==!0,ne=Te.__version===void 0||j===!0,se=Y.dataReady,he=D(y,te);if(y.isDepthTexture)ye=b(y.format===js,y.type),ne&&(U?t.texStorage2D(n.TEXTURE_2D,1,ye,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ye,te.width,te.height,0,ue,Pe,null));else if(y.isDataTexture)if(ze.length>0){U&&ne&&t.texStorage2D(n.TEXTURE_2D,he,ye,ze[0].width,ze[0].height);for(let Q=0,$=ze.length;Q<$;Q++)le=ze[Q],U?se&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,ue,Pe,le.data):t.texImage2D(n.TEXTURE_2D,Q,ye,le.width,le.height,0,ue,Pe,le.data);y.generateMipmaps=!1}else U?(ne&&t.texStorage2D(n.TEXTURE_2D,he,ye,te.width,te.height),se&&je(y,te,ue,Pe)):t.texImage2D(n.TEXTURE_2D,0,ye,te.width,te.height,0,ue,Pe,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ye,ze[0].width,ze[0].height,te.depth);for(let Q=0,$=ze.length;Q<$;Q++)if(le=ze[Q],y.format!==vn)if(ue!==null)if(U){if(se)if(y.layerUpdates.size>0){const ge=jc(le.width,le.height,y.format,y.type);for(const Ne of y.layerUpdates){const ot=le.data.subarray(Ne*ge/le.data.BYTES_PER_ELEMENT,(Ne+1)*ge/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Ne,le.width,le.height,1,ue,ot)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,te.depth,ue,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,ye,le.width,le.height,te.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,te.depth,ue,Pe,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,ye,le.width,le.height,te.depth,0,ue,Pe,le.data)}else{U&&ne&&t.texStorage2D(n.TEXTURE_2D,he,ye,ze[0].width,ze[0].height);for(let Q=0,$=ze.length;Q<$;Q++)le=ze[Q],y.format!==vn?ue!==null?U?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,ue,le.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,ye,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?se&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,ue,Pe,le.data):t.texImage2D(n.TEXTURE_2D,Q,ye,le.width,le.height,0,ue,Pe,le.data)}else if(y.isDataArrayTexture)if(U){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ye,te.width,te.height,te.depth),se)if(y.layerUpdates.size>0){const Q=jc(te.width,te.height,y.format,y.type);for(const $ of y.layerUpdates){const ge=te.data.subarray($*Q/te.data.BYTES_PER_ELEMENT,($+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,te.width,te.height,1,ue,Pe,ge)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ue,Pe,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ye,te.width,te.height,te.depth,0,ue,Pe,te.data);else if(y.isData3DTexture)U?(ne&&t.texStorage3D(n.TEXTURE_3D,he,ye,te.width,te.height,te.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ue,Pe,te.data)):t.texImage3D(n.TEXTURE_3D,0,ye,te.width,te.height,te.depth,0,ue,Pe,te.data);else if(y.isFramebufferTexture){if(ne)if(U)t.texStorage2D(n.TEXTURE_2D,he,ye,te.width,te.height);else{let Q=te.width,$=te.height;for(let ge=0;ge<he;ge++)t.texImage2D(n.TEXTURE_2D,ge,ye,Q,$,0,ue,Pe,null),Q>>=1,$>>=1}}else if(ze.length>0){if(U&&ne){const Q=_t(ze[0]);t.texStorage2D(n.TEXTURE_2D,he,ye,Q.width,Q.height)}for(let Q=0,$=ze.length;Q<$;Q++)le=ze[Q],U?se&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ue,Pe,le):t.texImage2D(n.TEXTURE_2D,Q,ye,ue,Pe,le);y.generateMipmaps=!1}else if(U){if(ne){const Q=_t(te);t.texStorage2D(n.TEXTURE_2D,he,ye,Q.width,Q.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Pe,te)}else t.texImage2D(n.TEXTURE_2D,0,ye,ue,Pe,te);g(y)&&p(q),Te.__version=Y.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function J(C,y,H){if(y.image.length!==6)return;const q=rt(C,y),j=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const Y=i.get(j);if(j.version!==Y.__version||q===!0){t.activeTexture(n.TEXTURE0+H);const Te=Ze.getPrimaries(Ze.workingColorSpace),ie=y.colorSpace===ri?null:Ze.getPrimaries(y.colorSpace),ve=y.colorSpace===ri||Te===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Me=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let $=0;$<6;$++)!Me&&!te?ue[$]=M(y.image[$],!0,s.maxCubemapSize):ue[$]=te?y.image[$].image:y.image[$],ue[$]=bt(y,ue[$]);const Pe=ue[0],ye=r.convert(y.format,y.colorSpace),le=r.convert(y.type),ze=R(y.internalFormat,ye,le,y.colorSpace),U=y.isVideoTexture!==!0,ne=Y.__version===void 0||q===!0,se=j.dataReady;let he=D(y,Pe);Ve(n.TEXTURE_CUBE_MAP,y);let Q;if(Me){U&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,ze,Pe.width,Pe.height);for(let $=0;$<6;$++){Q=ue[$].mipmaps;for(let ge=0;ge<Q.length;ge++){const Ne=Q[ge];y.format!==vn?ye!==null?U?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,0,0,Ne.width,Ne.height,ye,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,ze,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,0,0,Ne.width,Ne.height,ye,le,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,ze,Ne.width,Ne.height,0,ye,le,Ne.data)}}}else{if(Q=y.mipmaps,U&&ne){Q.length>0&&he++;const $=_t(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,ze,$.width,$.height)}for(let $=0;$<6;$++)if(te){U?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ue[$].width,ue[$].height,ye,le,ue[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,ue[$].width,ue[$].height,0,ye,le,ue[$].data);for(let ge=0;ge<Q.length;ge++){const ot=Q[ge].image[$].image;U?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,0,0,ot.width,ot.height,ye,le,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,ze,ot.width,ot.height,0,ye,le,ot.data)}}else{U?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ye,le,ue[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,ye,le,ue[$]);for(let ge=0;ge<Q.length;ge++){const Ne=Q[ge];U?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,0,0,ye,le,Ne.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,ze,ye,le,Ne.image[$])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),Y.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function pe(C,y,H,q,j,Y){const Te=r.convert(H.format,H.colorSpace),ie=r.convert(H.type),ve=R(H.internalFormat,Te,ie,H.colorSpace),Me=i.get(y),te=i.get(H);if(te.__renderTarget=y,!Me.__hasExternalTextures){const ue=Math.max(1,y.width>>Y),Pe=Math.max(1,y.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,ve,ue,Pe,y.depth,0,Te,ie,null):t.texImage2D(j,Y,ve,ue,Pe,0,Te,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,j,te.__webglTexture,0,ft(y)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,j,te.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(C,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const q=y.depthTexture,j=q&&q.isDepthTexture?q.type:null,Y=b(y.stencilBuffer,j),Te=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=ft(y);xe(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,Y,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,C)}else{const q=y.textures;for(let j=0;j<q.length;j++){const Y=q[j],Te=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),ve=R(Y.internalFormat,Te,ie,Y.colorSpace),Me=ft(y);H&&xe(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ve,y.width,y.height):xe(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ve,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ve,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),O(y.depthTexture,0);const j=q.__webglTexture,Y=ft(y);if(y.depthTexture.format===Zs)xe(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(y.depthTexture.format===js)xe(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Xe(C){const y=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const q=C.texture.mipmaps;q&&q.length>0?be(y.__webglFramebuffer[0],C):be(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=n.createRenderbuffer(),Le(y.__webglDepthbuffer[q],C,!1);else{const j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Le(y.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(C,y,H){const q=i.get(C);y!==void 0&&pe(q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Xe(C)}function I(C){const y=C.texture,H=i.get(C),q=i.get(y);C.addEventListener("dispose",f);const j=C.textures,Y=C.isWebGLCubeRenderTarget===!0,Te=j.length>1;if(Te||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=y.version,o.memory.textures++),Y){H.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ie]=[];for(let ve=0;ve<y.mipmaps.length;ve++)H.__webglFramebuffer[ie][ve]=n.createFramebuffer()}else H.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ie=0;ie<y.mipmaps.length;ie++)H.__webglFramebuffer[ie]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ie=0,ve=j.length;ie<ve;ie++){const Me=i.get(j[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&xe(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ie=0;ie<j.length;ie++){const ve=j[ie];H.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ie]);const Me=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),ue=R(ve.internalFormat,Me,te,ve.colorSpace,C.isXRRenderTarget===!0),Pe=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,ue,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,H.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,y);for(let ie=0;ie<6;ie++)if(y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)pe(H.__webglFramebuffer[ie][ve],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve);else pe(H.__webglFramebuffer[ie],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);g(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ie=0,ve=j.length;ie<ve;ie++){const Me=j[ie],te=i.get(Me);let ue=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),Ve(ue,Me),pe(H.__webglFramebuffer,C,Me,n.COLOR_ATTACHMENT0+ie,ue,0),g(Me)&&p(ue)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,q.__webglTexture),Ve(ie,y),y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)pe(H.__webglFramebuffer[ve],C,y,n.COLOR_ATTACHMENT0,ie,ve);else pe(H.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,ie,0);g(y)&&p(ie),t.unbindTexture()}C.depthBuffer&&Xe(C)}function dt(C){const y=C.textures;for(let H=0,q=y.length;H<q;H++){const j=y[H];if(g(j)){const Y=w(C),Te=i.get(j).__webglTexture;t.bindTexture(Y,Te),p(Y),t.unbindTexture()}}}const Fe=[],De=[];function _e(C){if(C.samples>0){if(xe(C)===!1){const y=C.textures,H=C.width,q=C.height;let j=n.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(C),ie=y.length>1;if(ie)for(let Me=0;Me<y.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const ve=C.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Me=0;Me<y.length;Me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);const te=i.get(y[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,H,q,0,0,H,q,j,n.NEAREST),l===!0&&(Fe.length=0,De.length=0,Fe.push(n.COLOR_ATTACHMENT0+Me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Fe.push(Y),De.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<y.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);const te=i.get(y[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function xe(C){const y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Oe(C){const y=o.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function bt(C,y){const H=C.colorSpace,q=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==ds&&H!==ri&&(Ze.getTransfer(H)===it?(q!==vn||j!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=A,this.setTexture2D=O,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=Ut,this.setupRenderTarget=I,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe}function Rx(n,e){function t(i,s=ri){let r;const o=Ze.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_d)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pd)return n.BYTE;if(i===md)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===xd)return n.ALPHA;if(i===vd)return n.RGB;if(i===vn)return n.RGBA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Sd)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===Md)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===jr||i===Jr||i===Qr||i===eo)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ya||i===qa||i===Ka||i===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===ja||i===Ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===ja)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qa||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===ul||i===dl||i===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===el)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===pl||i===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hl)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gl||i===_l||i===xl||i===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`;class Px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Hd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Vt({vertexShader:Cx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Co(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dx extends vs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,x=null;const M=typeof XRWebGLBinding<"u",g=new Px,p={},w=t.getContextAttributes();let R=null,b=null;const D=[],P=[],f=new Re;let T=null;const _=new dn;_.viewport=new at;const v=new dn;v.viewport=new at;const S=[_,v],A=new qp;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=D[K];return J===void 0&&(J=new aa,D[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=D[K];return J===void 0&&(J=new aa,D[K]=J),J.getGripSpace()},this.getHand=function(K){let J=D[K];return J===void 0&&(J=new aa,D[K]=J),J.getHandSpace()};function O(K){const J=P.indexOf(K.inputSource);if(J===-1)return;const pe=D[J];pe!==void 0&&(pe.update(K.inputSource,K.frame,c||o),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<D.length;K++){const J=P[K];J!==null&&(P[K]=null,D[K].disconnect(J))}L=null,z=null,g.reset();for(const K in p)delete p[K];e.setRenderTarget(R),m=null,h=null,d=null,s=null,b=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(f.width,f.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),w.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Le=null,be=null;w.depth&&(be=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=w.stencil?js:Zs,Le=w.stencil?$s:Ei);const Xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Xe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new on(h.textureWidth,h.textureHeight,{format:vn,type:Mn,depthTexture:new zd(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const pe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new on(m.framebufferWidth,m.framebufferHeight,{format:vn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(K){for(let J=0;J<K.removed.length;J++){const pe=K.removed[J],Le=P.indexOf(pe);Le>=0&&(P[Le]=null,D[Le].disconnect(pe))}for(let J=0;J<K.added.length;J++){const pe=K.added[J];let Le=P.indexOf(pe);if(Le===-1){for(let Xe=0;Xe<D.length;Xe++)if(Xe>=P.length){P.push(pe),Le=Xe;break}else if(P[Xe]===null){P[Xe]=pe,Le=Xe;break}if(Le===-1)break}const be=D[Le];be&&be.connect(pe)}}const W=new N,oe=new N;function de(K,J,pe){W.setFromMatrixPosition(J.matrixWorld),oe.setFromMatrixPosition(pe.matrixWorld);const Le=W.distanceTo(oe),be=J.projectionMatrix.elements,Xe=pe.projectionMatrix.elements,Ut=be[14]/(be[10]-1),I=be[14]/(be[10]+1),dt=(be[9]+1)/be[5],Fe=(be[9]-1)/be[5],De=(be[8]-1)/be[0],_e=(Xe[8]+1)/Xe[0],ft=Ut*De,xe=Ut*_e,Oe=Le/(-De+_e),bt=Oe*-De;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(bt),K.translateZ(Oe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),be[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const _t=Ut+Oe,C=I+Oe,y=ft-bt,H=xe+(Le-bt),q=dt*I/C*_t,j=Fe*I/C*_t;K.projectionMatrix.makePerspective(y,H,q,j,_t,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Se(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,pe=K.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),A.near=v.near=_.near=J,A.far=v.far=_.far=pe,(L!==A.near||z!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,z=A.far),A.layers.mask=K.layers.mask|6,_.layers.mask=A.layers.mask&3,v.layers.mask=A.layers.mask&5;const Le=K.parent,be=A.cameras;Se(A,Le);for(let Xe=0;Xe<be.length;Xe++)Se(be[Xe],Le);be.length===2?de(A,_,v):A.projectionMatrix.copy(_.projectionMatrix),Ve(K,A,Le)};function Ve(K,J,pe){pe===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Js*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(K){return p[K]};let rt=null;function ut(K,J){if(u=J.getViewerPose(c||o),x=J,u!==null){const pe=u.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Le=!1;pe.length!==A.cameras.length&&(A.cameras.length=0,Le=!0);for(let I=0;I<pe.length;I++){const dt=pe[I];let Fe=null;if(m!==null)Fe=m.getViewport(dt);else{const _e=d.getViewSubImage(h,dt);Fe=_e.viewport,I===0&&(e.setRenderTargetTextures(b,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(b))}let De=S[I];De===void 0&&(De=new dn,De.layers.enable(I),De.viewport=new at,S[I]=De),De.matrix.fromArray(dt.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(dt.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),I===0&&(A.matrix.copy(De.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Le===!0&&A.cameras.push(De)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const I=d.getDepthInformation(pe[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(be&&be.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let I=0;I<pe.length;I++){const dt=pe[I].camera;if(dt){let Fe=p[dt];Fe||(Fe=new Hd,p[dt]=Fe);const De=d.getCameraImage(dt);Fe.sourceTexture=De}}}}for(let pe=0;pe<D.length;pe++){const Le=P[pe],be=D[pe];Le!==null&&be!==void 0&&be.update(Le,J,c||o)}rt&&rt(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),x=null}const je=new Bd;je.setAnimationLoop(ut),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}}const gi=new Kn,Ix=new gt;function Lx(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Pd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,R,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&m(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,R):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$t&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$t&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=e.get(p),R=w.envMap,b=w.envMapRotation;R&&(g.envMap.value=R,gi.copy(b),gi.x*=-1,gi.y*=-1,gi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(gi)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=R*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ux(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,R){const b=R.program;i.uniformBlockBinding(w,b)}function c(w,R){let b=s[w.id];b===void 0&&(x(w),b=u(w),s[w.id]=b,w.addEventListener("dispose",g));const D=R.program;i.updateUBOMapping(w,D);const P=e.render.frame;r[w.id]!==P&&(h(w),r[w.id]=P)}function u(w){const R=d();w.__bindingPointIndex=R;const b=n.createBuffer(),D=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,D,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,b),b}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const R=s[w.id],b=w.uniforms,D=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let P=0,f=b.length;P<f;P++){const T=Array.isArray(b[P])?b[P]:[b[P]];for(let _=0,v=T.length;_<v;_++){const S=T[_];if(m(S,P,_,D)===!0){const A=S.__offset,L=Array.isArray(S.value)?S.value:[S.value];let z=0;for(let O=0;O<L.length;O++){const X=L[O],Z=M(X);typeof X=="number"||typeof X=="boolean"?(S.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,A+z,S.__data)):X.isMatrix3?(S.__data[0]=X.elements[0],S.__data[1]=X.elements[1],S.__data[2]=X.elements[2],S.__data[3]=0,S.__data[4]=X.elements[3],S.__data[5]=X.elements[4],S.__data[6]=X.elements[5],S.__data[7]=0,S.__data[8]=X.elements[6],S.__data[9]=X.elements[7],S.__data[10]=X.elements[8],S.__data[11]=0):(X.toArray(S.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,R,b,D){const P=w.value,f=R+"_"+b;if(D[f]===void 0)return typeof P=="number"||typeof P=="boolean"?D[f]=P:D[f]=P.clone(),!0;{const T=D[f];if(typeof P=="number"||typeof P=="boolean"){if(T!==P)return D[f]=P,!0}else if(T.equals(P)===!1)return T.copy(P),!0}return!1}function x(w){const R=w.uniforms;let b=0;const D=16;for(let f=0,T=R.length;f<T;f++){const _=Array.isArray(R[f])?R[f]:[R[f]];for(let v=0,S=_.length;v<S;v++){const A=_[v],L=Array.isArray(A.value)?A.value:[A.value];for(let z=0,O=L.length;z<O;z++){const X=L[z],Z=M(X),W=b%D,oe=W%Z.boundary,de=W+oe;b+=oe,de!==0&&D-de<Z.storage&&(b+=D-de),A.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=b,b+=Z.storage}}}const P=b%D;return P>0&&(b+=D-P),w.__size=b,w.__cache={},this}function M(w){const R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=48,R.storage=48):w.isMatrix4?(R.boundary=64,R.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),R}function g(w){const R=w.target;R.removeEventListener("dispose",g);const b=o.indexOf(R.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Nx{constructor(e={}){const{canvas:t=dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),M=new Int32Array(4);let g=null,p=null;const w=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let D=!1;this._outputColorSpace=sn;let P=0,f=0,T=null,_=-1,v=null;const S=new at,A=new at;let L=null;const z=new Ge(0);let O=0,X=t.width,Z=t.height,W=1,oe=null,de=null;const Se=new at(0,0,X,Z),Ve=new at(0,0,X,Z);let rt=!1;const ut=new Fd;let je=!1,K=!1;const J=new gt,pe=new N,Le=new at,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Ut(){return T===null?W:1}let I=i;function dt(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ul}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Q,!1),I===null){const F="webgl2";if(I=dt(F,E),I===null)throw dt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Fe,De,_e,ft,xe,Oe,bt,_t,C,y,H,q,j,Y,Te,ie,ve,Me,te,ue,Pe,ye,le,ze;function U(){Fe=new Xg(I),Fe.init(),ye=new Rx(I,Fe),De=new zg(I,Fe,e,ye),_e=new bx(I,Fe),De.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),ft=new Kg(I),xe=new fx,Oe=new Ax(I,Fe,_e,xe,De,ye,ft),bt=new Og(b),_t=new Wg(b),C=new em(I),le=new Fg(I,C),y=new Yg(I,C,ft,le),H=new Zg(I,y,C,ft),te=new $g(I,De,Oe),ie=new Hg(xe),q=new dx(b,bt,_t,Fe,De,le,ie),j=new Lx(b,xe),Y=new px,Te=new Sx(Fe),Me=new Ng(b,bt,_t,_e,H,m,l),ve=new Tx(b,H,De),ze=new Ux(I,ft,De,_e),ue=new kg(I,Fe,ft),Pe=new qg(I,Fe,ft),ft.programs=q.programs,b.capabilities=De,b.extensions=Fe,b.properties=xe,b.renderLists=Y,b.shadowMap=ve,b.state=_e,b.info=ft}U();const ne=new Dx(b,I);this.xr=ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(X,Z,!1))},this.getSize=function(E){return E.set(X,Z)},this.setSize=function(E,F,B=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,Z=F,t.width=Math.floor(E*W),t.height=Math.floor(F*W),B===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(X*W,Z*W).floor()},this.setDrawingBufferSize=function(E,F,B){X=E,Z=F,W=B,t.width=Math.floor(E*B),t.height=Math.floor(F*B),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(S)},this.getViewport=function(E){return E.copy(Se)},this.setViewport=function(E,F,B,G){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,F,B,G),_e.viewport(S.copy(Se).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Ve)},this.setScissor=function(E,F,B,G){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,F,B,G),_e.scissor(A.copy(Ve).multiplyScalar(W).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){_e.setScissorTest(rt=E)},this.setOpaqueSort=function(E){oe=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,B=!0){let G=0;if(E){let k=!1;if(T!==null){const ee=T.texture.format;k=ee===Ol||ee===Hl||ee===zl}if(k){const ee=T.texture.type,ce=ee===Mn||ee===Ei||ee===Ks||ee===$s||ee===Fl||ee===kl,me=Me.getClearColor(),fe=Me.getClearAlpha(),we=me.r,Ie=me.g,Ae=me.b;ce?(x[0]=we,x[1]=Ie,x[2]=Ae,x[3]=fe,I.clearBufferuiv(I.COLOR,0,x)):(M[0]=we,M[1]=Ie,M[2]=Ae,M[3]=fe,I.clearBufferiv(I.COLOR,0,M))}else G|=I.COLOR_BUFFER_BIT}F&&(G|=I.DEPTH_BUFFER_BIT),B&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),Me.dispose(),Y.dispose(),Te.dispose(),xe.dispose(),bt.dispose(),_t.dispose(),H.dispose(),le.dispose(),ze.dispose(),q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",yn),ne.removeEventListener("sessionend",fc),ci.stop()};function se(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=ft.autoReset,F=ve.enabled,B=ve.autoUpdate,G=ve.needsUpdate,k=ve.type;U(),ft.autoReset=E,ve.enabled=F,ve.autoUpdate=B,ve.needsUpdate=G,ve.type=k}function Q(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $(E){const F=E.target;F.removeEventListener("dispose",$),ge(F)}function ge(E){Ne(E),xe.remove(E)}function Ne(E){const F=xe.get(E).programs;F!==void 0&&(F.forEach(function(B){q.releaseProgram(B)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,B,G,k,ee){F===null&&(F=be);const ce=k.isMesh&&k.matrixWorld.determinant()<0,me=eh(E,F,B,G,k);_e.setMaterial(G,ce);let fe=B.index,we=1;if(G.wireframe===!0){if(fe=y.getWireframeAttribute(B),fe===void 0)return;we=2}const Ie=B.drawRange,Ae=B.attributes.position;let We=Ie.start*we,nt=(Ie.start+Ie.count)*we;ee!==null&&(We=Math.max(We,ee.start*we),nt=Math.min(nt,(ee.start+ee.count)*we)),fe!==null?(We=Math.max(We,0),nt=Math.min(nt,fe.count)):Ae!=null&&(We=Math.max(We,0),nt=Math.min(nt,Ae.count));const mt=nt-We;if(mt<0||mt===1/0)return;le.setup(k,G,me,B,fe);let lt,st=ue;if(fe!==null&&(lt=C.get(fe),st=Pe,st.setIndex(lt)),k.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*Ut()),st.setMode(I.LINES)):st.setMode(I.TRIANGLES);else if(k.isLine){let Ce=G.linewidth;Ce===void 0&&(Ce=1),_e.setLineWidth(Ce*Ut()),k.isLineSegments?st.setMode(I.LINES):k.isLineLoop?st.setMode(I.LINE_LOOP):st.setMode(I.LINE_STRIP)}else k.isPoints?st.setMode(I.POINTS):k.isSprite&&st.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))st.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ce=k._multiDrawStarts,ht=k._multiDrawCounts,Ke=k._multiDrawCount,jt=fe?C.get(fe).bytesPerElement:1,bi=xe.get(G).currentProgram.getUniforms();for(let Jt=0;Jt<Ke;Jt++)bi.setValue(I,"_gl_DrawID",Jt),st.render(Ce[Jt]/jt,ht[Jt])}else if(k.isInstancedMesh)st.renderInstances(We,mt,k.count);else if(B.isInstancedBufferGeometry){const Ce=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ht=Math.min(B.instanceCount,Ce);st.renderInstances(We,mt,ht)}else st.render(We,mt)};function ot(E,F,B){E.transparent===!0&&E.side===Kt&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,ar(E,F,B),E.side=ai,E.needsUpdate=!0,ar(E,F,B),E.side=Kt):ar(E,F,B)}this.compile=function(E,F,B=null){B===null&&(B=E),p=Te.get(B),p.init(F),R.push(p),B.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==B&&E.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const G=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ee=k.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){const me=ee[ce];ot(me,B,k),G.add(me)}else ot(ee,B,k),G.add(ee)}),p=R.pop(),G},this.compileAsync=function(E,F,B=null){const G=this.compile(E,F,B);return new Promise(k=>{function ee(){if(G.forEach(function(ce){xe.get(ce).currentProgram.isReady()&&G.delete(ce)}),G.size===0){k(E);return}setTimeout(ee,10)}Fe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Je=null;function In(E){Je&&Je(E)}function yn(){ci.stop()}function fc(){ci.start()}const ci=new Bd;ci.setAnimationLoop(In),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(E){Je=E,ne.setAnimationLoop(E),E===null?ci.stop():ci.start()},ne.addEventListener("sessionstart",yn),ne.addEventListener("sessionend",fc),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(F),F=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,F,T),p=Te.get(E,R.length),p.init(F),R.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ut.setFromProjectionMatrix(J,wn,F.reversedDepth),K=this.localClippingEnabled,je=ie.init(this.clippingPlanes,K),g=Y.get(E,w.length),g.init(),w.push(g),ne.enabled===!0&&ne.isPresenting===!0){const ee=b.xr.getDepthSensingMesh();ee!==null&&zo(ee,F,-1/0,b.sortObjects)}zo(E,F,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(oe,de),Xe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Xe&&Me.addToRenderList(g,E),this.info.render.frame++,je===!0&&ie.beginShadows();const B=p.state.shadowsArray;ve.render(B,E,F),je===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ee=F.cameras;if(k.length>0)for(let ce=0,me=ee.length;ce<me;ce++){const fe=ee[ce];pc(G,k,E,fe)}Xe&&Me.render(E);for(let ce=0,me=ee.length;ce<me;ce++){const fe=ee[ce];hc(g,E,fe,fe.viewport)}}else k.length>0&&pc(G,k,E,F),Xe&&Me.render(E),hc(g,E,F);T!==null&&f===0&&(Oe.updateMultisampleRenderTarget(T),Oe.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(b,E,F),le.resetDefaultState(),_=-1,v=null,R.pop(),R.length>0?(p=R[R.length-1],je===!0&&ie.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function zo(E,F,B,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ut.intersectsSprite(E)){G&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);const ce=H.update(E),me=E.material;me.visible&&g.push(E,ce,me,B,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ut.intersectsObject(E))){const ce=H.update(E),me=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Le.copy(ce.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(me)){const fe=ce.groups;for(let we=0,Ie=fe.length;we<Ie;we++){const Ae=fe[we],We=me[Ae.materialIndex];We&&We.visible&&g.push(E,ce,We,B,Le.z,Ae)}}else me.visible&&g.push(E,ce,me,B,Le.z,null)}}const ee=E.children;for(let ce=0,me=ee.length;ce<me;ce++)zo(ee[ce],F,B,G)}function hc(E,F,B,G){const k=E.opaque,ee=E.transmissive,ce=E.transparent;p.setupLightsView(B),je===!0&&ie.setGlobalState(b.clippingPlanes,B),G&&_e.viewport(S.copy(G)),k.length>0&&or(k,F,B),ee.length>0&&or(ee,F,B),ce.length>0&&or(ce,F,B),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function pc(E,F,B,G){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new on(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Wn:Mn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const ee=p.state.transmissionRenderTarget[G.id],ce=G.viewport||S;ee.setSize(ce.z*b.transmissionResolutionScale,ce.w*b.transmissionResolutionScale);const me=b.getRenderTarget(),fe=b.getActiveCubeFace(),we=b.getActiveMipmapLevel();b.setRenderTarget(ee),b.getClearColor(z),O=b.getClearAlpha(),O<1&&b.setClearColor(16777215,.5),b.clear(),Xe&&Me.render(B);const Ie=b.toneMapping;b.toneMapping=oi;const Ae=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),je===!0&&ie.setGlobalState(b.clippingPlanes,G),or(E,B,G),Oe.updateMultisampleRenderTarget(ee),Oe.updateRenderTargetMipmap(ee),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let nt=0,mt=F.length;nt<mt;nt++){const lt=F[nt],st=lt.object,Ce=lt.geometry,ht=lt.material,Ke=lt.group;if(ht.side===Kt&&st.layers.test(G.layers)){const jt=ht.side;ht.side=$t,ht.needsUpdate=!0,mc(st,B,G,Ce,ht,Ke),ht.side=jt,ht.needsUpdate=!0,We=!0}}We===!0&&(Oe.updateMultisampleRenderTarget(ee),Oe.updateRenderTargetMipmap(ee))}b.setRenderTarget(me,fe,we),b.setClearColor(z,O),Ae!==void 0&&(G.viewport=Ae),b.toneMapping=Ie}function or(E,F,B){const G=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ee=E.length;k<ee;k++){const ce=E[k],me=ce.object,fe=ce.geometry,we=ce.group;let Ie=ce.material;Ie.allowOverride===!0&&G!==null&&(Ie=G),me.layers.test(B.layers)&&mc(me,F,B,fe,Ie,we)}}function mc(E,F,B,G,k,ee){E.onBeforeRender(b,F,B,G,k,ee),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(b,F,B,G,E,ee),k.transparent===!0&&k.side===Kt&&k.forceSinglePass===!1?(k.side=$t,k.needsUpdate=!0,b.renderBufferDirect(B,F,G,k,E,ee),k.side=ai,k.needsUpdate=!0,b.renderBufferDirect(B,F,G,k,E,ee),k.side=Kt):b.renderBufferDirect(B,F,G,k,E,ee),E.onAfterRender(b,F,B,G,k,ee)}function ar(E,F,B){F.isScene!==!0&&(F=be);const G=xe.get(E),k=p.state.lights,ee=p.state.shadowsArray,ce=k.state.version,me=q.getParameters(E,k.state,ee,F,B),fe=q.getProgramCacheKey(me);let we=G.programs;G.environment=E.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(E.isMeshStandardMaterial?_t:bt).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,we===void 0&&(E.addEventListener("dispose",$),we=new Map,G.programs=we);let Ie=we.get(fe);if(Ie!==void 0){if(G.currentProgram===Ie&&G.lightsStateVersion===ce)return _c(E,me),Ie}else me.uniforms=q.getUniforms(E),E.onBeforeCompile(me,b),Ie=q.acquireProgram(me,fe),we.set(fe,Ie),G.uniforms=me.uniforms;const Ae=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=ie.uniform),_c(E,me),G.needsLights=nh(E),G.lightsStateVersion=ce,G.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.lightProbe.value=k.state.probe,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.directionalShadowMap.value=k.state.directionalShadowMap,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotShadowMap.value=k.state.spotShadowMap,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMap.value=k.state.pointShadowMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Ie,G.uniformsList=null,Ie}function gc(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=to.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function _c(E,F){const B=xe.get(E);B.outputColorSpace=F.outputColorSpace,B.batching=F.batching,B.batchingColor=F.batchingColor,B.instancing=F.instancing,B.instancingColor=F.instancingColor,B.instancingMorph=F.instancingMorph,B.skinning=F.skinning,B.morphTargets=F.morphTargets,B.morphNormals=F.morphNormals,B.morphColors=F.morphColors,B.morphTargetsCount=F.morphTargetsCount,B.numClippingPlanes=F.numClippingPlanes,B.numIntersection=F.numClipIntersection,B.vertexAlphas=F.vertexAlphas,B.vertexTangents=F.vertexTangents,B.toneMapping=F.toneMapping}function eh(E,F,B,G,k){F.isScene!==!0&&(F=be),Oe.resetTextureUnits();const ee=F.fog,ce=G.isMeshStandardMaterial?F.environment:null,me=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ds,fe=(G.isMeshStandardMaterial?_t:bt).get(G.envMap||ce),we=G.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ie=!!B.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!B.morphAttributes.position,We=!!B.morphAttributes.normal,nt=!!B.morphAttributes.color;let mt=oi;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(mt=b.toneMapping);const lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,st=lt!==void 0?lt.length:0,Ce=xe.get(G),ht=p.state.lights;if(je===!0&&(K===!0||E!==v)){const zt=E===v&&G.id===_;ie.setState(G,E,zt)}let Ke=!1;G.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==ht.state.version||Ce.outputColorSpace!==me||k.isBatchedMesh&&Ce.batching===!1||!k.isBatchedMesh&&Ce.batching===!0||k.isBatchedMesh&&Ce.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ce.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ce.instancing===!1||!k.isInstancedMesh&&Ce.instancing===!0||k.isSkinnedMesh&&Ce.skinning===!1||!k.isSkinnedMesh&&Ce.skinning===!0||k.isInstancedMesh&&Ce.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ce.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ce.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ce.instancingMorph===!1&&k.morphTexture!==null||Ce.envMap!==fe||G.fog===!0&&Ce.fog!==ee||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ie.numPlanes||Ce.numIntersection!==ie.numIntersection)||Ce.vertexAlphas!==we||Ce.vertexTangents!==Ie||Ce.morphTargets!==Ae||Ce.morphNormals!==We||Ce.morphColors!==nt||Ce.toneMapping!==mt||Ce.morphTargetsCount!==st)&&(Ke=!0):(Ke=!0,Ce.__version=G.version);let jt=Ce.currentProgram;Ke===!0&&(jt=ar(G,F,k));let bi=!1,Jt=!1,Es=!1;const pt=jt.getUniforms(),ln=Ce.uniforms;if(_e.useProgram(jt.program)&&(bi=!0,Jt=!0,Es=!0),G.id!==_&&(_=G.id,Jt=!0),bi||v!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pt.setValue(I,"projectionMatrix",E.projectionMatrix),pt.setValue(I,"viewMatrix",E.matrixWorldInverse);const Xt=pt.map.cameraPosition;Xt!==void 0&&Xt.setValue(I,pe.setFromMatrixPosition(E.matrixWorld)),De.logarithmicDepthBuffer&&pt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Jt=!0,Es=!0)}if(k.isSkinnedMesh){pt.setOptional(I,k,"bindMatrix"),pt.setOptional(I,k,"bindMatrixInverse");const zt=k.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),pt.setValue(I,"boneTexture",zt.boneTexture,Oe))}k.isBatchedMesh&&(pt.setOptional(I,k,"batchingTexture"),pt.setValue(I,"batchingTexture",k._matricesTexture,Oe),pt.setOptional(I,k,"batchingIdTexture"),pt.setValue(I,"batchingIdTexture",k._indirectTexture,Oe),pt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&pt.setValue(I,"batchingColorTexture",k._colorsTexture,Oe));const cn=B.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&te.update(k,B,jt),(Jt||Ce.receiveShadow!==k.receiveShadow)&&(Ce.receiveShadow=k.receiveShadow,pt.setValue(I,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ln.envMap.value=fe,ln.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),Jt&&(pt.setValue(I,"toneMappingExposure",b.toneMappingExposure),Ce.needsLights&&th(ln,Es),ee&&G.fog===!0&&j.refreshFogUniforms(ln,ee),j.refreshMaterialUniforms(ln,G,W,Z,p.state.transmissionRenderTarget[E.id]),to.upload(I,gc(Ce),ln,Oe)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(to.upload(I,gc(Ce),ln,Oe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pt.setValue(I,"center",k.center),pt.setValue(I,"modelViewMatrix",k.modelViewMatrix),pt.setValue(I,"normalMatrix",k.normalMatrix),pt.setValue(I,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const zt=G.uniformsGroups;for(let Xt=0,Ho=zt.length;Xt<Ho;Xt++){const ui=zt[Xt];ze.update(ui,jt),ze.bind(ui,jt)}}return jt}function th(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function nh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return f},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,F,B){const G=xe.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),xe.get(E.texture).__webglTexture=F,xe.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:B,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const B=xe.get(E);B.__webglFramebuffer=F,B.__useDefaultFramebuffer=F===void 0};const ih=I.createFramebuffer();this.setRenderTarget=function(E,F=0,B=0){T=E,P=F,f=B;let G=!0,k=null,ee=!1,ce=!1;if(E){const fe=xe.get(E);if(fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(fe.__webglFramebuffer===void 0)Oe.setupRenderTarget(E);else if(fe.__hasExternalTextures)Oe.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ae=E.depthTexture;if(fe.__boundDepthTexture!==Ae){if(Ae!==null&&xe.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(E)}}const we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ce=!0);const Ie=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ie[F])?k=Ie[F][B]:k=Ie[F],ee=!0):E.samples>0&&Oe.useMultisampledRTT(E)===!1?k=xe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ie)?k=Ie[B]:k=Ie,S.copy(E.viewport),A.copy(E.scissor),L=E.scissorTest}else S.copy(Se).multiplyScalar(W).floor(),A.copy(Ve).multiplyScalar(W).floor(),L=rt;if(B!==0&&(k=ih),_e.bindFramebuffer(I.FRAMEBUFFER,k)&&G&&_e.drawBuffers(E,k),_e.viewport(S),_e.scissor(A),_e.setScissorTest(L),ee){const fe=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,fe.__webglTexture,B)}else if(ce){const fe=F;for(let we=0;we<E.textures.length;we++){const Ie=xe.get(E.textures[we]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+we,Ie.__webglTexture,B,fe)}}else if(E!==null&&B!==0){const fe=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fe.__webglTexture,B)}_=-1},this.readRenderTargetPixels=function(E,F,B,G,k,ee,ce,me=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(fe=fe[ce]),fe){_e.bindFramebuffer(I.FRAMEBUFFER,fe);try{const we=E.textures[me],Ie=we.format,Ae=we.type;if(!De.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&B>=0&&B<=E.height-k&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+me),I.readPixels(F,B,G,k,ye.convert(Ie),ye.convert(Ae),ee))}finally{const we=T!==null?xe.get(T).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,F,B,G,k,ee,ce,me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(fe=fe[ce]),fe)if(F>=0&&F<=E.width-G&&B>=0&&B<=E.height-k){_e.bindFramebuffer(I.FRAMEBUFFER,fe);const we=E.textures[me],Ie=we.format,Ae=we.type;if(!De.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,We),I.bufferData(I.PIXEL_PACK_BUFFER,ee.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+me),I.readPixels(F,B,G,k,ye.convert(Ie),ye.convert(Ae),0);const nt=T!==null?xe.get(T).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,nt);const mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await fp(I,mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,We),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ee),I.deleteBuffer(We),I.deleteSync(mt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,B=0){const G=Math.pow(2,-B),k=Math.floor(E.image.width*G),ee=Math.floor(E.image.height*G),ce=F!==null?F.x:0,me=F!==null?F.y:0;Oe.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,B,0,0,ce,me,k,ee),_e.unbindTexture()};const sh=I.createFramebuffer(),rh=I.createFramebuffer();this.copyTextureToTexture=function(E,F,B=null,G=null,k=0,ee=null){ee===null&&(k!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=k,k=0):ee=0);let ce,me,fe,we,Ie,Ae,We,nt,mt;const lt=E.isCompressedTexture?E.mipmaps[ee]:E.image;if(B!==null)ce=B.max.x-B.min.x,me=B.max.y-B.min.y,fe=B.isBox3?B.max.z-B.min.z:1,we=B.min.x,Ie=B.min.y,Ae=B.isBox3?B.min.z:0;else{const cn=Math.pow(2,-k);ce=Math.floor(lt.width*cn),me=Math.floor(lt.height*cn),E.isDataArrayTexture?fe=lt.depth:E.isData3DTexture?fe=Math.floor(lt.depth*cn):fe=1,we=0,Ie=0,Ae=0}G!==null?(We=G.x,nt=G.y,mt=G.z):(We=0,nt=0,mt=0);const st=ye.convert(F.format),Ce=ye.convert(F.type);let ht;F.isData3DTexture?(Oe.setTexture3D(F,0),ht=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Oe.setTexture2DArray(F,0),ht=I.TEXTURE_2D_ARRAY):(Oe.setTexture2D(F,0),ht=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Ke=I.getParameter(I.UNPACK_ROW_LENGTH),jt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bi=I.getParameter(I.UNPACK_SKIP_PIXELS),Jt=I.getParameter(I.UNPACK_SKIP_ROWS),Es=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,lt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,lt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,we),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ie),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ae);const pt=E.isDataArrayTexture||E.isData3DTexture,ln=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const cn=xe.get(E),zt=xe.get(F),Xt=xe.get(cn.__renderTarget),Ho=xe.get(zt.__renderTarget);_e.bindFramebuffer(I.READ_FRAMEBUFFER,Xt.__webglFramebuffer),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ho.__webglFramebuffer);for(let ui=0;ui<fe;ui++)pt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,k,Ae+ui),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(F).__webglTexture,ee,mt+ui)),I.blitFramebuffer(we,Ie,ce,me,We,nt,ce,me,I.DEPTH_BUFFER_BIT,I.NEAREST);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||xe.has(E)){const cn=xe.get(E),zt=xe.get(F);_e.bindFramebuffer(I.READ_FRAMEBUFFER,sh),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,rh);for(let Xt=0;Xt<fe;Xt++)pt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,k,Ae+Xt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,k),ln?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,ee,mt+Xt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,ee),k!==0?I.blitFramebuffer(we,Ie,ce,me,We,nt,ce,me,I.COLOR_BUFFER_BIT,I.NEAREST):ln?I.copyTexSubImage3D(ht,ee,We,nt,mt+Xt,we,Ie,ce,me):I.copyTexSubImage2D(ht,ee,We,nt,we,Ie,ce,me);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ln?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(ht,ee,We,nt,mt,ce,me,fe,st,Ce,lt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(ht,ee,We,nt,mt,ce,me,fe,st,lt.data):I.texSubImage3D(ht,ee,We,nt,mt,ce,me,fe,st,Ce,lt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ee,We,nt,ce,me,st,Ce,lt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ee,We,nt,lt.width,lt.height,st,lt.data):I.texSubImage2D(I.TEXTURE_2D,ee,We,nt,ce,me,st,Ce,lt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ke),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,jt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Es),ee===0&&F.generateMipmaps&&I.generateMipmap(ht),_e.unbindTexture()},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&Oe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Oe.setTextureCube(E,0):E.isData3DTexture?Oe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Oe.setTexture2DArray(E,0):Oe.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){P=0,f=0,T=null,_e.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const yu=new li,Nr=new N;class Kl extends Yp{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Qe(e,3)),this.setAttribute("uv",new Qe(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Ml(t,6,1);return this.setAttribute("instanceStart",new Pn(i,3,0)),this.setAttribute("instanceEnd",new Pn(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Ml(t,6,1);return this.setAttribute("instanceColorStart",new Pn(i,3,0)),this.setAttribute("instanceColorEnd",new Pn(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Vp(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),yu.setFromBufferAttribute(t),this.boundingBox.union(yu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Nr.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nr)),Nr.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Nr));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}re.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Re(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};qt.line={uniforms:hs.merge([re.common,re.fog,re.line]),vertexShader:`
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
		`};class Yd extends Vt{constructor(e){super({type:"LineMaterial",uniforms:hs.clone(qt.line.uniforms),vertexShader:qt.line.vertexShader,fragmentShader:qt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const xa=new at,Tu=new N,Eu=new N,Rt=new at,Ct=new at,Tn=new at,va=new N,Sa=new gt,wt=new jp,bu=new N,Fr=new li,kr=new Ms,En=new at;let An,Ti;function Au(n,e,t){return En.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),En.multiplyScalar(1/En.w),En.x=Ti/t.width,En.y=Ti/t.height,En.applyMatrix4(n.projectionMatrixInverse),En.multiplyScalar(1/En.w),Math.abs(Math.max(En.x,En.y))}function Fx(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){wt.start.fromBufferAttribute(s,a),wt.end.fromBufferAttribute(r,a),wt.applyMatrix4(t);const c=new N,u=new N;An.distanceSqToSegment(wt.start,wt.end,u,c),u.distanceTo(c)<Ti*.5&&e.push({point:u,pointOnLine:c,distance:An.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function kx(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;An.at(1,Tn),Tn.w=1,Tn.applyMatrix4(e.matrixWorldInverse),Tn.applyMatrix4(i),Tn.multiplyScalar(1/Tn.w),Tn.x*=r.x/2,Tn.y*=r.y/2,Tn.z=0,va.copy(Tn),Sa.multiplyMatrices(e.matrixWorldInverse,o);for(let h=0,m=u;h<m;h++){if(Rt.fromBufferAttribute(l,h),Ct.fromBufferAttribute(c,h),Rt.w=1,Ct.w=1,Rt.applyMatrix4(Sa),Ct.applyMatrix4(Sa),Rt.z>d&&Ct.z>d)continue;if(Rt.z>d){const R=Rt.z-Ct.z,b=(Rt.z-d)/R;Rt.lerp(Ct,b)}else if(Ct.z>d){const R=Ct.z-Rt.z,b=(Ct.z-d)/R;Ct.lerp(Rt,b)}Rt.applyMatrix4(i),Ct.applyMatrix4(i),Rt.multiplyScalar(1/Rt.w),Ct.multiplyScalar(1/Ct.w),Rt.x*=r.x/2,Rt.y*=r.y/2,Ct.x*=r.x/2,Ct.y*=r.y/2,wt.start.copy(Rt),wt.start.z=0,wt.end.copy(Ct),wt.end.z=0;const M=wt.closestPointToPointParameter(va,!0);wt.at(M,bu);const g=up.lerp(Rt.z,Ct.z,M),p=g>=-1&&g<=1,w=va.distanceTo(bu)<Ti*.5;if(p&&w){wt.start.fromBufferAttribute(l,h),wt.end.fromBufferAttribute(c,h),wt.start.applyMatrix4(o),wt.end.applyMatrix4(o);const R=new N,b=new N;An.distanceSqToSegment(wt.start,wt.end,b,R),t.push({point:b,pointOnLine:R,distance:An.origin.distanceTo(b),object:n,face:null,faceIndex:h,uv:null,uv1:null})}}}class qd extends It{constructor(e=new Kl,t=new Yd({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Tu.fromBufferAttribute(t,o),Eu.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Tu.distanceTo(Eu);const r=new Ml(s,2,1);return e.setAttribute("instanceDistanceStart",new Pn(r,1,0)),e.setAttribute("instanceDistanceEnd",new Pn(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;An=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;Ti=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),kr.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=Ti*.5;else{const d=Math.max(s.near,kr.distanceToPoint(An.origin));c=Au(s,d,l.resolution)}if(kr.radius+=c,An.intersectsSphere(kr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Fr.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=Ti*.5;else{const d=Math.max(s.near,Fr.distanceToPoint(An.origin));u=Au(s,d,l.resolution)}Fr.expandByScalar(u),An.intersectsBox(Fr)!==!1&&(i?Fx(this,t):kx(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(xa),this.material.uniforms.resolution.value.set(xa.z,xa.w))}}const Kd=[];function ct(n,e,t={}){const i=new Yd({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1});return Kd.push(i),i}function $d(n){return n.attributes.position.array}function no(n,e){const t=new Kl,i=$d(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new qd(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Zt(n,e){const t=new Kl;t.setPositions(n);const i=new qd(t,e);return i.frustumCulled=!1,i}function Zd(n,e){const t=$d(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function Ls(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function jd(n,e){for(const t of Kd)t.resolution.set(n,e)}const zx=["mines","scanner","shield","caltrops"],ps=["mines","caltrops","scanner","shield"],Hx=3,Jd=90,Ox=60,Bx=3600,Gx=1.6,Vx=2.2,Wx=3,Xx=2,Qd=120,Yx=2.2,qx=1800,Kx=2,$x=5,Zx=.97,jx=1,Jx=1800,Qx=45,ev=120,tv=1,Ru=1200,nv=6,iv=2,Cu=5.5;function sv(n){return n==="mines"?Hx:n==="caltrops"?Xx:n==="scanner"?jx:n==="shield"?tv:0}function rv(n){return n==="mines"?Jd:n==="caltrops"?Qd:0}function ms(n){return{id:n,charges:sv(n),cooldownUntil:0}}const $l=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible local scanner pulse."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function ov(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const Ue=.3,Po={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},av={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},lv={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function ef(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function Zl(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function jl(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Lt(n,e,t,i){return Zl(n,e,t,i)?n.cells[jl(n,e,t,i)]:null}function gs(n,e,t,i,s){Zl(n,e,t,i)&&(n.cells[jl(n,e,t,i)]=s,n.rev++)}function Jl(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function Bt(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=ef({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let l=0;l<i;l++){const c=lv[a[l]??"."];c&&(s.cells[jl(s,l,r,o)]={type:c,hp:Po[c]})}}return s.rev=1,s}function fn(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function Ql(n,e){return{hull:fn(n,"hull")+fn(e,"hull"),core:fn(n,"core"),tread:fn(n,"tread"),gun:fn(e,"gun"),engine:fn(n,"engine")}}function Ma(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function ec(n){if(n.systems)return n.systems;const e=Ma(fn(n.hull,"tread"),n.maxHp.tread),t=Ma(fn(n.hull,"engine"),n.maxHp.engine),i=Ma(fn(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function cv(n){return Math.max(0,Math.min(1,n))}function uv(n){return Math.max(0,Math.min(1,n))}function dv(n){return .3+.7*Math.max(0,Math.min(1,n))}function fv(n){return .4+.6*Math.max(0,Math.min(1,n))}function hv(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const Vs=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),tf=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["...........",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHCHHTT.",".TTHHCHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],nf=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],pv=-.09,mv=1.05,gv=1.4,On=(n,e,t)=>n<e?e:n>t?t:n;function sf(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=av[o.type]);const i=90/Math.sqrt(t),s=Jl(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*On(s/72,.5,1.5),turretSlew:2.2}}function rf(n,e,t,i,s=0){const r=Bt(tf),o=Bt(nf);return{id:n,team:s,hull:r,turret:o,x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:sf(r,o),maxHp:Ql(r,o),turretPivot:{x:0,y:r.size.y*Ue,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null}}const _v=tf,xv=nf,vv=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],Sv=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function of(n,e,t,i,s,r=1){const o=Bt(e==="slow"?_v:vv),a=Bt(e==="slow"?xv:Sv),l=sf(o,a),c=e==="slow"?.5:1.2;return l.topSpeed*=c,l.accel=l.topSpeed/2.5,l.turretSlew=e==="slow"?.785:2.094,{id:n,team:r,hull:o,turret:a,x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:l,maxHp:Ql(o,a),turretPivot:{x:0,y:o.size.y*Ue,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null}}function af(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function Do(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function Io(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return af(n,[l+n.turretPivot.x,s+n.turretPivot.y,c+n.turretPivot.z])}function lf(n,e){const t=Do(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=i*o-r*a,c=i*a+r*o,u=Math.cos(n.gunPitch),d=Math.sin(n.gunPitch);return[l,s*u-c*d,s*d+c*u]}function cf(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function Mv(n,e,t,i){const s=ec(n),r=On(e.throttle,-1,1)*n.stats.topSpeed*cv(s.drive),o=n.stats.accel*dv(s.drive)*t;n.speed+=On(r-n.speed,-o,o),n.heading+=On(e.turn,-1,1)*n.stats.turnRate*uv(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=On(n.x,-a,a),n.z=On(n.z,-a,a),n.turretYaw+=On(e.turretYaw,-1,1)*n.stats.turretSlew*fv(s.weapon)*t,n.gunPitch=On(n.gunPitch+On(e.gunPitch,-1,1)*gv*t,pv,mv)}const yv=[["HHH","HCH","HHH"],["HHH","HHH","HHH"]],Tv=[[".G.","GGG",".G."],["...",".G.","..."]];function Ev(n,e,t,i,s){const r=Bt(yv),o=Bt(Tv);return{id:n,team:e,hull:r,turret:o,x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6},maxHp:Ql(r,o),turretPivot:{x:0,y:r.size.y*Ue,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const rs=17,ya=5;function bv(n,e,t){const i=(rs-1)/2;for(let s=0;s<rs;s++)for(let r=0;r<rs;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&gs(n,r,e,s,{type:"hull",hp:Po.hull})}}function Av(){const n=ef({x:rs,y:40,z:rs}),e=Math.floor((rs-ya)/2);for(let t=e;t<e+ya;t++)for(let i=e;i<e+ya;i++)for(let s=0;s<=18;s++)gs(n,i,s,t,{type:"hull",hp:Po.hull});for(let t=14;t<40;t++){const i=(t-14)/25;bv(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function Rv(n){return Av()}const uf=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],Cv=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],wv=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],Pv=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],Dv=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],Iv=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],Lv=[["HH.","HHH",".HH"],["HH.",".H.","..."]],Uv=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],Nv=[["H"],["H"],["H"],["G"]],Fv=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]];function kv(n){switch(n){case"wall":return Bt(Cv);case"wallZ":return Bt(wv);case"bunker":return Bt(Pv);case"tower":return Bt(Dv);case"depot":return Bt(Iv);case"rocks":return Bt(Lv);case"scan":return Bt(Uv);case"beacon":return Bt(Fv);case"pylon":return Bt(Nv);case"pine":return Rv()}}function Pt(n,e,t,i,s){return{id:n,kind:e,grid:kv(e),x:t,z:i,owner:s}}[Pt(100,"wall",-20,-35),Pt(101,"wall",35,55),Pt(102,"bunker",-55,40),Pt(103,"tower",70,-70),Pt(104,"depot",15,-55),Pt(105,"scan",-40,-80),Pt(106,"pylon",-6,70),Pt(107,"pylon",6,70),...uf.map((n,e)=>Pt(200+e,n.kind,n.x,n.z))];function df(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Lt(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const zv=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function io(n,e){if(e.length===0){const r=[];for(let o=0;o<n.size.z;o++)for(let a=0;a<n.size.y;a++)for(let l=0;l<n.size.x;l++)Lt(n,l,a,o)&&r.push([l,a,o]);for(const o of r)gs(n,o[0],o[1],o[2],null);return r}const t=new Set,i=[...e];for(const r of e)t.add(r.join(","));for(;i.length;){const r=i.pop();for(const o of zv){const a=r[0]+o[0],l=r[1]+o[1],c=r[2]+o[2],u=`${a},${l},${c}`;t.has(u)||!Lt(n,a,l,c)||(t.add(u),i.push([a,l,c]))}}const s=[];for(let r=0;r<n.size.z;r++)for(let o=0;o<n.size.y;o++)for(let a=0;a<n.size.x;a++)Lt(n,a,o,r)&&!t.has(`${a},${o},${r}`)&&s.push([a,o,r]);for(const r of s)gs(n,r[0],r[1],r[2],null);return s}function er(n,e,t,i){const s=Ue,r=[e[0]/s+n.size.x/2,e[1]/s,e[2]/s+n.size.z/2],o=[t[0]/s,t[1]/s,t[2]/s];if(o[0]===0&&o[1]===0&&o[2]===0)return[];const a=[Math.floor(r[0]),Math.floor(r[1]),Math.floor(r[2])],l=[o[0]>0?1:o[0]<0?-1:0,o[1]>0?1:o[1]<0?-1:0,o[2]>0?1:o[2]<0?-1:0],c=[o[0]!==0?Math.abs(1/o[0]):1/0,o[1]!==0?Math.abs(1/o[1]):1/0,o[2]!==0?Math.abs(1/o[2]):1/0],u=[0,1,2].map(m=>o[m]===0?1/0:((l[m]>0?a[m]+1:a[m])-r[m])/o[m]),d=[];let h=0;for(let m=0;m<1024&&!(h>i);m++){Zl(n,a[0],a[1],a[2])&&Lt(n,a[0],a[1],a[2])&&d.push({cell:[a[0],a[1],a[2]],t:h});const x=u[0]<=u[1]?u[0]<=u[2]?0:2:u[1]<=u[2]?1:2;h=u[x],a[x]+=l[x],u[x]+=c[x]}return d}const ff=120,hf=.9,Hv=6,Ov=1,pf=2.5,mf=3,gf=400,Bv=72,Lo=36e3,_f=7200,Gv=45,Vv={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},tc=7,Wv=6,Xv=6,Yv=2400,qv=3,Kv=8,$v=600,Zv=4.5,jv=6,xo=180,Jv=30,xf=150,Qv=300,Tl=180,eS=120;function ji(n,e){return e.alive&&n.tick-e.spawnTick>=eS&&!(e.id===0&&n.bomber?.playerControlled)}function nc(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function vf(n,e,t=Tl){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function Uo(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(er(o.grid,a,r,s).length)return!1}return!0}function tS(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(u=>!u))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=er(a.grid,l,t,r);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,u=l==="hull"?Do:lf,d=u(a,e),h=nS(u(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),d),m=er(c,d,h,r);m.length&&m[0].t<r&&(r=m[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const nS=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function Us(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function iS(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>Tl&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?Tl:Qv;n.tick-a.tick>l&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!ji(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=Jv?Us(n,s,o,"proximity"):i&&a<=xf&&Uo(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&Us(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!ji(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;Us(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),nc(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&ji(n,o)&&Us(n,r,o,"ping");if(n.tick%ev===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(o=>o.id===s.owner&&o.alive);if(r){for(const o of n.tanks)o.id===r.id||!t(r,o)||!ji(n,o)||Math.hypot(o.x-s.x,o.z-s.z)<=Qx&&Us(n,r,o,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}}function Sf(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=n.bases.find(r=>r.team!==e),s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=.5+n.rng.next()*2,l=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let u=!0;for(const d of n.structures){if(!d.grid.cells.some(x=>x))continue;const h=d.grid.size.x*Ue/2+2.5,m=d.grid.size.z*Ue/2+2.5;if(Math.abs(l-d.x)<h&&Math.abs(c-d.z)<m){u=!1;break}}if(u&&!n.tanks.some(d=>d.alive&&Math.hypot(d.x-l,d.z-c)<4))return{x:l,z:c,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const tr={slow:{speedMul:.5,slew:.785,thinkTicks:24,err:.105,cooldown:[2.5,3.5],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[1.4,2],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[1.2,2],range:[0,130],turretShotChance:.2}};function Mf(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1}}}const xt=(n,e,t)=>n<e?e:n>t?t:n,zr=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Ta=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},Mt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function sS(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[u,d]of i){const h=n.tanks.find(x=>x.id===u);if(!h||!ji(n,h))continue;const m=Mt(e,h)<=xf&&Uo(n,[e.x,1.2,e.z],[h.x,1.2,h.z]);s.push({id:u,k:d,target:h,visual:m,distance:m?Mt(e,h):Mt(e,d)})}const r=s.find(u=>u.id===t.targetId),o=s.filter(u=>u.visual),a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const u=s.find(d=>d.id===a.from);if(u&&(u.visual||!o.length))return u}const l=new Set(vf(n,e.id));if(l.size>1){t.debug.outnumbered=!0;const u=s.filter(m=>l.has(m.id)),d=u.filter(m=>m.visual);if(r?.visual&&!d.length)return r;if(r?.visual&&d.some(m=>m.id===r.id)){const m=[...d].sort((M,g)=>M.distance-g.distance)[0],x=n.tick-t.lastTargetSwitchTick<60;return!m||x||m.distance+12>=r.distance?r:m}const h=[...d.length?d:u].sort((m,x)=>m.distance-x.distance)[0];if(h)return h}if(t.debug.outnumbered=!1,t.playerTracker){const u=s.find(d=>d.id===0);if(u)return u}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(u=>u.id!==0).sort((u,d)=>d.k.tick-u.k.tick)[0]??s.sort((u,d)=>d.k.tick-u.k.tick)[0]??null}function El(n,e){const t=n.rng.next()*Math.PI*2,i=45+n.rng.next()*65;return{x:xt(e.x+Math.sin(t)*i,-190,190),z:xt(e.z+Math.cos(t)*i,-190,190)}}function rS(n,e){const t=n.rng.next()*Math.PI*2,i=18+n.rng.next()*22;return{x:xt(e.x+Math.sin(t)*i,-190,190),z:xt(e.z+Math.cos(t)*i,-190,190)}}function yf(n){const e=n.grid.size.x*Ue/2+2.2,t=n.grid.size.z*Ue/2+2.2,i=xt(Math.ceil(n.grid.size.x*Ue/4),2,4),s=xt(Math.ceil(n.grid.size.z*Ue/4),2,4),r=[];for(let o=0;o<=i;o++){const a=-e+2*e*o/i;r.push({x:n.x+a,z:n.z-t},{x:n.x+a,z:n.z+t})}for(let o=1;o<s;o++){const a=-t+2*t*o/s;r.push({x:n.x-e,z:n.z+a},{x:n.x+e,z:n.z+a})}return r.map(o=>({x:xt(o.x,-190,190),z:xt(o.z,-190,190)}))}function ic(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*Ue/2+1.7,r=i.grid.size.z*Ue/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function bl(n,e,t){return!Uo(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function oS(n,e,t){if(!t.length)return null;const i=Math.min(...t.map(o=>Mt(e,o)));let s=null,r=1/0;for(const o of n.structures)if(!(!o.grid.cells.some(a=>a)||Mt(e,o)>70))for(const a of yf(o)){const l=Mt(e,a);if(l>60||ic(n,a,o.id))continue;const c=t.map(m=>Mt(m,a)),u=Math.min(...c);if(u<i+3)continue;const d=t.filter(m=>bl(n,a,m)).length;if(!d)continue;const h=l*.55-u*.9-d*8;h<r&&(r=h,s=a)}return s}function aS(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,l=1/0;for(const c of n.structures)if(!(!c.grid.cells.some(u=>u)||Mt(e,c)>55))for(const u of yf(c)){const d=Mt(e,u),h=Mt(t,u);if(d>45||h<i[0]-15||h>i[1]+15||ic(n,u,c.id)||!Uo(n,[u.x,1.2,u.z],[t.x,.45,t.z])||!bl(n,u,t))continue;const m=o.filter(M=>bl(n,u,M)).length,x=d+Math.abs(h-r)*.7-m*4;x<l&&(l=x,a={x:u.x,z:u.z,structureId:c.id})}return a}function lS(n,e,t){const s=tr[e.kind].turretShotChance*(t===0?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function wu(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function cS(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return Ns(n,e,t,i);e.nextThink=n.tick+tr[e.kind].thinkTicks;const s=Mt(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+tr[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const d=n.rng.next()*Math.PI*2;let h={x:xt(t.x+Math.sin(d)*30,-190,190),z:xt(t.z+Math.cos(d)*30,-190,190)};for(let m=0;m<6&&ic(n,h,-1);m++){const x=n.rng.next()*Math.PI*2;h={x:xt(t.x+Math.sin(x)*30,-190,190),z:xt(t.z+Math.cos(x)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=h:(e.mode="reposition",e.reposition=h)}const r=n.tanks.find(d=>d.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=sS(n,t,e);if(!o)return e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||Mt(t,e.patrolGoal)<8)&&(e.patrolGoal=El(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,Ns(n,e,t,i);const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,u=o.visual;if(e.debug.los=u,u){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&lS(n,e,l.id);const h=Mt(t,l)/ff*(e.kind==="super"?.85:.65),m=l.x+Math.sin(l.heading)*l.speed*h,x=l.z+Math.cos(l.heading)*l.speed*h;return wu(e,m,x,e.aimY,e.aim?.35:1),e.debug.intent=[m,x,e.aimY],Ns(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=n.tick+480,e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},(!e.investigateGoal||Mt(t,e.investigateGoal)<6)&&(e.investigateGoal=rS(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=El(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],Ns(n,e,t,i)):(wu(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],Ns(n,e,t,i))}function uS(n,e){const t=n.awareness.get(e.id);return t?vf(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function Ns(n,e,t,i){const s=dS(n,e,t,i);return e.lastThrottle=s.throttle,s}function dS(n,e,t,i){const s=tr[e.kind],r=n.tanks.find(m=>m.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=Jl(t.turret,"gun")===0,a=uS(n,t),l=a.length>1,c=n.threats.get(t.id),u=c!==void 0&&n.tick-c.tick<90;e.debug.outnumbered=l,e.debug.evading=u;let d=null,h=0;if(o)d=e.aim??e.investigateGoal??e.patrolGoal,h=1;else if(e.avoidGoal)d=e.avoidGoal,h=.8,Mt(t,d)<3&&(e.avoidGoal=null);else if(l){if(n.tick>=e.nextFleeSeekTick&&(e.fleeGoal=oS(n,t,a),e.nextFleeSeekTick=n.tick+90),e.fleeGoal&&Mt(t,e.fleeGoal)<3)d=e.fleeGoal,h=0,n.tick>=e.nextFleeSeekTick&&(e.fleeGoal=null,e.nextFleeSeekTick=n.tick+30);else if(e.fleeGoal)d=e.fleeGoal,h=.85;else{let m=0,x=0;for(const p of a){const w=t.x-p.x,R=t.z-p.z,b=Math.hypot(w,R)||1;m+=w/b,x+=R/b}Math.hypot(m,x)<.2&&r&&(m=t.x-r.x,x=t.z-r.z);const g=Math.hypot(m,x)||1;d={x:xt(t.x+m/g*30,-190,190),z:xt(t.z+x/g*30,-190,190)},h=.85}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||Mt(t,e.patrolGoal)<8)&&(e.patrolGoal=El(n,t)),d=e.patrolGoal,h=.55;else if(e.mode==="investigate")e.fleeGoal=null,d=e.investigateGoal,h=.7;else if(e.mode==="reposition")e.fleeGoal=null,d=e.reposition,h=.75,d&&Mt(t,d)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const m=Mt(t,r);if(e.coverStructureId!==null&&!n.structures.some(M=>M.id===e.coverStructureId&&M.grid.cells.some(g=>g))||n.tick>=e.nextCoverSeekTick){const M=aS(n,t,r,s.range,a);e.coverGoal=M?{x:M.x,z:M.z}:null,e.coverStructureId=M?.structureId??null,e.nextCoverSeekTick=n.tick+(u?45:90)}if(e.coverGoal&&Mt(t,e.coverGoal)<3)d=e.coverGoal,h=0;else if(u&&e.coverGoal)d=e.coverGoal,h=.7;else if(m>s.range[1])e.coverGoal=null,d=r,h=.65;else if(m<s.range[0]){e.coverGoal=null;const M=Math.atan2(t.x-r.x,t.z-r.z);d={x:xt(t.x+Math.sin(M)*25,-190,190),z:xt(t.z+Math.cos(M)*25,-190,190)},h=.55}else if(e.coverGoal)d=e.coverGoal,h=.45;else{e.orbitAngle===null&&(e.orbitAngle=zr(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const M=(s.range[0]+s.range[1])/2;d={x:xt(r.x+Math.sin(e.orbitAngle)*M,-190,190),z:xt(r.z+Math.cos(e.orbitAngle)*M,-190,190)},h=u?.5:.35}}if(d){const m=Ta(zr(t,d)-t.heading);i.turn=Math.abs(m)<.025?0:xt(m*1.6,-1,1),i.throttle=Math.abs(m)>1.1?Math.min(h,.2):h}if(o)return i;if(e.mode==="patrol")return i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,i;if(e.aim){const m=Ta(zr(t,e.aim)-t.heading),x=Ta(m-t.turretYaw);i.turretYaw=Math.abs(x)<.015?0:xt(x*3,-1,1);const M=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),g=t.turretPivot.y+Ue,p=Math.atan2(e.aim.y-g,M);if(i.gunPitch=xt((p-t.gunPitch)*3,-1,1),e.mode==="engage"&&e.debug.los&&Math.abs(x)<.1&&M<s.range[1]+40&&t.cooldown===0){const w=1+M/100+(r?r.speed*Math.abs(Math.sin(r.heading-zr(t,r)))/10:0),R=e.shotsAtContact===0?2:1,b=s.err*w*R;e.debug.err=b,t.turretYaw+=(n.rng.next()-.5)*2*b,i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function fS(){return{state:"dormant",untilTick:Lo-_f,nextBomb:0,bombsLeft:0}}function hS(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<Lo-_f))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:tc,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function pS(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:Xv+n.rng.next()*2,markerRadius:tc,untilTick:n.tick+Yv}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(Pt(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(Pt(n.nextId++,"rocks",s,r))}}const Pu=3,Du=4,Ws={slow:100,missile:250,super:500,bomber:1e3,block:5},Tf=7200,Iu=90,mS=4,gS=1200,_S=3e3,Lu=280,Uu=240,xS=.45,Hr=1/60,Or={player:2,light:1,super:6,bomber:5},qn=(n,e,t)=>n<e?e:n>t?t:n,_s=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function Al(n,e,t){const i=qn(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return _s([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function vS(n){const e=n.tanks[0];for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=qn(e.x+Math.sin(s)*r,-190,190),a=qn(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of n.structures){if(!c.grid.cells.some(h=>h))continue;const u=c.grid.size.x*Ue/2+5,d=c.grid.size.z*Ue/2+5;if(Math.abs(o-c.x)<u&&Math.abs(a-c.z)<d){l=!1;break}}if(l&&n.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function Ji(n,e,t=1,i){let s;if(n.mode==="tdm")s=Sf(n,t);else{const a=vS(n);s={...a,heading:Math.atan2(n.tanks[0].x-a.x,n.tanks[0].z-a.z)}}const r=s.heading??Math.atan2(n.tanks[0].x-s.x,n.tanks[0].z-s.z),o=of(n.nextId++,e,s.x,s.z,r,t);if(o.spawnTick=n.tick,n.tanks.push(o),n.brains.set(o.id,Mf(e)),e==="slow"){const a=["scanner","mines","shield"][(o.id-1)%3];n.abilities.set(o.id,ms(a))}else e==="super"&&n.abilities.set(o.id,ms("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[s.x,1,s.z]}),n.nextSuperVolleyTick=n.tick+480)}function SS(n){const e=n.tanks.filter(s=>s.id!==0&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function MS(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.id===0?Or.player:i==="super"?Or.super:Or.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:Or.bomber,pos:[...n.bomber.pos]}),e}function yS(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function sc(n,e={}){const t=MS(n);if(!t.length&&!e.target)return;const i=t.find(g=>g.kind==="tank"&&g.id===0),s=e.target??(i&&n.rng.next()<.55?i:yS(n,t)),r=n.rng.next()*Math.PI*2,o=e.small?20+n.rng.next()*4:18+n.rng.next()*6,a=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,l=e.standOff?{x:s.pos[0],z:s.pos[2]}:{x:0,z:0},c=[qn(l.x+Math.sin(r)*a,-250,250),o,qn(l.z+Math.cos(r)*a,-250,250)],u=e.small?!0:n.rng.next()<.6,d=e.speed??[14,18],h=d[0]+n.rng.next()*(d[1]-d[0]),m=Math.hypot(s.pos[0]-c[0],s.pos[1]-c[1],s.pos[2]-c[2]),x=qn(Math.ceil(m/h*60*1.6)+240,gS,_S),M=n.nextId++;n.missiles.push({id:M,pos:c,dir:_s([s.pos[0]-c[0],0,s.pos[2]-c[2]]),speed:h,age:0,maxAge:x,alive:!0,targetKind:s.kind,targetId:s.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:u,turnRate:u?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),s.kind==="tank"&&s.id===0&&n.events.push({kind:"missileLock",id:M,pos:c})}function Nu(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)sc(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function Fu(n,e){return n.tanks.filter(t=>t.alive&&t.id!==0&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function TS(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<Pu;t++)Ji(n,"slow",0);for(let t=0;t<Du;t++)Ji(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;Fu(n,0)<Pu&&(Ji(n,"slow",0),e=!0),Fu(n,1)<Du&&(Ji(n,"slow",1),e=!0),e&&(n.nextSpawnTick=n.tick+90)}function ES(n){if(n.mode==="tdm"){TS(n),zu(n),ku(n),Hu(n),Ou(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<mS&&n.tick>=n.nextSpawnTick;)Ji(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(Ji(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),SS(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(sc(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=n.tanks[0].alive?n.tanks[0]:n.tanks.find(x=>x.alive)??n.tanks[0],a=o.x,l=o.z,u=Math.hypot(a,l)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,l),d=[Math.sin(u),0,Math.cos(u)],h=o.x-d[0]*205,m=o.z-d[2]*205;n.bomber={id:n.nextId++,pos:[h,15,m],dir:d,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+Tf,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[h,15,m]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?Nu(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?Nu(n,o):n.nextSuperVolleyTick=n.tick+120}}zu(n),ku(n),Hu(n),Ou(n)}function bS(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function Rl(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=qn(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function AS(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?Io(i,[0,Ue,i.turret.size.z/2*Ue+.15]):null}function RS(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||n.brains.get(t.id)?.kind!=="super"||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function CS(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/Uu,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=_s([e.dir[2],0,-e.dir[0]]),u=4-o;r[0]+=c[0]*u*.9,r[1]+=u*.35,r[2]+=c[2]*u*.9}const l=_s([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:l,speed:Uu,life:xS,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function wS(n,e){if(RS(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=AS(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){CS(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function ku(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=Hr;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*Hr,e.pos[1]+=e.dir[1]*e.speed*Hr,e.pos[2]+=e.dir[2]*e.speed*Hr,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&Rl(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function PS(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of n.structures){if(!l.grid.cells.some(d=>d))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],u=er(l.grid,c,r,o);u.length&&u[0].t<o&&(o=u[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function zu(n){for(const e of n.missiles){if(!e.alive||(e.age++,wS(n,e),!e.alive))continue;const t=bS(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=_s([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=Al(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=_s([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=Al(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=PS(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&Rl([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&Rl(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>Lu||Math.abs(e.pos[2])>Lu)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function Hu(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+Iu,radius:2,kind:"bomb",ownerId:e.owner??e.id}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+Gv};if(e.playerControlled){const i=n.bomberCommand??Vs(),s=Math.atan2(e.dir[0],e.dir[2])+qn(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)],e.speed=20+22*qn(i.throttle,0,1),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const r=e.speed*(Iu/60);n.bomberAim={x:e.pos[0]+e.dir[0]*r,z:e.pos[2]+e.dir[2]*r},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=Al(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function Ou(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i?tc:s?4:t.radius,damage:i?Wv:s?5:3,source:i?"volcano":s?"meteor":"bomb",by:t.ownerId??null}),t.kind!=="bomb"&&pS(n,t.x,t.z,t.kind)}}}const DS={missile:3,supertank:5,bomber:7};function IS(){return{missile:!1,supertank:!1,bomber:!1}}function vo(n,e){const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function LS(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],l=n.az-e[2],c=(a*r-l*s)/o,u=(a*t[2]-l*t[0])/o;return c<0||c>i||u<0||u>1?null:c}function US(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=n.ax+s*a,c=n.az+r*a,u=e-l,d=t-c,h=Math.hypot(u,d);if(h>=i||h<1e-9)return null;const m=(i-h)/h;return{x:u*m,z:d*m}}const Br=n=>uf.filter(e=>!n||n(e)).map(e=>({kind:e.kind,x:e.x,z:e.z})),Gr=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),rc={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...Br(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],fences:[Gr(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},outpost:{id:"outpost",label:"OUTPOST",placements:[{kind:"wall",x:-30,z:-20},{kind:"wall",x:30,z:-20},{kind:"wall",x:-30,z:20},{kind:"wall",x:30,z:20},{kind:"bunker",x:0,z:-45},{kind:"bunker",x:0,z:45},{kind:"depot",x:-45,z:0},{kind:"depot",x:45,z:0},{kind:"tower",x:-60,z:-60},{kind:"tower",x:60,z:60},{kind:"scan",x:0,z:0},{kind:"pylon",x:-12,z:70},{kind:"pylon",x:12,z:70},...Br(n=>Math.abs(n.x)>80||Math.abs(n.z)>80)],fences:[Gr(300,-12,70,12,70,111,112)],sky:{storm:!1,meteors:!1,volcano:!0}},ruins:{id:"ruins",label:"RUINS",placements:[{kind:"wall",x:-15,z:-15},{kind:"wall",x:15,z:-15},{kind:"wall",x:-15,z:15},{kind:"wall",x:15,z:15},{kind:"bunker",x:-40,z:-40},{kind:"bunker",x:40,z:-40},{kind:"bunker",x:-40,z:40},{kind:"bunker",x:40,z:40},{kind:"tower",x:0,z:-60},{kind:"tower",x:0,z:60},{kind:"tower",x:-60,z:0},{kind:"tower",x:60,z:0},{kind:"depot",x:-70,z:-70},{kind:"depot",x:70,z:70},{kind:"scan",x:-80,z:20},...Br(n=>Math.abs(n.x)>90||Math.abs(n.z)>90)],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},stormfield:{id:"stormfield",label:"STORMFIELD",placements:[{kind:"rocks",x:-20,z:-20},{kind:"rocks",x:25,z:10},{kind:"rocks",x:-10,z:40},{kind:"rocks",x:50,z:-40},{kind:"pylon",x:-20,z:60},{kind:"pylon",x:20,z:60},{kind:"pylon",x:-60,z:-30},{kind:"pylon",x:-60,z:10},{kind:"scan",x:70,z:30},...Br(n=>n.kind==="pine")],fences:[Gr(300,-20,60,20,60,104,105),Gr(301,-60,-30,-60,10,106,107)],sky:{storm:!0,meteors:!0,volcano:!0}}},NS=["classic","outpost","ruins","stormfield"],FS=420,kS=9e3;function zS(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+FS,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+kS+Math.floor(n.rng.next()*3e3)}}const HS=[{team:0,x:-160,z:0,radius:10,spawnX:-187,spawnZ:0,repairX:-181,repairZ:0,repairRadius:4.5},{team:1,x:160,z:0,radius:10,spawnX:187,spawnZ:0,repairX:181,repairZ:0,repairRadius:4.5}],OS=60,Dn=1/OS,Bu=30,BS=4;function GS(n){for(const e of n.bases){const t=e.team===0?-1:1,i=e.x+t*14,s=-t;for(const r of[-10.5,-7.5,-4.5,4.5,7.5,10.5])n.structures.push(Pt(n.nextId++,"wallZ",i,r));for(let r=0;r<7;r++){const o=i+s*(1.5+r*3);for(const a of[-13,13])n.structures.push(Pt(n.nextId++,"wall",o,a))}for(const r of[-9,9]){const o=n.nextId++,a=Ev(o,e.team,e.x-t*10,r,s*Math.PI/2);n.tanks.push(a),n.brains.set(o,Mf("turret"))}}}function VS(n,e="classic",t="mines",i="ffa"){const s=rc[e],r=i==="tdm"?HS.map(h=>({...h})):[],o=r[0],a=r[1],l=o&&a?Math.atan2(a.x-o.spawnX,a.z-o.spawnZ):0,c=o?o.spawnX:0,u=o?o.spawnZ:0,d={seed:n,mode:i,tick:0,rng:ov(n),arenaHalf:200,tanks:[rf(0,c,u,l,0)],bases:r,structures:s.placements.map((h,m)=>Pt(100+m,h.kind,h.x,h.z)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:1,awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],abilities:new Map([[0,ms(t)]]),bomber:null,bomberAim:null,bomberCommand:null,telegraphs:[],fences:s.fences.map(h=>({...h})),sky:s.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:fS(),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],playerStreak:0,powerups:IS(),captures:r.map(h=>({baseTeam:h.team,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:Tf,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};return i==="tdm"&&GS(d),d}function oc(n){const e=n.structures.map(t=>({g:t.grid,structure:t}));for(const t of n.tanks)t.alive&&e.push({g:t.hull,tank:t,part:"hull"},{g:t.turret,tank:t,part:"turret"});return e}function WS(n,e){return[(e[0]-n.size.x/2+.5)*Ue,(e[1]+.5)*Ue,(e[2]-n.size.z/2+.5)*Ue]}function sr(n,e){const t=WS(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?Io(n.tank,t):af(n.tank,t)}const so=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Ef=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Cl=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],XS=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function ac(n,e,t,i,s,r="shell"){const o=Lt(e.g,t[0],t[1],t[2]);if(!o)return;const a=sr(e,t);gs(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),nc(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:pf,damage:mf,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[t[0]+l[0],t[1]+l[1],t[2]+l[2]],u=Lt(e.g,c[0],c[1],c[2]);u&&(u.hp-=Ov,e.tank&&(e.tank.systems=void 0),i.set(e.g,e),u.hp<=0&&ac(n,e,c,i,s,r))}}function No(n,e,t,i,s,r,o="shell"){if(e.tank&&e.tank.id===0&&n.bomber?.playerControlled)return;const a=Lt(e.g,t[0],t[1],t[2]);a&&(a.hp-=i,e.tank&&(e.tank.systems=void 0),s.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),nc(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&ac(n,e,t,s,r,o))}function YS(n,e){const t=ff*Dn,i=oc(n);for(const s of n.shells){if(!s.alive)continue;let r=1/0;for(const a of n.fences){if(!vo(n,a))continue;const l=LS(a,s.pos,s.dir,t);l!==null&&l<r&&(r=l)}if(r!==1/0){s.pos=so(s.pos,Cl(s.dir,r)),s.alive=!1,n.events.push({kind:"shellImpact",pos:[...s.pos]});continue}const o=[];for(const a of i){if(a.tank&&a.tank.id===s.owner)continue;let l,c;if(a.structure)l=[s.pos[0]-a.structure.x,s.pos[1],s.pos[2]-a.structure.z],c=s.dir;else{const u=a.part==="turret"?lf:Do;l=u(a.tank,s.pos),c=Ef(u(a.tank,so(s.pos,s.dir)),l)}for(const u of er(a.g,l,c,t))o.push({t:u.t,ctx:a,cell:u.cell})}o.sort((a,l)=>a.t-l.t);for(const a of o){if(!s.alive)break;const l=Lt(a.ctx.g,a.cell[0],a.cell[1],a.cell[2]);if(!l)continue;const c=sr(a.ctx,a.cell);a.ctx.tank&&(n.lastHitBy.set(a.ctx.tank.id,s.owner),n.lastHitSource.set(a.ctx.tank.id,"shell"));const u=Vv[l.type];if(s.budget<u){No(n,a.ctx,a.cell,1,e,s.owner),s.alive=!1,n.events.push({kind:"shellImpact",pos:c});break}s.budget-=u,ac(n,a.ctx,a.cell,e,s.owner)}s.alive&&(s.pos=so(s.pos,Cl(s.dir,t)),s.pos[1]<0?(s.alive=!1,n.events.push({kind:"shellImpact",pos:[s.pos[0],0,s.pos[2]]})):(Math.abs(s.pos[0])>n.arenaHalf||Math.abs(s.pos[2])>n.arenaHalf)&&(s.alive=!1))}n.shells=n.shells.filter(s=>s.alive)}function qS(n,e){const t=oc(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t)for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Lt(s.g,a,o,r))continue;const l=[a,o,r];XS(sr(s,l),i.pos)<=i.radius&&No(n,s,l,i.damage,e,i.by??null,i.source)}}}function So(n){const e=new Map;for(let t=0;t<n.size.z;t++)for(let i=0;i<n.size.y;i++)for(let s=0;s<n.size.x;s++){const r=Lt(n,s,i,t);r&&e.set(`${s},${i},${t}`,r.type)}return e}function Xs(n,e,t,i){if(!t.length)return;const s=t.map(a=>sr(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+Bv,cells:t.map((a,l)=>({off:Ef(s[l],r),type:i.get(a.join(","))??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id})}function KS(n,e){const t=new Set,i=oc(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=So(s),l=df(s,o);if(l.length===0){if(Xs(n,r,io(s,[]),a),r.tank&&r.part==="hull"){r.tank.alive=!1;const c=n.lastHitBy.get(r.tank.id)??null,u=c===null?void 0:n.tanks.find(h=>h.id===c);if(n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:c,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),n.mode==="tdm"&&u&&u.team!==r.tank.team&&(n.teamScores[u.team]+=1),c===0&&r.tank.team!==0&&(n.playerStreak+=1,Ea(n,"missile"),Ea(n,"supertank"),Ea(n,"bomber")),r.tank.id===0)n.playerStreak=0,n.mode==="tdm"?n.respawnTick=n.tick+xo:(n.lives--,n.lives<=0?n.phase="over":n.respawnTick=n.tick+xo);else if(c===0){const h=n.brains.get(r.tank.id);n.score+=h?.kind==="super"?Ws.super:Ws.slow}const d=i.find(h=>h.tank===r.tank&&h.part==="turret");d&&!t.has(d.g)&&(t.add(d.g),Xs(n,d,io(d.g,[]),So(d.g)))}}else{const c=io(s,l);c.length&&Xs(n,r,c,a)}}}function $S(n,e){for(const t of n.tanks)if(!(!t.alive||Jl(t.turret,"gun")>0)){if(t.selfDestructTick===null){t.selfDestructTick=n.tick+$v,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(!(n.tick<t.selfDestructTick)){n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:Zv,damage:jv,source:"selfDestruct"});for(const[i,s]of[[t.hull,"hull"],[t.turret,"turret"]]){const r={g:i,tank:t,part:s};Xs(n,r,io(i,[]),So(i)),e.set(i,r)}t.alive=!1,n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),t.id===0&&(n.playerStreak=0,n.mode==="tdm"?n.respawnTick=n.tick+xo:(n.lives--,n.lives<=0?n.phase="over":n.respawnTick=n.tick+xo))}}}function ZS(n){const e=[];for(const t of n.chunks)t.vel[1]-=9.8*Dn,t.pos=so(t.pos,Cl(t.vel,Dn)),t.angle+=t.spin*Dn,(t.pos[1]<=.2||n.tick>=t.settleTick)&&e.push(t);if(e.length){n.chunks=n.chunks.filter(t=>!e.includes(t));for(const t of e)for(const i of t.cells)n.rubble.push({x:t.pos[0]+i.off[0],z:t.pos[2]+i.off[2],type:i.type,born:n.tick});for(;n.rubble.length>gf;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function bf(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.length>=12)return;t.charges--,t.cooldownUntil=n.tick+Jd;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+Ox,untilTick:n.tick+Bx,armed:!1})}function jS(n){if(n.tick%60===0)for(const e of n.tanks){if(e.id===0||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i||i.targetId===null||i.mode!=="engage"&&i.mode!=="reposition")continue;const s=n.tanks.find(o=>o.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);r<10||r>45||n.rng.next()>.18||(t.id==="caltrops"?Af(n,e):t.id==="scanner"?Rf(n,e):t.id==="shield"?Cf(n,e):bf(n,e))}}function Af(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+Qd;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:Yx,untilTick:n.tick+qx})}function Rf(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||t.charges<=0||n.tick<t.cooldownUntil||n.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;t.charges--,t.cooldownUntil=n.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=Pt(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+Jx,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function Cf(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||t.charges<=0||n.tick<t.cooldownUntil)return;t.charges--,t.cooldownUntil=n.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x-Math.sin(i)*Cu)),r=Math.max(-190,Math.min(190,e.z-Math.cos(i)*Cu)),o=nv/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),u=Math.max(-190,Math.min(190,r+l)),d=Math.max(-190,Math.min(190,s-a)),h=Math.max(-190,Math.min(190,r-l)),m=Pt(n.nextId++,"pylon",c,u),x=Pt(n.nextId++,"pylon",d,h);m.untilTick=n.tick+Ru,x.untilTick=n.tick+Ru,n.structures.push(m,x),n.fences.push({id:n.nextId++,ax:c,az:u,bx:d,bz:h,pylonA:m.id,pylonB:x.id,height:iv,owner:e.id})}function Ea(n,e){n.playerStreak!==DS[e]||n.powerups[e]||(n.powerups[e]=!0,n.events.push({kind:"powerupEarned",powerup:e,streak:n.playerStreak}))}function JS(n,e,t){if(!n.powerups[t]||!e.alive)return!1;const s=n.tanks.filter(r=>r.alive&&r.id!==e.id&&(n.mode==="ffa"||r.team!==e.team)).reduce((r,o)=>r?Math.hypot(o.x-e.x,o.z-e.z)<Math.hypot(r.x-e.x,r.z-e.z)?o:r:o,null);if(t==="missile"){if(!s)return!1;sc(n,{target:{kind:"tank",id:s.id,weight:1,pos:[s.x,1,s.z]},owner:e.id})}else if(t==="supertank"){const r=of(0,"super",e.x,e.z,e.heading,e.team);r.turretYaw=e.turretYaw,r.gunPitch=e.gunPitch,r.speed=e.speed,r.cooldown=e.cooldown,r.spawnTick=e.spawnTick,r.selfDestructTick=e.selfDestructTick,n.tanks[0]=r,n.abilities.set(0,ms(n.abilities.get(0)?.id??"mines"))}else{if(n.bomber)return!1;const r=s?Math.atan2(s.x-e.x,s.z-e.z):e.heading,o=Math.max(-190,Math.min(190,e.x-Math.sin(r)*165)),a=Math.max(-190,Math.min(190,e.z-Math.cos(r)*165));n.bomber={id:n.nextId++,pos:[o,22,a],dir:[Math.sin(r),0,Math.cos(r)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:s?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:n.tick+1500}}return n.powerups[t]=!1,n.events.push({kind:"powerupUsed",powerup:t}),!0}function QS(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const i of n.caltrops){if(n.tick>=i.untilTick)continue;const s=n.tanks.find(r=>r.id===i.owner);for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-i.x,r.z-i.z)>i.radius||n.mode==="tdm"&&s&&r.team===s.team||(r.speed*=Zx,!t))continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Lt(r.hull,c,l,a)?.type==="tread"&&o.push([c,l,a]);if(o.length)for(let a=0;a<$x&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];No(n,{g:r.hull,tank:r,part:"hull"},l,Kx,e,i.owner,"caltrops")}}}n.caltrops=n.caltrops.filter(i=>n.tick<i.untilTick)}function eM(n){const e=[];for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!ji(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=Gx){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:Vx,damage:Wx,source:"mine",by:t.owner}):e.push(t)}n.mines=e}function tM(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(!i||e>=BS)continue;const s=Po[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}e&&(n.systems=void 0)}function nM(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||t.id===0&&n.bomber?.playerControlled||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||tM(t);for(const e of n.bases){let t=0,i=0;for(const r of n.tanks)r.alive&&(r.id===0&&n.bomber?.playerControlled||Math.hypot(r.x-e.x,r.z-e.z)>e.radius||(r.team===e.team?i++:t++));const s=n.captures.find(r=>r.baseTeam===e.team);if(s&&(s.attackers=t,s.defenders=i,t>0&&i===0?s.progress+=Dn/Bu*(1+.7*(t-1)):i>0&&(s.progress-=Dn/(Bu*2)),s.progress=Math.max(0,Math.min(1,s.progress)),s.progress>=1)){const r=t>0?e.team===0?1:0:null;r!==null&&(n.matchWinner=r,n.phase="over",n.events.push({kind:"baseCaptured",team:r,baseTeam:e.team})),s.progress=0}}}function wf(n,e=[]){if(n.events=[],n.phase==="over")return;n.tick+=1;const t=new Map;if(n.phase==="play"&&!n.tanks[0].alive&&n.respawnTick>0&&n.tick>=n.respawnTick&&(n.mode==="tdm"||e[0]?.firePressed)){let r,o,a;if(n.mode==="tdm"){const c=Sf(n,0);r=c.x,o=c.z,a=c.heading}else{const c=n.rng.next()*Math.PI*2;r=Math.sin(c)*120,o=Math.cos(c)*120,a=n.rng.next()*Math.PI*2}const l=rf(0,r,o,a,0);l.spawnTick=n.tick,n.tanks[0]=l,n.abilities.set(0,ms(n.abilities.get(0)?.id??"mines")),n.respawnTick=0}const i=e[0]??Vs();!(n.bomber?.playerControlled===!0&&n.bomber.owner===0)&&i.powerup&&n.tanks[0].alive&&JS(n,n.tanks[0],i.powerup),n.bomberCommand=i;for(let r=0;r<n.tanks.length;r++){const o=n.tanks[r];if(!o.alive)continue;const a=n.brains.get(o.id),l=n.bomber?.playerControlled===!0&&n.bomber.owner===0,c=r===0?l?Vs():i:a?cS(n,a,o):Vs();if(c.deployPressed){const u=n.abilities.get(o.id);u?.id==="caltrops"?Af(n,o):u?.id==="scanner"?Rf(n,o):u?.id==="shield"?Cf(n,o):bf(n,o)}if(Mv(o,c,Dn,n.arenaHalf),o.cooldown=Math.max(0,o.cooldown-Dn),c.fire&&o.cooldown===0&&df(o.turret,"turret").length>0){const u=cf(o),d=Io(o,[0,Ue,o.turret.size.z/2*Ue+.15]);n.shells.push({id:n.nextId++,owner:o.id,pos:d,dir:u,budget:Hv,alive:!0});const h=n.brains.get(o.id)?.kind,m=h?tr[h].cooldown:null,x=hv(ec(o).weapon);o.cooldown=(m?m[0]+n.rng.next()*(m[1]-m[0]):hf)*x,n.events.push({kind:"fire",pos:d,dir:u,owner:o.id})}}if(YS(n,t),ES(n),hS(n),zS(n),jS(n),eM(n),n.tick%600===0){for(const r of n.structures)if(r.kind==="scan"&&r.grid.cells.some(o=>o)){n.events.push({kind:"scanPing",pos:[r.x,.5,r.z]});break}}qS(n,t);for(const r of n.tanks){if(!r.alive||Math.abs(r.speed)<.5)continue;const o=r.hull.size.x*Ue/2,a=r.hull.size.z*Ue/2,l=Math.hypot(o,a)+Ue,c=r.hull.size.y*Ue;for(const u of n.structures){const d=u.grid.size.x*Ue/2+l,h=u.grid.size.z*Ue/2+l;if(Math.abs(r.x-u.x)>d||Math.abs(r.z-u.z)>h)continue;const m=r.x-u.x,x=r.z-u.z,M=Math.max(0,Math.floor((m-l)/Ue+u.grid.size.x/2)),g=Math.min(u.grid.size.x-1,Math.ceil((m+l)/Ue+u.grid.size.x/2)),p=Math.max(0,Math.floor((x-l)/Ue+u.grid.size.z/2)),w=Math.min(u.grid.size.z-1,Math.ceil((x+l)/Ue+u.grid.size.z/2)),R=[];for(let f=p;f<=w;f++)for(let T=M;T<=g;T++)for(let _=0;_<u.grid.size.y&&!(_*Ue>=c);_++){if(!Lt(u.grid,T,_,f))continue;const v=u.x+(T-u.grid.size.x/2+.5)*Ue,S=u.z+(f-u.grid.size.z/2+.5)*Ue,A=Do(r,[v,0,S]);Math.abs(A[0])<=o+Ue*.5&&Math.abs(A[2])<=a+Ue*.5&&R.push([T,_,f])}if(!R.length)continue;const b={g:u.grid,structure:u},D=So(u.grid),P=[];for(const f of R)Lt(u.grid,f[0],f[1],f[2])?.type==="ammo"?n.pendingExplosions.push({pos:sr(b,f),radius:pf,damage:mf,source:"ammo",by:r.id}):P.push(f),gs(u.grid,f[0],f[1],f[2],null);t.set(u.grid,b),Xs(n,b,P,D),r.speed*=.85}for(const u of n.fences){if(!vo(n,u))continue;const d=US(u,r.x,r.z,r.hull.size.z*Ue/2);d&&(r.x+=d.x,r.z+=d.z,r.speed*=.5)}}if(n.tick%30===0){for(const r of n.lavaPools)if(!(n.tick>=r.untilTick))for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-r.x,o.z-r.z)>r.radius)continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let u=0;u<o.hull.size.x;u++)Lt(o.hull,u,c,l)&&a.push([u,c,l]);if(a.length)for(let l=0;l<Kv&&a.length;l++){const c=a.splice(Math.floor(n.rng.next()*a.length),1)[0];No(n,{g:o.hull,tank:o,part:"hull"},c,qv,t,null,"volcano")}}n.lavaPools=n.lavaPools.filter(r=>n.tick<r.untilTick)}QS(n,t),KS(n,t),$S(n,t),ZS(n),iS(n),n.mode==="tdm"&&nM(n);for(const r of n.events)r.kind==="blockDestroyed"&&r.by===0?n.score+=Ws.block:r.kind==="kill"&&r.by===0&&(n.score+=r.what==="bomber"?Ws.bomber:Ws.missile);for(;n.score>=n.nextLifeAt;)n.lives++,n.nextLifeAt+=1e4;for(;n.rubble.length>gf;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=Lo&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const iM=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class sM{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,u=a+(e()-.5)*80,d=[Math.sin(c)*u,160+e()*80,Math.cos(c)*u],h=iM([d[0]-l[0],d[1]-l[1],d[2]-l[2]]),m=85+e()*35;this.shells.push({pos:l,dir:h,speed:m,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const rM=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function Pf(n){const e=[],t=new Map,i=Ue,s=d=>(d-n.size.x/2)*i,r=d=>d*i,o=d=>(d-n.size.z/2)*i,a=(d,h,m,x)=>[s(h+d[0]),r(m+d[1]),o(x+d[2])];for(let d=0;d<n.size.z;d++)for(let h=0;h<n.size.y;h++)for(let m=0;m<n.size.x;m++)if(Lt(n,m,h,d))for(const{d:x,corners:M}of rM){if(Lt(n,m+x[0],h+x[1],d+x[2]))continue;const g=M.map(p=>a(p,m,h,d));for(const p of[0,1,2,0,2,3])e.push(...g[p]);for(let p=0;p<4;p++){const w=g[p],R=g[(p+1)%4],b=w.map(f=>f.toFixed(4)).join(","),D=R.map(f=>f.toFixed(4)).join(","),P=b<D?`${b}|${D}`:`${D}|${b}`;t.has(P)||t.set(P,[...w,...R])}}const l=new tt;l.setAttribute("position",new Qe(e,3));const c=[];for(const d of t.values())c.push(...d);const u=new tt;return u.setAttribute("position",new Qe(c,3)),{faces:l,edges:u}}function oM(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),l=-(n*o+e*r)*(s/i);const c=Math.hypot(a,l),u=c>s;return u&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:u}}function Gu(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function Ki(n,e){return n+e}function ni(n,e=0){return e-n}function aM(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function Vr(n,e,t){return t-Math.atan2(n,e)}const ii=38,ba=200,Vu=[16729139,16739133,12986408,16747109,12000284];function lM(n,e=255,t=!1){return"#"+(t?16723245:Vu[Math.abs(n)%Vu.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function cM(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function uM(n){return .35+.65*(.5+.5*Math.sin(n/120))}function dM(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=()=>{n.width=window.innerWidth,n.height=window.innerHeight};i(),window.addEventListener("resize",i);function s(a){const l=document.createElement("div");for(l.className="alert",l.textContent=a,t.append(l),setTimeout(()=>l.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function r(a,l,c,u,d){e.fillStyle=d,e.beginPath(),e.moveTo(a+Math.sin(c)*u,l-Math.cos(c)*u),e.lineTo(a+Math.sin(c+2.55)*u*.75,l-Math.cos(c+2.55)*u*.75),e.lineTo(a+Math.sin(c-2.55)*u*.75,l-Math.cos(c-2.55)*u*.75),e.closePath(),e.fill()}function o(a){const l=n.width,c=n.height;e.clearRect(0,0,l,c);const u=a.palette,d=u.hud,h=Ki(a.heading,a.turretYaw);e.fillStyle=d+"14",e.fillRect(0,0,l,90),e.strokeStyle=d+"88",e.beginPath(),e.moveTo(0,90.5),e.lineTo(l,90.5),e.stroke();const m=l/2,x=45;e.strokeStyle=d+"aa",e.beginPath(),e.arc(m,x,ii,0,Math.PI*2),e.stroke(),e.strokeStyle=d+"44",e.beginPath(),e.arc(m,x,ii*30/ba,0,Math.PI*2),e.stroke();const M=ni(h,h),g=Gu(M,ii);e.strokeStyle=d+"55",e.beginPath(),e.moveTo(m,x),e.lineTo(m+g.x,x+g.y),e.stroke();const p=(S,A)=>{const L=oM(S-a.x,A-a.z,h,ba,ii-3);return{x:m+L.x,y:x+L.y}};if(a.storm){e.fillStyle=d+"66";for(let S=0;S<60;S++){const A=Math.random()*Math.PI*2,L=Math.random()*ii;e.fillRect(m+Math.sin(A)*L,x-Math.cos(A)*L,1.5,1.5)}}else{for(const S of a.bases){if(Math.hypot(S.x-a.x,S.z-a.z)>ba)continue;const A=p(S.x,S.z),L=S.team===0?"#39ff6b":"#ff4433";e.fillStyle=L+"22",e.fillRect(A.x-3,A.y-3,6,6),e.strokeStyle=L+"cc",e.lineWidth=1.5,e.strokeRect(A.x-3,A.y-3,6,6)}for(const S of a.allies){const A=p(S.x,S.z),L=ni(S.heading,h),z=ni(S.heading+S.turretYaw,h);r(A.x,A.y,L,S.super?6:4.5,"#39ff6b"),e.strokeStyle="#39ff6bcc",e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(A.x+Math.sin(z)*8,A.y-Math.cos(z)*8),e.stroke()}if(a.known)for(const[S,A]of a.known){const L=p(A.x,A.z),z=a.tick-A.tick,O=A.source==="gunfire"||A.source==="ping"?Math.max(0,1-z/180):1,X=Math.floor(O*255),Z=a.superIds.has(S),W=lM(S,X,Z),oe=a.tankHeadings.get(S)??A.heading,de=a.tankTurrets.get(S)??A.turretYaw??0;r(L.x,L.y,ni(oe,h),Z?6:4.5,W);const Se=ni(oe+de,h);e.strokeStyle=W,e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(L.x+Math.sin(Se)*8,L.y-Math.cos(Se)*8),e.stroke()}e.fillStyle="#35e0ff";for(const S of a.scanners){const A=p(S.x,S.z);e.beginPath(),e.moveTo(A.x,A.y-4),e.lineTo(A.x+4,A.y),e.lineTo(A.x,A.y+4),e.lineTo(A.x-4,A.y),e.closePath(),e.fill()}if(a.scanPulses.length){e.save(),e.beginPath(),e.arc(m,x,ii,0,Math.PI*2),e.clip(),e.lineWidth=1.5;for(const S of a.scanPulses){const A=p(S.x,S.z),L=Math.max(0,Math.min(1,S.progress));e.strokeStyle=`rgba(53,224,255,${(1-L).toFixed(3)})`,e.beginPath(),e.arc(A.x,A.y,4+L*22,0,Math.PI*2),e.stroke()}e.restore()}for(const S of a.mineBlips){const A=p(S.x,S.z);e.fillStyle=S.armed?d:d+"55",e.fillRect(A.x-1.5,A.y-1.5,3,3)}for(const S of a.caltropBlips){const A=p(S.x,S.z);e.strokeStyle="#ffb84d",e.strokeRect(A.x-2,A.y-2,4,4)}e.strokeStyle=d+"bb",e.lineWidth=1.5;for(const S of a.shieldLines){const A=p(S.ax,S.az),L=p(S.bx,S.bz);e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(L.x,L.y),e.stroke()}for(const S of a.missiles){const A=p(S.x,S.z),L=(S.targeted?5+Math.sin(a.tick*.4)*1.5:3.5)*S.scale;r(A.x,A.y,ni(S.heading,h),L,S.targeted?"#ff4433":"#ffaa33")}if(a.bomber&&a.bomberBlip){const S=p(a.bomber.x,a.bomber.z);r(S.x,S.y,ni(a.bomber.heading,h),6,d)}}if(a.threatBearing){const S=a.threatBearing.angle,A=ii-5,L=m+Math.sin(S)*A,z=x-Math.cos(S)*A,O=Math.max(0,1-a.threatBearing.progress);r(L,z,S,5,`rgba(255,68,51,${O.toFixed(3)})`)}r(m,x,ni(a.heading,h),6,u.worldCss);const w=Gu(0,11);e.strokeStyle=d,e.beginPath(),e.moveTo(m,x),e.lineTo(m+w.x,x+w.y),e.stroke(),e.font="13px monospace",e.textAlign="left",a.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(a.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(a.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=d,e.fillText(`SCORE ${String(a.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${a.lives}`,12,52));const R=Math.floor(a.secondsLeft/60),b=Math.floor(a.secondsLeft%60);if(e.textAlign="right",e.fillStyle=d,e.fillText(`T-${String(R).padStart(2,"0")}:${String(b).padStart(2,"0")}`,m-ii-14,32),e.textAlign="left",a.mode==="tdm"){e.font="bold 11px monospace",e.textAlign="center";let S=108;for(const A of a.captures){if(A.progress<=0&&A.attackers===0)continue;const L=A.baseTeam===0,z=A.attackers>0&&A.defenders>0,O=z?"#ffaa33":L?"#ff4433":"#39ff6b",X=L?z?"BASE CONTESTED":"BASE UNDER ATTACK":z?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=O,e.fillText(`${X} ${Math.round(A.progress*100)}%`,l/2,S),e.fillStyle=O+"33",e.fillRect(l/2-120,S+5,240,5),e.fillStyle=O,e.fillRect(l/2-120,S+5,240*A.progress,5),S+=24}e.textAlign="left"}if(a.alive&&!a.bomberRun){const S=l/2,A=c/2;e.strokeStyle=u.worldCss+"cc",e.beginPath(),e.moveTo(S-10,A),e.lineTo(S-4,A),e.moveTo(S+4,A),e.lineTo(S+10,A),e.moveTo(S,A-10),e.lineTo(S,A-4),e.moveTo(S,A+4),e.lineTo(S,A+10),e.stroke(),e.strokeStyle=d+"aa",e.beginPath(),e.arc(S,A,15,-Math.PI/2,-Math.PI/2+Math.PI*2*a.cooldownFrac),e.stroke();const L=A-a.elevation*40;e.strokeStyle=u.worldCss+"88",e.beginPath(),e.moveTo(S-6,L),e.lineTo(S+6,L),e.stroke()}if(a.deathcam){const S=Math.max(120,c*.24);e.font="bold 16px monospace",e.textAlign="center";const A=e.measureText(a.deathcam).width;e.fillStyle=d+"20",e.fillRect(l/2-A/2-16,S-22,A+32,32),e.fillStyle=d,e.fillText(a.deathcam,l/2,S),e.textAlign="left"}if(a.bomberRun&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",l/2,c*.28),e.font="11px monospace",e.fillStyle=d+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",l/2,c*.28+20),e.textAlign="left"),a.alive&&a.missileLocks>0){const S=c*.82,A=uM(a.now),L=cM(a.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const z=e.measureText(L).width;e.fillStyle=d+Math.floor(A*32).toString(16).padStart(2,"0"),e.fillRect(l/2-z/2-16,S-22,z+32,32),e.strokeStyle=d+Math.floor(A*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(l/2-z/2-16,S-22,z+32,32),e.fillStyle=d+Math.floor(A*255).toString(16).padStart(2,"0"),e.fillText(L,l/2,S),e.textAlign="left"}const D=c*.68,P=S=>{e.font="bold 13px monospace",e.textAlign="center";const A=e.measureText(S).width;e.fillStyle=d+"18",e.fillRect(l/2-A/2-12,D-19,A+24,28),e.fillStyle=d,e.fillText(S,l/2,D),e.textAlign="left"};a.spectator?P(a.respawnReady?`SPECTATING ${a.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${a.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(a.spectator.secondsLeft)}s`):a.respawnReady&&P("PRESS SPACE TO RESPAWN"),a.alive&&a.selfDestructSeconds!==null&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=d,e.fillText(`SELF-DESTRUCT ${Math.ceil(a.selfDestructSeconds)}s`,l/2,c-96),e.textAlign="left");const f=[["HULL",a.status.hull],["CORE",a.status.core],["DRIVE",a.status.drive],["WEAPON",a.status.weapon]],T=50,_=78;e.font="10px monospace",f.forEach(([S,A],L)=>{const z=c-78+L*14;e.fillStyle=d+"cc",e.fillText(S,12,z+4),e.fillStyle=d+"22",e.fillRect(T,z-3,_,7),e.fillStyle=A<.35?d:u.worldCss,e.fillRect(T,z-3,_*A,7),e.strokeStyle=d+"77",e.strokeRect(T+.5,z-2.5,_-1,6),e.fillStyle=d+"cc",e.fillText(`${Math.round(A*100)}%`,T+_+7,z+4)}),e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=d+"cc",e.fillText(`STREAK ${a.streak}`,l-12,c-108);const v=[];if(a.powerups.missile&&v.push("1 MISSILE"),a.powerups.supertank&&v.push("2 SUPERTANK"),a.powerups.bomber&&v.push("3 BOMBER"),v.length&&(e.fillStyle="#ffaa33",e.fillText(v.join(" · "),l-12,c-94)),e.textAlign="left",a.ability){const S=a.ability.charges>0&&a.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=S?d:d+"77";const A=a.ability.charges<=0?" · EMPTY":a.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${a.ability.code} ×${a.ability.charges}${A}`,l-12,c-80),e.textAlign="left"}if(a.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",l/2,c-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",a.killfeed.slice(-4).forEach((S,A)=>{const L=a.now-S.born,z=Math.max(0,1-L/6e3);e.fillStyle=d+Math.floor(z*220).toString(16).padStart(2,"0"),e.fillText(S.text,l-12,c-60+A*14)}),e.textAlign="left",a.hitFlash&&a.now-a.hitFlash.born<450){const S=a.hitFlash.angle,A=1-(a.now-a.hitFlash.born)/450,L=Math.min(l,c)/2-40,z=l/2+Math.sin(S)*L,O=c/2-Math.cos(S)*L;e.fillStyle=d+Math.floor(A*255).toString(16).padStart(2,"0"),e.beginPath(),e.moveTo(z+Math.sin(S)*12,O-Math.cos(S)*12),e.lineTo(z+Math.sin(S+2.5)*8,O-Math.cos(S+2.5)*8),e.lineTo(z+Math.sin(S-2.5)*8,O-Math.cos(S-2.5)*8),e.closePath(),e.fill()}}return{canvas:n,draw:o,alert:s}}function fM(n,e){return(n?1:0)-(e?1:0)}function hM(n,e){return(n?1:0)-(e?1:0)}const nn=new Set;let Wu=!1,Wr=!1,os=null;const pM=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3"]);function mM(n){pM.has(n.code)&&(n.preventDefault(),nn.add(n.code),n.repeat||(n.code==="Digit1"?os="missile":n.code==="Digit2"?os="supertank":n.code==="Digit3"&&(os="bomber")))}function gM(n){nn.delete(n.code)}function _M(){nn.clear()}function xM(){window.addEventListener("keydown",mM),window.addEventListener("keyup",gM),window.addEventListener("blur",_M)}function Df(){const n=Vs();n.throttle=(nn.has("KeyW")?1:0)-(nn.has("KeyS")?1:0),n.turn=hM(nn.has("KeyA"),nn.has("KeyD")),n.turretYaw=fM(nn.has("ArrowLeft"),nn.has("ArrowRight")),n.gunPitch=(nn.has("ArrowUp")?1:0)-(nn.has("ArrowDown")?1:0);const e=nn.has("Space");n.fire=e,n.firePressed=e&&!Wu,Wu=e;const t=nn.has("KeyE");n.deploy=t,n.deployPressed=t&&!Wr,Wr=t,os&&(n.powerup=os,os=null);const i=navigator.getGamepads?navigator.getGamepads():[];for(const s of i){if(!s)continue;const r=h=>Math.abs(h)>.15?h:0,o=r(s.axes[0]??0),a=r(s.axes[1]??0),l=r(s.axes[2]??0),c=r(s.axes[3]??0),u=!!s.buttons[0]?.pressed||!!s.buttons[7]?.pressed,d=!!s.buttons[2]?.pressed;if(o||a||l||c||u||d){n.throttle=-a,n.turn=-o,n.turretYaw=-l,n.gunPitch=-c,n.fire=u,n.deploy=d,n.deployPressed=d&&!Wr,Wr=d;break}}return n}const Sn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1]},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1]},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1]},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1]}];class vM{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new tt;i.setAttribute("position",new an(this.pos,3).setUsage(yc)),i.setAttribute("color",new an(this.col,3).setUsage(yc));const s=new Wl({vertexColors:!0,blending:qs,depthWrite:!1,transparent:!0,fog:t});this.object=new kd(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,l,c,u,d=.5,h=0,m=0,x=0){const M=this.cursor++%this.max*15,g=this.p;g[M]=e,g[M+1]=t,g[M+2]=i,g[M+3]=s,g[M+4]=r,g[M+5]=o,g[M+6]=a,g[M+7]=a,g[M+8]=d,g[M+9]=l,g[M+10]=c,g[M+11]=u,g[M+12]=h,g[M+13]=m,g[M+14]=x}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],l=t[s+14];o===0&&a===0&&l===0&&(o=t[s+3],a=t[s+4],l=t[s+5]);const c=Math.hypot(o,a,l)||1,u=t[s+8]/c;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*u,this.pos[r+4]=t[s+1]-a*u,this.pos[r+5]=t[s+2]-l*u;const d=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*d,this.col[r+1]=this.col[r+4]=t[s+10]*d,this.col[r+2]=this.col[r+5]=t[s+11]*d}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class rr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const SM=new Od(-1,1,1,-1,0,1);class MM extends tt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const yM=new MM;class If{constructor(e){this._mesh=new It(yM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Lf extends rr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hs.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new If(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xu extends rr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class TM extends rr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class EM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lf(ro),this.copyPass.material.blending=Vn,this.clock=new Kp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xu!==void 0&&(o instanceof Xu?i=!0:o instanceof TM&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class bM extends rr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ge}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const AM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class xs extends rr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,o,{type:Wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new on(r,o,{type:Wn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new on(r,o,{type:Wn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}const a=AM;this.highPassUniforms=hs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hs.clone(ro.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,blending:qs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new $n,this._fsQuad=new If(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Re(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=xs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=xs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}xs.BlurDirectionX=new Re(1,0);xs.BlurDirectionY=new Re(0,1);const RM={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new Re(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function CM(n,e,t){const i=n.getDrawingBufferSize(new Re),s=new on(i.x,i.y,{type:Mn}),r=new EM(n,s);r.addPass(new bM(e,t));const o=new xs(new Re(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Lf(RM);a.uniforms.uRes.value.set(i.x,i.y),r.addPass(a);let l=new Kc(i.x,i.y);return a.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:a,render(c){a.uniforms.uTime.value=c,r.render(),n.copyFramebufferToTexture(l)},resize(c,u){r.setSize(c,u);const d=n.getDrawingBufferSize(new Re);a.uniforms.uRes.value.set(d.x,d.y),l.dispose(),l=new Kc(d.x,d.y),a.uniforms.tPrev.value=l}}}const Yu=1931834,Xr=Math.PI*2;function wM(n){const e=(v,S)=>new Jp(400,80,v,S),t=[];for(let v=0;v<256;v++){const S=v/256*Xr,A=14+22*Math.abs(Math.sin(S*3.1))+12*Math.abs(Math.sin(S*7.3+1.7))+6*Math.sin(S*13.7);t.push(Math.sin(S)*620,A,Math.cos(S)*620)}new tt().setAttribute("position",new Qe(t,3));const r=[];for(let v=0;v<256;v++){const S=v*3,A=(v+1)%256*3;r.push(t[S],t[S+1],t[S+2],t[A],t[A+1],t[A+2])}const o=ct(Yu,1.1,{fog:!1});n.add(Zt(r,o));const a=[];for(let v=0;v<256;v++){const S=v*3,A=(v+1)%256*3;a.push(t[S],-2,t[S+2],t[A],-2,t[A+2],t[A],t[A+1],t[A+2],t[S],-2,t[S+2],t[A],t[A+1],t[A+2],t[S],t[S+1],t[S+2])}const l=new tt;l.setAttribute("position",new Qe(a,3));const c=new $n({color:0,side:Kt,fog:!1}),u=new It(l,c);n.add(u);const d=.9,h=Math.sin(d)*620,m=Math.cos(d)*620,x=[[0,95],[22,64],[44,40],[64,24],[76,15]],M=10,g=[];for(const[v,S]of x)for(let A=0;A<M;A++){const L=A/M*Xr,z=(A+1)/M*Xr;g.push(h+Math.sin(L)*S,v,m+Math.cos(L)*S,h+Math.sin(z)*S,v,m+Math.cos(z)*S)}for(let v=0;v<M;v++){const S=v/M*Xr;for(let A=0;A<x.length-1;A++){const[L,z]=x[A],[O,X]=x[A+1];g.push(h+Math.sin(S)*z,L,m+Math.cos(S)*z,h+Math.sin(S)*X,O,m+Math.cos(S)*X)}}const p=ct(Yu,1.2,{fog:!1});n.add(Zt(g,p));const w=new N(h,78,m),R=[],b=-350,D=210,P=-520,f=14;for(let v=0;v<=40;v++){const S=Math.PI*.25+v/40*Math.PI*1.5;R.push(b+Math.cos(S)*f,D+Math.sin(S)*f,P)}for(let v=40;v>=0;v--){const S=Math.PI*.25+v/40*Math.PI*1.5;R.push(b+6+Math.cos(S)*f*.92,D+Math.sin(S)*f*.92,P)}const T=[];for(let v=0;v<R.length/3-1;v++){const S=v*3,A=S+3;T.push(R[S],R[S+1],R[S+2],R[A],R[A+1],R[A+2])}const _=ct(10485696,1.2,{fog:!1});return n.add(Zt(T,_)),{crater:w,mountainMat:o,volcanoMat:p,moonMat:_,makeGrid:e}}function PM(n){const e=[],t=[],i=Ue;for(const o of n){const a=o.x-i/2,l=o.x+i/2,c=0,u=i,d=o.z-i/2,h=o.z+i/2,m=[[a,c,d],[l,c,d],[l,c,h],[a,c,h],[a,u,d],[l,u,d],[l,u,h],[a,u,h]],x=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const M of x){for(const g of[0,1,2,0,2,3])e.push(...m[M[g]]);for(let g=0;g<4;g++)t.push(...m[M[g]],...m[M[(g+1)%4]])}}const s=new tt;s.setAttribute("position",new Qe(e,3));const r=new tt;return r.setAttribute("position",new Qe(t,3)),{faces:s,edges:r}}function DM(n){const e=[],t=Ue/2;for(const{off:s}of n){const[r,o,a]=s,l=[[r-t,o-t,a-t],[r+t,o-t,a-t],[r+t,o-t,a+t],[r-t,o-t,a+t],[r-t,o+t,a-t],[r+t,o+t,a-t],[r+t,o+t,a+t],[r-t,o+t,a+t]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[u,d]of c)e.push(...l[u],...l[d])}const i=new tt;return i.setAttribute("position",new Qe(e,3)),i}const Ys={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,volMaster:.8,volSfx:.8},Uf="vectorzone-settings";function IM(n){const e={...Ys,...n??{}};return zx.includes(e.ability)||(e.ability=Ys.ability),ps.includes(e.ability)||(e.ability=Ys.ability),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function LM(){try{const n=localStorage.getItem(Uf);return n?IM(JSON.parse(n)):{...Ys}}catch{return{...Ys}}}function oo(n){try{localStorage.setItem(Uf,JSON.stringify(n))}catch{}}function UM(n,e,t){const i=document.createElement("div");i.id="panel";const s=()=>{oo(n),t(n)},r=(D,P)=>{const f=document.createElement("label");f.className="row";const T=document.createElement("span");T.textContent=D,f.append(T,P),i.append(f)},o=document.createElement("button"),a=()=>{o.textContent=e[n.palette%e.length]};a(),o.onclick=()=>{n.palette=(n.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=n.safe,c.onchange=()=>{n.safe=c.checked,s()},r("safe mode",c);const u=document.createElement("input");u.type="range",u.min="0",u.max="2",u.step="0.1",u.value=String(n.bloom),u.oninput=()=>{n.bloom=Number(u.value),s()},r("bloom",u);const d=document.createElement("input");d.type="range",d.min="0",d.max="1",d.step="0.1",d.value=String(n.crt),d.oninput=()=>{n.crt=Number(d.value),s()},r("crt",d);const h=document.createElement("input");h.type="checkbox",h.checked=n.shake,h.onchange=()=>{n.shake=h.checked,s()},r("shake",h);const m=document.createElement("input");m.type="range",m.min="50",m.max="90",m.step="5",m.value=String(n.fov),m.oninput=()=>{n.fov=Number(m.value),s()},r("fov",m);const x=document.createElement("input");x.type="range",x.min="0.5",x.max="1",x.step="0.25",x.value=String(n.res),x.oninput=()=>{n.res=Number(x.value),s()},r("res",x);const M=document.createElement("select");for(const D of NS){const P=document.createElement("option");P.value=D,P.textContent=rc[D].label,M.append(P)}M.value=n.map,M.onchange=()=>{n.map=M.value,s()},r("map",M);const g=document.createElement("select");{const D=document.createElement("option");D.value="ffa",D.textContent="FFA";const P=document.createElement("option");P.value="tdm",P.textContent="TDM",g.append(D,P)}g.value=n.mode,g.onchange=()=>{n.mode=g.value,s()},r("mode",g);const p=document.createElement("select");for(const D of $l){const P=document.createElement("option");P.value=D.id,P.textContent=ps.includes(D.id)?D.label:`${D.label} (LOCKED)`,P.disabled=!ps.includes(D.id),p.append(P)}p.value=n.ability,p.onchange=()=>{n.ability=p.value,s()},r("loadout",p);const w=document.createElement("input");w.type="checkbox",w.checked=n.devMode,w.onchange=()=>{n.devMode=w.checked,s()},r("dev mode",w);const R=document.createElement("input");R.type="range",R.min="0",R.max="1",R.step="0.1",R.value=String(n.volMaster),R.oninput=()=>{n.volMaster=Number(R.value),s()},r("vol",R);const b=document.createElement("input");return b.type="range",b.min="0",b.max="1",b.step="0.1",b.value=String(n.volSfx),b.oninput=()=>{n.volSfx=Number(b.value),s()},r("sfx",b),i}function NM(n,e,t){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="SELECT MODE AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const u=()=>{l.classList.toggle("active",n.mode==="ffa"),c.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),u())},c.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),u())},u(),a.append(l,c),s.append(a);const d=document.createElement("div");d.className="ability-grid";const h=new Map;for(const p of $l){const w=ps.includes(p.id),R=document.createElement("button");R.type="button",R.className="ability-card",R.disabled=!w;const b=document.createElement("strong");b.textContent=w?p.code:`${p.code}·LOCK`;const D=document.createElement("span");D.textContent=p.label;const P=document.createElement("small");P.textContent=w?p.description:`${p.description} Coming soon.`,R.append(b,D,P),R.onclick=()=>{if(w){n.ability=p.id,e(n);for(const[f,T]of h)T.classList.toggle("selected",f===p.id)}},h.set(p.id,R),d.append(R)}s.append(d);const m=document.createElement("p");m.className="menu-hint",m.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(m);const x=document.createElement("div");x.className="menu-footer";const M=document.createElement("span");M.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${rc[n.map].label}`;const g=document.createElement("button");g.type="button",g.id="start-match",g.textContent="START MATCH",g.onclick=t,x.append(M,g),s.append(x);for(const[p,w]of h)w.classList.toggle("selected",p===n.ability);return i}function qu(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function FM(n){const e=ec(n);return{hull:qu(fn(n.hull,"hull")+fn(n.turret,"hull"),n.maxHp.hull),core:qu(fn(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function Nf(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function kM(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function zM(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function HM(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function OM(n){return n<5?(1-n/5)*.18:0}const BM=900,GM=1400,VM=2200;function WM(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function XM(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function YM(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?BM:VM))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=GM))return{...n,stage:"spectator",startedAt:e};return n}const lc=3800939,Dt=new Nx({antialias:!0});Dt.setPixelRatio(Math.min(window.devicePixelRatio,2));Dt.setSize(window.innerWidth,window.innerHeight);Dt.info.autoReset=!1;document.body.appendChild(Dt.domElement);const Ye=new Fp;Ye.background=new Ge(0);Ye.fog=new Vl(0,60,260);const qe=new dn(60,window.innerWidth/window.innerHeight,.1,2e3),ao=document.getElementById("stats"),Ff=new $n({color:0,side:Kt}),Fo=ct(lc,2.4),kf=ct(3800939,2.4),qM=ct(16729139,2.4),zf=ct(lc,1.4),Hf=ct(lc,1.8),KM=ct(16755251,2.6,{fog:!1}),$M=new $n({color:16739115,fog:!1,depthWrite:!1}),ZM=ct(16729139,1.8),jM=ct(3531007,1.8),Gt=LM(),V=VS(11827170,Gt.map,Gt.ability,Gt.mode);let ae=V.tanks[0],bn=null,Ku=null,$e=null,lo=null;function as(n,e=Fo){const t=Pf(n),i=new It(t.faces,Ff),s=no(t.edges,e),r=new zs;return r.add(i,s),{group:r,mesh:i,lines:s,rev:n.rev}}function Fs(n,e){if(n.rev===e.rev)return;const t=Pf(e);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=t.faces,Zd(n.lines,t.edges),n.rev=e.rev,cc++}const Of=V.mode==="tdm"?kf:Fo,Qi=as(ae.hull,Of),_n=as(ae.turret,Of);_n.group.position.set(ae.turretPivot.x,ae.turretPivot.y,ae.turretPivot.z);_n.group.rotation.order="YXZ";Qi.group.add(_n.group);Ye.add(Qi.group);let cc=0;const wl=new Map,Bf=n=>n==="depot"?ZM:n==="scan"||n==="beacon"?jM:zf;for(const n of V.structures){const e=as(n.grid,Bf(n.kind));e.group.position.set(n.x,0,n.z),Ye.add(e.group),wl.set(n.id,e)}const Gf=new $n({color:0,side:Kt}),uc=ct(1931834,1);let Mo=new It(new tt,Gf),yo=Zt(new Float32Array(6),uc);Mo.frustumCulled=!1;yo.frustumCulled=!1;Ye.add(Mo,yo);let $u=-1;const Yr=new Map,Zu=ct(3800939,1.4,{transparent:!0,opacity:.4}),ju=ct(16755251,2),JM=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),qr=new Map,Aa=new Map,Ju=ct(3800939,1.2,{transparent:!0,opacity:.6}),Vf=ct(16726831,3.6,{transparent:!0,opacity:.8}),Wf=new $n({color:16726831,transparent:!0,opacity:.12,side:Kt,depthWrite:!1,fog:!1}),Pl=Zt(new Float32Array(6),Vf),es=new It(new tt,Wf);es.frustumCulled=!1;Ye.add(Pl,es);let Qu="",Ra=0;const Xf=ct(16758861,2,{transparent:!0,opacity:.85,fog:!1}),Yf=new $n({color:16758861,transparent:!0,opacity:.08,side:Kt,depthWrite:!1,fog:!1}),Dl=Zt(new Float32Array(6),Xf),ts=new It(new tt,Yf);ts.frustumCulled=!1;Ye.add(Dl,ts);let ed="";const td=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},QM=ct(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),ey=ct(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),ty=ct(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),ny=ct(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of V.bases){const e=[],t=n.radius;for(let r=0;r<48;r++){const o=r/48*Math.PI*2,a=(r+1)/48*Math.PI*2;e.push(n.x+Math.sin(o)*t,.08,n.z+Math.cos(o)*t,n.x+Math.sin(a)*t,.08,n.z+Math.cos(a)*t)}e.push(n.x,.08,n.z,n.x,12,n.z),e.push(n.x-1,12,n.z,n.x+1,12,n.z),e.push(n.x,12,n.z-1,n.x,12,n.z+1),Ye.add(Zt(new Float32Array(e),n.team===0?QM:ey));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),Ye.add(Zt(new Float32Array(i),n.team===0?ty:ny))}let tn=0;const si=new Float32Array(432),qf=ct(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),To=Zt(si,qf);To.visible=!1;Ye.add(To);let Ca=0;const Kr=new Map,$r=new Map;let zn=null;const iy=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),sy=ct(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),ns=Zt(iy,sy);ns.visible=!1;Ye.add(ns);let nr=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(nr=!nr)});const nd=new Float32Array(4096),Eo=Zt(new Float32Array(6),ct(16729139,1,{transparent:!0,opacity:.7}));Eo.visible=!1;Ye.add(Eo);const Kf=ct(1931834,.9,{transparent:!0,opacity:.5}),St=new Float32Array(18),co=Zt(St,Kf);Ye.add(co);const Yt=dM();let id=-1e9;const Yi=[];let sd=!1;const ks=[];let wa=null,qi=null;const $f="vectorzone-scores";function ry(){try{return JSON.parse(localStorage.getItem($f)??"[]")}catch{return[]}}function oy(){const n=Sn[Gt.palette%Sn.length],e=document.createElement("div");if(e.id="gameover",V.mode==="tdm"){const r=V.teamScores[0],o=V.teamScores[1],a=V.matchWinner!==null,l=a?V.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=ry();t.push({score:V.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem($f,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=V.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(V.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===V.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code==="KeyR"&&V.phase==="over"&&location.reload()});function ay(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new tt;return e.setAttribute("position",new Qe(n,3)),e}const Zf=new Yl(.28,1.4,4);Zf.rotateX(Math.PI/2);function ly(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new Gp(n);return t.colorSpace=sn,t}const cy=new Ud({map:ly(),transparent:!0,fog:!1,depthWrite:!1,blending:qs});function uy(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new tt;return e.setAttribute("position",new Qe(n,3)),e}const rd=new N(0,ae.turret.size.y*Ue+.25,-.9),dy=new Ss().setFromAxisAngle(new N(0,1,0),Math.PI);xM();const Gn=wM(Ye);let $i=Gn.makeGrid(Sn[0].gridCenter,Sn[0].grid);Ye.add($i);const yt=new vM(1024,!1);Ye.add(yt.object);let Pa=0;const Rn=CM(Dt,Ye,qe),Ee={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},uo=new sM;let od=Gt.map,ad=Gt.mode,ld=Gt.ability,bo=!1;function dc(n){if(n.map!==od){od=n.map,oo(n),location.reload();return}if(n.mode!==ad){ad=n.mode,oo(n),location.reload();return}if(n.ability!==ld){ld=n.ability,!bo&&ps.includes(n.ability)&&V.abilities.set(0,ms(n.ability)),oo(n);return}const e=Sn[n.palette%Sn.length];qe.fov=n.fov,qe.updateProjectionMatrix(),Dt.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),Dt.setSize(window.innerWidth,window.innerHeight),Rn.resize(window.innerWidth,window.innerHeight),jd(window.innerWidth,window.innerHeight),Fo.color.setHex(e.world),zf.color.setHex(e.world),Hf.color.setHex(e.world),uc.color.setHex(e.rubble),Kf.color.setHex(e.dim),Gn.mountainMat.color.setHex(e.dim),Gn.volcanoMat.color.setHex(e.dim),Gn.moonMat.color.setHex(e.moon),Ye.remove($i),$i.geometry.dispose(),$i.material.dispose(),$i=Gn.makeGrid(e.gridCenter,e.grid),Ye.add($i);const t=new Ge(e.world);Ee.tracer=[t.r*.7+.2,t.g*.7+.2,t.b*.7+.2],Ee.spark=[t.r*.4,t.g*.9,t.b*.5],Ee.hazard=e.hazard,Ee.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const i=new Ge(e.dim);Ee.smoke=[i.r*.6,i.g*.6,i.b*.6],ao.style.color=e.hud,ao.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,Rn.bloom.strength=n.bloom;const s=Rn.crt.uniforms;s.uScan.value=.3*n.crt,s.uVignette.value=.6*n.crt,s.uBarrel.value=.06*n.crt,s.uPersist.value=n.safe?0:.55*n.crt,s.uRoll.value=n.safe?0:.15*n.crt,s.uSafe.value=n.safe?1:0,Ff.visible=!n.wireframe,Gf.visible=!n.wireframe,ao.style.display=n.devMode?"":"none",nr=n.devMode}const ko=document.createElement("button");ko.id="options-toggle";ko.textContent="OPTIONS";const jf=UM(Gt,Sn.map(n=>n.label),dc);ko.onclick=()=>jf.classList.toggle("open");document.body.append(ko,jf);dc(Gt);let Ao=!1,Il=!1;window.addEventListener("keydown",n=>{n.code==="KeyC"&&(V.bomber?.playerControlled?Il=!Il:Ao=!Ao),!ae.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(bn=kM(Nf(V.tanks,0),bn,n.code==="ArrowRight"?1:-1))});function Da(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;yt.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Ee.scorch[0],Ee.scorch[1],Ee.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const fo={cam:null};window.__vz={world:V,renderer:Dt,debug:fo,aa:uo,camera:qe,turretObj:_n.group,step:(n,e)=>{for(let t=0;t<e;t++)wf(V,n)},get rebuilds(){return cc},get spectatorId(){return bn},get deathStage(){return $e?.stage??null},get deathLabel(){return lo},post:Rn,scene:Ye,command:Df,sample:n=>{const t=Dt.getDrawingBufferSize(new Re),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){Rn.composer.renderToScreen=!1,Rn.composer.render();const a=new Uint8Array(9216*4);return Dt.readRenderTargetPixels(Rn.composer.readBuffer,i,s,96,96,a),Rn.composer.renderToScreen=!0,cd(a,96)}const r=new on(t.x,t.y,{type:Mn});Dt.setRenderTarget(r),Dt.render(Ye,qe);const o=new Uint8Array(9216*4);return Dt.readRenderTargetPixels(r,i,s,96,96,o),Dt.setRenderTarget(null),r.dispose(),cd(o,96)}};function cd(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,u=n[c]+n[c+1]+n[c+2];s[a]+=u,u>60&&(t++,i[0]+=n[c],i[1]+=n[c+1],i[2]+=n[c+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let Os=0,Ll=performance.now(),Ia=0,Zr=0,ud=0;const Jf=NM(Gt,dc,()=>{bo=!0,Os=0,Ll=performance.now(),Jf.remove()});document.body.append(Jf);function Qf(n){requestAnimationFrame(Qf);const e=Math.min((n-Ll)/1e3,.25);Ll=n,Os+=e;const t=Df(),i=[];if(bo&&V.phase!=="over")for(;Os>=Dn;)wf(V,[t]),i.push(...V.events),Os-=Dn;else Os=0;ae=V.tanks[0],ae.alive&&($e=null,lo=null),Fs(Qi,ae.hull),Fs(_n,ae.turret);const s=V.volcano.state,r=s==="erupt"?50:s==="rumble"?18:s==="cooldown"?10:3;for(Pa+=e;Pa>=1/r;){Pa-=1/r;const f=s==="erupt",T=f?45:s==="rumble"?28:12,_=f&&Math.random()<.4;yt.spawn(Gn.crater.x+(Math.random()-.5)*T,Gn.crater.y+(Math.random()-.5)*8,Gn.crater.z+(Math.random()-.5)*T,(Math.random()-.5)*(f?12:4)+(f?6:0),(f?16:6)+Math.random()*(f?14:5),(Math.random()-.5)*(f?12:4),(f?10:5)+Math.random()*(f?8:4),_?Ee.hazard[0]:Ee.smoke[0]*1.4,_?Ee.hazard[1]:Ee.smoke[1]*1.4,_?Ee.hazard[2]:Ee.smoke[2]*1.4,(f?12:s==="rumble"?6:2.5)+Math.random()*(f?18:5))}if(Gn.volcanoMat.color.setHex(s==="erupt"?16739115:s==="rumble"?9062944:Sn[Gt.palette%Sn.length].dim),bo&&V.phase==="play")for(const f of uo.update(e,Math.random,Ki(ae.heading,ae.turretYaw)))if(f.kind==="tracer")yt.spawn(f.pos[0],f.pos[1],f.pos[2],f.dir[0]*80,f.dir[1]*80,f.dir[2]*80,.18,Ee.tracer[0],Ee.tracer[1],Ee.tracer[2],7);else{for(let T=0;T<10;T++){const _=Math.random()*Math.PI*2,v=(Math.random()-.5)*2,S=Math.hypot(Math.sin(_),v,Math.cos(_))||1;yt.spawn(f.pos[0],f.pos[1],f.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(_)/S,v/S,Math.cos(_)/S)}for(let T=0;T<24;T++){const _=Math.random()*Math.PI*2,v=(Math.random()-.5)*2,S=12+Math.random()*10;yt.spawn(f.pos[0],f.pos[1],f.pos[2],Math.sin(_)*S,v*S,Math.cos(_)*S,1+Math.random()*.6,Ee.hazard[0],Ee.hazard[1],Ee.hazard[2],1.5+Math.random()*1.5)}}else uo.clear();yt.update(e),Qi.group.visible=ae.alive&&!V.bomber?.playerControlled;for(const f of V.structures){let T=wl.get(f.id);T||(T=as(f.grid,Bf(f.kind)),T.group.position.set(f.x,0,f.z),Ye.add(T.group),wl.set(f.id,T)),Fs(T,f.grid)}if(V.rubbleRev!==$u){$u=V.rubbleRev;const f=PM(V.rubble);Mo.geometry.dispose(),yo.geometry.dispose(),Mo.geometry=f.faces,Zd(yo,f.edges),cc++}for(const f of V.chunks){let T=Yr.get(f.id);T||(T=no(DM(f.cells),uc),Yr.set(f.id,T),Ye.add(T)),T.position.set(f.pos[0],f.pos[1],f.pos[2]),T.rotation.set(f.angle*.7,f.angle,0)}for(const[f,T]of Yr)V.chunks.some(_=>_.id===f)||(Ye.remove(T),T.geometry.dispose(),Yr.delete(f));for(const f of V.mines){let T=qr.get(f.id);if(!T){const _=Zt(JM,f.armed?ju:Zu);Ye.add(_),T={lines:_,armed:f.armed},qr.set(f.id,T)}T.armed!==f.armed&&(T.armed=f.armed,T.lines.material=f.armed?ju:Zu),T.lines.position.set(f.x,0,f.z),T.lines.visible=f.armed||Math.floor(V.tick/8)%2===0}for(const[f,T]of qr)V.mines.some(_=>_.id===f)||(Ye.remove(T.lines),T.lines.geometry.dispose(),qr.delete(f));for(const f of V.shells)yt.spawn(f.pos[0],f.pos[1],f.pos[2],f.dir[0]*60,f.dir[1]*60,f.dir[2]*60,.06,Ee.tracer[0],Ee.tracer[1],Ee.tracer[2],2.5);for(const f of V.tanks){if(f.id===0)continue;let T=Kr.get(f.id);if(!T){const _=V.mode==="tdm"?f.team===0?kf:qM:Fo;T={hull:as(f.hull,_),turret:as(f.turret,_)},T.turret.group.position.set(f.turretPivot.x,f.turretPivot.y,f.turretPivot.z),T.turret.group.rotation.order="YXZ",T.hull.group.add(T.turret.group),Ye.add(T.hull.group),Kr.set(f.id,T)}Fs(T.hull,f.hull),Fs(T.turret,f.turret),T.hull.group.visible=f.alive,T.hull.group.position.set(f.x,0,f.z),T.hull.group.rotation.y=f.heading,T.turret.group.rotation.y=f.turretYaw,T.turret.group.rotation.x=-f.gunPitch}for(const[f,T]of Kr)V.tanks.some(_=>_.id===f)||(Ye.remove(T.hull.group),Kr.delete(f));for(const f of V.missiles){let T=$r.get(f.id);if(!T){T=no(ay(),KM);const v=new It(Zf,$M);v.position.z=.25,T.add(v);const S=new kp(cy);S.scale.set(1.6,1.6,1.6),T.add(S),$r.set(f.id,T),Ye.add(T)}T.position.set(f.pos[0],f.pos[1],f.pos[2]),T.scale.setScalar(f.scale);const _=new N(f.dir[0],f.dir[1],f.dir[2]).normalize();T.quaternion.setFromUnitVectors(new N(0,0,1),_);for(let v=0;v<2;v++){const S=(2.2+v*.8)*f.scale;yt.spawn(f.pos[0]-_.x*S,f.pos[1]-_.y*S,f.pos[2]-_.z*S,-_.x*2+(Math.random()-.5),Math.random()-.5,-_.z*2+(Math.random()-.5),.45+v*.15,Ee.hazard[0],Ee.hazard[1],Ee.hazard[2],1.3*f.scale,_.x,_.y,_.z)}}for(const[f,T]of $r)V.missiles.some(_=>_.id===f)||(Ye.remove(T),T.geometry.dispose(),$r.delete(f));for(const f of V.defenseShots)yt.spawn(f.pos[0],f.pos[1],f.pos[2],f.dir[0]*60,f.dir[1]*60,f.dir[2]*60,.06,Ee.tracer[0],Ee.tracer[1],Ee.tracer[2],1.3);V.bomber?(zn||(zn=no(uy(),Hf),Ye.add(zn)),zn.position.set(V.bomber.pos[0],V.bomber.pos[1],V.bomber.pos[2]),zn.rotation.y=Math.atan2(V.bomber.dir[0],V.bomber.dir[2])):zn&&(Ye.remove(zn),zn.geometry.dispose(),zn=null),V.bomber?.playerControlled&&V.bomberAim?(ns.visible=!0,ns.position.set(V.bomberAim.x,.1,V.bomberAim.z),ns.rotation.y=Math.atan2(V.bomber.dir[0],V.bomber.dir[2])):ns.visible=!1;for(const f of V.telegraphs){const T=.5+.5*Math.sin(n/90),_=f.kind==="volcano"?32:16;for(let v=0;v<_;v++){const S=v/_*Math.PI*2;yt.spawn(f.x+Math.sin(S)*f.radius,.05,f.z+Math.cos(S)*f.radius,0,0,0,.12,Ee.hazard[0]*T,Ee.hazard[1]*T,Ee.hazard[2]*T,f.kind==="volcano"?1.2:.5,Math.cos(S),0,-Math.sin(S))}if(f.kind==="volcano"||f.kind==="meteor"){const S=1-Math.max(0,f.impactTick-V.tick)/90,A=85*(1-S)*(1-S)+1;for(let L=0;L<7;L++)yt.spawn(f.x+Math.sin(L*.7+n/200)*.5,A+L*1.4,f.z+Math.cos(L*.7+n/200)*.5,-1.5,-22,-1.5,.25,Ee.hazard[0],Ee.hazard[1],Ee.hazard[2],2.2)}}for(const f of V.fences){const T=vo(V,f);let _=Aa.get(f.id);if(T&&!_){const v=[],S=Math.hypot(f.bx-f.ax,f.bz-f.az),A=Math.max(2,Math.floor(S/.6));for(let L=0;L<=A;L++){const z=L/A,O=f.ax+(f.bx-f.ax)*z,X=f.az+(f.bz-f.az)*z;v.push(O,0,X,O,f.height,X)}v.push(f.ax,f.height,f.az,f.bx,f.height,f.bz),v.push(f.ax,.05,f.az,f.bx,.05,f.bz),_=Zt(v,Ju),Aa.set(f.id,_),Ye.add(_)}else!T&&_&&(Ye.remove(_),_.geometry.dispose(),Aa.delete(f.id))}Ju.opacity=.45+.25*Math.sin(n/180);const o=V.stormUntil>V.tick;if(To.visible=o,o){let f=0;for(let T=0;T<3;T++)for(let _=0;_<24;_++){const v=_/24*Math.PI*2,S=(_+1)/24*Math.PI*2,A=130+T*18+Math.sin(v*3+n/400+T)*10,L=130+T*18+Math.sin(S*3+n/400+T)*10;si[f++]=Math.sin(v)*520,si[f++]=A,si[f++]=Math.cos(v)*520,si[f++]=Math.sin(S)*520,si[f++]=L,si[f++]=Math.cos(S)*520}Ls(To,si),qf.opacity=.3+.25*Math.sin(n/300)}if(V.sky.meteors)for(Ca+=e;Ca>.35;){Ca-=.35;const f=Math.random()*Math.PI*2;yt.spawn(Math.sin(f)*400,150+Math.random()*60,Math.cos(f)*400,-Math.sin(f)*60-20,-35,-Math.cos(f)*60,1.2,Ee.tracer[0],Ee.tracer[1],Ee.tracer[2],6)}tn*=Math.exp(-e*6);const a=V.lavaPools.map(f=>`${f.x.toFixed(1)},${f.z.toFixed(1)},${f.markerRadius.toFixed(1)},${f.untilTick}`).join("|");if(a!==Qu){Qu=a;const f=[],T=[];for(const _ of V.lavaPools){const v=_.markerRadius;for(let S=0;S<32;S++){const A=S/32*Math.PI*2,L=(S+1)/32*Math.PI*2;f.push(_.x+Math.sin(A)*v,.07,_.z+Math.cos(A)*v,_.x+Math.sin(L)*v,.07,_.z+Math.cos(L)*v),T.push(_.x,.03,_.z,_.x+Math.sin(A)*v,.03,_.z+Math.cos(A)*v,_.x+Math.sin(L)*v,.03,_.z+Math.cos(L)*v)}}Ls(Pl,f.length?f:new Float32Array(6)),Pl.visible=V.lavaPools.length>0,es.geometry.dispose(),es.geometry=new tt,es.geometry.setAttribute("position",new Qe(T,3)),es.visible=T.length>0}for(Vf.opacity=.65+.35*(.5+.5*Math.sin(n/180)),Wf.opacity=.1+.06*(.5+.5*Math.sin(n/180)),Ra+=e;Ra>.12&&V.lavaPools.length;){Ra-=.12;const f=V.lavaPools[Math.floor(Math.random()*V.lavaPools.length)];yt.spawn(f.x+(Math.random()-.5)*f.radius,.1,f.z+(Math.random()-.5)*f.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Ee.hazard[0],Ee.hazard[1],Ee.hazard[2],.7)}const l=V.caltrops.map(f=>`${f.id}:${f.x.toFixed(1)}:${f.z.toFixed(1)}`).join("|");if(l!==ed){ed=l;const f=[],T=[];for(const _ of V.caltrops){const v=_.radius;for(let S=0;S<16;S+=2){const A=S/16*Math.PI*2,L=(S+1)/16*Math.PI*2;f.push(_.x+Math.sin(A)*v,.09,_.z+Math.cos(A)*v,_.x+Math.sin(L)*v,.09,_.z+Math.cos(L)*v)}for(let S=0;S<16;S++){const A=S/16*Math.PI*2,L=(S+1)/16*Math.PI*2;T.push(_.x,.03,_.z,_.x+Math.sin(A)*v,.03,_.z+Math.cos(A)*v,_.x+Math.sin(L)*v,.03,_.z+Math.cos(L)*v)}for(let S=0;S<18;S++){const A=td(_.id*31+S)*Math.PI*2,L=Math.sqrt(td(_.id*57+S+7))*v*.82,z=_.x+Math.sin(A)*L,O=_.z+Math.cos(A)*L;f.push(z-.2,.11,O,z+.2,.11,O,z,.11,O-.2,z,.11,O+.2,z,.02,O,z,.48,O)}}Ls(Dl,f.length?f:new Float32Array(6)),Dl.visible=V.caltrops.length>0,ts.geometry.dispose(),ts.geometry=new tt,ts.geometry.setAttribute("position",new Qe(T,3)),ts.visible=T.length>0}if(Xf.opacity=.8+.2*(.5+.5*Math.sin(n/220)),Yf.opacity=.04+.03*(.5+.5*Math.sin(n/220)),Eo.visible=nr,nr){let f=0;const T=(..._)=>{for(const v of _)nd[f++]=v};for(const _ of V.tanks){const v=V.brains.get(_.id);if(!(!v||!_.alive)&&(v.debug.intent&&T(_.x,1.4,_.z,v.debug.intent[0],1.4,v.debug.intent[2]),v.aim)){const S=_.heading+_.turretYaw,A=v.debug.err||.05;for(const L of[-1,1])T(_.x,1.4,_.z,_.x+Math.sin(S+A*L)*20,1.4,_.z+Math.cos(S+A*L)*20)}}Ls(Eo,nd.subarray(0,f))}for(const f of i){if(f.kind==="superSpawn")Yt.alert("SUPERTANK INBOUND");else if(f.kind==="bomberInbound")Yt.alert("BOMBER RUN");else if(f.kind==="volcanoRumble")Yt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(f.kind==="volcanoErupt")Yt.alert("ERUPTION");else if(f.kind==="matchEnd")Yt.alert("MATCH COMPLETE");else if(f.kind==="kill"&&f.what==="bomber")Yt.alert("BOMBER DOWN");else if(f.kind==="scanPing")f.owner===void 0?(Yt.alert("SCAN PING"),f.pos&&Yi.push({x:f.pos[0],z:f.pos[2],born:n})):f.owner===0&&f.pos&&Yi.push({x:f.pos[0],z:f.pos[2],born:n});else if(f.kind==="powerupEarned"){const T=f.powerup==="missile"?"MISSILE STRIKE [1]":f.powerup==="supertank"?"SUPERTANK [2]":"BOMBER RUN [3]";Yt.alert(`${T} READY`)}else if(f.kind==="powerupUsed"){const T=f.powerup==="missile"?"MISSILE AWAY":f.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Yt.alert(T)}else f.kind==="baseCaptured"?Yt.alert(`${f.team===0?"GREEN":"RED"} CAPTURED THE ${f.baseTeam===0?"GREEN":"RED"} BASE`):f.kind==="ionStorm"?Yt.alert("ION STORM — RADAR DOWN"):f.kind==="meteorInbound"?Yt.alert("METEOR INBOUND"):f.kind==="missileLock"||(f.kind==="selfDestructArmed"&&f.id===0?Yt.alert("SELF-DESTRUCT ARMED — 10s"):f.kind==="bombTelegraph"&&(id=n));if(f.kind==="fire"&&f.owner===0&&(tn=Math.min(.35,tn+.035)),f.kind==="explosion"){const T=Math.hypot(f.pos[0]-ae.x,f.pos[2]-ae.z);tn=Math.min(1,tn+HM(T,f.radius,f.source))}if(f.kind==="tankKilled"&&f.id===0&&(tn=Math.min(.8,tn+.3)),f.kind==="tankKilled"?f.id===0?(Ku=f.by,$e=XM(n,f.pos,f.by,V.bomber?.id??null),lo=`KILLED BY: ${WM({by:f.by,cause:f.cause,source:f.source,killerKind:f.by===null?void 0:V.brains.get(f.by)?.kind})}`,bn=null,ks.push({text:f.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":f.by===null?"THE ZONE KILLED YOU":"ENEMY KILLED YOU",born:n})):f.cause==="selfDestruct"?ks.push({text:"ENEMY SELF-DESTRUCTED",born:n}):f.by===0&&ks.push({text:`YOU KILLED ${V.brains.get(f.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n}):f.kind==="kill"&&f.by===0&&ks.push({text:f.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n}),f.kind==="blockDestroyed"&&f.by!==0&&Math.hypot(f.pos[0]-ae.x,f.pos[2]-ae.z)<4){const T=f.pos[0]-ae.x,_=f.pos[2]-ae.z;wa={angle:Vr(T,_,Ki(ae.heading,ae.turretYaw)),born:n},qi={angle:Vr(T,_,Ki(ae.heading,ae.turretYaw)),born:n},tn=Math.min(.5,tn+OM(Math.hypot(T,_)))}if(f.kind==="explosion"&&Math.hypot(f.pos[0]-ae.x,f.pos[2]-ae.z)<6){const T=f.pos[0]-ae.x,_=f.pos[2]-ae.z;wa={angle:Vr(T,_,Ki(ae.heading,ae.turretYaw)),born:n},qi={angle:Vr(T,_,Ki(ae.heading,ae.turretYaw)),born:n}}if(f.kind==="fire")for(let T=0;T<8;T++)yt.spawn(f.pos[0],f.pos[1],f.pos[2],f.dir[0]*12+(Math.random()-.5)*6,f.dir[1]*12+(Math.random()-.5)*6,f.dir[2]*12+(Math.random()-.5)*6,.15,Ee.tracer[0],Ee.tracer[1],Ee.tracer[2],.6);else if(f.kind==="blockDestroyed")for(let T=0;T<6;T++)yt.spawn(f.pos[0],f.pos[1],f.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Ee.spark[0],Ee.spark[1],Ee.spark[2],.4);else if(f.kind==="shellImpact"){Da(f.pos[0],f.pos[2],1.2);for(let T=0;T<10;T++)yt.spawn(f.pos[0],f.pos[1]+.1,f.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Ee.spark[0],Ee.spark[1],Ee.spark[2],.4)}else if(f.kind==="explosion"){f.pos[1]<5&&Da(f.pos[0],f.pos[2],f.radius);for(let T=0;T<40;T++){const _=Math.random()*Math.PI*2,v=4+Math.random()*8;yt.spawn(f.pos[0],f.pos[1]+.2,f.pos[2],Math.sin(_)*v,Math.random()*9,Math.cos(_)*v,.7,Ee.hazard[0],Ee.hazard[1],Ee.hazard[2],.8)}}else if(f.kind==="tankKilled"){Da(f.pos[0],f.pos[2],2.5);for(let T=0;T<60;T++){const _=Math.random()*Math.PI*2,v=3+Math.random()*10;yt.spawn(f.pos[0],f.pos[1],f.pos[2],Math.sin(_)*v,Math.random()*12,Math.cos(_)*v,1,Ee.hazard[0],Ee.hazard[1],Ee.hazard[2],.9)}}}const c=ae.alive?[]:Nf(V.tanks,0);if(!ae.alive&&$e){const f=$e.stage,T=$e.killerId,_=T!==null&&(V.bomber?.alive===!0&&V.bomber.id===T||c.some(v=>v.id===T));$e=YM($e,n,_),f==="explosion"&&$e.stage==="killer"&&!$e.focusPos&&($e={...$e,focusPos:[qe.position.x,qe.position.y,qe.position.z]})}const u=!$e||$e.stage==="spectator";ae.alive?bn=null:u&&c.length&&(bn===null?bn=c.find(f=>f.id===Ku)?.id??c[0].id:c.some(f=>f.id===bn)||(bn=c[0].id));const d=u?c.find(f=>f.id===bn)??null:null;if(V.phase==="over"&&!sd&&u&&(sd=!0,oy()),Qi.group.position.set(ae.x,0,ae.z),Qi.group.rotation.y=ae.heading,_n.group.position.set(ae.turretPivot.x,ae.turretPivot.y,ae.turretPivot.z),_n.group.rotation.y=ae.turretYaw,_n.group.rotation.x=-ae.gunPitch,fo.cam)qe.position.set(...fo.cam.p),qe.lookAt(...fo.cam.l);else if($e?.stage==="explosion"){const T=(n-$e.startedAt)/1e3*.25;qe.position.set($e.pos[0]+Math.sin(T)*7,$e.pos[1]+3.5,$e.pos[2]+Math.cos(T)*7),qe.lookAt($e.pos[0],$e.pos[1],$e.pos[2])}else if($e?.stage==="killer"){$e.focusPos&&qe.position.set(...$e.focusPos);const f=$e.killerId,T=V.bomber?.alive&&V.bomber.id===f?V.bomber:null,_=V.tanks.find(v=>v.alive&&v.id===f);T?qe.lookAt(T.pos[0],T.pos[1],T.pos[2]):_?qe.lookAt(_.x,1.2,_.z):qe.lookAt($e.pos[0],$e.pos[1],$e.pos[2])}else if(!ae.alive&&d)qe.position.set(d.x-Math.sin(d.heading)*12,6.5,d.z-Math.cos(d.heading)*12),qe.lookAt(d.x,1.2,d.z);else if(!ae.alive)qe.position.set(ae.x+6,4,ae.z+6),qe.lookAt(ae.x,1,ae.z);else if(V.bomber?.playerControlled){const f=V.bomber;Il&&V.bomberAim?(qe.position.set(f.pos[0]-f.dir[0]*1.5,f.pos[1]-4,f.pos[2]-f.dir[2]*1.5),qe.lookAt(V.bomberAim.x,.3,V.bomberAim.z)):(qe.position.set(f.pos[0]-f.dir[0]*18,f.pos[1]+6,f.pos[2]-f.dir[2]*18),qe.lookAt(f.pos[0]+f.dir[0]*20,f.pos[1]-2,f.pos[2]+f.dir[2]*20))}else Ao?(qe.position.set(ae.x-Math.sin(ae.heading)*12,6.5,ae.z-Math.cos(ae.heading)*12),qe.lookAt(ae.x,1.2,ae.z)):(rd.set(0,ae.turret.size.y*Ue+.25,-.9),_n.group.updateWorldMatrix(!0,!1),qe.position.copy(rd).applyMatrix4(_n.group.matrixWorld),qe.quaternion.setFromRotationMatrix(_n.group.matrixWorld).multiply(dy));if(Gt.shake&&tn>.001&&$e?.stage!=="killer"&&(qe.position.x+=(Math.random()-.5)*tn,qe.position.y+=(Math.random()-.5)*tn,qe.position.z+=(Math.random()-.5)*tn),Dt.info.reset(),Rn.render(n/1e3),ae.alive){const f=cf(ae),T=Io(ae,[0,Ue,ae.turret.size.z/2*Ue+.15]),_=tS(V,T,f,400,0);St[0]=T[0],St[1]=T[1],St[2]=T[2],St[3]=_.pos[0],St[4]=_.pos[1],St[5]=_.pos[2];const v=.5;St[6]=_.pos[0]-v,St[7]=_.pos[1],St[8]=_.pos[2],St[9]=_.pos[0]+v,St[10]=_.pos[1],St[11]=_.pos[2],St[12]=_.pos[0],St[13]=_.pos[1],St[14]=_.pos[2]-v,St[15]=_.pos[0],St[16]=_.pos[1],St[17]=_.pos[2]+v,Ls(co,St),co.visible=!0}else co.visible=!1;const h=new Set,m=new Map,x=new Map;for(const f of V.tanks)m.set(f.id,f.heading),x.set(f.id,f.turretYaw),V.brains.get(f.id)?.kind==="super"&&h.add(f.id);const M=V.structures.filter(f=>(f.kind==="scan"||f.kind==="beacon"&&f.owner===0)&&f.grid.cells.some(T=>T)).map(f=>({x:f.x,z:f.z}));for(;Yi.length&&n-Yi[0].born>=1200;)Yi.shift();const g=Yi.map(f=>({x:f.x,z:f.z,progress:aM(n,f.born)})).filter(f=>f.progress!==null),p=V.abilities.get(0),w=V.bases.find(f=>f.team===0),R=V.mode==="tdm"&&ae.alive&&w!==void 0&&Math.hypot(ae.x-w.repairX,ae.z-w.repairZ)<=w.repairRadius,b=V.mode==="tdm"?V.tanks.filter(f=>f.id!==0&&f.alive&&f.team===0).map(f=>({id:f.id,x:f.x,z:f.z,heading:f.heading,turretYaw:f.turretYaw,super:V.brains.get(f.id)?.kind==="super"})):[],D=p?$l.find(f=>f.id===p.id):void 0,P=p&&D&&ps.includes(p.id)?{code:D.code,charges:p.charges,cooldownFrac:p.cooldownUntil<=V.tick?1:1-(p.cooldownUntil-V.tick)/Math.max(1,rv(p.id))}:null;Yt.draw({tick:V.tick,heading:ae.heading,turretYaw:ae.turretYaw,x:ae.x,z:ae.z,known:V.awareness.get(0),tankHeadings:m,tankTurrets:x,missiles:V.missiles.map(f=>({id:f.id,x:f.pos[0],z:f.pos[2],heading:Math.atan2(f.dir[0],f.dir[2]),targeted:f.targetId===0,scale:f.scale,mode:f.mode})),missileLocks:V.missiles.filter(f=>f.alive&&f.targetId===0).length,scanners:M,scanPulses:g,bomber:V.bomber?{x:V.bomber.pos[0],z:V.bomber.pos[2],heading:Math.atan2(V.bomber.dir[0],V.bomber.dir[2])}:null,bomberBlip:V.bomber?.playerControlled===!0||n-id<3e3,superIds:h,storm:V.stormUntil>V.tick,score:V.score,lives:V.lives,mode:V.mode,teamScores:V.teamScores,allies:b,bases:V.bases,captures:V.captures,repairing:R,cooldownFrac:1-Math.min(1,ae.cooldown/hf),secondsLeft:Math.max(0,(Lo-V.tick)/60),palette:Sn[Gt.palette%Sn.length],alive:ae.alive,status:FM(ae),killfeed:ks,hitFlash:wa,threatBearing:qi&&n-qi.born<2500?{angle:qi.angle,progress:(n-qi.born)/2500}:null,elevation:ae.gunPitch,selfDestructSeconds:ae.selfDestructTick===null?null:Math.max(0,(ae.selfDestructTick-V.tick)/60),spectator:d?{label:zM(d,V.brains.get(d.id)?.kind),secondsLeft:Math.max(0,(V.respawnTick-V.tick)/60)}:null,deathcam:$e&&$e.stage!=="spectator"?lo:null,respawnReady:u&&!ae.alive&&V.respawnTick>0&&V.tick>=V.respawnTick,ability:P,mineBlips:V.mines.filter(f=>f.owner===0).map(f=>({x:f.x,z:f.z,armed:f.armed})),caltropBlips:V.caltrops.filter(f=>f.owner===0).map(f=>({x:f.x,z:f.z})),shieldLines:V.fences.filter(f=>f.owner===0&&vo(V,f)).map(f=>({ax:f.ax,az:f.az,bx:f.bx,bz:f.bz})),streak:V.playerStreak,powerups:V.powerups,bomberRun:V.bomber?.playerControlled===!0,now:n}),Ia++,Zr+=e,Zr>=.5&&(ud=Math.round(Ia/Zr),Ia=0,Zr=0),ao.textContent=`FPS ${ud} · calls ${Dt.info.render.calls} · tick ${V.tick} · v ${ae.speed.toFixed(1)} m/s · aa ${uo.activeCount} · ${Gt.mode}/${Gt.ability} · ${Ao?"chase":"scope"} [C]`}requestAnimationFrame(Qf);window.addEventListener("resize",()=>{qe.aspect=window.innerWidth/window.innerHeight,qe.updateProjectionMatrix(),Dt.setSize(window.innerWidth,window.innerHeight),Rn.resize(window.innerWidth,window.innerHeight),jd(window.innerWidth,window.innerHeight)});
