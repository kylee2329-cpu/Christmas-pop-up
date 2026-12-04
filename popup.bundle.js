(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kh=0,hl=1,Qh=2;var rs=1,tu=2,pr=3,Gn=0,Be=1,je=2,Ai=0,ss=1,ul=2,dl=3,pl=4,eu=5;var fr=100,nu=101,iu=102,ru=103,su=104,au=200,ou=201,lu=202,cu=203,hu=204,uu=205,du=206,pu=207,fu=208,mu=209,gu=210,vu=211,_u=212,xu=213,yu=214,fl=0,ml=1,gl=2,Ba=3,vl=4,_l=5,xl=6,yl=7,Mu=0,Su=1,bu=2,gn=0,Ml=1,Sl=2,bl=3,as=4,wl=5,Tl=6,El=7;var os=301,mr=302,za=303,ka=304,ls=1e3,Ga=1001,wu=1002,li=1003,Tu=1004;var cs=1005;var nn=1006,Ha=1007;var ci=1008;var vn=1009,Eu=1010,Au=1011,hs=1012,Al=1013,hi=1014,Hn=1015,_n=1016,Rl=1017,Cl=1018,Ri=1020,Ru=35902,Cu=35899,Pu=1021,Iu=1022,Vn=1023,gr=1026,ui=1027,Lu=1028,Pl=1029,Ci=1030,Il=1031;var Ll=1033,Va=33776,Wa=33777,Xa=33778,ja=33779,Dl=35840,Nl=35841,Ul=35842,Ol=35843,Fl=36196,Bl=37492,zl=37496,kl=37488,Gl=37489,qa=37490,Hl=37491,Vl=37808,Wl=37809,Xl=37810,jl=37811,ql=37812,Yl=37813,$l=37814,Zl=37815,Jl=37816,Kl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,rc=36494,sc=36495,ac=36283,oc=36284,Ya=36285,lc=36286;var cc=0,Du=1,Pi="",di="srgb",us="srgb-linear",hc="linear",re="srgb";var Nu=512,Uu=513,Ou=514,uc=515,Fu=516,Bu=517,dc=518,pc=519;var fc="300 es",mc=2e3;function ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Ur("canvas");return i.style.display="block",i}var vh={},Zi=null;function gc(...i){let t="THREE."+i.shift();Zi?Zi("log",t,...i):console.log(t,...i)}function ku(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){let t="THREE."+(i=ku(i)).shift();if(Zi)Zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){let t="THREE."+(i=ku(i)).shift();if(Zi)Zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ir(...i){let t=i.join(" ");t in vh||(vh[t]=!0,It(...i))}function Gu(i,t,e){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var Hu={[fl]:0,[gl]:6,[vl]:4,[Ba]:5,[ml]:1,[xl]:2,[yl]:7,[_l]:3},bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,Yi=Math.PI/180,Ji=180/Math.PI;function Ii(){let i=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Pe[255&i]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[255&t]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[63&e|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[255&n]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function vc(i,t){return(i%t+t)%t}function lp(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function cp(i,t,e){return i!==t?(e-i)/(t-i):0}function Lr(i,t,e){return(1-e)*i+e*t}function hp(i,t,e,n){return Lr(i,t,1-Math.exp(-e*n))}function up(i,t=1){return t-Math.abs(vc(i,2*t)-t)}function dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*(3-2*i)}function pp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*i*(i*(6*i-15)+10)}function fp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mp(i,t){return i+Math.random()*(t-i)}function gp(i){return i*(.5-Math.random())}function vp(i){i!==void 0&&(_h=i);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}function _p(i){return i*Yi}function xp(i){return i*Ji}function yp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _c(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sp(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),p=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(i,t){if(t.constructor===Float32Array)return i;let e=xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wu(i,t){if(t.constructor===Float32Array)return i;let e=xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ds={DEG2RAD:Yi,RAD2DEG:Ji,generateUUID:Ii,clamp:Wt,euclideanModulo:vc,mapLinear:lp,inverseLerp:cp,lerp:Lr,damp:hp,pingpong:up,smoothstep:dp,smootherstep:pp,randInt:fp,randFloat:mp,randFloatSpread:gp,seededRandom:vp,degToRad:_p,radToDeg:xp,isPowerOfTwo:yp,ceilPowerOfTwo:Mp,floorPowerOfTwo:_c,setQuaternionFromProperEuler:Sp,normalize:Wu,denormalize:Vu},wc=class wc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var ot=wc,tn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],d=s[a+1],p=s[a+2],g=s[a+3];if(u!==g||l!==f||c!==d||h!==p){let v=l*f+c*d+h*p+u*g;v<0&&(f=-f,d=-d,p=-p,g=-g,v=-v);let m=1-o;if(v<.9995){let _=Math.acos(v),x=Math.sin(_);m=Math.sin(m*_)/x,l=l*m+f*(o=Math.sin(o*_)/x),c=c*m+d*o,h=h*m+p*o,u=u*m+g*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+g*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var A=Tc,Po=new A,xh=new tn,Ec=class Ec{constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=r[0],v=r[3],m=r[6],_=r[1],x=r[4],T=r[7],b=r[2],M=r[5],E=r[8];return s[0]=a*g+o*_+l*b,s[3]=a*v+o*x+l*M,s[6]=a*m+o*T+l*E,s[1]=c*g+h*_+u*b,s[4]=c*v+h*x+u*M,s[7]=c*m+h*T+u*E,s[2]=f*g+d*_+p*b,s[5]=f*v+d*x+p*M,s[8]=f*m+d*T+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=e*u+n*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(r*c-h*n)*g,t[2]=(o*n-r*a)*g,t[3]=f*g,t[4]=(h*e-r*l)*g,t[5]=(r*s-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Io.makeScale(t,e)),this}rotate(t){return Ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return Ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ec.prototype.isMatrix3=!0;var Bt=Ec,Io=new Bt,yh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer==="srgb"&&(r.r=Bn(r.r),r.g=Bn(r.g),r.b=Bn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer==="srgb"&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:"linear",toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[di]:{primaries:t,whitePoint:n,transfer:"srgb",toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var $t=bp();function Bn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function $i(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Fi,Qs=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=Ur("canvas")),Fi.width=t.width,Fi.height=t.height;let r=Fi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Bn(s[a]/255);return n.putImageData(r,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*Bn(e[n]/255)):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wp=0,Ki=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Lo(r[a].image)):s.push(Lo(r[a]))}else s=Lo(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Qs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Tp=0,Do=new A,Ue=class i extends bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ii(),this.name="",this.source=new Ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n:It(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null,Ue.DEFAULT_MAPPING=300,Ue.DEFAULT_ANISOTROPY=1;var Ac=class Ac{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],v=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,T=(d+1)/2,b=(m+1)/2,M=(h+f)/4,E=(u+g)/4,L=(p+v)/4;return x>T&&x>b?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=M/n,s=E/n):T>b?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=M/r,s=L/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=E/s,r=L/s),this.set(n,r,s,e),this}let _=Math.sqrt((v-p)*(v-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(v-p)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ac.prototype.isVector4=!0;var ee=Ac,ta=class extends bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Ue({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ki(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Or=class extends Ue{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends Ue{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fa=class Fa{constructor(t,e,n,r,s,a,o,l,c,h,u,f,d,p,g,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,f,d,p,g,v)}set(t,e,n,r,s,a,o,l,c,h,u,f,d,p,g,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Bi.setFromMatrixColumn(t,0).length(),s=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Ap)}lookAt(t,e,n){let r=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),Zn.crossVectors(n,He),Zn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),Zn.crossVectors(n,He)),Zn.normalize(),ws.crossVectors(He,Zn),r[0]=Zn.x,r[4]=ws.x,r[8]=He.x,r[1]=Zn.y,r[5]=ws.y,r[9]=He.y,r[2]=Zn.z,r[6]=ws.z,r[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],v=n[10],m=n[14],_=n[3],x=n[7],T=n[11],b=n[15],M=r[0],E=r[4],L=r[8],D=r[12],P=r[1],V=r[5],N=r[9],z=r[13],W=r[2],Q=r[6],H=r[10],U=r[14],G=r[3],st=r[7],lt=r[11],rt=r[15];return s[0]=a*M+o*P+l*W+c*G,s[4]=a*E+o*V+l*Q+c*st,s[8]=a*L+o*N+l*H+c*lt,s[12]=a*D+o*z+l*U+c*rt,s[1]=h*M+u*P+f*W+d*G,s[5]=h*E+u*V+f*Q+d*st,s[9]=h*L+u*N+f*H+d*lt,s[13]=h*D+u*z+f*U+d*rt,s[2]=p*M+g*P+v*W+m*G,s[6]=p*E+g*V+v*Q+m*st,s[10]=p*L+g*N+v*H+m*lt,s[14]=p*D+g*z+v*U+m*rt,s[3]=_*M+x*P+T*W+b*G,s[7]=_*E+x*V+T*Q+b*st,s[11]=_*L+x*N+T*H+b*lt,s[15]=_*D+x*z+T*U+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],v=t[11],m=t[15],_=l*d-c*f,x=o*d-c*u,T=o*f-l*u,b=a*d-c*h,M=a*f-l*h,E=a*u-o*h;return e*(g*_-v*x+m*T)-n*(p*_-v*b+m*M)+r*(p*x-g*b+m*E)-s*(p*T-g*M+v*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],v=t[14],m=t[15],_=e*o-n*a,x=e*l-r*a,T=e*c-s*a,b=n*l-r*o,M=n*c-s*o,E=r*c-s*l,L=h*g-u*p,D=h*v-f*p,P=h*m-d*p,V=u*v-f*g,N=u*m-d*g,z=f*m-d*v,W=_*z-x*N+T*V+b*P-M*D+E*L;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/W;return t[0]=(o*z-l*N+c*V)*Q,t[1]=(r*N-n*z-s*V)*Q,t[2]=(g*E-v*M+m*b)*Q,t[3]=(f*M-u*E-d*b)*Q,t[4]=(l*P-a*z-c*D)*Q,t[5]=(e*z-r*P+s*D)*Q,t[6]=(v*T-p*E-m*x)*Q,t[7]=(h*E-f*T+d*x)*Q,t[8]=(a*N-o*P+c*L)*Q,t[9]=(n*P-e*N-s*L)*Q,t[10]=(p*M-g*T+m*_)*Q,t[11]=(u*T-h*M-d*_)*Q,t[12]=(o*D-a*V-l*L)*Q,t[13]=(e*V-n*D+r*L)*Q,t[14]=(g*x-p*b-v*_)*Q,t[15]=(h*b-u*x+f*_)*Q,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,g=a*h,v=a*u,m=o*u,_=l*c,x=l*h,T=l*u,b=n.x,M=n.y,E=n.z;return r[0]=(1-(g+m))*b,r[1]=(d+T)*b,r[2]=(p-x)*b,r[3]=0,r[4]=(d-T)*M,r[5]=(1-(f+m))*M,r[6]=(v+_)*M,r[7]=0,r[8]=(p+x)*E,r[9]=(v-_)*E,r[10]=(1-(f+g))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Bi.set(r[0],r[1],r[2]).length(),o=Bi.set(r[4],r[5],r[6]).length(),l=Bi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ln.copy(this);let c=1/a,h=1/o,u=1/l;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,e.setFromRotationMatrix(ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r),p,g;if(l)p=s/(a-s),g=a*s/(a-s);else if(o===2e3)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),g=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r),p,g;if(l)p=1/(a-s),g=a/(a-s);else if(o===2e3)p=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(a-s),g=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fa.prototype.isMatrix4=!0;var Gt=Fa,Bi=new A,ln=new Gt,Ep=new A(0,0,0),Ap=new A(1,1,1),Zn=new A,ws=new A,He=new A,Sh=new Gt,bh=new tn,wn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},Rp=0,wh=new A,zi=new tn,Ln=new Gt,Ts=new A,Tr=new A,Cp=new A,Pp=new tn,Th=new A(1,0,0),Eh=new A(0,1,0),Ah=new A(0,0,1),Rh={type:"added"},Ip={type:"removed"},ki={type:"childadded",child:null},No={type:"childremoved",child:null},Re=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new wn,n=new tn,r=new A(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Bt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ts.copy(t):Ts.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Tr,Ts,this.up):Ln.lookAt(Ts,Tr,this.up),this.quaternion.setFromRotationMatrix(Ln),r&&(Ln.extractRotation(r.matrixWorld),zi.setFromRotationMatrix(Ln),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),ki.child=t,this.dispatchEvent(ki),ki.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new A(0,1,0),Re.DEFAULT_MATRIX_AUTO_UPDATE=!0,Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var he=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let v=e.getJointPose(g,n),m=this._getHandJoint(c,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Uo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+6*(t-i)*e:e<.5?t:e<2/3?i+6*(t-i)*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=$t.workingColorSpace){if(t=vc(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Uo(a,s,t+1/3),this.g=Uo(a,s,t),this.b=Uo(a,s,t-1/3)}return $t.colorSpaceToWorking(this,r),this}setStyle(t,e="srgb"){function n(s){s!==void 0&&parseFloat(s)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return $t.workingToColorSpace(Ie.copy(this),t),65536*Math.round(Wt(255*Ie.r,0,255))+256*Math.round(Wt(255*Ie.g,0,255))+Math.round(Wt(255*Ie.b,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ie.copy(this),e);let n=Ie.r,r=Ie.g,s=Ie.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t="srgb"){$t.workingToColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,r=Ie.b;return t!=="srgb"?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Es);let n=Lr(Jn.h,Es.h,e),r=Lr(Jn.s,Es.s,e),s=Lr(Jn.l,Es.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Dt;Dt.NAMES=Xu;var Br=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cn=new A,Dn=new A,Oo=new A,Nn=new A,Gi=new A,Hi=new A,Ch=new A,Fo=new A,Bo=new A,zo=new A,ko=new ee,Go=new ee,Ho=new ee,Fn=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),cn.subVectors(t,e),r.cross(cn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){cn.subVectors(r,e),Dn.subVectors(n,e),Oo.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(Dn),l=cn.dot(Oo),c=Dn.dot(Dn),h=Dn.dot(Oo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Nn)!==null&&Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return ko.setScalar(0),Go.setScalar(0),Ho.setScalar(0),ko.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(ko,s.x),a.addScaledVector(Go,s.y),a.addScaledVector(Ho,s.z),a}static isFrontFacing(t,e,n,r){return cn.subVectors(n,e),Dn.subVectors(t,e),cn.cross(Dn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),.5*cn.cross(Dn).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Gi.subVectors(r,n),Hi.subVectors(s,n),Fo.subVectors(t,n);let l=Gi.dot(Fo),c=Hi.dot(Fo);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,r);let h=Gi.dot(Bo),u=Hi.dot(Bo);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Gi,a);zo.subVectors(t,s);let d=Gi.dot(zo),p=Hi.dot(zo);if(p>=0&&d<=p)return e.copy(s);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Hi,o);let v=h*p-d*u;if(v<=0&&u-h>=0&&d-p>=0)return Ch.subVectors(s,r),o=(u-h)/(u-h+(d-p)),e.copy(r).addScaledVector(Ch,o);let m=1/(v+g+f);return a=g*m,o=f*m,e.copy(n).addScaledVector(Gi,a).addScaledVector(Hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},en=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(s,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Rs.subVectors(this.max,Er),Vi.subVectors(t.a,Er),Wi.subVectors(t.b,Er),Xi.subVectors(t.c,Er),Kn.subVectors(Wi,Vi),Qn.subVectors(Xi,Wi),mi.subVectors(Vi,Xi);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-mi.z,mi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,mi.z,0,-mi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-mi.y,mi.x,0];return!!Vo(e,Vi,Wi,Xi,Rs)&&(e=[1,0,0,0,1,0,0,0,1],!!Vo(e,Vi,Wi,Xi,Rs)&&(Cs.crossVectors(Kn,Qn),e=[Cs.x,Cs.y,Cs.z],Vo(e,Vi,Wi,Xi,Rs)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(hn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new A,new A,new A,new A,new A,new A,new A,new A],hn=new A,As=new en,Vi=new A,Wi=new A,Xi=new A,Kn=new A,Qn=new A,mi=new A,Er=new A,Rs=new A,Cs=new A,gi=new A;function Vo(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){gi.fromArray(i,s);let o=r.x*Math.abs(gi.x)+r.y*Math.abs(gi.y)+r.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var j_=Dp();function Dp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Me=new A,Ps=new ot,Np=0,Oe=class extends bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ps.fromBufferAttribute(this,e),Ps.applyMatrix3(t),this.setXY(e,Ps.x,Ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wu(t,this.array)}};var zr=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kr=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Lt=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Up=new en,Ar=new A,Wo=new A,dn=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Up.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=.5*(n-this.radius);this.center.addScaledVector(Ar,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Wo)),this.expandByPoint(Ar.copy(t.center).sub(Wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Op=0,Qe=new Gt,Xo=new Re,ji=new A,Ve=new en,Rr=new en,Ae=new A,ne=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?kr:zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Bt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Ve.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(t){let n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ve.min,Rr.min),Ve.expandByPoint(Ae),Ae.addVectors(Ve.max,Rr.max),Ve.expandByPoint(Ae)):(Ve.expandByPoint(Rr.min),Ve.expandByPoint(Rr.max))}Ve.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ae.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ae));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(t,c),Ae.add(ji)),r=Math.max(r,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");a!==void 0&&a.count===n.count||(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new A,l[D]=new A;let h=new A,u=new A,f=new A,d=new ot,p=new ot,g=new ot,v=new A,m=new A;function _(D,P,V){c[D]=c[P]=c[V]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,V),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,P),g.fromBufferAttribute(s,V),u.sub(h),f.sub(h),p.sub(d),g.sub(d);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(N),o[D].add(v),o[P].add(v),o[V].add(v),l[D].add(m),l[P].add(m),l[V].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let D=0,P=x.length;D<P;++D){let V=x[D],N=V.start;for(let z=N,W=N+V.count;z<W;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let T=new A,b=new A,M=new A,E=new A;function L(D){M.fromBufferAttribute(r,D),E.copy(M);let P=o[D];T.copy(P),T.sub(M.multiplyScalar(M.dot(P))).normalize(),b.crossVectors(E,P);let V=b.dot(l[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,V)}for(let D=0,P=n.count;D<P;++D)c[D]&&L(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),v=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let g=0,v=l.length;g<v;g++){d=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Oe(f,h,u)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=t(r[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=t(c[h],n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var q_=new A;var jo=new A,Fp=new A,Bp=new Bt,un=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=jo.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(jo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bp.getNormalMatrix(t),r=this.coplanarPoint(jo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}};var zp=0,pn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:It(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Y_=new A,$_=new A,Z_=new A,J_=new ot,K_=new ot,Q_=new Gt,t1=new A,e1=new A,n1=new A,i1=new ot,r1=new ot,s1=new ot;var a1=new A,o1=new A;var On=new A,qo=new A,Is=new A,Ls=new A,xi=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){qo.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),Ls.copy(this.origin).sub(qo);let s=.5*t.distanceTo(e),a=-this.direction.dot(Is),o=Ls.dot(this.direction),l=-Ls.dot(Is),c=Ls.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qo).addScaledVector(Is,f),d}intersectSphere(t,e){if(t.radius<0)return null;On.subVectors(t.center,this.origin);let n=On.dot(this.direction),r=On.dot(On)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,e)))}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,g=e.y-a.y,v=e.z-a.z,m=n.x-a.x,_=n.y-a.y,x=n.z-a.z,T=Math.abs(l),b=Math.abs(c),M=Math.abs(h),E,L,D,P,V,N,z,W,Q,H,U,G;if(T>=b&&T>=M?(D=l,N=u,Q=p,G=m,l>=0?(E=c,L=h,P=f,V=d,z=g,W=v,H=_,U=x):(E=h,L=c,P=d,V=f,z=v,W=g,H=x,U=_)):b>=M?(D=c,N=f,Q=g,G=_,c>=0?(E=h,L=l,P=d,V=u,z=v,W=p,H=x,U=m):(E=l,L=h,P=u,V=d,z=p,W=v,H=m,U=x)):(D=h,N=d,Q=v,G=x,h>=0?(E=l,L=c,P=u,V=f,z=p,W=g,H=m,U=_):(E=c,L=l,P=f,V=u,z=g,W=p,H=_,U=m)),D===0)return null;let st=E/D,lt=L/D,rt=P-st*N,X=V-lt*N,tt=z-st*Q,ht=W-lt*Q,ut=H-st*G,bt=U-lt*G,dt=ut*ht-bt*tt,Tt=rt*bt-X*ut,Ct=tt*X-ht*rt;if(r){if(dt<0||Tt<0||Ct<0)return null}else if((dt<0||Tt<0||Ct<0)&&(dt>0||Tt>0||Ct>0))return null;let Nt=dt+Tt+Ct;if(Nt===0)return null;let et=1/D*(dt*N+Tt*Q+Ct*G);return(Nt>0?et<0:et>0)?null:this.at(et/Nt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tr=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ph=new Gt,vi=new xi,Ds=new dn,Ih=new A,Ns=new A,Us=new A,Os=new A,Yo=new A,Fs=new A,Lh=new A,Bs=new A,ue=class extends Re{constructor(t=new ne,e=new tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Fs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Yo.fromBufferAttribute(u,t),a?Fs.addScaledVector(Yo,h):Fs.addScaledVector(Yo.sub(e),h))}e.add(Fs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),vi.copy(t.ray).recast(t.near),Ds.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Ds,Ih)===null||vi.origin.distanceToSquared(Ih)>(t.far-t.near)**2))return;Ph.copy(s).invert(),vi.copy(t.ray).applyMatrix4(Ph),n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,vi)}}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let v=f[p],m=a[v.materialIndex];for(let _=Math.max(v.start,d.start),x=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));_<x;_+=3)r=zs(this,m,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);p<g;p+=3)r=zs(this,a,t,n,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),e.push(r));else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let v=f[p],m=a[v.materialIndex];for(let _=Math.max(v.start,d.start),x=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));_<x;_+=3)r=zs(this,m,t,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);p<g;p+=3)r=zs(this,a,t,n,c,h,u,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}};function kp(i,t,e,n,r,s,a,o){let l;if(l=t.side===1?n.intersectTriangle(a,s,r,!0,o):n.intersectTriangle(r,s,a,t.side===0,o),l===null)return null;Bs.copy(o),Bs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bs);return c<e.near||c>e.far?null:{distance:c,point:Bs.clone(),object:i}}function zs(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Ns),i.getVertexPosition(l,Us),i.getVertexPosition(c,Os);let h=kp(i,t,e,n,Ns,Us,Os,Lh);if(h){let u=new A;Fn.getBarycoord(Lh,Ns,Us,Os,u),r&&(h.uv=Fn.getInterpolatedAttribute(r,o,l,c,u,new ot)),s&&(h.uv1=Fn.getInterpolatedAttribute(s,o,l,c,u,new ot)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};Fn.getNormal(Ns,Us,Os,f.normal),h.face=f,h.barycoord=u}return h}var l1=new ee,c1=new ee,h1=new ee,u1=new ee,d1=new Gt,p1=new A,f1=new dn,m1=new Gt,g1=new xi;var na=class extends Ue{constructor(t=null,e=1,n=1,r,s,a,o,l,c=1003,h=1003,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},v1=new Gt,_1=new Gt;var x1=new Gt,y1=new Gt;var M1=new en,S1=new Gt,b1=new ue,w1=new dn;var _i=new dn,Gp=new ot(.5,.5),ks=new A,zn=class{constructor(t=new un,e=new un,n=new un,r=new un,s=new un,a=new un){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],_=s[12],x=s[13],T=s[14],b=s[15];if(r[0].setComponents(c-a,d-h,m-p,b-_).normalize(),r[1].setComponents(c+a,d+h,m+p,b+_).normalize(),r[2].setComponents(c+o,d+u,m+g,b+x).normalize(),r[3].setComponents(c-o,d-u,m-g,b-x).normalize(),n)r[4].setComponents(l,f,v,T).normalize(),r[5].setComponents(c-l,d-f,m-v,b-T).normalize();else if(r[4].setComponents(c-l,d-f,m-v,b-T).normalize(),e===2e3)r[5].setComponents(c+l,d+f,m+v,b+T).normalize();else{if(e!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);r[5].setComponents(l,f,v,T).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);let e=Gp.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(ks.x=r.normal.x>0?t.max.x:t.min.x,ks.y=r.normal.y>0?t.max.y:t.min.y,ks.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dh=new Gt,Gr=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Dh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new zn),n[r].setFromProjectionMatrix(Dh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new zn),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var el=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},T1=new Gt,E1=new Dt(1,1,1),A1=new zn,R1=new Gr,C1=new en,P1=new dn,I1=new A,L1=new A,D1=new A,N1=new A,U1=new el,O1=new ue;var yi=class extends pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ia=new A,ra=new A,Nh=new Gt,Cr=new xi,Gs=new dn,$o=new A,Uh=new A,er=class extends Re{constructor(t=new ne,e=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ia.fromBufferAttribute(e,r-1),ra.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ia.distanceTo(ra);t.setAttribute("lineDistance",new Lt(n,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(r),Gs.radius+=s,t.ray.intersectsSphere(Gs)===!1)return;Nh.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(Nh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,g=d-1;p<g;p+=c){let v=h.getX(p),m=h.getX(p+1),_=Hs(this,t,Cr,l,v,m,p);_&&e.push(_)}if(this.isLineLoop){let p=h.getX(d-1),g=h.getX(f),v=Hs(this,t,Cr,l,p,g,d-1);v&&e.push(v)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,g=d-1;p<g;p+=c){let v=Hs(this,t,Cr,l,p,p+1,p);v&&e.push(v)}if(this.isLineLoop){let p=Hs(this,t,Cr,l,d-1,f,d-1);p&&e.push(p)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hs(i,t,e,n,r,s,a){let o=i.geometry.attributes.position;if(ia.fromBufferAttribute(o,r),ra.fromBufferAttribute(o,s),e.distanceSqToSegment(ia,ra,$o,Uh)>n)return;$o.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($o);return l<t.near||l>t.far?void 0:{distance:l,point:Uh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var F1=new A,B1=new A;var Mi=class extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Oh=new Gt,nl=new xi,Vs=new dn,Ws=new A,nr=class extends Re{constructor(t=new ne,e=new Mi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(r),Vs.radius+=s,t.ray.intersectsSphere(Vs)===!1)return;Oh.copy(r).invert(),nl.copy(t.ray).applyMatrix4(Oh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);u<f;u++){let d=c.getX(u);Ws.fromBufferAttribute(h,d),Fh(Ws,d,l,r,t,e,this)}else for(let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);u<f;u++)Ws.fromBufferAttribute(h,u),Fh(Ws,u,l,r,t,e,this)}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fh(i,t,e,n,r,s,a){let o=nl.distanceSqToPoint(i);if(o<e){let l=new A;nl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hr=class extends Ue{constructor(t=[],e=301,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ii=class extends Ue{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Tn=class extends Ue{constructor(t,e,n=1014,r,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends Tn{constructor(t,e=1014,n=301,r,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends ne{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;function p(g,v,m,_,x,T,b,M,E,L,D){let P=T/E,V=b/L,N=T/2,z=b/2,W=M/2,Q=E+1,H=L+1,U=0,G=0,st=new A;for(let lt=0;lt<H;lt++){let rt=lt*V-z;for(let X=0;X<Q;X++){let tt=X*P-N;st[g]=tt*_,st[v]=rt*x,st[m]=W,c.push(st.x,st.y,st.z),st[g]=0,st[v]=0,st[m]=M>0?1:-1,h.push(st.x,st.y,st.z),u.push(X/E),u.push(1-lt/L),U+=1}}for(let lt=0;lt<L;lt++)for(let rt=0;rt<E;rt++){let X=f+rt+Q*lt,tt=f+rt+Q*(lt+1),ht=f+(rt+1)+Q*(lt+1),ut=f+(rt+1)+Q*lt;l.push(X,tt,ut),l.push(tt,ht,ut),G+=6}o.addGroup(d,G,D),d+=G,f+=U}p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,r,a,2),p("x","z","y",1,-1,t,n,-e,r,a,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sa=class i extends ne{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=2*n+s,g=r+1,v=new A,m=new A;for(let _=0;_<=p;_++){let x=0,T=0,b=0,M=0;if(_<=n){let D=_/n,P=D*Math.PI/2;T=-h-t*Math.cos(P),b=t*Math.sin(P),M=-t*Math.cos(P),x=D*u}else if(_<=n+s){let D=(_-n)/s;T=D*e-h,b=t,M=0,x=u+D*f}else{let D=(_-n-s)/n,P=D*Math.PI/2;T=h+t*Math.sin(P),b=t*Math.cos(P),M=t*Math.sin(P),x=u+f+D*u}let E=Math.max(0,Math.min(1,x/d)),L=0;_===0?L=.5/r:_===p&&(L=-.5/r);for(let D=0;D<=r;D++){let P=D/r,V=P*Math.PI*2,N=Math.sin(V),z=Math.cos(V);m.x=-b*z,m.y=T,m.z=b*N,o.push(m.x,m.y,m.z),v.set(-b*z,M,b*N),v.normalize(),l.push(v.x,v.y,v.z),c.push(P+L,E)}if(_>0){let D=(_-1)*g;for(let P=0;P<r;P++){let V=D+P,N=D+P+1,z=_*g+P,W=_*g+P+1;a.push(V,N,z),a.push(N,W,z)}}}this.setIndex(a),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},aa=class i extends ne{constructor(t=1,e=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new A,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ri=class i extends ne{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,g=[],v=n/2,m=0;function _(x){let T=p,b=new ot,M=new A,E=0,L=x===!0?t:e,D=x===!0?1:-1;for(let V=1;V<=r;V++)u.push(0,v*D,0),f.push(0,D,0),d.push(.5,.5),p++;let P=p;for(let V=0;V<=r;V++){let N=V/r*l+o,z=Math.cos(N),W=Math.sin(N);M.x=L*W,M.y=v*D,M.z=L*z,u.push(M.x,M.y,M.z),f.push(0,D,0),b.x=.5*z+.5,b.y=.5*W*D+.5,d.push(b.x,b.y),p++}for(let V=0;V<r;V++){let N=T+V,z=P+V;x===!0?h.push(z,z+1,N):h.push(z+1,z,N),E+=3}c.addGroup(m,E,x===!0?1:2),m+=E}(function(){let x=new A,T=new A,b=0,M=(e-t)/n;for(let E=0;E<=s;E++){let L=[],D=E/s,P=D*(e-t)+t;for(let V=0;V<=r;V++){let N=V/r,z=N*l+o,W=Math.sin(z),Q=Math.cos(z);T.x=P*W,T.y=-D*n+v,T.z=P*Q,u.push(T.x,T.y,T.z),x.set(W,M,Q).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-D),L.push(p++)}g.push(L)}for(let E=0;E<r;E++)for(let L=0;L<s;L++){let D=g[L][E],P=g[L+1][E],V=g[L+1][E+1],N=g[L][E+1];(t>0||L!==0)&&(h.push(D,P,N),b+=3),(e>0||L!==s-1)&&(h.push(P,V,N),b+=3)}c.addGroup(m,b,0),m+=b})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ir=class i extends ri{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},si=class i extends ne{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];function o(d,p,g,v){let m=v+1,_=[];for(let x=0;x<=m;x++){_[x]=[];let T=d.clone().lerp(g,x/m),b=p.clone().lerp(g,x/m),M=m-x;for(let E=0;E<=M;E++)_[x][E]=E===0&&x===m?T:T.clone().lerp(b,E/M)}for(let x=0;x<m;x++)for(let T=0;T<2*(m-x)-1;T++){let b=Math.floor(T/2);T%2==0?(l(_[x][b+1]),l(_[x+1][b]),l(_[x][b])):(l(_[x][b+1]),l(_[x+1][b+1]),l(_[x+1][b]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let g=3*d;p.x=t[g+0],p.y=t[g+1],p.z=t[g+2]}function h(d,p,g,v){v<0&&d.x===1&&(a[p]=d.x-1),g.x===0&&g.z===0&&(a[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}function f(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let p=new A,g=new A,v=new A;for(let m=0;m<e.length;m+=3)c(e[m+0],p),c(e[m+1],g),c(e[m+2],v),o(p,g,v,d)})(r),(function(d){let p=new A;for(let g=0;g<s.length;g+=3)p.x=s[g+0],p.y=s[g+1],p.z=s[g+2],p.normalize().multiplyScalar(d),s[g+0]=p.x,s[g+1]=p.y,s[g+2]=p.z})(n),(function(){let d=new A;for(let p=0;p<s.length;p+=3){d.x=s[p+0],d.y=s[p+1],d.z=s[p+2];let g=u(d)/2/Math.PI+.5,v=f(d)/Math.PI+.5;a.push(g,1-v)}(function(){let p=new A,g=new A,v=new A,m=new A,_=new ot,x=new ot,T=new ot;for(let b=0,M=0;b<s.length;b+=9,M+=6){p.set(s[b+0],s[b+1],s[b+2]),g.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),_.set(a[M+0],a[M+1]),x.set(a[M+2],a[M+3]),T.set(a[M+4],a[M+5]),m.copy(p).add(g).add(v).divideScalar(3);let E=u(m);h(_,M+0,p,E),h(x,M+2,g,E),h(T,M+4,v,E)}})(),(function(){for(let p=0;p<a.length;p+=6){let g=a[p+0],v=a[p+2],m=a[p+4],_=Math.max(g,v,m),x=Math.min(g,v,m);_>.9&&x<.1&&(g<.2&&(a[p+0]+=1),v<.2&&(a[p+2]+=1),m<.2&&(a[p+4]+=1))}})()})(),this.setAttribute("position",new Lt(s,3)),this.setAttribute("normal",new Lt(s.slice(),3)),this.setAttribute("uv",new Lt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},oa=class i extends si{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xs=new A,js=new A,Zo=new A,qs=new Fn,la=class extends ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(Yi*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:v,c:m}=qs;if(g.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),qs.getNormal(Zo),u[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,T=u[_],b=u[x],M=qs[h[_]],E=qs[h[x]],L=`${T}_${b}`,D=`${b}_${T}`,P=f.get(D);P?(Zo.dot(P.normal)<=s&&(d.push(M.x,M.y,M.z),d.push(E.x,E.y,E.z)),f.set(D,null)):f.has(L)||f.set(L,{index0:c[_],index1:c[x],normal:Zo.clone()})}}for(let p of f.values())if(p){let{index0:g,index1:v}=p;Xs.fromBufferAttribute(o,g),js.fromBufferAttribute(o,v),d.push(Xs.x,Xs.y,Xs.z),d.push(js.x,js.y,js.z)}this.setAttribute("position",new Lt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){It("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new ot:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,r=[],s=[],a=[],o=new A,l=new Gt;for(let d=0;d<=t;d++){let p=d/t;r[d]=this.getTangentAt(p,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Wt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Wt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends Xe{constructor(t=0,e=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ca=class extends rr{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s;return i+t*s+e*a+n*(a*s)}}}var Bh=new A,zh=new A,Jo=new yc,Ko=new yc,Qo=new yc,ha=class extends Xe{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new A){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(zh.subVectors(r[0],r[1]).add(r[0]),o=zh);let u=r[c%s],f=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Bh.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Bh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(l),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),Jo.initNonuniformCatmullRom(o.x,u.x,f.x,l.x,p,g,v),Ko.initNonuniformCatmullRom(o.y,u.y,f.y,l.y,p,g,v),Qo.initNonuniformCatmullRom(o.z,u.z,f.z,l.z,p,g,v)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(o.x,u.x,f.x,l.x,this.tension),Ko.initCatmullRom(o.y,u.y,f.y,l.y,this.tension),Qo.initCatmullRom(o.z,u.z,f.z,l.z,this.tension));return n.set(Jo.calc(h),Ko.calc(h),Qo.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new A().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kh(i,t,e,n,r){let s=.5*(n-t),a=.5*(r-e),o=i*i;return(2*e-2*n+s+a)*(i*o)+(-3*e+3*n-2*s-a)*o+s*i+e}function Hp(i,t){let e=1-i;return e*e*t}function Vp(i,t){return 2*(1-i)*i*t}function Wp(i,t){return i*i*t}function Dr(i,t,e,n){return Hp(i,t)+Vp(i,e)+Wp(i,n)}function Xp(i,t){let e=1-i;return e*e*e*t}function jp(i,t){let e=1-i;return 3*e*e*i*t}function qp(i,t){return 3*(1-i)*i*i*t}function Yp(i,t){return i*i*i*t}function Nr(i,t,e,n,r){return Xp(i,t)+jp(i,e)+qp(i,n)+Yp(i,r)}var Xr=class extends Xe{constructor(t=new ot,e=new ot,n=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ot){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,r.x,s.x,a.x,o.x),Nr(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends Xe{constructor(t=new A,e=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new A){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,r.x,s.x,a.x,o.x),Nr(t,r.y,s.y,a.y,o.y),Nr(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends Xe{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Xe{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Xe{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Dr(t,r.x,s.x,a.x),Dr(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Xe{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Dr(t,r.x,s.x,a.x),Dr(t,r.y,s.y,a.y),Dr(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Xe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(kh(o,l.x,c.x,h.x,u.x),kh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new ot().fromArray(r))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:ha,CubicBezierCurve:Xr,CubicBezierCurve3:ua,EllipseCurve:rr,LineCurve:jr,LineCurve3:da,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Yr,SplineCurve:$r}),fa=class extends Xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new pa[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},sr=class extends fa{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jr(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new qr(this.currentPoint.clone(),new ot(t,e),new ot(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new Xr(this.currentPoint.clone(),new ot(t,e),new ot(n,r),new ot(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new rr(t,e,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},En=class extends sr{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new sr().fromJSON(r))}return this}};function $p(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=ju(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=tf(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<r;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Zr(s,a,e,o,l,c,0),a}function ju(i,t,e,n,r){let s;if(r===df(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=Gh(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Gh(a/n|0,i[a],i[a+1],s);return s&&ar(s,s.next)&&(Kr(s),s=s.next),s}function Si(i,t){if(!i)return i;t||(t=i);let e,n=i;do if(e=!1,n.steiner||!ar(n,n.next)&&_e(n.prev,n,n.next)!==0)n=n.next;else{if(Kr(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function Zr(i,t,e,n,r,s,a){if(!i)return;!a&&s&&af(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Jp(i,n,r,s):Zp(i))t.push(l.i,i.i,c.i),Kr(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?Zr(i=Kp(Si(i),t),t,e,n,r,s,2):a===2&&Qp(i,t,e,n,r,s):Zr(Si(i),t,e,n,r,s,1);break}}}function Zp(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Pr(r,o,s,l,a,c,p.x,p.y)&&_e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Jp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(_e(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),g=Math.max(o,l,c),v=Math.max(h,u,f),m=il(d,p,t,e,n),_=il(g,v,t,e,n),x=i.prevZ,T=i.nextZ;for(;x&&x.z>=m&&T&&T.z<=_;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==r&&x!==a&&Pr(o,h,l,u,c,f,x.x,x.y)&&_e(x.prev,x,x.next)>=0||(x=x.prevZ,T.x>=d&&T.x<=g&&T.y>=p&&T.y<=v&&T!==r&&T!==a&&Pr(o,h,l,u,c,f,T.x,T.y)&&_e(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==r&&x!==a&&Pr(o,h,l,u,c,f,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;T&&T.z<=_;){if(T.x>=d&&T.x<=g&&T.y>=p&&T.y<=v&&T!==r&&T!==a&&Pr(o,h,l,u,c,f,T.x,T.y)&&_e(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Kp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!ar(n,r)&&Yu(n,e,e.next,r)&&Jr(n,r)&&Jr(r,n)&&(t.push(n.i,e.i,r.i),Kr(e),Kr(e.next),e=i=r),e=e.next}while(e!==i);return Si(e)}function Qp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cf(a,o)){let l=$u(a,o);return a=Si(a,a.next),l=Si(l,l.next),Zr(a,t,e,n,r,s,0),void Zr(l,t,e,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function tf(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=ju(i,t[s]*n,s<a-1?t[s+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),r.push(lf(o))}r.sort(ef);for(let s=0;s<r.length;s++)e=nf(r[s],e);return e}function ef(i,t){let e=i.x-t.x;return e===0&&(e=i.y-t.y,e===0)&&(e=(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function nf(i,t){let e=rf(i,t);if(!e)return t;let n=$u(e,i);return Si(n,n.next),Si(e,e.next)}function rf(i,t){let e=t,n=i.x,r=i.y,s,a=-1/0;if(ar(i,e))return e;do{if(ar(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>a&&(a=u,s=e.x<e.next.x?e:e.next,u===n))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&qu(r<c?n:a,r,l,c,r<c?a:n,r,e.x,e.y)){let u=Math.abs(r-e.y)/(n-e.x);Jr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&sf(s,e)))&&(s=e,h=u)}e=e.next}while(e!==o);return s}function sf(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function af(i,t,e,n){let r=i;do r.z===0&&(r.z=il(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,of(r)}function of(i){let t,e=1;do{let n,r=i;i=null;let s=null;for(t=0;r;){t++;let a=r,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||r.z<=a.z)?(n=r,r=r.nextZ,o--):(n=a,a=a.nextZ,l--),s?s.nextZ=n:i=n,n.prevZ=s,s=n;r=a}s.nextZ=null,e*=2}while(t>1);return i}function il(i,t,e,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-e)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function lf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qu(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Pr(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&qu(i,t,e,n,r,s,a,o)}function cf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hf(i,t)&&(Jr(i,t)&&Jr(t,i)&&uf(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||ar(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function Yu(i,t,e,n){let r=$s(_e(i,t,e)),s=$s(_e(i,t,n)),a=$s(_e(e,n,i)),o=$s(_e(e,n,t));return r!==s&&a!==o||!(r!==0||!Ys(i,e,t))||!(s!==0||!Ys(i,n,t))||!(a!==0||!Ys(e,i,n))||!(o!==0||!Ys(e,t,n))}function Ys(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $s(i){return i>0?1:i<0?-1:0}function hf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function uf(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $u(i,t){let e=rl(i.i,i.x,i.y),n=rl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Gh(i,t,e,n){let r=rl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function df(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var sl=class{static triangulate(t,e,n=2){return $p(t,e,n)}},Sn=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return .5*n}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Hh(t),Vh(n,t);let a=t.length;e.forEach(Hh);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Vh(n,e[l]);let o=sl.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Hh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ai=class i extends ne{constructor(t=new En([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled===void 0||e.bevelEnabled,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:pf,x,T,b,M,E,L=!1;if(m){x=m.getSpacedPoints(h),L=!0,f=!1;let et=!!m.isCatmullRomCurve3&&m.closed;T=m.computeFrenetFrames(h,et),b=new A,M=new A,E=new A}f||(v=0,d=0,p=0,g=0);let D=o.extractPoints(c),P=D.shape,V=D.holes;if(!Sn.isClockWise(P)){P=P.reverse();for(let et=0,ct=V.length;et<ct;et++){let C=V[et];Sn.isClockWise(C)&&(V[et]=C.reverse())}}function N(et){let ct=10000000000000001e-36,C=et[0];for(let $=1;$<=et.length;$++){let S=$%et.length,y=et[S],R=y.x-C.x,k=y.y-C.y,B=R*R+k*k,j=Math.max(Math.abs(y.x),Math.abs(y.y),Math.abs(C.x),Math.abs(C.y));B<=ct*j*j?(et.splice(S,1),$--):C=y}}N(P),V.forEach(N);let z=V.length,W=P;for(let et=0;et<z;et++){let ct=V[et];P=P.concat(ct)}function Q(et,ct,C){return ct||Ut("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ct,C)}let H=P.length;function U(et,ct,C){let $,S,y,R=et.x-ct.x,k=et.y-ct.y,B=C.x-et.x,j=C.y-et.y,J=R*R+k*k,I=R*j-k*B;if(Math.abs(I)>Number.EPSILON){let K=Math.sqrt(J),pt=Math.sqrt(B*B+j*j),vt=ct.x-k/K,nt=ct.y+R/K,Ft=((C.x-j/pt-vt)*j-(C.y+B/pt-nt)*B)/(R*j-k*B);$=vt+R*Ft-et.x,S=nt+k*Ft-et.y;let _t=$*$+S*S;if(_t<=2)return new ot($,S);y=Math.sqrt(_t/2)}else{let K=!1;R>Number.EPSILON?B>Number.EPSILON&&(K=!0):R<-Number.EPSILON?B<-Number.EPSILON&&(K=!0):Math.sign(k)===Math.sign(j)&&(K=!0),K?($=-k,S=R,y=Math.sqrt(J)):($=R,S=k,y=Math.sqrt(J/2))}return new ot($/y,S/y)}let G=[];for(let et=0,ct=W.length,C=ct-1,$=et+1;et<ct;et++,C++,$++)C===ct&&(C=0),$===ct&&($=0),G[et]=U(W[et],W[C],W[$]);let st=[],lt,rt,X=G.concat();for(let et=0,ct=z;et<ct;et++){let C=V[et];lt=[];for(let $=0,S=C.length,y=S-1,R=$+1;$<S;$++,y++,R++)y===S&&(y=0),R===S&&(R=0),lt[$]=U(C[$],C[y],C[R]);st.push(lt),X=X.concat(lt)}if(v===0)rt=Sn.triangulateShape(W,V);else{let et=[],ct=[];for(let C=0;C<v;C++){let $=C/v,S=d*Math.cos($*Math.PI/2),y=p*Math.sin($*Math.PI/2)+g;for(let R=0,k=W.length;R<k;R++){let B=Q(W[R],G[R],y);bt(B.x,B.y,-S),$===0&&et.push(B)}for(let R=0,k=z;R<k;R++){let B=V[R];lt=st[R];let j=[];for(let J=0,I=B.length;J<I;J++){let K=Q(B[J],lt[J],y);bt(K.x,K.y,-S),$===0&&j.push(K)}$===0&&ct.push(j)}}rt=Sn.triangulateShape(et,ct)}let tt=rt.length,ht=p+g;for(let et=0;et<H;et++){let ct=f?Q(P[et],X[et],ht):P[et];L?(M.copy(T.normals[0]).multiplyScalar(ct.x),b.copy(T.binormals[0]).multiplyScalar(ct.y),E.copy(x[0]).add(M).add(b),bt(E.x,E.y,E.z)):bt(ct.x,ct.y,0)}for(let et=1;et<=h;et++)for(let ct=0;ct<H;ct++){let C=f?Q(P[ct],X[ct],ht):P[ct];L?(M.copy(T.normals[et]).multiplyScalar(C.x),b.copy(T.binormals[et]).multiplyScalar(C.y),E.copy(x[et]).add(M).add(b),bt(E.x,E.y,E.z)):bt(C.x,C.y,u/h*et)}for(let et=v-1;et>=0;et--){let ct=et/v,C=d*Math.cos(ct*Math.PI/2),$=p*Math.sin(ct*Math.PI/2)+g;for(let S=0,y=W.length;S<y;S++){let R=Q(W[S],G[S],$);bt(R.x,R.y,u+C)}for(let S=0,y=V.length;S<y;S++){let R=V[S];lt=st[S];for(let k=0,B=R.length;k<B;k++){let j=Q(R[k],lt[k],$);L?bt(j.x,j.y+x[h-1].y,x[h-1].x+C):bt(j.x,j.y,u+C)}}}function ut(et,ct){let C=et.length;for(;--C>=0;){let $=C,S=C-1;S<0&&(S=et.length-1);for(let y=0,R=h+2*v;y<R;y++){let k=H*y,B=H*(y+1);Tt(ct+$+k,ct+S+k,ct+S+B,ct+$+B)}}}function bt(et,ct,C){l.push(et),l.push(ct),l.push(C)}function dt(et,ct,C){Ct(et),Ct(ct),Ct(C);let $=r.length/3,S=_.generateTopUV(n,r,$-3,$-2,$-1);Nt(S[0]),Nt(S[1]),Nt(S[2])}function Tt(et,ct,C,$){Ct(et),Ct(ct),Ct($),Ct(ct),Ct(C),Ct($);let S=r.length/3,y=_.generateSideWallUV(n,r,S-6,S-3,S-2,S-1);Nt(y[0]),Nt(y[1]),Nt(y[3]),Nt(y[1]),Nt(y[2]),Nt(y[3])}function Ct(et){r.push(l[3*et+0]),r.push(l[3*et+1]),r.push(l[3*et+2])}function Nt(et){s.push(et.x),s.push(et.y)}(function(){let et=r.length/3;if(f){let ct=0,C=H*ct;for(let $=0;$<tt;$++){let S=rt[$];dt(S[2]+C,S[1]+C,S[0]+C)}ct=h+2*v,C=H*ct;for(let $=0;$<tt;$++){let S=rt[$];dt(S[0]+C,S[1]+C,S[2]+C)}}else{for(let ct=0;ct<tt;ct++){let C=rt[ct];dt(C[2],C[1],C[0])}for(let ct=0;ct<tt;ct++){let C=rt[ct];dt(C[0]+H*h,C[1]+H*h,C[2]+H*h)}}n.addGroup(et,r.length/3-et,0)})(),(function(){let et=r.length/3,ct=0;ut(W,ct),ct+=W.length;for(let C=0,$=V.length;C<$;C++){let S=V[C];ut(S,ct),ct+=S.length}n.addGroup(et,r.length/3-et,1)})()}this.setAttribute("position",new Lt(r,3)),this.setAttribute("uv",new Lt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return ff(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new pa[r.type]().fromJSON(r)),new i(n,t.options)}},pf={generateTopUV:function(i,t,e,n,r){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*r],h=t[3*r+1];return[new ot(s,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],f=t[3*r],d=t[3*r+1],p=t[3*r+2],g=t[3*s],v=t[3*s+1],m=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(f,1-p),new ot(g,1-m)]:[new ot(o,1-l),new ot(h,1-u),new ot(d,1-p),new ot(v,1-m)]}};function ff(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ma=class i extends si{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ga=class i extends ne{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Wt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new A,f=new ot,d=new A,p=new A,g=new A,v=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=1*m,d.y=-v,d.z=0*m,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:v=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=1*m,d.y=-v,d.z=0*m,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let _=0;_<=e;_++){let x=n+_*h*r,T=Math.sin(x),b=Math.cos(x);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*T,u.y=t[M].y,u.z=t[M].x*b,a.push(u.x,u.y,u.z),f.x=_/e,f.y=M/(t.length-1),o.push(f.x,f.y);let E=l[3*M+0]*T,L=l[3*M+1],D=l[3*M+0]*b;c.push(E,L,D)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let T=x+_*t.length,b=T,M=T+t.length,E=T+t.length+1,L=T+1;s.push(b,M,L),s.push(E,L,M)}this.setIndex(s),this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},va=class i extends si{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},kn=class i extends ne{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],g=[],v=[];for(let m=0;m<h;m++){let _=m*f-a;for(let x=0;x<c;x++){let T=x*u-s;p.push(T,-_,0),g.push(0,0,1),v.push(x/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let x=_+c*m,T=_+c*(m+1),b=_+1+c*(m+1),M=_+1+c*m;d.push(x,T,M),d.push(T,b,M)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(g,3)),this.setAttribute("uv",new Lt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class i extends ne{constructor(t=.5,e=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/(r=Math.max(1,r)),d=new A,p=new ot;for(let g=0;g<=r;g++){for(let v=0;v<=n;v++){let m=s+v/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let g=0;g<r;g++){let v=g*(n+1);for(let m=0;m<n;m++){let _=m+v,x=_,T=_+n+1,b=_+n+2,M=_+1;o.push(x,T,M),o.push(T,b,M)}}this.setIndex(o),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xa=class i extends ne{constructor(t=new En([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Sn.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){let _=p[v];Sn.isClockWise(_)===!0&&(p[v]=_.reverse())}let g=Sn.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){let _=p[v];d=d.concat(_)}for(let v=0,m=d.length;v<m;v++){let _=d[v];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let v=0,m=g.length;v<m;v++){let _=g[v],x=_[0]+u,T=_[1]+u,b=_[2]+u;n.push(x,T,b),l+=3}}this.setIndex(n),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(s,3)),this.setAttribute("uv",new Lt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return mf(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function mf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}var or=class i extends ne{constructor(t=1,e=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,f=new A,d=[],p=[],g=[],v=[];for(let m=0;m<=n;m++){let _=[],x=m/n,T=a+x*o,b=t*Math.cos(T),M=Math.sqrt(t*t-b*b),E=0;m===0&&a===0?E=.5/e:m===n&&l===Math.PI&&(E=-.5/e);for(let L=0;L<=e;L++){let D=L/e,P=r+D*s;u.x=-M*Math.cos(P),u.y=b,u.z=M*Math.sin(P),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),v.push(D+E,1-x),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let x=h[m][_+1],T=h[m][_],b=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&d.push(x,T,M),(m!==n-1||l<Math.PI)&&d.push(T,b,M)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(g,3)),this.setAttribute("uv",new Lt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ya=class i extends si{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},lr=class i extends ne{constructor(t=1,e=.4,n=12,r=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new A,d=new A,p=new A;for(let g=0;g<=n;g++){let v=a+g/n*o;for(let m=0;m<=r;m++){let _=m/r*s;d.x=(t+e*Math.cos(v))*Math.cos(_),d.y=(t+e*Math.cos(v))*Math.sin(_),d.z=e*Math.sin(v),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/r),u.push(g/n)}}for(let g=1;g<=n;g++)for(let v=1;v<=r;v++){let m=(r+1)*g+v-1,_=(r+1)*(g-1)+v-1,x=(r+1)*(g-1)+v,T=(r+1)*g+v;l.push(m,_,T),l.push(_,x,T)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ma=class i extends ne{constructor(t=1,e=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new A,f=new A,d=new A,p=new A,g=new A,v=new A,m=new A;for(let x=0;x<=n;++x){let T=x/n*s*Math.PI*2;_(T,s,a,t,d),_(T+.01,s,a,t,p),v.subVectors(p,d),m.addVectors(p,d),g.crossVectors(v,m),m.crossVectors(g,v),g.normalize(),m.normalize();for(let b=0;b<=r;++b){let M=b/r*Math.PI*2,E=-e*Math.cos(M),L=e*Math.sin(M);u.x=d.x+(E*m.x+L*g.x),u.y=d.y+(E*m.y+L*g.y),u.z=d.z+(E*m.z+L*g.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(x/n),h.push(b/r)}}for(let x=1;x<=n;x++)for(let T=1;T<=r;T++){let b=(r+1)*(x-1)+(T-1),M=(r+1)*x+(T-1),E=(r+1)*x+T,L=(r+1)*(x-1)+T;o.push(b,M,L),o.push(M,E,L)}function _(x,T,b,M,E){let L=Math.cos(x),D=Math.sin(x),P=b/T*x,V=Math.cos(P);E.x=M*(2+V)*.5*L,E.y=M*(2+V)*D*.5,E.z=M*Math.sin(P)*.5}this.setIndex(o),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Sa=class i extends ne{constructor(t=new Yr(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new ot,h=new A,u=[],f=[],d=[],p=[];function g(v){h=t.getPointAt(v/e,h);let m=a.normals[v],_=a.binormals[v];for(let x=0;x<=r;x++){let T=x/r*Math.PI*2,b=Math.sin(T),M=-Math.cos(T);l.x=M*m.x+b*_.x,l.y=M*m.y+b*_.y,l.z=M*m.z+b*_.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)g(v);g(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let m=0;m<=r;m++)c.x=v/e,c.y=m/r,d.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let m=1;m<=r;m++){let _=(r+1)*(v-1)+(m-1),x=(r+1)*v+(m-1),T=(r+1)*v+m,b=(r+1)*(v-1)+m;p.push(_,x,b),p.push(x,T,b)}})()})(),this.setIndex(p),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ba=class extends ne{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new A,s=new A;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let d=f,p=f+u.count;d<p;d+=3)for(let g=0;g<3;g++){let v=o.getX(d+g),m=o.getX(d+(g+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,m),Wh(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Wh(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Lt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Wh(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)!==!0&&e.has(r)!==!0&&(e.add(n),e.add(r),!0)}var z1=Object.freeze({__proto__:null,BoxGeometry:fn,CapsuleGeometry:sa,CircleGeometry:aa,ConeGeometry:ir,CylinderGeometry:ri,DodecahedronGeometry:oa,EdgesGeometry:la,ExtrudeGeometry:ai,IcosahedronGeometry:ma,LatheGeometry:ga,OctahedronGeometry:va,PlaneGeometry:kn,PolyhedronGeometry:si,RingGeometry:_a,ShapeGeometry:xa,SphereGeometry:or,TetrahedronGeometry:ya,TorusGeometry:lr,TorusKnotGeometry:Ma,TubeGeometry:Sa,WireframeGeometry:ba});function Li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Xh(r))r.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Xh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=Li(i[e]);for(let r in n)t[r]=n[r]}return t}function Xh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Zu={clone:Li,merge:De},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(r.value);break;case"v3":this.uniforms[n].value=new A().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ee().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wa=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qr=class extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var bi=class extends pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ts=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qi(i,t){return i&&i.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i):i}function Zs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends oi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,l=2*n-e;break;case 2402:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(r-e),g=p*p,v=g*p,m=-f*v+2*f*g-f*p,_=(1+f)*v+(-1.5-2*f)*g+(-.5+f)*p+1,x=(-1-d)*v+(1.5+d)*g+.5*p,T=d*v-d*g;for(let b=0;b!==o;++b)s[b]=m*a[h+b]+_*a[c+b]+x*a[l+b]+T*a[u+b];return s}},Aa=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Ra=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ca=class extends oi{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(r-e),g=1-p;for(let v=0;v!==o;++v)s[v]=a[c+v]*g+a[l+v]*p;return s}let f=2*o,d=t-1;for(let p=0;p!==o;++p){let g=a[c+p],v=a[l+p],m=d*f+2*p,_=u[m],x=u[m+1],T=t*f+2*p,b=h[T],M=h[T+1],E=yf(n,e,_,b,r);s[p]=Ju(E,g,x,M,v)}return s}};function Ju(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function xf(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function yf(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=Ju(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=xf(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var We=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qi(e,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qi(t.times,Array),values:qi(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Zs(t.settings)&&(n.settings={inTangents:qi(t.settings.inTangents,Array),outTangents:qi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Zs(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Zs(this.settings)&&(qh(this.settings.inTangents,t),qh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&op(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,u=h-n,f=h+n;for(let d=0;d!==n;++d){let p=e[h+d];if(p!==e[u+d]||p!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,Zs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}We.prototype.ValueTypeName="",We.prototype.TimeBufferType=Float32Array,We.prototype.ValueBufferType=Float32Array,We.prototype.DefaultInterpolation=2301;var ei=class extends We{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool",ei.prototype.ValueBufferType=Array,ei.prototype.DefaultInterpolation=2300,ei.prototype.InterpolantFactoryMethodLinear=void 0,ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends We{constructor(t,e,n,r){super(t,e,n,r)}};Pa.prototype.ValueTypeName="color";var Ia=class extends We{constructor(t,e,n,r){super(t,e,n,r)}};Ia.prototype.ValueTypeName="number";var La=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(s,0,a,c-o,a,c,l);return s}},es=class extends We{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}};es.prototype.ValueTypeName="quaternion",es.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends We{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string",ni.prototype.ValueBufferType=Array,ni.prototype.DefaultInterpolation=2300,ni.prototype.InterpolantFactoryMethodLinear=void 0,ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends We{constructor(t,e,n,r){super(t,e,n,r)}};Da.prototype.ValueTypeName="vector";var Na=class{constructor(t,e,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new Na,Ua=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},cr=class extends wi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tl=new Gt,Yh=new A,$h=new A,ns=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zn,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Js=new A,Ks=new tn,Mn=new A,hr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Js,Ks,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Ks,Mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Js,Ks,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Ks,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ti=new A,Zh=new ot,Jh=new ot,Le=class extends hr{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Ji*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Yi*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Ji*Math.atan(Math.tan(.5*Yi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Yi*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var al=class extends ns{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0}},Ti=class extends wi{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new al}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ur=class extends hr{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ol=class extends ns{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends wi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new ol}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},is=class extends wi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var k1=new Gt,G1=new Gt,H1=new Gt;var dr=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Le(-90,1,t,e);r.layers=this.layers,this.add(r);let s=new Le(-90,1,t,e);s.layers=this.layers,this.add(s);let a=new Le(-90,1,t,e);a.layers=this.layers,this.add(a);let o=new Le(-90,1,t,e);o.layers=this.layers,this.add(o);let l=new Le(-90,1,t,e);l.layers=this.layers,this.add(l);let c=new Le(-90,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Oa=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var V1=new A,W1=new tn,X1=new A,j1=new A,q1=new A;var Y1=new A,$1=new tn,Z1=new A,J1=new A;var Mf=new RegExp("[\\[\\]\\.:\\/]","g"),Sc="[^\\[\\]\\.:\\/]",Sf="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",bf=/((?:WC+[\/:])*)/.source.replace("WC",Sc),wf=/(WCOD+)?/.source.replace("WCOD",Sf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),Af=new RegExp("^"+bf+wf+Tf+Ef+"$"),Rf=["material","materials","bones","map"],ll=class{constructor(t,e,n){let r=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mf,"")}static parseTrackName(t){let e=Af.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Rf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void It("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[r];if(a===void 0)return void Ut("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+r+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry)return void Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=ll,ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray],ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var Q1=new Gt;var Rc=class Rc{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Rc.prototype.isMatrix2=!0;var cl=Rc,tx=new ot;var ex=new A,nx=new A,ix=new A,rx=new A,sx=new A,ax=new A,ox=new A;var lx=new A;var cx=new A,hx=new Gt,ux=new Gt;var dx=new A,px=new Dt,fx=new Dt;var mx=new A,gx=new A,vx=new A;var _x=new A,xx=new hr;var yx=new en;var Mx=new A;function bc(i,t,e,n){let r=Cf(n);switch(e){case 1021:return i*t;case 1028:case 1029:return i*t/r.components*r.byteLength;case 1030:case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window!="undefined"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xd(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Lf(i){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(i.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let r=t.get(e);if(r===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(r.version<e.version){if(r.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],d=c[u];d.start<=f.start+f.count+1?f.count=Math.max(f.count,d.start+d.count-f.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let d=c[u];i.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,e,n),r.version=e.version}}}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,wm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Pm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Im=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,v0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,Q0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,rg=`#define TOON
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
}`,sg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ag=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Df,alphahash_pars_fragment:Nf,alphamap_fragment:Uf,alphamap_pars_fragment:Of,alphatest_fragment:Ff,alphatest_pars_fragment:Bf,aomap_fragment:zf,aomap_pars_fragment:kf,batching_pars_vertex:Gf,batching_vertex:Hf,begin_vertex:Vf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:jf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Jf,color_fragment:Kf,color_pars_fragment:Qf,color_pars_vertex:tm,color_vertex:em,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:rm,displacementmap_vertex:sm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:wm,envmap_vertex:fm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:vm,fog_pars_fragment:_m,gradientmap_pars_fragment:xm,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Dm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:km,map_particle_fragment:Gm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:jm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:$m,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:s0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:v0,skinbase_vertex:_0,skinning_pars_vertex:x0,skinning_vertex:y0,skinnormal_vertex:M0,specularmap_fragment:S0,specularmap_pars_fragment:b0,tonemapping_fragment:w0,tonemapping_pars_fragment:T0,transmission_fragment:E0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:I0,background_vert:L0,background_frag:D0,backgroundCube_vert:N0,backgroundCube_frag:U0,cube_vert:O0,cube_frag:F0,depth_vert:B0,depth_frag:z0,distance_vert:k0,distance_frag:G0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:j0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:$0,meshmatcap_vert:Z0,meshmatcap_frag:J0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:rg,meshtoon_frag:sg,points_vert:ag,points_frag:og,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug},gt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Rn={basic:{uniforms:De([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:De([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:De([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:De([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:De([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:De([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:De([gt.points,gt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:De([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:De([gt.common,gt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:De([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:De([gt.sprite,gt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:De([gt.common,gt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:De([gt.lights,gt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Rn.physical={uniforms:De([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var $a={r:0,b:0,g:0},dg=new Gt,yd=new Bt;function pg(i,t,e,n,r,s){let a=new Dt(0),o,l,c=r===!0?0:1,h=null,u=0,f=null;function d(g){let v=g.isScene===!0?g.background:null;if(v&&v.isTexture){let m=g.backgroundBlurriness>0;v=t.get(v,m)}return v}function p(g,v){g.getRGB($a,Mc(i)),e.buffers.color.setClear($a.r,$a.g,$a.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(g,v=1){a.set(g),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,p(a,c)},render:function(g){let v=!1,m=d(g);m===null?p(a,c):m&&m.isColor&&(p(m,1),v=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(g,v){let m=d(v);m&&m.isCubeTexture?(l===void 0&&(l=new ue(new fn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Li(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,x,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yd),l.material.toneMapped=$t.getTransfer(m.colorSpace)!==re,h===m&&u===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new ue(new kn(2,2),new mn({name:"BackgroundMaterial",uniforms:Li(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=$t.getTransfer(m.colorSpace)!==re,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&f===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),o.layers.enableAll(),g.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function fg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let _=[],x=[],T=[];for(let b=0;b<e;b++)_[b]=0,x[b]=0,T[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:T,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let _=0,x=m.length;_<x;_++)m[_]=0}function u(m){f(m,0)}function f(m,_){let x=s.newAttributes,T=s.enabledAttributes,b=s.attributeDivisors;x[m]=1,T[m]===0&&(i.enableVertexAttribArray(m),T[m]=1),b[m]!==_&&(i.vertexAttribDivisor(m,_),b[m]=_)}function d(){let m=s.newAttributes,_=s.enabledAttributes;for(let x=0,T=_.length;x<T;x++)_[x]!==m[x]&&(i.disableVertexAttribArray(x),_[x]=0)}function p(m,_,x,T,b,M,E){E===!0?i.vertexAttribIPointer(m,_,x,b,M):i.vertexAttribPointer(m,_,x,T,b,M)}function g(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,_,x,T,b){let M=!1,E=(function(L,D,P,V){let N=V.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let W=L.isInstancedMesh===!0?L.id:0,Q=z[W];Q===void 0&&(Q={},z[W]=Q);let H=Q[P.id];H===void 0&&(H={},Q[P.id]=H);let U=H[N];return U===void 0&&(U=c(i.createVertexArray()),H[N]=U),U})(m,T,x,_);s!==E&&(s=E,o(s.object)),M=(function(L,D,P,V){let N=s.attributes,z=D.attributes,W=0,Q=P.getAttributes();for(let H in Q)if(Q[H].location>=0){let U=N[H],G=z[H];if(G===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),U===void 0||U.attribute!==G||G&&U.data!==G.data)return!0;W++}return s.attributesNum!==W||s.index!==V})(m,T,x,b),M&&(function(L,D,P,V){let N={},z=D.attributes,W=0,Q=P.getAttributes();for(let H in Q)if(Q[H].location>=0){let U=z[H];U===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(U=L.instanceColor));let G={};G.attribute=U,U&&U.data&&(G.data=U.data),N[H]=G,W++}s.attributes=N,s.attributesNum=W,s.index=V})(m,T,x,b),b!==null&&t.update(b,i.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(L,D,P,V){h();let N=V.attributes,z=P.getAttributes(),W=D.defaultAttributeValues;for(let Q in z){let H=z[Q];if(H.location>=0){let U=N[Q];if(U===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(U=L.instanceColor)),U!==void 0){let G=U.normalized,st=U.itemSize,lt=t.get(U);if(lt===void 0)continue;let rt=lt.buffer,X=lt.type,tt=lt.bytesPerElement,ht=X===i.INT||X===i.UNSIGNED_INT||U.gpuType===Al;if(U.isInterleavedBufferAttribute){let ut=U.data,bt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,dt=U.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Tt=0;Tt<H.locationSize;Tt++)f(H.location+Tt,ut.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Tt=0;Tt<H.locationSize;Tt++)u(H.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Tt=0;Tt<H.locationSize;Tt++)p(H.location+Tt,st/H.locationSize,X,G,bt*tt,(dt+st/H.locationSize*Tt)*tt,ht)}else{if(U.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)f(H.location+ut,U.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ut=0;ut<H.locationSize;ut++)u(H.location+ut);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut,st/H.locationSize,X,G,st*tt,st/H.locationSize*ut*tt,ht)}}else if(W!==void 0){let G=W[Q];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(H.location,G);break;case 3:i.vertexAttrib3fv(H.location,G);break;case 4:i.vertexAttrib4fv(H.location,G);break;default:i.vertexAttrib1fv(H.location,G)}}}}d()})(m,_,x,T),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))},reset:g,resetDefaultState:v,dispose:function(){g();for(let m in n){let _=n[m];for(let x in _){let T=_[x];for(let b in T){let M=T[b];for(let E in M)l(M[E].object),delete M[E];delete T[b]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let x in _){let T=_[x];for(let b in T){let M=T[b];for(let E in M)l(M[E].object),delete M[E];delete T[b]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let x=n[_],T=m.isInstancedMesh===!0?m.id:0,b=x[T];if(b!==void 0){for(let M in b){let E=b[M];for(let L in E)l(E[L].object),delete E[L];delete b[M]}delete x[T],Object.keys(x).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let x=n[_];for(let T in x){let b=x[T];if(b[m.id]===void 0)continue;let M=b[m.id];for(let E in M)l(M[E].object),delete M[E];delete b[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function mg(i,t,e){let n;this.setMode=function(r){n=r},this.render=function(r,s){i.drawArrays(n,r,s),e.update(s,n,1)},this.renderInstances=function(r,s,a){a!==0&&(i.drawArraysInstanced(n,r,s,a),e.update(s,n,a))},this.renderMultiDraw=function(r,s,a){if(a===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,s,0,a);let o=0;for(let l=0;l<a;l++)o+=s[l];e.update(o,n,1)}}function gg(i,t,e,n){let r;function s(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);o!==a&&(It("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&l===!1;return e.reversedDepthBuffer===!0&&l===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&l===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(h){return h===Vn||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==vn&&h!==Hn&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function vg(i){let t=this,e=null,n=0,r=!1,s=!1,a=new un,o=new Bt,l={value:null,needsUpdate:!1};function c(h,u,f,d){let p=h!==null?h.length:0,g=null;if(p!==0){if(g=l.value,d!==!0||g===null){let v=f+4*p,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<v)&&(g=new Float32Array(v));for(let _=0,x=f;_!==p;++_,x+=4)a.copy(h[_]).applyMatrix4(m,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||r;return r=u,n=h.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){let d=h.clippingPlanes,p=h.clipIntersection,g=h.clipShadows,v=i.get(h);if(!r||d===null||d.length===0||s&&!g)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let m=s?0:n,_=4*m,x=v.clippingState||null;l.value=x,x=c(d,u,_,f);for(let T=0;T!==_;++T)x[T]=e[T];v.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=m}}}yd.set(-1,0,0,0,1,0,0,0,1);var ms=class extends Fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Hr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fn(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Ai});s.uniforms.tEquirect.value=e;let a=new ue(r,s),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=nn),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}};var _g=new A,xg=new Dt,Ja=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new ue(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=_g}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(xg));let v=new dr(n,r,h);return v.position.copy(o),v.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(256,_c(t))}_fromTexture(t,e){t.mapping===os||t.mapping===mr?this._setSize(t.image.length===0?256:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),n=Math.log2(t)-3;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===os||t.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yg(),this._integrationMaterial=Mg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/16);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-3)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Qu(i,t,e){return new ms(i,{minFilter:ci,generateMipmaps:t,type:_n,colorSpace:us,depthBuffer:e})}function gs(i,t,e){return new mn({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Be,blending:Ai,depthTest:!1,depthWrite:!1})}function yg(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mg(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sg(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function td(){return gs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ed(){return gs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bg(i){let t=new WeakMap,e=new WeakMap,n=null;function r(o,l){return l===za?o.mapping=os:l===ka&&(o.mapping=mr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===za||h===ka,f=h===os||h===mr;if(u||f){let d=e.get(c),p=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return n===null&&(n=new Ja(i)),d=u?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),d.texture;if(d!==void 0)return d.texture;{let g=c.image;return u&&g&&g.height>0||f&&g&&(function(v){let m=0,_=6;for(let x=0;x<_;x++)v[x]!==void 0&&m++;return m===_})(g)?(n===null&&(n=new Ja(i)),d=u?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),c.addEventListener("dispose",a),d.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===za||h===ka){if(t.has(c))return r(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new ms(u.height);return f.fromEquirectangularTexture(i,c),t.set(c,f),c.addEventListener("dispose",s),r(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ir("WebGLRenderer: "+n+" extension not supported."),r}}}function Tg(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(h=>delete r[h]);function o(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let f in h.attributes)t.remove(h.attributes[f]);h.removeEventListener("dispose",o),delete r[h.id],a.unregister(h);let u=s.get(h);u&&(t.remove(u),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,d=0;if(f===void 0)return;let p=u!==null?u.array.length:f.array.length/3-1,g=new(f.count>=65535?kr:zr)(6*Math.ceil(p/3),1),v=g.array;if(u!==null){let _=u.array;d=u.version;for(let x=0,T=0;x<p;x+=3){let b=_[x+0],M=_[x+1],E=_[x+2];v[T++]=b,v[T++]=M,v[T++]=M,v[T++]=E,v[T++]=E,v[T++]=b}}else{d=f.version;for(let _=0,x=0;_<p;_+=3){let T=_+0,b=_+1,M=_+2;v[x++]=T,v[x++]=b,v[x++]=b,v[x++]=M,v[x++]=M,v[x++]=T}}g.version=d;let m=s.get(h);m&&t.remove(m),s.set(h,g)}return{get:function(h,u){return r[u.id]!==void 0||(u.addEventListener("dispose",o),r[u.id]=new WeakRef(u),a.register(u,u.id,u),e.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)t.update(u[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=s.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)},dispose:function(){for(let h in r){let u=r[h].deref();u!==void 0&&l(u)}}}}function Eg(i,t,e){let n,r,s;this.setMode=function(a){n=a},this.setIndex=function(a){r=a.type,s=a.bytesPerElement},this.render=function(a,o){i.drawElements(n,o,r,a*s),e.update(o,n,1)},this.renderInstances=function(a,o,l){l!==0&&(i.drawElementsInstanced(n,o,r,a*s,l),e.update(o,n,l))},this.renderMultiDraw=function(a,o,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,a,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];e.update(c,n,1)}}function Ag(i){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,r){switch(t.calls++,n){case i.TRIANGLES:t.triangles+=r*(e/3);break;case i.LINES:t.lines+=r*(e/2);break;case i.LINE_STRIP:t.lines+=r*(e-1);break;case i.LINE_LOOP:t.lines+=r*e;break;case i.POINTS:t.points+=r*e;break;default:Ut("WebGLInfo: Unknown draw mode:",n)}}}}function Rg(i,t,e){let n=new WeakMap,r=new ee;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],_=0;f===!0&&(_=1),d===!0&&(_=2),p===!0&&(_=3);let x=a.attributes.position.count*_,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*T*4*h),M=new Or(b,x,T,h);M.type=Hn,M.needsUpdate=!0;let E=4*_;for(let L=0;L<h;L++){let D=g[L],P=v[L],V=m[L],N=x*T*4*L;for(let z=0;z<D.count;z++){let W=z*E;f===!0&&(r.fromBufferAttribute(D,z),b[N+W+0]=r.x,b[N+W+1]=r.y,b[N+W+2]=r.z,b[N+W+3]=0),d===!0&&(r.fromBufferAttribute(P,z),b[N+W+4]=r.x,b[N+W+5]=r.y,b[N+W+6]=r.z,b[N+W+7]=0),p===!0&&(r.fromBufferAttribute(V,z),b[N+W+8]=r.x,b[N+W+9]=r.y,b[N+W+10]=r.z,b[N+W+11]=V.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new ot(x,T)},n.set(a,u),a.addEventListener("dispose",function L(){M.dispose(),n.delete(a),a.removeEventListener("dispose",L)})}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let f=0;for(let p=0;p<l.length;p++)f+=l[p];let d=a.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",d),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function Cg(i,t,e,n,r){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var Pg={[Ml]:"LINEAR_TONE_MAPPING",[Sl]:"REINHARD_TONE_MAPPING",[bl]:"CINEON_TONE_MAPPING",[as]:"ACES_FILMIC_TONE_MAPPING",[Tl]:"AGX_TONE_MAPPING",[El]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function Ig(i,t,e,n,r,s){let a=new Fe(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ne;h.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let u=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ue(h,u),d=new ur(-1,1,1,-1,0,1),p,g=null,v=null,m=!1,_=null,x=[],T=!1;this.setSize=function(b,M){a.setSize(b,M),o!==null&&o.setSize(b,M),l!==null&&l.setSize(b,M);for(let E=0;E<x.length;E++){let L=x[E];L.setSize&&L.setSize(b,M)}},this.setEffects=function(b){x=b,T=x.length>0&&x[0].isRenderPass===!0;let M=a.width,E=a.height;x.length>0&&o===null&&(o=new Fe(M,E,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new Fe(M,E,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let L=r===!0&&x.some(D=>D.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Tn(M,E),s===!0&&(c.format=ui,c.type=Ri)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let D=0;D<x.length;D++){let P=x[D];P.setSize&&P.setSize(M,E),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,M){if(m||b.toneMapping===gn&&x.length===0)return!1;if(_=M,M!==null){let E=M.width,L=M.height;a.width===E&&a.height===L||this.setSize(E,L)}return T===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=gn,!0},this.hasRenderPass=function(){return T},this.end=function(b,M){b.toneMapping=p,m=!0;let E=a,L=o;for(let D=0;D<x.length;D++){let P=x[D];P.enabled!==!1&&(P.render(b,L,E,M),P.needsSwap!==!1&&(E=L,L=L===o?l:o))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,u.defines={},$t.getTransfer(g)===re&&(u.defines.SRGB_TRANSFER="");let D=Pg[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(_),b.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Md=new Ue,Sd=new Tn(1,1),bd=new Vr(1),wd=new Or,Td=new ea,Ed=new Hr,nd=[],id=[],rd=new Float32Array(16),sd=new Float32Array(9),ad=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=nd[r];if(s===void 0&&(s=new Float32Array(r),nd[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qa(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),we(e,n)}}function Fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),we(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;rd.set(n),i.uniformMatrix4fv(this.addr,!1,rd),we(e,n)}}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function Vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function to(i){return i.version===0&&(i.compareFunction=pc,i.needsUpdate=!0),i}function qg(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),s=this.type===i.SAMPLER_2D_SHADOW?to(Sd):Md,e.setTexture2D(t||s,r)}function Yg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Td,r)}function $g(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),s=this.type===i.SAMPLER_CUBE_SHADOW?to(bd):Ed,e.setTextureCube(t||s,r)}function Zg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||wd,r)}function Jg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return Og;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return kg;case 35668:case 35672:return Gg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}function Kg(i,t){i.uniform1fv(this.addr,t)}function Qg(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rv(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sv(i,t){i.uniform1iv(this.addr,t)}function av(i,t){i.uniform2iv(this.addr,t)}function ov(i,t){i.uniform3iv(this.addr,t)}function lv(i,t){i.uniform4iv(this.addr,t)}function cv(i,t){i.uniform1uiv(this.addr,t)}function hv(i,t){i.uniform2uiv(this.addr,t)}function uv(i,t){i.uniform3uiv(this.addr,t)}function dv(i,t){i.uniform4uiv(this.addr,t)}function pv(i,t,e){let n=this.cache,r=t.length,s=Qa(e,r),a;be(n,s)||(i.uniform1iv(this.addr,s),we(n,s)),a=this.type===i.SAMPLER_2D_SHADOW?to(Sd):Md;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function fv(i,t,e){let n=this.cache,r=t.length,s=Qa(e,r);be(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Td,s[a])}function mv(i,t,e){let n=this.cache,r=t.length,s=Qa(e,r),a;be(n,s)||(i.uniform1iv(this.addr,s),we(n,s)),a=this.type===i.SAMPLER_CUBE_SHADOW?to(bd):Ed;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function gv(i,t,e){let n=this.cache,r=t.length,s=Qa(e,r);be(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||wd,s[a])}function vv(i){switch(i){case 5126:return Kg;case 35664:return Qg;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return rv;case 5124:case 35670:return sv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}},Lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vv(e.type)}},Dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function _v(i,t,e){let n=i.name,r=n.length;for(Cc.lastIndex=0;;){let s=Cc.exec(n),a=Cc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){od(e,c===void 0?new Ic(o,i,t):new Lc(o,i,t));break}{let h=e.map[o];h===void 0&&(h=new Dc(o),od(e,h)),e=h}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);_v(o,t.getUniformLocation(e,o.name),this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xv=0;function yv(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cd=new Bt;function Mv(i){$t._getMatrix(cd,$t.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case hc:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+yv(i.getShaderSource(t),a)}return r}function Sv(i,t){let e=Mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bv={[Ml]:"Linear",[Sl]:"Reinhard",[bl]:"Cineon",[as]:"ACESFilmic",[Tl]:"AgX",[El]:"Neutral",[wl]:"Custom"};function wv(i,t){let e=bv[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Za=new A;function Tv(){return $t.getLuminanceCoefficients(Za),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Za.x.toFixed(4)}, ${Za.y.toFixed(4)}, ${Za.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function Av(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fs(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(Cv,Pv)}function Pv(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nc(e)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(i){return i.replace(Iv,Lv)}function Lv(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Dv={[rs]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Nv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uv={[mr]:"ENVMAP_MODE_REFRACTION"};function Ov(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fv={[Mu]:"ENVMAP_BLENDING_MULTIPLY",[Su]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};function Bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fv[i.combine]||"ENVMAP_BLENDING_NONE"}function zv(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ov(e),u=Bv(e),f=Ev(e),d=Av(s),p=r.createProgram(),g,v,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fs).join(`
`),g.length>0&&(g+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fs).join(`
`),v.length>0&&(v+=`
`)):(g=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),v=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==gn?wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Sv("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),a=Nc(a),a=ud(a,e),a=dd(a,e),o=Nc(o),o=ud(o,e),o=dd(o,e),a=pd(a),o=pd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,v=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=m+g+a,x=m+v+o,T=ld(r,r.VERTEX_SHADER,_),b=ld(r,r.FRAGMENT_SHADER,x);function M(P){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(p)||"",N=r.getShaderInfoLog(T)||"",z=r.getShaderInfoLog(b)||"",W=V.trim(),Q=N.trim(),H=z.trim(),U=!0,G=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,T,b);else{let st=hd(r,T,"vertex"),lt=hd(r,b,"fragment");Ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+st+`
`+lt)}else W!==""?It("WebGLProgram: Program Info Log:",W):Q!==""&&H!==""||(G=!1);G&&(P.diagnostics={runnable:U,programLog:W,vertexShader:{log:Q,prefix:g},fragmentShader:{log:H,prefix:v}})}r.deleteShader(T),r.deleteShader(b),E=new vr(r,p),L=Rv(r,p)}let E,L;r.attachShader(p,T),r.attachShader(p,b),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return E===void 0&&M(this),E},this.getAttributes=function(){return L===void 0&&M(this),L};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(p,37297)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=b,this}var kv=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oc(t),e.set(t,n)),n}},Oc=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};function Gv(i){return i===Ci||i===qa||i===Ya}function Hv(i,t,e,n,r,s){let a=new Fr,o=new Uc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,g,v,m,_,x){let T=m.fog,b=_.geometry,M=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?m.environment:null,E=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,L=t.get(p.envMap||M,E),D=f[p.type],P=n.precision;p.precision!==null&&(P=n.getMaxPrecision(p.precision),P!==p.precision&&It("WebGLProgram.getParameters:",p.precision,"not supported, using",P,"instead."));let V=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,N=V!==void 0?V.length:0,z,W,Q,H,U=0;if(b.morphAttributes.position!==void 0&&(U=1),b.morphAttributes.normal!==void 0&&(U=2),b.morphAttributes.color!==void 0&&(U=3),D){let le=Rn[D];z=le.vertexShader,W=le.fragmentShader}else{z=p.vertexShader,W=p.fragmentShader;let le=o.getVertexShaderStage(p),Se=o.getFragmentShaderStage(p);o.update(p,le,Se),Q=le.id,H=Se.id}let G=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),lt=_.isInstancedMesh===!0,rt=_.isBatchedMesh===!0,X=!!p.map,tt=!!p.matcap,ht=!!L,ut=ht&&L.isPMREMTexture===!0,bt=!!p.aoMap,dt=!!p.lightMap,Tt=!!p.bumpMap&&p.wireframe===!1,Ct=!!p.normalMap,Nt=!!p.displacementMap,et=!!p.emissiveMap,ct=!!p.metalnessMap,C=!!p.roughnessMap,$=p.anisotropy>0,S=p.clearcoat>0,y=p.diffuseRoughness>0,R=p.dispersion>0,k=p.retroreflectivity>0,B=p.iridescence>0,j=p.sheen>0,J=p.transmission>0,I=$&&!!p.anisotropyMap,K=S&&!!p.clearcoatMap,pt=S&&!!p.clearcoatNormalMap,vt=S&&!!p.clearcoatRoughnessMap,nt=y&&!!p.diffuseRoughnessMap,Ft=B&&!!p.iridescenceMap,_t=B&&!!p.iridescenceThicknessMap,St=j&&!!p.sheenColorMap,Kt=j&&!!p.sheenRoughnessMap,Xt=!!p.specularMap,ft=!!p.specularColorMap,At=!!p.specularIntensityMap,zt=J&&!!p.transmissionMap,se=J&&!!p.thicknessMap,Qt=!!p.gradientMap,ie=!!p.alphaMap,ae=p.alphaTest>0,it=!!p.alphaHash,xt=!!p.extensions,Rt=gn;p.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(Rt=i.toneMapping));let me=ut?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,xe={shaderID:D,shaderType:p.type,shaderName:p.name,vertexShader:z,fragmentShader:W,defines:p.defines,customVertexShaderID:Q,customFragmentShaderID:H,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:P,batching:rt,batchingColor:rt&&_._colorsTexture!==null,instancing:lt,instancingColor:lt&&_.instanceColor!==null,instancingMorph:lt&&_.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:X,matcap:tt,envMap:ht,envMapMode:ht&&L.mapping,envMapPMREM:ut,envMapMaxLod:ut?me.length-1:null,envMapSize:ut?me[0].width:null,aoMap:bt,lightMap:dt,bumpMap:Tt,normalMap:Ct,displacementMap:Nt,emissiveMap:et,normalMapObjectSpace:Ct&&p.normalMapType===Du,normalMapTangentSpace:Ct&&p.normalMapType===cc,packedNormalMap:Ct&&p.normalMapType===cc&&Gv(p.normalMap.format),metalnessMap:ct,roughnessMap:C,anisotropy:$,anisotropyMap:I,clearcoat:S,clearcoatMap:K,clearcoatNormalMap:pt,clearcoatRoughnessMap:vt,diffuseRoughness:y,diffuseRoughnessMap:nt,dispersion:R,retroreflection:k,iridescence:B,iridescenceMap:Ft,iridescenceThicknessMap:_t,sheen:j,sheenColorMap:St,sheenRoughnessMap:Kt,specularMap:Xt,specularColorMap:ft,specularIntensityMap:At,transmission:J,transmissionMap:zt,thicknessMap:se,gradientMap:Qt,opaque:p.transparent===!1&&p.blending===ss&&p.alphaToCoverage===!1,alphaMap:ie,alphaTest:ae,alphaHash:it,combine:p.combine,mapUv:X&&d(p.map.channel),aoMapUv:bt&&d(p.aoMap.channel),lightMapUv:dt&&d(p.lightMap.channel),bumpMapUv:Tt&&d(p.bumpMap.channel),normalMapUv:Ct&&d(p.normalMap.channel),displacementMapUv:Nt&&d(p.displacementMap.channel),emissiveMapUv:et&&d(p.emissiveMap.channel),metalnessMapUv:ct&&d(p.metalnessMap.channel),roughnessMapUv:C&&d(p.roughnessMap.channel),anisotropyMapUv:I&&d(p.anisotropyMap.channel),clearcoatMapUv:K&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:pt&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Ft&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&d(p.sheenRoughnessMap.channel),specularMapUv:Xt&&d(p.specularMap.channel),specularColorMapUv:ft&&d(p.specularColorMap.channel),specularIntensityMapUv:At&&d(p.specularIntensityMap.channel),transmissionMapUv:zt&&d(p.transmissionMap.channel),thicknessMapUv:se&&d(p.thicknessMap.channel),alphaMapUv:ie&&d(p.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Ct||$),vertexNormals:!!b.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&(X||ie),fog:!!T,useFog:p.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||b.attributes.normal===void 0&&Ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:U,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:x.filter(le=>le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:X&&p.map.isVideoTexture===!0&&$t.getTransfer(p.map.colorSpace)===re,decodeVideoTextureEmissive:et&&p.emissiveMap.isVideoTexture===!0&&$t.getTransfer(p.emissiveMap.colorSpace)===re,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===je,flipSided:p.side===Be,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:xt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&p.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe},getProgramCacheKey:function(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let v in p.defines)g.push(v),g.push(p.defines[v]);return p.isRawShaderMaterial===!1&&((function(v,m){v.push(m.precision),v.push(m.outputColorSpace),v.push(m.envMapMode),v.push(m.envMapPMREM),v.push(m.envMapMaxLod),v.push(m.envMapSize),v.push(m.mapUv),v.push(m.alphaMapUv),v.push(m.lightMapUv),v.push(m.aoMapUv),v.push(m.bumpMapUv),v.push(m.normalMapUv),v.push(m.displacementMapUv),v.push(m.emissiveMapUv),v.push(m.metalnessMapUv),v.push(m.roughnessMapUv),v.push(m.anisotropyMapUv),v.push(m.clearcoatMapUv),v.push(m.clearcoatNormalMapUv),v.push(m.clearcoatRoughnessMapUv),v.push(m.diffuseRoughnessMapUv),v.push(m.iridescenceMapUv),v.push(m.iridescenceThicknessMapUv),v.push(m.sheenColorMapUv),v.push(m.sheenRoughnessMapUv),v.push(m.specularMapUv),v.push(m.specularColorMapUv),v.push(m.specularIntensityMapUv),v.push(m.transmissionMapUv),v.push(m.thicknessMapUv),v.push(m.combine),v.push(m.fogExp2),v.push(m.sizeAttenuation),v.push(m.morphTargetsCount),v.push(m.numSunLights),v.push(m.numDirLights),v.push(m.numPointLights),v.push(m.numSpotLights),v.push(m.numSpotLightMaps),v.push(m.numHemiLights),v.push(m.numRectAreaLights),v.push(m.numSunLightShadows),v.push(m.numDirLightShadows),v.push(m.numPointLightShadows),v.push(m.numSpotLightShadows),v.push(m.numSpotLightShadowsWithMaps),v.push(m.numLightProbes),v.push(m.numLightProbeGrids),v.push(m.shadowMapType),v.push(m.toneMapping),v.push(m.numClippingPlanes),v.push(m.numClipIntersection),v.push(m.depthPacking)})(g,p),(function(v,m){a.disableAll(),m.instancing&&a.enable(0),m.instancingColor&&a.enable(1),m.instancingMorph&&a.enable(2),m.matcap&&a.enable(3),m.envMap&&a.enable(4),m.normalMapObjectSpace&&a.enable(5),m.normalMapTangentSpace&&a.enable(6),m.clearcoat&&a.enable(7),m.iridescence&&a.enable(8),m.alphaTest&&a.enable(9),m.vertexColors&&a.enable(10),m.vertexAlphas&&a.enable(11),m.vertexUv1s&&a.enable(12),m.vertexUv2s&&a.enable(13),m.vertexUv3s&&a.enable(14),m.vertexTangents&&a.enable(15),m.anisotropy&&a.enable(16),m.alphaHash&&a.enable(17),m.batching&&a.enable(18),m.dispersion&&a.enable(19),m.retroreflection&&a.enable(24),m.diffuseRoughness&&a.enable(25),m.batchingColor&&a.enable(20),m.gradientMap&&a.enable(21),m.packedNormalMap&&a.enable(22),m.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reversedDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),m.numLightProbeGrids>0&&a.enable(22),m.hasPositionAttribute&&a.enable(23),v.push(a.mask)})(g,p),g.push(i.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()},getUniforms:function(p){let g=f[p.type],v;if(g){let m=Rn[g];v=Zu.clone(m.uniforms)}else v=p.uniforms;return v},acquireProgram:function(p,g){let v=h.get(g);return v!==void 0?++v.usedTimes:(v=new zv(i,g,p,r),c.push(v),h.set(g,v)),v},releaseProgram:function(p){if(--p.usedTimes===0){let g=c.indexOf(p);c[g]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function Vv(){let i=new WeakMap;return{has:function(t){return i.has(t)},get:function(t){let e=i.get(t);return e===void 0&&(e={},i.set(t,e)),e},remove:function(t){i.delete(t)},update:function(t,e,n){i.get(t)[e]=n},dispose:function(){i=new WeakMap}}}function Wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],r=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,f){let d=i[t];return d===void 0?(d={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:f},i[t]=d):(d.id=o.id,d.object=o,d.geometry=l,d.material=c,d.materialVariant=s(o),d.groupOrder=h,d.renderOrder=o.renderOrder,d.z=u,d.group=f),t++,d}return{opaque:e,transmissive:n,transparent:r,init:function(){t=0,e.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,f,d){d.reversedDepth===!0&&(u=-u);let p=a(o,l,c,h,u,f);c.transmission>0?n.push(p):c.transparent===!0?r.push(p):e.push(p)},unshift:function(o,l,c,h,u,f){let d=a(o,l,c,h,u,f);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):e.unshift(d)},finish:function(){for(let o=t,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Wv),n.length>1&&n.sort(l||md),r.length>1&&r.sort(l||md)}}}function Xv(){let i=new WeakMap;return{get:function(t,e){let n=i.get(t),r;return n===void 0?(r=new gd,i.set(t,[r])):e>=n.length?(r=new gd,n.push(r)):r=n[e],r},dispose:function(){i=new WeakMap}}}function jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new Dt};break;case"SpotLight":e={position:new A,direction:new A,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new A,halfWidth:new A,halfHeight:new A}}return i[t.id]=e,e}}}function qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3}}return i[t.id]=e,e}}}var Yv=0;function $v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zv(i){let t=new jv,e=qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new A);let r=new A,s=new Gt,a=new Gt;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,f=0,d=0,p=0,g=0,v=0,m=0,_=0,x=0,T=0,b=0,M=0,E=0,L=0;o.sort($v);for(let P=0,V=o.length;P<V;P++){let N=o[P],z=N.color,W=N.intensity,Q=N.distance,H=null;if(N.shadow&&N.shadow.map&&(H=N.shadow.map.texture.format===Ci?N.shadow.map.texture:N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)l+=z.r*W,c+=z.g*W,h+=z.b*W;else if(N.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(N.sh.coefficients[U],W);L++}else if(N.isSunLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,st=e.get(N);st.shadowIntensity=G.intensity,st.shadowBias=G.bias,st.shadowNormalBias=G.normalBias,st.shadowRadius=G.radius,st.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[f]=st,n.sunShadowMap[f]=H;let lt=G.getViewportCount();for(let rt=0;rt<lt;rt++)n.sunShadowMatrix[d+rt]=G.getMatrix(rt),n.sunShadowCascade[d+rt]=G._cascadeData[rt];d+=lt,f++}n.sun[u]=U,u++}else if(N.isDirectionalLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,st=e.get(N);st.shadowIntensity=G.intensity,st.shadowBias=G.bias,st.shadowNormalBias=G.normalBias,st.shadowRadius=G.radius,st.shadowMapSize=G.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=N.shadow.matrix,x++}n.directional[p]=U,p++}else if(N.isSpotLight){let U=t.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(z).multiplyScalar(W),U.distance=Q,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,n.spot[v]=U;let G=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,G.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[v]=G.matrix,N.castShadow){let st=e.get(N);st.shadowIntensity=G.intensity,st.shadowBias=G.bias,st.shadowNormalBias=G.normalBias,st.shadowRadius=G.radius,st.shadowMapSize=G.mapSize,n.spotShadow[v]=st,n.spotShadowMap[v]=H,b++}v++}else if(N.isRectAreaLight){let U=t.get(N);U.color.copy(z).multiplyScalar(W),U.halfWidth.set(.5*N.width,0,0),U.halfHeight.set(0,.5*N.height,0),n.rectArea[m]=U,m++}else if(N.isPointLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let G=N.shadow,st=e.get(N);st.shadowIntensity=G.intensity,st.shadowBias=G.bias,st.shadowNormalBias=G.normalBias,st.shadowRadius=G.radius,st.shadowMapSize=G.mapSize,st.shadowCameraNear=G.camera.near,st.shadowCameraFar=G.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=N.shadow.matrix,T++}n.point[g]=U,g++}else if(N.isHemisphereLight){let U=t.get(N);U.skyColor.copy(N.color).multiplyScalar(W),U.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[_]=U,_++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let D=n.hash;D.sunLength===u&&D.directionalLength===p&&D.pointLength===g&&D.spotLength===v&&D.rectAreaLength===m&&D.hemiLength===_&&D.numSunShadows===f&&D.numDirectionalShadows===x&&D.numPointShadows===T&&D.numSpotShadows===b&&D.numSpotMaps===M&&D.numLightProbes===L||(n.sun.length=u,n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,D.sunLength=u,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=_,D.numSunShadows=f,D.numDirectionalShadows=x,D.numPointShadows=T,D.numSpotShadows=b,D.numSpotMaps=M,D.numLightProbes=L,n.version=Yv++)},setupView:function(o,l){let c=0,h=0,u=0,f=0,d=0,p=0,g=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let _=o[v];if(_.isSunLight){let x=n.sun[c];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),c++}else if(_.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),h++}else if(_.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(.5*_.width,0,0),x.halfHeight.set(0,.5*_.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(_.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),p++}}},state:n}}function vd(i){let t=new Zv(i),e=[],n=[],r=[],s={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){s.camera=a,e.length=0,n.length=0,r.length=0},state:s,setupLights:function(){t.setup(e),r.sort((a,o)=>a.priority-o.priority||a.id-o.id)},setupLightsView:function(a){t.setupView(e,a)},pushLight:function(a){a.isLightProbeGrid?r.push(a):e.push(a)},pushShadow:function(a){n.push(a)}}}function Jv(i){let t=new WeakMap;return{get:function(e,n=0){let r=t.get(e),s;return r===void 0?(s=new vd(i),t.set(e,[s])):n>=r.length?(s=new vd(i),r.push(s)):s=r[n],s},dispose:function(){t=new WeakMap}}}var Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t_=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],e_=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],_d=new Gt,ps=new A,Pc=new A;function n_(i,t,e){let n=new zn,r=new ot,s=new ot,a=new ee,o=new ts,l=new Ta,c={},h=e.maxTextureSize,u={[Gn]:Be,[Be]:Gn,[je]:je},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Kv,fragmentShader:Qv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ne;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ue(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let m=this.type;function _(M,E){let L=t.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Fe(r.x,r.y,{format:Ci,type:_n}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,L,f,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,L,d,g,null)}function x(M,E,L,D){let P=null,V=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(V!==void 0)P=V;else if(P=L.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=P.uuid,z=E.uuid,W=c[N];W===void 0&&(W={},c[N]=W);let Q=W[z];Q===void 0&&(Q=P.clone(),W[z]=Q,E.addEventListener("dispose",b)),P=Q}return P.visible=E.visible,P.wireframe=E.wireframe,P.side=D===pr?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],P.alphaMap=E.alphaMap,P.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,P.map=E.map,P.clipShadows=E.clipShadows,P.clippingPlanes=E.clippingPlanes,P.clipIntersection=E.clipIntersection,P.displacementMap=E.displacementMap,P.displacementScale=E.displacementScale,P.displacementBias=E.displacementBias,P.wireframeLinewidth=E.wireframeLinewidth,P.linewidth=E.linewidth,L.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(i.properties.get(P).light=L),P}function T(M,E,L,D,P,V){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&V===pr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let z=t.update(M),W=M.material;if(Array.isArray(W)){let Q=z.groups;for(let H=0,U=Q.length;H<U;H++){let G=Q[H],st=W[G.materialIndex];if(st&&st.visible){let lt=x(M,st,D,V);M.onBeforeShadow(i,M,E,L,z,lt,G),i.renderBufferDirect(L,null,z,lt,M,G),M.onAfterShadow(i,M,E,L,z,lt,G)}}}else if(W.visible){let Q=x(M,W,D,V);M.onBeforeShadow(i,M,E,L,z,Q,null),i.renderBufferDirect(L,null,z,Q,M,null),M.onAfterShadow(i,M,E,L,z,Q,null)}}let N=M.children;for(let z=0,W=N.length;z<W;z++)T(N[z],E,L,D,P,V)}function b(M){M.target.removeEventListener("dispose",b);for(let E in c){let L=c[E],D=M.target.uuid;D in L&&(L[D].dispose(),delete L[D])}}this.render=function(M,E,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===tu&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ai),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=m!==this.type;z&&E.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Q=>Q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Q=M.length;W<Q;W++){let H=M[W],U=H.shadow;if(U===void 0){It("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let G=U.getFrameExtents();r.multiply(G),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/G.y),r.y=s.y*G.y,U.mapSize.y=s.y));let st=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=st,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===pr){if(H.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Fe(r.x,r.y,{format:Ci,type:_n,minFilter:nn,magFilter:nn,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new Tn(r.x,r.y,Hn),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=gr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=li,U.map.depthTexture.magFilter=li}else H.isPointLight?(U.map=new ms(r.x),U.map.depthTexture=new Vr(r.x,hi)):(U.map=new Fe(r.x,r.y),U.map.depthTexture=new Tn(r.x,r.y,hi)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=gr,this.type===rs?(U.map.depthTexture.compareFunction=st?dc:uc,U.map.depthTexture.minFilter=nn,U.map.depthTexture.magFilter=nn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=li,U.map.depthTexture.magFilter=li);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let lt=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,L);let rt=4294967294&U.camera.layers.mask?U.camera.layers:L.layers;for(let X=0;X<lt;X++){let tt=U.getCamera(X);if(H.isPointLight){let ht=U.camera,ut=U.matrix,bt=H.distance||ht.far;bt!==ht.far&&(ht.far=bt,ht.updateProjectionMatrix()),ps.setFromMatrixPosition(H.matrixWorld),ht.position.copy(ps),Pc.copy(ht.position),Pc.add(t_[X]),ht.up.copy(e_[X]),ht.lookAt(Pc),ht.updateMatrixWorld(),ut.makeTranslation(-ps.x,-ps.y,-ps.z),_d.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),U._frustum.setFromProjectionMatrix(_d,ht.coordinateSystem,ht.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,X),i.clear();else{X===0&&(i.setRenderTarget(U.map),i.clear());let ht=U.getViewport(X);a.set(s.x*ht.x,s.y*ht.y,s.x*ht.z,s.y*ht.w),N.viewport(a)}n=U.getFrustum(X),T(E,L,tt,H,rt,this.type)}U.isPointLightShadow!==!0&&this.type===pr&&_(U,L),U.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(D,P,V)}}function i_(i,t){let e=new function(){let C=!1,$=new ee,S=null,y=new ee(0,0,0,0);return{setMask:function(R){S===R||C||(i.colorMask(R,R,R,R),S=R)},setLocked:function(R){C=R},setClear:function(R,k,B,j,J){J===!0&&(R*=j,k*=j,B*=j),$.set(R,k,B,j),y.equals($)===!1&&(i.clearColor(R,k,B,j),y.copy($))},reset:function(){C=!1,S=null,y.set(-1,0,0,0)}}},n=new function(){let C=!1,$=!1,S=null,y=null,R=null;return{setReversed:function(k){if($!==k){let B=t.get("EXT_clip_control");k?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),$=k;let j=R;R=null,this.setClear(j)}},getReversed:function(){return $},setTest:function(k){k?ut(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(k){S===k||C||(i.depthMask(k),S=k)},setFunc:function(k){if($&&(k=Hu[k]),y!==k){switch(k){case fl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case Ba:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}y=k}},setLocked:function(k){C=k},setClear:function(k){R!==k&&(R=k,$&&(k=1-k),i.clearDepth(k))},reset:function(){C=!1,S=null,y=null,R=null,$=!1}}},r=new function(){let C=!1,$=null,S=null,y=null,R=null,k=null,B=null,j=null,J=null;return{setTest:function(I){C||(I?ut(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(I){$===I||C||(i.stencilMask(I),$=I)},setFunc:function(I,K,pt){S===I&&y===K&&R===pt||(i.stencilFunc(I,K,pt),S=I,y=K,R=pt)},setOp:function(I,K,pt){k===I&&B===K&&j===pt||(i.stencilOp(I,K,pt),k=I,B=K,j=pt)},setLocked:function(I){C=I},setClear:function(I){J!==I&&(i.clearStencil(I),J=I)},reset:function(){C=!1,$=null,S=null,y=null,R=null,k=null,B=null,j=null,J=null}}},s={},a=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],f=null,d=!1,p=null,g=null,v=null,m=null,_=null,x=null,T=null,b=new Dt(0,0,0),M=0,E=!1,L=null,D=null,P=null,V=null,N=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=Q>=2);let U=null,G={},st=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),rt=new ee().fromArray(st),X=new ee().fromArray(lt);function tt(C,$,S,y){let R=new Uint8Array(4),k=i.createTexture();i.bindTexture(C,k),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let B=0;B<S;B++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,y,0,i.RGBA,i.UNSIGNED_BYTE,R):i.texImage2D($+B,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,R);return k}let ht={};function ut(C){o[C]!==!0&&(i.enable(C),o[C]=!0)}function bt(C){o[C]!==!1&&(i.disable(C),o[C]=!1)}ht[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ut(i.DEPTH_TEST),n.setFunc(Ba),Nt(!1),et(hl),ut(i.CULL_FACE),Ct(Ai);let dt={[fr]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};dt[ru]=i.MIN,dt[su]=i.MAX;let Tt={[au]:i.ZERO,[ou]:i.ONE,[lu]:i.SRC_COLOR,[hu]:i.SRC_ALPHA,[gu]:i.SRC_ALPHA_SATURATE,[fu]:i.DST_COLOR,[du]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[uu]:i.ONE_MINUS_SRC_ALPHA,[mu]:i.ONE_MINUS_DST_COLOR,[pu]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[yu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(C,$,S,y,R,k,B,j,J,I){if(C!==Ai){if(d===!1&&(ut(i.BLEND),d=!0),C===eu)R=R||$,k=k||S,B=B||y,$===g&&R===_||(i.blendEquationSeparate(dt[$],dt[R]),g=$,_=R),S===v&&y===m&&k===x&&B===T||(i.blendFuncSeparate(Tt[S],Tt[y],Tt[k],Tt[B]),v=S,m=y,x=k,T=B),j.equals(b)!==!1&&J===M||(i.blendColor(j.r,j.g,j.b,J),b.copy(j),M=J),p=C,E=!1;else if(C!==p||I!==E){if(g===fr&&_===fr||(i.blendEquation(i.FUNC_ADD),g=fr,_=fr),I)switch(C){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",C)}else switch(C){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",C)}v=null,m=null,x=null,T=null,b.set(0,0,0),M=0,p=C,E=I}}else d===!0&&(bt(i.BLEND),d=!1)}function Nt(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function et(C){C!==Kh?(ut(i.CULL_FACE),C!==D&&(C===hl?i.cullFace(i.BACK):C===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),D=C}function ct(C,$,S){C?(ut(i.POLYGON_OFFSET_FILL),V===$&&N===S||(V=$,N=S,n.getReversed()&&($=-$,S=-S),i.polygonOffset($,S))):bt(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:r},enable:ut,disable:bt,bindFramebuffer:function(C,$){return c[C]!==$&&(i.bindFramebuffer(C,$),c[C]=$,C===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=$),C===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=$),!0)},drawBuffers:function(C,$){let S=u,y=!1;if(C){S=h.get($),S===void 0&&(S=[],h.set($,S));let R=C.textures;if(S.length!==R.length||S[0]!==i.COLOR_ATTACHMENT0){for(let k=0,B=R.length;k<B;k++)S[k]=i.COLOR_ATTACHMENT0+k;S.length=R.length,y=!0}}else S[0]!==i.BACK&&(S[0]=i.BACK,y=!0);y&&i.drawBuffers(S)},useProgram:function(C){return f!==C&&(i.useProgram(C),f=C,!0)},setBlending:Ct,setMaterial:function(C,$){C.side===je?bt(i.CULL_FACE):ut(i.CULL_FACE);let S=C.side===Be;$&&(S=!S),Nt(S),C.blending===ss&&C.transparent===!1?Ct(Ai):Ct(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),n.setFunc(C.depthFunc),n.setTest(C.depthTest),n.setMask(C.depthWrite),e.setMask(C.colorWrite);let y=C.stencilWrite;r.setTest(y),y&&(r.setMask(C.stencilWriteMask),r.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),r.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ct(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Nt,setCullFace:et,setLineWidth:function(C){C!==P&&(W&&i.lineWidth(C),P=C)},setPolygonOffset:ct,setScissorTest:function(C){C?ut(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=i.TEXTURE0+z-1),U!==C&&(i.activeTexture(C),U=C)},bindTexture:function(C,$,S){S===void 0&&(S=U===null?i.TEXTURE0+z-1:U);let y=G[S];y===void 0&&(y={type:void 0,texture:void 0},G[S]=y),y.type===C&&y.texture===$||(U!==S&&(i.activeTexture(S),U=S),i.bindTexture(C,$||ht[C]),y.type=C,y.texture=$)},unbindTexture:function(){let C=G[U];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}},pixelStorei:function(C,$){l[C]!==$&&(i.pixelStorei(C,$),l[C]=$)},getParameter:function(C){return l[C]!==void 0?l[C]:i.getParameter(C)},updateUBOMapping:function(C,$){let S=a.get($);S===void 0&&(S=new WeakMap,a.set($,S));let y=S.get(C);y===void 0&&(y=i.getUniformBlockIndex($,C.name),i.uniformBlockBinding($,y,y),S.set(C,y))},uniformBlockBinding:function(C,$,S){let y=a.get($).get(C);s[y]!==S&&(i.bindBufferBase(i.UNIFORM_BUFFER,y,S),s[y]=S)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(C){Ut("WebGLState:",C)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(C){Ut("WebGLState:",C)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}},scissor:function(C){rt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),rt.copy(C))},viewport:function(C){X.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),X.copy(C))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},U=null,G={},c={},s={},h=new WeakMap,u=[],f=null,d=!1,p=null,g=null,v=null,m=null,_=null,x=null,T=null,b=new Dt(0,0,0),M=0,E=!1,L=null,D=null,P=null,V=null,N=null,rt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),e.reset(),n.reset(),r.reset()}}}function r_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(S=>p.delete(S)),v=!1;try{v=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,y){return v?new OffscreenCanvas(S,y):Ur("canvas")}function _(S,y,R){let k=1,B=$(S);if((B.width>R||B.height>R)&&(k=R/Math.max(B.width,B.height)),k<1){if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let j=Math.floor(k*B.width),J=Math.floor(k*B.height);f===void 0&&(f=m(j,J));let I=y?m(j,J):f;return I.width=j,I.height=J,I.getContext("2d").drawImage(S,0,0,j,J),It("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+j+"x"+J+")."),I}return"data"in S&&It("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),S}return S}function x(S){return S.generateMipmaps}function T(S){i.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(S,y,R,k,B,j=!1){if(S!==null){if(i[S]!==void 0)return i[S];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let J;k&&(J=t.get("EXT_texture_norm16"),J||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=y;if(y===i.RED&&(R===i.FLOAT&&(I=i.R32F),R===i.HALF_FLOAT&&(I=i.R16F),R===i.UNSIGNED_BYTE&&(I=i.R8),R===i.UNSIGNED_SHORT&&J&&(I=J.R16_EXT),R===i.SHORT&&J&&(I=J.R16_SNORM_EXT)),y===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(I=i.R8UI),R===i.UNSIGNED_SHORT&&(I=i.R16UI),R===i.UNSIGNED_INT&&(I=i.R32UI),R===i.BYTE&&(I=i.R8I),R===i.SHORT&&(I=i.R16I),R===i.INT&&(I=i.R32I)),y===i.RG&&(R===i.FLOAT&&(I=i.RG32F),R===i.HALF_FLOAT&&(I=i.RG16F),R===i.UNSIGNED_BYTE&&(I=i.RG8),R===i.UNSIGNED_SHORT&&J&&(I=J.RG16_EXT),R===i.SHORT&&J&&(I=J.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(I=i.RG8UI),R===i.UNSIGNED_SHORT&&(I=i.RG16UI),R===i.UNSIGNED_INT&&(I=i.RG32UI),R===i.BYTE&&(I=i.RG8I),R===i.SHORT&&(I=i.RG16I),R===i.INT&&(I=i.RG32I)),y===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(I=i.RGB8UI),R===i.UNSIGNED_SHORT&&(I=i.RGB16UI),R===i.UNSIGNED_INT&&(I=i.RGB32UI),R===i.BYTE&&(I=i.RGB8I),R===i.SHORT&&(I=i.RGB16I),R===i.INT&&(I=i.RGB32I)),y===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),R===i.UNSIGNED_INT&&(I=i.RGBA32UI),R===i.BYTE&&(I=i.RGBA8I),R===i.SHORT&&(I=i.RGBA16I),R===i.INT&&(I=i.RGBA32I)),y===i.RGB&&(R===i.UNSIGNED_SHORT&&J&&(I=J.RGB16_EXT),R===i.SHORT&&J&&(I=J.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),y===i.RGBA){let K=j?hc:$t.getTransfer(B);R===i.FLOAT&&(I=i.RGBA32F),R===i.HALF_FLOAT&&(I=i.RGBA16F),R===i.UNSIGNED_BYTE&&(I=K===re?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&J&&(I=J.RGBA16_EXT),R===i.SHORT&&J&&(I=J.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return I!==i.R16F&&I!==i.R32F&&I!==i.RG16F&&I!==i.RG32F&&I!==i.RGBA16F&&I!==i.RGBA32F||t.get("EXT_color_buffer_float"),I}function E(S,y){let R;return S?y===null||y===hi||y===Ri?R=i.DEPTH24_STENCIL8:y===Hn?R=i.DEPTH32F_STENCIL8:y===hs&&(R=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hi||y===Ri?R=i.DEPTH_COMPONENT24:y===Hn?R=i.DEPTH_COMPONENT32F:y===hs&&(R=i.DEPTH_COMPONENT16),R}function L(S,y){return x(S)===!0||S.isFramebufferTexture&&S.minFilter!==li&&S.minFilter!==nn?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function D(S){let y=new WeakRef(S);n.get(S).__ref=y,p.add(y),g.register(S,y,y)}function P(S){let y=n.get(S).__ref;y!==void 0&&(p.delete(y),g.unregister(y))}function V(S){z(S.target)}function N(S){W(S.target)}function z(S){S.removeEventListener("dispose",V),P(S),(function(y){let R=n.get(y);if(R.__webglInit===void 0)return;let k=y.source,B=d.get(k);if(B){let j=B[R.__cacheKey];j.usedTimes--,j.usedTimes===0&&Q(y),Object.keys(B).length===0&&d.delete(k)}n.remove(y)})(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function W(S){S.removeEventListener("dispose",N),P(S),(function(y){let R=n.get(y);R.__depthDisposeCallback&&R.__depthDisposeCallback();let k=y.depthTexture;if(k&&k.renderTarget===y&&z(k),y.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let J=0;J<R.__webglFramebuffer[j].length;J++)i.deleteFramebuffer(R.__webglFramebuffer[j][J]);else i.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)i.deleteFramebuffer(R.__webglFramebuffer[j]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let B=y.textures;for(let j=0,J=B.length;j<J;j++){let I=n.get(B[j]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(B[j])}n.remove(y)})(S)}function Q(S){let y=n.get(S);i.deleteTexture(y.__webglTexture);let R=S.source;delete d.get(R)[y.__cacheKey],a.memory.textures--}let H=0;function U(S,y){let R=n.get(S);if(S.isVideoTexture&&(function(k){let B=a.render.frame;h.get(k)!==B&&(h.set(k,B),k.update())})(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&R.__version!==S.version){let k=S.image;if(k===null)It("WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void ut(R,S,y);It("WebGLRenderer: Texture marked for update but image is incomplete")}}else S.isExternalTexture&&(R.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+y)}function G(S,y){let R=n.get(S);S.version>0&&R.__version!==S.version?(function(k,B,j){if(B.image.length!==6)return;let J=tt(k,B),I=B.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+j);let K=n.get(I);if(I.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+j);let pt=$t.getPrimaries($t.workingColorSpace),vt=B.colorSpace===Pi?null:$t.getPrimaries(B.colorSpace),nt=B.colorSpace===Pi||pt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Ft=B.isCompressedTexture||B.image[0].isCompressedTexture,_t=B.image[0]&&B.image[0].isDataTexture,St=[];for(let it=0;it<6;it++)St[it]=Ft||_t?_t?B.image[it].image:B.image[it]:_(B.image[it],!0,r.maxCubemapSize),St[it]=C(B,St[it]);let Kt=St[0],Xt=s.convert(B.format,B.colorSpace),ft=s.convert(B.type),At=M(B.internalFormat,Xt,ft,B.normalized,B.colorSpace),zt=B.isVideoTexture!==!0,se=K.__version===void 0||J===!0,Qt=I.dataReady,ie,ae=L(B,Kt);if(X(i.TEXTURE_CUBE_MAP,B),B.isDepthTexture){if(At=E(B.format===ui,B.type),se)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,Kt.width,Kt.height);else for(let it=0;it<6;it++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,At,Kt.width,Kt.height,0,Xt,ft,null)}else if(Ft){zt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,At,Kt.width,Kt.height);for(let it=0;it<6;it++){ie=St[it].mipmaps;for(let xt=0;xt<ie.length;xt++){let Rt=ie[xt];B.format!==Vn?Xt!==null?zt?Qt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt,0,0,Rt.width,Rt.height,Xt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt,At,Rt.width,Rt.height,0,Rt.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt,0,0,Rt.width,Rt.height,Xt,ft,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt,At,Rt.width,Rt.height,0,Xt,ft,Rt.data)}}}else{if(ie=B.mipmaps,zt&&se){ie.length>0&&ae++;let it=$(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,At,it.width,it.height)}for(let it=0;it<6;it++)if(_t){zt?Qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St[it].width,St[it].height,Xt,ft,St[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,At,St[it].width,St[it].height,0,Xt,ft,St[it].data);for(let xt=0;xt<ie.length;xt++){let Rt=ie[xt].image[it].image;zt?Qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt+1,0,0,Rt.width,Rt.height,Xt,ft,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt+1,At,Rt.width,Rt.height,0,Xt,ft,Rt.data)}}else{zt?Qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Xt,ft,St[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,At,Xt,ft,St[it]);for(let xt=0;xt<ie.length;xt++){let Rt=ie[xt];zt?Qt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt+1,0,0,Xt,ft,Rt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt+1,At,Xt,ft,Rt.image[it])}}}x(B)&&B.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),K.__version=I.version,B.onUpdate&&B.onUpdate(B)}k.__version=B.version})(R,S,y):e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+y)}let st={[ls]:i.REPEAT,[Ga]:i.CLAMP_TO_EDGE,[wu]:i.MIRRORED_REPEAT},lt={[li]:i.NEAREST,[Tu]:i.NEAREST_MIPMAP_NEAREST,[cs]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},rt={[Nu]:i.NEVER,[pc]:i.ALWAYS,[Uu]:i.LESS,[uc]:i.LEQUAL,[Ou]:i.EQUAL,[dc]:i.GEQUAL,[Fu]:i.GREATER,[Bu]:i.NOTEQUAL};function X(S,y){if(y.type!==Hn||t.has("OES_texture_float_linear")!==!1||y.magFilter!==nn&&y.magFilter!==Ha&&y.magFilter!==cs&&y.magFilter!==ci&&y.minFilter!==nn&&y.minFilter!==Ha&&y.minFilter!==cs&&y.minFilter!==ci||It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,st[y.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,st[y.wrapT]),S!==i.TEXTURE_3D&&S!==i.TEXTURE_2D_ARRAY||i.texParameteri(S,i.TEXTURE_WRAP_R,st[y.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,lt[y.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,lt[y.minFilter]),y.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,rt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===li||y.minFilter!==cs&&y.minFilter!==ci||y.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function tt(S,y){let R=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",V),D(y));let k=y.source,B=d.get(k);B===void 0&&(B={},d.set(k,B));let j=(function(J){let I=[];return I.push(J.wrapS),I.push(J.wrapT),I.push(J.wrapR||0),I.push(J.magFilter),I.push(J.minFilter),I.push(J.anisotropy),I.push(J.internalFormat),I.push(J.format),I.push(J.type),I.push(J.generateMipmaps),I.push(J.mipmapsAutoUpdate),I.push(J.premultiplyAlpha),I.push(J.flipY),I.push(J.unpackAlignment),I.push(J.colorSpace),I.join()})(y);if(j!==S.__cacheKey){B[j]===void 0&&(B[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,R=!0),B[j].usedTimes++;let J=B[S.__cacheKey];J!==void 0&&(B[S.__cacheKey].usedTimes--,J.usedTimes===0&&Q(y)),S.__cacheKey=j,S.__webglTexture=B[j].texture}return R}function ht(S,y,R){return Math.floor(Math.floor(S/R)/y)}function ut(S,y,R){let k=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(k=i.TEXTURE_3D);let B=tt(S,y),j=y.source;e.bindTexture(k,S.__webglTexture,i.TEXTURE0+R);let J=n.get(j);if(j.version!==J.__version||B===!0){if(e.activeTexture(i.TEXTURE0+R),!(typeof ImageBitmap!="undefined"&&y.image instanceof ImageBitmap)){let ft=$t.getPrimaries($t.workingColorSpace),At=y.colorSpace===Pi?null:$t.getPrimaries(y.colorSpace),zt=y.colorSpace===Pi||ft===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let I=_(y.image,!1,r.maxTextureSize);I=C(y,I);let K=s.convert(y.format,y.colorSpace),pt=s.convert(y.type),vt,nt=M(y.internalFormat,K,pt,y.normalized,y.colorSpace,y.isVideoTexture);X(k,y);let Ft=y.mipmaps,_t=y.isVideoTexture!==!0,St=J.__version===void 0||B===!0,Kt=j.dataReady,Xt=L(y,I);if(y.isDepthTexture)nt=E(y.format===ui,y.type),St&&(_t?e.texStorage2D(i.TEXTURE_2D,1,nt,I.width,I.height):e.texImage2D(i.TEXTURE_2D,0,nt,I.width,I.height,0,K,pt,null));else if(y.isDataTexture)if(Ft.length>0){_t&&St&&e.texStorage2D(i.TEXTURE_2D,Xt,nt,Ft[0].width,Ft[0].height);for(let ft=0,At=Ft.length;ft<At;ft++)vt=Ft[ft],_t?Kt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt.width,vt.height,K,pt,vt.data):e.texImage2D(i.TEXTURE_2D,ft,nt,vt.width,vt.height,0,K,pt,vt.data);y.generateMipmaps=!1}else _t?(St&&e.texStorage2D(i.TEXTURE_2D,Xt,nt,I.width,I.height),Kt&&(function(ft,At,zt,se){let Qt=ft.updateRanges;if(Qt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,zt,se,At.data);else{Qt.sort((Rt,me)=>Rt.start-me.start);let ie=0;for(let Rt=1;Rt<Qt.length;Rt++){let me=Qt[ie],xe=Qt[Rt],le=me.start+me.count,Se=ht(xe.start,At.width,4),Cn=ht(me.start,At.width,4);xe.start<=le+1&&Se===Cn&&ht(xe.start+xe.count-1,At.width,4)===Se?me.count=Math.max(me.count,xe.start+xe.count-me.start):(++ie,Qt[ie]=xe)}Qt.length=ie+1;let ae=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,At.width);for(let Rt=0,me=Qt.length;Rt<me;Rt++){let xe=Qt[Rt],le=Math.floor(xe.start/4),Se=Math.ceil(xe.count/4),Cn=le%At.width,O=Math.floor(le/At.width),Ss=Se;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Cn),e.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Cn,O,Ss,1,zt,se,At.data)}ft.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ae),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}})(y,I,K,pt)):e.texImage2D(i.TEXTURE_2D,0,nt,I.width,I.height,0,K,pt,I.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){_t&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,nt,Ft[0].width,Ft[0].height,I.depth);for(let ft=0,At=Ft.length;ft<At;ft++)if(vt=Ft[ft],y.format!==Vn)if(K!==null)if(_t){if(Kt)if(y.layerUpdates.size>0){let zt=bc(vt.width,vt.height,y.format,y.type);for(let se of y.layerUpdates){let Qt=vt.data.subarray(se*zt/vt.data.BYTES_PER_ELEMENT,(se+1)*zt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,se,vt.width,vt.height,1,K,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,vt.width,vt.height,I.depth,K,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,nt,vt.width,vt.height,I.depth,0,vt.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,vt.width,vt.height,I.depth,K,pt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,nt,vt.width,vt.height,I.depth,0,K,pt,vt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{_t&&St&&e.texStorage2D(i.TEXTURE_2D,Xt,nt,Ft[0].width,Ft[0].height);for(let ft=0,At=Ft.length;ft<At;ft++)vt=Ft[ft],y.format!==Vn?K!==null?_t?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,vt.width,vt.height,K,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,nt,vt.width,vt.height,0,vt.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Kt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt.width,vt.height,K,pt,vt.data):e.texImage2D(i.TEXTURE_2D,ft,nt,vt.width,vt.height,0,K,pt,vt.data)}else if(y.isDataArrayTexture)if(_t){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,nt,I.width,I.height,I.depth),Kt)if(y.layerUpdates.size>0){let ft=bc(I.width,I.height,y.format,y.type);for(let At of y.layerUpdates){let zt=I.data.subarray(At*ft/I.data.BYTES_PER_ELEMENT,(At+1)*ft/I.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,I.width,I.height,1,K,pt,zt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,K,pt,I.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,I.width,I.height,I.depth,0,K,pt,I.data);else if(y.isData3DTexture)_t?(St&&e.texStorage3D(i.TEXTURE_3D,Xt,nt,I.width,I.height,I.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,K,pt,I.data)):e.texImage3D(i.TEXTURE_3D,0,nt,I.width,I.height,I.depth,0,K,pt,I.data);else if(y.isFramebufferTexture){if(St)if(_t)e.texStorage2D(i.TEXTURE_2D,Xt,nt,I.width,I.height);else{let ft=I.width,At=I.height;for(let zt=0;zt<Xt;zt++)e.texImage2D(i.TEXTURE_2D,zt,nt,ft,At,0,K,pt,null),ft>>=1,At>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),I.parentNode!==ft)return ft.appendChild(I),u.add(y),ft.onpaint=At=>{let zt=At.changedElements;for(let se of u)zt.includes(se.image)&&(se.needsUpdate=!0)},void ft.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,I);else{let zt=i.RGBA,se=i.RGBA,Qt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,zt,se,Qt,I)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(_t&&St){let ft=$(Ft[0]);e.texStorage2D(i.TEXTURE_2D,Xt,nt,ft.width,ft.height)}for(let ft=0,At=Ft.length;ft<At;ft++)vt=Ft[ft],_t?Kt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,K,pt,vt):e.texImage2D(i.TEXTURE_2D,ft,nt,K,pt,vt);y.generateMipmaps=!1}else if(_t){if(St){let ft=$(I);e.texStorage2D(i.TEXTURE_2D,Xt,nt,ft.width,ft.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K,pt,I)}else e.texImage2D(i.TEXTURE_2D,0,nt,K,pt,I);x(y)&&y.mipmapsAutoUpdate===!0&&T(k),J.__version=j.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function bt(S,y,R,k,B,j){let J=s.convert(R.format,R.colorSpace),I=s.convert(R.type),K=M(R.internalFormat,J,I,R.normalized,R.colorSpace),pt=n.get(y),vt=n.get(R);if(vt.__renderTarget=y,!pt.__hasExternalTextures){let nt=Math.max(1,y.width>>j),Ft=Math.max(1,y.height>>j);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?e.texImage3D(B,j,K,nt,Ft,y.depth,0,J,I,null):e.texImage2D(B,j,K,nt,Ft,0,J,I,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,B,vt.__webglTexture,0,et(y)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,B,vt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(S,y,R){if(i.bindRenderbuffer(i.RENDERBUFFER,S),y.depthBuffer){let k=y.depthTexture,B=k&&k.isDepthTexture?k.type:null,j=E(y.stencilBuffer,B),J=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(y),j,y.width,y.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,S)}else{let k=y.textures;for(let B=0;B<k.length;B++){let j=k[B],J=s.convert(j.format,j.colorSpace),I=s.convert(j.type),K=M(j.internalFormat,J,I,j.normalized,j.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(y),K,y.width,y.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(S,y,R){let k=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!y.depthTexture||!y.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=n.get(y.depthTexture);B.__renderTarget=y;let j=k?y.depthTexture.image[0]:y.depthTexture.image;B.__webglTexture&&j.width===y.width&&j.height===y.height||(j.width=y.width,j.height=y.height,y.depthTexture.needsUpdate=!0),k?G(y.depthTexture,0):U(y.depthTexture,0);let J=B.__webglTexture,I=et(y),K=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,pt=y.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===gr)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,J,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,J,0);else{if(y.depthTexture.format!==ui)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,J,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,J,0)}}function Ct(S){let y=n.get(S),R=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let k=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),k){let B=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,k.removeEventListener("dispose",B)};k.addEventListener("dispose",B),y.__depthDisposeCallback=B}y.__boundDepthTexture=k}if(S.depthTexture&&!y.__autoAllocateDepthBuffer)if(R)for(let k=0;k<6;k++)Tt(y.__webglFramebuffer[k],S,k);else S.texture.mipmaps.length>0?Tt(y.__webglFramebuffer[0],S,0):Tt(y.__webglFramebuffer,S,0);else if(R){y.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[k]),y.__webglDepthbuffer[k]===void 0)y.__webglDepthbuffer[k]=i.createRenderbuffer(),dt(y.__webglDepthbuffer[k],S,!1);else{let B=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,j)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),dt(y.__webglDepthbuffer,S,!1);else{let k=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,B)}e.bindFramebuffer(i.FRAMEBUFFER,null)}let Nt=[];function et(S){return Math.min(r.maxSamples,S.samples)}function ct(S){let y=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function C(S,y){let R=S.colorSpace,k=S.format,B=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||R!==us&&R!==Pi&&($t.getTransfer(R)===re?k===Vn&&B===vn||It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",R)),y}function $(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=H;return S>=r.maxTextures&&It("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,S},this.resetTextureUnits=function(){H=0},this.getTextureUnits=function(){return H},this.setTextureUnits=function(S){H=S},this.setTexture2D=U,this.setTexture2DArray=function(S,y){let R=n.get(S);S.isRenderTargetTexture===!1&&S.version>0&&R.__version!==S.version?ut(R,S,y):(S.isExternalTexture&&(R.__webglTexture=S.sourceTexture?S.sourceTexture:null),e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+y))},this.setTexture3D=function(S,y){let R=n.get(S);S.isRenderTargetTexture===!1&&S.version>0&&R.__version!==S.version?ut(R,S,y):e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+y)},this.setTextureCube=G,this.rebindTextures=function(S,y,R){let k=n.get(S);y!==void 0&&bt(k.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&Ct(S)},this.setupRenderTarget=function(S){let y=S.texture,R=n.get(S),k=n.get(y);S.addEventListener("dispose",N),D(S);let B=S.textures,j=S.isWebGLCubeRenderTarget===!0,J=B.length>1;if(J||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=y.version,a.memory.textures++),j){R.__webglFramebuffer=[];for(let I=0;I<6;I++)if(y.mipmaps.length>0){R.__webglFramebuffer[I]=[];for(let K=0;K<y.mipmaps.length;K++)R.__webglFramebuffer[I][K]=i.createFramebuffer()}else R.__webglFramebuffer[I]=i.createFramebuffer()}else{if(y.mipmaps.length>0){R.__webglFramebuffer=[];for(let I=0;I<y.mipmaps.length;I++)R.__webglFramebuffer[I]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(J)for(let I=0,K=B.length;I<K;I++){let pt=n.get(B[I]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&ct(S)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let I=0;I<B.length;I++){let K=B[I];R.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[I]);let pt=s.convert(K.format,K.colorSpace),vt=s.convert(K.type),nt=M(K.internalFormat,pt,vt,K.normalized,K.colorSpace,S.isXRRenderTarget===!0),Ft=et(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,R.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(R.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),X(i.TEXTURE_CUBE_MAP,y);for(let I=0;I<6;I++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)bt(R.__webglFramebuffer[I][K],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,K);else bt(R.__webglFramebuffer[I],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);x(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(J){for(let I=0,K=B.length;I<K;I++){let pt=B[I],vt=n.get(pt),nt=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(nt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,vt.__webglTexture),X(nt,pt),bt(R.__webglFramebuffer,S,pt,i.COLOR_ATTACHMENT0+I,nt,0),x(pt)&&T(nt)}e.unbindTexture()}else{let I=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(I=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,k.__webglTexture),X(I,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)bt(R.__webglFramebuffer[K],S,y,i.COLOR_ATTACHMENT0,I,K);else bt(R.__webglFramebuffer,S,y,i.COLOR_ATTACHMENT0,I,0);x(y)?T(I):y.mipmaps.length>0&&i.texParameteri(I,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Ct(S)},this.updateRenderTargetMipmap=function(S){let y=S.textures;for(let R=0,k=y.length;R<k;R++){let B=y[R];if(x(B)&&B.mipmapsAutoUpdate===!0){let j=b(S),J=n.get(B).__webglTexture;e.bindTexture(j,J),T(j),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(ct(S)===!1){let y=S.textures,R=S.width,k=S.height,B=i.COLOR_BUFFER_BIT,j=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(S),I=y.length>1;if(I)for(let K=0;K<y.length;K++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let K=0;K<y.length;K++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[K]);let pt=n.get(y[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,R,k,0,0,R,k,B,i.NEAREST),l===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+K),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Nt.push(j),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let K=0;K<y.length;K++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,J.__webglColorRenderbuffer[K]);let pt=n.get(y[K]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}},this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ct,this.dispose=function(){for(let S of p){let y=S.deref();y!==void 0&&(y.isRenderTarget===!0?W(y):z(y))}p.clear(),u.clear()}}function s_(i,t){return{convert:function(e,n=Pi){let r,s=$t.getTransfer(n);if(e===vn)return i.UNSIGNED_BYTE;if(e===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(e===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(e===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(e===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(e===Eu)return i.BYTE;if(e===Au)return i.SHORT;if(e===hs)return i.UNSIGNED_SHORT;if(e===Al)return i.INT;if(e===hi)return i.UNSIGNED_INT;if(e===Hn)return i.FLOAT;if(e===_n)return i.HALF_FLOAT;if(e===Pu)return i.ALPHA;if(e===Iu)return i.RGB;if(e===Vn)return i.RGBA;if(e===gr)return i.DEPTH_COMPONENT;if(e===ui)return i.DEPTH_STENCIL;if(e===Lu)return i.RED;if(e===Pl)return i.RED_INTEGER;if(e===Ci)return i.RG;if(e===Il)return i.RG_INTEGER;if(e===Ll)return i.RGBA_INTEGER;if(e===Va||e===Wa||e===Xa||e===ja)if(s===re){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(e===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(e===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Dl||e===Nl||e===Ul||e===Ol){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(e===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Fl||e===Bl||e===zl||e===kl||e===Gl||e===qa||e===Hl){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(e===Fl||e===Bl)return s===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(e===zl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(e===kl)return r.COMPRESSED_R11_EAC;if(e===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(e===qa)return r.COMPRESSED_RG11_EAC;if(e===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}if(e===Vl||e===Wl||e===Xl||e===jl||e===ql||e===Yl||e===$l||e===Zl||e===Jl||e===Kl||e===Ql||e===tc||e===ec||e===nc){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(e===Vl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Wl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Xl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===jl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===ql)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Yl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===$l)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Zl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Jl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Kl)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Ql)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===tc)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===ec)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===nc)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===ic||e===rc||e===sc){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(e===ic)return s===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===ac||e===oc||e===Ya||e===lc){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(e===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(e===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Ri?i.UNSIGNED_INT_24_8:i[e]!==void 0?i[e]:null}}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends bn{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,g=typeof XRWebGLBinding!="undefined",v=new Fc,m={},_=e.getContextAttributes(),x=null,T=null,b=[],M=[],E=new ot,L=null,D=null,P=new Le;P.viewport=new ee;let V=new Le;V.viewport=new ee;let N=[P,V],z=new Oa,W=null,Q=null;function H(X){let tt=M.indexOf(X.inputSource);if(tt===-1)return;let ht=b[tt];ht!==void 0&&(ht.update(X.inputSource,X.frame,c||a),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let X=0;X<b.length;X++){let tt=M[X];tt!==null&&(M[X]=null,b[X].disconnect(tt))}W=null,Q=null,v.reset();for(let X in m)delete m[X];if(t.setRenderTarget(x),d=null,f=null,u=null,r=null,T=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(E.width,E.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}function G(X){for(let tt=0;tt<X.removed.length;tt++){let ht=X.removed[tt],ut=M.indexOf(ht);ut>=0&&(M[ut]=null,b[ut].disconnect(ht))}for(let tt=0;tt<X.added.length;tt++){let ht=X.added[tt],ut=M.indexOf(ht);if(ut===-1){for(let dt=0;dt<b.length;dt++){if(dt>=M.length){M.push(ht),ut=dt;break}if(M[dt]===null){M[dt]=ht,ut=dt;break}}if(ut===-1)break}let bt=b[ut];bt&&bt.connect(ht)}}function st(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=b[X];return tt===void 0&&(tt=new Qi,b[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=b[X];return tt===void 0&&(tt=new Qi,b[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=b[X];return tt===void 0&&(tt=new Qi,b[X]=tt),tt.getHandSpace()},this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ht=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?ui:gr,ht=_.stencil?Ri:hi);let bt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(bt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Fe(f.textureWidth,f.textureHeight,{format:Vn,type:vn,depthTexture:new Tn(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,tt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Fe(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),rt.setContext(r),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()},this.updateCamera=function(X){if(r===null)return;let tt=X.near,ht=X.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),z.near=V.near=P.near=tt,z.far=V.far=P.far=ht,W===z.near&&Q===z.far||(r.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,Q=z.far),z.layers.mask=6|X.layers.mask,P.layers.mask=-5&z.layers.mask,V.layers.mask=-3&z.layers.mask;let ut=X.parent,bt=z.cameras;st(z,ut);for(let dt=0;dt<bt.length;dt++)st(bt[dt],ut);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),(function(dt,Tt,Ct){Ct===null?dt.matrix.copy(Tt.matrixWorld):(dt.matrix.copy(Ct.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(Tt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(Tt.projectionMatrix),dt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=2*Ji*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)})(X,z,ut)},this.getCamera=function(){return z},this.getFoveation=function(){if(f!==null||d!==null)return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(X){return m[X]};let lt=null,rt=new xd;rt.setAnimationLoop(function(X,tt){if(h=tt.getViewerPose(c||a),p=tt,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let ut=!1;ht.length!==z.cameras.length&&(z.cameras.length=0,ut=!0);for(let dt=0;dt<ht.length;dt++){let Tt=ht[dt],Ct=null;if(d!==null)Ct=d.getViewport(Tt);else{let et=u.getViewSubImage(f,Tt);Ct=et.viewport,dt===0&&(t.setRenderTargetTextures(T,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(T))}let Nt=N[dt];Nt===void 0&&(Nt=new Le,Nt.layers.enable(dt),Nt.viewport=new ee,N[dt]=Nt),Nt.matrix.fromArray(Tt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Tt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),dt===0&&(z.matrix.copy(Nt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ut===!0&&z.cameras.push(Nt)}let bt=r.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let dt=u.getDepthInformation(ht[0]);dt&&dt.isValid&&dt.texture&&v.init(dt,r.renderState)}if(bt&&bt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let dt=0;dt<ht.length;dt++){let Tt=ht[dt].camera;if(Tt){let Ct=m[Tt];Ct||(Ct=new Wr,m[Tt]=Ct);let Nt=u.getCameraImage(Tt);Ct.sourceTexture=Nt}}}}for(let ht=0;ht<b.length;ht++){let ut=M[ht],bt=b[ht];ut!==null&&bt!==void 0&&bt.update(ut,tt,c||a)}lt&&lt(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}),this.setAnimationLoop=function(X){lt=X},this.dispose=function(){}}},l_=new Gt,Ad=new Bt;function c_(i,t){function e(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,e(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,e(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,e(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Be&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,e(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Be&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,e(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,e(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Ad),r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Mc(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Be&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function h_(i,t,e,n){let r={},s={};function a(u,f,d,p){if((function(g,v,m,_){let x=g.value,T=v+"_"+m;if(Array.isArray(x)){_[T]===void 0&&(_[T]=[]);let b=_[T],M=!1;for(let E=0;E<x.length;E++)l(x[E],b,E)===!0&&(M=!0);return M}return l(x,_,T)})(u,f,d,p)===!0){let g=u.__offset,v=u.value;if(Array.isArray(v)){let m=0;for(let _=0;_<v.length;_++){let x=v[_],T=c(x,!0);o(x,u.__data,m),m+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else o(v,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,u.__data)}}function o(u,f,d){typeof u=="number"||typeof u=="boolean"?f[d]=u:u.isMatrix3?(f[d]=u.elements[0],f[d+1]=u.elements[1],f[d+2]=u.elements[2],f[d+3]=0,f[d+4]=u.elements[3],f[d+5]=u.elements[4],f[d+6]=u.elements[5],f[d+7]=0,f[d+8]=u.elements[6],f[d+9]=u.elements[7],f[d+10]=u.elements[8],f[d+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-d),d):u.toArray(f,d)}function l(u,f,d){if(f[d]===void 0)return typeof u=="number"||typeof u=="boolean"?f[d]=u:ArrayBuffer.isView(u)?f[d]=u.slice():f[d]=u.clone(),!0;{let p=f[d];if(typeof u=="number"||typeof u=="boolean"){if(p!==u)return f[d]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(p.equals(u)===!1)return p.copy(u),!0}}return!1}function c(u,f){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=16,d.storage=48):u.isMatrix4?(d.boundary=16,d.storage=64):u.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(d.boundary=16,d.storage=u.byteLength):It("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(d.boundary=16,d.storage=16*Math.ceil(d.storage/16)),d}function h(u){let f=u.target;f.removeEventListener("dispose",h),i.deleteBuffer(r[f.id]),delete r[f.id],delete s[f.id]}return{bind:function(u,f){let d=f.program;n.uniformBlockBinding(u,d,r[u.id])},update:function(u,f){let d=r[u.id];d===void 0&&((function(v){let m=v.uniforms,_=0,x=16;for(let b=0,M=m.length;b<M;b++){let E=Array.isArray(m[b])?m[b]:[m[b]];for(let L=0,D=E.length;L<D;L++){let P=E[L],V=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(m[b])||Array.isArray(P.value),z=_;for(let Q=0,H=V.length;Q<H;Q++){let U=c(V[Q],N),G=_%x,st=G%U.boundary,lt=G+st;_+=st,lt!==0&&x-lt<U.storage&&(_+=x-lt),Q===0&&(z=_),_+=U.storage}let W=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new W((_-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let T=_%x;T>0&&(_+=x-T),v.__size=_,v.__cache={}})(u),d=(function(v){let m=i.createBuffer(),_=v.__size,x=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,_,x),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(u),r[u.id]=d,u.addEventListener("dispose",h));let p=f.program;n.updateUBOMapping(u,p);let g=t.render.frame;s[u.id]!==g&&((function(v){let m=r[v.id],_=v.uniforms,x=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let T=0,b=_.length;T<b;T++){let M=_[T];if(Array.isArray(M))for(let E=0,L=M.length;E<L;E++)a(M[E],T,E,x);else a(M,T,0,x)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);r={},s={}}}}Ad.set(-1,0,0,0,1,0,0,0,1);var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function d_(){return An===null&&(An=new na(u_,16,16,Ci,_n),An.name="DFG_LUT",An.minFilter=nn,An.magFilter=nn,An.wrapS=Ga,An.wrapT=Ga,An.generateMipmaps=!1,An.needsUpdate=!0),An}var Ka=class{constructor(t={}){let{canvas:e=zu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=vn}=t,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=d,v=new Set([Ll,Il,Pl]),m=new Set([vn,hi,hs,Ri,Rl,Cl]),_=new Uint32Array(4),x=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},b=null,M=null,E=[],L=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,V=!1,N=null,z=null,W=null,Q=null;this._outputColorSpace=di;let H=0,U=0,G=null,st=-1,lt=null,rt=new ee,X=new ee,tt=null,ht=new Dt(0),ut=0,bt=e.width,dt=e.height,Tt=1,Ct=null,Nt=null,et=new ee(0,0,bt,dt),ct=new ee(0,0,bt,dt),C=!1,$=new zn,S=new Gr,y=!1,R=!1,k=new Gt,B=new A,j=new ee,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function K(){return G===null?Tt:1}let pt,vt,nt,Ft,_t,St,Kt,Xt,ft,At,zt,se,Qt,ie,ae,it,xt,Rt,me,xe,le,Se,Cn,O=n;function Ss(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",xo,!1),e.addEventListener("webglcontextrestored",yo,!1),e.addEventListener("webglcontextcreationerror",Mo,!1),O===null){let F="webgl2";if(O=Ss(F,w),O===null)throw Ss(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_o()}catch(w){throw e.removeEventListener("webglcontextlost",xo,!1),e.removeEventListener("webglcontextrestored",yo,!1),e.removeEventListener("webglcontextcreationerror",Mo,!1),Ut("WebGLRenderer: "+w.message),w}function _o(){pt=new wg(O),pt.init(),le=new s_(O,pt),vt=new gg(O,pt,t,le),nt=new i_(O,pt),vt.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),z=O.createFramebuffer(),W=O.createFramebuffer(),Q=O.createFramebuffer(),Ft=new Ag(O),_t=new Vv,St=new r_(O,pt,nt,_t,vt,le,Ft),Kt=new bg(P),Xt=new Lf(O),Se=new fg(O,Xt),ft=new Tg(O,Xt,Ft,Se),At=new Cg(O,ft,Xt,Se,Ft),Rt=new Rg(O,vt,St),ae=new vg(_t),zt=new Hv(P,Kt,pt,vt,Se,ae),se=new c_(P,_t),Qt=new Xv,ie=new Jv(pt),xt=new pg(P,Kt,nt,At,p,l),it=new n_(P,At,vt),Cn=new h_(O,Ft,vt,nt),me=new mg(O,pt,Ft),xe=new Eg(O,pt,Ft),Ft.programs=zt.programs,P.capabilities=vt,P.extensions=pt,P.properties=_t,P.renderLists=Qt,P.shadowMap=it,P.state=nt,P.info=Ft}g!==vn&&(D=new Ig(g,e.width,e.height,o,r,s));let ye=new Bc(P,O);function xo(w){w.preventDefault(),gc("WebGLRenderer: Context Lost."),V=!0}function yo(){gc("WebGLRenderer: Context Restored."),V=!1;let w=Ft.autoReset,F=it.enabled,q=it.autoUpdate,Z=it.needsUpdate,Y=it.type;_o(),Ft.autoReset=w,it.enabled=F,it.autoUpdate=q,it.needsUpdate=Z,it.type=Y}function Mo(w){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function nh(w){let F=w.target;F.removeEventListener("dispose",nh),(function(q){(function(Z){let Y=_t.get(Z).programs;Y!==void 0&&(Y.forEach(function(mt){zt.releaseProgram(mt)}),Z.isShaderMaterial&&zt.releaseShaderCache(Z))})(q),_t.remove(q)})(F)}function ih(w,F,q,Z){N!==null&&w.isNodeMaterial&&N.setObject(Z,w),y===!0&&ae.setState(w,q,!1),w.transparent===!0&&w.side===je&&w.forceSinglePass===!1?(w.side=Be,w.needsUpdate=!0,xr(w,F,Z),w.side=Gn,w.needsUpdate=!0,xr(w,F,Z),w.side=je):xr(w,F,Z)}this.xr=ye,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(w){w!==void 0&&(Tt=w,this.setSize(bt,dt,!1))},this.getSize=function(w){return w.set(bt,dt)},this.setSize=function(w,F,q=!0){ye.isPresenting?It("WebGLRenderer: Can't change size while VR device is presenting."):(bt=w,dt=F,e.width=Math.floor(w*Tt),e.height=Math.floor(F*Tt),q===!0&&(e.style.width=w+"px",e.style.height=F+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,w,F))},this.getDrawingBufferSize=function(w){return w.set(bt*Tt,dt*Tt).floor()},this.setDrawingBufferSize=function(w,F,q){bt=w,dt=F,Tt=q,e.width=Math.floor(w*q),e.height=Math.floor(F*q),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(g!==vn){if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])}else Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(w){return w.copy(rt)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,F,q,Z){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,F,q,Z),nt.viewport(rt.copy(et).multiplyScalar(K()).round())},this.getScissor=function(w){return w.copy(ct)},this.setScissor=function(w,F,q,Z){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,F,q,Z),nt.scissor(X.copy(ct).multiplyScalar(K()).round())},this.getScissorTest=function(){return C},this.setScissorTest=function(w){nt.setScissorTest(C=w)},this.setOpaqueSort=function(w){Ct=w},this.setTransparentSort=function(w){Nt=w},this.getClearColor=function(w){return w.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,q=!0){let Z=0;if(w){let Y=!1;if(G!==null){let mt=G.texture.format;Y=v.has(mt)}if(Y){let mt=G.texture.type,yt=m.has(mt),Mt=xt.getClearColor(),wt=xt.getClearAlpha(),Pt=Mt.r,Zt=Mt.g,Jt=Mt.b;yt?(_[0]=Pt,_[1]=Zt,_[2]=Jt,_[3]=wt,O.clearBufferuiv(O.COLOR,0,_)):(x[0]=Pt,x[1]=Zt,x[2]=Jt,x[3]=wt,O.clearBufferiv(O.COLOR,0,x))}else Z|=O.COLOR_BUFFER_BIT}F&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",xo,!1),e.removeEventListener("webglcontextrestored",yo,!1),e.removeEventListener("webglcontextcreationerror",Mo,!1),xt.dispose(),Qt.dispose(),ie.dispose(),St.dispose(),_t.dispose(),Kt.dispose(),At.dispose(),ft.dispose(),Se.dispose(),Cn.dispose(),zt.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",rh),ye.removeEventListener("sessionend",sh),pi.stop()},this.renderBufferDirect=function(w,F,q,Z,Y,mt){F===null&&(F=J);let yt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=(function(Yt,de,Ce,Ot,kt){de.isScene!==!0&&(de=J),St.resetTextureUnits();let sn=de.fog,wo=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial?de.environment:null,yr=G===null?P.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:$t.workingColorSpace,Mr=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial&&!Ot.envMap||Ot.isMeshPhongMaterial&&!Ot.envMap,yn=Kt.get(Ot.envMap||wo,Mr),Ui=Ot.vertexColors===!0&&!!Ce.attributes.color&&Ce.attributes.color.itemSize===4,Pn=!!Ce.attributes.tangent&&(!!Ot.normalMap||Ot.anisotropy>0),To=!!Ce.morphAttributes.position,Oi=!!Ce.morphAttributes.normal,rp=!!Ce.morphAttributes.color,Eo=gn;Ot.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(Eo=P.toneMapping));let ph=Ce.morphAttributes.position||Ce.morphAttributes.normal||Ce.morphAttributes.color,sp=ph!==void 0?ph.length:0,Ht=_t.get(Ot),In=M.state.lights;if(y===!0&&(R===!0||Yt!==lt)){let oe=Yt===lt&&Ot.id===st;ae.setState(Ot,Yt,oe)}let an=!1,Ao=!1;Ot.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==In.state.version||kt.isBatchedMesh&&Ht.batching===!1?an=!0:kt.isBatchedMesh||Ht.batching!==!0?kt.isBatchedMesh&&Ht.batchingColor===!0&&kt._colorsTexture===null||kt.isBatchedMesh&&Ht.batchingColor===!1&&kt._colorsTexture!==null||kt.isInstancedMesh&&Ht.instancing===!1?an=!0:kt.isInstancedMesh||Ht.instancing!==!0?kt.isSkinnedMesh&&Ht.skinning===!1?an=!0:kt.isSkinnedMesh||Ht.skinning!==!0?kt.isInstancedMesh&&Ht.instancingColor===!0&&kt.instanceColor===null||kt.isInstancedMesh&&Ht.instancingColor===!1&&kt.instanceColor!==null||kt.isInstancedMesh&&Ht.instancingMorph===!0&&kt.morphTexture===null||kt.isInstancedMesh&&Ht.instancingMorph===!1&&kt.morphTexture!==null||Ht.envMap!==yn||Ot.fog===!0&&Ht.fog!==sn?an=!0:Ht.numClippingPlanes===void 0||Ht.numClippingPlanes===ae.numPlanes&&Ht.numIntersection===ae.numIntersection?Ht.vertexAlphas!==Ui||Ht.vertexTangents!==Pn||Ht.morphTargets!==To||Ht.morphNormals!==Oi||Ht.morphColors!==rp||Ht.morphTargetsCount!==sp||Ht.numLightProbeGrids!==ch(M.state.lightProbeGridArray)?an=!0:Ht.outputColorSpace===yr&&Ht.toneMapping===Eo||(Ao=!0):an=!0:an=!0:an=!0:an=!0:(an=!0,Ht.__version=Ot.version);let $n=Ht.currentProgram;an!==!0&&Ao!==!0||($n=Ao===!0?(function(oe,Ke,on,br,mh){let fi=_t.get(oe),gh=fi.currentProgram.id+","+br+","+mh,wr=fi.programVariants.get(gh);return wr===void 0?(wr=xr(oe,Ke,on),fi.programVariants.set(gh,wr)):(fi.currentProgram=wr,fi.uniformsList=null,fi.outputColorSpace=br,fi.toneMapping=mh),wr})(Ot,de,kt,yr,Eo):xr(Ot,de,kt),N&&Ot.isNodeMaterial&&N.onUpdateProgram(Ot,$n,Ht));let fh=!1,Sr=!1,Ro=!1,pe=$n.getUniforms(),Ze=Ht.uniforms;if(nt.useProgram($n.program)&&(fh=!0,Sr=!0,Ro=!0),Ot.id!==st&&(st=Ot.id,Sr=!0),fh||lt!==Yt){nt.buffers.depth.getReversed()&&Yt.reversedDepth!==!0&&(Yt._reversedDepth=!0,Yt.updateProjectionMatrix()),pe.setValue(O,"projectionMatrix",Yt.projectionMatrix),pe.setValue(O,"viewMatrix",Yt.matrixWorldInverse);let oe=pe.map.cameraPosition;oe!==void 0&&oe.setValue(O,B.setFromMatrixPosition(Yt.matrixWorld)),vt.logarithmicDepthBuffer&&pe.setValue(O,"logDepthBufFC",2/(Math.log(Yt.far+1)/Math.LN2)),(Ot.isMeshPhongMaterial||Ot.isMeshToonMaterial||Ot.isMeshLambertMaterial||Ot.isMeshBasicMaterial||Ot.isMeshStandardMaterial||Ot.isShaderMaterial)&&pe.setValue(O,"isOrthographic",Yt.isOrthographicCamera===!0),lt!==Yt&&(lt=Yt,Sr=!0,Ro=!0)}if(Ht.needsLights&&(In.state.sunShadowMap.length>0&&pe.setValue(O,"sunShadowMap",In.state.sunShadowMap,St),In.state.directionalShadowMap.length>0&&pe.setValue(O,"directionalShadowMap",In.state.directionalShadowMap,St),In.state.spotShadowMap.length>0&&pe.setValue(O,"spotShadowMap",In.state.spotShadowMap,St),In.state.pointShadowMap.length>0&&pe.setValue(O,"pointShadowMap",In.state.pointShadowMap,St)),kt.isSkinnedMesh){pe.setOptional(O,kt,"bindMatrix"),pe.setOptional(O,kt,"bindMatrixInverse");let oe=kt.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),pe.setValue(O,"boneTexture",oe.boneTexture,St))}kt.isBatchedMesh&&(pe.setOptional(O,kt,"batchingTexture"),pe.setValue(O,"batchingTexture",kt._matricesTexture,St),pe.setOptional(O,kt,"batchingIdTexture"),pe.setValue(O,"batchingIdTexture",kt._indirectTexture,St),pe.setOptional(O,kt,"batchingColorTexture"),kt._colorsTexture!==null&&pe.setValue(O,"batchingColorTexture",kt._colorsTexture,St));let Co=Ce.morphAttributes;if(Co.position===void 0&&Co.normal===void 0&&Co.color===void 0||Rt.update(kt,Ce,$n),(Sr||Ht.receiveShadow!==kt.receiveShadow)&&(Ht.receiveShadow=kt.receiveShadow,pe.setValue(O,"receiveShadow",kt.receiveShadow)),(Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial)&&Ot.envMap===null&&de.environment!==null&&(Ze.envMapIntensity.value=de.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=d_()),Sr){if(pe.setValue(O,"toneMappingExposure",P.toneMappingExposure),Ht.needsLights&&(Ge=Ro,(Je=Ze).ambientLightColor.needsUpdate=Ge,Je.lightProbe.needsUpdate=Ge,Je.sunLights.needsUpdate=Ge,Je.sunLightShadows.needsUpdate=Ge,Je.directionalLights.needsUpdate=Ge,Je.directionalLightShadows.needsUpdate=Ge,Je.pointLights.needsUpdate=Ge,Je.pointLightShadows.needsUpdate=Ge,Je.spotLights.needsUpdate=Ge,Je.spotLightShadows.needsUpdate=Ge,Je.rectAreaLights.needsUpdate=Ge,Je.hemisphereLights.needsUpdate=Ge),sn&&Ot.fog===!0&&se.refreshFogUniforms(Ze,sn),se.refreshMaterialUniforms(Ze,Ot,Tt,dt,M.state.transmissionRenderTarget[Yt.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let oe=T,Ke=0;for(let on of M.state.lightProbeGridArray)on.texture!==null&&(oe.textures[Ke]=on.texture,oe.min[Ke]=on.boundingBox.min,oe.max[Ke]=on.boundingBox.max,oe.resolution[Ke]=on.resolution,Ke++);for(let on in oe)oe[on].length=Ke;Ze.probesSH.value=oe.textures,Ze.probesMin.value=oe.min,Ze.probesMax.value=oe.max,Ze.probesResolution.value=oe.resolution}vr.upload(O,hh(Ht),Ze,St)}var Je,Ge;if(Ot.isShaderMaterial&&Ot.uniformsNeedUpdate===!0&&(vr.upload(O,hh(Ht),Ze,St),Ot.uniformsNeedUpdate=!1),Ot.isSpriteMaterial&&pe.setValue(O,"center",kt.center),pe.setValue(O,"modelViewMatrix",kt.modelViewMatrix),pe.setValue(O,"normalMatrix",kt.normalMatrix),pe.setValue(O,"modelMatrix",kt.matrixWorld),Ot.uniformsGroups!==void 0){let oe=Ot.uniformsGroups;for(let Ke=0,on=oe.length;Ke<on;Ke++){let br=oe[Ke];Cn.update(br,$n),Cn.bind(br,$n)}}return $n})(w,F,q,Z,Y);nt.setMaterial(Z,yt);let wt=q.index,Pt=1;if(Z.wireframe===!0){if(wt=ft.getWireframeAttribute(q),wt===void 0)return;Pt=2}let Zt=q.drawRange,Jt=q.attributes.position,Et=Zt.start*Pt,qt=(Zt.start+Zt.count)*Pt;mt!==null&&(Et=Math.max(Et,mt.start*Pt),qt=Math.min(qt,(mt.start+mt.count)*Pt)),wt!==null?(Et=Math.max(Et,0),qt=Math.min(qt,wt.count)):Jt!=null&&(Et=Math.max(Et,0),qt=Math.min(qt,Jt.count));let Ee=qt-Et;if(Ee<0||Ee===1/0)return;let ge;Se.setup(Y,Z,Mt,q,wt);let ve=me;if(wt!==null&&(ge=Xt.get(wt),ve=xe,ve.setIndex(ge)),Y.isMesh)Z.wireframe===!0?(nt.setLineWidth(Z.wireframeLinewidth*K()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(Y.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),nt.setLineWidth(Yt*K()),Y.isLineSegments?ve.setMode(O.LINES):Y.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else Y.isPoints?ve.setMode(O.POINTS):Y.isSprite&&ve.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))ve.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Yt=Y._multiDrawStarts,de=Y._multiDrawCounts,Ce=Y._multiDrawCount,Ot=wt?Xt.get(wt).bytesPerElement:1,kt=_t.get(Z).currentProgram.getUniforms();for(let sn=0;sn<Ce;sn++)kt.setValue(O,"_gl_DrawID",sn),ve.render(Yt[sn]/Ot,de[sn])}else if(Y.isInstancedMesh)ve.renderInstances(Et,Ee,Y.count);else if(q.isInstancedBufferGeometry){let Yt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,de=Math.min(q.instanceCount,Yt);ve.renderInstances(Et,Ee,de)}else ve.render(Et,Ee)},this.compile=function(w,F,q=null){q===null&&(q=w),N!==null&&N.renderStart(w,F,q),M=ie.get(q),M.init(F),L.push(M),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),w!==q&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),R=this.localClippingEnabled,y=ae.init(this.clippingPlanes,R),y===!0&&ae.setGlobalState(this.clippingPlanes,F),N!==null&&it.render(M.state.shadowsArray,q,F);let Z=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let mt=Y.material;if(mt)if(Array.isArray(mt))for(let yt=0;yt<mt.length;yt++){let Mt=mt[yt];ih(Mt,q,F,Y),Z.add(Mt)}else ih(mt,q,F,Y),Z.add(mt)}),M=L.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(w,F,q=null){let Z=this.compile(w,F,q);return new Promise(Y=>{function mt(){Z.forEach(function(yt){let Mt=_t.get(yt).currentProgram;(Mt===void 0||Mt.isReady())&&Z.delete(yt)}),Z.size!==0?setTimeout(mt,10):Y(w)}pt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let So=null;function rh(){pi.stop()}function sh(){pi.start()}let pi=new xd;function bo(w,F,q,Z){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let mt=F.isArrayCamera?S:$;if(!w.frustumCulled||w.intersectsFrustum(mt)){Z&&j.setFromMatrixPosition(w.matrixWorld).applyMatrix4(k);let yt=At.update(w),Mt=w.material;Mt.visible&&b.push(w,yt,Mt,q,j.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let mt=F.isArrayCamera?S:$;if(!w.frustumCulled||w.intersectsFrustum(mt)){let yt=At.update(w),Mt=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),j.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),j.copy(yt.boundingSphere.center)),j.applyMatrix4(w.matrixWorld).applyMatrix4(k)),Array.isArray(Mt)){let wt=yt.groups;for(let Pt=0,Zt=wt.length;Pt<Zt;Pt++){let Jt=wt[Pt],Et=Mt[Jt.materialIndex];Et&&Et.visible&&b.push(w,yt,Et,q,j.z,Jt,F)}}else Mt.visible&&b.push(w,yt,Mt,q,j.z,null,F)}}}let Y=w.children;for(let mt=0,yt=Y.length;mt<yt;mt++)bo(Y[mt],F,q,Z)}function ah(w,F,q,Z){let{opaque:Y,transmissive:mt,transparent:yt}=w;M.setupLightsView(q),y===!0&&ae.setGlobalState(P.clippingPlanes,q),Z&&nt.viewport(rt.copy(Z)),Y.length>0&&bs(Y,F,q),mt.length>0&&bs(mt,F,q),yt.length>0&&bs(yt,F,q),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function oh(w,F,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Jt=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new Fe(1,1,{generateMipmaps:!0,type:Jt?_n:vn,minFilter:ci,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let Y=M.state.transmissionRenderTarget[Z.id],mt=Z.viewport||rt;Y.setSize(mt.z*P.transmissionResolutionScale,mt.w*P.transmissionResolutionScale);let yt=P.getRenderTarget(),Mt=P.getActiveCubeFace(),wt=P.getActiveMipmapLevel();P.setRenderTarget(Y),P.getClearColor(ht),ut=P.getClearAlpha(),ut<1&&P.setClearColor(16777215,.5),P.clear(),I&&xt.render(q);let Pt=P.toneMapping;P.toneMapping=gn;let Zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),y===!0&&ae.setGlobalState(P.clippingPlanes,Z),bs(w,q,Z),St.updateMultisampleRenderTarget(Y),St.updateRenderTargetMipmap(Y),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Et=0,qt=F.length;Et<qt;Et++){let Ee=F[Et],{object:ge,geometry:ve,material:Yt,group:de}=Ee;if(Yt.side===je&&ge.layers.test(Z.layers)){let Ce=Yt.side;Yt.side=Be,Yt.needsUpdate=!0,lh(ge,q,Z,ve,Yt,de),Yt.side=Ce,Yt.needsUpdate=!0,Jt=!0}}Jt===!0&&(St.updateMultisampleRenderTarget(Y),St.updateRenderTargetMipmap(Y))}P.setRenderTarget(yt,Mt,wt),P.setClearColor(ht,ut),Zt!==void 0&&(Z.viewport=Zt),P.toneMapping=Pt}function bs(w,F,q){let Z=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,mt=w.length;Y<mt;Y++){let yt=w[Y],{object:Mt,geometry:wt,group:Pt}=yt,Zt=yt.material;Zt.allowOverride===!0&&Z!==null&&(Zt=Z),Mt.layers.test(q.layers)&&lh(Mt,F,q,wt,Zt,Pt)}}function lh(w,F,q,Z,Y,mt){N!==null&&Y.isNodeMaterial&&N.setObject(w,Y),w.onBeforeRender(P,F,q,Z,Y,mt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(P,F,q,Z,w,mt),Y.transparent===!0&&Y.side===je&&Y.forceSinglePass===!1?(Y.side=Be,Y.needsUpdate=!0,P.renderBufferDirect(q,F,Z,Y,w,mt),Y.side=Gn,Y.needsUpdate=!0,P.renderBufferDirect(q,F,Z,Y,w,mt),Y.side=je):P.renderBufferDirect(q,F,Z,Y,w,mt),w.onAfterRender(P,F,q,Z,Y,mt)}function ch(w){let F=0;for(let q of w)q.texture!==null&&F++;return F}function xr(w,F,q){F.isScene!==!0&&(F=J);let Z=_t.get(w),Y=M.state.lights,mt=M.state.shadowsArray,yt=Y.state.version,Mt=zt.getParameters(w,Y.state,mt,F,q,M.state.lightProbeGridArray),wt=zt.getProgramCacheKey(Mt),Pt=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,Z.fog=F.fog;let Zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=Kt.get(w.envMap||Z.environment,Zt),Z.envMapRotation=Z.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",nh),Pt=new Map,Z.programs=Pt,Z.programVariants=new Map);let Jt=Pt.get(wt);if(Jt!==void 0){if(Z.currentProgram===Jt&&Z.lightsStateVersion===yt)return uh(w,Mt),Jt}else Mt.uniforms=zt.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,q,Mt),w.onBeforeCompile(Mt,P),Jt=zt.acquireProgram(Mt,wt),Pt.set(wt,Jt),Z.uniforms=Mt.uniforms;let Et=Z.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Et.clippingPlanes=ae.uniform),uh(w,Mt),Z.needsLights=(function(qt){return qt.isMeshLambertMaterial||qt.isMeshToonMaterial||qt.isMeshPhongMaterial||qt.isMeshStandardMaterial||qt.isShadowMaterial||qt.isShaderMaterial&&qt.lights===!0})(w),Z.lightsStateVersion=yt,Z.needsLights&&(Et.ambientLightColor.value=Y.state.ambient,Et.lightProbe.value=Y.state.probe,Et.sunLights.value=Y.state.sun,Et.sunLightShadows.value=Y.state.sunShadow,Et.directionalLights.value=Y.state.directional,Et.directionalLightShadows.value=Y.state.directionalShadow,Et.spotLights.value=Y.state.spot,Et.spotLightShadows.value=Y.state.spotShadow,Et.rectAreaLights.value=Y.state.rectArea,Et.ltc_1.value=Y.state.rectAreaLTC1,Et.ltc_2.value=Y.state.rectAreaLTC2,Et.pointLights.value=Y.state.point,Et.pointLightShadows.value=Y.state.pointShadow,Et.hemisphereLights.value=Y.state.hemi,Et.sunShadowMatrix.value=Y.state.sunShadowMatrix,Et.sunShadowCascade.value=Y.state.sunShadowCascade,Et.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Et.spotLightMatrix.value=Y.state.spotLightMatrix,Et.spotLightMap.value=Y.state.spotLightMap,Et.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.numLightProbeGrids=ch(M.state.lightProbeGridArray),Z.currentProgram=Jt,Z.uniformsList=null,Jt}function hh(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=vr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function uh(w,F){let q=_t.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function dh(w){let F=_t.get(w);return F.__readFormat===w.format&&F.__readType===w.type||(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=vt.textureFormatReadable(w.format),F.__typeReadable=vt.textureTypeReadable(w.type)),F}pi.setAnimationLoop(function(w){So&&So(w)}),typeof self!="undefined"&&pi.setContext(self),this.setAnimationLoop=function(w){So=w,ye.setAnimationLoop(w),w===null?pi.stop():pi.start()},ye.addEventListener("sessionstart",rh),ye.addEventListener("sessionend",sh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0)return void Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(V===!0)return;N!==null&&N.renderStart(w,F);let q=ye.enabled===!0&&ye.isPresenting===!0,Z=D!==null&&(G===null||q)&&D.begin(P,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ye.enabled!==!0||ye.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(ye.cameraAutoUpdate===!0&&ye.updateCamera(F),F=ye.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,F,G),M=ie.get(w,L.length),M.init(F),M.state.textureUnits=St.getTextureUnits(),L.push(M),k.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?S.setFromArrayCamera(F):$.setFromProjectionMatrix(k,mc,F.reversedDepth),R=this.localClippingEnabled,y=ae.init(this.clippingPlanes,R),b=Qt.get(w,E.length),b.init(),E.push(b),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let mt=P.xr.getDepthSensingMesh();mt!==null&&bo(mt,F,-1/0,P.sortObjects)}bo(w,F,0,P.sortObjects),b.finish(),N!==null&&N.updateLights(M.state.lightsArray),P.sortObjects===!0&&b.sort(Ct,Nt),I=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,I&&xt.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),y===!0&&ae.beginShadows();let Y=M.state.shadowsArray;if(it.render(Y,w,F),y===!0&&ae.endShadows(),(Z&&D.hasRenderPass())===!1){let mt=b.opaque,yt=b.transmissive;if(M.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(yt.length>0)for(let wt=0,Pt=Mt.length;wt<Pt;wt++)oh(mt,yt,w,Mt[wt]);I&&xt.render(w);for(let wt=0,Pt=Mt.length;wt<Pt;wt++){let Zt=Mt[wt];ah(b,w,Zt,Zt.viewport)}}else yt.length>0&&oh(mt,yt,w,F),I&&xt.render(w),ah(b,w,F)}G!==null&&U===0&&(St.updateMultisampleRenderTarget(G),St.updateRenderTargetMipmap(G)),Z&&D.end(P),w.isScene===!0&&w.onAfterRender(P,w,F),Se.resetDefaultState(),st=-1,lt=null,L.pop(),L.length>0?(M=L[L.length-1],St.setTextureUnits(M.state.textureUnits),y===!0&&ae.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,E.pop(),b=E.length>0?E[E.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,F,q){let Z=_t.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),_t.get(w.texture).__webglTexture=F,_t.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let q=_t.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,q=0){G=w,H=F,U=q;let Z=null,Y=!1,mt=!1;if(w){let yt=_t.get(w);if(yt.__useDefaultFramebuffer!==void 0)return nt.bindFramebuffer(O.FRAMEBUFFER,yt.__webglFramebuffer),rt.copy(w.viewport),X.copy(w.scissor),tt=w.scissorTest,nt.viewport(rt),nt.scissor(X),nt.setScissorTest(tt),void(st=-1);if(yt.__webglFramebuffer===void 0)St.setupRenderTarget(w);else if(yt.__hasExternalTextures)St.rebindTextures(w,_t.get(w.texture).__webglTexture,_t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Pt=w.depthTexture;if(yt.__boundDepthTexture!==Pt){if(Pt!==null&&_t.has(Pt)&&(w.width!==Pt.image.width||w.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(w)}}let Mt=w.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let wt=_t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Z=Array.isArray(wt[F])?wt[F][q]:wt[F],Y=!0):Z=w.samples>0&&St.useMultisampledRTT(w)===!1?_t.get(w).__webglMultisampledFramebuffer:Array.isArray(wt)?wt[q]:wt,rt.copy(w.viewport),X.copy(w.scissor),tt=w.scissorTest}else rt.copy(et).multiplyScalar(Tt).floor(),X.copy(ct).multiplyScalar(Tt).floor(),tt=C;if(q!==0&&(Z=z),nt.bindFramebuffer(O.FRAMEBUFFER,Z)&&nt.drawBuffers(w,Z),nt.viewport(rt),nt.scissor(X),nt.setScissorTest(tt),Y){let yt=_t.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,q)}else if(mt){let yt=F;for(let Mt=0;Mt<w.textures.length;Mt++){let wt=_t.get(w.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,wt.__webglTexture,q,yt)}}else if(w!==null&&q!==0){let yt=_t.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,q)}st=-1},this.readRenderTargetPixels=function(w,F,q,Z,Y,mt,yt,Mt=0){if(!w||!w.isWebGLRenderTarget)return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt],Array.isArray(wt)&&(wt=wt[0])),wt){nt.bindFramebuffer(O.FRAMEBUFFER,wt);try{let Pt=w.textures[Mt],Zt=Pt.format,Jt=Pt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let Et=dh(Pt);if(Et.__formatReadable===!1)return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");F>=0&&F<=w.width-Z&&q>=0&&q<=w.height-Y&&O.readPixels(F,q,Z,Y,le.convert(Zt),le.convert(Jt),mt)}finally{let Pt=G!==null?_t.get(G).__webglFramebuffer:null;nt.bindFramebuffer(O.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,F,q,Z,Y,mt,yt,Mt=0){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt],Array.isArray(wt)&&(wt=wt[0])),wt){if(F>=0&&F<=w.width-Z&&q>=0&&q<=w.height-Y){nt.bindFramebuffer(O.FRAMEBUFFER,wt);let Pt=w.textures[Mt],Zt=Pt.format,Jt=Pt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let Et=dh(Pt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,qt),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(F,q,Z,Y,le.convert(Zt),le.convert(Jt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ee=G!==null?_t.get(G).__webglFramebuffer:null;nt.bindFramebuffer(O.FRAMEBUFFER,Ee);let ge=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Gu(O,ge,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,qt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(qt),O.deleteSync(ge),mt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,q=0){let Z=Math.pow(2,-q),Y=Math.floor(w.image.width*Z),mt=Math.floor(w.image.height*Z),yt=F!==null?F.x:0,Mt=F!==null?F.y:0;St.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,yt,Mt,Y,mt),nt.unbindTexture()},this.copyTextureToTexture=function(w,F,q=null,Z=null,Y=0,mt=0){let yt,Mt,wt,Pt,Zt,Jt,Et,qt,Ee,ge=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(q!==null)yt=q.max.x-q.min.x,Mt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,Zt=q.min.y,Jt=q.isBox3?q.min.z:0;else{let yn=Math.pow(2,-Y);yt=Math.floor(ge.width*yn),Mt=Math.floor(ge.height*yn),wt=w.isDataArrayTexture?ge.depth:w.isData3DTexture?Math.floor(ge.depth*yn):1,Pt=0,Zt=0,Jt=0}Z!==null?(Et=Z.x,qt=Z.y,Ee=Z.z):(Et=0,qt=0,Ee=0);let ve=le.convert(F.format),Yt=le.convert(F.type),de;F.isData3DTexture?(St.setTexture3D(F,0),de=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(St.setTexture2DArray(F,0),de=O.TEXTURE_2D_ARRAY):(St.setTexture2D(F,0),de=O.TEXTURE_2D),nt.activeTexture(O.TEXTURE0),nt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),nt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),nt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Ce=nt.getParameter(O.UNPACK_ROW_LENGTH),Ot=nt.getParameter(O.UNPACK_IMAGE_HEIGHT),kt=nt.getParameter(O.UNPACK_SKIP_PIXELS),sn=nt.getParameter(O.UNPACK_SKIP_ROWS),wo=nt.getParameter(O.UNPACK_SKIP_IMAGES);nt.pixelStorei(O.UNPACK_ROW_LENGTH,ge.width),nt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge.height),nt.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),nt.pixelStorei(O.UNPACK_SKIP_ROWS,Zt),nt.pixelStorei(O.UNPACK_SKIP_IMAGES,Jt);let yr=w.isDataArrayTexture||w.isData3DTexture,Mr=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let yn=_t.get(w),Ui=_t.get(F),Pn=_t.get(yn.__renderTarget),To=_t.get(Ui.__renderTarget);nt.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),nt.bindFramebuffer(O.DRAW_FRAMEBUFFER,To.__webglFramebuffer);for(let Oi=0;Oi<wt;Oi++)yr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.get(w).__webglTexture,Y,Jt+Oi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.get(F).__webglTexture,mt,Ee+Oi)),O.blitFramebuffer(Pt,Zt,Pt+yt,Zt+Mt,Et,qt,Et+yt,qt+Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);nt.bindFramebuffer(O.READ_FRAMEBUFFER,null),nt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||_t.has(w)){let yn=_t.get(w),Ui=_t.get(F);nt.bindFramebuffer(O.READ_FRAMEBUFFER,W),nt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Q);for(let Pn=0;Pn<wt;Pn++)yr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yn.__webglTexture,Y,Jt+Pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yn.__webglTexture,Y),Mr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ui.__webglTexture,mt,Ee+Pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ui.__webglTexture,mt),Y!==0?O.blitFramebuffer(Pt,Zt,Pt+yt,Zt+Mt,Et,qt,Et+yt,qt+Mt,O.COLOR_BUFFER_BIT,O.NEAREST):Mr?O.copyTexSubImage3D(de,mt,Et,qt,Ee+Pn,Pt,Zt,yt,Mt):O.copyTexSubImage2D(de,mt,Et,qt,Pt,Zt,yt,Mt);nt.bindFramebuffer(O.READ_FRAMEBUFFER,null),nt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Mr?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(de,mt,Et,qt,Ee,yt,Mt,wt,ve,Yt,ge.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(de,mt,Et,qt,Ee,yt,Mt,wt,ve,ge.data):O.texSubImage3D(de,mt,Et,qt,Ee,yt,Mt,wt,ve,Yt,ge):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,Et,qt,yt,Mt,ve,Yt,ge.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,Et,qt,ge.width,ge.height,ve,ge.data):O.texSubImage2D(O.TEXTURE_2D,mt,Et,qt,yt,Mt,ve,Yt,ge);nt.pixelStorei(O.UNPACK_ROW_LENGTH,Ce),nt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ot),nt.pixelStorei(O.UNPACK_SKIP_PIXELS,kt),nt.pixelStorei(O.UNPACK_SKIP_ROWS,sn),nt.pixelStorei(O.UNPACK_SKIP_IMAGES,wo),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(de),nt.unbindTexture()},this.initRenderTarget=function(w){_t.get(w).__webglFramebuffer===void 0&&St.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?St.setTextureCube(w,0):w.isData3DTexture?St.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?St.setTexture2DArray(w,0):St.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){H=0,U=0,G=null,nt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var vs=class{constructor({p:t=0,size:e=.4,jitter:n=0,quiverJitter:r=n}={}){let s=Math.min(1,Math.max(0,(e-.12)/.58)),a=(1.14+(.88-1.14)*s)*(1+n*.03),o=1+s;Object.assign(this,{fs:a,p:t,v:0,target:t,locked:t>=1,atRest:!0,kUp:62*a*a,cUp:5*a*(1-.5*s),wL:2*Math.PI*4.5*(1+r*.03),zL:.04/Math.sqrt(o),dragL:3.5/Math.sqrt(o),fricL:2.2*a*(1+.8*s),kDn:10*a*a,cDn:4.5*a,gDn:5*a*a,antic:1.2*a,rest:.25,minBounce:.5*a})}reset(t=0){return Object.assign(this,{p:t,v:0,target:t,locked:t>=1,atRest:!0}),this}set(t){t!==this.target&&(t===0&&this.atRest&&this.p>=1&&(this.v=this.antic),this.target=t,this.atRest=!1,t===0&&(this.locked=!1))}step(t){let e=Math.max(1,Math.ceil(t*240)),n=t/e;for(let r=0;r<e&&!this.atRest;r++){let s;this.target===1?(!this.locked&&this.p>=1&&(this.locked=!0),s=this.locked?-this.wL*this.wL*(this.p-1)-(2*this.zL*this.wL+this.dragL*Math.abs(this.v)+this.fricL/(Math.abs(this.v)+.05))*this.v:this.kUp*(1-this.p)-this.cUp*this.v):(s=-this.kDn*this.p-this.cDn*this.v-this.gDn,this.v>0&&(s-=this.cUp*this.v*Math.min(1,this.p)),this.p>1&&(s-=this.wL*this.wL*(this.p-1)+2*this.zL*this.wL*this.v)),this.v+=s*n,this.p+=this.v*n,this.p<=0&&this.target===0&&(this.p=0,this.v=this.v<-this.minBounce?-this.v*this.rest:0,this.v===0&&(this.atRest=!0)),this.target===1&&Math.abs(this.p-1)<.002&&Math.abs(this.v)<.024&&(this.p=1,this.v=0,this.atRest=!0)}return this.p}};function Cd(i=1){let t=i>>>0||2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function no(i){let t=i.replace("#",""),e=parseInt(t.length===3?t.split("").map(n=>n+n).join(""):t,16);return[e>>16&255,e>>8&255,e&255]}function Pd(i,t,e){return"#"+(Array.isArray(i)?i:[i,t,e]).map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join("")}function io(i,t,e){let n=no(i),r=no(t);return Pd(n.map((s,a)=>s+(r[a]-s)*e))}function kc(i,t){return t<0?io(i,"#2b1a0e",Math.min(1,-t)):io(i,"#fff7e8",Math.min(1,t))}function eo(i,t){let[e,n,r]=no(i);return`rgba(${e},${n},${r},${t})`}function Id(i,t){if(typeof OffscreenCanvas!="undefined"&&typeof document=="undefined")return new OffscreenCanvas(i,t);let e=document.createElement("canvas");return e.width=i,e.height=t,e}function zc(i,t,e){let n=new Float32Array(t*t);for(let a=0;a<n.length;a++)n[a]=e();let r=new Float32Array(i*i),s=t/i;for(let a=0;a<i;a++){let o=a*s,l=Math.floor(o),c=o-l,h=c*c*(3-2*c),u=l%t*t,f=(l+1)%t*t;for(let d=0;d<i;d++){let p=d*s,g=Math.floor(p),v=p-g,m=v*v*(3-2*v),_=g%t,x=(g+1)%t,T=n[u+_]+(n[u+x]-n[u+_])*m,b=n[f+_]+(n[f+x]-n[f+_])*m;r[a*i+d]=T+(b-T)*h}}return r}function Ld({size:i=512,color:t="#f3ead9",seed:e=7,fibres:n=1,mottle:r=.07,grain:s=.045,tooth:a=.07,inclusions:o=1,direction:l=.35}={}){let c=Cd(e),h=Id(i,i),u=h.getContext("2d");u.fillStyle=t,u.fillRect(0,0,i,i);let f=zc(i,6,c),d=zc(i,24,c),p=zc(i,Math.max(8,Math.round(i/5)),c),g=u.getImageData(0,0,i,i),v=g.data;for(let b=0,M=0;b<f.length;b++,M+=4){let E=1+r*((f[b]-.5)*1.4+(d[b]-.5)*.6)+a*(p[b]-.5)*2+s*(c()-.5)*2;v[M]*=E,v[M+1]*=E,v[M+2]*=E*.995}u.putImageData(g,0,0);let m=Math.round(i*i/260*n),_=eo(io(t,"#ffffff",.7),.24),x=eo(kc(t,-.45),.14);u.lineCap="round";for(let b=0;b<m;b++){let M=c()*i,E=c()*i,L=c()<l?.15*(c()-.5):c()*Math.PI,D=3+c()*c()*30,P=(c()-.5)*D*.5,V=Math.cos(L)*D,N=Math.sin(L)*D;u.strokeStyle=c()<.72?_:x,u.lineWidth=.6+c()*1;for(let z of[-i,0,i])for(let W of[-i,0,i])M+z+D<0||M+z-D>i||E+W+D<0||E+W-D>i||(u.beginPath(),u.moveTo(M+z,E+W),u.quadraticCurveTo(M+z+V*.5-N/D*P,E+W+N*.5+V/D*P,M+z+V,E+W+N),u.stroke())}let T=Math.round(i*i/9e3*o);for(let b=0;b<T;b++)u.fillStyle=c()<.6?eo(kc(t,-.6),.25+c()*.3):eo("#ffffff",.35),u.beginPath(),u.ellipse(c()*i,c()*i,.4+c()*.9,.3+c()*.6,c()*3,0,Math.PI*2),u.fill();return h}function Dd(i,t=2){let e=i.width,n=i.height,r=i.getContext("2d").getImageData(0,0,e,n).data,s=new Float32Array(e*n);for(let u=0,f=0;u<s.length;u++,f+=4)s[u]=(r[f]*.299+r[f+1]*.587+r[f+2]*.114)/255;let a=Id(e,n),o=a.getContext("2d"),l=o.createImageData(e,n),c=l.data,h=(u,f)=>s[(f+n)%n*e+(u+e)%e];for(let u=0;u<n;u++)for(let f=0;f<e;f++){let d=h(f+1,u-1)+2*h(f+1,u)+h(f+1,u+1)-(h(f-1,u-1)+2*h(f-1,u)+h(f-1,u+1)),p=h(f-1,u+1)+2*h(f,u+1)+h(f+1,u+1)-(h(f-1,u-1)+2*h(f,u-1)+h(f+1,u-1)),g=-d*t,v=p*t,m=1,_=Math.hypot(g,v,m);g/=_,v/=_,m/=_;let x=(u*e+f)*4;c[x]=(g*.5+.5)*255,c[x+1]=(v*.5+.5)*255,c[x+2]=(m*.5+.5)*255,c[x+3]=255}return o.putImageData(l,0,0),a}function Nd(i,{color:t="#f6efe2",seed:e=7,size:n=512,unitsPerTile:r=6,normalStrength:s=2.5,fibres:a=1,mottle:o=.05}={}){let l=Ld({size:n,color:t,seed:e,fibres:a,mottle:o}),c=i.capabilities.getMaxAnisotropy(),h=new ii(l);h.colorSpace=di,h.wrapS=h.wrapT=ls,h.anisotropy=c,h.repeat.set(1/r,1/r);let u=new ii(Dd(l,s));return u.wrapS=u.wrapT=ls,u.anisotropy=c,u.repeat.set(1/r,1/r),{sheet:l,map:h,normalMap:u,unitsPerTile:r}}var zS={wrap:{value:.3},leak:{value:new Dt("#a0602c")},trans:{value:.3},transTint:{value:new Dt("#ffb070")}};var kS=new A,GS=new A;var Ud=`
#include <packing>
uniform sampler2D tColor; uniform sampler2D tDepth;
uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform vec4 uDof;  // focusY (0..1 from bottom), focus view depth, band, ramp
uniform vec4 uDof2; // max blur px, near gain, far gain, depth weight
uniform float uKD;  // relative depth error -> frame-height fraction: 1 / (fovY * cot(pitch))
varying vec2 vUv;
float rawDepth( vec2 uv ) { return textureLod( tDepth, uv, 0.0 ).r; }
float viewDepth( vec2 uv ) { return -perspectiveDepthToViewZ( rawDepth( uv ), uNear, uFar ); }
float coc( vec2 uv ) {
  float z = viewDepth( uv );
  float c = mix( uv.y - uDof.x, ( z - uDof.y ) / uDof.y * uKD, uDof2.w );
  float a = clamp( ( abs( c ) - uDof.z * 0.5 ) / uDof.w, 0.0, 1.0 );
  a = a * a * ( 3.0 - 2.0 * a ) * 0.35 + a * 0.65;
  return min( a * ( c < 0.0 ? uDof2.y : uDof2.z ), 1.0 ) * uDof2.x;
}
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
// white-noise hash (no diagonal structure: interleaved gradient noise needs TAA to vanish, without it the blur shows
// a fine diagonal hatch that the references do not have)
float hash12( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }
`,HS=Ud+`
uniform float uBoost;
void main() {
  vec2 texel = 1.0 / uRes;
  vec3 base = textureLod( tColor, vUv, 0.0 ).rgb;
  float c = coc( vUv );
  if ( c < 0.6 ) { gl_FragColor = vec4( base, 1.0 ); return; }
  float phi = hash12( gl_FragCoord.xy ) * 6.2831853;
  vec3 acc = base; float wsum = 1.0;
  for ( int i = 0; i < TAPS; i ++ ) {
    float tr = pow( ( float( i ) + 0.5 ) / float( TAPS ), 0.75 );   // centre-dense radii ...
    float t = float( i ) * 2.39996323 + phi;
    vec2 o = vec2( cos( t ), sin( t ) ) * tr * c;
    vec2 uv = vUv + o * texel;
    float d = length( o );
    float w = smoothstep( d - 1.0, d + 1.0, coc( uv ) ) * pow( tr, 0.6667 ); // ... re-weighted to the area; tap must reach us
    vec3 s = min( textureLod( tColor, uv, 0.0 ).rgb, vec3( 24.0 ) );
    w *= 1.0 + uBoost * min( dot( s, vec3( 0.2126, 0.7152, 0.0722 ) ), 6.0 );
    acc += s * w; wsum += w;
  }
  gl_FragColor = vec4( acc / wsum, 1.0 );
}
`,VS=Ud+`
uniform sampler2D tSharp;
uniform mat4 uInvProj; uniform mat4 uCamWorld; uniform vec3 uFocusW; uniform vec3 uRight; uniform float uFallR;
uniform vec4 uGrade;   // exposure, contrast, saturation, shadow lift
uniform vec3 uTint; uniform vec3 uShadowTint; uniform float uGreen;
uniform vec4 uFall;    // falloff, tint, edge line strength, edge line px
uniform vec3 uEdgeCol;
uniform vec4 uAo;      // strength, world radius, bias, -
uniform vec3 uAoTint; uniform vec2 uProjXY;
uniform vec3 uHaze; uniform vec3 uHazeP;
uniform vec4 uLens;    // vignette, grain, grain px, chroma px
uniform vec3 uVignetteColor; uniform float uTime; uniform float uSharpen;
vec3 aces( vec3 x ) { return clamp( ( x * ( 2.51 * x + 0.03 ) ) / ( x * ( 2.43 * x + 0.59 ) + 0.14 ), 0.0, 1.0 ); }
vec3 toSRGB( vec3 c ) { c = max( c, 0.0 ); return mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); }
float luma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
vec3 viewAt( vec2 uv ) { vec4 v = uInvProj * vec4( uv * 2.0 - 1.0, rawDepth( uv ) * 2.0 - 1.0, 1.0 ); return v.xyz / v.w; }
float contactAO( vec2 uv, vec2 texel ) {
  vec3 P = viewAt( uv );
  if ( -P.z > uFar * 0.9 ) return 1.0;
  vec3 pr = viewAt( uv + vec2( texel.x, 0.0 ) ), pl = viewAt( uv - vec2( texel.x, 0.0 ) );
  vec3 pu = viewAt( uv + vec2( 0.0, texel.y ) ), pd = viewAt( uv - vec2( 0.0, texel.y ) );
  vec3 dx = abs( pr.z - P.z ) < abs( P.z - pl.z ) ? pr - P : P - pl;   // smaller-difference neighbours: no smear
  vec3 dy = abs( pu.z - P.z ) < abs( P.z - pd.z ) ? pu - P : P - pd;   // across silhouettes
  vec3 N = normalize( cross( dx, dy ) );
  float R = uAo.y;
  vec2 rUv = R * uProjXY / ( 2.0 * max( -P.z, 1e-3 ) );
  float phi = ign( gl_FragCoord.xy * 1.37 ) * 6.2831853, occ = 0.0;
  for ( int i = 0; i < 10; i ++ ) {
    float r = sqrt( ( float( i ) + 0.5 ) / 10.0 ), t = float( i ) * 2.39996323 + phi;
    vec3 v = viewAt( uv + vec2( cos( t ), sin( t ) ) * r * rUv ) - P;
    float dv = dot( v, v );
    float fall = clamp( 1.0 - dv / ( R * R ), 0.0, 1.0 );
    occ += min( max( dot( v, N ) - uAo.z, 0.0 ) / ( dv + 1e-4 ) * R, 1.6 ) * fall;
  }
  return clamp( 1.0 - uAo.x * occ / 10.0, 0.0, 1.0 );
}
vec3 worldAt( vec2 uv, float depth ) {
  vec4 v = uInvProj * vec4( uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0 );
  return ( uCamWorld * vec4( v.xyz / v.w, 1.0 ) ).xyz;
}
void main() {
  vec2 texel = 1.0 / uRes;
  vec2 d = vUv - 0.5;
  float c = coc( vUv );
  // the DOF pass output, with a tiny lateral chromatic aberration toward the frame edges
  vec2 ca = d * dot( d, d ) * 4.0 * uLens.w * texel;
  vec3 col = vec3( texture2D( tColor, vUv + ca ).r, texture2D( tColor, vUv ).g, texture2D( tColor, vUv - ca ).b );
  // inside the blur: average away the gather's residual sampling noise (the references' blur is creamy)
  if ( c > 2.0 ) {
    float rr = min( c * 0.18, 3.0 ); vec3 sm = col;
    for ( int k = 0; k < 6; k ++ ) { float a = float( k ) * 1.0471976 + 0.5; sm += texture2D( tColor, vUv + vec2( cos( a ), sin( a ) ) * rr * texel ).rgb; }
    col = mix( col, sm / 7.0, smoothstep( 2.0, 5.0, c ) );
  }
  // in focus: a light unsharp mask (the bite of a macro lens)
  if ( c < 0.6 && uSharpen > 0.0 ) {
    vec3 n = texture2D( tSharp, vUv + vec2( texel.x, 0.0 ) ).rgb + texture2D( tSharp, vUv - vec2( texel.x, 0.0 ) ).rgb
           + texture2D( tSharp, vUv + vec2( 0.0, texel.y ) ).rgb + texture2D( tSharp, vUv - vec2( 0.0, texel.y ) ).rgb;
    col += clamp( ( col - n * 0.25 ) * uSharpen, -0.25, 0.25 ) * ( 1.0 - c / 0.6 );
  }
  float depth = rawDepth( vUv );
  vec3 wp = worldAt( vUv, depth );
  // contact occlusion in the world's shadow tint (faded out inside the blur, where a sharp AO edge would give it away)
  if ( uAo.x > 0.0 ) col *= mix( uAoTint, vec3( 1.0 ), mix( contactAO( vUv, texel ), 1.0, smoothstep( 2.0, 8.0, c ) ) );
  // light falloff across the frame (world space, so every material gets it): brighter / warmer toward the key side
  float t = clamp( dot( wp - uFocusW, uRight ) / uFallR, -1.0, 1.0 );
  col *= ( 1.0 - uFall.x * t ) * vec3( 1.0 - uFall.y * 0.5 * t, 1.0, 1.0 + uFall.y * t );
  // silhouette depth line: this pixel is in front of something much further away nearby -> slightly darker
  if ( uFall.z > 0.0 ) {
    float z = viewDepth( vUv ), r = uFall.w;
    float zf = max( max( viewDepth( vUv + vec2( r, 0.0 ) * texel ), viewDepth( vUv - vec2( r, 0.0 ) * texel ) ),
                    max( viewDepth( vUv + vec2( 0.0, r ) * texel ), viewDepth( vUv - vec2( 0.0, r ) * texel ) ) );
    float zs = 0.0035 * z;
    float line = smoothstep( zs, zs * 2.6, zf - z ) * uFall.z * ( 1.0 - smoothstep( 1.5, 4.0, c ) );
    col = mix( col, col * uEdgeCol, clamp( line, 0.0, 1.0 ) );
  }
  // grade: exposure x white balance -> ACES -> saturation -> sRGB -> contrast about 0.42
  col = aces( col * uGrade.x * uTint );
  float l = luma( col );
  col = max( mix( vec3( l ), col, uGrade.z ), 0.0 );
  col = toSRGB( col );
  col = ( col - 0.42 ) * uGrade.y + 0.42;
  // tame saturated yellow-green toward a muted paper green (hue-masked); under a warm key grey teals fall in the mask
  // too: greenDesat <= 0.1 for teal-led worlds, lower it when the brief's greens are fresh (look.md sections 7, 9)
  float gm = smoothstep( 0.1, 0.3, col.g - col.b ) * smoothstep( -0.2, -0.05, col.g - col.r ) * uGreen;
  col = mix( col, mix( vec3( luma( col ) ), col, 0.45 ) * vec3( 0.97, 1.0, 1.03 ), clamp( gm, 0.0, 1.0 ) );
  // lift the deepest tones toward shadowTint (the world's shadow hue: umber on a warm ground, navy at night), never black
  col += uShadowTint * uGrade.w * ( 1.0 - smoothstep( 0.0, 0.45, l ) );
  // haze toward an exact display colour with ground distance from the focus point, counted only away from the camera
  // and sideways (the near foreground of a wide shot must never pale)
  vec2 rel = wp.xz - uFocusW.xz; vec2 rg = normalize( uRight.xz ); vec2 fg = vec2( -rg.y, rg.x );
  float hd = length( vec2( dot( rel, rg ) * 0.75, max( 0.0, -dot( rel, fg ) ) ) );
  float h = depth >= 0.99999 ? 1.0 : smoothstep( uHazeP.x, uHazeP.y, hd );
  col = mix( col, uHaze, h * uHazeP.z );
  // mild warm vignette
  float vg = smoothstep( 0.2, 0.85, length( d * vec2( 1.0, 0.85 ) ) * 1.15 );
  col = mix( col, uVignetteColor, vg * uLens.x );
  // print grain: small, luma-shaped, deterministic per frame (fibre on the surfaces carries the paper, not this)
  vec2 gp = floor( gl_FragCoord.xy / uLens.z );
  float nz = hash12( gp + floor( uTime * 60.0 ) * 17.0 ) - 0.5;
  col += nz * uLens.y * ( 0.35 + 1.3 * sqrt( max( l, 0.0 ) ) * ( 1.0 - 0.6 * l ) ) * ( 1.0 - smoothstep( 1.0, 4.0, c ) ); // none inside the blur: the shipped frames' blur is silky (grain there reads as a screen filter)
  gl_FragColor = vec4( clamp( col, 0.0, 1.0 ), 1.0 );
}
`;function Hc(i){let t=document.createElement("canvas");t.width=t.height=40;let e=t.getContext("2d");if(i==="flake"){e.fillStyle="rgba(255,250,238,.92)",e.beginPath(),e.arc(20,20,11,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,250,238,.8)",e.lineCap="round",e.lineWidth=4;for(let r=0;r<6;r++){let s=r*Math.PI/3;e.beginPath(),e.moveTo(20,20),e.lineTo(20+17*Math.cos(s),20+17*Math.sin(s)),e.stroke()}}else{let r=e.createRadialGradient(20,20,1,20,20,19);r.addColorStop(0,i==="shadow"?"rgba(103,67,105,.48)":"rgba(255,220,193,.96)"),r.addColorStop(1,"rgba(255,230,210,0)"),e.fillStyle=r,e.fillRect(0,0,40,40)}let n=new ii(t);return n.colorSpace=di,n}var ze=.014,ro=3.3,so=4.2,Gc=7,p_=180,Od=p_*4,at={pageFront:16775399,pageEdge:15784888,pageBack:15655112,crease:15257768,pageLine:14534816,treeA:2515242,treeB:3508024,treeC:4759626,treeD:5942613,treeSnow:15660282,trunk:7027231,star:16766720,ornRed:13378116,ornGold:13934615,ornBlue:3368635,ornSilver:13158612,ornWhite:16314600,santaRed:13375512,santaWhite:16315630,santaSkin:16763040,santaCheek:16751001,santaBelt:1710618,santaBuckle:13934615,santaBoot:2759178,sack:9136938,snowBody:15922943,coal:1710618,carrot:16742178,hatBlack:1710618,scarf:13378116,scarfStripe:2263108,wall:10516544,roofTile:9124378,door:5910544,winGlow:16763972,chimney:8930338,roofSnow:15660282,giftR:14492228,giftG:2263108,giftB:2245819,giftGold:14527010,ribbon:16314592,snow:15791359,smoke:14211288},_s=new Map;function Wn(i,t={}){var r,s,a,o,l;let e=`${i}|${t.ri||""}${t.em||0}${t.mt||0}${t.si||""}${t.tr||""}`;if(_s.has(e))return _s.get(e);let n=new Qr({color:i,roughness:(r=t.ri)!=null?r:.92,metalness:(s=t.mt)!=null?s:0,flatShading:!0,side:t.si===2?je:Gn,emissive:(a=t.em)!=null?a:0,emissiveIntensity:(o=t.ei)!=null?o:0,transparent:!!t.tr,opacity:(l=t.op)!=null?l:1});return _s.set(e,n),n}function jt(i,t,e,n,r){return new ue(new fn(i,t,e),Wn(n,r))}function Te(i,t,e,n,r,s){return new ue(new ri(i,t,e,n),Wn(r,s))}function Di(i,t,e,n,r){return new ue(new ir(i,t,e),Wn(n,r))}function te(i,t,e,n,r){return new ue(new or(i,t,e),Wn(n,r))}function fe(i,t){return i.position.copy(t.position),i}function f_(i,t,e){let n=new En;for(let r=0;r<10;r++){let s=r%2===0?i:t,a=r/10*Math.PI*2-Math.PI/2;r===0?n.moveTo(Math.cos(a)*s,Math.sin(a)*s):n.lineTo(Math.cos(a)*s,Math.sin(a)*s)}return n.closePath(),new ai(n,{depth:e,bevelEnabled:!1})}function m_(){let i=new he,t=new he,e=new he;for(let r=0;r<Gc;r++){let s=r*.012,a=ro-s,o=so-s*.5,l=-r*ze,c=r===0?at.pageFront:at.pageEdge,h=jt(a,ze,o,c,{si:2});h.position.set(a/2,l,0),t.add(h);let u=jt(a,ze,o,c,{si:2});u.position.set(-a/2,l,0),e.add(u)}for(let[r,s]of[[t,1],[e,-1]]){let a=Wn(12157833),o=ro-.34,l=so-.34,c=s*ro/2,h=new fn(o,.003,.025),u=new fn(.025,.003,l);for(let f of[-1,1]){let d=new ue(h,a);d.position.set(c,.017,f*l/2),r.add(d);let p=new ue(u,a);p.position.set(c+f*o/2,.017,0),r.add(p)}for(let f of[-1,1]){let d=g_();d.scale.setScalar(.6),d.position.set(s*(ro-.35),ze*.5,f*(so/2-.35)),d.rotation.y=s*f*.6,r.add(d)}}let n=jt(.09,ze*Gc*1.4,so+.08,at.crease,{si:2});return n.position.y=-ze*Gc*.5,i.add(n),i.add(t,e),{root:i,rPiv:t,lPiv:e}}function g_(){let i=new he,t=te(.06,4,3,at.treeA);t.scale.set(1,.35,2.2),t.rotation.z=.3;let e=te(.06,4,3,at.treeB);e.scale.set(1,.35,2.2),e.rotation.z=-.3,e.position.x=.045;let n=te(.022,4,3,at.ornRed);n.position.set(.02,.01,.04);let r=te(.018,4,3,at.ornRed);return r.position.set(.04,.01,.02),i.add(t,e,n,r),i}function v_(){let i=new he,t=[],e=jt(.25,.54,.22,8476234);e.position.y=.27,i.add(e);let n=[[.99,.52,1.12,2254422],[.8,1.04,.96,3047522],[.59,1.5,.85,4364410],[.37,1.93,.73,6925442]],r=(l,c)=>{let h=new En;return h.moveTo(0,c),h.bezierCurveTo(.27*l,.68*c,.44*l,.4*c,.9*l,.17*c),h.quadraticCurveTo(1.13*l,.03*c,.95*l,0),h.quadraticCurveTo(.75*l,-.08*c,.59*l,.032*c),h.quadraticCurveTo(.4*l,-.15*c,.19*l,-.025*c),h.quadraticCurveTo(0,-.165*c,-.19*l,-.025*c),h.quadraticCurveTo(-.4*l,-.15*c,-.59*l,.032*c),h.quadraticCurveTo(-.75*l,-.08*c,-.95*l,0),h.quadraticCurveTo(-1.13*l,.03*c,-.9*l,.17*c),h.bezierCurveTo(-.44*l,.4*c,-.27*l,.68*c,0,c),h};function s(l,c,h=.036){return new ue(new ai(l,{depth:h,bevelEnabled:!1,curveSegments:6}),[Wn(c),Wn(3560520)])}let a=[15228264,15777113,8701902,16044465,13014464];for(let[l,c]of[[-.14,0],[1.39,1],[3,2],[4.54,3]]){let h=new he;h.rotation.y=l,i.add(h),n.forEach(([u,f,d,p],g)=>{let v=.07+(3-g)*.051,m=s(r(u,d),p);m.position.set(0,f,v),h.add(m);let _=new En;_.moveTo(-.89*u,f+.052),_.quadraticCurveTo(-.45*u,f-.01,0,f+.08),_.quadraticCurveTo(.52*u,f+.167,.89*u,f+.065),_.quadraticCurveTo(.72*u,f-.07,.53*u,f+.005),_.quadraticCurveTo(.22*u,f-.101,0,f-.023),_.quadraticCurveTo(-.43*u,f-.085,-.89*u,f+.012),_.closePath();let x=s(_,16772311,.018);x.position.z=v+.03,h.add(x);let T=g===3?3:5;for(let b=0;b<T;b++){let M=b/(T-1),E=(M*2-1)*u*.71,L=f+.14+Math.sin(M*Math.PI)*d*.31,D=(g===3?.043:.058)*(1+.12*Math.cos(b*7)),P=a[(b*3+g+c)%a.length],V=new bi({color:P,emissive:P,emissiveIntensity:.1}),N=new ue(new ri(D,D,.032,b%3===1?4:10),V);N.rotation.x=Math.PI/2,N.rotation.y=b%3===1?.2:0,N.position.set(E,L,v+.087),h.add(N),t.push(V);let z=jt(.027,.027,.023,16177550);z.position.set(E,L+D+.009,v+.089),h.add(z);let W=jt(.022,.013,.009,16773841);W.rotation.z=.36,W.position.set(E-.015,L+.015,v+.107),h.add(W)}})}let o=new ue(f_(.24,.105,.055),new bi({color:16766067,emissive:16231491,emissiveIntensity:.45}));return o.rotation.z=Math.PI/5,o.rotation.y=-.12,o.position.set(0,2.79,.16),i.add(o),i.userData.twinkle=l=>{t.forEach((c,h)=>{c.emissiveIntensity=.1+.37*(.5+.5*Math.sin(l*(1.02+h%5*.13)+h*1.66))}),o.material.emissiveIntensity=.54+.16*Math.sin(l*1.65)},i.position.set(0,0,-.27),i}function __(){let i=new he,t=M=>{let E=jt(.14,.12,.2,at.santaBoot);return E.position.set(M,.06,.04),E};i.add(t(-.09),t(.09));for(let M of[-.09,.09]){let E=Te(.055,.065,.24,6,at.santaRed);E.position.set(M,.24,0),i.add(E)}let e=Te(.22,.26,.5,8,at.santaRed);e.position.y=.64,i.add(e);let n=Te(.27,.27,.05,8,at.santaWhite);n.position.y=.42,i.add(n);let r=Te(.265,.265,.055,8,at.santaBelt);r.position.y=.52,i.add(r);let s=jt(.075,.055,.03,at.santaBuckle,{mt:.55});s.position.set(0,.52,.265),i.add(s);let a=Te(.23,.23,.04,8,at.santaWhite);a.position.y=.88,i.add(a);let o=te(.19,8,6,at.santaSkin);o.position.y=1.08,i.add(o);for(let M of[-.065,.065]){let E=te(.038,5,4,16777215);E.position.set(M,1.12,.14),i.add(E)}for(let M of[-.065,.065]){let E=te(.022,4,4,at.coal);E.position.set(M,1.12,.165),i.add(E);let L=te(.008,3,3,16777215);L.position.set(M+.01,1.135,.18),i.add(L)}for(let M of[-.1,.1]){let E=te(.032,4,4,at.santaCheek,{tr:!0,op:.45});E.position.set(M,1.06,.15),i.add(E)}let l=te(.032,5,4,16755336);l.position.set(0,1.08,.18),i.add(l);let c=[];for(let M=0;M<=8;M++){let E=-.5+M/8*1;c.push(new A(Math.sin(E)*.06,1.015-Math.cos(E)*.015,.17))}i.add(new er(new ne().setFromPoints(c),new yi({color:at.santaCheek})));let h=Di(.19,.32,6,at.santaWhite);h.rotation.x=Math.PI,h.position.set(0,.88,.06),i.add(h);let u=te(.16,6,4,at.santaWhite);u.scale.set(1.2,.8,.6),u.position.set(0,.96,.1),i.add(u);for(let M of[-.055,.055]){let E=te(.045,4,3,at.santaWhite);E.scale.set(1,.5,.65),E.position.set(M,1.02,.155),i.add(E)}let f=Te(.21,.21,.035,8,at.santaWhite);f.position.y=1.22,i.add(f);let d=Di(.17,.38,8,at.santaRed);d.position.set(.02,1.43,0),d.rotation.z=.18,i.add(d);let p=te(.055,6,4,at.santaWhite);p.position.set(.08,1.6,0),i.add(p);let g=Te(.055,.045,.34,6,at.santaRed);g.position.set(-.32,.7,0),g.rotation.z=.35,i.add(g);let v=te(.05,4,4,at.santaWhite);v.position.set(-.46,.55,0),i.add(v);let m=te(.22,6,5,at.sack);m.scale.set(1,1.3,.75),m.position.set(-.52,.6,0),i.add(m);let _=Te(.08,.08,.025,6,at.santaRed);_.position.set(-.48,.82,0),i.add(_);let x=new he;x.position.set(.27,.86,0);let T=Te(.055,.045,.34,6,at.santaRed);T.position.y=.17,x.add(T);let b=te(.05,4,4,at.santaWhite);return b.position.y=.36,x.add(b),x.rotation.z=-.9,i.add(x),i.add(fe(jt(.45,ze,.28,at.pageFront),{position:new A(0,0,0)})),i.position.set(1.67,0,.65),i.scale.setScalar(1.02),{group:i,wavePiv:x}}function x_(){let i=new he;i.add(fe(te(.3,8,6,at.snowBody),{position:new A(0,.3,0)})),i.add(fe(te(.23,8,6,at.snowBody),{position:new A(0,.72,0)})),i.add(fe(te(.18,8,6,at.snowBody),{position:new A(0,1.06,0)}));for(let l of[-.055,.055])i.add(fe(te(.022,4,3,at.coal),{position:new A(l,1.11,.15)}));let t=Di(.025,.14,5,at.carrot);t.rotation.x=-Math.PI/2,t.position.set(0,1.06,.18),i.add(t);for(let l=0;l<5;l++){let c=(l-2)*.22,h=te(.014,3,3,at.coal);h.position.set(Math.sin(c)*.085,.99-Math.abs(c)*.02,.165),i.add(h)}for(let l=0;l<3;l++)i.add(fe(te(.02,4,3,at.coal),{position:new A(0,.56+l*.1,.22)}));let e=Te(.16,.16,.02,8,at.hatBlack);e.position.y=1.22,i.add(e);let n=Te(.11,.11,.2,8,at.hatBlack);n.position.y=1.33,i.add(n);let r=Te(.115,.115,.03,8,at.scarf);r.position.y=1.25,i.add(r);let s=Te(.21,.2,.06,8,at.scarf);s.position.y=.88,i.add(s);let a=jt(.045,.16,.03,at.scarf);a.position.set(.16,.78,.07),a.rotation.z=.35,i.add(a);let o=jt(.048,.025,.032,at.scarfStripe);o.position.set(.17,.74,.07),o.rotation.z=.35,i.add(o);for(let l of[-1,1]){let c=Te(.014,.01,.38,4,at.trunk);c.position.set(l*.32,.74,0),c.rotation.z=l*Math.PI/4,i.add(c);let h=Te(.008,.005,.1,3,at.trunk);h.position.set(l*.46,.92,0),h.rotation.z=l*.5,i.add(h)}return i.add(fe(jt(.4,ze,.3,at.pageFront),{position:new A(0,0,0)})),i.position.set(-1.43,0,1.01),i.scale.setScalar(.98),i}function y_(){let i=new he,t=jt(.95,.65,.72,at.wall);t.position.y=.325,i.add(t);for(let c=0;c<4;c++){let h=jt(.96,.008,.73,9070640);h.position.y=.12+c*.15,i.add(h)}let e=jt(.19,.38,.02,at.door);e.position.set(0,.19,.37),i.add(e);let n=jt(.22,.41,.015,4859920);n.position.set(0,.205,.365),i.add(n),i.add(fe(te(.016,4,3,at.santaBuckle,{mt:.5}),{position:new A(.06,.2,.39)}));let r=new ue(new lr(.05,.015,6,12),Wn(at.treeA));r.position.set(0,.32,.39),i.add(r),i.add(fe(te(.012,3,3,at.ornRed),{position:new A(0,.32,.41)}));let s=[];for(let c of[-.26,.26]){let h=jt(.17,.14,.02,at.winGlow,{em:at.winGlow,ei:.6});h.position.set(c,.4,.37),i.add(h),s.push(h);let u=jt(.17,.012,.025,at.wall);u.position.set(c,.4,.38),i.add(u);let f=jt(.012,.14,.025,at.wall);f.position.set(c,.4,.38),i.add(f);for(let d of[-1,1]){let p=jt(.04,.16,.015,at.treeA);p.position.set(c+d*.11,.4,.375),i.add(p)}}let a=jt(.14,.11,.02,at.winGlow,{em:at.winGlow,ei:.4});a.position.set(0,.38,-.37),i.add(a),s.push(a);for(let[c,h]of[[-1,.62],[1,-.62]]){let u=jt(.68,ze*2.5,.88,at.roofTile);u.position.set(c*.21,.74,0),u.rotation.z=h,i.add(u);let f=jt(.65,ze*3,.84,at.roofSnow);f.position.set(c*.2,.78,0),f.rotation.z=h,i.add(f)}i.add(fe(jt(.045,.045,.92,at.roofTile),{position:new A(0,.9,0)}));let o=jt(.13,.32,.13,at.chimney);o.position.set(.28,.98,-.16),i.add(o),i.add(fe(jt(.16,.025,.16,at.chimney),{position:new A(.28,1.15,-.16)})),i.add(fe(jt(.6,ze,.4,at.pageFront),{position:new A(0,0,0)})),i.position.set(-1.76,0,-1.03),i.scale.setScalar(1.06);let l=new A(.28,1.18,-.16);return{group:i,wins:s,chimTopLocal:l}}function M_(){let i=new he;return[{w:.22,h:.19,d:.22,c:at.giftR,x:.5,z:.4,ry:.2},{w:.16,h:.16,d:.16,c:at.giftG,x:.72,z:.18,ry:-.3},{w:.24,h:.13,d:.2,c:at.giftB,x:.32,z:.68,ry:.1},{w:.13,h:.22,d:.13,c:at.giftGold,x:.58,z:.58,ry:.4},{w:.18,h:.15,d:.18,c:at.giftR,x:.82,z:.48,ry:-.15}].forEach(e=>{let n=jt(e.w,e.h,e.d,e.c);n.position.set(e.x,e.h/2,e.z),n.rotation.y=e.ry,i.add(n);let r=jt(e.w+.008,e.h+.008,.022,at.ribbon);r.position.copy(n.position),r.rotation.y=e.ry,i.add(r);let s=jt(.022,e.h+.008,e.d+.008,at.ribbon);s.position.copy(n.position),s.rotation.y=e.ry,i.add(s);for(let a of[-.025,.025]){let o=te(.028,4,3,at.ribbon);o.position.set(e.x+a,e.h+.015,e.z),i.add(o)}}),i.position.set(-.15,0,.2),i}function S_(){let t=new Float32Array(1260),e=new Float32Array(420*3),n=6,r=5,s=-.3,a=5.5;for(let u=0;u<420;u++){let f=u*3;t[f]=(Math.random()-.5)*n*2,t[f+1]=Math.random()*r,t[f+2]=(Math.random()-.5)*a*2,e[f]=(Math.random()-.5)*.08,e[f+1]=-.25-Math.random()*.35,e[f+2]=(Math.random()-.5)*.08}let o=new ne;o.setAttribute("position",new Oe(t,3));let l=new Mi({color:at.snow,map:Hc("flake"),size:.053,sizeAttenuation:!0,transparent:!0,opacity:.82,depthWrite:!1}),c=new nr(o,l);function h(u,f){let d=o.attributes.position.array;for(let p=0;p<420;p++){let g=p*3;d[g]+=(e[g]+Math.sin(f*.4+p*.7)*.04)*u,d[g+1]+=e[g+1]*u,d[g+2]+=(e[g+2]+Math.cos(f*.35+p*1.1)*.03)*u,d[g+1]<s&&(d[g]=(Math.random()-.5)*n*2,d[g+1]=r+Math.random(),d[g+2]=(Math.random()-.5)*a*2)}o.attributes.position.needsUpdate=!0}return{mesh:c,update:h}}function b_(i){let e=[];for(let l=0;l<28;l++)e.push({x:i.x,y:i.y,z:i.z,vx:-.13+(Math.random()-.5)*.09,vy:.15+Math.random()*.13,vz:(Math.random()-.5)*.04,life:Math.random()*3,maxLife:2.5+Math.random()*2});let n=new Float32Array(84),r=new ne;r.setAttribute("position",new Oe(n,3));let s=new Mi({color:16377050,map:Hc("smoke"),size:.19,sizeAttenuation:!0,transparent:!0,opacity:.42,depthWrite:!1}),a=new nr(r,s);function o(l){for(let h=0;h<28;h++){let u=e[h];u.life+=l,u.life>=u.maxLife&&(u.x=i.x+(Math.random()-.5)*.03,u.y=i.y,u.z=i.z+(Math.random()-.5)*.03,u.life=0),u.x+=u.vx*l,u.y+=u.vy*l,u.z+=u.vz*l;let f=h*3;n[f]=u.x,n[f+1]=u.y,n[f+2]=u.z}r.attributes.position.needsUpdate=!0;let c=e.reduce((h,u)=>h+u.life/u.maxLife,0)/28;s.opacity=ds.lerp(.51,.23,c)}return{mesh:a,update:o}}function w_(){let i=new he;i.add(fe(jt(.65,.12,.22,at.santaRed),{position:new A(0,.06,0)})),i.add(fe(jt(.72,.025,.02,at.santaBuckle,{mt:.4}),{position:new A(0,-.02,0)})),i.add(fe(jt(.05,.22,.22,at.santaRed),{position:new A(-.32,.14,0)})),i.add(fe(te(.08,4,4,at.santaRed),{position:new A(-.1,.2,0)})),i.add(fe(te(.05,4,4,at.santaSkin),{position:new A(-.1,.3,0)})),i.add(fe(jt(.22,.1,.08,at.sack),{position:new A(.5,.1,0)})),i.add(fe(te(.04,4,4,at.sack),{position:new A(.66,.16,0)}));for(let o of[.025,-.025]){let l=Te(.007,.004,.09,3,at.trunk);l.position.set(.66,.23,o),l.rotation.z=o>0?.4:-.4,i.add(l)}i.add(fe(te(.02,4,3,at.ornRed,{em:at.ornRed,ei:.5}),{position:new A(.72,.16,0)}));let t=new ne;t.setAttribute("position",new Oe(new Float32Array([0,.15,0,.5,.12,0]),3)),i.add(new er(t,new yi({color:at.trunk}))),i.visible=!1,i.scale.setScalar(.7);let e=145+Math.random()*34,n=!1,r=0,s=9;function a(o){if(!n){e-=o,e<=0&&(n=!0,r=0,i.visible=!0);return}r+=o;let l=r/s;if(l>1){n=!1,i.visible=!1,e=142+Math.random()*52;return}i.position.set((l-.5)*12,3.1+Math.sin(l*Math.PI)*.36,-2.5+Math.sin(l*Math.PI*.6)*.6),i.rotation.z=-.08*Math.sin(l*Math.PI),i.rotation.y=.15}return{group:i,update:a}}function T_(){let i=new he;for(let a=0;a<6;a++){let o=jt(.03,.28,.03,at.santaWhite);o.position.set(2.1,.14,-.6+a*.28),i.add(o);let l=Di(.022,.05,4,at.santaWhite);l.position.set(2.1,.3,-.6+a*.28),i.add(l)}let t=jt(.018,.018,1.4,at.santaWhite);t.position.set(2.1,.19,-.18),i.add(t);let e=jt(.018,.018,1.4,at.santaWhite);e.position.set(2.1,.08,-.18),i.add(e);for(let a=0;a<4;a++){let o=a/4*Math.PI*2+.4,l=.65,c=Te(.018,.018,.22,5,at.ornRed);c.position.set(Math.cos(o)*l,.11,Math.sin(o)*l-.15),i.add(c);for(let u=0;u<3;u++){let f=Te(.021,.021,.02,5,at.santaWhite);f.position.set(Math.cos(o)*l,.04+u*.07,Math.sin(o)*l-.15),i.add(f)}let h=te(.025,4,3,at.ornRed);h.position.set(Math.cos(o)*l+.02,.23,Math.sin(o)*l-.15),i.add(h)}[{x:1.8,z:1,s:.4},{x:-1,z:1.2,s:.35},{x:.5,z:-1.4,s:.5},{x:-1.8,z:-.3,s:.3},{x:0,z:1,s:.3},{x:1.2,z:-.8,s:.25}].forEach(a=>{let o=jt(a.s,ze*.5,a.s*.8,at.treeSnow,{tr:!0,op:.45});o.position.set(a.x,ze*.3,a.z),i.add(o)});let r=new he;r.add(fe(Te(.025,.03,.15,5,at.trunk),{position:new A(0,.075,0)})),r.add(fe(Di(.18,.3,6,at.treeA),{position:new A(0,.3,0)})),r.add(fe(Di(.14,.25,6,at.treeB),{position:new A(0,.45,0)})),r.add(fe(Di(.08,.18,6,at.treeC),{position:new A(0,.58,0)})),r.position.set(1.8,0,-1),i.add(r);let s=r.clone();return s.position.set(-1.9,0,-.5),s.scale.setScalar(.8),i.add(s),i}function E_(i){let t=new is(16777215,.42),e=new cr(16774379,9989260,.99);i.add(e),i.add(t);let n=new Ei(16777215,.75);n.position.set(3,5,2),i.add(n);let r=new Ei(16772829,.25);r.position.set(-2,3,4),i.add(r);let s=new Ti(16755268,0,5.5);s.position.set(0,1.6,.5),i.add(s);let a=new Ti(16746547,0,4.5);a.position.set(-.8,.9,-.8),i.add(a);let o=new Ti(at.star,.35,3.5);o.position.set(0,2.8,-.15),i.add(o);let l=[{t:0,ac:16764074,ai:.42,sc:16755302,si:.7,nf:.15},{t:.125,ac:16750950,ai:.35,sc:16742195,si:.55,nf:.35},{t:.25,ac:8943462,ai:.25,sc:13404228,si:.3,nf:.75},{t:.375,ac:5596791,ai:.18,sc:8943445,si:.18,nf:.9},{t:.5,ac:3359846,ai:.14,sc:4478327,si:.1,nf:1},{t:.625,ac:2241365,ai:.12,sc:3359846,si:.08,nf:1},{t:.75,ac:6715272,ai:.22,sc:8952234,si:.25,nf:.6},{t:.875,ac:15654348,ai:.38,sc:16768443,si:.55,nf:.25},{t:1,ac:16764074,ai:.42,sc:16755302,si:.7,nf:.15}],c=new Dt,h=new Dt;function u(d){let p=l[0],g=l[1];for(let m=0;m<l.length-1;m++)if(d>=l[m].t&&d<=l[m+1].t){p=l[m],g=l[m+1];break}let v=(d-p.t)/(g.t-p.t||1);return{ac:c.set(p.ac).lerp(h.set(g.ac),v).clone(),ai:p.ai+(g.ai-p.ai)*v,sc:c.set(p.sc).lerp(h.set(g.sc),v).clone(),si:p.si+(g.si-p.si)*v,nf:p.nf+(g.nf-p.nf)*v}}function f(d){let p=d%Od/Od,g=u(p);t.color.copy(g.ac),t.intensity=g.ai*.65,e.intensity=.99-g.nf*.26,n.color.copy(g.sc),n.intensity=g.si*.85;let v=p*Math.PI*2;n.position.set(Math.cos(v)*4.5,Math.abs(Math.sin(v))*3+4.2,2.5);let m=g.nf;s.intensity=m*1.3+Math.sin(d*7.5)*.12*m,a.intensity=m*.9+Math.cos(d*6.3+1)*.1*m,o.intensity=.3+m*.8+Math.sin(d*2)*.08,r.intensity=.61*(1-m*.31)}return{update:f}}function Fd(i,{reducedMotion:t=!1}={}){_s.clear();let e=new Ka({canvas:i,alpha:!0,antialias:!0});e.setPixelRatio(Math.min(devicePixelRatio,1.65)),e.outputColorSpace=di,e.toneMapping=as,e.toneMappingExposure=1.05;let n=new Br,r=new Le(38,1,.1,100),s=8.75,a=1,o=.15,l=new A(0,.75,0);function c(){r.position.set(s*Math.sin(a)*Math.sin(o),s*Math.cos(a),s*Math.sin(a)*Math.cos(o)).add(l),r.lookAt(l)}c();let h=Nd(e,{color:"#fdf9ef",seed:104,size:256,unitsPerTile:1,fibres:.9,mottle:.013,normalStrength:0});Wn(at.pageFront,{si:2}).map=h.map;let u=m_();n.add(u.root);let f=new he;f.position.y=ze+.001,u.root.add(f);let d=v_();f.add(d);let p=__();f.add(p.group);let g=x_();f.add(g);let v=y_();f.add(v.group);let m=M_();f.add(m);let _=T_();f.add(_);let x=[d,p.group,g,v.group,m,_].map((rt,X)=>{let tt=new he;return tt.position.copy(rt.position),rt.position.set(0,0,0),f.add(tt),tt.add(rt),{pivot:tt,d:X*.035}}),T=new tr({map:Hc("shadow"),transparent:!0,depthWrite:!1}),b=x.slice(0,5).map(({pivot:rt},X)=>{let tt=new ue(new kn([2.7,1.03,.91,1.6,1.62][X],[1.72,.77,.7,1.28,.87][X]),T);return tt.rotation.x=-Math.PI/2,tt.position.set(rt.position.x-.05,.025,rt.position.z+.07),tt.renderOrder=1,f.add(tt),tt}),M=S_();n.add(M.mesh);let E=v.group,L=x[3].pivot.position,D=new A(L.x+v.chimTopLocal.x*E.scale.x,v.chimTopLocal.y*E.scale.y,L.z+v.chimTopLocal.z*E.scale.z),P=b_(D);f.add(P.mesh);let V=w_();n.add(V.group);let N=E_(n),z=new vs({size:.52});function W(rt){let X=(1-rt)*Math.PI*.5;u.rPiv.rotation.z=X*.25,u.lPiv.rotation.z=-X*1.73;for(let{pivot:tt,d:ht}of x){let ut=ds.clamp((rt-ht)/(1-ht),0,1.04);tt.rotation.x=-(1-ut)*Math.PI*.48}f.visible=rt>.25;for(let tt of b)tt.visible=rt>.8;M.mesh.visible=rt>.25,M.mesh.material.opacity=Math.min(1,(rt-.25)*2.5)*.82,P.mesh.visible=rt>.45}W(0);let Q=0;function H(rt){z.set(rt?1:0)}function U(rt,X){o+=rt*.005,a=Math.max(.25,Math.min(1.48,a-X*.005)),c()}function G(){let rt=i.clientWidth||i.width,X=i.clientHeight||i.height;if(!rt||!X)return;let tt=rt/X;r.aspect=tt,tt<1?(r.fov=38+(1-tt)*22,s=8.75+(1-tt)*7.55):(r.fov=38,s=8.75+Math.max(0,1.33-tt)*1.48),r.updateProjectionMatrix(),e.setSize(rt,X,!1),c()}function st(rt,X){let tt=Math.min(X,.1);if(z.step(tt),W(t?z.target:z.p),N.update(rt),M.mesh.visible&&M.update(tt,rt),P.mesh.visible&&P.update(tt),t||V.update(tt),d.userData.twinkle(t?0:rt),z.p>.4){Q+=tt;let ht=Math.pow(Math.max(0,Math.cos(Q*.36)),5);p.wavePiv.rotation.z=-.9+(t?0:Math.sin(Q*3.5)*.27*ht),p.group.rotation.z=t?0:Math.sin(Q*1.45)*.032}v.wins.forEach((ht,ut)=>{ht.material.emissiveIntensity=.5+.18*Math.sin(rt*3.3+ut*2.1)}),e.render(n,r)}function lt(){e.dispose(),n.traverse(rt=>{rt.geometry&&rt.geometry.dispose(),rt.material&&(Array.isArray(rt.material)?rt.material.forEach(X=>X.dispose()):rt.material.dispose())}),_s.clear()}return G(),{setOpen:H,orbit:U,resize:G,draw:st,dispose:lt,inspect(){return{progress:z.p,azimuth:o,elevation:a,draws:e.info.render.calls,triangles:e.info.render.triangles,sleighVisible:V.group.visible}}}}var Ni=(i,t,e)=>Math.max(t,Math.min(e,i));function Bd(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Vc(i){return 440*Math.pow(2,(i-69)/12)}var zd=i=>Ni(4.1-(i-48)*.045,1.5,4.6);function A_(i,t=1,e=48e3,{duration:n=null,warmth:r=1}={}){let s=Vc(i),a=n!=null?n:zd(i),o=Math.max(1,Math.ceil(a*e)),l=new Float32Array(o),c=Bd(t*7919+Math.round(i*131)>>>0),h=[0,.9+(c()-.5)*.3,-.75+(c()-.5)*.3],u=18e-5*Ni(s/261.63,.5,2.2),f=Math.min(8,Math.floor(e*.32/s)),d=Array.from({length:f},()=>c()*Math.PI*2),p=Array.from({length:f},(H,U)=>{let G=U+1;return Math.pow(G,-1.95-.35*r)*(G===2?.85:1)*(.92+c()*.16)}),g=a*.38,v=Array.from({length:f},(H,U)=>{let G=U+1;return Math.exp(-1/(Math.max(.06,g/Math.pow(G,.72))*e))}),m=h.map(H=>Math.pow(2,H/1200)),_=[];for(let H=0;H<m.length;H++){let U=H===0?.5:.25;for(let G=0;G<f;G++){let st=G+1,lt=s*m[H]*st*Math.sqrt(1+u*st*st);lt>e*.42||_.push({w:2*Math.PI*lt/e,ph:d[G]+H*1.17,env:p[G]*U,dec:v[G]})}}let x=Math.min(o,Math.ceil(.028*e)),T=Math.exp(-1/(.006*e)),b=1-Math.exp(-2*Math.PI*Ni(s*2.1,220,900)/e),M=.085,E=0,L=Ni(1250+(i-48)*18,950,2250)/Math.max(.6,r),D=1-Math.exp(-2*Math.PI*L/e),P=Math.max(1,Math.round(.0075*e)),V=Math.floor(o*.86),N=Math.max(1,o-V),z=0,W=1e-6;for(let H=0;H<o;H++){let U=0;for(let lt=0;lt<_.length;lt++){let rt=_[lt];U+=Math.sin(rt.ph)*rt.env,rt.ph+=rt.w,rt.env*=rt.dec}H<x&&(E+=b*(c()*2-1-E),U+=E*M,M*=T),z+=D*(U-z);let G=z;if(H<P){let lt=H/P;G*=lt*lt*(3-2*lt)}if(H>=V){let lt=1-(H-V)/N;G*=lt*lt*(3-2*lt)}l[H]=G;let st=Math.abs(G);st>W&&(W=st)}let Q=.92/W;for(let H=0;H<o;H++)l[H]*=Q;return l}function kd(i,{duration:t=2,seed:e=17,preDelay:n=.018,lpHz:r=2200}={}){let s=i.sampleRate,a=Math.max(1,Math.ceil(t*s)),o=i.createBuffer(2,a,s),l=Math.round(n*s),c=1-Math.exp(-2*Math.PI*r/s),h=[[.014,.24,-.45],[.023,.2,.5],[.037,.16,-.65],[.053,.13,.6],[.071,.1,-.35],[.094,.08,.4]];for(let u=0;u<2;u++){let f=Bd(e*1013+u*4999>>>0),d=o.getChannelData(u),p=0;for(let _=l;_<a;_++){let x=(_-l)/s,T=Math.exp(-x/(t*.28))*Math.min(1,x/.04);p+=c*(f()*2-1-p),d[_]+=p*T*.24}for(let[_,x,T]of h){let b=Math.round(_*s);if(b>1&&b+1<a){let M=x*Math.min(1,u?1+T:1-T);d[b-1]+=M*.25,d[b]+=M*.5,d[b+1]+=M*.25}}let g=Math.round(.08*s);for(let _=Math.max(0,a-g);_<a;_++)d[_]*=(a-_)/g;let v=0;for(let _=0;_<a;_++)v+=d[_]*d[_];let m=v>0?1/Math.sqrt(v):1;for(let _=0;_<a;_++)d[_]*=m}return o}function Wc(i,t,e,n){if(typeof i.createStereoPanner!="function"){t.connect(e);return}let r=i.createStereoPanner();r.pan.value=Ni(n||0,-1,1),t.connect(r),r.connect(e)}function R_(i,t,e,{seed:n=1,duration:r=null,warmth:s=1}={}){let a=r&&r>zd(e)?Math.ceil(r*2)/2:null,o=`${e}|${a!=null?a:"nat"}|${s}|${n}`,l=t.get(o);if(!l){let c=A_(e,n,i.sampleRate,{duration:a,warmth:s});l=i.createBuffer(1,c.length,i.sampleRate),l.getChannelData(0).set(c),t.set(o,l)}return l}function Gd(i,t,e,n,r=.28,s=0,{seed:a=1,pan:o=0,duration:l=null,warmth:c=1}={}){let h=Math.max(0,s),u=Math.max(5e-4,r),f=R_(i,e,n,{seed:a,duration:l,warmth:c}),d=i.createBufferSource();d.buffer=f;let p=i.createGain();p.gain.setValueAtTime(u,h);let g=l&&l>0&&l<f.duration;if(g){let v=Math.min(.28,l*.5);p.gain.setValueAtTime(u,h+l-v),p.gain.exponentialRampToValueAtTime(5e-4,h+l)}return d.connect(p),Wc(i,p,t,o),d.start(h),g&&d.stop(h+l+.05),d}function Hd(i,t,e,n=0,{vel:r=.14,pan:s=0,dur:a=1.6}={}){let o=Vc(e),l=Math.max(0,n),c=Math.max(5e-4,r),h=Math.max(.05,a),u=i.createOscillator(),f=i.createOscillator();u.type="triangle",u.frequency.setValueAtTime(o,l),f.type="sine",f.frequency.setValueAtTime(o*2,l);let d=i.createGain(),p=i.createGain(),g=i.createBiquadFilter();d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(c,l+.009),d.gain.exponentialRampToValueAtTime(4e-4,l+h),p.gain.setValueAtTime(1e-4,l),p.gain.linearRampToValueAtTime(Math.max(5e-4,c*.28),l+.006),p.gain.exponentialRampToValueAtTime(4e-4,l+h*.45),g.type="lowpass",g.frequency.setValueAtTime(Ni(o*4.5,900,3200),l),g.frequency.exponentialRampToValueAtTime(Ni(o*1.4,420,1200),l+h*.7),u.connect(d),f.connect(p),d.connect(g),p.connect(g),Wc(i,g,t,s),u.start(l),f.start(l),u.stop(l+h+.05),f.stop(l+h+.05)}function Vd(i,t,e,n=0,{vel:r=.11,pan:s=0,dur:a=2.4}={}){let o=Vc(e),l=Math.max(0,n),c=Math.max(5e-4,r),h=Math.max(.08,a),u=[[1,1,1],[2,.35,.55],[3,.12,.28]],f=i.createGain();f.gain.value=1,Wc(i,f,t,s);for(let[d,p,g]of u){let v=i.createOscillator();v.type="sine",v.frequency.setValueAtTime(o*d,l);let m=i.createGain();m.gain.setValueAtTime(1e-4,l),m.gain.linearRampToValueAtTime(Math.max(4e-4,c*p),l+.012),m.gain.exponentialRampToValueAtTime(3e-4,l+h*g),v.connect(m),m.connect(f),v.start(l),v.stop(l+h*g+.05)}}var Xn=(i,t,e)=>Math.max(t,Math.min(e,i)),xs=(i,t,e)=>i+(t-i)*e,C_=i=>(i=Xn(i,0,1),i*i*(3-2*i));function ys(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Wd(...i){let t=2166136261;for(let e of i){let n=String(e);for(let r=0;r<n.length;r++)t^=n.charCodeAt(r),t=Math.imul(t,16777619)}return t>>>0}var ke=class{constructor(t,e,n,r){let s=2*Math.PI*Xn(e,20,r*.45)/r,a=Math.cos(s),o=Math.sin(s)/(2*n),l=1+o,c,h,u;t==="lp"?(c=(1-a)/2,h=1-a,u=c):t==="hp"?(c=(1+a)/2,h=-(1+a),u=c):(c=o,h=0,u=-o),this.b0=c/l,this.b1=h/l,this.b2=u/l,this.a1=-2*a/l,this.a2=(1-o)/l,this.x1=this.x2=this.y1=this.y2=0}run(t){let e=this.b0*t+this.b1*this.x1+this.b2*this.x2-this.a1*this.y1-this.a2*this.y2;return this.x2=this.x1,this.x1=t,this.y2=this.y1,this.y1=e,e}};function jd(i){let t=i|0||625341585;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t|0)/2147483648)}function xn(i,t,e,n,r,s){let a=Math.floor(n*t),o=i.length;if(a<0||a+4>=o)return;let l=Math.exp(-1/Math.max(1,s*t)),c=Math.min(o,a+Math.ceil(s*t*5.5)+4),h=r;for(let u=a,f=0;u<c;u++,f++)i[u]+=e()*h*(f===0?.15:f===1?.5:f===2?.85:1),h*=l}function qd(i,t,{attack:e,tailFrom:n,peakWithin:r=.0055}){let s=i.length,a=Math.max(1,Math.round(e*t));for(let m=0;m<a&&m<s;m++){let _=m/a;i[m]*=_*_*(3-2*_)}let o=Math.floor(n*s),l=Math.max(1,s-o);for(let m=o;m<s;m++){let _=1-(m-o)/l;i[m]*=_*_*(3-2*_)}let c=Math.min(s,Math.round(r*t)),h=1e-9;for(let m=0;m<c;m++)h=Math.max(h,Math.abs(i[m]));let u=h*.42,f=h*Math.min(.17,.97-.42),d=0,p=0;for(let m=0;m<s;m++){let _=i[m],x=Math.abs(_);m>=c&&x>u&&(_=Math.sign(_)*(u+f*Math.tanh((x-u)/f)),i[m]=_),d=Math.max(d,Math.abs(_)),p+=_*_}let g=d/Math.sqrt(p/s+1e-12),v=1/h*Xn(Math.pow(g/8,.85),.8,1.25);for(let m=0;m<s;m++)i[m]*=v;return i}var Xc={gain:.13,downGainDb:-9,downBright:.9,sizeGainMin:.85,durMin:.096,durMax:.23,durCurve:1.4,durPitch:.3,durJitter:.035,pitchMin:.5,pitchMax:.82,pitchRandSt:4.3,pitchSizeSt:.4,pitchMinStepSt:.7,brightSmall:.95,brightLarge:.72,brightFrom:.25,brightTo:.75,bedHz:2500,bedQ:.4,bedGain:.45,bedGainDown:.4,resHz:[1350,2750,4900],resQ:[1.5,1.8,2],resGain:[.3,.15,.05],grainDirect:.7,tiltSmall:4200,tiltLarge:1700,tiltSmallDown:3400,tiltLargeDown:1700,airTilt:.45,airLp:.35,lpHz:2600,hpHz:520,downHp:.78,decayNepers:2.2,decayFast:8,decayFastMix:.42,lumpMin:.2,lumpEvery:.022,gateEvery:35e-5,bedSmooth:.35,grainsMin:16,grainsMax:38,microMin:50,microMax:130,grainAmp:.1,microAmp:.025,grainThin:3.2,stopShare:.3,tick:.04,onsetGrains:5,stopTick:.15,downTick:1.15,downGrains:.5,patGain:2.4,thump:.5,thumpHz:430,thumpQ:1.6,thumpDown:.4,airHz:1100,airQ:.75,airLpHz:2400,airGain:.55,airGainDown:.3,airSmall:.7,airRise:.016,airRiseDown:.03,lowHz:190,lowQ:1.1,lowGain:2.2,lowFrom:.4,lowTau:.014,lowDown:.1,downSwell:.022,downSwellFrom:.3,downStop:.5,attackUp:.0022,attackDown:.0048},P_={warm:{...Xc,pitchMin:.45,pitchMax:.74,bedHz:1750,hpHz:390,lpHz:1620,airLpHz:1500,tiltSmall:2150,tiltLarge:1280,tiltSmallDown:1850,tiltLargeDown:1200,grainAmp:.074,microAmp:.018,tick:.024,attackUp:.0032,attackDown:.0056},crisp:{...Xc},soft:{...Xc,gain:.1,pitchMin:.42,pitchMax:.68,bedHz:1480,hpHz:360,lpHz:1380,airLpHz:1320,tiltSmall:1800,tiltLarge:1100,tiltSmallDown:1600,tiltLargeDown:1020,grainAmp:.052,microAmp:.014,tick:.018,attackUp:.0042,attackDown:.0065}},jc=P_.warm;function I_({size:i=.5,up:t=!0,seed:e=1,lastSt:n=null},r=jc){let s=ys(e^20973),a=12*Math.log2(r.pitchMin),o=12*Math.log2(r.pitchMax),l=(a+o)/2,c=(o-a)/2,h=Xn(l+r.pitchSizeSt*(1-2*i)+(s()*2-1)*Math.min(r.pitchRandSt,c),a,o);if(n!==null&&Math.abs(h-n)<r.pitchMinStepSt){let p=h>=n?1:-1,g=n+p*r.pitchMinStepSt*1.5;(g>o||g<a)&&(g=n-p*r.pitchMinStepSt*1.5),h=Xn(g,a,o)}let u=Math.pow(2,h/12),f=xs(r.durMin,r.durMax,Math.pow(i,r.durCurve))*Math.pow(u,-r.durPitch)*(1+(s()*2-1)*r.durJitter),d=r.gain*xs(r.sizeGainMin,1,i)*(t?1:Math.pow(10,r.downGainDb/20));return{st:h,pitch:u,dur:f,level:d,synthSeed:s()*4294967296>>>0}}function L_({size:i=.5,up:t=!0,pitch:e=.7,dur:n=.15,seed:r=1,air:s=0,sr:a=48e3},o=jc){let l=Xn(i,0,1),c=n,h=Math.ceil((c+.012)*a),u=ys(r),f=[0,1,2].map(()=>1+(u()*2-1)*.06),d=[0,1,2].map(()=>1+(u()*2-1)*.18),p=C_((l-o.brightFrom)/(o.brightTo-o.brightFrom)),g=o.brightSmall*Math.pow(o.brightLarge/o.brightSmall,p)*(t?1:o.downBright),v=(t?o.tiltSmall*Math.pow(o.tiltLarge/o.tiltSmall,p):o.tiltSmallDown*Math.pow(o.tiltLargeDown/o.tiltSmallDown,p))*Math.pow(e,.5)*(1-o.airTilt*s),m=e*g,_=1/Math.sqrt(m),x=jd(u()*4294967296|0),T=new Float32Array(h),b=new Float32Array(h),M=new Float32Array(h),E=new Float32Array(h),L=c/o.decayNepers*(t?1:1.1),D=c/o.decayFast,P=o.decayFastMix,V=it=>(1-P)*Math.exp(-it/L)+P*Math.exp(-it/D),N=Math.max(4,Math.round(c/o.lumpEvery*(.8+u()*.4))),z=Math.ceil(h/N),W=Math.max(2,Math.round(o.gateEvery*a/m)),Q=1-Math.exp(-2.2/W),H=t?0:Math.exp(-1/(o.downSwell*a)),U=t?.7+u()*.3:.5+u()*.3,G=o.lumpMin+u()*(1-o.lumpMin),st=1,lt=1,rt=0,X=t?0:1-o.downSwellFrom;for(let it=0;it<h;it++){if(it>0&&it%z===0&&(U=G,G=o.lumpMin+u()*(1-o.lumpMin)),--rt<=0){rt=W;let Rt=x(),me=Rt*Rt;lt=o.bedSmooth+(1-o.bedSmooth)*5*me*me}st+=Q*(lt-st);let xt=it%z/z;T[it]=x()*V(it/a)*(U+(G-U)*xt*xt*(3-2*xt))*st*(1-X),X*=H}let tt=t?o.onsetGrains:o.onsetGrains-1;for(let it=0;it<tt;it++){let xt=(t?8e-4:.0014)+u()*(t?.0034:.0036);xn(b,a,x,xt,o.tick*(it===0?1:.5+u()*.45)*(t?1:o.downTick),(t?5e-4+u()*8e-4:.001+u()*.001)*_)}let ht=t?1:o.downGrains,ut=1-Math.exp(-o.grainThin),bt=()=>-Math.log(1-u()*ut)/o.grainThin*c*.84,dt=c*(t?.38+u()*.24:o.downStop+u()*.16),Tt=Math.round(xs(o.grainsMin,o.grainsMax,l)*ht);for(;Tt>0;){let it=u()<o.stopShare?Math.max(.003,dt+(u()+u()-1)*c*.11):.003+bt(),xt=Math.min(Tt,1+Math.floor(u()*u()*7)),Rt=.0012+u()*.006,me=u(),xe=o.grainAmp*(.14+me*me*me)*V(it),le=it;for(let Se=0;Se<xt;Se++)xn(b,a,x,le,xe*(.45+.55*u()),(15e-5+u()*8e-4)*_),le+=-Math.log(1-u()*.95)*Rt/2.2;Tt-=xt}let Ct=Math.round(xs(o.microMin,o.microMax,l)*ht);for(let it=0;it<Ct;it++){let xt=.001+bt()*1.1;xn(b,a,x,xt,o.microAmp*(.2+u())*V(xt),(1e-4+u()*3e-4)*_)}if(t){let it=3+Math.floor(u()*3);for(let xt=0;xt<it;xt++)xn(b,a,x,dt+u()*.003,o.tick*o.stopTick*(.6+u()*.4),(3e-4+u()*6e-4)*_)}else{let it=2+Math.floor(u()*2);for(let xt=0;xt<it;xt++)xn(T,a,x,dt+u()*.004,o.grainAmp*o.patGain*(.5+u()*.5)*V(dt),.0012+u()*.0014)}let Nt=2+Math.floor(u()*4);for(let it=0;it<Nt;it++){let xt=dt+.007+u()*Math.max(0,.88*c-dt-.007);xn(b,a,x,xt,o.grainAmp*(.25+u()*.5)*V(xt),(2e-4+u()*5e-4)*_)}if(l>.3){let it=(l-.3)/.7,xt=1+Math.floor(u()*2);for(let Rt=0;Rt<xt;Rt++)xn(M,a,x,.001+u()*.004,o.thump*Math.pow(it,1.4)*(t?1:o.thumpDown),.0035)}let et=new ke("bp",o.bedHz*m,o.bedQ,a),ct=t?o.bedGain:o.bedGainDown,C=o.resHz.map((it,xt)=>new ke("bp",it*m*f[xt],o.resQ[xt],a)),$=o.resGain.map((it,xt)=>it*d[xt]),S=1-Math.exp(-2*Math.PI*Math.min(v,a*.45)/a),y=new ke("lp",o.lpHz*(1-o.airLp*s),.6,a),R=new ke("lp",o.lpHz*(1-o.airLp*s),.6,a),k=new ke("hp",o.hpHz*Math.sqrt(m)*(t?1:o.downHp),.7,a),B=new ke("bp",o.thumpHz*e/(.8+.4*l),o.thumpQ,a),j=0;for(let it=0;it<h;it++){let xt=ct*et.run(T[it])+o.grainDirect*b[it];for(let Rt=0;Rt<3;Rt++)xt+=$[Rt]*C[Rt].run(b[it]);j+=S*(xt-j),E[it]=k.run(R.run(y.run(j)))+B.run(M[it])}let J=2*Math.sin(Math.PI*o.airHz*Math.sqrt(e)*(t?1:o.downBright)/a),I=1/o.airQ,K=(t?o.airRise:o.airRiseDown)*(.8+.4*u())*(.7+.6*l),pt=Math.exp(-1/(K*a)),vt=(t?o.airGain:o.airGainDown)*xs(o.airSmall,1,p)*Math.E*(1-pt),nt=1-Math.exp(-2*Math.PI*o.airLpHz*Math.sqrt(e)/a),Ft=o.lowGain*Math.pow(Xn((l-o.lowFrom)/(1-o.lowFrom),0,1),.8)*(t?1:o.lowDown),_t=2*Math.sin(Math.PI*(o.lowHz*Math.sqrt(e)/(.8+.4*l))/a),St=1/o.lowQ,Kt=Math.exp(-1/(o.lowTau*a)),Xt=1,ft=0,At=0,zt=0,se=0,Qt=0,ie=0,ae=Ft;for(let it=0;it<h;it++){let xt=x();ft=ft*pt+Xt,Xt*=pt,At+=J*zt,zt+=J*(xt-At-I*zt),se+=nt*(zt-se);let Rt=se*ft*vt;Ft>0&&(Qt+=_t*ie,ie+=_t*(xt*ae-Qt-St*ie),ae*=Kt,Rt+=ie),E[it]+=Rt}return qd(E,a,{attack:t?o.attackUp:o.attackDown,tailFrom:.82})}var Xd={grass:{bedHz:1100,bedQ:.6,bedGain:.8,resHz:[700,1300],resQ:[1,1.1],grain:.15,scuffs:3,lpHz:1700,knock:0,gain:.9},path:{bedHz:1400,bedQ:.6,bedGain:.6,resHz:[900,1700],resQ:[1.1,1.2],grain:.22,scuffs:2,lpHz:2100,knock:0,gain:1},wood:{bedHz:800,bedQ:.7,bedGain:.55,resHz:[420,950],resQ:[1.8,1.5],grain:.2,scuffs:2,lpHz:1600,knock:.5,gain:1},water:{bedHz:900,bedQ:.6,bedGain:1,resHz:[650,1300],resQ:[1,1.1],grain:.1,scuffs:3,lpHz:1700,knock:0,gain:.6}};function D_({surface:i="grass",foot:t=0,seed:e=1,sr:n=48e3}={}){let r=Xd[i]||Xd.grass,s=ys(e),a=(s()*2-1)*1.6+(t?.5:-.5),o=Math.pow(2,a/12),l=.07*(.92+s()*.16)*Math.pow(o,-.3),c=Math.ceil((l+.01)*n),h=jd(s()*4294967296|0),u=new Float32Array(c),f=new Float32Array(c),d=new Float32Array(c),p=new Float32Array(c),g=Math.exp(-1/(l/4.6*n));for(let M=0,E=1;M<c;M++)u[M]=h()*E,E*=g;xn(f,n,h,6e-4+s()*8e-4,1,(5e-4+s()*6e-4)/o),xn(f,n,h,.0018+s()*.0016,.5+s()*.3,(4e-4+s()*6e-4)/o);for(let M=0;M<r.scuffs;M++){let E=.003+s()*l*.6;xn(f,n,h,E,(.12+.3*s())*Math.exp(-E/l*3),(2e-4+s()*6e-4)/o)}r.knock>0&&xn(d,n,h,8e-4,r.knock,.003);let v=new ke("bp",r.bedHz*o,r.bedQ,n),m=r.resHz.map((M,E)=>new ke("bp",M*o*(.92+s()*.16),r.resQ[E],n)),_=new ke("lp",r.lpHz*o,.62,n),x=new ke("lp",r.lpHz*o,.62,n),T=new ke("hp",300,.7,n),b=new ke("bp",560*o,2.6,n);for(let M=0;M<c;M++){let E=r.bedGain*v.run(u[M])+r.grain*(m[0].run(f[M])+m[1].run(f[M]))+.25*r.grain*f[M];p[M]=T.run(x.run(_.run(E)))+5*b.run(d[M])}return qd(p,n,{attack:.0016,tailFrom:.7}),{buf:p,level:.02*r.gain*(.85+s()*.3)}}function N_(i,t=7){let e=i.sampleRate,n=Math.ceil(.05*e),r=i.createBuffer(2,n,e),s=ys(t),a=[[.0013,.26,0],[.0049,.13,-.6],[.0071,.12,.6],[.0117,.08,-.8],[.0143,.075,.8],[.0196,.05,-.4],[.0233,.045,.5]];for(let o=0;o<2;o++){let l=r.getChannelData(o);l[0]=1;let c=0,h=1-Math.exp(-2*Math.PI*3200/e);for(let u=Math.round(.003*e);u<n;u++){c+=h*(s()*2-1-c);let f=u/e-.003;l[u]+=c*.03*Math.exp(-f/.009)*Math.min(1,f/.002)}for(let[u,f,d]of a){let p=Math.round(u*e),g=f*Math.min(1,o?1+d:1-d);l[p-1]+=g*.25,l[p]+=g*.5,l[p+1]+=g*.25}for(let u=n-Math.round(.004*e);u<n;u++)l[u]*=(n-u)/(.004*e)}return r}function U_(i,t){let e=i.createGain(),n=i.createConvolver();n.normalize=!1,n.buffer=N_(i);let r=i.createGain();r.gain.value=.5;let s=i.createWaveShaper(),a=new Float32Array(4097),o=.6;for(let c=0;c<a.length;c++){let h=(c/2048-1)*2,u=Math.abs(h);a[c]=Math.sign(h)*(u<=o?u:o+(1-o)*Math.tanh((u-o)/(1-o)))*.5}s.curve=a;let l=i.createGain();return l.gain.value=.855*2,e.connect(n),n.connect(r),r.connect(s),s.connect(l),l.connect(t),{bus:e,master:l}}var ao=class{constructor({spacing:t=.55,spacingJitter:e=.2,maxVoices:n=8,falloff:r=9,volume:s=1,groupWindow:a=.5,flap:o=jc}={}){Object.assign(this,{spacing:t,spacingJitter:e,maxVoices:n,falloff:r,volume:s,groupWindow:a,flapVoicing:o}),this.ctx=null,this.next=0,this.lastSt=null,this.voices=[],this.count=0,this.muted=!1,this.keys=new Map}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;try{this.ctx=new t({sampleRate:48e3,latencyHint:"interactive"})}catch{this.ctx=new t}this.chain=U_(this.ctx,this.ctx.destination),this.chain.master.gain.value=.855*2*this.volume}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setMuted(t){this.muted=t,this.ctx&&this.chain.master.gain.setTargetAtTime(t?0:.855*2*this.volume,this.ctx.currentTime,.015)}_play(t,e,n,r){let s=this.ctx,a=s.currentTime;if(this.voices=this.voices.filter(u=>u.end>a),this.voices.length>=this.maxVoices)return!1;let o=s.createBuffer(1,t.length,s.sampleRate);o.getChannelData(0).set(t);let l=s.createBufferSource();l.buffer=o;let c=s.createGain();c.gain.value=e;let h=s.createStereoPanner();return h.pan.value=Xn(n,-1,1)*.5,l.connect(c),c.connect(h),h.connect(this.chain.bus),l.start(r),this.voices.push({end:r+o.duration}),!0}flap({size:t=.5,up:e=!0,pan:n=0,distance:r=0,seed:s=null,key:a=null}={}){if(!this.ctx||this.muted||this.ctx.state!=="running")return!1;let o=this.ctx.currentTime+.004;if(a!==null){let p=`${a}|${e}`,g=this.keys.get(p);if(g!==void 0&&o-g<this.groupWindow)return!1;this.keys.set(p,o),this.keys.size>512&&this.keys.clear()}if(o<this.next-.08)return!1;let l=1/(1+(r/this.falloff)**4);if(l<.03||(this.voices=this.voices.filter(p=>p.end>this.ctx.currentTime),this.voices.length>=this.maxVoices))return!1;let c=s!=null?s:Wd("flap",this.count++),h=I_({size:t,up:e,seed:c,lastSt:this.lastSt},this.flapVoicing);this.lastSt=h.st;let u=L_({size:t,up:e,pitch:h.pitch,dur:h.dur,seed:h.synthSeed,air:Xn(r/(this.falloff*2),0,1),sr:this.ctx.sampleRate},this.flapVoicing),f=Math.max(o,this.next),d=ys(h.synthSeed^2748)();return this.next=f+this.spacing+(d*2-1)*this.spacingJitter,this._play(u,h.level*l,n,f)}step({surface:t="grass",foot:e=0,pan:n=0,seed:r=null}={}){if(!this.ctx||this.muted||this.ctx.state!=="running")return!1;let{buf:s,level:a}=D_({surface:t,foot:e,seed:r!=null?r:Wd("step",this.count++),sr:this.ctx.sampleRate});return this._play(s,a,n+(e?.07:-.07),this.ctx.currentTime+.004)}};var O_=[{name:"징글벨",tempo:110,chords:"C C C C F C G G C C C C F C G C",bars:"64 64 64/2|64 64 64/2|64 67 60 62|64/4|65 65 65 65/.5 65/.5|65 64 64 64/.5 64/.5|64 62 62 64|62/2 67/2|64 64 64/2|64 64 64/2|64 67 60 62|64/4|65 65 65 65/.5 65/.5|65 64 64 64/.5 64/.5|67 67 65 62|60/4"},{name:"We Wish You a Merry Christmas",tempo:116,chords:"C F D G E Am F G C C F G C D G G C",pickup:"67",bars:"72 72 74|72 71 69|69 69 74|74 76 74|72 71 67|71 72 71|69 67 69|74 71 72|72/2 67|72 72 72|71/2 71|72 71 69|67/2 74|76 74 72|79 67 67|69 74 71|72/3",group:3},{name:"장식하세 · Deck the Halls",tempo:112,chords:"C G C C C G C C G C G G C G C C",bars:"67/1.5 65/.5 64 62|60 62 64 60|62/.5 64/.5 65/.5 62/.5 64/1.5 62/.5|60 59 60/2|67/1.5 65/.5 64 62|60 62 64 60|62/.5 64/.5 65/.5 62/.5 64/1.5 62/.5|60 59 60/2|62/1.5 64/.5 65 62|64/1.5 65/.5 67 62|64/.5 66/.5 67 69/.5 71/.5 72 71/.5 69/.5|67 66 67/2|67/1.5 65/.5 64 62|60 62 64 60|69/.5 69/.5 69/.5 69/.5 67/1.5 65/.5|64 62 60/2"},{name:"고요한 밤",tempo:99,chords:"C C C C G G C C F F C C F F C C G G C C C G C C",bars:"67/1.5 69/.5 67|64/3|67/1.5 69/.5 67|64/3|74/2 74|71/3|72/2 72|67/3|69/2 69|72/1.5 71/.5 69|67/1.5 69/.5 67|64/3|69/2 69|72/1.5 71/.5 69|67/1.5 69/.5 67|64/3|74/2 74|77/1.5 74/.5 71|72/3|76/3|72 67 64|67/1.5 65/.5 62|60/3|-/3",group:3},{name:"기쁘다 구주 오셨네",tempo:111,chords:"C C F G C F C G C F G C F C C G C",bars:"72 71/.5 69/.5 67/1.5 65/.5|64 62 60/2|67/1.5 69/.5 69/1.5 71/.5|71/1.5 72/.5 72/2|72 72 71 69|67 67/1.5 65/.5 64/.5 72/.5|72 71 69 67|67/1.5 65/.5 64/.5 64/.5 64|64/.5 65/.5 67/2 65/.5 64/.5|62/.5 62/.5 62/.5 62/.5 64/.5 65/.5 67/2|65/.5 64/.5 62/.5 60/.5 72/2|69 67/1.5 65/.5 64|65/1.5 64/.5 62/2|60/4|67 64 60/2|62 65 67/2|60/4"},{name:"오 소나무 · O Tannenbaum",tempo:108,chords:"C C G C C C G C C F G C D G C G C",pickup:"55",bars:"60/1.5 60/.5 60|62/1.5 64/.5 64|64 62 64|65/2 59|62 60 55|60/1.5 60/.5 60|62/1.5 64/.5 64|64 62 64|65/2 59|62 60 67|67 64 69|67/2 65|65 62 67|65/2 64|64 60 65|64/2 55|60/3",group:3}],F_={C:[48,55,60,64],F:[41,53,57,60],G:[43,55,59,62],D:[50,57,60,66],E:[52,56,59,62],Am:[45,52,57,60]};function Yd(i){return i.trim().split(/\s+/).map(t=>{let[e,n]=t.split("/");return[e==="-"?null:Number(e),Number(n||1)]})}function B_(){let i=[],t=[],e=0,n=(r,s,a,o,l,c)=>i.push({t:r,pitch:s,velocity:a,instrument:o,pan:l,duration:c});return O_.forEach((r,s)=>{let a=60/r.tempo,o=r.chords.split(" "),l=r.bars.split("|"),c=r.group||4;if(o.length!==l.length)throw Error(r.name+" chord count");let h=s%3===1?"box":"felt";t.push({time:e,name:r.name});for(let u=0;u<2;u++){if(r.pickup)for(let[f,d]of Yd(r.pickup))n(e,f,.26,h,.04,a*d+.23),e+=a*d;l.forEach((f,d)=>{let p=0,[g,v,m,_]=F_[o[d]];n(e,g,u?.1:.12,"felt",-.19,1.65),n(e+a,v,.088,"felt",-.12,1.08),n(e+a*(c-1),m,.066,u?"harp":"felt",-.05,1.18),c===4&&n(e+a*2,_,.072,"felt",.04,1.12);for(let[x,T]of Yd(f)){if(x!==null){let b=e+p*a;n(b,x,p===0?.32:.27,u?"felt":h,.04,Math.min(2.6,a*T+.29)),u&&d%3===1&&p===0?n(b+.008,x+12,.045,"bell",.18,1.4):d%4===0&&p===0&&n(b+.012,x+12,.034,"box",.13,.95)}p+=T}e+=Math.max(c,p)*a})}[55,60,64,67,72].forEach((u,f)=>n(e+f*.235,u,.09-f*.009,f>2?"box":"harp",.06+f*.025,1.7)),e+=1.12}),i.sort((r,s)=>r.t-s.t),{events:i,tracks:t,duration:e}}function z_(i,t,e,n,r,s,a){let o=440*2**((e-69)/12),l=i.createStereoPanner();l.pan.value=a,l.connect(t),[1,2.004,3.01].forEach((c,h)=>{let u=i.createOscillator(),f=i.createGain();u.frequency.value=o*c,u.type="sine";let d=n*[.48,.15,.048][h],p=r+Math.min(s,1.6)/(1+h*.43);f.gain.setValueAtTime(1e-5,r),f.gain.exponentialRampToValueAtTime(d,r+.009),f.gain.exponentialRampToValueAtTime(1e-5,p),u.connect(f),f.connect(l),u.start(r),u.stop(p+.018),h===0&&(u.onended=()=>l.disconnect())})}var oo=class{constructor(t){this.onSong=t,this.foley=new ao({volume:.09,spacing:.52}),this.score=B_(),this.cache=new Map,this.enabled=!1,this.cursor=0,this.lap=0,this.track=null,this.generation=0}ensure(){if(this.ctx)return this.ctx;let t=this.foley.unlock();this.ctx=t,this.input=t.createGain(),this.input.gain.value=0;let e=t.createGain(),n=t.createGain(),r=t.createConvolver(),s=t.createDynamicsCompressor();return e.gain.value=.76,n.gain.value=.24,r.buffer=kd(t,{duration:2.12,lpHz:2700}),s.threshold.value=-19,s.knee.value=19,s.ratio.value=3.5,this.input.connect(e),this.input.connect(r),r.connect(n),e.connect(s),n.connect(s),s.connect(t.destination),t.addEventListener("statechange",()=>{t.state==="running"&&this.tick()}),t}async enable(){var r;if(this.enabled)return;let t=++this.generation,e=this.ensure();if(await e.resume(),t!==this.generation||e.state!=="running")return;this.enabled=!0,this.origin===void 0&&(this.origin=e.currentTime+.1);let n=this.input.gain;(r=n.cancelAndHoldAtTime)==null||r.call(n,e.currentTime),n.setTargetAtTime(.65,e.currentTime,.12),this.foley.setMuted(!1),this.timer||(this.timer=setInterval(()=>this.tick(),90)),this.tick()}mute(){var t;if(this.generation++,this.enabled=!1,this.ctx){let e=this.ctx.currentTime,n=this.input.gain;(t=n.cancelAndHoldAtTime)==null||t.call(n,e),n.setTargetAtTime(0,e,.08),this.foley.setMuted(!0)}this.timer&&(clearInterval(this.timer),this.timer=null)}flap(t){this.enabled&&this.foley.flap({size:.82,up:t,key:"book"})}tick(){var h,u;let t=this.ctx;if(!this.enabled||(t==null?void 0:t.state)!=="running")return;let{events:e,tracks:n,duration:r}=this.score,s=t.currentTime,a=Math.max(0,s-this.origin),o=Math.floor(a/r);if(o>=512){let f=o-1;this.origin+=f*r,this.lap=Math.max(0,this.lap-f),this.lap===0&&(this.cursor=0),a=Math.max(0,s-this.origin),o=Math.floor(a/r)}let l=a-o*r;if(this.lap<o&&(this.lap=o,this.cursor=0),this.lap===o&&((h=e[this.cursor])==null?void 0:h.t)<l-.04){let f=this.cursor,d=e.length;for(;f<d;){let p=f+d>>1;e[p].t<l-.04?f=p+1:d=p}this.cursor=f,this.cursor===e.length&&(this.lap++,this.cursor=0)}for(let f=0;f<110;f++){let d=e[this.cursor],p=this.origin+this.lap*r+d.t;if(p>s+.34)break;let g=Math.max(s+.009,p);d.instrument==="felt"?Gd(t,this.input,this.cache,d.pitch,d.velocity,g,{pan:d.pan,duration:d.duration,warmth:1.17,seed:7}):d.instrument==="bell"?Vd(t,this.input,d.pitch,g,{vel:d.velocity,pan:d.pan,dur:d.duration}):d.instrument==="harp"?Hd(t,this.input,d.pitch,g,{vel:d.velocity,pan:d.pan,dur:d.duration}):z_(t,this.input,d.pitch,d.velocity,g,d.duration,d.pan),++this.cursor===e.length&&(this.cursor=0,this.lap++)}let c=n[0].name;for(let f of n){if(f.time>l)break;c=f.name}c!==this.track&&(this.track=c,(u=this.onSong)==null||u.call(this,c))}};var Ne=i=>document.getElementById(i),rn=Ne("frame"),jn=Ne("village"),po=Ne("fold"),$c=Ne("music"),Zc=Ne("fullscreen"),$d=Ne("track"),k_=matchMedia("(prefers-reduced-motion: reduce)").matches,G_=new URLSearchParams(location.search),H_=G_.has("qa"),Ye,qe=!1,go=!1,Yn=!1,ep=!1,Zd,qn=null,Jc="",lo=null,Qc=!1,Jd="",Kd="",qc="",co=0,$e=new oo(i=>{Jc=i,uo()}),Qd=i=>String(i).padStart(2,"0");function np(i){let t=i.getFullYear(),e=new Date(t,11,25),n=Date.UTC(t,i.getMonth(),i.getDate()),r=(Date.UTC(t,11,25)-n)/864e5;return{clock:Qd(i.getHours())+":"+Qd(i.getMinutes()),dateTime:i.toISOString(),countdown:i>=e?"메리 크리스마스!":"크리스마스 D−"+r}}function vo(i=new Date){let t=np(i);t.clock!==Jd&&(Ne("clock").textContent=t.clock,Ne("clock").dateTime=t.dateTime,Jd=t.clock),t.countdown!==Kd&&(Ne("countdown").textContent=t.countdown,Kd=t.countdown)}vo();setInterval(vo,1e3);var tp=["dusk","candle","night","dawn"],V_=["노을이 내려앉은 마을","촛불이 켜진 마을","별이 뜬 마을","새벽빛이 번지는 마을"];function W_(i){let t=Math.floor(i/180)%4;qc!==tp[t]&&(qc=tp[t],rn.dataset.mood=qc,Ne("mood-label").textContent=V_[t])}function fo(i){let t=Ne("toast");t.textContent=i,t.hidden=!1,clearTimeout(Zd),Zd=setTimeout(()=>t.hidden=!0,4800)}function Ms(i,t=!1){Ye&&(qe=i,t&&(ep=!0),Ye.setOpen(qe),rn.dataset.book=qe?"open":"closed",po.setAttribute("aria-pressed",String(qe)),po.setAttribute("aria-label",qe?"팝업북 접기":"팝업북 펼치기"),Ne("fold-label").textContent=qe?"접기":"펼치기",document.querySelector(".tip span").textContent=qe?"톡 누르면 접혀요":"톡 누르면 펼쳐져요",t&&$e.flap(qe))}function uo(){let i=Yn?"음악 끄기":"음악 켜기";$c.setAttribute("aria-pressed",String(Yn)),$c.setAttribute("aria-label",i),Ne("music-label").textContent=i,$d.hidden=!Yn||!Jc,$d.textContent=Jc}function ip(i){Yn=i,go=!0;let t=++co;return uo(),i?$e.enable().then(()=>(t===co&&!$e.enabled&&(Yn=!1,uo(),fo("음악 버튼을 한 번 더 눌러 주세요.")),t===co&&$e.enabled)).catch(()=>(t===co&&(Yn=!1,uo(),fo("이 브라우저에서 소리를 켤 수 없어요.")),!1)):($e.mute(),Promise.resolve(!1))}var Yc=!1;async function th(){var i;if(!(!Qc||lo||Yc||document.hidden||!((i=navigator.wakeLock)!=null&&i.request))){Yc=!0;try{lo=await navigator.wakeLock.request("screen"),lo.addEventListener("release",()=>{lo=null},{once:!0})}catch{}finally{Yc=!1}}}function mo(){var i,t;return Qc=!0,th(),go?(Yn&&((i=$e.ctx)==null?void 0:i.state)!=="running"&&((t=$e.ctx)==null||t.resume().catch(()=>{})),Promise.resolve(!1)):ip(!0)}jn.addEventListener("pointerdown",i=>{!Ye||qn||!i.isPrimary||i.button!==0||(qn={id:i.pointerId,x:i.clientX,y:i.clientY,prevX:i.clientX,prevY:i.clientY,moved:!1},jn.setPointerCapture(i.pointerId))});jn.addEventListener("pointermove",i=>{let t=qn;!t||t.id!==i.pointerId||(Math.hypot(i.clientX-t.x,i.clientY-t.y)>9&&(t.moved=!0),t.moved&&Ye.orbit(i.clientX-t.prevX,i.clientY-t.prevY),t.prevX=i.clientX,t.prevY=i.clientY)});jn.addEventListener("pointerup",i=>{let t=qn;if(!(!t||t.id!==i.pointerId))if(qn=null,t.moved)mo();else{let e=!qe,n=!go;Ms(e,!0),mo().then(r=>{r&&n&&qe===e&&$e.flap(e)})}});for(let i of["pointercancel","lostpointercapture"])jn.addEventListener(i,t=>{(qn==null?void 0:qn.id)===t.pointerId&&(qn=null)});po.addEventListener("click",()=>{let i=!qe,t=!go;Ms(i,!0),mo().then(e=>{e&&t&&qe===i&&$e.flap(i)})});$c.addEventListener("click",()=>{Qc=!0,th(),ip(!Yn)});var Kc=()=>document.fullscreenElement||document.webkitFullscreenElement,X_=()=>document.exitFullscreen||document.webkitExitFullscreen;function eh(){let i=!!(Kc()||rn.classList.contains("immersive"));Zc.setAttribute("aria-pressed",String(i));let t=i?"전체화면 닫기":"전체화면";Zc.setAttribute("aria-label",t),Ne("fullscreen-label").textContent=t,Ye==null||Ye.resize()}Zc.addEventListener("click",async()=>{var e;let i,t=!Kc()&&!rn.classList.contains("immersive");if(t){let n=rn.requestFullscreen||rn.webkitRequestFullscreen;try{i=n?Promise.resolve(n.call(rn)):Promise.reject()}catch{i=Promise.reject()}}else if(Kc())try{i=Promise.resolve((e=X_())==null?void 0:e.call(document))}catch{i=Promise.resolve()}else rn.classList.remove("immersive"),i=Promise.resolve();mo();try{await i}catch{t&&(rn.classList.add("immersive"),fo("브라우저 메뉴에서 홈 화면에 추가하면 주소창 없이 볼 수 있어요."))}eh()});for(let i of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(i,eh);document.addEventListener("keydown",i=>{i.key==="Escape"&&rn.classList.contains("immersive")&&(rn.classList.remove("immersive"),eh())});document.addEventListener("visibilitychange",()=>{document.hidden||(th(),vo(),Yn&&$e.ctx&&$e.ctx.state!=="running"&&$e.ctx.resume().catch(()=>{}))});var ho=null;try{let n=function(r){let s=(r-i)/1e3,a=Math.min(.045,Math.max(0,(r-t)/1e3));t=r,!e&&s>=.23&&(e=!0,ep||Ms(!0));let o=ho!=null?ho:s;W_(o),Ye.draw(o,a),requestAnimationFrame(n)};Ye=Fd(jn,{reducedMotion:k_}),Ne("loading").hidden=!0,po.disabled=!1;let i=performance.now(),t=i,e=!1;Ms(!1),requestAnimationFrame(n),typeof ResizeObserver=="function"&&new ResizeObserver(()=>Ye.resize()).observe(jn),window.addEventListener("resize",()=>Ye.resize(),{passive:!0}),jn.addEventListener("webglcontextlost",r=>{r.preventDefault(),fo("그래픽 연결을 잠시 복구하고 있어요.")}),jn.addEventListener("webglcontextrestored",()=>Ye.resize()),H_&&(window.popupQA={village:Ye,audio:$e,calendarState:np,updateClock:vo,setBook:Ms,freezeAt(r){ho=r},get opened(){return qe}})}catch(i){console.error(i),Ne("loading").textContent="3D 마을을 열 수 없어요. WebGL을 지원하는 최신 Safari 또는 Chrome에서 다시 열어 주세요.",rn.dataset.book="error"}})();
