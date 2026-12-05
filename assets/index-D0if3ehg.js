(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,re=33776,A=33777,ie=33778,j=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,M=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,De=37820,Oe=37821,ke=36492,Ae=36494,je=36495,Me=36283,Ne=36284,Pe=36285,Fe=36286,Ie=2300,N=2301,Le=2302,Re=2303,ze=2400,P=2401,Be=2402,F=3200,Ve=`srgb`,He=`srgb-linear`,Ue=`linear`,We=`srgb`,Ge=7680,Ke=35044,qe=2e3;function Je(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ye(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Xe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ze(){let e=Xe(`canvas`);return e.style.display=`block`,e}var Qe={};function $e(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tt(...e){let t=e.join(` `);t in Qe||(Qe[t]=!0,I(...e))}function nt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},it=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},at=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ot=1234567,st=Math.PI/180,ct=180/Math.PI;function lt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(at[e&255]+at[e>>8&255]+at[e>>16&255]+at[e>>24&255]+`-`+at[t&255]+at[t>>8&255]+`-`+at[t>>16&15|64]+at[t>>24&255]+`-`+at[n&63|128]+at[n>>8&255]+`-`+at[n>>16&255]+at[n>>24&255]+at[r&255]+at[r>>8&255]+at[r>>16&255]+at[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function ut(e,t){return(e%t+t)%t}function dt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ft(e,t,n){return e===t?0:(n-e)/(t-e)}function pt(e,t,n){return(1-n)*e+n*t}function mt(e,t,n,r){return pt(e,t,1-Math.exp(-n*r))}function ht(e,t=1){return t-Math.abs(ut(e,t*2)-t)}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function _t(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function vt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function yt(e,t){return e+Math.random()*(t-e)}function bt(e){return e*(.5-Math.random())}function xt(e){e!==void 0&&(ot=e);let t=ot+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function St(e){return e*st}function Ct(e){return e*ct}function wt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Tt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Et(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Dt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ot(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kt(e,t){if(t.constructor===Float32Array)return e;let n=Ot(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function At(e,t){if(t.constructor===Float32Array)return e;let n=Ot(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var jt={DEG2RAD:st,RAD2DEG:ct,generateUUID:lt,clamp:R,euclideanModulo:ut,mapLinear:dt,inverseLerp:ft,lerp:pt,damp:mt,pingpong:ht,smoothstep:gt,smootherstep:_t,randInt:vt,randFloat:yt,randFloatSpread:bt,seededRandom:xt,degToRad:St,radToDeg:Ct,isPowerOfTwo:wt,ceilPowerOfTwo:Tt,floorPowerOfTwo:Et,setQuaternionFromProperEuler:Dt,normalize:At,denormalize:kt},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nt.copy(this).projectOnVector(e),this.sub(Nt)}reflect(e){return this.sub(Nt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nt=new B,Pt=new Mt,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ft.makeScale(e,t)),this}rotate(e){return tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ft.makeRotation(-e)),this}translate(e,t){return tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ft.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ft=new V,It=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lt=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rt(){let e={enabled:!0,workingColorSpace:He,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ue:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[He]:{primaries:t,whitePoint:r,transfer:Ue,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:r,transfer:We,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),e}var zt=Rt();function Bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ht,Ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ht===void 0&&(Ht=Xe(`canvas`)),Ht.width=e.width,Ht.height=e.height;let t=Ht.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Xe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Bt(t[e]/255)*255):t[e]=Bt(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Wt=0,Gt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=lt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Kt(r[t].image)):e.push(Kt(r[t]))}else e=Kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var qt=0,Jt=new B,Yt=class e extends it{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=lt(),this.name=``,this.source=new Gt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jt).x}get height(){return this.source.getSize(Jt).y}get depth(){return this.source.getSize(Jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=300,Yt.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zt=class extends it{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Yt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Gt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qt=class extends Zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$t=class extends Yt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},en=class extends Yt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tn.setFromMatrixColumn(e,0).length(),i=1/tn.setFromMatrixColumn(e,1).length(),a=1/tn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rn,e,an)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),on.crossVectors(n,cn),on.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),on.crossVectors(n,cn)),on.normalize(),sn.crossVectors(cn,on),r[0]=on.x,r[4]=sn.x,r[8]=cn.x,r[1]=on.y,r[5]=sn.y,r[9]=cn.y,r[2]=on.z,r[6]=sn.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],j=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*j,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*j,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*j,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tn.set(r[0],r[1],r[2]).length(),o=tn.set(r[4],r[5],r[6]).length(),s=tn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nn.copy(this);let c=1/a,l=1/o,u=1/s;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=l,nn.elements[5]*=l,nn.elements[6]*=l,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tn=new B,nn=new H,rn=new B(0,0,0),an=new B(1,1,1),on=new B,sn=new B,cn=new B,ln=new H,un=new Mt,dn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ln.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ln,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return un.setFromEuler(this),this.setFromQuaternion(un,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER=`XYZ`;var fn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pn=0,mn=new B,hn=new Mt,gn=new H,_n=new B,vn=new B,yn=new B,bn=new Mt,xn=new B(1,0,0),Sn=new B(0,1,0),Cn=new B(0,0,1),wn={type:`added`},Tn={type:`removed`},En={type:`childadded`,child:null},Dn={type:`childremoved`,child:null},On=class e extends it{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=lt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new dn,r=new Mt,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.multiply(hn),this}rotateOnWorldAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.premultiply(hn),this}rotateX(e){return this.rotateOnAxis(xn,e)}rotateY(e){return this.rotateOnAxis(Sn,e)}rotateZ(e){return this.rotateOnAxis(Cn,e)}translateOnAxis(e,t){return mn.copy(e).applyQuaternion(this.quaternion),this.position.add(mn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xn,e)}translateY(e){return this.translateOnAxis(Sn,e)}translateZ(e){return this.translateOnAxis(Cn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_n.copy(e):_n.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(vn,_n,this.up):gn.lookAt(_n,vn,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),hn.setFromRotationMatrix(gn),this.quaternion.premultiply(hn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,e,yn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};On.DEFAULT_UP=new B(0,1,0),On.DEFAULT_MATRIX_AUTO_UPDATE=!0,On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=class extends On{constructor(){super(),this.isGroup=!0,this.type=`Group`}},An={type:`move`},jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(An)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Nn={h:0,s:0,l:0},Pn={h:0,s:0,l:0};function Fn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var In=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ve){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=ut(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Fn(i,r,e+1/3),this.g=Fn(i,r,e),this.b=Fn(i,r,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ve){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ve){let n=Mn[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ve){return zt.workingToColorSpace(Ln.copy(this),e),Math.round(R(Ln.r*255,0,255))*65536+Math.round(R(Ln.g*255,0,255))*256+Math.round(R(Ln.b*255,0,255))}getHexString(e=Ve){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,r=Ln.g,i=Ln.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Ve){zt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,r=Ln.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Pn);let n=pt(Nn.h,Pn.h,t),r=pt(Nn.s,Pn.s,t),i=pt(Nn.l,Pn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new In;In.NAMES=Mn;var Rn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new In(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zn=class extends On{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bn=new B,Vn=new B,Hn=new B,Un=new B,Wn=new B,Gn=new B,Kn=new B,qn=new B,Jn=new B,Yn=new B,Xn=new Xt,Zn=new Xt,Qn=new Xt,$n=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bn.subVectors(e,t),r.cross(Bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Bn.subVectors(r,t),Vn.subVectors(n,t),Hn.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(Vn),s=Bn.dot(Hn),c=Vn.dot(Vn),l=Vn.dot(Hn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)!==null&&Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Un)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Un.x),s.addScaledVector(a,Un.y),s.addScaledVector(o,Un.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Xn.setScalar(0),Zn.setScalar(0),Qn.setScalar(0),Xn.fromBufferAttribute(e,t),Zn.fromBufferAttribute(e,n),Qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xn,i.x),a.addScaledVector(Zn,i.y),a.addScaledVector(Qn,i.z),a}static isFrontFacing(e,t,n,r){return Bn.subVectors(n,t),Vn.subVectors(e,t),Bn.cross(Vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Wn.subVectors(r,n),Gn.subVectors(i,n),qn.subVectors(e,n);let s=Wn.dot(qn),c=Gn.dot(qn);if(s<=0&&c<=0)return t.copy(n);Jn.subVectors(e,r);let l=Wn.dot(Jn),u=Gn.dot(Jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Wn,a);Yn.subVectors(e,i);let f=Wn.dot(Yn),p=Gn.dot(Yn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Gn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Wn,a).addScaledVector(Gn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},er=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nr):nr.fromBufferAttribute(r,t),nr.applyMatrix4(e.matrixWorld),this.expandByPoint(nr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nr),nr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),dr.subVectors(this.max,ur),ir.subVectors(e.a,ur),ar.subVectors(e.b,ur),or.subVectors(e.c,ur),sr.subVectors(ar,ir),cr.subVectors(or,ar),lr.subVectors(ir,or);let t=[0,-sr.z,sr.y,0,-cr.z,cr.y,0,-lr.z,lr.y,sr.z,0,-sr.x,cr.z,0,-cr.x,lr.z,0,-lr.x,-sr.y,sr.x,0,-cr.y,cr.x,0,-lr.y,lr.x,0];return!mr(t,ir,ar,or,dr)||(t=[1,0,0,0,1,0,0,0,1],!mr(t,ir,ar,or,dr))?!1:(fr.crossVectors(sr,cr),t=[fr.x,fr.y,fr.z],mr(t,ir,ar,or,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new B,new B,new B,new B,new B,new B,new B,new B],nr=new B,rr=new er,ir=new B,ar=new B,or=new B,sr=new B,cr=new B,lr=new B,ur=new B,dr=new B,fr=new B,pr=new B;function mr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pr.fromArray(e,a);let o=i.x*Math.abs(pr.x)+i.y*Math.abs(pr.y)+i.z*Math.abs(pr.z),s=t.dot(pr),c=n.dot(pr),l=r.dot(pr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hr=new B,gr=new z,_r=0,vr=class extends it{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_r++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ke,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:Ot(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix4(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyNormalMatrix(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.transformDirection(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.array):Math.round(e*t)}},yr=class extends vr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},br=class extends vr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xr=class extends vr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sr=new er,Cr=new B,wr=new B,Tr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(wr)),this.expandByPoint(Cr.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Er=0,Dr=new H,Or=new On,kr=new B,Ar=new er,jr=new er,Mr=new B,Nr=class e extends it{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=lt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Je(e)?br:yr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dr.makeRotationFromQuaternion(e),this.applyMatrix4(Dr),this}rotateX(e){return Dr.makeRotationX(e),this.applyMatrix4(Dr),this}rotateY(e){return Dr.makeRotationY(e),this.applyMatrix4(Dr),this}rotateZ(e){return Dr.makeRotationZ(e),this.applyMatrix4(Dr),this}translate(e,t,n){return Dr.makeTranslation(e,t,n),this.applyMatrix4(Dr),this}scale(e,t,n){return Dr.makeScale(e,t,n),this.applyMatrix4(Dr),this}lookAt(e){return Or.lookAt(e),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ar.setFromBufferAttribute(n),this.morphTargetsRelative?(Mr.addVectors(this.boundingBox.min,Ar.min),this.boundingBox.expandByPoint(Mr),Mr.addVectors(this.boundingBox.max,Ar.max),this.boundingBox.expandByPoint(Mr)):(this.boundingBox.expandByPoint(Ar.min),this.boundingBox.expandByPoint(Ar.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(Ar.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Mr.addVectors(Ar.min,jr.min),Ar.expandByPoint(Mr),Mr.addVectors(Ar.max,jr.max),Ar.expandByPoint(Mr)):(Ar.expandByPoint(jr.min),Ar.expandByPoint(jr.max))}Ar.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Mr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Mr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Mr.fromBufferAttribute(a,t),o&&(kr.fromBufferAttribute(e,t),Mr.add(kr)),r=Math.max(r,n.distanceToSquared(Mr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mr.fromBufferAttribute(e,t),Mr.normalize(),e.setXYZ(t,Mr.x,Mr.y,Mr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vr(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ke,this.updateRanges=[],this.version=0,this.uuid=lt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=lt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ir=new B,Lr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ot(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix4(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyNormalMatrix(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.transformDirection(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){$e(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$e(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.data.array):Math.round(e*t)}},Rr=new B,zr=new B,Br=new V,Vr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rr.subVectors(n,t).cross(zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Rr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Br.getNormalMatrix(e),r=this.coplanarPoint(Rr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hr=0,Ur=class extends it{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=lt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new In(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ge,this.stencilZFail=Ge,this.stencilZPass=Ge,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new In().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Vr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Wr=class extends Ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new In(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gr,Kr=new B,qr=new B,Jr=new B,Yr=new z,Xr=new z,Zr=new H,Qr=new B,$r=new B,ei=new B,ti=new z,ni=new z,ri=new z,ii=class extends On{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type=`Sprite`,Gr===void 0){Gr=new Nr;let e=new Pr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute(`position`,new Lr(e,3,0,!1)),Gr.setAttribute(`uv`,new Lr(e,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),qr.setFromMatrixScale(this.matrixWorld),Zr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Jr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ai(Qr.set(-.5,-.5,0),Jr,a,qr,r,i),ai($r.set(.5,-.5,0),Jr,a,qr,r,i),ai(ei.set(.5,.5,0),Jr,a,qr,r,i),ti.set(0,0),ni.set(1,0),ri.set(1,1);let o=e.ray.intersectTriangle(Qr,$r,ei,!1,Kr);if(o===null&&(ai($r.set(-.5,.5,0),Jr,a,qr,r,i),ni.set(0,1),o=e.ray.intersectTriangle(Qr,ei,$r,!1,Kr),o===null))return;let s=e.ray.origin.distanceTo(Kr);s<e.near||s>e.far||t.push({distance:s,point:Kr.clone(),uv:$n.getInterpolation(Kr,Qr,$r,ei,ti,ni,ri,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ai(e,t,n,r,i,a){Yr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Xr.copy(Yr):(Xr.x=a*Yr.x-i*Yr.y,Xr.y=i*Yr.x+a*Yr.y),e.copy(t),e.x+=Xr.x,e.y+=Xr.y,e.applyMatrix4(Zr)}var oi=new B,si=new B,ci=new B,li=new B,ui=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){si.copy(e).add(t).multiplyScalar(.5),ci.copy(t).sub(e).normalize(),li.copy(this.origin).sub(si);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ci),o=li.dot(this.direction),s=-li.dot(ci),c=li.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(si).addScaledVector(ci,d),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,j=1/w,ae=T-A*D,oe=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,M=ae*ue-oe*le,fe=se*oe-ce*ae;if(r){if(de<0||M<0||fe<0)return null}else if((de<0||M<0||fe<0)&&(de>0||M>0||fe>0))return null;let pe=de+M+fe;if(pe===0)return null;let me=j*(de*D+M*k+fe*re);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new In(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=new H,pi=new ui,mi=new Tr,hi=new B,gi=new B,_i=new B,vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=class extends On{constructor(e=new Nr,t=new di){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){bi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(yi.fromBufferAttribute(s,e),a?bi.addScaledVector(yi,r):bi.addScaledVector(yi.sub(t),r))}t.add(bi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mi.copy(n.boundingSphere),mi.applyMatrix4(i),pi.copy(e.ray).recast(e.near),mi.containsPoint(pi.origin)===!1&&(pi.intersectSphere(mi,hi)===null||pi.origin.distanceToSquared(hi)>(e.far-e.near)**2)||(fi.copy(i).invert(),pi.copy(e.ray).applyMatrix4(fi),(n.boundingBox===null||pi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Si.copy(s),Si.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Si);return l<n.near||l>n.far?null:{distance:l,point:Si.clone(),object:e}}function Ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gi),e.getVertexPosition(c,_i),e.getVertexPosition(l,vi);let u=wi(e,t,n,r,gi,_i,vi,xi);if(u){let e=new B;$n.getBarycoord(xi,gi,_i,vi,e),i&&(u.uv=$n.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=$n.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=$n.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};$n.getNormal(gi,_i,vi,t.normal),u.face=t,u.barycoord=e}return u}var Ei=new Xt,Di=new Xt,Oi=new Xt,ki=new Xt,Ai=new H,ji=new B,Mi=new Tr,Ni=new H,Pi=new ui,Fi=class extends Ci{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new er),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ji),this.boundingBox.expandByPoint(ji)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ji),this.boundingSphere.expandByPoint(ji)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mi.copy(this.boundingSphere),Mi.applyMatrix4(r),e.ray.intersectsSphere(Mi)!==!1&&(Ni.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Ni),(this.boundingBox===null||Pi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Pi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Di.fromBufferAttribute(r.attributes.skinIndex,e),Oi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ei.copy(t),t.set(0,0,0,0)):(Ei.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ei.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Oi.getComponent(e);if(r!==0){let i=Di.getComponent(e);Ai.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ki.copy(Ei).applyMatrix4(Ai),r)}}return t.isVector4&&(t.w=Ei.w),t.applyMatrix4(this.bindMatrixInverse)}},Ii=class extends On{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Li=class extends Yt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ri=new H,zi=new H,Bi=class e{constructor(e=[],t=[]){this.uuid=lt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:zi;Ri.multiplyMatrices(i,t[r]),Ri.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Li(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new Ii),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Vi=new Tr,Hi=new z(.5,.5),Ui=new B,Wi=class{constructor(e=new Vr,t=new Vr,n=new Vr,r=new Vr,i=new Vr,a=new Vr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476+Hi.distanceTo(e.center),Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ui.x=r.normal.x>0?e.max.x:e.min.x,Ui.y=r.normal.y>0?e.max.y:e.min.y,Ui.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ui)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gi=new H,Ki=class e{constructor(){this.coordinateSystem=qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Wi),n[e].setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Wi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},qi=class extends Yt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ji=class extends Yt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends Yt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xi=class extends Yi{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zi=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qi=class e extends Nr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xr(c,3)),this.setAttribute(`normal`,new xr(l,3)),this.setAttribute(`uv`,new xr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$i=class e extends Nr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new xr(o,3)),this.setAttribute(`normal`,new xr(s,3)),this.setAttribute(`uv`,new xr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ea=class e extends Nr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new xr(u,3)),this.setAttribute(`normal`,new xr(d,3)),this.setAttribute(`uv`,new xr(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class e extends ea{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class e extends Nr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new xr(i,3)),this.setAttribute(`normal`,new xr(i.slice(),3)),this.setAttribute(`uv`,new xr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ra=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function ia(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var aa=new B,oa=new B,sa=new ia,ca=new ia,la=new ia,ua=class extends ra{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(oa.subVectors(r[0],r[1]).add(r[0]),c=oa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(aa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=aa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),sa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ca.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),la.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(sa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ca.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),la.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(sa.calc(s),ca.calc(s),la.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},da=class e extends Nr{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=R(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new xr(a,3)),this.setAttribute(`uv`,new xr(o,2)),this.setAttribute(`normal`,new xr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},fa=class e extends Nr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xr(p,3)),this.setAttribute(`normal`,new xr(m,3)),this.setAttribute(`uv`,new xr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pa=class e extends Nr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xr(p,3)),this.setAttribute(`normal`,new xr(m,3)),this.setAttribute(`uv`,new xr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ma=class e extends na{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ha=class e extends Nr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xr(c,3)),this.setAttribute(`normal`,new xr(l,3)),this.setAttribute(`uv`,new xr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ga(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(va(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(va(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _a(e){let t={};for(let n=0;n<e.length;n++){let r=ga(e[n]);for(let e in r)t[e]=r[e]}return t}function va(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ya(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ba(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var xa={clone:ga,merge:_a},Sa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ca=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wa=class extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sa,this.fragmentShader=Ca,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=ya(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new In().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Xt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ta=class extends wa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ea=class extends Ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new In(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new In(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Da=class extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Aa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ja=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ma=class extends ja{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ze,endingEnd:ze}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case P:i=e,o=2*t-n;break;case Be:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case P:a=e,s=2*n-t;break;case Be:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Na=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Pa=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fa=class extends ja{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ra(n,t,g,y,r);i[p]=Ia(x,o,_,b,m)}return i}};function Ia(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function La(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ra(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ia(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=La(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var za=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Aa(e.settings)&&(n.settings={inTangents:ka(e.settings.inTangents,Array),outTangents:ka(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ie:t=this.InterpolantFactoryMethodDiscrete;break;case N:t=this.InterpolantFactoryMethodLinear;break;case Le:t=this.InterpolantFactoryMethodSmooth;break;case Re:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ie;case this.InterpolantFactoryMethodLinear:return N;case this.InterpolantFactoryMethodSmooth:return Le;case this.InterpolantFactoryMethodBezier:return Re}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Aa(this.settings)&&(Ba(this.settings.inTangents,e),Ba(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Aa(this.settings)&&(Va(this.settings.inTangents,e),Va(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ye(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Le,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Aa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ba(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Va(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}za.prototype.ValueTypeName=``,za.prototype.TimeBufferType=Float32Array,za.prototype.ValueBufferType=Float32Array,za.prototype.DefaultInterpolation=N;var Ha=class extends za{constructor(e,t,n){super(e,t,n)}};Ha.prototype.ValueTypeName=`bool`,Ha.prototype.ValueBufferType=Array,Ha.prototype.DefaultInterpolation=Ie,Ha.prototype.InterpolantFactoryMethodLinear=void 0,Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends za{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName=`color`;var Wa=class extends za{constructor(e,t,n,r){super(e,t,n,r)}};Wa.prototype.ValueTypeName=`number`;var Ga=class extends ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ka=class extends za{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName=`quaternion`,Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends za{constructor(e,t,n){super(e,t,n)}};qa.prototype.ValueTypeName=`string`,qa.prototype.ValueBufferType=Array,qa.prototype.DefaultInterpolation=Ie,qa.prototype.InterpolantFactoryMethodLinear=void 0,qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends za{constructor(e,t,n,r){super(e,t,n,r)}};Ja.prototype.ValueTypeName=`vector`;var Ya={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Xa(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Xa(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Xa(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Za=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Qa=class{constructor(e){this.manager=e===void 0?Za:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var $a=new WeakMap,eo=class extends Qa{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ya.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=$a.get(a);e===void 0&&(e=[],$a.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Xe(`img`);function s(){l(),t&&t(this);let n=$a.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}$a.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ya.remove(`image:${e}`);let n=$a.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}$a.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ya.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},to=class extends Qa{constructor(e){super(e)}load(e,t,n,r){let i=new Yt,a=new eo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},no=class extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new In(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ro=class extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new In(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},io=new H,ao=new B,oo=new B,so=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ao.setFromMatrixPosition(e.matrixWorld),t.position.copy(ao),oo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(io,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},co=new B,lo=new Mt,uo=new B,fo=class extends On{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,lo,uo),uo.x===1&&uo.y===1&&uo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,uo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(co,lo,uo),uo.x===1&&uo.y===1&&uo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,uo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},po=new B,mo=new z,ho=new z,go=class extends fo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ct*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(st*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ct*2*Math.atan(Math.tan(st*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){po.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(po.x,po.y).multiplyScalar(-e/po.z),po.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(po.x,po.y).multiplyScalar(-e/po.z)}getViewSize(e,t){return this.getViewBounds(e,mo,ho),t.subVectors(ho,mo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(st*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_o=class extends so{constructor(){super(new go(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ct*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},vo=class extends no{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new _o}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yo=class extends so{constructor(){super(new go(90,1,.5,500)),this.isPointLightShadow=!0}},bo=class extends no{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new yo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xo=class extends fo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},So=-90,Co=1,wo=class extends On{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new go(So,Co,e,t);r.layers=this.layers,this.add(r);let i=new go(So,Co,e,t);i.layers=this.layers,this.add(i);let a=new go(So,Co,e,t);a.layers=this.layers,this.add(a);let o=new go(So,Co,e,t);o.layers=this.layers,this.add(o);let s=new go(So,Co,e,t);s.layers=this.layers,this.add(s);let c=new go(So,Co,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},To=class extends go{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Eo=`\\[\\]\\.:\\/`,Do=RegExp(`[\\[\\]\\.:\\/]`,`g`),Oo=`[^\\[\\]\\.:\\/]`,ko=`[^`+Eo.replace(`\\.`,``)+`]`,Ao=`((?:WC+[\\/:])*)`.replace(`WC`,Oo),jo=`(WCOD+)?`.replace(`WCOD`,ko),Mo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Oo),No=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Oo),Po=RegExp(`^`+Ao+jo+Mo+No+`$`),Fo=[`material`,`materials`,`bones`,`map`],Io=class{constructor(e,t,n){let r=n||Lo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Do,``)}static parseTrackName(e){let t=Po.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Fo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lo.Composite=Io,Lo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Lo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Lo.prototype.GetterByBindingType=[Lo.prototype._getValue_direct,Lo.prototype._getValue_array,Lo.prototype._getValue_arrayElement,Lo.prototype._getValue_toArray],Lo.prototype.SetterByBindingTypeAndVersioning=[[Lo.prototype._setValue_direct,Lo.prototype._setValue_direct_setNeedsUpdate,Lo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lo.prototype._setValue_array,Lo.prototype._setValue_array_setNeedsUpdate,Lo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lo.prototype._setValue_arrayElement,Lo.prototype._setValue_arrayElement_setNeedsUpdate,Lo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lo.prototype._setValue_fromArray,Lo.prototype._setValue_fromArray_setNeedsUpdate,Lo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ro(e,t,n,r){let i=zo(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case re:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case M:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ke:case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Pe:case Fe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function zo(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Bo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Vo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},W={common:{diffuse:{value:new In(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new In(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new In(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new In(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Ho={basic:{uniforms:_a([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:_a([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new In(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:_a([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new In(0)},specular:{value:new In(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:_a([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new In(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:_a([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new In(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:_a([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:_a([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:_a([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:_a([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:_a([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:_a([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:_a([W.common,W.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:_a([W.lights,W.fog,{color:{value:new In(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};Ho.physical={uniforms:_a([Ho.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new In(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new In(0)},specularColor:{value:new In(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var Uo={r:0,b:0,g:0},Wo=new H,Go=new V;Go.set(-1,0,0,0,1,0,0,0,1);function Ko(e,t,n,r,i,a){let o=new In(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ci(new Qi(1,1,1),new wa({name:`BackgroundCubeMaterial`,uniforms:ga(Ho.backgroundCube.uniforms),vertexShader:Ho.backgroundCube.vertexShader,fragmentShader:Ho.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Go),l.material.toneMapped=zt.getTransfer(i.colorSpace)!==We,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ci(new fa(2,2),new wa({name:`BackgroundMaterial`,uniforms:ga(Ho.background.uniforms),vertexShader:Ho.background.vertexShader,fragmentShader:Ho.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=zt.getTransfer(i.colorSpace)!==We,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Uo,ba(e)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function qo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Jo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Yo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Xo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Vr,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Zo=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new qi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qi(5,5,5),i=new wa({name:`CubemapFromEquirect`,uniforms:ga(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ci(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new wo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qo=256,$o=3,es=20,ts=256,ns=16,rs=3,is=new B,as=new In,os=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wo(1,10,null),this._boxMesh=new Ci(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=is}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(as));let h=new wo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ps(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qo,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Qo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ss(e,!1,!1),n=Math.log2(e)-$o;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ss(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ps()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fs()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ls(),this._integrationMaterial=us());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ns);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ts*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ds());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ss(e,t,n){return new Zo(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:He,depthBuffer:n})}function cs(e,t,n){return new wa({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ls(){return cs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ts}u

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
	`)}function us(){return cs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ns}},`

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
	`)}function ds(){return cs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${es}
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
	`)}function fs(){return cs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ps(){return cs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ms(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Zo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new os(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new os(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function hs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?br:yr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function _s(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ys(e,t,n){let r=new WeakMap,i=new Xt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new $t(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function bs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var xs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ss(e,t,n,r,i,a){let o=new Qt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Nr;u.setAttribute(`position`,new xr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xr([0,2,0,0,2,0],2));let d=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ci(u,d),p=new xo(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Qt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Yi(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},zt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Cs=new Yt,ws=new Yi(1,1),Ts=new Xi(1),Es=new $t,Ds=new en,Os=new qi,ks=[],As=[],js=new Float32Array(16),Ms=new Float32Array(9),Ns=new Float32Array(4);function Ps(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ks[i];if(a===void 0&&(a=new Float32Array(i),ks[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Fs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Is(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ls(e,t){let n=As[t];n===void 0&&(n=new Int32Array(t),As[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Rs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fs(n,t))return;e.uniform2fv(this.addr,t),Is(n,t)}}function Bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Fs(n,t))return;e.uniform3fv(this.addr,t),Is(n,t)}}function Vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fs(n,t))return;e.uniform4fv(this.addr,t),Is(n,t)}}function Hs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Is(n,t)}else{if(Fs(n,r))return;Ns.set(r),e.uniformMatrix2fv(this.addr,!1,Ns),Is(n,r)}}function Us(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Is(n,t)}else{if(Fs(n,r))return;Ms.set(r),e.uniformMatrix3fv(this.addr,!1,Ms),Is(n,r)}}function Ws(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Is(n,t)}else{if(Fs(n,r))return;js.set(r),e.uniformMatrix4fv(this.addr,!1,js),Is(n,r)}}function Gs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fs(n,t))return;e.uniform2iv(this.addr,t),Is(n,t)}}function qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fs(n,t))return;e.uniform3iv(this.addr,t),Is(n,t)}}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fs(n,t))return;e.uniform4iv(this.addr,t),Is(n,t)}}function Ys(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fs(n,t))return;e.uniform2uiv(this.addr,t),Is(n,t)}}function Zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fs(n,t))return;e.uniform3uiv(this.addr,t),Is(n,t)}}function Qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fs(n,t))return;e.uniform4uiv(this.addr,t),Is(n,t)}}function $s(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?$s(ws):Cs,n.setTexture2D(t||a,i)}function tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ds,i)}function nc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?$s(Ts):Os,n.setTextureCube(t||a,i)}function rc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Es,i)}function ic(e){switch(e){case 5126:return Rs;case 35664:return zs;case 35665:return Bs;case 35666:return Vs;case 35674:return Hs;case 35675:return Us;case 35676:return Ws;case 5124:case 35670:return Gs;case 35667:case 35671:return Ks;case 35668:case 35672:return qs;case 35669:case 35673:return Js;case 5125:return Ys;case 36294:return Xs;case 36295:return Zs;case 36296:return Qs;case 35678:case 36198:case 36298:case 36306:case 35682:return ec;case 35679:case 36299:case 36307:return tc;case 35680:case 36300:case 36308:case 36293:return nc;case 36289:case 36303:case 36311:case 36292:return rc}}function ac(e,t){e.uniform1fv(this.addr,t)}function oc(e,t){let n=Ps(t,this.size,2);e.uniform2fv(this.addr,n)}function sc(e,t){let n=Ps(t,this.size,3);e.uniform3fv(this.addr,n)}function cc(e,t){let n=Ps(t,this.size,4);e.uniform4fv(this.addr,n)}function lc(e,t){let n=Ps(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uc(e,t){let n=Ps(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dc(e,t){let n=Ps(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fc(e,t){e.uniform1iv(this.addr,t)}function pc(e,t){e.uniform2iv(this.addr,t)}function mc(e,t){e.uniform3iv(this.addr,t)}function hc(e,t){e.uniform4iv(this.addr,t)}function gc(e,t){e.uniform1uiv(this.addr,t)}function _c(e,t){e.uniform2uiv(this.addr,t)}function vc(e,t){e.uniform3uiv(this.addr,t)}function yc(e,t){e.uniform4uiv(this.addr,t)}function bc(e,t,n){let r=this.cache,i=t.length,a=Ls(n,i);Fs(r,a)||(e.uniform1iv(this.addr,a),Is(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?$s(ws):Cs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xc(e,t,n){let r=this.cache,i=t.length,a=Ls(n,i);Fs(r,a)||(e.uniform1iv(this.addr,a),Is(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ds,a[e])}function Sc(e,t,n){let r=this.cache,i=t.length,a=Ls(n,i);Fs(r,a)||(e.uniform1iv(this.addr,a),Is(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?$s(Ts):Os;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cc(e,t,n){let r=this.cache,i=t.length,a=Ls(n,i);Fs(r,a)||(e.uniform1iv(this.addr,a),Is(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Es,a[e])}function wc(e){switch(e){case 5126:return ac;case 35664:return oc;case 35665:return sc;case 35666:return cc;case 35674:return lc;case 35675:return uc;case 35676:return dc;case 5124:case 35670:return fc;case 35667:case 35671:return pc;case 35668:case 35672:return mc;case 35669:case 35673:return hc;case 5125:return gc;case 36294:return _c;case 36295:return vc;case 36296:return yc;case 35678:case 36198:case 36298:case 36306:case 35682:return bc;case 35679:case 36299:case 36307:return xc;case 35680:case 36300:case 36308:case 36293:return Sc;case 36289:case 36303:case 36311:case 36292:return Cc}}var Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ic(t.type)}},Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wc(t.type)}},Dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function kc(e,t){e.seq.push(t),e.map[t.id]=t}function Ac(e,t,n){let r=e.name,i=r.length;for(Oc.lastIndex=0;;){let a=Oc.exec(r),o=Oc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){kc(n,l===void 0?new Tc(s,e,t):new Ec(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Dc(s),kc(n,e)),n=e}}}var jc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ac(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Mc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Nc=37297,Pc=0;function Fc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ic=new V;function Lc(e){zt._getMatrix(Ic,zt.workingColorSpace,e);let t=`mat3( ${Ic.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(e)){case Ue:return[t,`LinearTransferOETF`];case We:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Rc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Fc(e.getShaderSource(t),r)}return i}function zc(e,t){let n=Lc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Bc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Vc(e,t){let n=Bc[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Hc=new B;function Uc(){return zt.getLuminanceCoefficients(Hc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Hc.x.toFixed(4)}, ${Hc.y.toFixed(4)}, ${Hc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Wc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(qc).join(`
`)}function Gc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Kc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function qc(e){return e!==``}function Jc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(e){return e.replace(Xc,Qc)}function Qc(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Zc(n)}var $c=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function el(e){return e.replace($c,tl)}function tl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var rl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function il(e){return rl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var al={302:`ENVMAP_MODE_REFRACTION`};function ol(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:al[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var sl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:sl[e.combine]||`ENVMAP_BLENDING_NONE`}function ll(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=il(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ol(n),d=cl(n),f=Wc(n),p=Gc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(qc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(qc).join(`
`),g.length>0&&(g+=`
`)):(h=[nl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(qc).join(`
`),g=[nl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:Vc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,zc(`linearToOutputTexel`,n.outputColorSpace),Uc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(qc).join(`
`)),o=Zc(o),o=Jc(o,n),o=Yc(o,n),s=Zc(s),s=Jc(s,n),s=Yc(s,n),o=el(o),s=el(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Mc(i,i.VERTEX_SHADER,v),x=Mc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Rc(i,b,`vertex`),n=Rc(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new jc(i,m),w=Kc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Nc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Pc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ul=0,dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fl(e),t.set(e,n)),n}},fl=class{constructor(e){this.id=ul++,this.code=e,this.usedTimes=0}};function pl(e){return e===1030||e===37490||e===36285}function ml(e,t,n,r,i,a){let o=new fn,s=new dl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,ee;if(x){let e=Ho[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,ee=t.id}let k=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,A=!!i.map,ie=!!i.matcap,j=!!b,ae=j&&b.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,M=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,De=ve&&!!i.iridescenceThicknessMap,Oe=ye&&!!i.sheenColorMap,ke=ye&&!!i.sheenRoughnessMap,Ae=!!i.specularMap,je=!!i.specularColorMap,Me=!!i.specularIntensityMap,Ne=be&&!!i.transmissionMap,Pe=be&&!!i.thicknessMap,Fe=!!i.gradientMap,Ie=!!i.alphaMap,N=i.alphaTest>0,Le=!!i.alphaHash,Re=!!i.extensions,ze=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ze=e.toneMapping);let P=ae?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Be={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:A,matcap:ie,envMap:j,envMapMode:j&&b.mapping,envMapPMREM:ae,envMapMaxLod:ae?P.length-1:null,envMapSize:ae?P[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&pl(i.normalMap.format),metalnessMap:M,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:ye,sheenColorMap:Oe,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:je,specularIntensityMap:Me,transmission:be,transmissionMap:Ne,thicknessMap:Pe,gradientMap:Fe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ie,alphaTest:N,alphaHash:Le,combine:i.combine,mapUv:A&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:M&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:De&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ke&&p(i.sheenRoughnessMap.channel),specularMapUv:Ae&&p(i.specularMap.channel),specularColorMapUv:je&&p(i.specularColorMap.channel),specularIntensityMapUv:Me&&p(i.specularIntensityMap.channel),transmissionMapUv:Ne&&p(i.transmissionMap.channel),thicknessMapUv:Pe&&p(i.thicknessMap.channel),alphaMapUv:Ie&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(le||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(A||Ie),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:A&&i.map.isVideoTexture===!0&&zt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&zt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Re&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Re&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ho[t];n=xa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ll(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function hl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function gl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _l(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||gl),r.length>1&&r.sort(t||_l),i.length>1&&i.sort(t||_l)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function yl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new vl,e.set(t,[i])):n>=r.length?(i=new vl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function bl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new In};break;case`SpotLight`:n={position:new B,direction:new B,color:new In,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new In,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new In,groundColor:new In};break;case`RectAreaLight`:n={color:new In,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function xl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Sl=0;function Cl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wl(e){let t=new bl,n=xl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Cl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Sl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Tl(e){let t=new wl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function El(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Tl(e),t.set(n,[a])):r>=i.length?(a=new Tl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ol=`uniform sampler2D shadow_pass;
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
}`,kl=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Al=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],jl=new H,Ml=new B,Nl=new B;function Pl(e,t,n){let r=new Wi,a=new z,o=new z,c=new Xt,l=new Da,u=new Oa,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new wa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Dl,fragmentShader:Ol}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Nr;y.setAttribute(`position`,new vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ci(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Qt(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Yi(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Zo(a.x),p.map.depthTexture=new Xi(a.x,h)):(p.map=new Qt(a.x,a.y),p.map.depthTexture=new Yi(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ml.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ml),Nl.copy(e.position),Nl.add(kl[t]),e.up.copy(Al[t]),e.lookAt(Nl),e.updateMatrixWorld(),n.makeTranslation(-Ml.x,-Ml.y,-Ml.z),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(jl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Qt(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Fl(e,t){function n(){let t=!1,n=new Xt,r=null,i=new Xt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new In(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,A=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),re=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(ie)[1]),re=A>=1);let j=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new Xt().fromArray(oe),le=new Xt().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),M(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),M(e.CULL_FACE),ve(0);function M(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(M(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):M(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(M(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Se(t){t!==ee&&(re&&e.lineWidth(t),ee=t)}function Ce(t,n,r){t?(M(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?M(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+ne-1),j!==t&&(e.activeTexture(t),j=t)}function Ee(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ne-1:j);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function De(){let t=ae[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ie(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function N(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ze(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function P(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function Be(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function F(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,ae={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new In(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:M,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:Ie,texImage3D:N,pixelStorei:Re,getParameter:Le,updateUBOMapping:Be,uniformBlockBinding:F,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:ze,viewport:P,reset:Ve}}function Il(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Xe(`canvas`)}function O(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Ue:zt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function j(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){se(e.target)}function oe(e){ce(e.target)}function se(e){e.removeEventListener(`dispose`,ae),j(e),le(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(e){e.removeEventListener(`dispose`,oe),j(e),de(e)}function le(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ue(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ue(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function de(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&se(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let M=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,n){let r=f.get(t);if(t.isVideoTexture&&je(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function me(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Ce(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let he={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ge={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,he[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,he[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,he[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ge[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ge[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,_e[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ie(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=fe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ue(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=be(r.start,n.width,4),c=be(t.start,n.width,4);r.start<=i+1&&s===c&&be(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function Se(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ye(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=zt.getPrimaries(zt.workingColorSpace),r=n.colorSpace===``?null:zt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=Me(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ne(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ve(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=A(n,t);if(n.isDepthTexture)u=re(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&xe(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Ro(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Ro(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ne(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ne(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r){if(n.image.length!==6)return;let i=ye(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=zt.getPrimaries(zt.workingColorSpace),s=n.colorSpace===``?null:zt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Me(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ne(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(n,h);ve(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=re(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ne(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function we(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ne(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,ke(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ae(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);Ae(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?me(n.depthTexture,0):pe(n.depthTexture,0);let s=a.__webglTexture,c=ke(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ee(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(n.__webglFramebuffer[0],t,0):Ee(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Te(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Oe=[];function ke(e){return Math.min(p.maxSamples,e.samples)}function Ae(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function je(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(zt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=M;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Se(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=me,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&we(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&De(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,oe),ie(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ae(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ne(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=ke(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ve(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)we(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else we(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ve(s,i),we(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ve(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)we(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else we(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&De(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ae(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Oe.length=0,Oe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Oe.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ae,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):se(t))}C.clear(),b.clear()}}function Ll(e,t){function n(n,r=``){let i,a=zt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Rl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zl=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wa({vertexShader:Rl,fragmentShader:zl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ci(new fa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends it{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Bl,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new z,ee=null,k=null,te=new go;te.viewport=new Xt;let ne=new go;ne.viewport=new Xt;let re=[te,ne],A=new To,ie=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getHandSpace()};function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,j=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,M.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Qt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Yi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Qt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),M.setContext(r),M.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,j=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ct*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ue=null;function de(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new go,o.layers.enable(n),o.viewport=new Xt,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Zi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let M=new Bo;M.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Hl=new H,Ul=new V;Ul.set(-1,0,0,0,1,0,0,0,1);function Wl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ba(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Hl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ul),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Gl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Kl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ql=null;function Jl(){return ql===null&&(ql=new Li(Kl,16,16,k,_),ql.name=`DFG_LUT`,ql.minFilter=s,ql.magFilter=s,ql.wrapS=n,ql.wrapT=n,ql.generateMipmaps=!1,ql.needsUpdate=!0),ql}var Yl=class{constructor(e={}){let{canvas:t=Ze(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,re=[],A=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=Ve;let ue=0,de=0,M=null,fe=-1,pe=null,me=new Xt,he=new Xt,ge=null,_e=new In(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new Xt(0,0,ye,be),Te=new Xt(0,0,ye,be),Ee=!1,De=new Wi,Oe=new Ki,ke=!1,Ae=!1,je=new H,Me=new B,Ne=new Xt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ie(){return M===null?xe:1}let N=n;function Le(e,n){return t.getContext(e,n)}let Re,ze,P,Be,F,He,Ue,We,Ge,Ke,Je,Ye,Xe,Qe,et,tt,rt,it,at,ot,st,ct,lt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),N===null){let t=`webgl2`;if(N=Le(t,e),N===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}R()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),L(`WebGLRenderer: `+e.message),e}function R(){Re=new hs(N),Re.init(),st=new Ll(N,Re),ze=new Yo(N,Re,e,st),P=new Fl(N,Re),ze.reversedDepthBuffer&&m&&P.buffers.depth.setReversed(!0),se=N.createFramebuffer(),ce=N.createFramebuffer(),le=N.createFramebuffer(),Be=new vs(N),F=new hl,He=new Il(N,Re,P,F,ze,st,Be),Ue=new ms(j),We=new Vo(N),ct=new qo(N,We),Ge=new gs(N,We,Be,ct),Ke=new bs(N,Ge,We,ct,Be),it=new ys(N,ze,He),et=new Xo(F),Je=new ml(j,Ue,Re,ze,ct,et),Ye=new Wl(j,F),Xe=new yl,Qe=new El(Re),rt=new Ko(j,Ue,P,Ke,x,s),tt=new Pl(j,Ke,ze),lt=new Gl(N,Be,ze,P),at=new Jo(N,Re,Be),ot=new _s(N,Re,Be),Be.programs=Je.programs,j.capabilities=ze,j.extensions=Re,j.properties=F,j.renderLists=Xe,j.shadowMap=tt,j.state=P,j.info=Be}S!==1009&&(ie=new Ss(S,t.width,t.height,o,r,i));let ut=new Vl(j,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ut.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(Ie()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=C.has(t)}if(e){let e=M.texture.type,t=w.has(e),n=rt.getClearColor(),r=rt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferuiv(N.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferiv(N.COLOR,0,E))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),rt.dispose(),Xe.dispose(),Qe.dispose(),He.dispose(),F.dispose(),Ue.dispose(),Ke.dispose(),Ge.dispose(),ct.dispose(),lt.dispose(),Je.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,bt),ut.removeEventListener(`sessionend`,xt),St.stop()};function dt(e){e.preventDefault(),$e(`WebGLRenderer: Context Lost.`),ae=!0}function ft(){$e(`WebGLRenderer: Context Restored.`),ae=!1;let e=Be.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;R(),Be.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function pt(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),ht(t)}function ht(e){gt(e),F.remove(e)}function gt(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Je.releaseProgram(e)}),e.isShaderMaterial&&Je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ct.setup(i,r,s,n,c);let h,g=at;if(c!==null&&(h=We.get(c),g=ot,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Ie()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Ie()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(Re.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?We.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),ke===!0&&et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),k=Qe.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),oe!==null&&oe.updateLights(k.state.lightsArray),Ae=this.localClippingEnabled,ke=et.init(this.clippingPlanes,Ae),ke===!0&&et.setGlobalState(this.clippingPlanes,t),oe!==null&&tt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),k=A.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Re.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(e){vt&&vt(e)}function bt(){St.stop()}function xt(){St.start()}let St=new Bo;St.setAnimationLoop(yt),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){vt=e,ut.setAnimationLoop(e),e===null?St.stop():St.start()},ut.addEventListener(`sessionstart`,bt),ut.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=ie!==null&&(M===null||n)&&ie.begin(j,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,M),k=Qe.get(e,A.length),k.init(t),k.state.textureUnits=He.getTextureUnits(),A.push(k),je.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Oe.setFromArrayCamera(t):De.setFromProjectionMatrix(je,qe,t.reversedDepth),Ae=this.localClippingEnabled,ke=et.init(this.clippingPlanes,Ae),O=Xe.get(e,re.length),O.init(),re.push(O),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,j.sortObjects)}Ct(e,t,0,j.sortObjects),O.finish(),oe!==null&&oe.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(Se,Ce),Fe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Fe&&rt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ke===!0&&et.beginShadows();let i=k.state.shadowsArray;if(tt.render(i,e,t),ke===!0&&et.endShadows(),(r&&ie.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);Fe&&rt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(O,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),Fe&&rt.render(e),wt(O,e,t)}M!==null&&de===0&&(He.updateMultisampleRenderTarget(M),He.updateRenderTargetMipmap(M)),r&&ie.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),ct.resetDefaultState(),fe=-1,pe=null,A.pop(),A.length>0?(k=A[A.length-1],He.setTextureUnits(k.state.textureUnits),ke===!0&&et.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,re.pop(),O=re.length>0?re[re.length-1]:null,oe!==null&&oe.renderEnd()};function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ne.setFromMatrixPosition(e.matrixWorld).applyMatrix4(je);let i=Ke.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ne.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ne.copy(e.boundingSphere.center)),Ne.applyMatrix4(e.matrixWorld).applyMatrix4(je)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ne.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ne.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ke===!0&&et.setGlobalState(j.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Re.has(`EXT_color_buffer_half_float`)||Re.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Qt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ze.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(_e),ve=j.getClearAlpha(),ve<1&&j.setClearColor(0xffffff,.5),j.clear(),Fe&&rt.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ke===!0&&et.setGlobalState(j.clippingPlanes,r),Et(e,n,r),He.updateMultisampleRenderTarget(a),He.updateRenderTargetMipmap(a),Re.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(He.updateMultisampleRenderTarget(a),He.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,d),j.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),j.toneMapping=f}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Pe);let r=F.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Je.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ue.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return z(e,s),d}else s.uniforms=Je.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,j),d=Je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=et.uniform),z(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function jt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=jc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function z(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Pe),He.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?j.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:zt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ue.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=k.state.lights;if(ke===!0&&(Ae===!0||e!==pe)){let t=e===pe&&r.id===fe;et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?At(r,t,i,s,h):kt(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(P.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,Me.setFromMatrixPosition(e.matrixWorld)),ze.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,He),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,He),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,He),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,He)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,He))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,He),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,He),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,He));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&it.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Jl()),w){if(E.setValue(N,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Nt(O,T),a&&r.fog===!0&&Ye.refreshFogUniforms(O,a),Ye.refreshMaterialUniforms(O,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}jc.upload(N,jt(v),O,He)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(jc.upload(N,jt(v),O,He),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lt.update(n,S),lt.bind(n,S)}}return S}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)He.setupRenderTarget(e);else if(o.__hasExternalTextures)He.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);He.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&He.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=se),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function V(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ze.textureFormatReadable(e.format),t.__typeReadable=ze.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=V(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,st.convert(c),st.convert(l),a)}finally{let e=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=V(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,st.convert(l),st.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nt(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;He.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=st.convert(t.format),_=st.convert(t.type),v;t.isData3DTexture?(He.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(He.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(He.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ce),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&He.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?He.setTextureCube(e,0):e.isData3DTexture?He.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?He.setTexture2DArray(e,0):He.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ue=0,de=0,M=null,P.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}},Xl=(e,t,n)=>e<t?t:e>n?n:e,Zl=(e,t,n)=>e+(t-e)*n;function Ql(e){return e=(e+Math.PI)%(Math.PI*2),e<0&&(e+=Math.PI*2),e-Math.PI}function $l(e,t,n){return e<t?Math.min(e+n,t):Math.max(e-n,t)}function eu(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return{next:n,range:(e,t)=>e+(t-e)*n(),int:e=>Math.floor(n()*e),pick:e=>e[Math.floor(n()*e.length)],shuffle(e){for(let t=e.length-1;t>0;t--){let r=Math.floor(n()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}}}var tu=(e,t)=>Math.atan2(e,t);function nu(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function ru(e,{repeat:n=!0,pixel:r=!0}={}){let i=new Ji(e);return i.colorSpace=Ve,n&&(i.wrapS=i.wrapT=t),i.userData.pixel=r,i.minFilter=l,i.anisotropy=4,i}var iu=e=>`rgb(${e|0},${e|0},${e+2|0})`;function au(e,t,n,r,i){let a=e.getImageData(0,0,t,n),o=a.data;for(let e=0;e<o.length;e+=4){let t=(r.next()-.5)*i;o[e]+=t,o[e+1]+=t,o[e+2]+=t}e.putImageData(a,0,0)}var ou=`#dcdcda`,su=[`blank`,`grin`,`panic`,`wide`,`hollow`,`drawn`,`stare`],cu=`#1b1c1e`;function lu(e,t,n,r=ou){e.fillStyle=r,e.fillRect(0,n,256,128);let i=e=>n+e;if(e.fillStyle=cu,t===`grin`)e.fillRect(49,i(46),6,9),e.fillRect(73,i(46),6,9),e.fillRect(48,i(42),9,2),e.fillRect(71,i(42),9,2),e.beginPath(),e.ellipse(64,i(74),17,11,0,0,Math.PI),e.fill(),e.fillStyle=`#eeeeec`,e.fillRect(51,i(74),26,4);else if(t===`panic`)e.fillStyle=`#f4f4f2`,e.fillRect(46,i(42),11,13),e.fillRect(71,i(42),11,13),e.fillStyle=cu,e.fillRect(50,i(47),4,4),e.fillRect(74,i(47),4,4),e.fillRect(46,i(36),10,2),e.fillRect(72,i(36),10,2),e.beginPath(),e.ellipse(64,i(78),7,10,0,0,Math.PI*2),e.fill();else if(t===`wide`){e.fillRect(51,i(40),4,4),e.fillRect(73,i(40),4,4),e.lineWidth=3,e.strokeStyle=cu,e.beginPath(),e.ellipse(64,i(62),44,16,0,.12,Math.PI-.12),e.stroke();for(let t=-5;t<=5;t++)e.fillRect(64+t*6-1,i(70)+Math.abs(t)*-1.2,2,6)}else t===`hollow`?(e.beginPath(),e.ellipse(52,i(50),8,11,0,0,Math.PI*2),e.ellipse(76,i(50),8,11,0,0,Math.PI*2),e.fill(),e.fillStyle=`#3a3d44`,e.fillRect(51,i(61),2,14),e.fillRect(75,i(61),2,10)):t===`drawn`?(e.lineWidth=3,e.strokeStyle=cu,e.beginPath(),e.moveTo(44,i(44)),e.lineTo(57,i(50)),e.moveTo(84,i(44)),e.lineTo(71,i(50)),e.stroke(),e.beginPath(),e.ellipse(64,i(82),6,20,0,0,Math.PI*2),e.fill()):t===`stare`&&(e.fillStyle=`#f6f6f4`,e.beginPath(),e.ellipse(52,i(50),9,9,0,0,Math.PI*2),e.ellipse(76,i(50),9,9,0,0,Math.PI*2),e.fill(),e.fillStyle=cu,e.fillRect(51,i(49),2,2),e.fillRect(75,i(49),2,2),e.fillRect(54,i(76),20,2))}function uu(e,n){let[r,i]=nu(256,128);lu(i,e,0,n);let a=ru(r,{repeat:!1});return a.wrapS=t,a}function du(){let[e,n]=nu(256,1024);for(let e=0;e<8;e++)lu(n,su[e]??`blank`,e*128);let r=ru(e,{repeat:!1});return r.wrapS=t,r.userData.rows=8,r}function fu(e,t,n,r,i,a,o){let[s,c]=nu(e,e),l=e/t;for(let e=0;e<t;e++)for(let i=0;i<t;i++)c.fillStyle=iu(n+(a.next()-.5)*r),c.fillRect(i*l,e*l,l,l);au(c,e,e,a,o),c.fillStyle=iu(i);for(let n=0;n<t;n++)c.fillRect(n*l,0,1,e),c.fillRect(0,n*l,e,1);return s}function pu(e){let[t,n]=nu(64,64);n.fillStyle=iu(150),n.fillRect(0,0,64,64),au(n,64,64,e,14),n.fillStyle=iu(122);for(let e=0;e<8;e++){n.fillRect(0,e*8,64,1);let t=e%2?8:0;for(let r=t;r<64;r+=16)n.fillRect(r,e*8,1,8)}return t}function mu(e,t){let[n,r]=nu(64,64);r.fillStyle=iu(t),r.fillRect(0,0,64,64);for(let t=0;t<40;t++)r.fillStyle=`rgba(0,0,0,${e.range(.01,.04)})`,r.fillRect(e.int(64),e.int(64),e.int(12)+2,e.int(12)+2);return au(r,64,64,e,9),n}function hu(e){let[t,n]=nu(32,64);for(let e=0;e<64;e++){let t=e%8/8,r=120-Math.abs(t-.35)*70+(t>.85?-25:0);n.fillStyle=`rgb(${r|0},${r+3|0},${r+7|0})`,n.fillRect(0,e,32,1)}return au(n,32,64,e,10),t}function gu(e){let[t,n]=nu(64,16);for(let e=0;e<64;e++){let t=98+Math.sin(e/64*Math.PI*10)*22;n.fillStyle=`rgb(${t|0},${t+2|0},${t+8|0})`,n.fillRect(e,0,1,16)}return au(n,64,16,e,8),t}function _u(e){let[t,n]=nu(64,64);n.fillStyle=iu(176),n.fillRect(0,0,64,64);for(let t=0;t<260;t++)n.fillStyle=iu(150),n.fillRect(e.int(64),e.int(64),1,1);return au(n,64,64,e,6),n.fillStyle=iu(132),n.fillRect(0,0,64,2),n.fillRect(0,0,2,64),t}function vu(e){let[t,n]=nu(64,8);n.fillStyle=e,n.fillRect(0,0,64,8),n.fillStyle=`#d8dadc`;for(let e of[13,18,45,50])n.fillRect(e,0,2,8);return ru(t)}function yu(e){let[t,n]=nu(64,8);return n.fillStyle=e,n.fillRect(0,0,64,8),n.fillStyle=`#b8bcbf`,n.fillRect(0,0,1,8),n.fillRect(63,0,1,8),ru(t)}function bu({w:e,h:t,bg:n,fg:r,lines:i,font:a=`bold 26px "Arial Narrow", Arial, sans-serif`,align:o}){let[s,c]=nu(e,t);c.fillStyle=n,c.fillRect(0,0,e,t),c.fillStyle=r,c.strokeStyle=r,c.font=a,c.textBaseline=`middle`;let l=t/i.length;i.forEach((t,n)=>{let r=l*n+l/2;t.arrow?(xu(c,22,r,t.arrow),c.textAlign=`left`,c.fillText(t.text,46,r+1)):(c.textAlign=o??`center`,c.fillText(t.text,o===`left`?10:e/2,r+1))});let u=ru(s,{repeat:!1,pixel:!1});return u.anisotropy=4,u}function xu(e,t,n,r){e.save(),e.translate(t,n),e.rotate({up:-Math.PI/2,down:Math.PI/2,left:Math.PI,right:0}[r]),e.lineWidth=4,e.beginPath(),e.moveTo(-11,0),e.lineTo(10,0),e.moveTo(3,-8),e.lineTo(11,0),e.lineTo(3,8),e.stroke(),e.restore()}function Su(){let[e,t]=nu(128,128),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`#ffffff`),n.addColorStop(.42,`#f2f2f2`),n.addColorStop(.5,`#bdbdbd`),n.addColorStop(.56,`#d6d6d6`),n.addColorStop(.75,`#5c5c5c`),n.addColorStop(1,`#000000`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Ji(e);return r.colorSpace=Ve,r}function Cu(e){let[t,n]=nu(128,128);for(let e=0;e<2;e++)for(let t=0;t<2;t++)n.fillStyle=iu((t+e)%2?158:118),n.fillRect(t*64,e*64,64,64);return au(n,128,128,e,12),n.fillStyle=iu(96),n.fillRect(0,0,128,1),n.fillRect(0,0,1,128),n.fillRect(0,64,128,1),n.fillRect(64,0,1,128),t}function wu(e){let[t,n]=nu(64,64);n.fillStyle=`#0b1220`,n.fillRect(0,0,64,64);for(let t=0;t<6;t++)n.fillStyle=`rgba(160,180,210,${e.range(.15,.4)})`,n.fillRect(e.int(64),e.int(64),1,1);return n.fillStyle=`#3c4249`,n.fillRect(0,0,64,3),n.fillRect(0,0,3,64),t}function Tu(e){let[t,n]=nu(64,64);for(let t=0;t<8;t++){n.fillStyle=iu(118+(e.next()-.5)*18),n.fillRect(0,t*8,64,8);for(let r=0;r<3;r++)n.fillStyle=`rgba(0,0,0,${e.range(.04,.09)})`,n.fillRect(0,t*8+1+e.int(6),64,1)}au(n,64,64,e,8),n.fillStyle=iu(84);for(let e=0;e<8;e++){n.fillRect(0,e*8,64,1);let t=e*23%32;n.fillRect(t,e*8,1,8),n.fillRect(t+32,e*8,1,8)}return t}function Eu(e,t){let[n,r]=nu(64,64);return r.fillStyle=`rgb(${t},${t+1},${t+9})`,r.fillRect(0,0,64,64),au(r,64,64,e,16),n}function Du(e){let[t,n]=nu(128,128);n.fillStyle=iu(182),n.fillRect(0,0,128,128),n.strokeStyle=`rgba(70,74,80,0.18)`;for(let t=0;t<7;t++){n.lineWidth=e.range(.6,1.6),n.beginPath();let t=e.int(128),r=0;for(n.moveTo(t,r);r<128;)t+=e.range(-9,9),r+=e.range(6,14),n.lineTo(t,r);n.stroke()}return au(n,128,128,e,6),n.fillStyle=iu(150),n.fillRect(0,0,128,1),n.fillRect(0,0,1,128),t}function Ou(e){return fu(64,8,200,8,160,e,5)}function ku(e){let[t,n]=nu(128,128);n.fillStyle=iu(104),n.fillRect(0,0,128,128);for(let t=0;t<70;t++){n.fillStyle=`rgba(0,0,0,${e.range(.02,.07)})`;let t=e.int(14)+3;n.fillRect(e.int(128),e.int(128),t,t)}return au(n,128,128,e,14),n.fillStyle=iu(70),n.fillRect(0,0,128,1),n.fillRect(0,0,1,128),t}function Au(e){let[t,n]=nu(64,64);for(let t=0;t<64;t++)for(let r=0;r<64;r++){let i=96+Math.sin(r/64*Math.PI*6+Math.sin(t/64*Math.PI*4)*1.4)*22+e.range(-6,6);n.fillStyle=`rgb(${i|0},${i+14|0},${i+30|0})`,n.fillRect(r,t,1,1)}return t}function ju(e){let[t,n]=nu(32,32);n.fillStyle=`rgb(150,170,190)`,n.fillRect(0,0,32,32);for(let t=0;t<32;t++){n.fillStyle=`rgba(235,242,250,${e.range(.1,.7)})`;let r=e.int(32);n.fillRect(t,r,1,6+e.int(14)),n.fillRect(t,r-32,1,6+e.int(14))}return t}function Mu(){let e=eu(1234);return{floorCorridor:ru(fu(128,4,150,14,102,e,12)),floorSports:ru(fu(64,2,86,6,70,e,16)),floorClothing:ru(fu(128,2,168,10,128,e,8)),floorStaff:ru(mu(e,112)),floorAtrium:ru(Cu(e)),skylight:ru(wu(e)),ceiling:ru(_u(e)),wall:ru(mu(e,186)),wallStaff:ru(pu(e)),pillar:ru(fu(32,2,176,8,150,e,16)),shutter:ru(hu(e)),curtain:ru(gu(e)),floorPlank:ru(Tu(e)),floorCarpet:ru(Eu(e,92)),floorMarble:ru(Du(e)),floorClinic:ru(Ou(e)),floorConcrete:ru(ku(e)),water:ru(Au(e)),waterFall:ru(ju(e)),cookie:Su(),faces:{...Object.fromEntries(su.slice(1).map(e=>[e,uu(e)]))},faceAtlas:du(),sleeveStripes:vu,torsoZip:yu}}var Nu=`
vec4 pixelSample( sampler2D tex, vec2 uv ) {
  vec2 size = vec2( textureSize( tex, 0 ) );
  vec2 p = uv * size;
  vec2 seam = floor( p + 0.5 );
  p = seam + clamp( ( p - seam ) / max( fwidth( p ), vec2( 1e-5 ) ), -0.5, 0.5 );
  return textureGrad( tex, p / size, dFdx( uv ), dFdy( uv ) );
}
`;function Pu(e){if(e.userData.pixelFilter)return e;e.userData.pixelFilter=!0;let t=e.customProgramCacheKey(),n=e.onBeforeCompile;return e.onBeforeCompile=(t,r)=>{n?.call(e,t,r),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`${Nu}\nvoid main() {`).replace(`texture2D( map, vMapUv )`,`pixelSample( map, vMapUv )`)},e.customProgramCacheKey=()=>`pixelFilter|${t}`,e.needsUpdate=!0,e}function Fu(e){e.traverse(e=>{if(e.isMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])t?.map?.userData?.pixel&&Pu(t)})}var Iu=e=>new Ea(e);function Lu(e){let t={floorCorridor:Iu({map:e.floorCorridor,roughness:.38}),floorSports:Iu({map:e.floorSports,roughness:.85}),floorClothing:Iu({map:e.floorClothing,roughness:.3}),floorStaff:Iu({map:e.floorStaff,roughness:.9}),floorAtrium:Iu({map:e.floorAtrium,roughness:.32}),skylight:new di({map:e.skylight}),sofa:Iu({color:5068128,roughness:.95}),linen:Iu({color:0xb9bec4,roughness:.95}),tvBlack:Iu({color:987411,roughness:.25}),ceiling:Iu({map:e.ceiling,roughness:.95}),wall:Iu({map:e.wall,roughness:.85}),wallStaff:Iu({map:e.wallStaff,roughness:.9}),pillar:Iu({map:e.pillar,roughness:.6}),shutter:Iu({map:e.shutter,roughness:.5,metalness:.35,side:2}),curtain:Iu({map:e.curtain,roughness:1}),glass:Iu({color:0x9fb0bb,roughness:.16,transparent:!0,opacity:.16,depthWrite:!1,side:2}),frame:Iu({color:2829873,roughness:.45,metalness:.5}),fascia:Iu({color:3816769,roughness:.75}),tube:new di({color:0xf1f5ff}),tubeOff:Iu({color:9080724,roughness:.4}),fixture:Iu({color:0xa9adb1,roughness:.5,metalness:.2}),wood:Iu({color:4867394,roughness:.8}),metalDark:Iu({color:1974306,roughness:.5,metalness:.4}),chrome:Iu({color:0xb4b9be,roughness:.3,metalness:.35}),plant:Iu({color:3823422,roughness:.85,side:2}),pot:Iu({color:7172211,roughness:.8}),cardboard:Iu({color:8090729,roughness:.95}),yellow:Iu({color:0xd8b41d,roughness:.55}),whiteBox:Iu({color:0xc4c7ca,roughness:.7}),counter:Iu({color:5593437,roughness:.6}),screen:new di({color:2968154}),panelLedOn:new di({color:4641146}),panelLedOff:new di({color:0xc23a3a}),exitSign:new di({color:2805866}),night:new di({color:329482}),clothes:[2500652,7106935,2042690,3886697,0xc7cacd,4870720,8096149,4998738].map(e=>Iu({color:e,roughness:.95})),floorPlank:Iu({map:e.floorPlank,roughness:.6}),floorCarpet:Iu({map:e.floorCarpet,roughness:1}),floorMarble:Iu({map:e.floorMarble,roughness:.22}),floorClinic:Iu({map:e.floorClinic,roughness:.3}),floorConcrete:Iu({map:e.floorConcrete,roughness:.92}),water:Iu({map:e.water,color:0x9fb4c4,roughness:.08,metalness:.1}),waterFall:Iu({map:e.waterFall,color:0xc9d6e0,roughness:.1,transparent:!0,opacity:.55,depthWrite:!1,side:2}),diffuser:new di({color:9147809}),tint:zu};for(let e of Object.values(t))e?.isMaterial&&e.map?.userData.pixel&&Pu(e);return t}var Ru=new Map;function zu(e,t=.8,n=0,r=0){let i=`${e}:${t}:${n}:${r}`,a=Ru.get(i);return a||(a=Iu({color:e,roughness:t,metalness:n,side:r}),Ru.set(i,a)),a}function Bu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Nr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Vu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Vu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Vu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new vr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Hu=14;function Uu(e,t=[1,1,1],n=Hu){let r=new da(e.map(([e,t])=>new z(e,t)),n);return r.scale(t[0],t[1],t[2]),r.computeVertexNormals(),r}function Wu(e,t,n,r=1){let i=t*r,a=n*r;return Uu([[0,-e],[a*.7,-e+.01],[a,-e+.04],[(i+a)*.52,-e*.5],[i,-.04],[i*.7,-.008],[0,0]])}var Gu=[[0,0],[.128,0],[.132,.08],[.148,.2],[.165,.32],[.168,.41],[.14,.48],[.08,.52],[0,.53]];function Ku(e=1,t=0){let n=Gu.map(([t,n])=>[t*e,n]);return t&&n.splice(1,0,[.13*e,-t]),n[0]=[0,-t],Uu(n,[1.24,1,.64])}function qu(e=1){return Uu([[0,-.2],[.085*e,-.19],[.145*e,-.11],[.138*e,-.01],[0,0]],[1.16,1,.74])}function Ju(){let e=new pa(.05,10,8);return e.scale(.95,.62,2.35),e.translate(0,-.035,.065),e}function Yu(){let e=new Qi(.1,.075,.27,1,1,2);return e.translate(0,-.035,.065),e}function Xu(){let e=new pa(.05,10,8);return e.scale(.55,1.75,.95),e.translate(0,-.08,0),e}function Zu(){let e=new pa(.1,18,14);return e.scale(.84,1.13,.95),e}function Qu(){let e=new pa(.13,12,8,0,Math.PI*2,0,Math.PI*.55);return e.scale(1,.9,1),e.rotateX(-.9),e}function $u(e){return Uu([[.205,-e],[.19,-e*.5],[.165,-.04],[.15,.02]],[1.18,1,.82])}var ed={hipY:1.06,upperArm:.29,foreArm:.26,thigh:.44,shin:.43,shoulderX:.212,shoulderY:.43,hipX:.092,hipDrop:-.12},td=null;function nd(){return td||(td={torso:Ku(),pelvis:qu(),neck:Wu(.09,.044,.05),head:Zu(),upperArm:Wu(ed.upperArm,.045,.038),foreArm:Wu(ed.foreArm,.037,.028),hand:Xu(),thigh:Wu(ed.thigh,.074,.052),shin:Wu(ed.shin,.05,.034),foot:Ju(),shoe:Yu(),joint:new pa(1,10,8),jacket:Ku(1.09,.1),shirt:Ku(1.06,.06),sleeveUpper:Wu(ed.upperArm+.02,.045,.04,1.3),sleeveUpperShort:Wu(ed.upperArm*.45,.045,.043,1.32),sleeveFore:Wu(ed.foreArm-.03,.04,.033,1.3),shorts:qu(1.1),legUpper:Wu(ed.thigh,.074,.056,1.15),legUpperShort:Wu(ed.thigh*.48,.074,.066,1.17),legLower:Wu(ed.shin,.054,.042,1.2),collar:new ha(.055,.016,6,14),hood:Qu(),tag:new Qi(.07,.1,.006),coat:$u(.4),robe:$u(.62),puffer:Ku(1.2,.12),tie:new Qi(.055,.3,.012),knot:new Qi(.04,.035,.02),belt:new ea(.5,.5,1,14,1,!0),bib:new Qi(.24,.24,.02),strap:new Qi(.035,.3,.015)},td)}var rd=[`hips`,`spine`,`neck`,`head`,`lShoulder`,`lElbow`,`lWrist`,`rShoulder`,`rElbow`,`rWrist`,`lHip`,`lKnee`,`lAnkle`,`rHip`,`rKnee`,`rAnkle`],id=e=>({...ad,...e}),ad=Object.fromEntries(rd.map(e=>[e,[0,0,0]]));ad.lShoulder=[0,0,.12],ad.rShoulder=[0,0,-.12],ad.lElbow=[-.1,0,0],ad.rElbow=[-.1,0,0];var od={rest:id({}),hip:id({lShoulder:[.15,0,.62],lElbow:[0,0,-1.75],rShoulder:[0,0,-.1],rHip:[.05,0,-.08],lHip:[-.05,0,.04],rKnee:[.12,0,0],head:[0,.35,.05]}),wave:id({rShoulder:[0,0,-2.5],rElbow:[0,0,.55],lShoulder:[.05,0,.1],head:[0,-.2,0],spine:[0,0,.04]}),point:id({rShoulder:[-1.45,.1,-.15],rElbow:[-.1,0,0],lShoulder:[.1,0,.18],head:[0,-.25,0],spine:[0,-.15,0],lHip:[-.12,0,.05]}),cross:id({lShoulder:[-.35,0,.2],lElbow:[-1.75,-1.25,0],rShoulder:[-.35,0,-.2],rElbow:[-1.75,1.25,0],head:[.08,0,0]}),stride:id({lHip:[-.35,0,.05],rHip:[.28,0,-.05],rKnee:[.15,0,0],lShoulder:[.3,0,.12],rShoulder:[-.3,0,-.12],rElbow:[-.6,0,0]}),lean:id({hips:[0,0,.05],spine:[0,.1,-.1],lHip:[.06,0,.12],lKnee:[.25,0,0],rShoulder:[0,0,-.35],rElbow:[-.3,0,0],head:[.1,.3,.12]}),think:id({rShoulder:[-.6,0,-.2],rElbow:[-2.3,0,0],lShoulder:[-.4,0,.1],lElbow:[-1.5,.6,0],head:[.2,-.1,0]}),skateRide:id({hips:[0,0,0],spine:[.15,.45,0],neck:[0,.35,0],head:[0,.6,.05],lShoulder:[.4,0,1.15],lElbow:[-.5,0,0],rShoulder:[-.6,0,-1.25],rElbow:[-.4,0,0],lHip:[-.35,0,.08],lKnee:[.55,0,0],lAnkle:[-.2,0,0],rHip:[.25,0,-.08],rKnee:[.45,0,0],rAnkle:[-.25,0,0]}),skatePush:id({spine:[.3,.25,0],neck:[0,.3,0],head:[0,.5,0],lShoulder:[-.5,0,.5],rShoulder:[.6,0,-.5],rElbow:[-.6,0,0],lHip:[-.2,0,.04],lKnee:[.75,0,0],lAnkle:[-.4,0,0],rHip:[.75,0,-.04],rKnee:[.35,0,0]}),panicStand:id({spine:[-.15,0,0],lShoulder:[-.2,0,1.3],lElbow:[-1.2,0,0],rShoulder:[-.2,0,-1.3],rElbow:[-1.2,0,0],head:[-.15,0,0],lHip:[-.4,0,.1],lKnee:[.9,0,0]}),limbo:id({spine:[-1.05,0,0],neck:[.35,0,0],head:[.45,0,0],lShoulder:[.4,0,1.4],rShoulder:[.4,0,-1.4],lHip:[-.9,0,.12],lKnee:[1.6,0,0],lAnkle:[-.5,0,0],rHip:[-.7,0,-.12],rKnee:[1.5,0,0],rAnkle:[-.6,0,0]}),stare:id({spine:[.04,0,0],neck:[.12,0,0],head:[.18,0,.06],lShoulder:[.05,0,.22],rShoulder:[.05,0,-.22],lElbow:[-.05,0,0],rElbow:[-.05,0,0]}),mourn:id({hips:[0,0,0],spine:[.55,0,0],neck:[.35,0,0],head:[.3,0,0],lShoulder:[-1.15,.3,.25],lElbow:[-2.2,0,0],rShoulder:[-1.15,-.3,-.25],rElbow:[-2.2,0,0],lHip:[-1.45,0,.08],lKnee:[1.5,0,0],lAnkle:[-.1,0,0],rHip:[.05,0,-.08],rKnee:[2.2,0,0],rAnkle:[.9,0,0]}),grab:id({spine:[.28,0,0],neck:[-.15,0,0],head:[-.12,0,0],lShoulder:[-1.5,.15,.05],lElbow:[-.35,0,0],lWrist:[0,0,-.3],rShoulder:[-1.5,-.15,-.05],rElbow:[-.35,0,0],rWrist:[0,0,.3],lHip:[-.35,0,.05],lKnee:[.3,0,0],rHip:[.25,0,-.05],rKnee:[.2,0,0]}),reel:id({spine:[-.35,.3,.2],neck:[-.2,0,.15],head:[-.25,.2,.2],lShoulder:[-.4,0,1.4],lElbow:[-.6,0,0],rShoulder:[.5,0,-.5],rElbow:[-1,0,0],lHip:[.35,0,.1],lKnee:[.3,0,0],rHip:[-.5,0,-.08],rKnee:[.6,0,0]}),stalk:id({spine:[.4,0,0],neck:[-.2,0,0],head:[-.15,0,0],lShoulder:[-.9,0,.35],lElbow:[-.9,0,0],rShoulder:[-.9,0,-.35],rElbow:[-.9,0,0],lHip:[-.55,0,.05],lKnee:[.9,0,0],lAnkle:[-.3,0,0],rHip:[-.2,0,-.05],rKnee:[.6,0,0],rAnkle:[-.35,0,0]}),hopStand:id({spine:[.05,0,.06],lShoulder:[0,0,1.2],lElbow:[-.3,0,0],rShoulder:[0,0,-1.2],rElbow:[-.3,0,0],lHip:[-.1,0,-.04],lKnee:[.35,0,0],lAnkle:[-.2,0,0]}),hopAir:id({spine:[.2,0,.02],lShoulder:[.2,0,1.55],lElbow:[-.5,0,0],rShoulder:[.2,0,-1.55],rElbow:[-.5,0,0],lHip:[-.05,0,-.04],lKnee:[.05,0,0],lAnkle:[.45,0,0]}),scared:id({spine:[-.22,0,0],neck:[-.1,0,0],head:[-.12,0,0],lShoulder:[-1,0,.45],lElbow:[-2.1,0,0],rShoulder:[-1,0,-.45],rElbow:[-2.1,0,0],lHip:[.15,0,.06],rHip:[-.25,0,-.06],rKnee:[.35,0,0]}),slump:id({spine:[.35,0,.1],neck:[.3,0,0],head:[.3,0,.2],lShoulder:[.1,0,.05],rShoulder:[.1,0,-.05],lKnee:[.3,0,0],rKnee:[.3,0,0]})};function sd(e,t){let n=Math.sin(e),r=Math.cos(e);return ld(t.hips,0,n*.12,0),ld(t.spine,.22,-n*.2,0),ld(t.neck,0,0,0),ld(t.head,-.1,0,0),ld(t.lShoulder,n*.85,0,.18),ld(t.rShoulder,-n*.85,0,-.18),ld(t.lElbow,-1.3,0,0),ld(t.rElbow,-1.3,0,0),ld(t.lWrist,0,0,0),ld(t.rWrist,0,0,0),ld(t.lHip,-n*.75-.1,0,.03),ld(t.rHip,n*.75-.1,0,-.03),ld(t.lKnee,.25+Math.max(0,r)*1.25,0,0),ld(t.rKnee,.25+Math.max(0,-r)*1.25,0,0),ld(t.lAnkle,0,0,0),ld(t.rAnkle,0,0,0),t}function cd(e,t){let n=Math.sin(e),r=Math.cos(e);return ld(t.hips,0,n*.06,0),ld(t.spine,.03,-n*.06,0),ld(t.neck,0,0,0),ld(t.head,0,0,0),ld(t.lShoulder,n*.35,0,.1),ld(t.rShoulder,-n*.35,0,-.1),ld(t.lElbow,-.25,0,0),ld(t.rElbow,-.25,0,0),ld(t.lWrist,0,0,0),ld(t.rWrist,0,0,0),ld(t.lHip,-n*.38,0,.02),ld(t.rHip,n*.38,0,-.02),ld(t.lKnee,.1+Math.max(0,r)*.55,0,0),ld(t.rKnee,.1+Math.max(0,-r)*.55,0,0),ld(t.lAnkle,0,0,0),ld(t.rAnkle,0,0,0),t}function ld(e,t,n,r){e[0]=t,e[1]=n,e[2]=r}function ud(){return Object.fromEntries(rd.map(e=>[e,[0,0,0]]))}function dd(e,t){for(let n of rd)ld(t[n],e[n][0],e[n][1],e[n][2]);return t}var fd={hips:[null,0,ed.hipY,0],spine:[`hips`,0,0,0],neck:[`spine`,0,.51,0],head:[`neck`,0,.09,0],lShoulder:[`spine`,ed.shoulderX,ed.shoulderY,0],lElbow:[`lShoulder`,0,-ed.upperArm,0],lWrist:[`lElbow`,0,-ed.foreArm,0],rShoulder:[`spine`,-ed.shoulderX,ed.shoulderY,0],rElbow:[`rShoulder`,0,-ed.upperArm,0],rWrist:[`rElbow`,0,-ed.foreArm,0],lHip:[`hips`,ed.hipX,ed.hipDrop,0],lKnee:[`lHip`,0,-ed.thigh,0],lAnkle:[`lKnee`,0,-ed.shin,0],rHip:[`hips`,-ed.hipX,ed.hipDrop,0],rKnee:[`rHip`,0,-ed.thigh,0],rAnkle:[`rKnee`,0,-ed.shin,0]};function pd(e,t=Ii){let n={};return{joints:n,list:rd.map(r=>{let[i,a,o,s]=fd[r],c=new t;return c.name=r,c.position.set(a,o,s),c.rotation.order=`YXZ`,(i?n[i]:e).add(c),n[r]=c,c})}}function md(e,t){for(let n of rd){let r=t[n];e[n].rotation.set(r[0],r[1],r[2])}}var hd=new dn,gd=new Mt,_d=new B,vd=new B;function G(e,t,n,r={}){hd.set(r.rx??0,r.ry??0,r.rz??0);let i=r.s??1;return{bone:e,geo:t,mat:n,m:new H().compose(_d.set(r.x??0,r.y??0,r.z??0),gd.setFromEuler(hd),vd.set(r.sx??i,r.sy??i,r.sz??i)),face:!!r.face}}var yd={trackGreen:{top:{color:`#2e5a3b`,sleeves:`long`,stripes:!0,collar:!0},shoes:`#dfe1e3`},hoodieNavy:{top:{color:`#1f2a40`,sleeves:`long`,hood:!0},bottom:{color:`#2a2d33`,length:`short`}},teeGrey:{top:{color:`#767a80`,sleeves:`short`},bottom:{color:`#767a80`,length:`short`}},teeBlack:{top:{color:`#25272a`,sleeves:`short`},bottom:{color:`#3b4e69`,length:`long`}},shirtWhite:{top:{color:`#c6c9cc`,sleeves:`long`,collar:!0},bottom:{color:`#2a2d33`,length:`long`}},jacketOlive:{top:{color:`#4a5240`,sleeves:`long`,collar:!0},bottom:{color:`#5d6167`,length:`long`}},denim:{top:{color:`#3b5577`,sleeves:`long`,collar:!0},bottom:{color:`#25272a`,length:`long`}},robeSilk:{top:{color:`#b9bdc4`,sleeves:`long`,collar:!0,coat:`robe`,belt:`#9aa0a8`}},tracksuit:{top:{color:`#24324a`,sleeves:`long`,stripes:!0,collar:!0},bottom:{color:`#24324a`,length:`long`},shoes:`#dfe1e3`},cardigan:{top:{color:`#7d8188`,sleeves:`long`,coat:`short`},bottom:{color:`#2a2d33`,length:`long`}},blazerGrey:{top:{color:`#5d6167`,sleeves:`long`,collar:!0},bottom:{color:`#3b3e44`,length:`long`}},puffer:{top:{color:`#1d1f23`,sleeves:`long`,collar:!0,puffy:!0},bottom:{color:`#3b4e69`,length:`long`}},raincoat:{top:{color:`#cbbd5c`,sleeves:`long`,hood:!0,coat:`short`},bottom:{color:`#2a2d33`,length:`long`},shoes:`#1b1c1f`},labCoat:{top:{color:`#d3d6d9`,sleeves:`long`,collar:!0,coat:`robe`},bottom:{color:`#3b3e44`,length:`long`}},overalls:{top:{color:`#767a80`,sleeves:`short`},bottom:{color:`#1f2a40`,length:`long`,bib:!0}},suitBoss:{top:{color:`#2a2d33`,sleeves:`long`,collar:!0,tie:`#3d5a80`},bottom:{color:`#2a2d33`,length:`long`},shoes:`#16181b`}},bd=null,xd=new Map;function Sd(e){let t=new Ea({color:0xdcdcda,roughness:.36}),n=e=>new Ea({map:e,roughness:.36});return bd={plastic:t,joint:new Ea({color:0xb4b6b7,roughness:.45}),faces:{blank:t,...Object.fromEntries(Object.entries(e.faces).map(([e,t])=>[e,n(t)]))},faceAtlas:n(e.faceAtlas),tag:new Ea({color:0xe0bb1c,roughness:.5}),tex:e},bd}function Cd(){return bd}function wd(e,t=`plain`,n=.92){let r=`${e}:${t}:${n}`;if(!xd.has(r)){let i={color:t===`plain`?e:0xffffff,roughness:n};t===`stripes`&&(i.map=bd.tex.sleeveStripes(e)),t===`zip`&&(i.map=bd.tex.torsoZip(e)),xd.set(r,new Ea(i))}return xd.get(r)}function Td(){return{skin:bd.plastic,joint:bd.joint}}function Ed(e,t,n,r){let i=nd();if(r.joint&&e.push(G(`${t}Shoulder`,i.joint,r.joint,{s:.05})),e.push(G(`${t}Shoulder`,i.upperArm,r.skin)),r.joint&&e.push(G(`${t}Elbow`,i.joint,r.joint,{s:.038})),e.push(G(`${t}Elbow`,i.foreArm,r.skin),G(`${t}Wrist`,i.hand,r.skin)),n?.sleeves===`long`){let r=wd(n.color,n.stripes?`stripes`:`plain`);e.push(G(`${t}Shoulder`,i.sleeveUpper,r,{y:.01}),G(`${t}Elbow`,i.sleeveFore,r))}else n?.sleeves===`short`&&e.push(G(`${t}Shoulder`,i.sleeveUpperShort,wd(n.color),{y:.01}))}function Dd(e,t,n,r){let i=nd();r.joint&&e.push(G(`${t}Hip`,i.joint,r.joint,{s:.066})),e.push(G(`${t}Hip`,i.thigh,r.skin)),r.joint&&e.push(G(`${t}Knee`,i.joint,r.joint,{s:.05})),e.push(G(`${t}Knee`,i.shin,r.skin),n.shoes?G(`${t}Ankle`,i.shoe,wd(n.shoes)):G(`${t}Ankle`,i.foot,r.skin));let a=n.bottom;a?.length===`long`?e.push(G(`${t}Hip`,i.legUpper,wd(a.color)),G(`${t}Knee`,i.legLower,wd(a.color))):a?.length===`short`&&e.push(G(`${t}Hip`,i.legUpperShort,wd(a.color)))}function Od(e,t){let n=nd(),r=t.collar||t.hood||t.coat,i=t.puffy?n.puffer:r?n.jacket:n.shirt;if(e.push(G(`spine`,i,wd(t.color,t.stripes?`zip`:`plain`))),t.collar){let r=wd(t.stripes?`#d8dadc`:t.color);e.push(G(`spine`,n.collar,r,{y:.5,rx:Math.PI/2,sx:1.15,sy:.85}))}t.hood&&e.push(G(`spine`,n.hood,wd(t.color),{y:.47,z:-.07})),t.coat&&e.push(G(`hips`,t.coat===`robe`?n.robe:n.coat,wd(t.color))),t.belt&&e.push(G(`spine`,n.belt,wd(t.belt),{y:.04,sx:.37,sy:.05,sz:.2})),t.tie&&(e.push(G(`spine`,n.tie,wd(t.tie,`plain`,.6),{y:.33,z:.118,rx:-.12})),e.push(G(`spine`,n.knot,wd(t.tie,`plain`,.6),{y:.475,z:.1}))),t.badge&&e.push(G(`spine`,n.tag,wd(`#e4e6e8`,`plain`,.5),{x:.08,y:.36,z:.112}))}function kd(e,{oneLeg:t=!1}={}){let n=nd(),r=Td(e),i=[G(`hips`,n.pelvis,r.skin)],a=e.bottom;if(a&&i.push(G(`hips`,n.shorts,wd(a.color))),a?.bib){let e=wd(a.color);i.push(G(`spine`,n.bib,e,{y:.17,z:.1,rx:-.12}));for(let t of[-1,1])i.push(G(`spine`,n.strap,e,{x:t*.085,y:.38,z:.07,rx:-.5}))}return i.push(G(`spine`,n.torso,r.skin)),e.top&&Od(i,e.top),i.push(G(`neck`,n.neck,r.skin,{y:.09})),i.push(G(`head`,n.head,r.skin,{y:.11,face:!0})),Ed(i,`l`,e.top,r),Ed(i,`r`,e.top,r),Dd(i,`l`,e,r),t||Dd(i,`r`,e,r),i}var Ad=e=>typeof e==`string`?yd[e]??{}:e,jd=new Map;function Md(e){return e.map||e.transparent||e.vertexColors||e.alphaTest>0||!e.visible?null:e.type===`MeshStandardMaterial`?e.emissiveMap||e.normalMap||e.roughnessMap||e.metalnessMap||e.envMap||e.emissive.r||e.emissive.g||e.emissive.b||e.flatShading?null:`std:${e.side}`:e.type===`MeshBasicMaterial`&&e.toneMapped?`basic:${e.side}`:null}function Nd(e){let t=jd.get(e);if(t)return t;let[n,r]=e.split(`:`);return n===`std`?(t=new Ea({vertexColors:!0,side:Number(r)}),t.onBeforeCompile=Pd):t=new di({vertexColors:!0,side:Number(r)}),t.name=`palette:${e}`,jd.set(e,t),t}function Pd(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec2 rm;
varying vec2 vRM;
void main() {
  vRM = rm;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec2 vRM;
void main() {`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vRM.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vRM.y;`)}function Fd(e,t){let n=new Float32Array(t*3),r=new Float32Array(t*2),{r:i,g:a,b:o}=e.color,s=e.roughness??1,c=e.metalness??0;for(let e=0;e<t;e++)n[e*3]=i,n[e*3+1]=a,n[e*3+2]=o,r[e*2]=s,r[e*2+1]=c;return{color:new vr(n,3),rm:new vr(r,2)}}var Id=class{constructor({chunk:e=24}={}){this.size=e,this.chunks=new Map}bucket(e,t,n){let r=this.size,i=r?Math.floor(t/r):0,a=r?Math.floor(n/r):0,o=i*65536+a,s=this.chunks.get(o);s||(s={cx:i,cz:a,buckets:new Map},this.chunks.set(o,s));let c=Md(e),l=c?Nd(c):e,u=s.buckets.get(l);return u||(u={mat:l,palette:!!c,parts:[],tags:[],quad:null},s.buckets.set(l,u)),u}add(e,t,n,r=null){let i=e.clone();i.applyMatrix4(n);for(let e of Object.keys(i.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&i.deleteAttribute(e);let a=i.attributes.position.count;i.attributes.uv||i.setAttribute(`uv`,new vr(new Float32Array(a*2),2)),i.attributes.normal||i.computeVertexNormals(),i.index||i.setIndex(Array.from({length:a},(e,t)=>t)),i.computeBoundingBox();let o=i.boundingBox,s=this.bucket(t,(o.min.x+o.max.x)/2,(o.min.z+o.max.z)/2);if(s.palette){let e=Fd(t,a);i.setAttribute(`color`,e.color),i.setAttribute(`rm`,e.rm)}s.parts.push(i),s.tags.push(r)}addObject(e){e.updateWorldMatrix(!0,!0),e.traverse(e=>{e.isMesh&&e.visible&&this.add(e.geometry,e.material,e.matrixWorld)})}quad(e,t,n,r,i,a,o){let s=this.bucket(e,(t[0]+r[0])/2,(t[2]+r[2])/2);s.quad||={p:[],n:[],uv:[],i:[],c:[],rm:[]};let c=s.quad,l=c.p.length/3;for(let e of[t,n,r,i])c.p.push(e[0],e[1],e[2]);for(let t=0;t<4;t++)if(c.n.push(a[0],a[1],a[2]),c.uv.push(o[t][0],o[t][1]),s.palette){let t=e.color;c.c.push(t.r,t.g,t.b),c.rm.push(e.roughness??1,e.metalness??0)}c.i.push(l,l+1,l+2,l,l+2,l+3)}build({castShadow:e=!0,receiveShadow:t=!0}={}){let n=new kn,r=[],i=[];for(let a of this.chunks.values()){let o=a.cx*this.size,s=a.cz*this.size,c={minX:1/0,minZ:1/0,maxX:-1/0,maxZ:-1/0,meshes:[]};for(let r of a.buckets.values()){let a=r.parts,l=0,u=[];a.forEach((e,t)=>{let n=e.attributes.position.count;r.tags[t]&&u.push(Object.assign(r.tags[t],{start:l,count:n})),l+=n}),r.quad&&a.push(Ld(r.quad));let d=Bu(a,!1);a.forEach(e=>e.dispose()),d.translate(-o,0,-s),d.computeBoundingSphere(),d.computeBoundingBox();let f=d.boundingBox;c.minX=Math.min(c.minX,f.min.x+o),c.maxX=Math.max(c.maxX,f.max.x+o),c.minZ=Math.min(c.minZ,f.min.z+s),c.maxZ=Math.max(c.maxZ,f.max.z+s);let p=new Ci(d,r.mat);p.position.set(o,0,s),p.castShadow=e&&!r.mat.transparent,p.receiveShadow=t,p.matrixAutoUpdate=!1,p.updateMatrix(),n.add(p),c.meshes.push(p);for(let e of u)i.push(Object.assign(e,{mesh:p}))}r.push(c)}return this.chunks.clear(),n.userData.chunks=r,n.userData.tags=i,n}};function Ld(e){let t=new Nr;return t.setAttribute(`position`,new xr(e.p,3)),t.setAttribute(`normal`,new xr(e.n,3)),t.setAttribute(`uv`,new xr(e.uv,2)),e.c.length&&(t.setAttribute(`color`,new xr(e.c,3)),t.setAttribute(`rm`,new xr(e.rm,2))),t.setIndex(e.i),t}var Rd=new H,zd=new Mt,Bd=new B,Vd=new B,Hd=new B(0,1,0);function Ud(e,t,n,r=0,i=1,a=1,o=1){return zd.setFromAxisAngle(Hd,r),Rd.compose(Vd.set(e,t,n),zd,Bd.set(i,a,o))}var Wd=new Set([`position`,`normal`,`uv`]),Gd=new H;function Kd(e,t,n,r){let i=e.map(e=>{let i=e.geo.clone();i.applyMatrix4(Gd.multiplyMatrices(t[e.bone].matrixWorld,e.m));for(let e of Object.keys(i.attributes))Wd.has(e)||i.deleteAttribute(e);let a=i.attributes.position.count,o=new Uint16Array(a*4),s=new Float32Array(a*4),c=n[e.bone];for(let e=0;e<a;e++)o[e*4]=c,s[e*4]=1;if(i.setAttribute(`skinIndex`,new yr(o,4)),i.setAttribute(`skinWeight`,new xr(s,4)),r){let t=Fd(e.mat,a);i.setAttribute(`color`,t.color),i.setAttribute(`rm`,t.rm)}return i.index||i.setIndex(Array.from({length:a},(e,t)=>t)),i}),a=Bu(i,!1);return i.forEach(e=>e.dispose()),a}var qd=new H().compose(new B(.07,.36,.115),new Mt().setFromAxisAngle(new B(0,0,1),.25),new B(1,1,1));function Jd(e){return new Ci(nd().tag,e)}var Yd=new Tr(new B(0,.95,0),1.35);function Xd(e,{oneLeg:t=!1}={}){let n=Cd(),r=Ad(e),i=new kn,{joints:a,list:o}=pd(i);i.updateMatrixWorld(!0);let s=new Bi(o),c=Object.fromEntries(o.map((e,t)=>[e.name,t])),l=new Map,u=null;for(let e of kd(r,{oneLeg:t})){if(e.face){u=new Ci(e.geo,e.mat),e.m.decompose(u.position,u.quaternion,u.scale),u.castShadow=u.receiveShadow=!0,a[e.bone].add(u);continue}let t=Md(e.mat)??e.mat;l.has(t)||l.set(t,[]),l.get(t).push(e)}for(let[e,t]of l){let n=typeof e==`string`,r=new Fi(Kd(t,a,c,n),n?Nd(e):e);r.castShadow=r.receiveShadow=!0,r.boundingSphere=Yd.clone(),i.add(r),r.bind(s)}let d=Jd(n.tag);qd.decompose(d.position,d.quaternion,d.scale),d.visible=!1,a.spine.add(d);let f=null,p={root:i,joints:a,head:u,tag:d,setFace(e){e!==f&&(f=e,u.material=n.faces[e]??n.plastic)}};return p.setFace(`blank`),p}var Zd=null;function Qd(e,t,n,r,i=null,a=null){if(!Zd){let e=new On;Zd={root:e,...pd(e,On)}}let{root:o,joints:s}=Zd;md(s,n),r(o),o.updateMatrixWorld(!0);for(let n of kd(Ad(t))){if(i&&!i.has(n.bone))continue;let t=Gd.multiplyMatrices(s[n.bone].matrixWorld,n.m);n.face&&a?(a.pos=new B().setFromMatrixPosition(t),e.add(n.geo,Cd().faceAtlas,t,a)):e.add(n.geo,n.mat,t)}return s.spine.matrixWorld}function $d(){let e=new Id({chunk:0}),t=new $i(.105,.6,4,12);t.rotateX(Math.PI/2),t.scale(1,.14,1);let n=(e,t,n,r=1,i=1,a=1)=>Gd.compose(ef.set(e,t,n),nf,tf.set(r,i,a));e.add(t,af().deck,n(0,.095,0)),e.add(t,af().grip,n(0,.105,0,.96,.4,.97));let r=new ea(.028,.028,.03,10);r.rotateZ(Math.PI/2);let i=new Qi(.15,.03,.04);for(let t of[-.24,.24]){e.add(i,af().truck,n(0,.062,t));for(let i of[-.085,.085])e.add(r,af().wheel,n(i,.028,t))}let a=new kn;for(let t of e.build().children)a.add(t);return a}var ef=new B,tf=new B,nf=new Mt,rf=null;function af(){return rf??={deck:new Ea({color:2965079,roughness:.7}),grip:new Ea({color:1381911,roughness:1}),wheel:new Ea({color:0xd9dbd6,roughness:.5}),truck:new Ea({color:0x9a9fa4,roughness:.35,metalness:.5})},rf}var of={bench:{w:1.8,d:.55,solid:!0,tall:!1},planter:{w:.8,d:.8,solid:!0,tall:!1},bin:{w:.5,d:.5,solid:!0,tall:!1},wetSign:{w:.5,d:.4,solid:!0,tall:!1},desk:{w:2,d:.8,solid:!0,tall:!1},rack:{w:1.6,d:.5,solid:!0,tall:!0},shelf:{w:1,d:.5,solid:!0,tall:!0},table:{w:1.4,d:.8,solid:!0,tall:!1},counter:{w:2,d:.7,solid:!0,tall:!1},boxes:{w:.9,d:.7,solid:!0,tall:!0},cart:{w:1.1,d:.6,solid:!0,tall:!1},platform:{w:4.4,d:1.8,solid:!1,tall:!1},boardRack:{w:3,d:.2,solid:!1,tall:!1},hangSign:{w:1.4,d:.1,solid:!1,tall:!1},diningSet:{w:1.6,d:1.6,solid:!0,tall:!1},kiosk:{w:4,d:2.4,solid:!0,tall:!0},gondola:{w:2,d:.8,solid:!0,tall:!0},sofa:{w:2,d:.9,solid:!0,tall:!1},wardrobe:{w:1.2,d:.6,solid:!0,tall:!0},bed:{w:1.6,d:2,solid:!0,tall:!1},tvWall:{w:3.6,d:.2,solid:!1,tall:!1},lingerieTable:{w:1.4,d:.8,solid:!0,tall:!1},braTorso:{w:.5,d:.5,solid:!0,tall:!1},hangRail:{w:1.2,d:.45,solid:!0,tall:!1},shoeWall:{w:3,d:.45,solid:!0,tall:!0},tryBench:{w:1.6,d:.5,solid:!0,tall:!1},footStool:{w:.45,d:.6,solid:!0,tall:!1},legDisplay:{w:.5,d:.5,solid:!0,tall:!1},pharmacyShelf:{w:2,d:.5,solid:!0,tall:!0},pharmacyCounter:{w:2.4,d:.8,solid:!0,tall:!1},wigHeads:{w:1.8,d:.4,solid:!0,tall:!1},longRack:{w:3,d:.6,solid:!0,tall:!0},roundRack:{w:1.2,d:1.2,solid:!0,tall:!0},perfumeCounter:{w:2,d:.9,solid:!0,tall:!1},escalatorDecor:{w:1.4,d:7,solid:!0,tall:!0},pallets:{w:1.2,d:1,solid:!0,tall:!1},crates:{w:1.2,d:1,solid:!0,tall:!0},forklift:{w:1.2,d:2.6,solid:!0,tall:!1},rollCage:{w:.8,d:.7,solid:!0,tall:!0},floorRobot:{w:.8,d:1,solid:!0,tall:!1},fountain:{w:6,d:6,solid:!0,tall:!1},playIsland:{w:5,d:4,solid:!0,tall:!1},playground:{w:6,d:5,solid:!0,tall:!1},mascot:{w:.9,d:.9,solid:!0,tall:!1},cinemaRow:{w:4.2,d:.9,solid:!0,tall:!1},cinemaScreen:{w:8,d:.3,solid:!1,tall:!1},car:{w:1.9,d:4.3,solid:!0,tall:!1},saleBin:{w:1.2,d:.8,solid:!0,tall:!1},foodTable:{w:1.8,d:1.4,solid:!0,tall:!1}};function sf(e){let t=of[e.type],n=e.w??t.w,r=e.d??t.d,i=Math.round((e.rot??0)/(Math.PI/2)),a=Math.abs(i)%2==1,o=(a?r:n)/2,s=(a?n:r)/2;return{minX:e.x-o,maxX:e.x+o,minZ:e.z-s,maxZ:e.z+s}}var cf=[`hip`,`wave`,`point`,`cross`,`stride`,`lean`,`think`],K={WALL:0,CORRIDOR:1,STORE:2,STAFF:3,GLASS:4,FACADE:5,PILLAR:6,SHUTTER:7,DOOR:8,EXIT:9,CURTAIN:10,ATRIUM:11},lf={wall:K.WALL,corridor:K.CORRIDOR,store:K.STORE,staff:K.STAFF,glass:K.GLASS,facade:K.FACADE,pillar:K.PILLAR,shutter:K.SHUTTER,door:K.DOOR,exit:K.EXIT,curtain:K.CURTAIN,atrium:K.ATRIUM},uf=[{walk:0,sight:0,ceil:0},{walk:1,sight:1,ceil:4.2},{walk:1,sight:1,ceil:3.2},{walk:1,sight:1,ceil:2.8},{walk:0,sight:1,ceil:0},{walk:0,sight:0,ceil:0},{walk:0,sight:0,ceil:0},{walk:1,sight:1,ceil:4.2},{walk:1,sight:1,ceil:2.8},{walk:0,sight:1,ceil:0},{walk:0,sight:0,ceil:0},{walk:1,sight:1,ceil:6.5}],df=e=>uf[e].walk===1;function ff(e){let{w:t,d:n}=e,r=t*n,i={w:t,d:n,type:new Uint8Array(r),area:new Int8Array(r).fill(-1),areaNames:[],walkP:new Uint8Array(r),walkR:new Uint8Array(r),sight:new Uint8Array(r),crawl:new Uint8Array(r),boxes:[],cellBoxes:Array.from({length:r},()=>[]),stamp:0};for(let t of e.areas)pf(i,t);for(let n of e.pillars.xs)for(let r of e.pillars.zs)i.type[r*t+n]=K.PILLAR;for(let[n,r]of e.pillars.list??[])i.type[r*t+n]=K.PILLAR;for(let e=0;e<r;e++){let t=uf[i.type[e]];i.walkP[e]=i.walkR[e]=t.walk,i.sight[e]=t.sight}gf(i);for(let t of e.props)vf(i,t);return i}function pf(e,t){let[n,r,i,a]=t.r,o=-1;t.id&&(o=e.areaNames.indexOf(t.id),o<0&&(o=e.areaNames.push(t.id)-1));for(let s=r;s<r+a;s++)for(let r=n;r<n+i;r++){let n=s*e.w+r;e.type[n]=lf[t.t],e.area[n]=o,e.crawl[n]=+!!t.crawl}}function mf(e,t,n,r,i,a){let o={minX:t,minZ:n,maxX:r,maxZ:i,active:!0,activeR:!0,tag:a,stamp:0};e.boxes.push(o);let s=Math.max(0,Math.floor(t)),c=Math.min(e.w-1,Math.floor(r-1e-6)),l=Math.max(0,Math.floor(n)),u=Math.min(e.d-1,Math.floor(i-1e-6));for(let t=l;t<=u;t++)for(let n=s;n<=c;n++)e.cellBoxes[t*e.w+n].push(o);return o}function hf(e,t,n){return bf(e,t,n)&&df(e.type[n*e.w+t])}function gf(e){for(let t=0;t<e.d;t++)for(let n=0;n<e.w;n++){let r=e.type[t*e.w+n];r===K.PILLAR?mf(e,n+.05,t+.05,n+.95,t+.95,`pillar`):r===K.GLASS||r===K.EXIT?hf(e,n,t-1)||hf(e,n,t+1)?mf(e,n,t+.4,n+1,t+.6,`glass`):mf(e,n+.4,t,n+.6,t+1,`glass`):df(r)?e.crawl[t*e.w+n]&&_f(e,n,t):mf(e,n,t,n+1,t+1,`wall`)}}function _f(e,t,n){let r=mf(e,t,n,t+1,n+1,`crawl`);r.activeR=!1,r.crawl=!0,e.walkP[n*e.w+t]=0}function vf(e,t){let n=of[t.type];if(!n.solid)return;let r=sf(t);mf(e,r.minX,r.minZ,r.maxX,r.maxZ,t.type);let i=.15;for(let t=Math.floor(r.minZ-1);t<=Math.floor(r.maxZ+1);t++)for(let a=Math.floor(r.minX-1);a<=Math.floor(r.maxX+1);a++){if(!bf(e,a,t))continue;let o=a+.5,s=t+.5;if(o<r.minX-i||o>r.maxX+i||s<r.minZ-i||s>r.maxZ+i)continue;let c=t*e.w+a;e.walkP[c]=e.walkR[c]=0,n.tall&&(e.sight[c]=0)}}function yf(e,[t,n,r,i]){for(let a=n;a<n+i;a++)for(let n=t;n<t+r;n++){let t=a*e.w+n;e.walkP[t]=e.walkR[t]=e.sight[t]=1;for(let r of e.cellBoxes[t])r.tag===`wall`&&r.minX===n&&r.minZ===a&&(r.active=r.activeR=!1)}}var bf=(e,t,n)=>t>=0&&n>=0&&t<e.w&&n<e.d,xf=(e,t,n)=>{let r=Math.min(e.w-1,Math.max(0,Math.floor(t)));return Math.min(e.d-1,Math.max(0,Math.floor(n)))*e.w+r};function Sf(e,t,n,r,i,a=e.sight){let o=Math.floor(t),s=Math.floor(n),c=Math.floor(r),l=Math.floor(i),u=r-t,d=i-n,f=u>0?1:-1,p=d>0?1:-1,m=u===0?1/0:Math.abs(1/u),h=d===0?1/0:Math.abs(1/d),g=u===0?1/0:(u>0?o+1-t:t-o)*m,_=d===0?1/0:(d>0?s+1-n:n-s)*h;for(let t=0;t<256;t++){if(o===c&&s===l)return!0;if(g<_?(g+=m,o+=f):(_+=h,s+=p),!bf(e,o,s)||!a[s*e.w+o])return!1}return!1}var q=new Qi(1,1,1),Cf=new ea(.5,.5,1,10),wf=new ea(.5,.5,1,16),Tf=new ea(.5,.5,1,14,1,!0),Ef=new ta(.5,1,8),Df=new pa(.5,10,8),Of=new pa(.5,6,4),kf=new fa(1,1),Af=new H,jf=new Mt,Mf=new Mt,Nf=new dn,Pf=new B,Ff=new B,If=new B(0,1,0);function Lf(e,t,n,r,i=1,a=1,o=1,s=null){let c=e.rot??0,l=Math.cos(c),u=Math.sin(c);return Pf.set(e.x+t*l+r*u,n,e.z-t*u+r*l),jf.setFromAxisAngle(If,c),s&&jf.multiply(Mf.setFromEuler(Nf.set(s[0],s[1],s[2]))),Af.compose(Pf,jf,Ff.set(i,a,o))}function J(e,t,n,r,i,a,o,s=1,c=1,l=1,u=null){e.add(n,r,Lf(t,i,a,o,s,c,l,u))}var Rf=new B;function zf(e,t,n,r,i,a,o=.03,s=o){let c=t.rot??0,l=Math.cos(c),u=Math.sin(c),d=(i[0]+a[0])/2,f=(i[2]+a[2])/2;Pf.set(t.x+d*l+f*u,(i[1]+a[1])/2,t.z-d*u+f*l),Rf.set(a[0]-i[0],a[1]-i[1],a[2]-i[2]);let p=Rf.length();Mf.setFromUnitVectors(If,Rf.multiplyScalar(1/(p||1))),jf.setFromAxisAngle(If,c).multiply(Mf),e.add(n,r,Af.compose(Pf,jf,Ff.set(o,p,s)))}function Bf(e,t=0){let n=Math.sin((e.x*12.9898+e.z*78.233+t*37.719)*1.7)*43758.5453;return n-Math.floor(n)}var Vf=(e,t,n=0)=>t[Math.floor(Bf(e,n)*t.length)%t.length],Hf=new Map;function Uf(e,t,n,r=`#e4e6e8`,i=`#1b1d20`){let a=`${e}:${t}:${n}:${r}:${i}`;if(!Hf.has(a)){let o=bu({w:256,h:Math.round(256*n/t),bg:r,fg:i,lines:[{text:e}],font:`bold 24px Arial`});Hf.set(a,{plane:new fa(t,n),mat:new Ea({map:o,roughness:.7})})}return Hf.get(a)}var Wf=`#1e3a6e`,Gf=null;function Kf(){let e=e=>new Ea({map:bu({w:256,h:128,bg:Wf,fg:`#eef1f4`,lines:e}),roughness:.6});return Gf??={plane:new fa(1.4,.7),body:new Ea({color:Wf,roughness:.6}),front:e([{arrow:`up`,text:`Food Court`},{arrow:`left`,text:`Restrooms`}]),back:e([{arrow:`up`,text:`Main Exit`},{arrow:`right`,text:`Restrooms`}])},Gf}var qf={bench(e,t,n){for(let r of[-.75,.75])J(e,t,q,n.metalDark,r,.22,0,.06,.44,.5);for(let r=0;r<4;r++)J(e,t,q,n.wood,0,.46,-.18+r*.12,1.8,.04,.1);for(let r=0;r<3;r++)J(e,t,q,n.wood,0,.62+r*.12,.25,1.8,.09,.03);for(let r of[-.75,.75])J(e,t,q,n.metalDark,r,.68,.26,.05,.5,.04)},planter(e,t,n){J(e,t,q,n.pot,0,.28,0,.8,.56,.8);for(let r of[-1,1])J(e,t,q,n.pot,0,.61,r*.37,.8,.1,.06),J(e,t,q,n.pot,r*.37,.61,0,.06,.1,.68);J(e,t,q,n.metalDark,0,.555,0,.67,.09,.67);for(let r=0;r<7;r++){let i=r/7*Math.PI*2;J(e,t,kf,n.plant,Math.cos(i)*.16,1,Math.sin(i)*.16,.3,.75,1,[.35,i,.5])}},bin(e,t,n){J(e,t,Cf,n.metalDark,0,.38,0,.44,.76,.44),J(e,t,Cf,n.chrome,0,.77,0,.47,.03,.47)},wetSign(e,t,n){J(e,t,q,n.yellow,0,.32,.1,.36,.64,.02,[-.28,0,0]),J(e,t,q,n.yellow,0,.32,-.1,.36,.64,.02,[.28,0,0])},desk(e,t,n){J(e,t,q,n.counter,0,.5,0,2,1,.8),J(e,t,q,n.whiteBox,0,1.02,0,2.05,.04,.85),J(e,t,q,n.metalDark,.4,1.25,.05,.5,.38,.32),J(e,t,q,n.screen,.4,1.26,-.115,.42,.3,.01)},rack(e,t,n){for(let r of[-.78,.78])J(e,t,q,n.chrome,r,.72,0,.03,1.44,.03),J(e,t,q,n.chrome,r,.02,0,.05,.03,.45);J(e,t,q,n.chrome,0,1.44,0,1.6,.03,.03);for(let r=0;r<11;r++)J(e,t,q,n.clothes[(r*5+Math.round(t.x+t.z))%n.clothes.length],-.68+r*.136,1,0,.05,.8,.44,[0,0,r%3*.04-.04])},shelf(e,t,n){J(e,t,q,n.metalDark,0,.9,-.22,1,1.8,.04);for(let r of[-.48,.48])J(e,t,q,n.metalDark,r,.9,0,.04,1.8,.48);for(let r=0;r<4;r++){let i=.2+r*.45;J(e,t,q,n.chrome,0,i,0,.96,.03,.46);for(let a=0;a<3;a++)J(e,t,q,n.clothes[(a+r*2)%8],-.3+a*.3,i+.07,.02,.24,.1,.3)}},table(e,t,n){J(e,t,q,n.whiteBox,0,.76,0,1.4,.05,.8);for(let[r,i]of[[-.62,-.32],[.62,-.32],[-.62,.32],[.62,.32]])J(e,t,q,n.metalDark,r,.37,i,.05,.74,.05);for(let r=0;r<4;r++)J(e,t,q,n.clothes[r*3%8],-.45+r*.3,.84,0,.26,.1+r%2*.06,.32)},counter(e,t,n){J(e,t,q,n.counter,0,.5,0,2,1,.7),J(e,t,q,n.whiteBox,0,1.02,0,2.05,.04,.75),J(e,t,q,n.metalDark,.5,1.15,0,.36,.22,.3)},boxes(e,t,n){J(e,t,q,n.cardboard,0,.3,0,.9,.6,.7),J(e,t,q,n.cardboard,-.1,.8,.02,.6,.4,.5,[0,.2,0]),J(e,t,q,n.cardboard,.15,1.15,0,.42,.3,.4,[0,-.3,0])},cart(e,t,n){J(e,t,q,n.metalDark,0,.28,0,1.1,.04,.6),J(e,t,q,n.chrome,.53,.6,0,.03,.7,.55),J(e,t,q,n.cardboard,-.15,.5,0,.6,.4,.5);for(let[r,i]of[[-.45,-.25],[.45,-.25],[-.45,.25],[.45,.25]])J(e,t,Cf,n.metalDark,r,.08,i,.14,.05,.14,[Math.PI/2,0,0])},platform(e,t,n){J(e,t,q,n.whiteBox,0,.075,0,t.w??4.4,.15,t.d??1.8)},boardRack(e,t,n){J(e,t,q,n.metalDark,0,1.95,0,3,.04,.05);for(let r=0;r<6;r++)J(e,t,q,n.clothes[(r*3+1)%8],-1.25+r*.5,1.5,.04,.21,.8,.02),J(e,t,q,n.metalDark,-1.25+r*.5,1.5,.06,.18,.76,.01)},hangSign(e,t){let n=Kf();J(e,t,q,n.body,0,3.3,0,1.44,.74,.05),J(e,t,n.plane,n.front,0,3.3,.027),J(e,t,n.plane,n.back,0,3.3,-.027,1,1,1,[0,Math.PI,0])}},Jf={diningSet(e,t,n){J(e,t,q,n.whiteBox,0,.74,0,.9,.04,.9),J(e,t,Cf,n.metalDark,0,.37,0,.08,.74,.08);for(let[r,i,a]of[[.62,0,-Math.PI/2],[-.62,0,Math.PI/2],[0,.62,Math.PI],[0,-.62,0]])J(e,t,q,n.counter,r,.45,i,.42,.05,.42),J(e,t,q,n.counter,r-Math.sin(a)*.19,.68,i-Math.cos(a)*.19,.42,.42,.04,[0,a,0]),J(e,t,q,n.metalDark,r,.22,i,.04,.44,.04)},kiosk(e,t,n){J(e,t,q,n.counter,0,.55,0,4,1.1,2.4),J(e,t,q,n.whiteBox,0,1.12,0,4.1,.05,2.5);for(let[r,i]of[[-1.9,-1.1],[1.9,-1.1],[-1.9,1.1],[1.9,1.1]])J(e,t,q,n.chrome,r,1.9,i,.07,1.6,.07);J(e,t,q,n.fascia,0,2.78,0,4.3,.36,2.7),J(e,t,q,n.metalDark,0,1.6,0,1.6,1,1.4)},gondola(e,t,n){J(e,t,q,n.metalDark,0,.06,0,2,.12,.8),J(e,t,q,n.metalDark,0,.85,0,2,1.6,.05);for(let r=0;r<3;r++){let i=.35+r*.5;J(e,t,q,n.chrome,0,i,0,2,.03,.78);for(let a=0;a<5;a++){let o=r===1?n.tvBlack:n.clothes[(a*3+r)%8];for(let n of[-.2,.2])J(e,t,q,o,-.8+a*.4,i+.12,n,.28,.22,.26)}}},sofa(e,t,n){J(e,t,q,n.sofa,0,.22,.05,2,.44,.8),J(e,t,q,n.sofa,0,.62,-.33,2,.5,.22);for(let r of[-.92,.92])J(e,t,q,n.sofa,r,.52,.05,.18,.3,.8)},wardrobe(e,t,n){J(e,t,q,n.wood,0,1,0,1.2,2,.6),J(e,t,q,n.metalDark,0,1,.302,.01,1.9,.01);for(let r of[-.06,.06])J(e,t,q,n.chrome,r,1.05,.31,.02,.18,.02)},bed(e,t,n){J(e,t,q,n.wood,0,.18,0,1.6,.36,2),J(e,t,q,n.linen,0,.45,.05,1.5,.2,1.85),J(e,t,q,n.wood,0,.6,-.97,1.6,.9,.08),J(e,t,q,n.whiteBox,0,.6,-.7,1.1,.12,.35)},tvWall(e,t,n){for(let r=0;r<4;r++)for(let i of[1.25,1.95])J(e,t,q,n.tvBlack,-1.35+r*.9,i,0,.84,.5,.05),J(e,t,q,n.screen,-1.35+r*.9,i,.027,.78,.44,.005)}},Yf=[9144990,0xa7b3c2,1908258,0xd5d8db,5199975,7173256],Xf=[0xdfe1e3,1776671,5988456,2372170,0x9aa3ad,4161420];function Zf(e,t,n,r,i,a,o,s=0,c=0){for(let l=0;l<o;l++)J(e,t,q,n.clothes[(l*5+c+Math.round(t.x+t.z))%n.clothes.length],-r/2+r*(l+.5)/o,i-.44,s,.05,.8,a,[0,0,l%3*.04-.04])}var Qf={lingerieTable(e,t,n){J(e,t,q,n.whiteBox,0,.76,0,1.4,.05,.8);for(let[r,i]of[[-.62,-.32],[.62,-.32],[-.62,.32],[.62,.32]])J(e,t,q,n.metalDark,r,.37,i,.05,.74,.05);for(let r=0;r<4;r++)for(let i=0;i<2;i++){let a=n.tint(Vf(t,Yf,r*2+i),.95),o=3+Math.floor(Bf(t,r+i*4)*3);for(let n=0;n<o;n++){let o=(Bf(t,r*7+i*3+n)-.5)*.25;J(e,t,q,a,-.48+r*.32,.8+n*.026,-.18+i*.36,.22,.022,.17,[0,o,0])}}J(e,t,q,n.chrome,.55,.86,.33,.12,.1,.01,[-.2,0,0])},braTorso(e,t,n){let r=Cd().plastic;J(e,t,wf,n.metalDark,0,.02,0,.36,.04,.36),J(e,t,Cf,n.chrome,0,.6,0,.03,1.1,.03),J(e,t,nd().torso,r,0,1.12,0,.92,.92,.92),J(e,t,nd().neck,r,0,1.6700000000000002,0,.9,.9,.9);let i=n.tint(Vf(t,Yf),.85);J(e,t,wf,i,0,1.37,0,.37,.035,.19);for(let n of[-1,1])J(e,t,Df,i,n*.065,1.4200000000000002,.075,.13,.11,.09),zf(e,t,q,i,[n*.075,1.4500000000000002,.1],[n*.1,1.58,.02],.012)},hangRail(e,t,n){for(let r of[-.56,.56])J(e,t,q,n.chrome,r,.63,0,.03,1.26,.03),J(e,t,q,n.chrome,r,.02,0,.05,.03,.42);J(e,t,q,n.chrome,0,1.25,0,1.15,.025,.025);for(let r=0;r<8;r++)J(e,t,q,n.tint(Vf(t,Yf,r),.92),-.46+r*.13,1,0,.035,.4,.3,[0,0,r%2*.05-.025])},shoeWall(e,t,n){J(e,t,q,n.tint(3093303,.8),0,1.1,-.2,3,2.2,.05);for(let r of[-1.48,1.48])J(e,t,q,n.tint(3093303,.8),r,1.1,0,.04,2.2,.45);for(let r=0;r<5;r++){let i=.3+r*.4;J(e,t,q,n.whiteBox,0,i,0,2.92,.03,.36);for(let a=0;a<6;a++){let o=n.tint(Vf(t,Xf,r*6+a),.6),s=-1.2+a*.48;for(let r of[-.065,.065])J(e,t,q,n.whiteBox,s+r,i+.03,.02,.1,.025,.27),J(e,t,q,o,s+r,i+.075,0,.095,.07,.2)}}},tryBench(e,t,n){J(e,t,q,n.whiteBox,0,.18,0,1.5,.36,.42),J(e,t,q,n.tint(2831426,.95),0,.41,0,1.6,.1,.5)},footStool(e,t,n){J(e,t,q,n.tint(2831426,.95),0,.4,-.12,.4,.08,.32),J(e,t,q,n.whiteBox,0,.18,-.12,.36,.36,.3),J(e,t,q,n.whiteBox,0,.13,.15,.4,.04,.3,[-.45,0,0]),J(e,t,q,n.chrome,0,.15,.16,.14,.01,.24,[-.45,0,0]),J(e,t,q,n.metalDark,0,.05,.22,.4,.1,.12)},legDisplay(e,t,n){let r=.3;J(e,t,q,n.whiteBox,0,r/2,0,.5,r,.5);let i=t.rot??0;Qd(e,{shoes:`#${Vf(t,Xf).toString(16).padStart(6,`0`)}`},ep,e=>{e.position.set(t.x,r,t.z),e.rotation.set(0,i,0)},$f)},longRack(e,t,n){for(let r of[-1.45,0,1.45])J(e,t,q,n.chrome,r,.72,0,.03,1.44,.03),J(e,t,q,n.chrome,r,.02,0,.05,.03,.55);J(e,t,q,n.chrome,0,1.44,0,2.94,.03,.03),Zf(e,t,n,2.8,1.44,.5,20)},roundRack(e,t,n){J(e,t,wf,n.metalDark,0,.02,0,.7,.04,.7),J(e,t,Cf,n.chrome,0,.66,0,.04,1.3,.04);for(let r=0;r<14;r++){let i=r/14*Math.PI*2,a=Math.sin(i)*.38,o=Math.cos(i)*.38;J(e,t,q,n.chrome,a,1.3,o,.18,.02,.02,[0,i,0]),J(e,t,q,n.clothes[(r*3+Math.round(t.x*2+t.z))%n.clothes.length],Math.sin(i)*.4,.88,Math.cos(i)*.4,.05,.78,.36,[0,i,0])}},escalatorDecor(e,t,n){let r=n.tint(9410205,.4,.4),i=-2.4;J(e,t,q,n.chrome,0,.02,-2.95,1.2,.04,1.1);for(let a=0;a<18;a++){let o=(a+.5)/18,s=3.4*o,c=i+5*o;J(e,t,q,n.metalDark,0,s-.09,c,1,.18,.2877777777777778),J(e,t,q,r,0,s+.005,c-.08,1,.01,.1)}for(let a of[-.62,.62])zf(e,t,q,r,[a,.35,i],[a,3.75,2.6],.06,.9),zf(e,t,q,n.tint(2763824,.9),[a,1,-2.6999999999999997],[a,4.4,2.3000000000000003],.08,.06),J(e,t,q,r,a,.5,-2.95,.06,1,1.1),J(e,t,q,n.tint(2763824,.9),a,1.02,-2.95,.08,.06,1.1);J(e,t,q,n.night,0,3.17,1.6,1.5,.02,2.2);for(let r of[-.45,.45])J(e,t,Cf,n.chrome,r,.45,-3.4,.05,.9,.05);J(e,t,q,n.yellow,0,.82,-3.4,.9,.05,.02),J(e,t,np().plane,np().mat,0,.62,-3.38,1,1,1)}},$f=new Set([`hips`,`lHip`,`lKnee`,`lAnkle`,`rHip`,`rKnee`,`rAnkle`]),ep=Object.assign(ud(),{lHip:[-.18,0,.03],lKnee:[.08,0,0],lAnkle:[.06,0,0],rHip:[.12,0,-.03],rKnee:[.14,0,0],rAnkle:[-.1,0,0]}),tp=null;function np(){return tp??=Uf(`LEVEL 2 CLOSED`,.7,.16),tp}var rp=[0xd9dde0,0xa8c0d3,6130325,7306120,0xe6e8ea,4020864],ip=new pa(.118,12,8,0,Math.PI*2,0,Math.PI*.6).rotateX(-.45),ap=[1710877,3026995,0xbfc3c8,4869717,9343382,2303532];function op(e,t,n,r,i,a,o){let s=Math.round(r/.16);for(let c=0;c<s;c++){let l=-r/2+r*(c+.5)/s,u=n.tint(Vf(t,rp,o+c),.5);Bf(t,o+c*3)<.3?J(e,t,Cf,u,l,i+.08,0,.08,.16,.08):J(e,t,q,u,l,i+.07+Bf(t,c)*.03,0,.12,.14+Bf(t,c)*.06,a)}}var sp={pharmacyShelf(e,t,n){let r=n.tint(0xd2d6da,.6);J(e,t,q,r,0,.95,-.22,2,1.9,.04);for(let n of[-.98,.98])J(e,t,q,r,n,.95,0,.04,1.9,.48);for(let r=0;r<5;r++){let i=.12+r*.38;J(e,t,q,n.whiteBox,0,i,0,1.94,.03,.44),op(e,t,n,1.8,i,.2,r*13),J(e,t,q,n.tint(4020864,.5),0,i-.02,.22,1.94,.04,.01)}J(e,t,q,n.tint(6130325,.5),0,1.95,-.1,2,.12,.3)},pharmacyCounter(e,t,n){J(e,t,q,n.whiteBox,0,.5,0,2.4,1,.8),J(e,t,q,n.tint(6130325,.5),0,.5,.401,2.4,.16,.01),J(e,t,q,n.counter,0,1.02,0,2.45,.04,.85),J(e,t,q,n.glass,0,1.35,.25,2.2,.6,.01),J(e,t,q,n.metalDark,-.6,1.2,-.1,.4,.3,.3),J(e,t,q,n.screen,-.6,1.24,.052,.32,.18,.005),J(e,t,q,n.tint(0xd5d0c8,.95),.7,1.12,-.15,.3,.16,.2)},wigHeads(e,t,n){let{plastic:r,faceAtlas:i}=Cd(),a=nd();J(e,t,q,n.whiteBox,0,.05,0,1.8,.1,.4);for(let o=0;o<4;o++){let s=-.66+o*.44;J(e,t,Cf,n.chrome,s,.75,0,.03,1.3,.03),J(e,t,a.neck,r,s,1.48,0);let c=Lf(t,s,1.59,0,1,1,1,[0,(Bf(t,o)-.5)*.4,0]);e.add(a.head,i,c,{face:`wig`,pos:new B().setFromMatrixPosition(c)});let l=n.tint(Vf(t,ap,o),.9);J(e,t,ip,l,s,1.61,-.012,.88,1.06,.98);let u=[.12,.3,.05,.22][(o+Math.round(t.x))%4];u>.06&&J(e,t,q,l,s,1.6-u/2,-.06,.2,u+.1,.08)}},perfumeCounter(e,t,n){J(e,t,q,n.counter,0,.45,0,2,.9,.9),J(e,t,q,n.chrome,0,.91,0,2.02,.02,.92),J(e,t,q,n.glass,0,1.06,.1,1.9,.28,.6);for(let r=0;r<9;r++){let i=n.tint(Vf(t,[0xb9c7d2,9413555,0xd6dbe0,6188928],r),.12,.2),a=-.8+r*.2,o=.1+Bf(t,r)*.08;J(e,t,r%3?Cf:q,i,a,.92+o/2,.1+r%2*.12-.06,.06,o,.06)}J(e,t,q,n.metalDark,0,1.45,-.38,1.6,.9,.04),J(e,t,q,n.tint(9345699,.06,.7),0,1.45,-.355,1.5,.8,.01),J(e,t,Df,n.tint(0xd6dbe0,.1,.2),.6,.98,-.25,.1,.12,.1),J(e,t,wf,n.chrome,-.6,.93,-.25,.3,.02,.3)}},cp=[7236195,8025711,6446937],lp=3820124;function up(e,t,n,r,i){for(let n=0;n<5;n++)J(e,t,q,i,0,r+.13,-.42+n*.21,1.2,.022,.14);for(let n of[-.52,0,.52])J(e,t,q,i,n,r+.07,0,.1,.1,1);for(let n of[-.43,0,.43])J(e,t,q,i,0,r+.011,n,1.2,.022,.14)}function dp(e,t,n,r,i,a,o,s){J(e,t,Cf,n.tint(1381912,.95),r,i,a,o*2,s,o*2,[0,0,Math.PI/2])}var fp={pallets(e,t,n){let r=n.tint(Vf(t,cp),.95),i=2+Math.floor(Bf(t)*3);for(let a=0;a<i;a++)up(e,t,n,a*.142,r);if(Bf(t,1)>.5){let r=i*.142;J(e,t,q,n.cardboard,0,r+.4,0,1.1,.8,.9),J(e,t,q,n.tint(0xc8ced4,.25),0,r+.42,0,1.13,.76,.93)}},crates(e,t,n){let r=n.tint(Vf(t,cp),.95),i=n.tint(5196871,.95),a=[[1.2,.7,1,0],[1,.6,.9,.12],[.7,.45,.7,-.2]],o=0;for(let[n,s,c,l]of a.slice(0,2+ +(Bf(t)>.4))){J(e,t,q,r,0,o+s/2,0,n,s,c,[0,l,0]),J(e,t,q,i,0,o+s/2,0,n+.02,.08,c+.02,[0,l,0]);for(let r of[-1,1]){let a=r*(n/2-.04);J(e,t,q,i,a*Math.cos(l),o+s/2,-a*Math.sin(l),.08,s+.01,c+.02,[0,l,0])}o+=s}},forklift(e,t,n){let r=n.tint(lp,.6,.2),i=n.tint(1842721,.7,.3);J(e,t,q,r,0,.55,-.35,1.1,.7,1.4),J(e,t,q,i,0,.7,-1.1,1.1,.8,.3),J(e,t,q,n.yellow,0,.32,-1.26,1.1,.1,.02),J(e,t,q,i,0,1,-.55,.5,.12,.45),J(e,t,q,i,0,1.3,-.78,.5,.5,.08);for(let n of[-.5,.5])zf(e,t,q,i,[n,.9,-.9],[n,2.05,-.75],.05),zf(e,t,q,i,[n,.9,.15],[n,2.05,.05],.05);J(e,t,q,i,0,2.08,-.35,1.1,.05,.9);for(let n of[-.35,.35])J(e,t,q,i,n,1.15,.45,.08,2.2,.1);J(e,t,q,i,0,.5,.52,.8,.5,.06);for(let r of[-.25,.25])J(e,t,q,n.metalDark,r,.06,.92,.1,.05,.8);for(let r of[-.5,.5])dp(e,t,n,r,.24,.15,.24,.2),dp(e,t,n,r,.2,-.85,.2,.18);J(e,t,q,n.tint(8028294,.5),-.15,1.12,-.25,.04,.3,.04,[.4,0,0])},rollCage(e,t,n){J(e,t,q,n.metalDark,0,.1,0,.8,.04,.7);for(let[r,i]of[[-.36,-.31],[.36,-.31],[-.36,.31],[.36,.31]])J(e,t,Cf,n.tint(1381912,.95),r,.05,i,.08,.1,.08),J(e,t,q,n.chrome,r,.95,i,.025,1.7,.025);for(let r=1;r<6;r++){let i=.12+r*.3;for(let r of[-1,1])J(e,t,q,n.chrome,0,i,r*.31,.72,.012,.012),J(e,t,q,n.chrome,r*.36,i,0,.012,.012,.62)}for(let r=-2;r<=2;r++)J(e,t,q,n.chrome,r*.14,.95,-.31,.012,1.7,.012);J(e,t,q,n.cardboard,0,.35,0,.66,.46,.56),J(e,t,q,n.cardboard,.05,.8,.02,.56,.42,.5,[0,.2,0])},floorRobot(e,t,n){pp(e,t,n),J(e,t,q,n.metalDark,0,.01,-.36,.7,.02,.28),J(e,t,q,n.tint(3029576,.6),0,.2,-.47,.6,.4,.06),J(e,t,q,n.tint(5628118),0,.33,-.437,.06,.03,.01)}};function pp(e,t,n){let r=n.tint(0xd4d8dc,.45),i=n.tint(3029576,.6);J(e,t,q,r,0,.36,-.08,.7,.5,.6),J(e,t,wf,r,0,.36,.22,.7,.5,.34),J(e,t,q,i,0,.42,-.08,.72,.08,.62),J(e,t,wf,n.tint(1842721,.4),0,.66,-.05,.18,.1,.18),J(e,t,q,n.tint(5628118),0,.62,.3,.12,.03,.02),J(e,t,q,n.tint(1842721,.8),0,.14,.4,.6,.08,.06),J(e,t,q,n.tint(6122360,.95),0,.06,0,.66,.04,.6),J(e,t,q,n.tint(1842721,.8),0,.05,-.42,.74,.06,.05);for(let r of[-.3,.3])dp(e,t,n,r,.08,-.25,.08,.06)}var mp={x:0,z:0,rot:0};function hp(e){let t=new Id({chunk:0});pp(t,mp,e);let n=new kn;return n.add(t.build()),n}var gp=[4020864,5205875,0xa9b4bd,6057862,8228764],_p=[4020864,0xd5d9dd,7244451,5205875,2831426],vp={fountain(e,t,n){let r=n.tint(9080466,.85),i=n.tint(0xa3a7ab,.7);for(let n=0;n<16;n++){let a=(n+.5)/16*Math.PI*2,o=Math.sin(a)*2.8,s=Math.cos(a)*2.8;J(e,t,q,r,o,.22,s,1.12,.44,.22,[0,a,0]),J(e,t,q,i,o,.465,s,1.16,.05,.36,[0,a,0])}J(e,t,wf,n.water,0,.34,0,5.5,.02,5.5),J(e,t,wf,r,0,.85,0,.5,1,.5),J(e,t,wf,i,0,1.42,0,2.2,.14,2.2),J(e,t,wf,n.water,0,1.5,0,2,.02,2),J(e,t,wf,r,0,1.85,0,.3,.7,.3),J(e,t,wf,i,0,2.22,0,1.1,.1,1.1),J(e,t,wf,n.water,0,2.28,0,.95,.02,.95),J(e,t,Ef,i,0,2.45,0,.16,.3,.16),J(e,t,Tf,n.waterFall,0,.92,0,2.18,1.12,2.18),J(e,t,Tf,n.waterFall,0,1.86,0,1.08,.72,1.08)},playIsland(e,t,n){J(e,t,q,n.tint(6057862,.95),0,.06,0,5,.12,4);for(let[r,i,a,o]of[[0,-1.95,5,.06],[0,1.95,5,.06],[-2.47,0,.06,4],[2.47,0,.06,4]])J(e,t,q,n.tint(0xa9b4bd,.6),r,.42,i,a,.05,o);for(let r=0;r<14;r++){let i=r/14,a=i<.5?-2.47+i*2*4.94:2.47-(i-.5)*2*4.94,o=i<.5?-1.95:1.95;J(e,t,q,n.tint(0xa9b4bd,.6),a,.27,o,.05,.3,.05)}for(let r=0;r<4;r++)J(e,t,q,n.tint(Vf(t,gp,r),.95),-1.6+r*.5,.37,-1.2+r%2*.3,.45,.5,.45);J(e,t,q,n.tint(gp[2],.95),-1.35,.85,-1.05,.45,.45,.45,[0,.3,0]);for(let[r,i]of[[.8,-.8],[1.6,-.8],[.8,-.1],[1.6,-.1]])J(e,t,Cf,n.tint(0xd5d9dd,.5),r,.62,i,.07,1,.07);J(e,t,q,n.tint(gp[0],.7),1.2,1.1,-.45,.9,.08,.8);for(let r=0;r<4;r++)J(e,t,q,n.tint(0xd5d9dd,.5),1.2,.3+r*.22,-.88,.6,.04,.05);zf(e,t,q,n.tint(gp[1],.4),[1.2,1.05,-.05],[1.2,.2,1.4],.55,.04)},playground(e,t,n){let r=n.tint(4020864,.95);for(let[i,a,o,s]of[[-1.5,-2.35,3,.3],[-1.5,2.35,3,.3],[-2.85,0,.3,4.4],[-.15,0,.3,4.4]])J(e,t,q,r,i,.3,a,o,.6,s),J(e,t,q,n.tint(0xa9b4bd,.9),i,.62,a,o+.02,.05,s+.02);J(e,t,q,n.tint(2831426,.95),-1.5,.2,0,2.4,.4,4.4);for(let r=0;r<140;r++){let i=-2.6+Bf(t,r)*2.2,a=-2.1+Bf(t,r+300)*4.2,o=.43+Bf(t,r+600)*.1;J(e,t,Of,n.tint(Vf(t,_p,r),.5),i,o,a,.13,.13,.13)}for(let[r,i]of[[.8,3.6],[1.95,2.6]])J(e,t,Tf,n.tint(Vf(t,gp,Math.round(r)),.6,0,2),r,.45,0,.9,i,.9,[Math.PI/2,0,0]),J(e,t,q,n.tint(0xd5d9dd,.5),r,.02,0,.7,.04,i);for(let r of[.25,2.55]){for(let i of[-2.3,2.3])J(e,t,Cf,n.tint(0xd5d9dd,.5),r,.9,i,.08,1.8,.08);J(e,t,q,n.tint(0xd5d9dd,.5),r,1.8,0,.06,.06,4.6)}for(let r=0;r<5;r++)J(e,t,q,n.tint(2831426,.9),1.4,1+r*.18,2.3,2.3,.02,.02)},mascot(e,t,n){let r=n.tint(0xd9cb6a,.8),i=n.tint(2372170,.95);J(e,t,wf,n.metalDark,0,.02,0,.8,.04,.8),J(e,t,Cf,n.chrome,0,.75,0,.04,1.5,.04),J(e,t,nd().torso,i,0,.72,0,1.35,1.25,1.5);for(let r of[-1,1])zf(e,t,q,i,[r*.26,1.3,0],[r*.34,.75,.04],.12,.13),J(e,t,Df,n.tint(0xd5d9dd,.8),r*.35,.7,.05,.13,.13,.13),zf(e,t,q,i,[r*.1,.72,0],[r*.12,.12,.02],.16,.16);J(e,t,Df,r,0,1.68,0,.62,.6,.58);for(let n=0;n<10;n++){let i=n/10*Math.PI*2;J(e,t,Ef,r,Math.cos(i)*.38,1.68+Math.sin(i)*.38,-.02,.12,.22,.06,[0,0,i-Math.PI/2])}let a=n.tint(1447963,.6);for(let n of[-1,1])J(e,t,Df,a,n*.1,1.74,.27,.07,.09,.03);for(let n=-2;n<=2;n++)J(e,t,q,a,n*.045,1.57-(2-Math.abs(n))*.018+.03,.275,.05,.022,.02)}},yp=[0xa5abb1,3882820,2372170,0xc9ccd0,1447963,4939123],bp={cinemaRow(e,t,n){let r=n.tint(1844275,.95),i=n.tint(1118999,.6);J(e,t,q,n.metalDark,0,.05,-.1,4.2,.1,.6);for(let i=0;i<6;i++){let a=-1.75+i*.7;J(e,t,q,r,a,.42,.05,.56,.12,.5,[-.08,0,0]),J(e,t,q,r,a,.78,-.3,.56,.72,.1,[-.18,0,0]),J(e,t,q,n.metalDark,a,.22,-.05,.5,.3,.4)}for(let n=0;n<=6;n++)J(e,t,q,i,-2.1+n*.7,.55,-.05,.08,.12,.55)},cinemaScreen(e,t,n){J(e,t,q,n.tint(789775,.9),0,1.75,-.1,8.2,2.75,.08),J(e,t,q,n.tint(0xb9bec4,.95),0,1.75,-.05,7.8,2.45,.02);for(let r of[-4.2,4.2])J(e,t,q,n.tint(1844275,1),r,1.6,0,.3,3.2,.2)},car(e,t,n){let r=n.tint(Vf(t,yp),.35,.3),i=n.tint(1053722,.1,.3),a=n.tint(1447963,.8);J(e,t,q,r,0,.58,0,1.86,.5,4.2),J(e,t,q,r,0,1.06,-.25,1.66,.46,2.1),J(e,t,q,i,0,1.07,-.25,1.69,.32,1.9),J(e,t,q,i,0,1.02,.72,1.58,.36,.06,[.6,0,0]),J(e,t,q,i,0,1.02,-1.25,1.58,.36,.06,[-.5,0,0]);for(let n of[-2.12,2.12])J(e,t,q,a,0,.42,n,1.9,.2,.1);for(let r of[-.65,.65])J(e,t,q,n.whiteBox,r,.68,2.1,.32,.1,.02),J(e,t,q,n.tint(3816512,.4),r,.7,-2.1,.3,.1,.02);for(let r of[-.82,.82])for(let i of[-1.35,1.35])J(e,t,Cf,a,r,.33,i,.64,.22,.64,[0,0,Math.PI/2]),J(e,t,Cf,n.chrome,r+Math.sign(r)*.115,.33,i,.36,.01,.36,[0,0,Math.PI/2]);Bf(t,3)>.6&&J(e,t,q,n.tint(0xb9bec4,.9),0,1,.68,1.5,.3,.02,[.6,0,0])},saleBin(e,t,n){J(e,t,q,n.metalDark,0,.12,0,1.2,.06,.8);for(let[r,i]of[[-.57,-.37],[.57,-.37],[-.57,.37],[.57,.37]])J(e,t,Cf,n.chrome,r,.42,i,.03,.7,.03),J(e,t,wf,n.tint(1381912,.95),r,.04,i,.08,.08,.08);for(let r of[-1,1]){J(e,t,q,n.chrome,0,.75,r*.38,1.16,.02,.02),J(e,t,q,n.chrome,r*.58,.75,0,.02,.02,.76);for(let i=1;i<4;i++)J(e,t,q,n.chrome,0,.12+i*.16,r*.38,1.16,.01,.01)}for(let r=0;r<16;r++){let i=n.clothes[(r*3+Math.round(t.x))%n.clothes.length],a=-.36+Bf(t,r)*.72,o=-.14+Bf(t,r+40)*.28,s=[Bf(t,r+80)-.5,Bf(t,r+120)*3,Bf(t,r+160)-.5];J(e,t,q,i,a,.45+Bf(t,r+200)*.28,o,.32,.06,.26,s)}J(e,t,Cf,n.chrome,.36,1.05,-.3,.02,.6,.02);let r=Uf(`SALE`,.36,.2,`#24324a`,`#e9eef3`);J(e,t,r.plane,r.mat,.36,1.38,-.29)},foodTable(e,t,n){J(e,t,q,n.whiteBox,0,.75,0,1.8,.05,.8);for(let r of[-.6,.6])J(e,t,Cf,n.metalDark,r,.37,0,.08,.74,.08),J(e,t,q,n.metalDark,r,.02,0,.1,.04,.6);for(let r of[-.58,.58])for(let i of[-.6,0,.6])J(e,t,wf,n.counter,i,.46,r,.36,.05,.36),J(e,t,Cf,n.metalDark,i,.23,r,.05,.44,.05)}},xp={...qf,...Jf,...Qf,...sp,...fp,...vp,...bp};function Sp(e,t,n){let r=xp[t.type];if(!r)throw Error(`No prop builder for "${t.type}"`);r(e,t,n)}var Cp=[[1,0],[-1,0],[0,1],[0,-1]],wp=3,Tp=3,Ep=2.6,Dp={floorCorridor:2.4,floorSports:1,floorClothing:1.2,floorStaff:1.5,floorAtrium:2.4,floorPlank:2,floorCarpet:2,floorMarble:2.4,floorClinic:1.2,floorConcrete:4},Op={sports:`floorSports`,clothing:`floorClothing`,furniture:`floorClothing`,electronics:`floorSports`,staff:`floorStaff`,atrium:`floorAtrium`,stride:`floorPlank`,silk:`floorCarpet`,harlows:`floorMarble`,glow:`floorClinic`,dock:`floorConcrete`,entrance:`floorAtrium`,court:`floorAtrium`,fashionHall:`floorClothing`,foodHall:`floorClinic`,kickback:`floorPlank`,clearance:`floorConcrete`,denim:`floorPlank`,bytebarn:`floorSports`,hearth:`floorClothing`,cinema:`floorCarpet`,kidsville:`floorSports`,outletSports:`floorSports`,parking:`floorConcrete`},kp=new Qi(1,1,1);function Ap(e,t,n,{emergency:r=null}={}){let i=e.g,a=e.layout,o=e=>jp(i,e);for(let e=0;e<i.d;e++)for(let r=0;r<i.w;r++){let a=e*i.w+r,s=i.type[a],c=o(a);if(c&&Np(t,n[c],r,e,Dp[c]),df(s)){Pp(t,Mp(i,a,n),r,e,uf[s].ceil);for(let[a,o]of Cp)Ip(t,i,n,r,e,a,o)}}Lp(t,i,n),Rp(t,i,n),Bp(t,i,a,n);let s=Hp(t,a,n,r);for(let e of a.props)Sp(t,e,n);return Gp(t,a),Kp(t,a,n),{fixtures:s}}function jp(e,t){let n=e.type[t];if(n===K.WALL||n===K.FACADE)return null;let r=e.areaNames[e.area[t]];return(n===K.GLASS||n===K.CURTAIN)&&(r=e.areaNames[e.area[t-e.w]]??`corridor`),Op[r]??`floorCorridor`}function Mp(e,t,n){return e.type[t]===K.ATRIUM?n.skylight:e.type[t]===K.STAFF||e.type[t]===K.DOOR?n.wallStaff:n.ceiling}function Np(e,t,n,r,i){let a=[[n/i,r/i],[n/i,(r+1)/i],[(n+1)/i,(r+1)/i],[(n+1)/i,r/i]];e.quad(t,[n,0,r],[n,0,r+1],[n+1,0,r+1],[n+1,0,r],[0,1,0],a)}function Pp(e,t,n,r,i){let a=.6,o=[[n/a,r/a],[(n+1)/a,r/a],[(n+1)/a,(r+1)/a],[n/a,(r+1)/a]];e.quad(t,[n,i,r],[n+1,i,r],[n+1,i,r+1],[n,i,r+1],[0,-1,0],o)}function Fp(e,t,n,r,i,a,o,s,c,l=1){if(c<=s)return;let u=a,d=-i,f=n-u*o,p=r-d*o,m=n+u*o,h=r+d*o,g=(f*u+p*d)/l,_=(m*u+h*d)/l,v=[[g,s/l],[_,s/l],[_,c/l],[g,c/l]];e.quad(t,[f,s,p],[m,s,h],[m,c,h],[f,c,p],[i,0,a],v)}function Ip(e,t,n,r,i,a,o){let s=i*t.w+r,c=uf[t.type[s]].ceil,l=r+a,u=i+o,d=r+.5+a*.5,f=i+.5+o*.5,p=t.type[s]===K.STAFF||t.type[s]===K.DOOR?n.wallStaff:n.wall;if(l<0||u<0||l>=t.w||u>=t.d)return Fp(e,p,d,f,-a,-o,.5,0,c);let m=t.type[u*t.w+l];if(df(m)){let t=uf[m].ceil;t<c&&Fp(e,n.wall,d,f,-a,-o,.5,t,c)}else if(m!==K.PILLAR&&m!==K.GLASS){if(m===K.EXIT)return Fp(e,n.wall,d,f,-a,-o,.5,c,c);if(m===K.CURTAIN)return Fp(e,n.wall,d,f,-a,-o,.5,2.3,c);m===K.FACADE?(Fp(e,n.shutter,d,f,-a,-o,.5,0,Tp,.8),Fp(e,n.fascia,d,f,-a,-o,.5,Tp,c)):Fp(e,p,d,f,-a,-o,.5,0,c)}}function Lp(e,t,n){let r=new Qi(.9,1,.9);for(let i=0;i<t.d;i++)for(let a=0;a<t.w;a++){if(t.type[i*t.w+a]!==K.PILLAR)continue;let o=0;for(let[e,n]of Cp){let r=a+e,s=i+n;r>=0&&s>=0&&r<t.w&&s<t.d&&(o=Math.max(o,uf[t.type[s*t.w+r]].ceil))}e.add(r,n.pillar,Ud(a+.5,o/2,i+.5,0,1,o,1))}}function Rp(e,t,n){let r=new Uint8Array(t.w*t.d);for(let i=0;i<t.d;i++)for(let a=0;a<t.w;a++){let o=i*t.w+a,s=t.type[o];if(r[o]||s!==K.GLASS&&s!==K.EXIT)continue;let c=s===K.GLASS,l=0;for(;;){let e=c?a+l:a,n=c?i:i+l;if(e>=t.w||n>=t.d||t.type[n*t.w+e]!==s)break;r[n*t.w+e]=1,l++}zp(e,n,a,i,l,c,s===K.EXIT?Ep:wp,s===K.EXIT)}}function zp(e,t,n,r,i,a,o,s){let c=a?n+i/2:n+.5,l=a?r+.5:r+i/2,u=a?0:Math.PI/2,d=new fa(i,o-.12);e.add(d,t.glass,Ud(c,.12+(o-.12)/2,l,u)),e.add(kp,t.frame,Ud(c,.06,l,u,i,.12,.14)),e.add(kp,t.frame,Ud(c,o,l,u,i,.08,.14)),e.add(kp,t.fascia,Ud(c,o+(4.2-o)/2+.04,l,u,i,4.2-o-.08,1));let f=s?1.5:2;for(let s=0;s<=i;s+=f){let i=a?n+s:c,d=a?l:r+s;e.add(kp,t.frame,Ud(i,o/2,d,u,.07,o,.12))}if(s)for(let n=.75;n<i;n+=1.5)e.add(kp,t.chrome,Ud(c-.1,1.05,r+n,0,.04,.5,.04))}function Bp(e,t,n,r){let i=new Set;for(let e of n.booths??[]){let[n,r,a,o]=e.curtain;for(let e=r;e<r+o;e++)for(let r=n;r<n+a;r++)i.add(e*t.w+r)}for(let n=0;n<t.d;n++)for(let a=0;a<t.w;a++){let o=n*t.w+a;if(t.type[o]!==K.CURTAIN||i.has(o))continue;let[s,c]=Cp.find(([e,r])=>Vp(t,a+e,n+r))??[-1,0],l=a+.5+s*.46,u=n+.5+c*.46;if(Fp(e,r.curtain,l,u,s,c,.5,.12,2.3,.9),(s?n:a)%2==0){let t=s?l:a,i=s?n:u;e.add(kp,r.metalDark,Ud(t,1.2,i,0,s?.08:.06,2.4,s?.06:.08))}}}function Vp(e,t,n){return t>=0&&n>=0&&t<e.w&&n<e.d&&df(e.type[n*e.w+t])}function Hp(e,t,n,r){let i=[],a=!!r;for(let r of t.lights){if(e.add(kp,n.fixture,Ud(r.x,r.y-.01,r.z,0,.36,.04,r.len+.1)),r.flicker&&!a){let e=new Ci(new Qi(.06,.04,r.len),n.tube.clone());e.position.set(r.x,r.y-.04,r.z),i.push({mesh:e,light:r});continue}let t=a?n.tubeOff:n.tube;for(let n of[-.09,.09])e.add(kp,t,Ud(r.x+n,r.y-.04,r.z,0,.06,.04,r.len));a||e.add(kp,n.diffuser,Ud(r.x,r.y-.035,r.z,0,.24,.01,r.len))}for(let t of r??[]){e.add(kp,n.fixture,Ud(t.x,t.y+.08,t.z,0,.42,.12,.12));let r=new Ci(new Qi(.34,.06,.1),new di({color:t.color}));r.position.set(t.x,t.y,t.z),i.push({mesh:r,light:t})}return i}var Up=null,Wp={polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4};function Gp(e,t){Up??=new di({...Wp,map:bu({w:256,h:64,bg:`#1c2c3f`,fg:`#e9eef3`,lines:[{text:`STAFF ONLY`}],font:`bold 34px Arial`})});let n=new fa(.72,.18);for(let r of t.doorSigns??[])e.add(n,Up,Ud(r.x,r.y,r.z+r.face*.012,r.face<0?Math.PI:0));for(let n of t.signs){let t=n.x1-n.x0,r=bu({w:512,h:64,bg:`#33363a`,fg:`#c8cbce`,lines:[{text:n.text}],font:`bold 40px "Arial Narrow", Arial, sans-serif`}),i=n.face??1,a=i>0?n.z+1.005:n.z-.005;e.add(new fa(t*.6,.6),new Ea({map:r,...Wp}),Ud(n.x0+t/2,n.y??3.6,a,i<0?Math.PI:0))}}function Kp(e,t,n){let r=t.night??{x:66,z:19};e.add(new fa(14,8),n.night,Ud(r.x,3,r.z,-Math.PI/2))}var qp=ud(),Jp=ud(),Yp=.6,Xp=.212;function Zp(e,t,n,r){let i=r.player,a=Ql(Math.atan2(i.x-t.x,i.z-t.z)-t.heading),o=qp;e.lift=0,e.drop=0;let s=Qp[t.state];return s?s(e,t,n,r,a,o):t.kind===`skate`?tm(e,t,n,r.now,a,o):t.kind===`hop`?em(e,t,o):(e.phase+=t.groundSpeed/(1.7*t.size)*Math.PI*n,sd(e.phase,o),e.glance=Math.max(0,e.glance-n),e.glance<=0&&Math.random()<n*.4&&(e.glance=.7),e.glance>0&&im(o,a,1.4,1)),t.linked&&t.partner!==null&&nm(o,t,r.runners[t.partner]),o}var Qp={hide(e,t,n,r,i,a){dd(od[cf[t.pose]]??od.rest,a),t.dist<13&&im(a,i,.9,.6)},stun(e,t,n,r,i,a){dd(od.slump,a),a.spine[2]=Math.sin(r.now*.02)*.15},recover:$p,wait:$p,booth(e,t,n,r,i,a){dd(od.hopStand,a),a.lShoulder[2]=.2,a.rShoulder[2]=-.2},stare(e,t,n,r,i,a){dd(t.kind===`hop`?od.hopStand:od.stare,a),im(a,i,1.4,1)},mourn(e,t,n,r,i,a){dd(od.mourn,a),a.spine[0]+=Math.sin(r.now*.018)*.05,e.drop=.45*t.size},grab(e,t,n,r,i,a){dd(od.grab,a);let o=r.now*.03;a.lElbow[0]+=Math.sin(o*1.3)*.08,a.rElbow[0]+=Math.sin(o*1.1+1)*.08,a.spine[1]+=Math.sin(o*.7)*.05,t.kind===`hop`&&(a.rHip[0]=0)},reel(e,t,n,r,i,a){dd(od.reel,a);let o=Math.sin(r.now*.012);a.hips[2]=o*.12,a.spine[2]+=o*.15},stalk(e,t,n,r,i,a){dd(od.stalk,a),e.phase+=t.groundSpeed/1.2*Math.PI*n;let o=Math.sin(e.phase);a.lHip[0]+=o*.3,a.rHip[0]-=o*.3,im(a,i,1.2,1)}};function $p(e,t,n,r,i,a){dd(t.kind===`skate`?od.skateRide:t.kind===`hop`?od.hopStand:od.panicStand,a),im(a,i,1.6,1)}function em(e,t,n){let r=Math.sin(Math.PI*t.hopPh);dd(od.hopStand,n),dd(od.hopAir,Jp),rm(n,Jp,r),e.lift=r*.28*t.size}function tm(e,t,n,r,i,a){let o=t.speed<6.2&&t.state===`flee`;e.push=o?e.push+n*3.4:0,dd(o&&Math.sin(e.push)>0?od.skatePush:od.skateRide,a);let s=r*.009;a.lShoulder[2]+=Math.sin(s)*.35,a.rShoulder[2]+=Math.sin(s*1.3+1)*.35,a.lElbow[0]+=Math.sin(s*1.7)*.4;let c=Ql(t.heading-(e.lastHeading??t.heading))/Math.max(n,.001);e.lastHeading=t.heading,e.lean+=(Xl(-c*.12,-.35,.35)-e.lean)*Math.min(1,n*6),a.hips[2]=e.lean,a.spine[1]=0,a.neck[1]=0,a.head[1]=0,im(a,i,1.7,1)}function nm(e,t,n){if(!n)return;let r=n.x-t.x,i=n.z-t.z,a=Math.hypot(r,i),o=Ql(Math.atan2(r,i)-t.heading),s=Math.sin(o)>0,c=Yp*t.size,l=Xl(a/2-Xp*t.size,.05*t.size,c),u=Math.asin(Xl(l/c,0,1)),d=Math.cos(o)*.5,f=s?e.lShoulder:e.rShoulder,p=s?e.lElbow:e.rElbow;f[0]=-d,f[1]=0,f[2]=s?u:-u,p[0]=-.12,p[1]=0,p[2]=0}function rm(e,t,n){for(let r of rd){let i=e[r],a=t[r];i[0]+=(a[0]-i[0])*n,i[1]+=(a[1]-i[1])*n,i[2]+=(a[2]-i[2])*n}}function im(e,t,n,r){let i=Xl(t,-n,n)*r;e.spine[1]+=i*.3,e.neck[1]+=i*.3,e.head[1]+=i*.4}var am=[`wide`,`hollow`,`drawn`,`stare`],om=.7,sm=.16;function cm(e){let t=Math.sin(e*91.345+12.9898)*43758.5453;return t-Math.floor(t)}var lm=class{constructor(e,t){this.seed=e,this.evil=t,this.unseen=0,this.armed=!1,this.rolls=0,this.face=t?am[Math.floor(cm(e)*am.length)]:`blank`}step(e,t){if(t)return this.unseen=0,this.armed=!0,null;if(this.unseen+=e,!this.armed||this.unseen<1.5)return null;this.armed=!1;let n=cm(this.seed+ ++this.rolls*7.31);if(n>om)return null;let r=this.evil||this.face===`blank`?am:[`blank`,...am],i=r.filter(e=>e!==this.face)[Math.floor(n/om*(r.length-1))];return this.face=i??this.face,this.face}},um=new Tr,dm=class{constructor(e,{evil:t=!1,restless:n=()=>!1}={}){let r=nd().head.attributes.uv;this.baseV=Float32Array.from({length:r.count},(e,t)=>r.getY(t)),this.rows=8,this.heads=e.filter(e=>e.face).map((e,r)=>({...e,rule:new lm(r+e.pos.x*3.1+e.pos.z*1.7,t),live:n(e)||t}));for(let e of this.heads)this.paint(e,e.rule.face)}paint(e,t){let n=e.mesh.geometry.attributes.uv,r=Math.max(0,su.indexOf(t)),i=this.rows-1-r;for(let t=0;t<e.count;t++)n.setY(e.start+t,(this.baseV[t]+i)/this.rows);n.addUpdateRange(e.start*2,e.count*2),n.needsUpdate=!0}update(e,t){for(let n of this.heads){if(!n.live)continue;let r=n.rule.step(e,fm(t,n.pos.x,n.pos.y,n.pos.z));r&&this.paint(n,r)}}};function fm(e,t,n,r){return um.center.set(t,n,r),um.radius=sm,e.frustum.intersectsSphere(um)&&e.vis.near(t,r)}var pm=1.004,mm=6,hm=9.8,gm=`rgba(22,23,25,0.95)`,_m=`rgba(238,238,234,0.55)`,vm=[[[70,6],[66,18],[72,27],[63,36],[58,44]],[[100,52],[88,58],[91,66],[78,71],[74,82],[80,92]],[[26,62],[38,66],[36,76],[48,84],[44,96],[56,112]]],ym=[[0,2,9,6],[1,3,-8,-7],[2,3,10,4]],bm=null;function xm(){if(bm)return bm;bm=[];for(let e=1;e<=vm.length;e++){let[t,n]=nu(256,128);for(let t=0;t<e;t++){Sm(n,vm[t],_m,3,1),Sm(n,vm[t],gm,2,0);let[e,r,i,a]=ym[t],[o,s]=vm[e][r];Sm(n,[[o,s],[o+i,s+a]],gm,1.5,0)}e===vm.length&&(n.fillStyle=gm,n.beginPath(),n.moveTo(80,60),n.lineTo(90,63),n.lineTo(86,72),n.lineTo(78,69),n.fill()),bm.push(ru(t,{repeat:!1}))}return bm}function Sm(e,t,n,r,i){e.strokeStyle=n,e.lineWidth=r,e.lineJoin=`miter`,e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t+i,n+i):e.moveTo(t+i,n+i)),e.stroke()}var Cm=null,wm=null,Tm=class{constructor(e,t){this.group=t,this.mat=new Ea({transparent:!0,depthWrite:!1,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-1}),this.shell=new Ci(e.geometry,this.mat),this.shell.scale.setScalar(pm),this.shell.visible=!1,e.add(this.shell),this.head=e,this.level=0,this.chips=[]}hit(e){let t=Math.min(vm.length,e);t<=this.level||(this.level=t,this.mat.map=xm()[t-1],this.mat.needsUpdate=!0,this.shell.visible=!0,this.burst())}burst(){Cm??=Object.assign(new ma(.035),{userData:{shared:!0}}),wm??=new Ea({color:0xdcdcda,roughness:.45,flatShading:!0});let e=this.head.getWorldPosition(new B);for(let t=0;t<mm;t++){let t=new Ci(Cm,wm);t.position.copy(e),t.scale.setScalar(.6+Math.random()*.8),this.group.add(t);let n=Math.random()*Math.PI*2,r=.8+Math.random()*1.4;this.chips.push({mesh:t,vx:Math.cos(n)*r,vz:Math.sin(n)*r,vy:1+Math.random()*1.8,spin:(Math.random()-.5)*24})}}update(e){if(this.chips.length)for(let t=this.chips.length-1;t>=0;t--){let n=this.chips[t],r=n.mesh.position;n.vy-=hm*e,r.x+=n.vx*e,r.y+=n.vy*e,r.z+=n.vz*e,n.mesh.rotation.x+=n.spin*e,n.mesh.rotation.z+=n.spin*.7*e,r.y<=.015&&(r.y=.015,this.chips.splice(t,1))}}},Em=1/60,Dm={radius:.3,eye:1.62,walk:3.3,sprint:6.3,accel:28,staminaMax:6.5,staminaRegen:1.3,staminaMinToSprint:1.2,pitchLimit:1.45,eyeSpeed:3.5},Om={speed:.5,eye:1.05,spotScale:.6,stride:.6},km={speed:.35,eye:.5,near:.25},Am={time:.45,height:.55,stamina:.8,clear:.3,airControl:.25,over:[`bench`,`planter`,`bin`,`wetSign`,`table`,`cart`]},jm={lightRange:20,freezeRange:9.5,halfAngle:.24,freezeDelay:.08,releaseDelay:.28,drain:1/95,recharge:.025,minToTurnOn:.1,aimHeight:1.25},Mm={reach:2.1,aimCos:Math.cos(30*Math.PI/180),cooldown:.45,wrongPenalty:10},Nm={skate:{top:7,corner:2.8,accel:3.2,brake:9,turnLow:4.2,turnHigh:1.6,radius:.34,bonkSpeed:5.2,stun:1.1},run:{top:4.4,corner:3.6,accel:7,brake:12,turnLow:9,turnHigh:5.5,radius:.28,bonkSpeed:99,stun:.6},hop:{top:3,corner:2.4,accel:5,brake:9,turnLow:5,turnHigh:3.2,radius:.24,bonkSpeed:99,stun:.9,stride:1.1},boss:{top:4.2,corner:3.4,accel:6,brake:11,turnLow:8,turnHigh:5,radius:.32,bonkSpeed:99,stun:.8},stepLength:.85,spotNear:3.6,spotFar:9,spotLookCos:.9,spotLookTime:.9,loseDist:18,loseTime:3,relocateAfter:30,relocateMinPlayerDist:16,planEvery:.25,recover:.4,bodyBlockSpeed:3.5,scatterTime:2.5,spotSearch:45,goalSlack:12},Pm={reel:1.2,grabScale:.7,stalkRange:7,stalkLookCos:.2,stalkSpeed:.5,stalkStop:.8},Fm={couple:{gap:.62,mourn:2.5},fittingRoom:{reach:1.6,stare:1.2,scatter:7,out:1.5,inset:.2},fakeScare:{after:12,quiet:8,ahead:[9,5]}},Im={weight:-1.3,nearRange:3.5,nearCost:5,lookCells:14},Lm={shutter:{time:1.7,blockP:.55,blockR:.93},door:{time:.45,blockP:.5,blockR:.5},stuckAt:.78,panelReach:1.7,directReach:2.1},Rm={startHour:0,endHour:6,introTime:2.2,outroTime:8,finaleTime:5},zm={nearby:14,flySpeed:24,flyMin:1.2,flyMax:3.4,shotBack:5.5,cross:3,cameoAt:.35,dash:3.4,react:.45,hold:1.9,clear:1.8,reach:6},Bm={count:2,speed:1.3,walkIn:2,spacing:1.1,radius:.3,sight:30,giveUp:.8},Vm={reach:1.1,ambushScale:.5,evilScale:.6,shove:.6,shoveDist:1,rise:.9,fall:.7,zone:.24,zoneFirst:.36,zoneMin:.1,zoneMax:.92,drift:[.2,1.1,.07,2.7],progressStart:.4,gain:.2,loss:.1,burst:.25,burstReset:.6,grace:1.5,maxT:14,escapeStun:1,escapeLinger:.8,knockback:.6,cooldown:5,deadTime:1.2},Hm={after:18,every:40},Um={chance:.3,cooldown:50,delay:.12,duration:.9,variants:[`ghost`,`kuyang`,`pocong`,`cracked`,`crawler`]};function Wm(e,t,n=`open`){let[r,i,a,o]=t.r,s=a>o,c=[];for(let t=i;t<i+o;t++)for(let n=r;n<r+a;n++)c.push(t*e.w+n);let l=s?mf(e,r,i+.42,r+a,i+.58,`gate`):mf(e,r+.42,i,r+.58,i+o,`gate`);l.active=l.activeR=!1,l.crawl=t.crawl===!0;let u=n===`sealed`,d=n===`closed`||u?1:n===`stuck`?Lm.stuckAt:0;return{id:t.id,kind:t.kind,def:t,alongX:s,cells:c,box:l,cx:r+a/2,cz:i+o/2,half:(s?a:o)/2,panels:t.panels??[],progress:d,target:d,stuck:n===`stuck`||u,sealed:u,blockP:!1,blockR:!1,moving:!1}}function Gm(e,t,n){let r=t.progress;return t.progress=$l(t.progress,t.target,n/Lm[t.kind].time),t.moving=t.progress!==r,Km(e,t)}function Km(e,t,n=!1){let r=Lm[t.kind],i=t.progress>r.blockP,a=t.progress>r.blockR;if(!n&&i===t.blockP&&a===t.blockR)return!1;t.blockP=i,t.blockR=a;for(let n of t.cells)e.walkP[n]=+!i,e.walkR[n]=+!a,e.sight[n]=+!i;if(t.box.active=i,t.box.activeR=a,t.def.crawl)for(let n of t.cells)e.crawl[n]=i&&!a?1:0;return!0}function qm(e){return e.stuck?{type:`jammed`,id:e.id,sealed:e.sealed}:(e.target=e.target>.5?0:1,{type:`gate`,id:e.id,kind:e.kind,closing:e.target>.5})}function Jm(e,t,n,r){return e.alongX?(r.x=Math.max(e.cx-e.half,Math.min(e.cx+e.half,t)),r.z=e.cz):(r.x=e.cx,r.z=Math.max(e.cz-e.half,Math.min(e.cz+e.half,n))),Math.hypot(r.x-t,r.z-n)}var Ym=.115,Xm=1.15,Zm={x:0,z:0},Qm=new Ea({color:0xb8322a,roughness:.5}),$m=new Set([`glow`]),eh=class{constructor(e,t){this.group=new kn,this.evil=!!e.def.evil,this.areaOf=(t,n)=>e.g.areaNames[e.g.area[xf(e.g,t,n)]],this.platforms=e.layout.props.filter(e=>e.type===`platform`).map(sf),this.runners=e.runners.map(e=>this.makeRunner(e)),this.decoyTags=e.decoys.map(e=>this.makeDecoy(e,t)),this.ctx={player:null,runners:null,now:0}}restless(e,t){return $m.has(this.areaOf(e,t))}floorY(e,t){for(let n of this.platforms)if(e>n.minX&&e<n.maxX&&t>n.minZ&&t<n.maxZ)return .15;return 0}makeRunner(e){let t=Xd(e.outfit,{oneLeg:e.kind===`hop`});t.root.scale.setScalar((e.size??1)*(e.kind===`boss`?Xm:1)),this.group.add(t.root);let n={m:t,cur:ud(),phase:0,push:0,lean:0,glance:0,board:null,lift:0,drop:0};return n.restless=new lm(e.id*13.7+5,this.evil),n.creepy=am[e.id%am.length],e.kind===`boss`&&(n.cracks=new Tm(t.head,this.group),n.tags0=e.tagsLeft),e.kind===`skate`&&(n.board=$d(),this.group.add(n.board)),dd(od.rest,n.cur),n}makeDecoy(e,t){let n={face:`decoy`,x:e.x,z:e.z},r=Qd(t,e.outfit,od[cf[e.pose]],t=>{t.position.set(e.x,this.floorY(e.x,e.z),e.z),t.rotation.set(0,e.yaw,0)},null,n),i=Jd(Qm);return i.visible=!1,new H().multiplyMatrices(r,qd).decompose(i.position,i.quaternion,i.scale),this.group.add(i),i}update(e,t,n){this.gates=t.gates,this.ctx.player=t.player,this.ctx.runners=t.runners,this.ctx.now=performance.now(),t.decoys.forEach((e,t)=>this.decoyTags[t].visible=e.flagged),t.runners.forEach((r,i)=>this.updateRunner(this.runners[i],r,e,t,n));for(let t of this.runners)t.cracks?.update(e)}bossHit(e){let t=this.runners[e.id];t?.cracks?.hit(t.tags0-e.left)}updateRunner(e,t,n,r,i){let{m:a}=e,o=i?.vis;a.root.visible=!o||o.near(t.x,t.z),e.board&&(e.board.visible=!o||o.near(t.board.x,t.board.z)),a.setFace(this.faceFor(e,t,n,r,i)),a.tag.visible=t.state===`tagged`;let s=e.board&&t.board.on;e.board&&(e.board.position.set(t.board.x,0,t.board.z),e.board.rotation.y=t.board.heading);let c=this.duckAmount(t),l=this.floorY(t.x,t.z)+(s?Ym:0)-c*.42;if(a.root.rotation.y=t.heading,t.frozen||t.state===`tagged`){a.root.position.set(t.x,l+e.lift-e.drop,t.z);return}let u=Zp(e,t,n,this.ctx);c>0&&rm(u,od.limbo,c);let d=1-Math.exp(-n*(t.state===`hide`?4:14));for(let t of rd){let n=e.cur[t],r=u[t];n[0]+=(r[0]-n[0])*d,n[1]+=(r[1]-n[1])*d,n[2]+=(r[2]-n[2])*d}md(a.joints,e.cur);let f=l+e.lift-e.drop;(t.kind===`run`||t.kind===`boss`)&&t.groundSpeed>.5&&(f+=Math.abs(Math.sin(e.phase))*.05),a.root.position.set(t.x,f,t.z)}faceFor(e,t,n,r,i){return t.state===`grab`||r.player.grab?.id===t.id?e.creepy:(t.state===`hide`||t.state===`booth`)&&(this.evil||this.restless(t.x,t.z))&&i?(e.restless.step(n,fm(i,t.x,1.6*(t.size??1),t.z)),e.restless.face):this.evil?t.face===`panic`?`stare`:t.face===`grin`?`wide`:e.creepy:t.face}duckAmount(e){let t=0;for(let n of this.gates??[]){if(n.progress<.35||n.blockR)continue;let r=Jm(n,e.x,e.z,Zm);r<1.6&&(t=Math.max(t,Math.min(1,(1.6-r)/.8)*n.progress))}return t}},th=2.2,nh=new Qi(1,1,1),rh=new H,ih=null,ah={up:.95,time:.8,reach:2},oh=class{constructor(e,t,n,r,i){this.group=new kn,this.batch=i,this.items=[],this.doorMat=new Ea({color:599e4,roughness:.55,metalness:.2}),this.gates=e.gates.map(n=>{let r=uf[e.g.type[n.cells[0]]].ceil,i=n.kind===`shutter`?this.makeShutter(n,r,t):this.makeDoor(n,r,t);return i.leds=n.panels.map(e=>this.makePanel(e,t)),i}),this.flicker=n.map((e,t)=>({...e,src:r.sourceFor(e.light),phase:t?t*2.37:0}));for(let e of n){this.group.add(e.mesh);let t=e.light;this.cull(e.mesh,t.x-.2,t.z-t.len/2,t.x+.2,t.z+t.len/2)}this.t=0,this.lift=null}liftFor(e,t){let n=null,r=ah.reach;for(let i of this.gates){let a=Math.hypot(i.gate.cx-e,i.gate.cz-t);i.curtain&&i.gate.progress>.5&&a<r&&(n=i,r=a)}this.lift=n&&{v:n,t:0}}cull(e,t,n,r,i){this.items.push({minX:t,minZ:n,maxX:r,maxZ:i,meshes:[e]})}frame(e){let t=new kn;t.position.set(e.cx,0,e.cz),e.alongX||(t.rotation.y=-Math.PI/2),t.updateMatrix(),this.group.add(t);let n=e.alongX?e.half:.5,r=e.alongX?.5:e.half;return this.cull(t,e.cx-n,e.cz-r,e.cx+n,e.cz+r),t}fixed(e,t,n,r,i,a,o,s,c=0){this.batch.add(nh,t,rh.multiplyMatrices(e.matrix,Ud(n,r,i,c,a,o,s)))}makeShutter(e,t,n){let r=e.half*2,i=this.frame(e),a=n.shutter.map.clone();a.needsUpdate=!0,a.repeat.set(r/.8,t/.8);let o=new Ci(new fa(r,t),new Ea({map:a,roughness:.5,metalness:.35,side:2}));o.castShadow=o.receiveShadow=!0,i.add(o),e.sealed&&o.add(sh(e,r)),this.fixed(i,n.fixture,0,t-.16,0,r,.3,.4);for(let r of[-e.half+.04,e.half-.04])this.fixed(i,n.frame,r,t/2,0,.08,t,.2);return{gate:e,curtain:o,height:t}}makeDoor(e,t,n){let r=e.half*2,i=this.frame(e),a=e.def.swing??-1,o=[-1,1].map(t=>{let a=new kn;a.position.x=t*e.half,i.add(a);let o=r/2-.03,s=-t*(o/2+.015),c=new Id({chunk:0});return c.add(nh,this.doorMat,Ud(s,th/2,0,0,o,th,.05)),c.add(nh,n.night,Ud(s,1.55,0,0,o*.4,.45,.06)),c.add(nh,n.chrome,Ud(-t*(o-.12),1,0,0,.05,.05,.12)),a.add(c.build()),{hinge:a,side:t}});this.fixed(i,n.frame,0,th+(t-th)/2,0,r,t-th,.14);for(let t of[-e.half,e.half])this.fixed(i,n.frame,t,th/2,0,.08,th,.16);return{gate:e,leaves:o,swing:a}}makePanel(e,t){let n=new kn;n.position.set(e.x,1.3,e.z+e.face*.05),e.face<0&&(n.rotation.y=Math.PI),n.updateMatrix(),this.fixed(n,t.counter,0,0,0,.34,.5,.08),ih??={geo:new fa(.28,.08),mat:new di({map:bu({w:128,h:32,bg:`#d9dcdf`,fg:`#1d1f22`,lines:[{text:`SHUTTER`}],font:`bold 20px Arial`})})},this.batch.add(ih.geo,ih.mat,rh.multiplyMatrices(n.matrix,Ud(0,.17,.041))),this.fixed(n,t.metalDark,0,-.04,.05,.12,.12,.04);let r=new Ci(nh,t.panelLedOn);return r.position.set(0,.07,.05),r.scale.set(.05,.05,.02),n.add(r),this.group.add(n),this.cull(n,e.x-.2,e.z-.2,e.x+.2,e.z+.2),r}update(e,t,n){this.t+=e;let r=this.lift;r&&(r.t+=e);for(let e of this.gates){let t=e.gate;if(e.curtain&&(e.curtain.position.y=e.height*(1-t.progress)+e.height/2,r?.v===e)){let t=Math.min(1,r.t/ah.time);e.curtain.position.y+=ah.up*(t-Math.sin(t*Math.PI*3)*.06*(1-t))}if(e.leaves)for(let n of e.leaves)n.hinge.rotation.y=(1-t.progress)*(Math.PI/2)*n.side*e.swing;let i=Math.sin(this.t*6)>0,a=t.stuck?i?n.panelLedOff:n.metalDark:t.target>.5?n.panelLedOff:n.panelLedOn;for(let t of e.leds)t.material=a}n.water.map.offset.set(this.t*.02,this.t*.035),n.waterFall.map.offset.y=this.t*.6;for(let e of this.flicker){let t=this.t+e.phase,n=Math.sin(t*23.1)+Math.sin(t*7.3)+Math.sin(t*1.1)>-1.2||Math.sin(t*61)>.7;e.mesh.material.color.setScalar(n?.95:.25),e.src&&(e.src.level=n?1:.08)}}};function sh(e,t){let n=new Ea({map:bu({w:512,h:80,bg:`#d9b21d`,fg:`#141518`,lines:[{text:e.def.sealedText??`CLOSED FOR RENOVATION`}],font:`bold 34px Arial`}),side:2}),r=new fa(Math.min(t-.4,3.2),.5),i=new Id({chunk:0});return i.add(r,n,Ud(0,.4,.03)),i.add(r,n,Ud(0,.4,-.03,Math.PI)),i.build({castShadow:!1,receiveShadow:!1})}var ch={torch:{url:`./assets/fp/torch.webp`,side:1,h:.9,ox:.02,oy:.08},open:{url:`./assets/fp/open.webp`,side:1,h:1,ox:.04,oy:.06},tag:{url:`./assets/fp/tag.webp`,side:-1,h:1.05,ox:.04,oy:.06}},lh=.3,uh=.07,dh=.3,fh=new fa(1,1),ph=new to,mh=class{constructor(e,t=!1){this.def=e,this.side=t?-e.side:e.side,this.mirror=t,this.mat=new di({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.mesh=new Ci(fh,this.mat),this.pivot=new kn,this.pivot.add(this.mesh),this.pivot.visible=!1,this.ratio=1,this.k=1,this.inset=0,this.ready=!1,ph.load(e.url,e=>{e.colorSpace=Ve,e.anisotropy=4,this.mat.map=e,this.mat.needsUpdate=!0,this.ratio=e.image.width/e.image.height,this.ready=!0,this.layout()})}layout(){let e=this.def.h*this.k,t=e*this.ratio;this.mesh.scale.set(this.mirror?-t:t,e,1),this.mesh.position.set(-this.side*t/2,e/2,0),this.w=t}place(e,t,n,r,i){let a=this.def,o=this.k;this.pivot.visible=i&&this.ready,this.pivot.position.set(this.side*(e-this.inset+(a.ox-t)*o),-1+(n-a.oy)*o,0),this.pivot.rotation.z=this.side*r}},hh=class{constructor(){this.scene=new zn,this.aspect=1,this.camera=new xo(-1,1,1,-1,-1,1),this.defs=ch,this.torch=new mh(ch.torch),this.openR=new mh(ch.open),this.openL=new mh(ch.open,!0),this.tagHand=new mh(ch.tag),this.hands=[this.torch,this.openR,this.openL,this.tagHand];for(let e of this.hands)this.scene.add(e.pivot);this.held=!0,this.swapT=1,this.run=0,this.phase=0,this.swayX=0,this.swayY=0,this.tagT=1,this.kick=0,this.low=0,this.lightLevel=1,this.env=1}tune(e,t){Object.assign(ch[e],t);for(let e of this.hands)e.ready&&e.layout();return ch[e]}resize(e,t=0){this.aspect=e;let n=Math.min(1,e*.85),r=t?1+dh*Math.min(1,Math.max(0,(800-t)/400)):1;for(let e of this.hands)e.k=n*r,e.inset=t?lh*n:0,e.ready&&e.layout();let i=this.camera;i.left=-e,i.right=e,i.updateProjectionMatrix()}tag(){this.tagT=0}click(){this.kick=1}setLight(e,t){this.env+=(e-this.env)*.1;let n=this.env,r=Math.min(1,.2+n*.62+t*.16*(1.2-Math.min(1.2,n)));for(let e of this.hands)e.mat.color.setScalar(r)}update(e,t,n,r,i,a=`stand`){this.stepSwap(e,r);let o=a===`crawl`?1:a===`crouch`?.6:0;this.low+=(o-this.low)*Math.min(1,e*7),this.run+=(+!!i-this.run)*Math.min(1,e*6),this.phase+=e*(t>4?10.5:7.5)*Math.min(1,t/2.5),this.swayX+=(-n.dx*.0011-this.swayX)*Math.min(1,e*8),this.swayY+=(n.dy*.0011-this.swayY)*Math.min(1,e*8),this.swayX=Math.max(-.06,Math.min(.06,this.swayX)),this.swayY=Math.max(-.06,Math.min(.06,this.swayY)),this.kick=Math.max(0,this.kick-e*6),this.tagT=Math.min(1,this.tagT+e*2.6),this.poseRight(t),this.poseLeft(t)}stepSwap(e,t){if(t!==this.held&&this.swapT>=1&&(this.swapT=0),this.swapT<1){let n=this.swapT;this.swapT=Math.min(1,this.swapT+e/.42),n<.5&&this.swapT>=.5&&(this.held=t)}this.lightLevel=this.held&&t?1:0}poseRight(e){let t=this.aspect,n=Math.min(1,e/6),r=Math.sin(this.swapT*Math.PI)*.9,i=Math.sin(this.phase)*this.run,a=Math.sin(this.phase)*.018*n-this.swayX,o=-Math.abs(Math.cos(this.phase))*.03*n+this.swayY-this.low*uh;if(this.held){this.torch.place(t,a,o-r+i*.05-this.kick*.025,i*.05+this.kick*.02,!0),this.openR.place(t,0,-2,0,!1);return}this.torch.place(t,0,-2,0,!1);let s=this.run*(.5+i*.12)-r;this.openR.place(t,a+.05,o-.75+s,i*.16,this.run>.03)}poseLeft(e){let t=this.aspect,n=Math.min(1,e/6);if(this.tagT<1){let e=Math.sin(Math.min(1,this.tagT*1.6)*Math.PI);this.tagHand.place(t,e*.12-this.swayX,-.9+e*.9+this.swayY,e*.06,!0),this.openL.place(t,0,-2,0,!1);return}this.tagHand.place(t,0,-2,0,!1);let r=-Math.sin(this.phase)*this.run,i=-Math.sin(this.phase)*.018*n+this.swayX,a=this.run*(.5+r*.12);this.openL.place(t,i+.05,-.75+a+this.swayY-this.low*uh,r*.16,this.run>.03)}},gh={ghost:{start:.6,end:3,warp:1,drift:[.45,.35]},kuyang:{start:.55,end:2.8,warp:.35,drift:[.15,.2],sway:.16},pocong:{start:.7,end:3.1,warp:.15,drift:[0,.05],hop:.16},cracked:{start:.75,end:3.3,warp:.1,drift:[0,0],shake:.035},crawler:{start:.5,end:2.4,warp:.08,drift:[0,-.25],scuttle:.05}},_h=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,vh=`
uniform sampler2D map;
uniform float uTime;
uniform float uWarp;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 uv = vUv;
  uv.x += sin(uv.y * 14.0 + uTime * 23.0) * 0.012 * uWarp;
  uv.y += sin(uv.x * 9.0 + uTime * 17.0) * 0.006 * uWarp;
  vec4 c = texture2D(map, uv);
  gl_FragColor = vec4(c.rgb, c.a * uOpacity);
  #include <colorspace_fragment>
}`,yh=class{constructor(e){this.mat=new wa({uniforms:{map:{value:null},uTime:{value:0},uWarp:{value:0},uOpacity:{value:0}},vertexShader:_h,fragmentShader:vh,transparent:!0,depthTest:!1,depthWrite:!1}),this.mesh=new Ci(new fa(1,1),this.mat),this.mesh.visible=!1,this.mesh.renderOrder=-1,e.add(this.mesh),this.tex={};let t=new to;for(let e of Um.variants)t.load(`./assets/fx/${e}.webp`,t=>{t.colorSpace=Ve,this.tex[e]=t});this.cur=null}play(e){let t=this.tex[e];if(!t)return;let n=gh[e],r=Math.random()<.5?-1:1;this.cur={st:n,t:0,ratio:t.image.width/t.image.height,flip:r,tilt:(Math.random()-.5)*.3,x0:(Math.random()-.5)*.25,dx:n.drift[0]*r*(.6+Math.random()*.8),dy:n.drift[1]*(.6+Math.random()*.8),stretch:.92+Math.random()*.2},this.mat.uniforms.map.value=t,this.mat.uniforms.uWarp.value=n.warp,this.mesh.visible=!0}update(e){let t=this.cur;if(!t)return;t.t+=e;let n=t.t/Um.duration;if(n>=1){this.cur=null,this.mesh.visible=!1;return}let r=t.st,i=1-(1-n)**3,a=r.start+(r.end-r.start)*i,o=n<.05?n/.05:n>.68?1-(n-.68)/.32:1,s=.018*(1-n)+(r.shake??0),c=t.x0*(1-i)+t.dx*i+(Math.random()-.5)*s,l=.05+t.dy*i+(Math.random()-.5)*s,u=t.tilt*i+Math.sin(t.t*9)*.05;r.sway&&(u+=Math.sin(t.t*13)*r.sway),r.hop&&(l+=Math.abs(Math.sin(n*Math.PI*3.5))*r.hop*(1-n)),r.scuttle&&(c+=Math.sin(t.t*38)*r.scuttle),this.mesh.position.set(c,l,0),this.mesh.rotation.z=u,this.mesh.scale.set(a*t.ratio*t.stretch*t.flip,a,1),this.mat.uniforms.uTime.value=t.t,this.mat.uniforms.uOpacity.value=Math.max(0,o)}},bh=16,xh=0xeef3ff,Sh=class{constructor(e,t,n=9){this.group=e,this.sources=t.map(e=>({l:e,level:1,d:0,power:e.power})),this.order=this.sources.slice(),this.lights=[],this.setSize(n)}setSize(e){let t=Math.min(e,this.sources.length);for(;this.lights.length>t;)this.group.remove(this.lights.pop());for(;this.lights.length<t;){let e=new bo(xh,0,14,1.7);this.group.add(e),this.lights.push(e)}}sourceFor(e){return this.sources.find(t=>t.l===e)??null}ambientAt(e,t){let n=0;for(let r of this.lights){let i=r.position.x-e,a=r.position.y-1.5,o=r.position.z-t;n+=r.intensity/(i*i+a*a+o*o+1)}return Math.min(1.5,n*.38)}update(e,t){for(let n of this.sources)n.d=Math.hypot(n.l.x-e,n.l.z-t);this.order.sort((e,t)=>e.d-t.d);let n=this.lights.length,r=this.order[n]?.d??1/0;for(let e=0;e<n;e++){let t=this.order[e],n=Math.min(1,Math.max(0,(r-t.d)/6)),i=this.lights[e];i.position.set(t.l.x,t.l.y-.25,t.l.z),i.intensity=t.power*bh*t.level*n;let a=t.l.color??xh;i.userData.color!==a&&(i.userData.color=a,i.color.setHex(a))}}},Ch=.06,wh=.5,Th=class{constructor(e,t){this.w=e.w,this.d=e.d;let n=e.w*e.d;this.open=new Uint8Array(n);for(let t=0;t<n;t++)this.open[t]=uf[e.type[t]].sight||e.type[t]===K.CURTAIN?1:0;this.seen=new Uint32Array(n),this.stamp=0,this.chunks=t,this.chunkSeen=new Uint32Array(t.length),this.all=!1,this.indexChunks()}indexChunks(){let{w:e,d:t,chunks:n}=this,r=n=>[Math.max(0,Math.floor(n.minX)-1),Math.min(e-1,Math.floor(n.maxX)+1),Math.max(0,Math.floor(n.minZ)-1),Math.min(t-1,Math.floor(n.maxZ)+1)],i=new Uint32Array(e*t+1);for(let t of n){let[n,a,o,s]=r(t);for(let t=o;t<=s;t++)for(let r=n;r<=a;r++)i[t*e+r+1]++}for(let n=0;n<e*t;n++)i[n+1]+=i[n];let a=new Uint16Array(i[e*t]),o=i.slice(0,e*t);n.forEach((t,n)=>{let[i,s,c,l]=r(t);for(let t=c;t<=l;t++)for(let r=i;r<=s;r++)a[o[t*e+r]++]=n}),this.start=i,this.list=a}update(e,t,n,r,i,a,o){let s=Math.floor(e),c=Math.floor(t);if(this.stamp++,this.all=s<0||c<0||s>=this.w||c>=this.d||!this.open[c*this.w+s],!this.all){let s=Eh(r,i,a),c=Math.ceil(2*s*o/wh)+1;for(let r=0;r<c;r++){let i=n-s+2*s*r/(c-1);this.cast(e,t,-Math.sin(i),-Math.cos(i),o)}}for(let e=0;e<this.chunks.length;e++){let t=this.all||this.chunkSeen[e]===this.stamp;for(let n of this.chunks[e].meshes)n.visible=t}}near(e,t){if(this.all)return!0;let n=Math.floor(e),r=Math.floor(t);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=n+t,a=r+e;if(!(i<0||a<0||i>=this.w||a>=this.d)&&this.seen[a*this.w+i]===this.stamp)return!0}return!1}cast(e,t,n,r,i){let{w:a,d:o,open:s}=this,c=Math.floor(e),l=Math.floor(t),u=n>0?1:-1,d=r>0?1:-1,f=n===0?1/0:Math.abs(1/n),p=r===0?1/0:Math.abs(1/r),m=n===0?1/0:(n>0?c+1-e:e-c)*f,h=r===0?1/0:(r>0?l+1-t:t-l)*p;for(;;){let e=l*a+c;if(this.seen[e]!==this.stamp&&this.mark(e),!s[e])return;let t;if(m<h?(t=m,m+=f,c+=u):(t=h,h+=p,l+=d),t>i||c<0||l<0||c>=a||l>=o)return}}mark(e){this.seen[e]=this.stamp;for(let t=this.start[e];t<this.start[e+1];t++)this.chunkSeen[this.list[t]]=this.stamp}};function Eh(e,t,n){let r=Math.tan(t/2),i=r*n,a=Math.cos(e),o=Math.sin(e),s=0;for(let e of[-r,r]){let t=a-e*o;if(t<=.02)return Math.PI;s=Math.max(s,Math.atan2(i,t))}return Math.min(Math.PI,s+Ch)}var Dh=2.3,Oh=.45;function kh(e){let t=Math.round(Math.sin(e.face)),n=Math.round(Math.cos(e.face));return{fx:t,fz:n,rx:n,rz:-t}}var Ah=class{constructor(e,t,n){this.group=new kn,this.items=[],this.list=(e.layout.booths??[]).map(e=>this.make(e,t,n))}make(e,t,n){let{fx:r,fz:i,rx:a,rz:o}=kh(e),[,,s,c]=e.curtain,l=Math.abs(a)*s+Math.abs(o)*c;Mh(n,e,t,l);let u=e.x-r*.46-l/2*a,d=e.z-i*.46-l/2*o,f=new kn;f.position.set(u,0,d),f.rotation.y=e.face;let p=t.curtain.map.clone();p.needsUpdate=!0,p.repeat.set(l/.9,1.9999999999999998);let m=new fa(l,1.7999999999999998);m.translate(l/2,1.4,0);let h=new Ci(m,new Ea({map:p,roughness:1}));h.castShadow=h.receiveShadow=!0,f.add(h),this.group.add(f);let[g,_,v,y]=e.curtain;return this.items.push({minX:g,minZ:_,maxX:g+v,maxZ:_+y,meshes:[f]}),{booth:e,cloth:h,t:0,open:!1}}update(e,t){for(let n of this.list){if(n.open||=jh(t,n.booth.id),!n.open||n.t>=1)continue;n.t=Math.min(1,n.t+e/Oh);let r=1-(1-n.t)**3;n.cloth.scale.x=1-.84*r}}};function jh(e,t){for(let n of e.moments??[])if(n.state?.booth?.id===t&&n.state.open)return!0;return!1}function Mh(e,t,n,r){let{fx:i,fz:a}=kh(t),[o,s,c,l]=t.r,u=Math.abs(i)*c+Math.abs(a)*l,d={x:o+c/2,z:s+l/2,rot:t.face},f=-u/2;J(e,d,q,n.frame,0,1.25,f+.02,.66,1.46,.03),J(e,d,q,n.tint(9345699,.06,.7),0,1.25,f+.04,.6,1.4,.01),J(e,d,q,n.chrome,r/2-.05,1.75,-.2,.04,.04,.12),J(e,d,q,n.clothes[(o+s)%n.clothes.length],r/2-.08,1.42,-.2,.04,.6,.36),J(e,d,Cf,n.tint(2831426,.95),-r/2+.3,.42,f+.35,.34,.06,.34),J(e,d,Cf,n.metalDark,-r/2+.3,.2,f+.35,.05,.4,.05);let p=u/2+.5;J(e,d,q,n.wall,0,2.32,p,r,.04,1);for(let t of[-1,1])J(e,d,q,n.wall,t*(r/2-.02),Dh/2,p,.04,Dh,1);J(e,d,q,n.metalDark,0,2.28,p-.46,r,.03,.03)}var Nh=`#c6aa92`,Ph=[{hair:`#1f2124`,shirt:`#6e8197`,trim:`#55657a`,pants:`#34373c`,shoes:`#17191c`,short:!0},{hair:`#5c5f64`,shirt:`#4b5560`,trim:`#dfe1e4`,pants:`#2a2d32`,shoes:`#1b1c1f`,bun:!0,scale:.95}],Fh=.11,Ih=new Map;function Lh(e,t=.85,n=0){let r=`${e}:${t}:${n}`;if(!Ih.has(r)){let i=new Ea({color:e,roughness:t,flatShading:!0});n&&i.emissive.set(e).multiplyScalar(n),Ih.set(r,i)}return Ih.get(r)}function Rh(e,t,n,r=6){let i=new ea(t,n,e,r,1);return i.translate(0,-e/2,0),i}var zh=(e,t=8,n=6)=>new pa(e,t,n),Bh=(e,t,n)=>new Qi(e,t,n);function Vh(e,t,n,r){let i=new da(e.map(([e,t])=>new z(e,t)),t);return i.scale(n,1,r),i}var Hh=[[0,-.06],[.14,-.06],[.15,.1],[.165,.28],[.178,.4],[.168,.48],[.11,.535],[.06,.56],[0,.56]],Uh=[[0,-.2],[.1,-.19],[.155,-.1],[.15,.02],[0,.03]];function Wh(e,t,n){let r=t===`l`?1:-1,i=`${t}Wrist`;e.push(G(i,Bh(.034,.09,.08),n,{y:-.05})),[.066,.076,.071,.057].forEach((t,a)=>{e.push(G(i,Rh(t,.0118,.0098,5),n,{y:-.093,z:-.029+a*.0195,rz:-r*.28}))}),e.push(G(i,Rh(.058,.0135,.011,5),n,{x:-r*.01,y:-.03,z:.04,rx:-.65,rz:-r*.3}))}function Gh(e,t,n,r,i){let a=`${t}Shoulder`,o=`${t}Elbow`;e.push(G(a,zh(.054),i,{y:-.018})),n.short?(e.push(G(a,Rh(.15,.062,.056,6),i)),e.push(G(a,Rh(ed.upperArm,.043,.037,6),r)),e.push(G(o,zh(.036),r)),e.push(G(o,Rh(ed.foreArm,.037,.03,6),r))):(e.push(G(a,Rh(ed.upperArm+.02,.06,.05,6),i)),e.push(G(o,zh(.045),i)),e.push(G(o,Rh(ed.foreArm-.03,.05,.044,6),i)),e.push(G(o,Rh(ed.foreArm,.034,.03,6),r))),Wh(e,t,r)}function Kh(e,t,n,r){e.push(G(`${t}Hip`,Rh(ed.thigh,.088,.066,7),n)),e.push(G(`${t}Knee`,zh(.064,7,4),n)),e.push(G(`${t}Knee`,Rh(ed.shin,.065,.054,7),n));let i=Bh(.105,.075,.26);i.translate(0,-.035,.06),e.push(G(`${t}Ankle`,i,r))}function qh(e,t,n){let r=zh(.1,10,8);r.scale(.86,1.1,.95),e.push(G(`head`,r,n,{y:Fh}));for(let t of[-1,1]){e.push(G(`head`,Bh(.018,.038,.028),n,{x:t*.087,y:.105}));let r=zh(.015,6,4);r.scale(1,.75,.45),e.push(G(`head`,r,Lh(`#e6e8ea`,.5),{x:t*.034,y:.122,z:.084})),e.push(G(`head`,zh(.0075,5,3),Lh(`#17191c`,.4),{x:t*.034,y:.122,z:.09}))}let i=new ta(.019,.042,4);i.rotateX(Math.PI/2),e.push(G(`head`,i,n,{y:.098,z:.093}));let a=Lh(t.hair,.9),o=new pa(.111,10,6,0,Math.PI*2,0,Math.PI*(t.bun?.56:.53));o.scale(.95,1.12,1.05),o.rotateX(-.6),e.push(G(`head`,o,a,{y:.132,z:-.02})),t.bun&&e.push(G(`head`,zh(.044),a,{y:.16,z:-.1}))}function Jh(e){let t=Lh(Nh,.7,.14),n=Lh(e.shirt),r=Lh(e.trim,.8),i=Lh(e.pants),a=[G(`hips`,Vh(Uh,8,1.16,.74),i),G(`hips`,Rh(.05,.172,.172,8),Lh(`#202226`,.6),{y:.03,sz:.74}),G(`spine`,Vh(Hh,8,1.24,.66),n),G(`spine`,Bh(.06,.03,.006),Lh(`#e6e8ea`,.5),{x:.08,y:.37,z:.112}),G(`neck`,Rh(.11,.05,.056,7),t,{y:.09}),G(`spine`,new ha(.06,.016,4,8),r,{y:.548,rx:Math.PI/2,sx:1.12,sy:.85})];return qh(a,e,t),Gh(a,`l`,e,t,n),Gh(a,`r`,e,t,n),Kh(a,`l`,i,Lh(e.shoes,.6)),Kh(a,`r`,i,Lh(e.shoes,.6)),a}function Yh(e,t){let n=new kn,r=Lh(e.hair,.9);for(let e of[-1,1]){let i=new Ci(Bh(.034,.008,.008),r);i.position.set(e*.034,Fh+(t?.044:.036),.09),i.rotation.z=t?-e*.4:0,n.add(i)}let i=t?zh(.02,6,4):Bh(.036,.006,.006);t&&i.scale(.9,1.35,.35);let a=new Ci(i,Lh(t?`#231a1d`:`#4b3a3d`,.6));return a.position.set(0,.063,t?.087:.091),n.add(a),n.visible=!1,n}var Xh=new Tr(new B(0,.95,0),1.35);function Zh(e){let t=Ph[e%Ph.length],n=new kn,{joints:r,list:i}=pd(n);n.updateMatrixWorld(!0);let a=new Bi(i),o=Object.fromEntries(i.map((e,t)=>[e.name,t])),s=new Map;for(let e of Jh(t))s.has(e.mat)||s.set(e.mat,[]),s.get(e.mat).push(e);for(let[e,t]of s){let i=new Fi(Kd(t,r,o,!1),e);i.castShadow=i.receiveShadow=!0,i.boundingSphere=Xh.clone(),n.add(i),i.bind(a)}n.scale.setScalar(t.scale??1);let c=Yh(t,!1),l=Yh(t,!0);return r.head.add(c,l),{root:n,joints:r,setFace(e){let t=e===`staffScared`;l.visible=t,c.visible=!t}}}var Qh=class{constructor(){this.group=new kn,this.people=[],this.target=ud()}person(e){if(!this.people[e]){let t=Zh(e);this.group.add(t.root),this.people[e]={m:t,cur:ud(),phase:e*1.7,scaredT:0},dd(od.rest,this.people[e].cur)}return this.people[e]}update(e,t,n){let r=t.staff??[];for(let e=0;e<this.people.length;e++)this.people[e].m.root.visible=!1;r.forEach((t,r)=>{let i=this.person(r),{m:a}=i;a.root.visible=!n||n.near(t.x,t.z),a.root.position.set(t.x,0,t.z),a.root.rotation.y=t.heading;let o=this.target;t.scared?(i.scaredT+=e,dd(od.scared,o),o.spine[1]+=Math.sin(i.scaredT*31)*.03*Math.max(0,1-i.scaredT),a.setFace(`staffScared`)):t.speed>0?(i.phase+=t.speed/.75*Math.PI*e,cd(i.phase,o),a.setFace(`blank`)):(dd(od.rest,o),a.setFace(`blank`));let s=1-Math.exp(-e*(t.scared?18:10));for(let e of rd){let t=i.cur[e],n=o[e];t[0]+=(n[0]-t[0])*s,t[1]+=(n[1]-t[1])*s,t[2]+=(n[2]-t[2])*s}md(a.joints,i.cur)})}},$h=22,eg=.07,tg=1.55,ng=e=>e*e*(3-2*e),rg={y:2.05,shotY:1.6,lookY:1.45,ahead:.05,turnIn:.45,push:.28},ig=new B,ag=new B,og=class{constructor(){this.bob=0,this.t=0,this.shake=0,this.eye=Dm.eye,this.air=0,this.nod=0,this.motion=1,this.weight=0,this.lookYaw=0,this.lookPitch=0,this.roll=0,this.sag=0,this.outroT=0,this.flight=null,this.cinematic=!1}addShake(e){this.shake=Math.min(1,this.shake+e)}update(e,t,n,r){if(this.cinematic=this.fly(e,t,n,r),this.cinematic)return null;let i=this.motion,a=Math.min(1,t.speed/6);this.t+=n,this.bob+=n*(t.speed>4?12.5:8.5)*Math.min(1,t.speed/2.5),this.shake=Math.max(0,this.shake-n*2.5),this.stepEye(t,n);let o=this.stepTakeover(t,n,r),s=this.shake*this.shake*.06*i;e.position.set(t.x+(Math.random()-.5)*s,this.eye-this.sag+Math.sin(this.bob*2)*.028*a*i+(Math.random()-.5)*s,t.z+(Math.random()-.5)*s);let c=(.0016+.0042*!!t.sprint)*i,l=this.t,u=(Math.sin(l*1.3)+.5*Math.sin(l*2.9+1.3))*c,d=(Math.sin(l*.9+2.1)+.5*Math.sin(l*2.3))*c,f=ng(this.weight),p=t.yaw+Ql(this.lookYaw-t.yaw)*f,m=t.pitch+(this.lookPitch-t.pitch)*f-this.nod;return e.rotation.set(m+u,p+d,Math.sin(this.bob)*.006*a*i+this.roll),o}fly(e,t,n,r){let i=r.state===`outro`||r.state===`lost`&&r.endReason===`time`?r.outro:null;if(!i?.fly)return this.flight=null,!1;this.flight?.o!==i&&(this.flight=sg(i,t,this.eye));let a=this.flight;a.t+=n;let o=Math.min(1,a.t/i.fly),s=ng(o);a.curve.getPointAt(s,ig);let c=a.y0+(rg.y-a.y0)*ng(Math.min(1,o*4))-(rg.y-rg.shotY)*ng(Math.max(0,o*3-2));a.curve.getPointAt(Math.min(1,s+rg.ahead),ag);let l=ng(Math.max(0,o*3-2)),u=ag.x+(i.shot.lookX-ag.x)*l,d=ag.z+(i.shot.lookZ-ag.z)*l,f=c+(rg.lookY-c)*l,p=ig.x,m=ig.z;if(o>=1){let e=Math.min(1,(a.t-i.fly)/Rm.outroTime),t=cg(r,i);u=t.x,d=t.z,f=rg.lookY,p=i.shot.x+(u-i.shot.x)*rg.push*ng(e),m=i.shot.z+(d-i.shot.z)*rg.push*ng(e)}let h=Math.atan2(-(u-p),-(d-m)),g=Math.atan2(f-c,Math.max(.3,Math.hypot(u-p,d-m))),_=ng(Math.min(1,a.t/rg.turnIn));h=a.yaw0+Ql(h-a.yaw0)*_;let v=Ql(h-a.lastYaw)/Math.max(n,.001);return a.lastYaw=h,a.roll+=(Math.max(-.06,Math.min(.06,-v*.02))-a.roll)*Math.min(1,n*4),e.position.set(p,c,m),e.rotation.set(a.pitch0+(g-a.pitch0)*_,h,a.roll*this.motion),!0}stepEye(e,t){let n=e.eye??Dm.eye;this.eye+=(n-this.eye)*(1-Math.exp(-t*$h));let r=e.air??0;this.air>0&&r===0&&(this.nod=eg*this.motion),this.air=r,this.nod=Math.max(0,this.nod-t*.45)}stepTakeover(e,t,n){let r=n.player,i=r.grab&&r.grab.phase!==`escape`?r.grab:null,a=0;if(this.roll+=(0-this.roll)*Math.min(1,t*4),i)a=1,this.faceGrabber(e,t,n,i);else if(n.state===`outro`&&n.staff?.length){this.outroT+=t,a=Math.min(1,this.outroT/2.5);let r=0,i=0;for(let e of n.staff)r+=e.x/n.staff.length,i+=e.z/n.staff.length;this.lookYaw=Math.atan2(-(r-e.x),-(i-e.z)),this.lookPitch=-.04}else this.outroT=0;i||(this.sag=Math.max(0,this.sag-t*.6));let o=a>this.weight?i?7:1:2.2;return this.weight+=Math.sign(a-this.weight)*Math.min(Math.abs(a-this.weight),o*t),r.grab}faceGrabber(e,t,n,r){let i=n.runners[r.id],a=tg*(i.size??1)*(i.kind===`boss`?1.15:1),o=i.x-e.x,s=i.z-e.z;this.lookYaw=Math.atan2(-o,-s),this.lookPitch=Math.atan2(a-this.eye,Math.max(.3,Math.hypot(o,s)));let c=this.motion;if(r.phase===`shove`)r.t<t*1.5&&this.addShake(1),this.roll=Math.sin(r.t*18)*.08*(1-r.t/.6)*c;else if(r.phase===`struggle`)this.shake=Math.max(this.shake,(.25+r.meter*.35)*c),this.roll=Math.sin(this.t*7)*.025*c;else if(r.phase===`dead`){let e=Math.min(1,r.t/1.2);this.sag=e*.55,this.roll=e*.5*c,this.lookPitch-=e*.35}}};function sg(e,t,n){let r=e.path.map(e=>({x:e.x,z:e.z}));for(let e=0;e<2;e++)r=r.map((e,t)=>t===0||t===r.length-1?e:{x:e.x*.5+(r[t-1].x+r[t+1].x)*.25,z:e.z*.5+(r[t-1].z+r[t+1].z)*.25});let i=new ua(r.map(e=>new B(e.x,0,e.z)),!1,`centripetal`);return i.arcLengthDivisions=Math.max(200,r.length*6),{o:e,curve:i,t:0,y0:n,yaw0:t.yaw,pitch0:t.pitch,lastYaw:t.yaw,roll:0}}function cg(e,t){let n=e.staff;if(!n?.length)return{x:t.shot.lookX,z:t.shot.lookZ};let r=0,i=0;for(let e of n)r+=e.x/n.length,i+=e.z/n.length;return{x:r,z:i}}var lg=.55,ug=[`ghost`,`kuyang`,`pocong`,`cracked`,`crawler`],dg=class{constructor(e,t){this.tex=t,this.mat=new Wr({transparent:!0,depthWrite:!1,opacity:0}),this.sprite=new ii(this.mat),this.sprite.visible=!1,this.sprite.renderOrder=2,e.add(this.sprite),this.id=-1,this.count=0,this.out=0,this.t=0}update(e,t,n,r){if(!n){this.sprite.visible=!1,this.id=-1;return}let i=t.runners[n.id];this.id!==n.id&&this.start(n.id);let a=this.mat.map;if(!a)return;this.t+=e;let o=(i.size??1)*(i.kind===`boss`?1.15:1),s=fg.set(i.x+Math.sin(i.heading)*.11*o,1.5*o,i.z+Math.cos(i.heading)*.11*o),c,l,u;if(n.phase===`dead`){let e=Math.min(1,n.t/.8);c=e,l=.35+e*.9,u=.6+e*.4}else if(n.phase===`escape`)c=0,l=Math.max(0,.3*(1-n.t/.35)),u=Math.max(0,.5*(1-n.t/.35));else{let e=n.phase===`shove`?.2:1-(n.progress??.5);c=e*lg,l=.22+e*.2+Math.sin(this.t*5)*.02,u=.3+e*.3+Math.sin(this.t*3.1)*.06}this.out+=(c-this.out)*Math.min(1,e*(n.phase===`dead`?10:4)),pg.copy(r.position).sub(s);let d=pg.length();pg.multiplyScalar(1/(d||1));let f=n.phase===`dead`?this.out*Math.max(0,d-.12):this.out;this.sprite.position.copy(s).addScaledVector(pg,f),this.sprite.position.y+=Math.sin(this.t*2.3)*.02;let p=a.image?a.image.width/a.image.height:1;this.sprite.scale.set(l*p,l,1),this.mat.opacity=Math.max(0,Math.min(1,u)),this.mat.rotation=Math.sin(this.t*1.7)*.15,this.sprite.visible=l>.01}start(e){this.id=e,this.t=0,this.out=0;let t=ug[this.count++%ug.length];this.mat.map=this.tex[t]??Object.values(this.tex)[0]??null,this.mat.needsUpdate=!0}},fg=new B,pg=new B,mg={color:0xbcd2ff,power:.55,y:2.45,inset:1.2},hg={power:1.25,wave:22,ramp:.45,spotAt:1.1,spot:70};function gg(e){let t=[],n=new Uint8Array(e.w*e.d);for(let r=0;r<e.d;r++)for(let i=0;i<e.w;i++){let a=r*e.w+i;if(n[a]||e.type[a]!==K.EXIT)continue;let o=r+1<e.d&&e.type[a+e.w]===K.EXIT,s=0;for(;;){let t=o?i:i+s,a=o?r+s:r;if(t>=e.w||a>=e.d||e.type[a*e.w+t]!==K.EXIT)break;n[a*e.w+t]=1,s++}let c=o?i+.5:i+s/2,l=o?r+s/2:r+.5,[u,d]=_g(e,i,r,o);t.push({x:c+u*mg.inset,z:l+d*mg.inset,y:mg.y,power:mg.power,len:.5,color:mg.color,flicker:!0,emergency:!0})}return t}function _g(e,t,n,r){let i=(t,n)=>t>=0&&n>=0&&t<e.w&&n<e.d&&uf[e.type[n*e.w+t]].walk;return r?i(t-1,n)?[-1,0]:[1,0]:i(t,n-1)?[0,-1]:[0,1]}var vg=class{constructor(e,t,n,r){this.pool=n,this.hemi=r,this.baseHemi=r.intensity,this.evil=!!t.def.evil,this.finaleT=-1,r.intensity=this.baseHemi*(this.evil?.32:1),t.def.finale&&this.makeSpot(e)}makeSpot(e){let t=new vo(0xf3f6ff,0,16,.3,.45,1.1);e.add(t,t.target);let n=new Ci(new ea(.12,1.25,1,20,1,!0),new di({color:0xdfe8ff,transparent:!0,opacity:0,depthWrite:!1,side:2}));n.visible=!1,e.add(n),this.spot={spot:t,cone:n}}update(e,t,n,r){if(t.state!==`finale`)return;this.finaleT<0&&(this.finaleT=0),this.finaleT+=e;let i=this.finaleT;for(let e of this.pool.sources){let t=Math.hypot(e.l.x-n.x,e.l.z-n.z)/hg.wave,r=Math.min(1,Math.max(0,(i-t)/hg.ramp));e.power=e.l.power+(Math.max(e.l.power,hg.power)-e.l.power)*r,e.level=1}this.hemi.intensity=this.baseHemi*(1+Math.min(1,i/1.5)),this.spot&&this.stepSpot(i,n,r)}stepSpot(e,t,n){let{spot:r,cone:i}=this.spot,a=Math.min(1,Math.max(0,(e-hg.spotAt)/.25));r.position.set(t.x,n-.15,t.z),r.target.position.set(t.x,0,t.z),r.intensity=hg.spot*a,i.visible=a>0,i.position.set(t.x,(n-.15)/2,t.z),i.scale.set(1,n-.15,1),i.material.opacity=.07*a}},yg=4.2,bg=.55,xg=.6,Sg=class{constructor(e,t,n){this.group=e,this.mats=t,this.g=n.g,this.act=null}trigger(e,t){if(this.act)return;let n=hp(this.mats),r=Cg(this.mats);this.group.add(n,r.pivot);let i=e.x-t.x,a=e.z-t.z,o=Math.hypot(i,a)||1,s=-a/o,c=i/o;this.clear(e.x,e.z,s,c)||(s=-s,c=-c),this.act={robot:n,sign:r,t:0,x0:e.x+s*yg,z0:e.z+c*yg,x1:e.x,z1:e.z,dx:-s,dz:-c},this.act.heading=Math.atan2(-s,-c),this.place(0)}clear(e,t,n,r){for(let i=1;i<=yg;i++)if(!this.g.walkP[xf(this.g,e+n*i,t+r*i)])return!1;return!0}place(e){let t=this.act,n=t.x0+(t.x1-t.x0)*e,r=t.z0+(t.z1-t.z0)*e;t.robot.position.set(n,0,r),t.robot.rotation.set(0,t.heading,0),t.sign.pivot.position.set(n+t.dx*.62,0,r+t.dz*.62),t.sign.pivot.rotation.set(0,t.heading,0)}update(e,t){let n=this.act;if(!n)return;n.t+=e;let r=n.t;if(r<bg){this.place((r/bg)**1.3);return}let i=r-bg;n.robot.rotation.set(Math.max(0,.12-i*.6)*Math.sin(i*30),n.heading+Math.min(.4,i*2.6),0);let a=Math.min(1,i/.32);if(n.sign.pivot.position.set(n.x1+n.dx*(.62+a*.55),0,n.z1+n.dz*(.62+a*.55)),n.sign.pivot.rotation.set(a*a*(Math.PI/2)+(a>=1?Math.sin(i*40)*.03*Math.max(0,1-i):0),n.heading,0,`YXZ`),i>4&&i<5.5){let e=(i-4)/1.5;n.robot.position.set(n.x1-n.dx*e*1.1,0,n.z1-n.dz*e*1.1)}this.nudge(t)}nudge(e){let t=this.act.robot.position,n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);i>0&&i<xg&&(t.x=e.x+n/i*xg,t.z=e.z+r/i*xg)}};function Cg(e){let t=new Id({chunk:0});xp.wetSign(t,{type:`wetSign`,x:0,z:-.2,rot:0},e);let n=new kn;for(let e of t.build().children)n.add(e);return{pivot:n}}var wg={low:{pixelRatio:1,lights:4,shadow:0,fogFar:46,far:54,aniso:2},medium:{pixelRatio:1.35,lights:6,shadow:512,fogFar:58,far:72,aniso:4},high:{pixelRatio:1.75,lights:9,shadow:1024,fogFar:68,far:90,aniso:8}},Tg=[{level:`high`,scale:1},{level:`medium`,scale:1},{level:`low`,scale:1},{level:`low`,scale:.82},{level:`low`,scale:.68}];function Eg({touch:e,memory:t,cores:n}){return e?t&&t<=4||n&&n<=4?`low`:`medium`:`high`}function Dg(e){return Math.max(0,Tg.findIndex(t=>t.level===e))}var Og=72*Math.PI/180,kg=.45,Ag=new H,jg=class{constructor(e){let t=new Yl({antialias:!0,powerPreference:`high-performance`});t.outputColorSpace=Ve,t.toneMapping=7,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.autoClear=!1,e.appendChild(t.domElement),this.renderer=t,this.canvas=t.domElement,this.scene=new zn,this.scene.background=new In(724240),this.scene.fog=new Rn(724240,16,68),this.camera=new go(jt.radToDeg(Og),1,.1,90),this.camera.rotation.order=`YXZ`,this.scene.add(this.camera),this.hemi=new ro(0xb9c4cf,2500908,kg),this.scene.add(this.hemi),this.tex=Mu(),this.surfaces=Object.values(this.tex).filter(e=>e?.isTexture&&e.wrapS===1e3),this.maxAniso=t.capabilities.getMaxAnisotropy();for(let e of this.surfaces)e.anisotropy=Math.min(wg.high.aniso,this.maxAniso);this.mats=Lu(this.tex),Sd(this.tex),this.flash=this.makeFlashlight(),this.viewmodel=new hh,this.jumpscare=new yh(this.viewmodel.scene),this.rig=new og,this.grabFx=new dg(this.scene,this.jumpscare.tex),this.world=null,this.sight={frustum:new Wi,vis:null},this.quality=wg.high,this.scale=1,this.touch=!1,this.resize(),window.addEventListener(`resize`,()=>this.resize())}get cameraMotion(){return this.rig.motion}set cameraMotion(e){this.rig.motion=e}makeFlashlight(){let e=new vo(0xf3f6ff,0,jm.lightRange,.42,.35,1.6);return e.map=this.tex.cookie,e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.2,e.shadow.camera.far=jm.lightRange,e.shadow.bias=-4e-4,e.shadow.normalBias=.03,e.position.set(.22,-.2,.05),e.target.position.set(0,0,-9),this.camera.add(e,e.target),e}setQuality(e,t=1){let n=wg[e]??wg.high;if(n===this.quality&&t===this.scale)return;this.quality=n,this.scale=t;let r=this.flash;r.castShadow=n.shadow>0,n.shadow&&r.shadow.mapSize.x!==n.shadow&&(r.shadow.mapSize.set(n.shadow,n.shadow),r.shadow.map?.dispose(),r.shadow.map=null),this.scene.fog.far=n.fogFar,this.camera.far=n.far;let i=Math.max(1,Math.min(n.aniso,this.maxAniso));for(let e of this.surfaces)e.anisotropy!==i&&(e.anisotropy=i,e.needsUpdate=!0);this.world?.pool.setSize(n.lights),this.resize()}setTouch(e){e!==this.touch&&(this.touch=e,this.resize())}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.quality.pixelRatio)*this.scale),this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.viewmodel?.resize(e/t,this.touch?Math.min(e,t):0)}load(e){this.world&&this.unload();let t=new Id,n=new kn,r=e.def.evil?gg(e.g):null,i=Ap(e,t,this.mats,{emergency:r}),a=new eh(e,t),o=new Sh(n,r??e.layout.lights,this.quality.lights),s=new oh(e,this.mats,i.fixtures,o,t),c=new Ah(e,this.mats,t),l=t.build(),u=new Th(e.g,[...l.userData.chunks,...s.items,...c.items]),d=new dm(l.userData.tags,{evil:!!e.def.evil,restless:e=>e.face===`wig`||a.restless(e.pos.x,e.pos.z)}),f=new Qh;this.hemi.intensity=kg;let p=new vg(n,e,o,this.hemi),m=new Sg(n,this.mats,e);n.add(l,a.group,s.group,c.group,f.group),Fu(n),this.scene.add(n),this.world={group:n,cast:a,dyn:s,pool:o,vis:u,booths:c,faces:d,staff:f,lights:p,robot:m},this.sight.vis=u}unload(){this.scene.remove(this.world.group),this.world.group.traverse(e=>{e.isMesh&&e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose()}),this.world=null}addShake(e){this.rig.addShake(e)}render(e,t,n,r,i=[]){let a=this.camera,o=this.rig.update(a,t,n,e);this.grabFx.update(n,e,o,a),this.viewmodel.update(n,t.speed,r,t.flashOn,t.sprint,t.stance),this.jumpscare.update(n);let s=this.flash,c=this.rig.cinematic,l=t.flashOn&&!c?this.viewmodel.lightLevel:0;l&&t.battery<.15&&Math.sin(performance.now()*.05)>.6&&(l=.35),s.intensity=l*48;let u=this.world;if(u){u.vis.update(a.position.x,a.position.z,a.rotation.y,a.rotation.x,Og,a.aspect,a.far),a.updateMatrixWorld(),this.sight.frustum.setFromProjectionMatrix(Ag.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),u.pool.update(a.position.x,a.position.z),this.viewmodel.setLight(u.pool.ambientAt(t.x,t.z),l),u.cast.update(n,e,this.sight),u.faces.update(n,this.sight),u.staff.update(n,e,u.vis);for(let e of i)e.type===`fakeScare`?u.robot.trigger(e,t):e.type===`staffArrive`?u.dyn.liftFor(e.x,e.z):e.type===`bossHit`&&u.cast.bossHit(e);u.robot.update(n,t),u.dyn.update(n,e,this.mats),u.lights.update(n,e,t,uf[e.g.type[xf(e.g,t.x,t.z)]].ceil),u.booths.update(n,e)}let d=this.renderer;d.clear(),d.render(this.scene,a),c||(d.clearDepth(),d.render(this.viewmodel.scene,this.viewmodel.camera))}},Mg={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Ng=class{constructor(e,{noLock:t=!1}={}){this.canvas=e,this.noLock=t,this.keys=new Set,this.yaw=0,this.pitch=0,this.sensitivity=1,this.invertY=!1,this.edges={flash:!1,interact:!1,jump:!1},this.struggleTouch=!1,this.mouseHeld=!1,this.snap={moveX:0,moveY:0,sprint:!1,flash:!1,interact:!1,jump:!1,crouch:!1,struggle:!1,yaw:0,pitch:0},this.ui={map:!1,clock:!1,objective:!1},this.touchMode=!1,this.stick={x:0,y:0},this.runToggle=!1,this.crouchToggle=!1,this.look={dx:0,dy:0},this.enabled=!1,this.locked=!1,this.onUnlock=null,this.dragging=!1,window.addEventListener(`keydown`,e=>this.key(e,!0)),window.addEventListener(`keyup`,e=>this.key(e,!1)),window.addEventListener(`blur`,()=>{this.keys.clear(),this.mouseHeld=!1,this.struggleTouch=!1}),document.addEventListener(`mousemove`,e=>this.mouse(e)),e.addEventListener(`mousedown`,e=>this.button(e,!0)),window.addEventListener(`mouseup`,e=>this.button(e,!1)),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===e,!this.locked&&this.enabled&&!this.noLock&&this.onUnlock?.()})}lock(){this.noLock||this.touchMode||(this.canvas.requestPointerLock?.({unadjustedMovement:!0}))?.catch?.(()=>this.canvas.requestPointerLock())}unlock(){document.pointerLockElement&&document.exitPointerLock()}setView(e,t){this.yaw=e,this.pitch=t}key(e,t){e.code===`Tab`&&e.preventDefault(),t?this.keys.add(e.code):this.keys.delete(e.code),t&&!e.repeat&&this.enabled&&(e.code===`KeyF`&&(this.edges.flash=!0),(e.code===`KeyM`||e.code===`Tab`)&&(this.ui.map=!0),e.code===`KeyK`&&(this.ui.clock=!0),e.code===`KeyC`&&(this.crouchToggle=!this.crouchToggle),e.code===`Space`&&(this.edges.jump=!0),e.code===`KeyO`&&(this.ui.objective=!0),e.code===`KeyE`&&(this.edges.interact=!0))}button(e,t){e.button===0&&!t&&(this.mouseHeld=!1),this.enabled&&(this.noLock&&(this.dragging=t&&e.button===0),t&&(this.locked||this.noLock)&&(e.button===0&&(this.edges.interact=!0,this.mouseHeld=this.locked),e.button===2&&(this.edges.flash=!0)))}mouse(e){this.enabled&&(this.locked||this.dragging)&&this.turn(e.movementX,e.movementY,.0022)}touchLook(e,t){this.enabled&&this.turn(e,t,.0052)}turn(e,t,n){let r=n*this.sensitivity;this.yaw-=e*r,this.pitch-=t*r*(this.invertY?-1:1),this.pitch=Math.max(-Dm.pitchLimit,Math.min(Dm.pitchLimit,this.pitch)),this.look.dx+=e,this.look.dy+=t}press(e){this.enabled&&(e in this.edges?this.edges[e]=!0:this.ui[e]=!0)}setStruggle(e){this.struggleTouch=e}sample(){let e=0,t=0;if(this.enabled){for(let n of this.keys){let r=Mg[n];r&&(e+=r[0],t+=r[1])}e+=this.stick.x,t+=this.stick.y}let n=this.snap;return n.moveX=Math.max(-1,Math.min(1,e)),n.moveY=Math.max(-1,Math.min(1,t)),n.sprint=this.enabled&&(this.runToggle||this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)),n.flash=this.edges.flash,n.interact=this.edges.interact,n.jump=this.edges.jump,n.crouch=this.enabled&&(this.crouchToggle||this.keys.has(`ControlLeft`)||this.keys.has(`ControlRight`)),n.struggle=this.enabled&&(this.struggleTouch||this.mouseHeld||this.keys.has(`Space`)||this.keys.has(`KeyE`)),n.yaw=this.yaw,n.pitch=this.pitch,this.edges.flash=!1,this.edges.interact=!1,this.edges.jump=!1,n}take(e){let t=this.ui[e];return this.ui[e]=!1,t}frameLook(){let e={dx:this.look.dx,dy:this.look.dy};return this.look.dx=0,this.look.dy=0,e}};function Pg(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Fg(e,t,n=`pink`){let r=new Float32Array(e);if(n===`white`){for(let n=0;n<e;n++)r[n]=(t()*2-1)*.52;return r}if(n===`brown`){let n=0;for(let i=0;i<e;i++)n=(n+.02*(t()*2-1))*.997,r[i]=n*2.12;return r}let i=0,a=0,o=0;for(let n=0;n<e;n++){let e=t()*2-1;i=.99765*i+e*.099046,a=.963*a+e*.2965164,o=.57*o+e*1.0526913,r[n]=(i+a+o+e*.1848)*.176}return r}var Ig=class{constructor(){this.x1=this.x2=this.y1=this.y2=0}set(e,t,n,r=.707,i=0){let a=2*Math.PI*Math.min(n,e*.45)/e,o=Math.cos(a),s=Math.sin(a)/(2*r),c=10**(i/40),l,u,d,f;t===`lowpass`?(u=1-o,l=d=u/2,f=1+s):t===`highpass`?(u=-(1+o),l=d=(1+o)/2,f=1+s):t===`bandpass`?(l=s,u=0,d=-s,f=1+s):(l=1+s*c,u=-2*o,d=1-s*c,f=1+s/c);let p=t===`peak`?1-s/c:1-s;return this.b0=l/f,this.b1=u/f,this.b2=d/f,this.a1=-2*o/f,this.a2=p/f,this}run(e,t=0,n=e.length){let{x1:r,x2:i,y1:a,y2:o}=this;for(let s=t;s<n;s++){let t=e[s],n=this.b0*t+this.b1*r+this.b2*i-this.a1*a-this.a2*o;i=r,r=t,o=a,a=n,e[s]=n}return Object.assign(this,{x1:r,x2:i,y1:a,y2:o}),e}};function Lg(e,t,n,r,i=.707,a=0){return new Ig().set(t,n,r,i,a).run(e)}function Rg(e,t=1){let n=new Float32Array(Math.max(2,e));for(let e=0;e<n.length;e++)n[e]=(.5-.5*Math.cos(2*Math.PI*(e+.5)/n.length))*2*t/n.length;return n}function zg(e,t,n,r,i,a,o){let s=2*Math.PI*i/t,c=Math.exp(-6.908/(a*t)),l=2*c*Math.cos(s),u=-c*c,d=o*Math.sin(s),f=Math.min(e.length,n+r.length+Math.ceil(a*t)),p=0,m=0;for(let t=Math.max(0,n),i=t-n;t<f;t++,i++){let n=l*p+u*m+d*(i<r.length?r[i]:0);m=p,p=n,e[t]+=n}}function Bg(e,t,n,r,{color:i=`pink`,attack:a=.002,decay:o=.05,amp:s=1,filters:c=[]}){let l=Math.ceil((a+o)*t),u=Fg(l,r,i);for(let[e,n,r]of c)Lg(u,t,e,n,r);let d=Math.max(1,Math.round(a*t)),f=Math.log(1e3)/(o*t);for(let t=0;t<l&&n+t<e.length;t++){if(n+t<0)continue;let r=t<d?t/d:Math.exp(-f*(t-d));e[n+t]+=u[t]*r*s}}function Vg(e,t,n,r,{color:i=`pink`,from:a,to:o,q:s=1,attack:c=.01,decay:l=.2,amp:u=1}){let d=Math.ceil((c+l)*t),f=Fg(d,r,i),p=new Ig;for(let e=0;e<d;e+=64)p.set(t,`bandpass`,a*(o/a)**+(e/d),s).run(f,e,Math.min(d,e+64));let m=Math.max(1,Math.round(c*t)),h=Math.log(1e3)/(l*t);for(let t=0;t<d&&n+t<e.length;t++){let r=t<m?t/m:Math.exp(-h*(t-m));n+t>=0&&(e[n+t]+=f[t]*r*u)}}function Hg(e,t,n,r,{thud:i=0,thudLp:a=300,thudDecay:o=.02,modes:s=[],click:c=0,clickFreq:l=1800,contact:u=3e-4}){let d=Rg(Math.round(u*t));for(let[i,a,o]of s)zg(e,t,n+Math.round(r()*.5*t/i),d,i*Y(r,.05),a*Y(r,.2),o*Y(r,.3)*Ug(r));if(i){let s=Math.max(140,a*.5),c=Math.max(s*1.6,a*1.1),l=Rg(Math.round(.5/a*t));for(let a=0;a<4;a++)zg(e,t,n,l,s*(c/s)**((a+r())/4),Math.max(.012,o*(.7+r()*.6)),i*.14*Ug(r))}if(c){let r=Rg(Math.round(25e-5*t)),i=Math.min(l,2800);zg(e,t,n,r,i*.74,.006,c*.25),zg(e,t,n,r,i,.005,c*.35),zg(e,t,n,r,i*1.41,.004,c*.2)}}var Ug=e=>e()<.5?-1:1,Wg=(e,t,n=1,r=1)=>e.map(([e,i,a])=>[e*t,i*n,a*r]),Y=(e,t)=>1+(e()-.5)*t,X=(e,t)=>Math.round(t*e);function Gg(e,t=.9){let n=qg(e);if(n>0)for(let r=0;r<e.length;r++)e[r]*=t/n;return e}function Kg(e,t,n=.01){let r=Math.min(e.length,Math.round(n*t));for(let t=0;t<r;t++)e[e.length-1-t]*=t/r;return e}function qg(e){let t=0;for(let n=0;n<e.length;n++)t=Math.max(t,Math.abs(e[n]));return t}var Jg=class{constructor(){this.ctx=null,this.volume=.8,this.muted=!1}start(){if(this.ctx)return this.ctx.resume();let e=window.AudioContext||window.webkitAudioContext;if(!e)return Promise.resolve();let t;try{t=new e({latencyHint:`balanced`})}catch{t=new e}this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.muted?0:this.volume;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4;let r=t.createBiquadFilter();r.type=`highpass`,r.frequency.value=100,r.Q.value=.7;let i=t.createDynamicsCompressor();return i.threshold.value=-3,i.knee.value=0,i.ratio.value=20,i.attack.value=.001,i.release.value=.1,this.master.connect(r).connect(n).connect(i).connect(t.destination),this.reverb=t.createConvolver(),this.reverb.buffer=this.impulse(1.6,3),this.wet=t.createGain(),this.wet.gain.value=.2,this.reverb.connect(this.wet).connect(this.master),this.noiseBufs={white:this.makeNoise(2,`white`),pink:this.makeNoise(2,`pink`),brown:this.makeNoise(2,`brown`)},t.resume()}get ready(){return!!this.ctx&&this.ctx.state===`running`}get now(){return this.ctx.currentTime}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=this.muted?0:e)}setMuted(e){this.muted=e,this.setVolume(this.volume)}makeNoise(e,t){let n=Fg(this.ctx.sampleRate*e,Pg(t.length*977),t);for(let e=0;e<n.length;e++)n[e]*=1.9;return this.buffer(n)}buffer(e){let t=this.ctx.createBuffer(1,e.length,this.ctx.sampleRate);return t.copyToChannel(e,0),t}play(e,t,{at:n=0,rate:r=1,gain:i=1}={}){let a=this.ctx,o=this.now+n,s=a.createBufferSource();s.buffer=e,s.playbackRate.value=r;let c=a.createGain();c.gain.value=i,s.connect(c).connect(t),s.start(o)}impulse(e,t){let n=this.ctx,r=n.sampleRate*e,i=n.createBuffer(2,r,n.sampleRate);for(let e=0;e<2;e++){let n=i.getChannelData(e);for(let e=0;e<r;e++)n[e]=(Math.random()*2-1)*(1-e/r)**t}return i}listener(e,t,n,r,i,a){let o=this.ctx.listener;if(o.positionX){let s=this.now;o.positionX.setValueAtTime(e,s),o.positionY.setValueAtTime(t,s),o.positionZ.setValueAtTime(n,s),o.forwardX.setValueAtTime(r,s),o.forwardY.setValueAtTime(i,s),o.forwardZ.setValueAtTime(a,s),o.upX.setValueAtTime(0,s),o.upY.setValueAtTime(1,s),o.upZ.setValueAtTime(0,s)}else o.setPosition(e,t,n),o.setOrientation(r,i,a,0,1,0)}panner(e,t,n,{send:r=.5,ref:i=2,rolloff:a=1.1,model:o=`HRTF`}={}){let s=this.ctx.createPanner();if(s.panningModel=o,s.distanceModel=`inverse`,s.refDistance=i,s.rolloffFactor=a,s.maxDistance=80,this.place(s,e,t,n),s.connect(this.master),r>0){let e=this.ctx.createGain();e.gain.value=r,s.connect(e).connect(this.reverb)}return s}place(e,t,n,r){e.positionX?(e.positionX.value=t,e.positionY.value=n,e.positionZ.value=r):e.setPosition(t,n,r)}bus(e=.2){let t=this.ctx.createGain();if(t.connect(this.master),e>0){let n=this.ctx.createGain();n.gain.value=e,t.connect(n).connect(this.reverb)}return t}noise(e,{at:t=0,dur:n=.1,type:r=`bandpass`,freq:i=1e3,freqEnd:a=null,q:o=1,gain:s=.3,attack:c=.004,color:l=`pink`}){let u=this.ctx,d=this.now+t,f=u.createBufferSource();f.buffer=this.noiseBufs[l];let p=u.createBiquadFilter();p.type=r,p.frequency.setValueAtTime(i,d),a&&p.frequency.exponentialRampToValueAtTime(a,d+n),p.Q.value=o;let m=u.createGain();m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(s,d+c),m.gain.exponentialRampToValueAtTime(1e-4,d+n),f.connect(p).connect(m).connect(e),f.start(d,Math.random()*1.5),f.stop(d+n+.05)}tone(e,{at:t=0,dur:n=.1,type:r=`sine`,freq:i=440,freqEnd:a=null,gain:o=.2,attack:s=.003}){let c=this.ctx,l=this.now+t,u=c.createOscillator();u.type=r,u.frequency.setValueAtTime(i,l),a&&u.frequency.exponentialRampToValueAtTime(a,l+n);let d=c.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(o,l+s),d.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(d).connect(e),u.start(l),u.stop(l+n+.05)}noiseLoop(e,{type:t=`bandpass`,freq:n=800,q:r=1,color:i=`pink`}={}){let a=this.ctx,o=a.createBufferSource();o.buffer=this.noiseBufs[i],o.loop=!0;let s=a.createBiquadFilter();s.type=t,s.frequency.value=n,s.Q.value=r;let c=a.createGain();return c.gain.value=0,o.connect(s).connect(c).connect(e),o.start(0,Math.random()*1.5),{src:o,filter:s,gain:c}}set(e,t,n=.05){e.setTargetAtTime(t,this.now,n)}},Yg=`mall-after-midnight.v1`,Xg=2,Zg={v:Xg,unlocked:1,best:{},seenHints:[],settings:{sensitivity:1,volume:.8,invertY:!1,cameraMotion:!0,showClock:!0,objectiveOpen:null,quality:`auto`,fpsCap:60,showFps:!1,lang:null,touchLayout:null}};function Qg(){try{let e=JSON.parse(localStorage.getItem(Yg)??`null`);return e?$g({...structuredClone(Zg),...e,settings:{...Zg.settings,...e.settings}},e.v??1):structuredClone(Zg)}catch{return structuredClone(Zg)}}function $g(e,t){let n=e.settings;if(t<2){n.invertY=!1;for(let e of[`stickSize`,`stickOpacity`,`btnSize`,`btnOpacity`])delete n[e]}return e.v=Xg,e}function e_(e){try{localStorage.setItem(Yg,JSON.stringify(e))}catch{}}var t_=5,n_=.75,r_=class{constructor(e,t,n){this.renderer=e,this.save=t,this.onFps=n,this.step=0,this.last=null,this.perf={t:-3,n:0},this.meter={t:0,n:0}}apply(e){let t=this.save.settings.quality;if(t===`auto`&&this.last&&this.last!==`auto`&&delete this.save.autoStep,this.last=t,t!==`auto`){this.renderer.setQuality(t,1);return}let n=navigator,r=Dg(Eg({touch:e,memory:n.deviceMemory,cores:n.hardwareConcurrency}));this.step=Math.min(Tg.length-1,Math.max(r,this.save.autoStep??0));let i=Tg[this.step];this.renderer.setQuality(i.level,i.scale)}level(){return Tg[this.step].level}frame(e,t,n,r){let i=this.meter;i.t+=e,i.n++,i.t>=.5&&(this.onFps(Math.round(i.n/i.t)),i.t=0,i.n=0);let a=this.perf;if(!t||this.save.settings.quality!==`auto`){a.t=-3,a.n=0;return}if(e>.25||(a.t+=e,a.t<=0)||(a.n++,a.t<t_))return;let o=a.n/a.t;a.t=0,a.n=0,o>=Math.min(n||60,60)*n_||this.step>=Tg.length-1||(this.save.autoStep=this.step+1,e_(this.save),this.apply(r),a.t=-3)}},i_=null;function a_(){if(i_)return i_;i_=new Float32Array(1024);for(let e=0;e<1024;e++){let t=e/1023*2-1;i_[e]=Math.tanh(t*3.2)}return i_}function o_(e,t,{at:n=0,f0:r=700,rise:i=1.5,sag:a=.5,dur:o=.8,gain:s=.5,vib:c=7}){let l=e.ctx,u=e.now+n,d=l.createWaveShaper();d.curve=a_(),d.oversample=`4x`;let f=l.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(s,u+.025),f.gain.setTargetAtTime(1e-4,u+o*.55,o*.16);let p=l.createGain();p.gain.value=.35;for(let[e,t,n]of[[820,5,1],[1180,7,.7],[2750,9,.4]]){let r=l.createBiquadFilter();r.type=`bandpass`,r.frequency.value=e,r.Q.value=t;let i=l.createGain();i.gain.value=n*3,p.connect(r).connect(i).connect(d)}d.connect(f).connect(t);let m=l.createOscillator();m.frequency.value=c;let h=l.createGain();h.gain.value=r*.04,m.connect(h);for(let e of[-14,11]){let t=l.createOscillator();t.type=`sawtooth`,t.detune.value=e,t.frequency.setValueAtTime(r,u),t.frequency.exponentialRampToValueAtTime(r*i,u+.09),t.frequency.exponentialRampToValueAtTime(r*a,u+o),h.connect(t.frequency),t.connect(p),t.start(u),t.stop(u+o+.3)}m.start(u),m.stop(u+o+.3),e.noise(p,{at:n,dur:o*.9,type:`bandpass`,freq:1600,q:.6,gain:.5})}function s_(e,t,{at:n=0,f0:r=520,gain:i=.4}={}){o_(e,t,{at:n,f0:r,rise:1.32,sag:.82,dur:1.15,gain:i,vib:5.5})}function c_(e,t,n){n.play(`boom`,t,{gain:.85,pitch:.04}),e.noise(t,{dur:.45,type:`bandpass`,freq:220,freqEnd:2200,q:.8,gain:.45})}var l_={ghost(e,t){o_(e,t.room,{f0:760,rise:1.6,sag:.45,dur:.95,gain:.55}),e.noise(t.room,{at:.05,dur:.9,type:`bandpass`,freq:900,freqEnd:300,q:2,gain:.18})},kuyang(e,t){o_(e,t.room,{f0:520,rise:1.4,sag:.5,dur:.85,gain:.5,vib:11});for(let n=0;n<7;n++)e.noise(t.soft,{at:.05+n*.07,dur:.06,type:`lowpass`,freq:380+Math.random()*300,gain:.35});e.tone(t.soft,{at:.55,dur:.05,freq:750,freqEnd:1500,gain:.1,attack:.002}),e.tone(t.soft,{at:.74,dur:.05,freq:680,freqEnd:1350,gain:.08,attack:.002})},pocong(e,t,n){for(let r=0;r<3;r++)n.play(`boom`,t.room,{at:r*.17,rate:1.6,gain:.3+r*.1,pitch:.05}),e.noise(t.room,{at:r*.17,dur:.08,type:`lowpass`,freq:900,gain:.25});let r=e.ctx.createBiquadFilter();r.type=`lowpass`,r.frequency.value=700,r.connect(t.room),o_(e,r,{at:.18,f0:300,rise:1.25,sag:.7,dur:.75,gain:.7,vib:5})},cracked(e,t,n){for(let e=0;e<4;e++)n.play(`crack`,t.soft,{at:e*.045,gain:.5+e*.1,pitch:.12});n.play(`bodyHit`,t.room,{at:.2,gain:.6}),o_(e,t.room,{at:.12,f0:880,rise:1.3,sag:.4,dur:.75,gain:.5,vib:9})},crawler(e,t,n){let r=0;for(let e=0;e<16;e++)n.play(`plasticChild`,t.soft,{at:r,gain:.45,pitch:.15}),r+=.055-e*.0022;e.noise(t.room,{dur:.8,freq:2300,q:1.6,gain:.07,attack:.03}),o_(e,t.room,{at:.08,f0:1050,rise:1.2,sag:.6,dur:.6,gain:.35,vib:14})}};function u_(e,t,n,r){e.ctx&&t&&r&&(c_(e,t.dry,r),(l_[n]??l_.ghost)(e,t,r))}function d_(e,t,n,r,i,a,o,s=1){let[c,l,u,d]=i.spread??[.18,.3,.5,!0],f=()=>d?Ug(r):1,p=Math.max(2,Math.round(i.width*s*Y(r,.25)*t)),m=i.flam?Math.round(i.flam[0]*Y(r,.5)*t):0,h=new Float32Array(m+Math.round(p*1.3)+1);if(h.set(Rg(p,o)),i.flam){let e=Rg(Math.round(p*1.3),o*i.flam[1]*Y(r,.5));for(let t=0;t<e.length;t++)h[m+t]+=e[t]}for(let[o,s,d]of i.modes)zg(e,t,n,h,o*a*Y(r,c),s*Y(r,l),d*Y(r,u)*f());if(!i.cloud)return;let[g,_,v,y]=i.cloud;for(let i=0;i<v;i++)zg(e,t,n,h,g*(_/g)**+r()*a,.005+r()*.009,y*(.5+r())*f())}function f_(e,t,n){Lg(e,t,`highpass`,140,.6),Lg(e,t,`highpass`,140,.6),Lg(e,t,`lowpass`,n,.7)}var p_=[.1,.25,.3,!1],m_={heel:{spread:p_,width:.0011,flam:[.0025,.3],modes:[[230,.02,.22],[390,.022,.34],[620,.02,.5],[950,.015,.42],[1400,.01,.22]],cloud:[400,1800,16,.04]},tick:{spread:p_,width:35e-5,modes:[[1700,.006,1],[2600,.005,.6]]},toe:{spread:p_,width:.0016,modes:[[210,.02,.2],[350,.022,.4],[560,.018,.36],[880,.012,.22]],cloud:[350,1300,12,.035]}};function h_(e,t,{run:n=!1,left:r=!0}={}){let i=Pg(t*2+ +!r),a=new Float32Array(X(e,.24)),o=(r?1:1.04)*Y(i,.1);d_(a,e,0,i,m_.heel,o,1,n?.85:1),d_(a,e,0,i,m_.tick,o,.1);let s=X(e,(n?.06:.095)*Y(i,.3));return d_(a,e,s,i,m_.toe,o,(n?.65:.5)*Y(i,.3)),Bg(a,e,Math.round(s*.4),i,{attack:.012,decay:n?.05:.07,amp:n?.075:.05,filters:[[`bandpass`,800*o,.7],[`lowpass`,1800,.7]]}),f_(a,e,5e3),Kg(Gg(a),e,.02)}var g_=[[328,.04,.5],[514,.03,.42],[697,.022,.3],[1012,.014,.14]];function __(e,t,{size:n=1}={}){let r=Pg(t),i=new Float32Array(X(e,.2)),a=Y(r,.12)/Math.sqrt(n);return Hg(i,e,0,r,{thud:.55*n,thudLp:300,thudDecay:.018,modes:Wg(g_,a),click:.16,clickFreq:2100*a,contact:25e-5}),Kg(Gg(i),e)}function v_(e,t){let n=Pg(t),r=new Float32Array(X(e,.4)),i=Y(n,.1);Hg(r,e,0,n,{thud:1.1,thudLp:220,thudDecay:.045,modes:[[78*i,.07,.6],...Wg(g_,i*.8)],click:.12,clickFreq:1700*i,contact:25e-5});let a=0,o=.38;for(let t=0;t<2;t++)a+=.07+n()*.03,Hg(r,e,X(e,a),n,{modes:Wg(g_,i*.85,1,o)}),o*=.45;return Kg(Gg(r),e)}function y_(e,t,n,r,{count:i,from:a,to:o,modes:s,amp:c=.5,swell:l=!0}){let u=0;for(let d=0;d<i;d++){let f=d/Math.max(1,i-1),p=l?Math.sin(Math.PI*(.15+.85*f)):1-f*.6,m=1+.35*f,h=s.map(([e,t,n])=>[e*m*Y(r,.06),t,n*p*c*Y(r,.5)]);Hg(e,t,n+X(t,u),r,{modes:h}),u+=1/(a+(o-a)*f)*Y(r,.6)}return u}var b_=[[720,.009,.6],[1130,.007,.35],[1580,.005,.18]];function x_(e,t){let n=Pg(t),r=new Float32Array(X(e,.3)),i=Y(n,.2);return y_(r,e,0,n,{count:8+Math.floor(n()*8),from:90,to:55,modes:Wg(b_,i)}),Hg(r,e,0,n,{modes:[[210*i,.15,.12]]}),Kg(Gg(r),e)}function S_(e,t){let n=Pg(t),r=new Float32Array(X(e,.32)),i=Y(n,.12);return Hg(r,e,X(e,y_(r,e,0,n,{count:6,from:160,to:90,modes:Wg(b_,i*.9),swell:!1})+.01),n,{thud:.5,thudLp:320,modes:Wg(g_,i),click:.1}),Kg(Gg(r),e)}function C_(e,t){let n=Pg(t),r=new Float32Array(X(e,.45)),i=Y(n,.1);Hg(r,e,0,n,{thud:1,thudLp:260,thudDecay:.06,modes:Wg(g_,i*.7,1.5,.9),click:.1});let a=.02,o=.45;for(let t=0;t<5;t++)a+=.03+n()*.045,Hg(r,e,X(e,a),n,{modes:Wg(g_,i*(1+n()*.35),.7,o)}),o*=.62;return Kg(Gg(r),e)}var w_=[[880,.014,.5],[1460,.01,.3],[2210,.008,.12]];function T_(e,t){let n=Pg(t),r=new Float32Array(X(e,.22)),i=Y(n,.25);Hg(r,e,0,n,{thud:.4,thudLp:240,modes:[[150*i,.05,.3]]});let a=0,o=3+Math.floor(n()*3);for(let t=0;t<o;t++)Hg(r,e,X(e,a),n,{modes:Wg(w_,i*Y(n,.3),1,1-t*.15),click:.25}),a+=.01+n()*.025;return Kg(Gg(r),e)}function E_(e,t){let n=Pg(t),r=new Float32Array(X(e,.38)),i=Y(n,.12);return Vg(r,e,0,n,{from:220,to:900,q:1.2,attack:.03,decay:.2,amp:.55}),y_(r,e,0,n,{count:4,from:140,to:120,modes:Wg(b_,i),amp:.4,swell:!1}),Hg(r,e,X(e,.07),n,{thud:.6,thudLp:300,modes:Wg(g_,i),click:.12}),Kg(Gg(r),e)}function D_(e,t){let n=Pg(t),r=new Float32Array(X(e,.16)),i=Y(n,.08),a=[[1180,.018,.5],[1870,.012,.3],[2650,.008,.12]];return Hg(r,e,0,n,{thud:.5,thudLp:400,modes:[[130*i,.05,.65],...Wg(a,i)],click:.22}),Hg(r,e,X(e,.022+n()*.008),n,{modes:Wg(a,i*1.06,.8,.45),click:.15}),Kg(Gg(r),e)}function O_(e,t){let n=Pg(t),r=new Float32Array(X(e,.2));return Vg(r,e,0,n,{from:900*Y(n,.2),to:340,q:.8,attack:.02,decay:.14,amp:.6}),Kg(Gg(r),e)}function k_(e,t){let n=Pg(t),r=new Float32Array(X(e,.09));return Hg(r,e,0,n,{thud:.7,thudLp:380,thudDecay:.012,modes:Wg([[182,.025,.5],[415,.016,.3],[760,.01,.14]],Y(n,.22)),click:.08,clickFreq:1200}),Kg(Gg(r),e)}var A_=[[118,.5,.5],[287,.45,.45],[503,.35,.35],[811,.3,.25],[1240,.22,.15],[1790,.18,.08]];function j_(e,t){let n=Pg(t),r=new Float32Array(X(e,.95)),i=Y(n,.08);Hg(r,e,0,n,{thud:1,thudLp:200,thudDecay:.12,modes:Wg(A_,i)});let a=.03,o=.12;for(let t=0;t<7;t++)a+=.025+n()*.05,Hg(r,e,X(e,a),n,{modes:[[640*i*Y(n,.2),.03,o],[1380*i*Y(n,.2),.015,o*.4]]}),o*=.75;return Kg(Gg(r),e,.05)}function M_(e,t){let n=Pg(t),r=new Float32Array(X(e,.5)),i=Y(n,.08);return Hg(r,e,0,n,{thud:1,thudLp:260,thudDecay:.08,modes:Wg([[106,.17,.6],[158,.13,.45],[305,.1,.25],[520,.07,.12]],i)}),Hg(r,e,X(e,.018),n,{modes:Wg([[2300,.006,.08],[3100,.005,.05],[640,.02,.1]],i)}),Kg(Gg(r),e,.03)}function N_(e,t){let n=Pg(t),r=new Float32Array(X(e,.6)),i=Y(n,.15);Hg(r,e,0,n,{thud:.35,thudLp:500,modes:[[900*i,.012,.3],[1400*i,.008,.15]]});let a=.05,o=22+Math.floor(n()*14);for(let t=0;t<o;t++){let s=t/(o-1),c=Math.sin(Math.PI*s)*Y(n,.6)*.5,l=i*(1+.45*s);Hg(r,e,X(e,a),n,{modes:[[430*l,.012,c],[650*l,.009,c*.6],[980*l,.006,c*.3]]}),a+=(.008+.016*Math.sin(Math.PI*s))*Y(n,.5)}return Kg(Gg(r),e,.03)}function P_(e,t){let n=Pg(t),r=new Float32Array(X(e,.14)),i=Y(n,.08);return Hg(r,e,0,n,{thud:.3,thudLp:600,modes:[[240*i,.015,.4],[1850*i,.005,.25],[2700*i,.004,.1]]}),Hg(r,e,X(e,.04+n()*.01),n,{modes:[[620*i,.012,.4],[1180*i,.01,.2]],click:.12,clickFreq:1500}),Kg(Gg(r),e)}function F_(e,t){let n=Pg(t),r=new Float32Array(X(e,.55)),i=X(e,.4);Bg(r,e,0,n,{color:`brown`,attack:.03,decay:.37,amp:1,filters:[[`bandpass`,160*Y(n,.15),2.5],[`lowpass`,700,.7]]});let a=26+n()*6;for(let t=0;t<i;t++)r[t]*=.55+.45*Math.sin(2*Math.PI*a*t/e);return Hg(r,e,i,n,{thud:.6,thudLp:300,modes:[[140,.06,.4],[310,.04,.2]]}),Kg(Gg(r),e,.02)}function I_(e,t,{on:n=!0}={}){let r=Pg(t*2+ +!n),i=new Float32Array(X(e,.09)),a=Y(r,.06)*(n?1:.85),o=[430*a,.025,.5],s=[[1400,.005,.3],[2100,.004,.16],[2900,.003,.05]];return Hg(i,e,0,r,{thud:.3,thudLp:600,thudDecay:.01,modes:[o,...Wg(s,a)]}),n&&Hg(i,e,X(e,.018),r,{modes:[o,...Wg(s,a*1.05,.8,.5)]}),Kg(Gg(i),e)}function L_(e,t){let n=Pg(t),r=new Float32Array(X(e,.09)),i=Y(n,.35);return Bg(r,e,0,n,{attack:6e-4,decay:.03*Y(n,.4),amp:1,filters:[[`bandpass`,1050*i,1.3],[`lowpass`,3e3,.7]]}),Hg(r,e,0,n,{modes:[[360*i,.018,.35]]}),Kg(Gg(r),e)}function R_(e,t){let n=Pg(t),r=new Float32Array(X(e,.42)),i=Y(n,.2);return Vg(r,e,0,n,{from:650*i,to:1350*i,q:1.6,attack:.07,decay:.3,amp:1}),Vg(r,e,0,n,{from:1500*i,to:2300*i,q:2.2,attack:.08,decay:.22,amp:.35}),Kg(Gg(r),e)}function z_(e,t){let n=Pg(t),r=new Float32Array(X(e,.5));return Hg(r,e,0,n,{thud:1,thudLp:240,thudDecay:.06,modes:[[180,.05,.35],[320,.03,.2]]}),Hg(r,e,X(e,.035),n,{modes:[[520*Y(n,.2),.04,.25]]}),Bg(r,e,X(e,.01),n,{attack:.01,decay:.3,amp:.3,filters:[[`highpass`,600,.7],[`lowpass`,2600,.7]]}),Kg(Gg(r),e,.03)}var B_=[[328,.04,.5],[514,.03,.42],[697,.022,.3]],V_=[[420,.3,.4],[980,.22,.25],[1650,.15,.1]];function H_(e,t){let n=Pg(t),r=new Float32Array(X(e,.9)),i=Y(n,.1);Hg(r,e,0,n,{thud:1,thudLp:300,thudDecay:.05,modes:[...Wg(B_,i*.8),...Wg(V_,i)]});let a=.12,o=.11,s=.6;for(let t=0;t<4;t++)Hg(r,e,X(e,a),n,{thud:s*.5,thudLp:400,modes:Wg(V_,i*Y(n,.1),.6,s)}),a+=o,o*=.65,s*=.6;return Kg(Gg(r),e,.05)}function U_(e,t){let n=Pg(t),r=new Float32Array(X(e,.5));Bg(r,e,0,n,{attack:.05,decay:.3,amp:.35,filters:[[`bandpass`,700,.6],[`lowpass`,1800,.7]]});let i=Y(n,.1),a=.01;for(let t=0;t<12;t++){let o=.25*Y(n,.8)*(1-t/14);Hg(r,e,X(e,a),n,{modes:[[1250*i*Y(n,.1),.012,o],[1900*i,.009,o*.5],[880*i,.03,o*.3]]}),a+=.012+n()*.028}return Kg(Gg(r),e,.03)}function W_(e,t,{size:n=1}={}){let r=Pg(t),i=new Float32Array(X(e,1.3*n)),a=Y(r,.1)/Math.sqrt(n),o=58*a,s=[[o,.6*n,.35],[2*o,.5*n,.5],[3*o,.4*n,.4],[4*o,.3*n,.28],[5*o,.22*n,.18]];return Hg(i,e,0,r,{thud:1,thudLp:280,thudDecay:.2*n,modes:s,click:.25,clickFreq:900*a,contact:.0015}),Kg(Gg(i),e,.08)}function G_(e,t,{dub:n=!1}={}){let r=Pg(t*2+ +!!n),i=new Float32Array(X(e,.3)),a=(n?52:45)*Y(r,.06),o=n?.8:1;return Hg(i,e,0,r,{modes:[[a,.16*o,.4],[2*a,.13*o,.5],[3*a,.1*o,.45],[4*a,.08*o,.38],[5*a,.06*o,.24],[6*a,.05*o,.12]],thud:.6,thudLp:380,thudDecay:.06*o,contact:.004}),Kg(Gg(i),e,.04)}var K_={bootWalkL:[(e,t)=>h_(e,t,{left:!0}),6],bootWalkR:[(e,t)=>h_(e,t,{left:!1}),6],bootRunL:[(e,t)=>h_(e,t,{run:!0,left:!0}),6],bootRunR:[(e,t)=>h_(e,t,{run:!0,left:!1}),6],plastic:[__,8],plasticChild:[(e,t)=>__(e,t,{size:.62}),6],hop:[v_,6],creak:[x_,6],freeze:[S_,4],bodyHit:[C_,4],crack:[T_,6],bolt:[E_,4],tag:[D_,4],whiff:[O_,3],clack:[k_,8],shutterSlam:[j_,3],doorSlam:[M_,3],hinge:[N_,3],panel:[P_,3],motorStrain:[F_,2],torchOn:[(e,t)=>I_(e,t,{on:!0}),3],torchOff:[(e,t)=>I_(e,t,{on:!1}),3],clap:[L_,10],gasp:[R_,3],bagDrop:[z_,2],robotCrash:[H_,2],curtain:[U_,3],boom:[W_,3],heartLub:[(e,t)=>G_(e,t),3],heartDub:[(e,t)=>G_(e,t,{dub:!0}),3]},q_=class{constructor(e){this.a=e,this.sr=e.ctx.sampleRate,this.sets={},this.last={},setTimeout(()=>this.warm(Object.keys(K_)),1500)}render(e){let[t,n]=K_[e],r=(Object.keys(K_).indexOf(e)+1)*1e3;return this.sets[e]=Array.from({length:n},(e,n)=>this.a.buffer(t(this.sr,(r+n)*7919))),this.sets[e]}warm(e){let t=e.find(e=>!this.sets[e]);t&&(this.render(t),setTimeout(()=>this.warm(e),20))}pick(e){let t=this.sets[e]??this.render(e),n=Math.floor(Math.random()*t.length);return t.length>1&&n===this.last[e]&&(n=(n+1)%t.length),this.last[e]=n,t[n]}play(e,t,{at:n=0,gain:r=1,rate:i=1,pitch:a=.06,level:o=.1}={}){let s=i*(1+(Math.random()*2-1)*a),c=r*(1+(Math.random()*2-1)*o);this.a.play(this.pick(e),t,{at:n,rate:s,gain:c})}},J_=(e,t)=>e?.runners[t.id];function Y_(e){return e?.kind===`hop`?`hop`:(e?.size??1)<.9?`plasticChild`:`plastic`}function X_(e,t){e.bank.play(`bodyHit`,e.at(t.x,t.z,.8),{gain:.85})}var Z_={pstep(e,t){e.foot=!e.foot;let n=e.foot?`L`:`R`;t.soft?e.bank.play(`bootWalk${n}`,e.b.soft,{gain:.12,rate:.92,level:.2}):e.bank.play(`${t.run?`bootRun`:`bootWalk`}${n}`,e.b.soft,{gain:t.run?.4:.29})},jump(e){e.bank.play(`bootRunL`,e.b.soft,{gain:.24,rate:1.05}),e.bank.play(`whiff`,e.b.soft,{gain:.12,rate:.8})},land(e){e.bank.play(`bootRunL`,e.b.soft,{gain:.44,rate:.82}),e.bank.play(`bootRunR`,e.b.soft,{at:.018,gain:.36,rate:.86})},step(e,t,n){let r=Y_(J_(n,t));e.bank.play(r,e.at(t.x,t.z,.05),{gain:r===`hop`?.8:.73})},flash(e,t){e.bank.play(t.on?`torchOn`:`torchOff`,e.b.dry,{gain:.28,pitch:.03})},flashDead(e){e.bank.play(`torchOn`,e.b.dry,{gain:.22,pitch:.03}),e.bank.play(`torchOff`,e.b.dry,{at:.11,gain:.19,pitch:.03})},freeze(e,t){e.bank.play(`freeze`,e.at(t.x,t.z,1),{gain:.6})},bolt(e,t){e.bank.play(`bolt`,e.at(t.x,t.z,1),{gain:.52})},tag(e){e.tagSound()},tagMiss(e){e.bank.play(`whiff`,e.b.soft,{gain:.35})},wrongTag(e){e.bank.play(`tag`,e.b.soft,{gain:.55,pitch:.03}),e.music.wrongTag(e.b.soft)},bonk:X_,bump:X_,gate(e,t){t.kind===`door`?e.bank.play(`hinge`,e.gatePan(t.id),{gain:.6}):e.bank.play(`panel`,e.b.soft,{gain:.45})},jammed(e,t){e.bank.play(`panel`,e.b.soft,{gain:.45}),t.sealed||e.bank.play(`motorStrain`,e.gatePan(t.id)??e.b.room,{at:.06,gain:.7})},radio(e){e.music.radio()},end(e,t){e.music.chime(t.result===`lost`,t.reason===`grabbed`?1.8:0)},grabStart(e){e.bank.play(`bodyHit`,e.b.soft,{gain:.9,rate:.85}),e.music.grabStart()},grabEnd(e,t){e.music.grabEnd(t.result)},grabSlip(e){e.bank.play(`creak`,e.b.soft,{gain:.7,rate:.9})},staffArrive(e,t){e.bank.play(`hinge`,e.at(t.x,t.z,1.6),{gain:.5})},staffScared(e,t){e.music.staffScream(e.at(t.x,t.z,1.6),t.id)},finale(e){e.music.finale()},fakeScare(e,t){e.music.fakeScare(e.at(t.x,t.z,.4))},boothOpen(e,t,n){let r=n?.layout.booths?.find(e=>e.id===t.booth);e.bank.play(`curtain`,r?e.at(r.x,r.z,1.6):e.b.soft,{gain:.6})},coupleSplit(e,t,n){let r=J_(n,t);e.music.coupleSplit(r?e.at(r.x,r.z,1.2):e.b.soft)},bossHit(e,t,n){let r=J_(n,t);e.music.bossHit(r?e.at(r.x,r.z,1.4):e.b.soft,t.left)}};function Q_(e){let t=e.phase===`shove`?.7:Math.min(1,Math.max(0,1-e.progress)),n=Math.max(.3,t);return{intensity:n,bpm:72+66*n,cutoff:260+1600*n,pad:.03+.05*n,strain:Math.max(0,(e.meter??0)-.78)*.25,sour:-40-120*n}}var $_=[98,103.83,146.83],e1=[1760,1864.66],t1=.12,n1=class{constructor(e){let t=e.a,n=t.ctx;this.a=t,this.music=e,this.ended=!1,this.intensity=.6,this.beat=0,this.nextBeat=t.now+.05,this.bus=n.createGain(),this.bus.gain.setValueAtTime(1e-4,t.now),this.bus.gain.setTargetAtTime(1,t.now,.12),this.bus.connect(e.b.room),this.lp=n.createBiquadFilter(),this.lp.type=`lowpass`,this.lp.frequency.value=600,this.lp.Q.value=.9,this.lp.connect(this.bus),this.pad=n.createGain(),this.pad.gain.value=.05,this.pad.connect(this.lp),this.strain=n.createGain(),this.strain.gain.value=0,this.strain.connect(this.bus),this.lfo=n.createOscillator(),this.lfo.frequency.value=.35;let r=n.createGain();r.gain.value=18,this.lfo.connect(r),this.oscs=[...$_.map((e,t)=>this.osc(`sawtooth`,e,(t-1)*7,this.pad,r)),...e1.map(e=>this.osc(`sine`,e,0,this.strain)),this.lfo],this.lfo.start()}osc(e,t,n,r,i=null){let a=this.a.ctx.createOscillator();return a.type=e,a.frequency.value=t,a.detune.value=n,i&&i.connect(a.detune),a.connect(r),a.start(),a}update(e){if(this.ended)return;let t=this.a,n=Q_(e);for(this.intensity+=(n.intensity-this.intensity)*.1,t.set(this.lp.frequency,n.cutoff,.12),t.set(this.pad.gain,n.pad,.12),t.set(this.strain.gain,n.strain,.05);this.nextBeat<t.now+t1;)this.scheduleBeat(this.nextBeat-t.now,n.sour),this.nextBeat+=60/n.bpm}scheduleBeat(e,t){let n=.4+.4*this.intensity,r=this.music.bank;r?.play(`heartLub`,this.bus,{at:e,gain:n,pitch:.02,level:.05}),r?.play(`heartDub`,this.bus,{at:e+.17,gain:n*.7,pitch:.02,level:.05}),this.beat%4==0&&(this.music.bell(659.25,{at:e,dur:.9,gain:.06,dest:this.bus,detune:t}),this.music.bell(523.25,{at:e+.32,dur:1.1,gain:.06,dest:this.bus,detune:t*1.6})),this.beat++}end(e){if(this.ended)return;this.ended=!0;let t=this.a.now,n=this.music.b.room;e===`escape`?(this.music.bell(659.25,{gain:.09,dur:1.2}),this.music.bell(523.25,{at:.2,gain:.09,dur:1.5}),this.bus.gain.setTargetAtTime(1e-4,t,.35)):e===`dead`?(this.music.bank?.play(`boom`,n,{rate:.8,gain:.8,pitch:0}),this.music.bank?.play(`bodyHit`,n,{rate:.6,gain:.9,pitch:0}),this.music.bell(523.25,{at:.1,dur:1.3,gain:.07,glide:.5}),this.bus.gain.setTargetAtTime(1e-4,t,.03)):this.bus.gain.setTargetAtTime(1e-4,t,.08);for(let e of this.oscs)e.stop(t+2.5);this.lfo.onended=()=>this.bus.disconnect()}},r1=[[1,1,1],[2,.32,.55],[3.01,.14,.35],[4.17,.07,.22]],i1={G4:392,B4:493.88,C5:523.25,E5:659.25,G5:783.99,C6:1046.5},a1=class{constructor(e,t,n){this.a=e,this.b=t,this.bank=n,this.theme=null}bell(e,{at:t=0,dur:n=1.4,gain:r=.12,dest:i=this.b.room,detune:a=0,glide:o=1}={}){let s=e*2**(a/1200);for(let[e,a,c]of r1){let l=s*e,u=o===1?null:l*o;this.a.tone(i,{at:t,dur:n*c,freq:l,freqEnd:u,gain:r*a,attack:.006})}}tagDing(e){this.bell(1318.5,{at:.05,dur:.35,gain:.03,dest:e})}wrongTag(e){this.bank.play(`plastic`,e,{at:.1,rate:.62,gain:.5,pitch:.02}),this.bell(311.13,{at:.16,dur:.7,gain:.035,dest:e,detune:-35})}chime(e=!1,t=0){let[n,r]=e?[i1.C5,i1.G4]:[i1.E5,i1.C5];this.bell(n,{at:t}),this.bell(r,{at:t+.55,dur:1.7})}radio(){let e=this.a,t=this.b.dry;e.noise(t,{dur:.12,freq:1300,q:1.4,gain:.09,attack:.015}),e.noise(t,{at:.12,dur:.45,freq:1500,q:1.2,gain:.025,attack:.03}),e.tone(t,{at:.05,dur:.07,type:`triangle`,freq:1320,gain:.05}),e.tone(t,{at:.15,dur:.07,type:`triangle`,freq:990,gain:.05})}update(e){if(!this.theme)return;let t=e.player.grab;t&&t.phase!==`escape`&&t.phase!==`dead`?this.theme.update(t):t||this.grabEnd(`escape`)}grabStart(){this.theme?.end(`cut`),this.theme=new n1(this)}grabEnd(e){this.theme?.end(e),this.theme=null}stop(){this.grabEnd(`cut`)}finale(){for(let e=0;e<14;e++){let e=3.4+Math.random()*1.6,t=.07+Math.random()*.06;for(let n=Math.random()*.6;n<4.6;n+=1/e*(.85+Math.random()*.3)){let e=Math.min(1,n/.8)*Math.min(1,Math.max(0,(4.6-n)/1.4));this.bank.play(`clap`,this.b.room,{at:n,gain:t*e,pitch:.12,level:.25})}}[i1.C5,i1.E5,i1.G5,i1.C6].forEach((e,t)=>{this.bell(e,{at:.2+t*.18,gain:.09,dur:t===3?2.4:1.2})})}staffScream(e,t=0){s_(this.a,e,{f0:t%2?340:560,gain:.42}),t===0&&this.bank.play(`bagDrop`,e,{at:.45,gain:.9})}fakeScare(e){this.a.tone(e,{dur:.5,type:`triangle`,freq:280,freqEnd:460,gain:.035,attack:.05}),this.a.tone(e,{dur:.45,freq:560,freqEnd:920,gain:.012,attack:.06}),this.bank.play(`robotCrash`,e,{at:.42,gain:.6,pitch:.03})}coupleSplit(e){this.bank.play(`creak`,e,{rate:.7,gain:.55}),this.bell(i1.B4,{at:.1,gain:.035,detune:-20}),this.bell(i1.G4,{at:.45,gain:.035,dur:1.8,detune:-30})}bossHit(e,t){this.bank.play(`crack`,e,{rate:.7,gain:.9}),this.bank.play(`bodyHit`,e,{at:.03,rate:.75,gain:.8}),this.bank.play(`boom`,this.b.room,{rate:1.15,gain:.4,pitch:.04}),t>0||(this.bank.play(`crack`,e,{at:.15,rate:.6,gain:1}),this.bell(i1.E5,{at:.3,gain:.07,detune:-140}))}};function o1(e,t){let n=e.ctx,r=e.now,i=n.createGain();i.gain.setValueAtTime(1e-4,r),i.gain.setTargetAtTime(1,r,.06),i.connect(t);let a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.value=520,a.Q.value=.8,a.connect(i);let o=99+Math.random()*3,s=[],c=(e,t,i,a)=>{let o=n.createOscillator();o.type=e,o.frequency.value=t;let c=n.createGain();c.gain.value=i,o.connect(c).connect(a),o.start(r),s.push(o)};return c(`sawtooth`,o,.05,a),c(`sawtooth`,o*1.004,.04,a),c(`triangle`,o*7.3,.006,i),{stop(){let t=e.now;i.gain.setTargetAtTime(1e-4,t,.05);for(let e of s)e.stop(t+.4);s[0].onended=()=>i.disconnect()}}}var s1=.6,c1=class{constructor(e){this.a=e,this.loops=null,this.bank=null,this.music=null,this.foot=!1}attach(e){this.detach();let t=this.a;if(!t.ctx)return;this.b??={dry:t.bus(0),soft:t.bus(.12),room:t.bus(.45)},this.pool??=Array.from({length:10},()=>t.panner(0,0,0,{send:.5,ref:2.2})),this.poolIdx=0,this.bank?.sr!==t.ctx.sampleRate&&(this.bank=new q_(t)),this.music??=new a1(t,this.b,this.bank),this.music.bank=this.bank;let n=e.runners.map(e=>this.runnerLoops(e)),r=e.gates.map(e=>{let n=t.panner(e.cx,2,e.cz,{send:.6,ref:4,model:`equalpower`});return{pan:n,motor:e.kind===`shutter`?t.noiseLoop(n,{freq:300,q:1.4,color:`brown`}):null,wasMoving:!1}});this.gateIds=e.gates.map(e=>e.id),this.loops={runners:n,gates:r,t:0}}runnerLoops(e){let t=this.a,n={pan:t.panner(e.x,.3,e.z,{send:.3,ref:2.5}),seam:0,lastX:e.x,lastZ:e.z,breathPh:Math.random(),creakT:1};return e.kind===`skate`&&(n.rollPan=t.panner(e.x,.1,e.z,{send:0,ref:1,rolloff:2.2,model:`equalpower`}),n.roll=t.noiseLoop(n.rollPan,{freq:380,q:1.1,color:`brown`})),n.breathPan=t.panner(e.x,1.6,e.z,{send:.1,ref:1.5,rolloff:1.8}),n.breath=null,n.quietT=0,n}detach(){if(this.music?.stop(),!this.loops)return;let e=this.loops;for(let t of e.gates)t.motor?.src.stop(),t.hum?.stop(),t.pan.disconnect();for(let t of e.runners){t.roll?.src.stop(),t.breath?.src.stop();for(let e of[t.pan,t.rollPan,t.breathPan])e?.disconnect()}this.loops=null}update(e,t,n,r){let i=this.a;if(!i.ready||!this.loops)return;let a=this.loops;a.t+=e;let o=Math.cos(r.pitch);i.listener(r.x,Dm.eye,r.z,-Math.sin(r.yaw)*o,Math.sin(r.pitch),-Math.cos(r.yaw)*o),t.runners.forEach((t,n)=>this.updateRunner(a.runners[n],t,e)),t.gates.forEach((e,t)=>this.updateGate(a.gates[t],e));for(let e of n)Z_[e.type]?.(this,e,t);this.music.update(t)}updateRunner(e,t,n){let r=this.a;r.place(e.pan,t.x,.3,t.z),r.place(e.breathPan,t.x,1.6,t.z),e.roll&&this.updateRoll(e,t),e.lastX=t.x,e.lastZ=t.z;let i=t.dist<9&&(t.state===`hide`||t.frozen);e.creakT-=n,i&&e.creakT<=0&&(e.creakT=2+Math.random()*2.5,this.bank.play(`creak`,e.breathPan,{gain:.4})),this.updateBreath(e,i,n)}updateBreath(e,t,n){let r=this.a;if(t&&!e.breath&&(e.breath=r.noiseLoop(e.breathPan,{freq:900,q:2.2})),e.quietT=t?0:e.quietT+n,!e.breath)return;if(e.quietT>.6){e.breath.src.stop(),e.breath.gain.disconnect(),e.breath=null;return}e.breathPh=(e.breathPh+n/3.4)%1;let i=e.breathPh,a=0,o=800;i<.28?(a=Math.sin(i/.28*Math.PI)*.7,o=1250-i*900):i>.38&&i<.78&&(a=Math.sin((i-.38)/.4*Math.PI),o=820-(i-.38)*500),r.set(e.breath.filter.frequency,o,.05),r.set(e.breath.gain.gain,t?a*.3:0,.06)}updateRoll(e,t){let n=this.a,r=t.board.on&&t.state!==`tagged`&&!t.frozen?t.groundSpeed:0;if(n.place(e.rollPan,t.x,.1,t.z),n.set(e.roll.gain.gain,Math.min(.14,r/8*.14)),e.seam+=Math.hypot(t.x-e.lastX,t.z-e.lastZ),e.seam<=s1||(e.seam%=s1,r<=1))return;let i=Math.min(.12,.5/r);this.bank.play(`clack`,e.pan,{gain:.55}),this.bank.play(`clack`,e.pan,{at:i,gain:.45})}updateGate(e,t){let n=t.moving;e.motor&&this.a.set(e.motor.gain.gain,n?.24:0,.05),e.motor&&n&&!e.hum&&(e.hum=o1(this.a,e.pan)),e.hum&&!n&&(e.hum.stop(),e.hum=null),e.wasMoving&&!n&&t.progress>.5&&this.bank.play(t.kind===`door`?`doorSlam`:`shutterSlam`,e.pan,{gain:.8,pitch:.03}),e.wasMoving=n}at(e,t,n=.2){let r=this.pool[this.poolIdx++%this.pool.length];return this.a.place(r,e,n,t),r}gatePan(e){return this.loops?.gates[this.gateIds.indexOf(e)]?.pan}tagSound(){this.bank.play(`tag`,this.b.soft,{gain:.55,pitch:.03}),this.music.tagDing(this.b.soft)}chime(e=!1,t=0){this.music?.chime(e,t)}scare(e){u_(this.a,this.b,e,this.bank)}};function Z(e,t={},...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t??{}))e.startsWith(`on`)?a.addEventListener(e.slice(2).toLowerCase(),n):e===`text`?a.textContent=n:n===!0?a.setAttribute(e,``):n!==!1&&n!=null&&a.setAttribute(e,n);for(let e of n.flat())e!=null&&a.append(e);return a}function l1(e){let t=Math.floor(e)%24,n=Math.floor(e%1*60),r=t%12==0?12:t%12;return`${String(r).padStart(2,`0`)}:${String(n).padStart(2,`0`)} ${t<12?`AM`:`PM`}`}function u1(e){let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}var d1={"title.tagline":`Night security. The mannequins run. You chase.`,"title.clockIn":`Clock in  ·  Shift {n}: {name}`,"title.shift":`Shift {n}  {name}`,"title.best":`best {time}`,"title.notCleared":`not cleared`,"title.locked":`locked`,"title.comingSoon":`coming soon`,"title.chapter":`Chapter {n}`,"title.play":`Play`,"title.unlockShift":`Clear shift {n} to unlock`,"title.unlockMall":`Clear {mall} to open`,"title.prevMall":`Previous mall`,"title.nextMall":`Next mall`,"title.rotate":`Turn your phone sideways for the best view.`,"shift.1":`Closing Time`,"shift.2":`Half Closed`,"shift.3":`East Wing`,"shift.4":`South Wing`,"shift.5":`Fitting Room`,"shift.6":`Lovebirds`,"shift.7":`Hands Off`,"shift.8":`Wet Floor`,"shift.9":`Glow Pharmacy`,"shift.10":`Harlow's`,"shift.11":`Evil Shift`,"shift.12":`Employee of the Month`,"shift.13":`Grand Reopening`,"shift.14":`Sunset Court`,"shift.15":`Food Hall`,"shift.16":`Kidsville`,"shift.17":`Clearance Sale`,"shift.18":`Lovebirds 2`,"shift.19":`Last Screening`,"shift.20":`Outlet Sports`,"shift.21":`Floor Polish`,"shift.22":`Parking Level`,"shift.23":`Evil Shift`,"shift.24":`Employee of the Month`,"pause.title":`Paused`,"pause.resume":`Resume`,"pause.restart":`Restart shift`,"pause.quit":`Quit to title`,"result.header":`SHIFT REPORT  ·  Shift {n}: {name}`,"result.won":`Shift complete. Every mannequin is back.`,"result.lost":`The mall opened. They got away.`,"result.finale":`EMPLOYEE OF THE MONTH`,"result.finaleSub":`Every mannequin is back, and the whole mall saw it.`,"result.grabbed":`A mannequin got you. The staff found you posed in the window at 6:00 AM.`,"result.timeUp":`The staff walked in on a running mannequin. Shift failed.`,"result.next":`Next shift`,"result.replay":`Replay shift`,"result.retry":`Try again`,"result.title":`Title`,"result.tagged":`Mannequins tagged`,"result.time":`Shift time`,"result.wrong":`Wrong tags`,"result.crashed":`Runaways that crashed`,"result.isTagged":`tagged`,"result.missing":`missing`,"set.title":`Settings`,"set.done":`Done`,"set.tab.game":`Game`,"set.tab.graphics":`Graphics`,"set.tab.controls":`Controls`,"set.tab.language":`Language`,"set.lookSpeed":`Look speed`,"set.mouseSpeed":`Mouse speed`,"set.volume":`Volume`,"set.invert":`Invert up/down look`,"set.cameraMotion":`Camera motion`,"set.showClock":`Show clock`,"set.quality":`Quality`,"set.fps":`Frame rate`,"set.fpsMax":`Max`,"set.showFps":`Show FPS`,"set.autoPicked":`Auto is running {level} on this device.`,"set.graphicsNote":`Low quality and 30 FPS run smoother on older phones and save battery.`,"set.layout":`Button layout`,"set.editLayout":`Edit layout`,"set.layoutNote":`Move every button anywhere, change its size and how see-through it is.`,"set.langNote":`Store signs inside the mall stay in English.`,"q.auto":`Auto`,"q.low":`Low`,"q.medium":`Medium`,"q.high":`High`,"key.move":`Move`,"key.look":`Look`,"key.mouse":`Mouse`,"key.run":`Run`,"key.jump":`Jump`,"key.crouch":`Crouch (toggle / hold)`,"key.flash":`Flashlight`,"key.tag":`Tag / Use`,"key.map":`Map`,"key.objective":`Show / hide objective`,"key.clock":`Show / hide clock`,"key.pause":`Pause`,"edit.title":`Edit controls`,"edit.tip":`Drag a button to move it. Tap one to pick it.`,"edit.size":`Size`,"edit.opacity":`Opacity`,"edit.reset":`Reset`,"edit.cancel":`Cancel`,"edit.save":`Save`,"ctl.stick":`Move stick`,"ctl.tag":`Tag`,"ctl.light":`Light`,"ctl.run":`Run`,"ctl.jump":`Jump`,"ctl.crouch":`Crouch`,"ctl.pause":`Pause`,"btn.tag":`TAG`,"btn.open":`OPEN`,"btn.close":`CLOSE`,"btn.raise":`RAISE`,"btn.lower":`LOWER`,"btn.light":`LIGHT`,"btn.run":`RUN`,"btn.jump":`JUMP`,"btn.crouch":`CROUCH`,"hud.goal":`Catch the runaway mannequins`,"hud.goalShort":`Catch the runaways`,"hud.clockToggle":`Show or hide the clock`,"hud.fps":`{n} FPS`,"struggle.hold":`HOLD`,"struggle.tip":`Hold to push it off. Keep the needle in the band.`,"prompt.tag":`Tag`,"prompt.sealed":`Closed for renovation`,"prompt.doorJammed":`Door jammed`,"prompt.shutterJammed":`Shutter jammed`,"prompt.openDoor":`Open door`,"prompt.closeDoor":`Close door`,"prompt.raise":`Raise shutter`,"prompt.lower":`Pull shutter down`,"prompt.curtain":`Open the curtain`,"hint.start":`Shift started. Tag every missing mannequin before the mall opens at 6:00 AM.`,"hint.beam":`Hold your flashlight on it to freeze it. {F} toggles the light.`,"hint.tooFar":`Too far. The beam only freezes them up close.`,"hint.frozen":`Frozen. Keep the light on it, get close and press {E} to tag.`,"hint.caught":`Tagged. Check the list for who is still out there.`,"hint.bump":`It ran straight into you. Tag it while it is down!`,"hint.lost":`Lost it. Listen: wheels clack on the tiles, plastic feet knock.`,"hint.breathing":`Display mannequins do not breathe. Or turn their heads.`,"hint.battery":`Battery low. Switch the light off {F} to let it recover.`,"hint.panel":`Shutter panel: close the corridor to cut off an escape route.`,"hint.map":`Lost your way? {M} opens the mall map.`,"hint.mapTouch":`Lost your way? Tap the minimap to open the mall map.`,"hint.detour":`Jammed. They can duck under it, you cannot. Go around: the lit STAFF ONLY doors link the stores at the back.`,"hintKey.F":`(LIGHT)`,"hintKey.E":`TAG`,"ev.wrongTag":`That one is just a display mannequin. -{s}s`,"ev.tagMiss":`Too slow. Freeze it first.`,"ev.sealed":`Closed for renovation. Not tonight.`,"ev.jammed":`The motor is jammed. It will not move.`,"ev.radio":`Radio: "Motion sensor tripped in {area}."`,"area.mall":`the mall`,"area.staff":`the staff corridor`,"area.corridorWest":`the west corridor`,"area.corridorEast":`the east corridor`,"area.atrium":`the food court`,"area.eastCorridor":`the east wing`,"area.southCorridor":`the south wing`,"area.dock":`the loading dock`,"area.entrance":`the entrance hall`,"area.westProm":`the west promenade`,"area.northProm":`the north promenade`,"area.southProm":`the south promenade`,"area.eastProm":`the east promenade`,"area.westPass":`the west passage`,"area.eastPass":`the east passage`,"area.foodHall":`the food hall`,"area.parking":`the parking garage`,"outfit.trackGreen":`Green jacket (skater)`,"outfit.hoodieNavy":`Navy hoodie`,"outfit.denim":`Denim jacket`,"outfit.jacketOlive":`Olive jacket`,"outfit.robeSilk":`Silk robe`,"outfit.tracksuit":`Blue tracksuit`,"outfit.cardigan":`Knit cardigan`,"outfit.blazerGrey":`Grey blazer`,"outfit.puffer":`Puffer jacket`,"outfit.raincoat":`Yellow raincoat`,"outfit.labCoat":`White lab coat`,"outfit.overalls":`Work overalls`,"outfit.suitBoss":`The Floor Manager`,"outfit.suitRegional":`The Regional Manager`,"map.title":`MALL DIRECTORY`,"map.closeKey":`[M] close`,"map.closeTap":`tap to close`,"map.you":`You`,"map.closedGate":`Closed gate`,"map.soon":`Opening soon`,"map.lastRadio":`Last radio call: {area}`,"map.youTag":`YOU`,"map.soonTag":`OPENING SOON`,"map.north":`N`},f1=`modulepreload`,p1=function(e,t){return new URL(e,t).href},m1={},h1={},g1=function(e){return e.pathname.endsWith(`.css`)},_1=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},v1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=p1(t,n);let r=s(t),i=g1(r);return _1(m1,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?h1[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:f1,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete h1[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(h1[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},y1=[{code:`en`,name:`English`},{code:`id`,name:`Bahasa Indonesia`},{code:`es`,name:`Español`},{code:`fr`,name:`Français`},{code:`fil`,name:`Filipino`},{code:`ar`,name:`العربية`,rtl:!0},{code:`zh`,name:`简体中文`},{code:`ja`,name:`日本語`},{code:`th`,name:`ไทย`}],b1=Object.assign({"../i18n/ar.js":()=>v1(()=>import(`./ar-B7bgEGvM.js`),[],import.meta.url),"../i18n/es.js":()=>v1(()=>import(`./es-Z9ctq_WA.js`),[],import.meta.url),"../i18n/fil.js":()=>v1(()=>import(`./fil-DrJWclhz.js`),[],import.meta.url),"../i18n/fr.js":()=>v1(()=>import(`./fr-CRIdGk6q.js`),[],import.meta.url),"../i18n/id.js":()=>v1(()=>import(`./id-Bh9WhYA9.js`),[],import.meta.url),"../i18n/ja.js":()=>v1(()=>import(`./ja-CSBagdUs.js`),[],import.meta.url),"../i18n/th.js":()=>v1(()=>import(`./th-6L4XC-BF.js`),[],import.meta.url),"../i18n/zh.js":()=>v1(()=>import(`./zh-D0YYKjuN.js`),[],import.meta.url)}),x1={tl:`fil`,in:`id`},S1=`en`,C1=d1;function w1(e=navigator.languages??[navigator.language]){for(let t of e){let e=String(t).toLowerCase().split(`-`)[0],n=x1[e]??e;if(y1.some(e=>e.code===n))return n}return`en`}function T1(){return S1}async function E1(e){let t=y1.find(t=>t.code===e)??y1[0],n=d1;if(t.code!==`en`)try{n=(await b1[`../i18n/${t.code}.js`]()).default}catch{t=y1[0]}S1=t.code,C1=n;let r=document.documentElement;return r.lang=S1,r.dir=t.rtl?`rtl`:`ltr`,S1}function Q(e,t,n){let r=C1[e]??d1[e]??n??e;return t&&(r=r.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e)),r}function D1(e,t){return C1[e]??d1[e]??t}var O1={F:`[F]`,E:`[E]`,M:`[M]`},k1=6,A1=3.5,j1={wrongTag:e=>[Q(`ev.wrongTag`,{s:e.penalty}),!0],tagMiss:()=>[Q(`ev.tagMiss`),!0],jammed:e=>[Q(e.sealed?`ev.sealed`:`ev.jammed`),!0],radio:(e,t)=>[Q(`ev.radio`,{area:M1(t,e.area)}),!1]};function M1(e,t){return D1(`area.${t}`,e.areaLabels?.[t]??Q(`area.mall`))}var N1=`<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>`,P1=`<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><path d="M4 4l16 16"/></svg>`,F1=class{constructor(e){this.touch=!1,this.onClock=null,this.el=Z(`div.hud.hidden`),this.onObjective=null,this.check=Z(`span.check`),this.goal=Z(`span.goal`),this.count=Z(`span.count`),this.list=Z(`div.targets`),this.objective=Z(`div.objective`,{},Z(`div.head`,{},this.check,this.goal,this.count,Z(`span.chev`),Z(`span.okey`,{text:`[O]`})),this.list),this.objOpen=!0,this.peekT=0,this.objective.addEventListener(`pointerdown`,e=>{this.touch&&(e.stopPropagation(),this.toggleObjective())}),this.fps=Z(`div.fps.hidden`),this.time=Z(`span.time`),this.eye=Z(`button.eye`),this.eye.addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.onClock?.()}),this.cells=Z(`div.cells`,{},[0,1,2,3].map(()=>Z(`i`))),this.stam=Z(`b`),this.miniSlot=Z(`div.minislot`),this.radar=Z(`div.radar`,{},this.miniSlot,this.status=Z(`div.status`,{},this.eye,this.time,this.cells),Z(`div.stamina`,{},this.stam)),this.cross=Z(`div.cross`),this.prompt=Z(`div.prompt.hidden`),this.hint=Z(`div.hint.hidden`),this.flash=Z(`div.flashfx`),this.el.append(this.flash,this.objective,this.radar,this.cross,this.prompt,this.hint,this.fps),this.battSlot=null,e.append(this.el),this.hintT=0,this.rows=[],this.last={},this.setClock(!0)}mountMini(e,t){this.miniSlot.replaceChildren(e),this.miniSlot.addEventListener(`pointerdown`,e=>{e.stopPropagation(),t()})}mountBattery(e){this.battSlot=e}setTouch(e){this.touch=e,this.el.classList.toggle(`touch`,e),e&&this.battSlot?this.battSlot.append(this.cells):this.status.append(this.cells),this.relabel()}relabel(){this.eye.setAttribute(`aria-label`,Q(`hud.clockToggle`)),this.last={},this.shift?.runners.forEach((e,t)=>{this.rows[t]&&(this.rows[t].name.textContent=D1(`outfit.${e.outfit}`,e.label))})}setObjectiveOpen(e){this.objOpen=e}toggleObjective(){this.objOpen=!(this.objOpen||this.peekT>0),this.peekT=0,this.onObjective?.(this.objOpen)}showFps(e){this.fps.classList.toggle(`hidden`,!e)}setFps(e){this.setText(this.fps,`fps`,Q(`hud.fps`,{n:e}))}setClock(e){this.radar.classList.toggle(`noclock`,!e),this.eye.innerHTML=e?N1:P1}show(e){this.el.classList.toggle(`hidden`,!e)}bind(e){this.shift=e,this.list.replaceChildren(),this.rows=e.runners.map(e=>{let t=Z(`span.check`),n=Z(`span`,{text:D1(`outfit.${e.outfit}`,e.label)}),r=Z(`div.row`,{},t,n);return this.list.append(r),{el:r,c:t,name:n}}),this.list.classList.toggle(`many`,e.runners.length>3),this.peekT=k1,this.hint.classList.add(`hidden`),this.hintT=0,this.last={}}say(e,t=!1,n=5){let r=e=>this.touch?Q(`hintKey.${e}`):O1[e];this.hint.textContent=e.replace(/\{([FEM])\}/g,(e,t)=>r(t)),this.hint.classList.toggle(`warn`,t),this.hint.classList.remove(`hidden`),this.hintT=n}pulse(){this.flash.style.transition=`none`,this.flash.style.opacity=`0.25`,requestAnimationFrame(()=>{this.flash.style.transition=`opacity 0.35s`,this.flash.style.opacity=`0`})}update(e,t,n){for(let e of n)e.type===`hint`&&e.key!==`grab`?this.say(L1(e.key,this.touch),e.key===`battery`):e.type===`radio`?this.say(...j1.radio(e,t.layout),6):j1[e.type]&&this.say(...j1[e.type](e),3),e.type===`tag`&&!this.objOpen&&(this.peekT=A1);this.hint.classList.toggle(`held`,!!t.player.grab),this.peekT=Math.max(0,this.peekT-e),this.objective.classList.toggle(`folded`,!this.objOpen&&this.peekT<=0),this.hintT>0&&(this.hintT-=e,this.hintT<=0&&this.hint.classList.add(`hidden`));let r=t.runners.length,i=t.stats.caught;this.setText(this.goal,`goal`,Q(this.touch?`hud.goalShort`:`hud.goal`)),this.setText(this.count,`count`,`${i}/${r}`),this.check.classList.toggle(`on`,i===r),t.runners.forEach((e,t)=>{let n=e.state===`tagged`;this.rows[t].el.classList.toggle(`done`,n),this.rows[t].c.textContent=n?`✓`:``}),this.setText(this.time,`time`,l1(t.hour())),this.time.classList.toggle(`late`,t.duration-t.time<45);let a=t.player,o=Math.ceil(a.battery*4-.001);[...this.cells.children].forEach((e,t)=>e.classList.toggle(`off`,t>=o)),this.cells.classList.toggle(`low`,a.battery<.2),this.stam.style.width=`${a.stamina/Dm.staminaMax*100}%`,this.stam.parentElement.classList.toggle(`tired`,a.exhausted),this.stam.parentElement.classList.toggle(`full`,a.stamina>=Dm.staminaMax-.01);let s=t.runners.some(e=>e.frozen&&e.inBeam);return this.cross.classList.toggle(`lock`,s),this.updatePrompt(t.focus)}updatePrompt(e){let t=``,n=``;e?.kind===`runner`||e?.kind===`decoy`?[t,n]=[`tag`,Q(`prompt.tag`)]:e?.kind===`panel`||e?.kind===`gate`?[t,n]=I1(e):e?.kind===`curtain`&&([t,n]=[`open`,Q(`prompt.curtain`)]);let r=n&&t&&!this.touch?`[E] ${n}`:n;return this.setText(this.prompt,`prompt`,r),this.prompt.classList.toggle(`hidden`,!r),t}setText(e,t,n){this.last[t]!==n&&(this.last[t]=n,e.textContent=n)}};function I1(e){let t=e.gate.kind===`door`;return e.sealed?[``,Q(`prompt.sealed`)]:e.jammed?[``,Q(t?`prompt.doorJammed`:`prompt.shutterJammed`)]:t?e.closed?[`open`,Q(`prompt.openDoor`)]:[`close`,Q(`prompt.closeDoor`)]:e.closed?[`raise`,Q(`prompt.raise`)]:[`lower`,Q(`prompt.lower`)]}function L1(e,t){return Q(t&&e===`map`?`hint.mapTouch`:`hint.${e}`)}var R1=Math.SQRT2,z1=Int8Array.of(1,-1,0,0,1,1,-1,-1),B1=Int8Array.of(0,0,1,-1,1,-1,1,-1),V1=Float32Array.of(1,1,1,1,R1,R1,R1,R1);function H1(e){let t=e*9+8;return{cell:new Int32Array(t),key:new Float32Array(t),next:new Int32Array(t),head:new Int32Array(512).fill(-1),size:0,base:0,top:-1}}function U1(e,t){for(let t=0;t<=e.top;t++)e.head[t]=-1;e.size=0,e.base=t,e.top=-1}function W1(e,t,n){let r=Math.floor(n)-e.base;if(r>=e.head.length){let t=new Int32Array(Math.max(r+1,e.head.length*2)).fill(-1);t.set(e.head),e.head=t}let i=e.size++;e.cell[i]=t,e.key[i]=n,e.next[i]=e.head[r],e.head[r]=i,r>e.top&&(e.top=r)}function G1(e){let t=e.w*e.d;return{queue:H1(t),playerDist:new Float32Array(t),safety:new Float32Array(t),extra:new Float32Array(t),scratch:new Float32Array(t)}}function K1(e,t,n,r,i=null,a=1/0,o=-1,s=0){let c=e.w,l=e.d,u=a===1/0?1/0:Math.floor(a)-r.base;for(let e=0;e<=r.top&&e<=u;e++)for(let a=r.head[e];a>=0;a=r.head[e]){r.head[e]=r.next[a];let d=r.cell[a],f=r.key[a];if(f>n[d])continue;d===o&&(u=Math.min(u,Math.floor(f+s)-r.base));let p=d%c,m=(d-p)/c;for(let e=0;e<8;e++){let a=p+z1[e],o=m+B1[e];if(a<0||o<0||a>=c||o>=l)continue;let s=o*c+a;if(!t[s]||e>=4&&(!t[m*c+a]||!t[o*c+p]))continue;let u=Math.fround(f+V1[e]+(i===null?0:i[s]));u<n[s]&&(n[s]=u,W1(r,s,u))}}}function q1(e,t,n,r,i,a,o=1/0,s=-1,c=0){n.fill(1/0);let l=xf(e,i,a);U1(r,0),n[l]=0,W1(r,l,0),K1(e,t,n,r,null,o,s,c)}function J1(e,t){let{playerDist:n,safety:r,extra:i,queue:a}=t,o=0;for(let t=0;t<r.length;t++){let a=n[t]===1/0&&e.walkR[t]?Y1(e,n,t):n[t];i[t]=a<Im.nearRange?(Im.nearRange-a)*Im.nearCost:0,r[t]=e.walkR[t]?Im.weight*(a===1/0?80:a):1/0,r[t]<o&&(o=r[t])}U1(a,Math.floor(o));for(let e=0;e<r.length;e++)r[e]<1/0&&W1(a,e,r[e]);K1(e,e.walkR,r,a,i)}function Y1(e,t,n){let r=n%e.w,i=n/e.w|0,a=1/0;for(let n=0;n<4;n++){let o=r+z1[n],s=i+B1[n];o>=0&&s>=0&&o<e.w&&s<e.d&&(a=Math.min(a,t[s*e.w+o]+1))}return a}function X1(e,t,n,r,i,a){let o=e.w,s=r,c=0;for(;c<a;){let r=s%o,a=s/o|0,l=-1,u=n[s]-1e-4;for(let i=0;i<8;i++){let s=r+z1[i],c=a+B1[i];if(s<0||c<0||s>=o||c>=e.d)continue;let d=c*o+s;t[d]&&(i>=4&&(!t[a*o+s]||!t[c*o+r])||n[d]<u&&(u=n[d],l=d))}if(l<0)break;i[c++]=l,s=l}return c}function Z1(e,t,n,r,i,a,o,s){for(let c=Math.min(a,o)-1;c>0;c--){let a=i[c],o=a%e.w+.5,l=(a/e.w|0)+.5,u=o-n,d=l-r,f=Math.hypot(u,d)||1,p=-d/f*s,m=u/f*s;if(Sf(e,n,r,o,l,t)&&Sf(e,n+p,r+m,o+p,l+m,t)&&Sf(e,n-p,r-m,o-p,l-m,t))return c}return 0}var Q1=10,$1=`Consolas, Menlo, monospace`,e0=13,t0=Math.PI*2,n0={bg:`#0a0c0f`,corridor:`#3b424b`,atrium:`#48525d`,store:`#26384b`,staff:`#1b2129`,sealed:`#17191d`,prop:`#18222e`,glass:`#8fb2d1`,pillar:`#6b7178`,exit:`#2ad06a`,label:`#e9edf1`,dim:`#7d858e`,you:`#f2d22e`,closed:`#d24b3f`,gateOpen:`#5f666e`,sealedGate:`#d9b21d`},r0={...n0,corridor:`#68717c`,atrium:`#76808b`,store:`#3b5a78`,staff:`#303a45`,sealed:`#1d2025`,prop:`#283646`,glass:`#a9cbe6`},i0=class{constructor(e){this.canvas=Z(`canvas`),this.mini=Z(`canvas.minimap`),this.radioEl=Z(`span`),this.closeEl=Z(`span.small`),this.titleEl=Z(`span`),this.legendEl=Z(`div.maplegend`),this.el=Z(`div.mapview.hidden`,{},Z(`div.maphead`,{},this.titleEl,this.closeEl),this.canvas,this.legendEl),e.append(this.el),this.el.addEventListener(`pointerdown`,()=>this.toggle(!1)),this.open=!1,this.radio=null,this.touch=!1,this.relabel()}setTouch(e){this.touch=e,this.closeEl.textContent=Q(e?`map.closeTap`:`map.closeKey`)}relabel(){$1=getComputedStyle(document.body).fontFamily||$1,this.titleEl.textContent=Q(`map.title`),this.setTouch(this.touch),this.legendEl.replaceChildren(a0(n0.you,Q(`map.you`)),a0(n0.closed,Q(`map.closedGate`)),a0(n0.sealedGate,Q(`map.soon`)),this.radioEl),this.radio&&(this.radioEl.textContent=Q(`map.lastRadio`,{area:M1(this.shift.layout,this.radio.area)})),this.shift&&(this.base=l0(this.shift,this.areas,this.reach,!0))}bind(e){this.shift=e;let t=e.g;this.canvas.width=t.w*Q1,this.canvas.height=t.d*Q1,this.areas=o0(e);let n=s0(e);this.reach=n,this.base=l0(e,this.areas,n,!0),this.miniBase=l0(e,this.areas,n,!1,r0),this.radio=null,this.radioEl.textContent=``,this.toggle(!1)}toggle(e){this.open=e??!this.open,this.el.classList.toggle(`hidden`,!this.open),this.open&&this.draw(0)}update(e,t,n){for(let r of t)r.type===`radio`&&(this.radio={area:r.area,until:n+14},this.radioEl.textContent=Q(`map.lastRadio`,{area:M1(e.layout,r.area)}));this.open&&this.draw(n)}draw(e){let t=this.shift,n=this.canvas.getContext(`2d`);if(n.drawImage(this.base,0,0),this.radio&&e<this.radio.until){n.fillStyle=`rgba(233,237,241,${.18+.14*Math.sin(e*6)})`;for(let e of this.areas.get(this.radio.area)??[])n.fillRect(e%t.g.w*Q1,(e/t.g.w|0)*Q1,Q1,Q1)}for(let e of t.gates)d0(n,e);f0(n,t.player)}drawMini(e){let t=this.shift,n=this.mini;if(!t||!n.isConnected)return;let r=Math.round(n.clientWidth*Math.min(2,window.devicePixelRatio||1));if(!r)return;n.width!==r&&(n.width=n.height=r);let i=r/2,a=n.getContext(`2d`),o=t.player;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,r,r),a.save(),a.beginPath(),a.arc(i,i,i-1,0,t0),a.clip(),a.fillStyle=n0.bg,a.fillRect(0,0,r,r);let s=i/e0/Q1;if(a.translate(i,i),a.rotate(o.yaw),a.scale(s,s),a.translate(-o.x*Q1,-o.z*Q1),a.drawImage(this.miniBase,0,0),this.radio&&e<this.radio.until){a.fillStyle=`rgba(233,237,241,${.2+.16*Math.sin(e*6)})`;for(let e of this.areas.get(this.radio.area)??[])a.fillRect(e%t.g.w*Q1,(e/t.g.w|0)*Q1,Q1,Q1)}for(let e of t.gates)d0(a,e);a.restore();let c=r/100;a.fillStyle=`rgba(242,210,46,0.14)`,a.beginPath(),a.moveTo(i,i),a.arc(i,i,i*.75,-Math.PI/2-.5,-Math.PI/2+.5),a.closePath(),a.fill(),a.fillStyle=n0.you,a.beginPath(),a.moveTo(i,i-7*c),a.lineTo(i+5*c,i+5*c),a.lineTo(i,i+2.5*c),a.lineTo(i-5*c,i+5*c),a.closePath(),a.fill();let l=i+Math.sin(o.yaw)*(i-9*c),u=i-Math.cos(o.yaw)*(i-9*c);a.fillStyle=`rgba(8,10,12,0.85)`,a.beginPath(),a.arc(l,u,7*c,0,t0),a.fill(),a.fillStyle=n0.label,a.font=`bold ${Math.round(9*c)}px ${$1}`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(Q(`map.north`),l,u+.5*c)}};function a0(e,t){let n=Z(`i`);return n.style.background=e,Z(`span`,{},n,t)}function o0(e){let t=e.g,n=e.layout.corridorSplit??t.w/2,r=new Map;for(let e=0;e<t.type.length;e++){if(!df(t.type[e]))continue;let i=t.areaNames[t.area[e]]??`corridor`;i===`corridor`&&(i=e%t.w<n?`corridorWest`:`corridorEast`),r.has(i)||r.set(i,[]),r.get(i).push(e)}return r}function s0(e){let t=G1(e.g),n=e.def.spawn;return q1(e.g,e.g.walkP,t.scratch,t.queue,n.x,n.z),t.scratch}function c0(e,t,n,r){let i=e.type[t];if(i===K.PILLAR)return r.pillar;if(i===K.EXIT)return r.exit;if(i===K.GLASS)return r.store;if(!df(i))return null;if(!n)return r.sealed;let a=e.areaNames[e.area[t]];return i===K.ATRIUM?r.atrium:i===K.STAFF||i===K.DOOR||a===`staff`?r.staff:i===K.STORE?r.store:r.corridor}function l0(e,t,n,r,i=n0){let a=e.g,o=document.createElement(`canvas`);o.width=a.w*Q1,o.height=a.d*Q1;let s=o.getContext(`2d`);s.fillStyle=i.bg,s.fillRect(0,0,o.width,o.height);let c=new Set(e.gates.flatMap(e=>e.cells));for(let e=0;e<a.type.length;e++){let t=n[e]<1/0||c.has(e)||a.type[e]===K.GLASS,r=c0(a,e,t,i);r&&(s.fillStyle=r,s.fillRect(e%a.w*Q1,(e/a.w|0)*Q1,Q1,Q1),a.type[e]===K.GLASS&&(s.fillStyle=i.glass,s.fillRect(e%a.w*Q1,(e/a.w|0)*Q1+Q1/2-1,Q1,2)))}s.fillStyle=i.prop;for(let t of e.layout.props){if(!of[t.type].solid)continue;let e=sf(t);n[Math.floor(e.minZ)*a.w+Math.floor(e.minX)]!==1/0&&s.fillRect(e.minX*Q1,e.minZ*Q1,(e.maxX-e.minX)*Q1,(e.maxZ-e.minZ)*Q1)}return r&&u0(s,e,t,n),o}function u0(e,t,n,r){let i=t.g;e.textAlign=`center`,e.textBaseline=`middle`;for(let[a,o]of n){if(a.startsWith(`corridor`)||a===`eastCorridor`)continue;let n=o.some(e=>r[e]<1/0),s=0,c=0;for(let e of o)s+=e%i.w,c+=e/i.w|0;s/=o.length,c/=o.length;let l=o[0],u=1/0;for(let e of o){let t=(e%i.w-s)**2+((e/i.w|0)-c)**2;t<u&&(u=t,l=e)}let d=M1(t.layout,a).replace(/^(the|el|la|los|las|le|les|ang)\s+|^l'/i,``).toUpperCase();e.font=`bold ${a===`staff`?10:13}px ${$1}`,e.fillStyle=n?n0.label:n0.dim,e.fillText(n?d:Q(`map.soonTag`),(l%i.w+.5)*Q1,((l/i.w|0)+.5)*Q1)}}function d0(e,t){let n=t.progress>.5;e.fillStyle=t.sealed?n0.sealedGate:n?n0.closed:n0.gateOpen;let r=t.half*2*Q1,i=n||t.sealed?4:2;t.alongX?e.fillRect((t.cx-t.half)*Q1,t.cz*Q1-i/2,r,i):e.fillRect(t.cx*Q1-i/2,(t.cz-t.half)*Q1,i,r),e.fillStyle=n0.label;for(let n of t.panels)e.fillRect(n.x*Q1-3,(n.z-.3)*Q1-3,6,6)}function f0(e,t){let n=t.x*Q1,r=t.z*Q1,i=-Math.sin(t.yaw),a=-Math.cos(t.yaw);e.fillStyle=n0.you,e.beginPath(),e.moveTo(n+i*11,r+a*11),e.lineTo(n-i*6-a*7,r-a*6+i*7),e.lineTo(n-i*6+a*7,r-a*6-i*7),e.closePath(),e.fill(),e.font=`bold 11px ${$1}`,e.fillText(Q(`map.youTag`),n,r-14)}var p0=[`stick`,`tag`,`light`,`run`,`jump`,`crouch`,`pause`],m0=[.6,1.6],h0=[.2,1],g0=.75,_0=4,v0=(e,t,n)=>Math.min(n,Math.max(t,e)),y0=e=>typeof e==`number`&&Number.isFinite(e);function b0(e){let t=e&&typeof e==`object`?e:{},n=t.items&&typeof t.items==`object`?t.items:{},r={opacity:y0(t.opacity)?v0(t.opacity,...h0):g0,items:{}};for(let e of p0){let t=n[e]??{},i=y0(t.x)&&y0(t.y);r.items[e]={x:i?v0(t.x,0,1):null,y:i?v0(t.y,0,1):null,s:y0(t.s)?v0(t.s,...m0):1}}return r}function x0(e,t){let{w:n,h:r}=t,{l:i,r:a,t:o,b:s}=t.inset,c=Math.min(n,r),l=v0(c*.12,50,82),u={stick:v0(c*.3,110,170),tag:l*1.45,light:l,run:l,jump:l,crouch:l*.9,pause:l*.72},d={};for(let t of p0)d[t]=u[t]*e.items[t].s;let f=n-a,p=r-s,m={stick:[i+26+d.stick/2,p-24-d.stick/2],tag:[f-18-d.tag/2,p-22-d.tag/2],light:[f-18-l*.22-d.light/2,p-36-d.tag-d.light/2],run:[f-32-d.tag-d.run/2,p-16-d.run/2],jump:[f-32-d.tag-d.run/2,p-30-d.run-d.jump/2],crouch:[f-46-d.tag-d.run-d.crouch/2,p-16-d.crouch/2],pause:[f-30-d.pause/2,o+16+d.pause/2]},h={};for(let t of p0){let a=e.items[t],[s,c]=m[t],l=a.x===null?s:a.x*n,u=a.y===null?c:a.y*r,g=d[t]/2+_0;h[t]={x:v0(l,i+g,Math.max(i+g,f-g)),y:v0(u,o+g,Math.max(o+g,p-g)),d:d[t]}}return h}var S0=.14,C0={light:`<svg viewBox="0 0 24 24"><path d="M9 2h6l1 5-2 3v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V10L8 7z"/><circle cx="12" cy="13" r="1.3"/></svg>`,run:`<svg viewBox="0 0 24 24"><path d="M5 18l7-6-7-6M12 18l7-6-7-6"/></svg>`,jump:`<svg viewBox="0 0 24 24"><path d="M12 20V6M6 12l6-6 6 6"/></svg>`,crouch:`<svg viewBox="0 0 24 24"><path d="M6 8l6 6 6-6M5 19h14"/></svg>`,pause:`<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>`};function w0(e){if(e===`stick`)return Z(`div.stick`,{},Z(`div.knob`));if(e===`tag`)return Z(`div.tbtn.tag`,{},Z(`b`,{text:Q(`btn.tag`)}));let t=Z(`div.tbtn.${e}`);return t.innerHTML=C0[e]??``,e!==`pause`&&t.append(Z(`span`,{text:Q(`btn.${e}`)})),t}var T0=null;function E0(){T0||(T0=Z(`div.inset-probe`),document.body.append(T0));let e=getComputedStyle(T0),t=e=>parseFloat(e)||0;return{w:window.innerWidth,h:window.innerHeight,inset:{l:t(e.paddingLeft),r:t(e.paddingRight),t:t(e.paddingTop),b:t(e.paddingBottom)}}}function D0(e,t){let n=e.style;n.left=`${t.x-t.d/2}px`,n.top=`${t.y-t.d/2}px`,n.width=`${t.d}px`,n.height=`${t.d}px`,n.setProperty(`--d`,`${t.d}px`)}var O0=class{constructor(e,t,{onPause:n}){this.input=t,this.base=w0(`stick`),this.knob=this.base.firstChild,this.zone=Z(`div.tzone`),this.btn=Object.fromEntries(p0.filter(e=>e!==`stick`).map(e=>[e,w0(e)])),this.tagLabel=this.btn.tag.firstChild,this.batt=Z(`div.tbatt`),this.el=Z(`div.tctl.hidden`,{},this.zone,this.base,...Object.values(this.btn),this.batt),e.append(this.el),this.layout=b0(null),this.geo=null,this.vp=null,this.stickLeft=!0,this.word=null,this.stickId=null,this.lookId=null,this.origin={x:0,y:0},this.last={x:0,y:0},this.zone.addEventListener(`pointerdown`,e=>this.down(e)),this.zone.addEventListener(`pointermove`,e=>this.move(e)),this.zone.addEventListener(`pointerup`,e=>this.up(e)),this.zone.addEventListener(`pointercancel`,e=>this.up(e)),this.hold(this.btn.tag,()=>t.press(`interact`)),this.hold(this.btn.light,()=>t.press(`flash`)),this.hold(this.btn.pause,()=>n()),this.hold(this.btn.run,()=>{t.runToggle=!t.runToggle}),this.hold(this.btn.jump,()=>t.press(`jump`)),this.hold(this.btn.crouch,()=>{t.crouchToggle=!t.crouchToggle}),window.addEventListener(`resize`,()=>this.relayout()),this.relayout()}hold(e,t){e.addEventListener(`pointerdown`,n=>{n.preventDefault(),n.stopPropagation(),e.classList.add(`down`),t()});let n=()=>e.classList.remove(`down`);e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`pointerleave`,n)}show(e){this.el.classList.toggle(`hidden`,!e),e?this.relayout():this.release()}setLayout(e){this.layout=b0(e),this.relayout()}relayout(){this.vp=E0(),this.geo=x0(this.layout,this.vp),this.el.style.setProperty(`--o`,this.layout.opacity);for(let[e,t]of Object.entries(this.btn))D0(t,this.geo[e]);this.stickLeft=this.geo.stick.x<this.vp.w/2,this.stickId===null&&D0(this.base,this.geo.stick),k0(this.batt,this.geo.pause,this.vp.w)}relabel(){for(let e of[`light`,`run`,`jump`,`crouch`])this.btn[e].querySelector(`span`).textContent=Q(`btn.${e}`);this.word=null}release(){this.lookId=null,this.resetStick()}resetStick(){this.stickId=null,this.input.stick.x=0,this.input.stick.y=0,this.input.runToggle=!1,this.base.classList.remove(`active`),this.knob.style.transform=``,this.geo&&D0(this.base,this.geo.stick)}down(e){e.preventDefault();let t=window.innerWidth,n=this.stickLeft?e.clientX<t*.45:e.clientX>t*.55;if(n&&this.stickId===null){this.stickId=e.pointerId;let n=this.geo.stick.d,r=n/2+6;this.origin.x=Math.min(t-r,Math.max(r,e.clientX)),this.origin.y=Math.min(window.innerHeight-r,Math.max(r,e.clientY)),D0(this.base,{x:this.origin.x,y:this.origin.y,d:n}),this.base.classList.add(`active`),this.steer(e),this.capture(e)}else!n&&this.lookId===null&&(this.lookId=e.pointerId,this.last.x=e.clientX,this.last.y=e.clientY,this.capture(e))}capture(e){try{this.zone.setPointerCapture(e.pointerId)}catch{}}move(e){e.pointerId===this.stickId?this.steer(e):e.pointerId===this.lookId&&(this.input.touchLook(e.clientX-this.last.x,e.clientY-this.last.y),this.last.x=e.clientX,this.last.y=e.clientY)}up(e){e.pointerId===this.stickId?this.resetStick():e.pointerId===this.lookId&&(this.lookId=null)}steer(e){let t=this.geo.stick.d*.42,n=e.clientX-this.origin.x,r=e.clientY-this.origin.y,i=Math.hypot(n,r);i>t&&(n*=t/i,r*=t/i),this.knob.style.transform=`translate(${n}px, ${r}px)`;let a=Math.min(1,i/t),o=a<S0?0:(a-S0)/.86/Math.max(a,1e-6);this.input.stick.x=n/t*o,this.input.stick.y=-r/t*o}update(e,t){t!==this.word&&(this.word=t,this.tagLabel.textContent=Q(`btn.${t||`tag`}`),this.btn.tag.classList.toggle(`ready`,!!t)),this.btn.light.classList.toggle(`on`,e.flashOn),this.btn.light.classList.toggle(`low`,e.battery<.2),this.btn.run.classList.toggle(`on`,this.input.runToggle),this.btn.run.classList.toggle(`tired`,e.exhausted),this.btn.crouch.classList.toggle(`on`,!!this.input.crouchToggle),e.exhausted&&(this.input.runToggle=!1)}};function k0(e,t,n){let r=e.style;r.top=`${t.y}px`,t.x>n/2?(r.left=``,r.right=`${n-(t.x-t.d/2)+10}px`):(r.right=``,r.left=`${t.x+t.d/2+10}px`)}var A0=new Set([`shove`,`struggle`,`escape`,`dead`]),j0=class{constructor(e,t){this.input=t,this.touch=!1,this.holding=!1,this.zone=Z(`div.szone`),this.needle=Z(`div.sneedle`),this.fill=Z(`i`),this.tip=Z(`p.stip`),this.key=Z(`kbd.skey`,{text:`SPACE`}),this.btn=Z(`button.shold`,{type:`button`}),this.el=Z(`div.struggle.hidden`,{"aria-hidden":`true`},Z(`div.sprog`,{},this.fill),Z(`div.srow`,{},Z(`div.strack`,{},this.zone,this.needle),this.key),this.tip,this.btn),this.bindHold(),this.relabel(),e.append(this.el)}bindHold(){let e=e=>{this.holding=e,this.btn.classList.toggle(`down`,e),this.input.setStruggle?.(e)};this.btn.addEventListener(`pointerdown`,t=>{t.preventDefault(),this.btn.setPointerCapture(t.pointerId),e(!0)});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])this.btn.addEventListener(t,()=>e(!1));this.release=()=>this.holding&&e(!1)}relabel(){this.btn.textContent=Q(`struggle.hold`),this.tip.textContent=Q(`struggle.tip`)}setTouch(e){this.touch=e,this.el.classList.toggle(`touch`,e)}update(e){let t=e?.player?.grab,n=!!t&&A0.has(t.phase);if(this.el.classList.toggle(`hidden`,!n),!n){this.release();return}let r=this.el.style;r.setProperty(`--lo`,t.zoneLo.toFixed(3)),r.setProperty(`--hi`,t.zoneHi.toFixed(3)),r.setProperty(`--m`,t.meter.toFixed(3)),r.setProperty(`--p`,t.progress.toFixed(3));let i=t.meter>=t.zoneLo&&t.meter<=t.zoneHi,a=this.el.classList;a.toggle(`in`,i&&t.phase===`struggle`),a.toggle(`shove`,t.phase===`shove`),a.toggle(`won`,t.phase===`escape`),a.toggle(`lost`,t.phase===`dead`),a.toggle(`first`,!!t.first),t.phase!==`struggle`&&this.release()}};function M0(){let e=document;return!!(e.fullscreenEnabled||e.webkitFullscreenEnabled)}function N0(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function P0(){let e=document;if(N0()){(e.exitFullscreen||e.webkitExitFullscreen)?.call(e);return}let t=e.documentElement,n=(t.requestFullscreen||t.webkitRequestFullscreen)?.call(t,{navigationUI:`hide`});Promise.resolve(n).then(()=>screen.orientation?.lock?.(`landscape`)).catch(()=>{})}function F0(){return M0()?Z(`button`,{onClick:P0},`Fullscreen (test)`):null}var I0=Math.PI,L0=I0/2,R0=-I0/2,z0=I0,B0={southWing:`sealed`,westLink:`sealed`},V0={westLink:`sealed`,westLinkSouth:`sealed`,glowFront:`sealed`,harlowsA:`sealed`,harlowsB:`sealed`,dockHall:`sealed`,dockShutter:`sealed`,harlowsBack:`sealed`},H0=(e,t={})=>({...Object.fromEntries(Object.entries(V0).filter(([t])=>!e.includes(t))),...t}),U0=(e,t,n=L0,r=1.2)=>({kind:`skate`,outfit:`trackGreen`,label:`Green track jacket (skateboard)`,start:{x:e,z:t,heading:n,delay:r}}),W0=(e,t,n,r={})=>({kind:`run`,outfit:e,label:t,start:{hideIn:n},...r}),G0=[{id:1,name:`Closing Time`,mall:`meridian`,layout:`mallMain`,duration:300,spawn:{x:59.5,z:19,yaw:L0},gates:{eastWing:`sealed`,eastStaff:`sealed`,...B0},decoys:{sportsWindow:2,sportsCorner:1,clothingWindowA:3,clothingWindowB:2},targets:[U0(42,17.6),W0(`hoodieNavy`,`Navy hoodie`,`sportsWindow`)]},{id:2,name:`Half Closed`,mall:`meridian`,layout:`mallMain`,duration:360,spawn:{x:59.5,z:19,yaw:L0},gates:{corridor:`stuck`,eastWing:`sealed`,eastStaff:`sealed`,...B0},decoys:{sportsWindow:2,sportsCorner:1,clothingWindowA:2,clothingWindowB:2,clothingAisle:1},targets:[U0(37,19.5,L0,.6),W0(`hoodieNavy`,`Navy hoodie`,`clothingWindowB`),W0(`denim`,`Denim jacket`,`staffEnd`)]},{id:3,name:`East Wing`,mall:`meridian`,layout:`mallMain`,duration:420,spawn:{x:95.5,z:19,yaw:L0},gates:{...B0},decoys:{sportsWindow:2,clothingWindowA:2,clothingWindowB:2,electronicsWindow:2,furnitureShow:2,foodCourt:1},targets:[U0(78,18.5),W0(`hoodieNavy`,`Navy hoodie`,`electronicsWindow`),W0(`denim`,`Denim jacket`,`furnitureShow`),W0(`jacketOlive`,`Olive jacket`,`clothingWindowB`)]},{id:4,name:`South Wing`,mall:`meridian`,layout:`mallMain`,duration:420,spawn:{x:72.5,z:27,yaw:z0},gates:H0([]),decoys:{silkWindow:2,silkWindowB:2,strideWindow:2,strideFloor:1,southCourt:1,electronicsWindow:2},targets:[U0(60,41.5),W0(`robeSilk`,`Silk robe`,`silkWindow`),W0(`tracksuit`,`Blue tracksuit`,`strideWindowB`),W0(`hoodieNavy`,`Navy hoodie`,`electronicsWindow`)]},{id:5,name:`Fitting Room`,mall:`meridian`,layout:`mallMain`,duration:420,spawn:{x:72.5,z:41.5,yaw:L0},gates:H0([],{strideFront:`closed`}),decoys:{silkWindow:3,silkWindowB:2,silkFloor:1,strideWindow:2,southCourt:2,foodCourt:1},moments:[{type:`fittingRoom`,booth:`silk2`,outfits:[`cardigan`,`blazerGrey`]}],targets:[U0(30,41.5,R0),W0(`puffer`,`Puffer jacket`,`strideWindow`)]},{id:6,name:`Lovebirds`,mall:`meridian`,layout:`mallMain`,duration:450,spawn:{x:59.5,z:19,yaw:L0},gates:H0([`westLink`,`westLinkSouth`]),decoys:{foodCourt:2,sportsWindow:2,clothingWindowA:2,silkWindowB:2,strideWindowB:2,southCourt:1},moments:[{type:`couple`}],targets:[{kind:`run`,outfit:`denim`,label:`Denim jacket`,partner:1,start:{x:70.5,z:23,heading:0,delay:2}},{kind:`run`,outfit:`raincoat`,label:`Yellow raincoat`,partner:0,start:{x:71.5,z:23,heading:0,delay:2}},W0(`jacketOlive`,`Olive jacket`,`sportsWindow`),W0(`puffer`,`Puffer jacket`,`silkFloor`)]},{id:7,name:`Hands Off`,mall:`meridian`,layout:`mallMain`,duration:450,spawn:{x:72.5,z:34,yaw:z0},gates:H0([`westLink`,`westLinkSouth`],{corridor:`stuck`}),grab:{delay:2.5},decoys:{strideWindow:3,strideWindowB:2,silkWindow:2,silkFloor:1,southCourt:2,furnitureShow:2},targets:[U0(85,41.5),W0(`hoodieNavy`,`Navy hoodie`,`strideFloor`),W0(`cardigan`,`Knit cardigan`,`silkWindowB`),W0(`tracksuit`,`Blue tracksuit`,`furnitureShow`)]},{id:8,name:`Wet Floor`,mall:`meridian`,layout:`mallMain`,duration:480,spawn:{x:20,z:41.5,yaw:R0},gates:H0([`westLink`,`westLinkSouth`]),grab:{delay:2.5},moments:[{type:`fakeScare`,area:`southCorridor`}],decoys:{strideWindow:2,silkWindow:2,silkWindowB:2,southCourt:2,foodCourt:2,clothingWindowB:2},targets:[U0(50,39.6,R0,2),W0(`raincoat`,`Yellow raincoat`,`southCourt`),W0(`blazerGrey`,`Grey blazer`,`clothingWindowB`),W0(`puffer`,`Puffer jacket`,`silkWindow`)]},{id:9,name:`Glow Pharmacy`,mall:`meridian`,layout:`mallMain`,duration:480,spawn:{x:72.5,z:41.5,yaw:R0},gates:H0([`westLink`,`westLinkSouth`,`glowFront`]),grab:{delay:2.2},decoys:{glowWindow:2,glowWindowB:3,glowAisle:2,strideWindowB:2,silkWindow:2,electronicsWindow:2},targets:[U0(90,41.5),W0(`labCoat`,`White lab coat`,`glowAisle`),W0(`cardigan`,`Knit cardigan`,`glowWindow`),W0(`blazerGrey`,`Grey blazer`,`strideWindowB`),W0(`puffer`,`Puffer jacket`,`silkWindowB`)]},{id:10,name:`Harlow's`,mall:`meridian`,layout:`mallMain`,duration:540,spawn:{x:72.5,z:41.5,yaw:L0},gates:H0([`westLink`,`westLinkSouth`,`glowFront`,`harlowsA`,`harlowsB`]),grab:{delay:2.2},decoys:{harlowsFloor:18,harlowsWindowA:4,harlowsWindowB:4,southCourt:2,glowWindow:2},targets:[U0(40,41.5,R0),W0(`robeSilk`,`Silk robe`,`harlowsFloor`),W0(`tracksuit`,`Blue tracksuit`,`harlowsFloor`),W0(`blazerGrey`,`Grey blazer`,`harlowsWindowA`),W0(`raincoat`,`Yellow raincoat`,`harlowsWindowB`),W0(`labCoat`,`White lab coat`,`glowAisle`)]},{id:11,name:`Evil Shift`,mall:`meridian`,layout:`mallMain`,duration:540,spawn:{x:72.5,z:27,yaw:z0},gates:H0([`westLink`,`westLinkSouth`,`glowFront`,`harlowsA`,`harlowsB`,`dockHall`,`harlowsBack`,`dockShutter`],{dockShutter:`stuck`}),grab:{delay:1.8},evil:!0,decoys:{dockLine:7,harlowsFloor:12,glowAisle:2,foodCourt:2,strideWindow:3},targets:[U0(88,70.5,L0,3),W0(`overalls`,`Work overalls`,`dockLine`),W0(`raincoat`,`Yellow raincoat`,`dockHall`),W0(`labCoat`,`White lab coat`,`glowAisle`),W0(`hoodieNavy`,`Navy hoodie`,`harlowsFloor`)]},{id:12,name:`Employee of the Month`,mall:`meridian`,layout:`mallMain`,duration:600,spawn:{x:59.5,z:19,yaw:L0},gates:{},grab:{delay:2},finale:`employeeOfMonth`,decoys:{harlowsFloor:16,harlowsWindowA:3,dockLine:4,silkWindow:2,clothingWindowA:2,foodCourt:2},targets:[{kind:`boss`,outfit:`suitBoss`,label:`The Floor Manager`,tags:3,start:{hideIn:`harlowsFloor`}},U0(72.5,41.5),W0(`robeSilk`,`Silk robe`,`silkWindowB`),W0(`overalls`,`Work overalls`,`dockLine`)]}],$=Math.PI,K0=(e,t,n,r,i,a)=>a?{t:e,r:[t,n,r,i],id:a}:{t:e,r:[t,n,r,i]};function q0({id:e,name:t,x:n,z:r,w:i,d:a,side:o,doors:s,back:c,sealedText:l}){let u=o===`north`?r+a:r-1,d=o===`north`?1:-1,f=[K0(`store`,n,r,i,a,e),K0(`glass`,n,u,i,1)],p=[];s.forEach(([t,n],r)=>{f.push(K0(`store`,t,u,n,1,e));let i=s.length>1?String.fromCharCode(65+r):``;p.push({id:`${e}Front${i}`,kind:`shutter`,r:[t,u,n,1],sealedText:l})});let m=[];if(c!==void 0){let t=o===`north`?r-1:r+a;f.push(K0(`door`,c,t,2,1,`staff`)),p.push({id:`${e}Back`,kind:`door`,r:[c,t,2,1]}),m.push({x:c+1,y:2.95,z:o===`north`?r:r+a,face:o===`north`?1:-1})}return{areas:f,gates:p,signs:[{kind:`store`,text:t.toUpperCase(),x0:n,x1:n+i,z:u,face:d}],doorSigns:m}}function J0(e,t,n,r,{y:i=4.17,power:a=1,len:o=1.6,flicker:s}={}){let c=[];for(let l=e;l<=t;l+=n)c.push({x:l,z:r,y:i,power:a,len:o,...s?{flicker:s}:{}});return c}function Y0(e,t,n,r,i){return J0(e,t,n,0,i).map(e=>({...e,x:r,z:e.x}))}function X0(e,t,n){let r=n>0?0:$,i=t-n*.4;return[[e-1.4,i,r+.2],[e,t,r],[e+1.4,i,r-.2]]}function Z0(e){let t={areas:[],gates:[],props:[],displays:[],lights:[],signs:[],doorSigns:[],pillars:[],areaLabels:{}};for(let n of e)for(let e of Object.keys(t))n[e]&&(e===`areaLabels`?Object.assign(t.areaLabels,n[e]):t[e].push(...n[e]));return t}function Q0(e){return Z0(e)}var $0=`SUNSET COURT - OPENING SOON`,ev=`EAST PROMENADE - OPENING SOON`,tv=[K0(`facade`,15,3,134,16),K0(`facade`,15,77,120,16),K0(`facade`,135,27,14,64),K0(`facade`,23,27,33,42),K0(`facade`,94,27,33,42),K0(`staff`,16,1,132,2,`staff`),K0(`staff`,16,93,83,2,`staff`)],nv={areas:[K0(`atrium`,3,40,12,16,`entrance`),K0(`exit`,2,43,1,10),K0(`corridor`,15,19,8,58,`westProm`),K0(`exit`,14,21,1,4),K0(`corridor`,23,19,125,8,`northProm`),K0(`exit`,148,20,1,6),K0(`corridor`,23,69,104,8,`southProm`),K0(`corridor`,127,19,8,58,`eastProm`),K0(`atrium`,56,27,38,42,`court`),K0(`staff`,52,3,2,15,`staff`),K0(`door`,52,18,2,1,`staff`),K0(`staff`,140,3,2,15,`staff`),K0(`door`,140,18,2,1,`staff`)],gates:[{id:`northMid`,kind:`shutter`,r:[55,19,1,8],sealedText:$0},{id:`southMid`,kind:`shutter`,r:[55,69,1,8],sealedText:$0},{id:`northEast`,kind:`shutter`,r:[105,19,1,8],sealedText:ev},{id:`southEast`,kind:`shutter`,r:[105,69,1,8],sealedText:ev},{id:`staffLinkWest`,kind:`door`,r:[52,18,2,1]},{id:`staffLinkEast`,kind:`door`,r:[140,18,2,1]}],pillars:[...[30,48,60,76,100,124,132].flatMap(e=>[[e,19],[e,26]]),[15,32],[22,32],[15,64],[22,64],[127,36],[134,36],[127,62],[134,62],...[26,48,100,124].flatMap(e=>[[e,69],[e,76]]),[62,33],[87,33],[62,62],[87,62]],lights:[...J0(27,143,8,23),...J0(27,123,8,73),...Y0(31,67,8,19),...Y0(31,67,8,131),...[34,47.5,61].flatMap(e=>[64,75,86].map(t=>({x:t,z:e,y:6.3,power:1.15,len:1.6}))),{x:9,z:44,y:6.3,power:1.1,len:1.6},{x:9,z:51,y:6.3,power:1.1,len:1.6},...J0(24,144,20,1.5,{y:2.77,power:.16,len:1}),...J0(24,94,14,93.5,{y:2.77,power:.16,len:1}),{x:53,z:10,y:2.77,power:.2,len:1,flicker:!0},{x:141,z:10,y:2.77,power:.16,len:1}],props:[{type:`desk`,x:9,z:41.5,rot:0},{type:`planter`,x:4,z:41},{type:`planter`,x:4,z:54.5},{type:`bench`,x:9,z:54.4,rot:$},{type:`bench`,x:34,z:25.4,rot:0},{type:`planter`,x:46,z:19.6},{type:`bin`,x:36,z:19.6},{type:`bench`,x:82,z:19.6,rot:$},{type:`planter`,x:104,z:19.6},{type:`bin`,x:120,z:25.4},{type:`bench`,x:46,z:75.4,rot:0},{type:`planter`,x:32,z:69.6},{type:`bin`,x:76,z:75.4},{type:`bench`,x:104,z:69.6,rot:$},{type:`planter`,x:124,z:72.5},{type:`bench`,x:15.4,z:58,rot:$/2},{type:`bin`,x:22.6,z:36},{type:`bench`,x:134.6,z:44,rot:$/2},{type:`planter`,x:127.6,z:56},{type:`wetSign`,x:118,z:24.4,rot:.4},{type:`hangSign`,x:19,z:30,rot:$/2},{type:`hangSign`,x:131,z:30,rot:$/2},{type:`fountain`,x:75,z:47.5},{type:`playIsland`,x:75,z:58},{type:`planter`,x:71,z:44},{type:`planter`,x:79,z:44},{type:`planter`,x:71,z:51},{type:`planter`,x:79,z:51},{type:`bench`,x:66,z:47.5,rot:$/2},{type:`bench`,x:84,z:47.5,rot:$/2},{type:`kiosk`,x:75,z:33},{type:`bench`,x:70,z:62,rot:0},{type:`bench`,x:80,z:62,rot:0},{type:`boxes`,x:20,z:1.35},{type:`cart`,x:66,z:2.6},{type:`boxes`,x:98,z:1.4},{type:`boxes`,x:135,z:2.6},{type:`cart`,x:44,z:93.4},{type:`boxes`,x:90,z:94.6}],displays:[{id:`entranceGreeter`,slots:[[12.5,42.2,-$/2]]},{id:`courtIsland`,slots:[[71.2,47.5,-$/2],[78.8,47.5,$/2],[75,43.7,$],[75,51.3,0]]},{id:`courtBenches`,slots:[[62,38,.4],[88,38,-.4],[62,57,$-.4],[88,57,$+.4]]},{id:`courtCouple`,slots:[[61.4,38,.4],[62.6,38,.4]]},{id:`staffNorthEnd`,slots:[[146.4,1.6,-$/2]]},{id:`staffSouthEnd`,slots:[[97.4,93.6,-$/2]]}],doorSigns:[{x:53,y:3.15,z:19,face:1},{x:141,y:3.15,z:19,face:1}],areaLabels:{entrance:`the entrance hall`,westProm:`the west promenade`,northProm:`the north promenade`,southProm:`the south promenade`,eastProm:`the east promenade`,court:`Sunset Court`,staff:`the staff corridor`}},rv=Q0([q0({id:`fashionHall`,name:`Fashion Hall`,x:16,z:4,w:35,d:14,side:`north`,doors:[[22,5],[40,5]],back:30}),q0({id:`foodHall`,name:`Food Hall`,x:58,z:4,w:44,d:14,side:`north`,doors:[[64,8],[88,8]],back:80,sealedText:`FOOD HALL - OPENING SOON`}),q0({id:`kickback`,name:`Kickback Outlet`,x:104,z:4,w:26,d:14,side:`north`,doors:[[114,5]],back:120,sealedText:`KICKBACK OUTLET - OPENING SOON`})]),iv=(e,t,n=.22)=>({x:e,z:t,y:3.17,power:n,len:1.2}),av={...rv,lights:[iv(25,10.5),iv(42,10.5),iv(68,9,.24),iv(80,6,.24),iv(92,9,.24),iv(112,10,.2),iv(124,10,.2)],props:[...[19,33,47.5].map(e=>({type:`platform`,x:e,z:16.5})),...[20,24,28,36,40,44].flatMap(e=>[8,11.5].map(t=>({type:`rack`,x:e,z:t}))),{type:`table`,x:33,z:9.5},{type:`table`,x:48,z:9.5},{type:`counter`,x:47,z:5},...[6,7.5,9].map(e=>({type:`shelf`,x:16.3,z:e,rot:$/2})),...[62,68,74,86,92,98].map(e=>({type:`counter`,x:e,z:4.6})),{type:`kiosk`,x:80,z:10.5},...[63,68,73,87,92,97].flatMap(e=>[9,13.5].map(t=>({type:`foodTable`,x:e,z:t}))),{type:`shoeWall`,x:107.5,z:4.3},{type:`shoeWall`,x:126,z:4.3},{type:`table`,x:110,z:10},{type:`table`,x:123,z:10},{type:`tryBench`,x:116.5,z:9.5},{type:`footStool`,x:116.5,z:10.4},{type:`counter`,x:127.5,z:12.5},{type:`platform`,x:108,z:16.5},{type:`platform`,x:124,z:16.5}],displays:[{id:`fashionWindowA`,slots:X0(19,16.8,1)},{id:`fashionWindowB`,slots:X0(33,16.8,1)},{id:`fashionWindowC`,slots:X0(47.5,16.8,1)},{id:`fashionAisle`,slots:[[26,9.75,$/2],[38,9.75,-$/2],[42,6,0]]},{id:`foodTables`,slots:[[63,10.75,$],[68,7.4,0],[73,15.2,$],[87,7.4,0],[92,15.2,$],[97,11.25,$]]},{id:`foodWindow`,slots:[[60.5,16.6,0],[76,16.6,0],[100,16.6,0]]},{id:`kickbackWindow`,slots:[...X0(108,16.8,1),...X0(124,16.8,1)]},{id:`kickbackFloor`,slots:[[112.5,13,$/2],[120,7,0]]}],areaLabels:{fashionHall:`Fashion Hall`,foodHall:`the food hall`,kickback:`Kickback Outlet`}},ov=`SUNSET COURT - OPENING SOON`,sv=`EAST PROMENADE - OPENING SOON`,cv=Q0([q0({id:`clearance`,name:`Clearance Barn`,x:24,z:28,w:31,d:17,side:`south`,doors:[[36,6]],back:44,sealedText:`CLEARANCE BARN - OPENING SOON`}),q0({id:`denim`,name:`Denim Depot`,x:24,z:52,w:31,d:16,side:`north`,doors:[[36,6]],back:30,sealedText:`DENIM DEPOT - OPENING SOON`}),q0({id:`bytebarn`,name:`Bytebarn Electronics`,x:95,z:28,w:31,d:17,side:`south`,doors:[[108,6]],back:116,sealedText:`BYTEBARN - OPENING SOON`}),q0({id:`hearth`,name:`Hearth & Home`,x:95,z:52,w:31,d:16,side:`north`,doors:[[108,6]],back:104,sealedText:`HEARTH & HOME - OPENING SOON`})]),lv=(e,t)=>({x:e,z:t,y:3.17,power:.2,len:1.2}),uv={...cv,areas:[...cv.areas,K0(`corridor`,23,46,33,5,`westPass`),K0(`corridor`,94,46,33,5,`eastPass`)],gates:[...cv.gates,{id:`courtWest`,kind:`shutter`,r:[55,46,1,5],sealedText:ov},{id:`courtEast`,kind:`shutter`,r:[94,46,1,5],sealedText:sv}],lights:[...J0(28,52,8,48,{power:.8}),...J0(98,122,8,48,{power:.8}),lv(32,36),lv(47,36),lv(32,59),lv(47,59),lv(102,36),lv(120,36),lv(102,59),lv(118,59)],props:[{type:`saleBin`,x:36,z:42},{type:`saleBin`,x:40,z:42},{type:`saleBin`,x:44,z:42.5},{type:`platform`,x:27.5,z:29.4},{type:`platform`,x:49.5,z:29.4},...[[28,34],[32,34],[28,38],[32,38],[46,36],[50,36],[46,40],[50,40]].map(([e,t])=>({type:`rack`,x:e,z:t})),{type:`table`,x:40,z:33},{type:`table`,x:40,z:38},{type:`boxes`,x:25,z:43.5},{type:`boxes`,x:26.2,z:43.5},{type:`counter`,x:51.5,z:43.5},{type:`platform`,x:27.5,z:66.5},{type:`platform`,x:49.5,z:66.5},...[29,33,45,49].flatMap(e=>[57,61].map(t=>({type:`rack`,x:e,z:t}))),{type:`table`,x:39.5,z:56},{type:`counter`,x:51.5,z:53.5},{type:`platform`,x:98.5,z:29.4},{type:`platform`,x:121.5,z:29.4},...[100,104,118,122].flatMap(e=>[34,39].map(t=>({type:`gondola`,x:e,z:t}))),{type:`tvWall`,x:106,z:44.88},{type:`counter`,x:123,z:43.4},{type:`platform`,x:98.5,z:66.5},{type:`platform`,x:121.5,z:66.5},{type:`sofa`,x:100,z:57,rot:0},{type:`sofa`,x:100,z:61.5,rot:$},{type:`bed`,x:120,z:56.5},{type:`bed`,x:120,z:61.5,rot:$},{type:`wardrobe`,x:95.4,z:55,rot:$/2},{type:`wardrobe`,x:95.4,z:57,rot:$/2},{type:`table`,x:110,z:58},{type:`counter`,x:123.5,z:53.5},{type:`bench`,x:40,z:50.6,rot:$},{type:`bench`,x:112,z:50.6,rot:$}],displays:[{id:`clearanceWindowA`,slots:X0(27.5,28.9,-1)},{id:`clearanceWindowB`,slots:X0(49.5,28.9,-1)},{id:`clearanceAisle`,slots:[[36,36,$/2],[43,31,$],[38,42.5,0]]},{id:`denimWindowA`,slots:X0(27.5,66.8,1)},{id:`denimWindowB`,slots:X0(49.5,66.8,1)},{id:`denimAisle`,slots:[[39.5,60,$/2],[37,54,0]]},{id:`bytebarnWindowA`,slots:X0(98.5,28.9,-1)},{id:`bytebarnWindowB`,slots:X0(121.5,28.9,-1)},{id:`bytebarnAisle`,slots:[[111,36.5,$/2],[110,42.5,0]]},{id:`hearthCouple`,slots:[[109.4,62.5,0],[110.6,62.5,0]]},{id:`hearthWindowA`,slots:X0(98.5,66.8,1)},{id:`hearthWindowB`,slots:X0(121.5,66.8,1)},{id:`hearthShow`,slots:[[104.5,59.5,-$/2],[115.5,59.5,$/2],[110,62.5,0]]}],areaLabels:{clearance:`Clearance Barn`,denim:`Denim Depot`,bytebarn:`Bytebarn Electronics`,hearth:`Hearth & Home`,westPass:`the west passage`,eastPass:`the east passage`}},dv=Q0([q0({id:`cinema`,name:`Sunset Cinemas`,x:16,z:78,w:36,d:6,side:`south`,doors:[[30,6]],sealedText:`SUNSET CINEMAS - OPENING SOON`}),q0({id:`kidsville`,name:`Kidsville`,x:56,z:78,w:42,d:14,side:`south`,doors:[[64,6],[84,6]],back:76,sealedText:`KIDSVILLE - OPENING SOON`}),q0({id:`outletSports`,name:`Outlet Sports`,x:136,z:28,w:12,d:62,side:`south`,doors:[[139,5]],sealedText:`OUTLET SPORTS - OPENING SOON`})]),fv=(e,t,n,r=3.17,i=1.2)=>({x:e,z:t,y:r,power:n,len:i}),pv={...dv,areas:[...dv.areas,K0(`store`,18,85,32,7,`cinema`),K0(`door`,22,84,2,1,`cinema`),K0(`door`,44,84,2,1,`cinema`),K0(`door`,34,92,2,1,`staff`),K0(`staff`,100,78,34,14,`parking`),K0(`staff`,112,77,8,1,`parking`),K0(`exit`,110,92,10,1),K0(`staff`,134,84,1,2,`parking`),K0(`door`,135,84,1,2,`parking`),K0(`store`,135,50,1,4,`outletSports`)],gates:[...dv.gates,{id:`theaterA`,kind:`door`,r:[22,84,2,1]},{id:`theaterB`,kind:`door`,r:[44,84,2,1]},{id:`cinemaBack`,kind:`door`,r:[34,92,2,1]},{id:`parkingGate`,kind:`shutter`,r:[112,77,8,1],sealedText:`PARKING - CLOSED`},{id:`parkingSports`,kind:`door`,r:[135,84,1,2]},{id:`outletSportsSide`,kind:`shutter`,r:[135,50,1,4],sealedText:`OUTLET SPORTS - OPENING SOON`}],signs:[...dv.signs,{kind:`store`,text:`PARKING`,x0:108,x1:124,z:77,face:-1}],doorSigns:[...dv.doorSigns,{x:35,y:2.95,z:92,face:-1}],pillars:[[106,82],[106,88],[120,82],[120,88],[127,82],[127,88]],lights:[fv(24,80.5,.2),fv(44,80.5,.2),fv(23,85.4,.05,2.7,.6),fv(45,85.4,.05,2.7,.6),fv(66,84.5,.22),fv(88,84.5,.22),fv(77,82,.2),fv(106,80.5,.1,2.7,1),fv(116,85,.06,2.7,1),{...fv(127,85,.08,2.7,1),flicker:!0},...Y0(34,84,10,142,{y:3.17,power:.28,len:1.4})],props:[{type:`counter`,x:38,z:82},{type:`planter`,x:26,z:79.2},{type:`planter`,x:44,z:79.2},{type:`bench`,x:20,z:80.5,rot:0},...[21.3,25.7,29.9,38.1,42.5,46.9].flatMap(e=>[87,89.4].map(t=>({type:`cinemaRow`,x:e,z:t}))),{type:`cinemaScreen`,x:34,z:91.8,rot:$},{type:`playground`,x:77,z:85.5},...[58,59.5,61,92,93.5,95].map(e=>({type:`shelf`,x:e,z:90.7})),{type:`gondola`,x:62,z:84},{type:`gondola`,x:92,z:84},{type:`table`,x:68,z:86.5},{type:`table`,x:86,z:86.5},{type:`platform`,x:60.4,z:79.4},{type:`platform`,x:93,z:79.4},...[103.2,108.8,123.4,130.6].map(e=>({type:`car`,x:e,z:80.3})),...[103.2,124,131].map(e=>({type:`car`,x:e,z:88.9,rot:$})),{type:`boxes`,x:133.4,z:79},{type:`cart`,x:101,z:84.5},...[34,38,42,58,62,66,72,76,80].flatMap(e=>[{type:`rack`,x:138.5,z:e,rot:$/2},{type:`rack`,x:145.5,z:e,rot:$/2}]),{type:`boardRack`,x:147.85,z:46,rot:$/2},{type:`boardRack`,x:147.85,z:54,rot:$/2},{type:`platform`,x:145.4,z:29.4},{type:`counter`,x:137.2,z:87,rot:$/2}],displays:[{id:`cinemaLobby`,slots:[[18.6,79,$],[49.4,79,$],[33,82.6,0]]},{id:`cinemaSeats`,slots:[[24,88.2,0],[28,88.2,0],[40,88.2,0],[44,88.2,0],[24,90.6,0],[44,90.6,0]]},{id:`kidsWindowA`,slots:X0(60.4,79,-1)},{id:`kidsWindowB`,slots:X0(93,79,-1)},{id:`kidsPlay`,slots:[[73.2,85.5,-$/2],[80.8,85.5,$/2],[77,88.8,0]]},{id:`kidsShelf`,slots:[[60,88.6,$],[94,88.6,$]]},{id:`parkingBays`,slots:[[105.3,90.6,$],[126,85.2,$/2],[126.3,79.4,0],[130,85.6,-$/2]]},{id:`sportsWindow`,slots:X0(145.4,28.9,-1)},{id:`sportsAisle`,slots:[[141,40,$/2],[143,56,-$/2],[141,70,$/2],[143,84,$]]}],areaLabels:{cinema:`Sunset Cinemas`,kidsville:`Kidsville`,parking:`the parking garage`,outletSports:`Outlet Sports`}},mv=Z0([{areas:tv},nv,av,uv,pv]),hv={id:`sunset`,w:150,d:96,night:{x:-2,z:47.5},...mv,pillars:{xs:[],zs:[],list:mv.pillars}},gv={court:[`northMid`,`southMid`,`courtWest`],east:[`northEast`,`southEast`,`courtEast`,`staffLinkEast`],foodHall:[`foodHallFrontA`,`foodHallFrontB`,`foodHallBack`],kickback:[`kickbackFront`,`kickbackBack`],clearance:[`clearanceFront`,`clearanceBack`],denim:[`denimFront`,`denimBack`],bytebarn:[`bytebarnFront`,`bytebarnBack`],hearth:[`hearthFront`,`hearthBack`],cinema:[`cinemaFront`,`cinemaBack`],kidsville:[`kidsvilleFrontA`,`kidsvilleFrontB`,`kidsvilleBack`],outletSports:[`outletSportsFront`,`outletSportsSide`],parking:[`parkingGate`,`parkingSports`]},_v=Math.PI,vv=-_v/2,yv=0,bv=_v,xv=_v/2,Sv=-_v/2,Cv=0,wv={x:9,z:47.5,yaw:vv},Tv={x:75,z:40,yaw:yv};function Ev(...e){let t={};for(let[n,r]of Object.entries(gv))if(!e.includes(n))for(let e of r)t[e]=`sealed`;return t}var Dv=(e,t,n,r=1.2,i=`trackGreen`,a=`Green track jacket (skateboard)`)=>({kind:`skate`,outfit:i,label:a,start:{x:e,z:t,heading:n,delay:r}}),Ov=(e,t,n,r={})=>({kind:`run`,outfit:e,label:t,start:{hideIn:n},...r}),kv=(e,t,n)=>Ov(e,t,n,{size:.62}),Av=(e,t,n,r)=>({id:e,name:t,mall:`sunset`,layout:`sunset`,duration:n,grab:{delay:r}}),jv=[{...Av(13,`Grand Reopening`,420,2.6),spawn:wv,gates:Ev(),decoys:{fashionWindowA:3,fashionWindowB:2,fashionWindowC:3,fashionAisle:1,entranceGreeter:1},targets:[Dv(36,23,Sv),Ov(`hoodieNavy`,`Navy hoodie`,`fashionWindowB`),Ov(`cardigan`,`Knit cardigan`,`fashionAisle`)]},{...Av(14,`Sunset Court`,450,2.6),spawn:wv,gates:Ev(`court`),decoys:{courtIsland:2,courtBenches:2,fashionWindowA:2,fashionWindowC:2,entranceGreeter:1},targets:[Dv(40,72.5,xv,1.5),Ov(`puffer`,`Puffer jacket`,`courtIsland`),Ov(`blazerGrey`,`Grey blazer`,`courtBenches`)]},{...Av(15,`Food Hall`,450,2.4),spawn:wv,gates:Ev(`court`,`foodHall`),decoys:{foodTables:4,foodWindow:1,courtIsland:2,courtBenches:2,fashionWindowB:2},targets:[Dv(70,23,xv,1),Ov(`hoodieNavy`,`Navy hoodie`,`foodTables`),Ov(`raincoat`,`Yellow raincoat`,`foodWindow`),Ov(`cardigan`,`Knit cardigan`,`courtBenches`)]},{...Av(16,`Kidsville`,480,2.4),spawn:wv,gates:Ev(`court`,`foodHall`,`kidsville`),decoys:{kidsWindowA:2,kidsWindowB:3,kidsPlay:2,kidsShelf:1,foodTables:3,courtIsland:2},targets:[kv(`raincoat`,`Yellow raincoat`,`kidsPlay`),kv(`puffer`,`Puffer jacket`,`kidsShelf`),kv(`overalls`,`Work overalls`,`kidsWindowA`),Dv(60,73,xv,1.5)]},{...Av(17,`Clearance Sale`,480,2.3),spawn:wv,gates:Ev(`court`,`foodHall`,`kidsville`,`clearance`,`denim`),decoys:{clearanceWindowA:3,clearanceWindowB:2,clearanceAisle:2,denimWindowA:2,denimWindowB:3,denimAisle:1,courtBenches:2},targets:[Ov(`blazerGrey`,`Grey blazer`,`clearanceAisle`),Ov(`tracksuit`,`Blue tracksuit`,`clearanceWindowB`),Ov(`hoodieNavy`,`Navy hoodie`,`denimAisle`),Ov(`robeSilk`,`Silk robe`,`denimWindowA`)]},{...Av(18,`Lovebirds 2`,510,2.3),spawn:Tv,gates:Ev(`court`,`foodHall`,`kidsville`,`clearance`,`denim`,`east`,`bytebarn`,`hearth`),moments:[{type:`couple`}],decoys:{courtBenches:1,courtIsland:2,hearthWindowA:3,bytebarnWindowA:2,bytebarnWindowB:2,foodTables:2},targets:[Ov(`cardigan`,`Knit cardigan`,`courtCouple`,{partner:1}),Ov(`blazerGrey`,`Grey blazer`,`courtCouple`,{partner:0}),Ov(`raincoat`,`Yellow raincoat`,`hearthCouple`,{partner:3}),Ov(`puffer`,`Puffer jacket`,`hearthCouple`,{partner:2}),Dv(131,40,Cv,1.5)]},{...Av(19,`Last Screening`,510,2.1),spawn:wv,gates:Ev(`court`,`foodHall`,`kidsville`,`clearance`,`denim`,`east`,`bytebarn`,`hearth`,`cinema`),decoys:{cinemaSeats:3,cinemaLobby:1,denimWindowB:2,hearthWindowB:2,kidsWindowB:2},targets:[Ov(`hoodieNavy`,`Navy hoodie`,`cinemaSeats`),Ov(`labCoat`,`White lab coat`,`cinemaSeats`),Ov(`overalls`,`Work overalls`,`cinemaLobby`),Dv(90,73,Sv,1.5)]},{...Av(20,`Outlet Sports`,540,2.2),spawn:{...Tv,yaw:vv},gates:Ev(`court`,`foodHall`,`kidsville`,`clearance`,`denim`,`east`,`bytebarn`,`hearth`,`cinema`,`outletSports`),decoys:{sportsWindow:2,sportsAisle:2,bytebarnWindowB:3,bytebarnAisle:1,courtBenches:2},targets:[Dv(142,35,Cv,1),Dv(120,22.5,xv,1.4,`tracksuit`,`Blue tracksuit`),Ov(`puffer`,`Puffer jacket`,`sportsAisle`),Ov(`robeSilk`,`Silk robe`,`sportsWindow`),Ov(`cardigan`,`Knit cardigan`,`bytebarnAisle`)]},{...Av(21,`Floor Polish`,540,2),spawn:wv,gates:Ev(`court`,`foodHall`,`kidsville`,`clearance`,`denim`,`east`,`bytebarn`,`hearth`,`cinema`,`outletSports`,`kickback`),moments:[{type:`fakeScare`,area:`foodHall`}],decoys:{kickbackWindow:4,kickbackFloor:1,foodTables:4,sportsAisle:2,courtIsland:2},targets:[Ov(`hoodieNavy`,`Navy hoodie`,`kickbackWindow`),Ov(`raincoat`,`Yellow raincoat`,`kickbackFloor`),Ov(`labCoat`,`White lab coat`,`foodTables`),Ov(`overalls`,`Work overalls`,`sportsAisle`),Dv(60,22.5,xv,1.2)]},{...Av(22,`Parking Level`,570,1.9),spawn:{x:75,z:64,yaw:bv},gates:Ev(`court`,`foodHall`,`kidsville`,`clearance`,`denim`,`east`,`bytebarn`,`hearth`,`cinema`,`outletSports`,`kickback`,`parking`),decoys:{parkingBays:1,cinemaSeats:3,sportsAisle:2,kidsPlay:2,hearthShow:2},targets:[Dv(103,85,xv,1),Dv(40,73,xv,1.6,`tracksuit`,`Blue tracksuit`),Ov(`puffer`,`Puffer jacket`,`parkingBays`),Ov(`blazerGrey`,`Grey blazer`,`parkingBays`),Ov(`cardigan`,`Knit cardigan`,`cinemaSeats`)]},{...Av(23,`Evil Shift`,600,1.8),spawn:wv,gates:{},evil:!0,decoys:{cinemaSeats:3,kidsShelf:1,kidsPlay:2,hearthShow:2,parkingBays:2,foodTables:3,courtIsland:3,fashionAisle:2,clearanceAisle:2},targets:[Dv(131,30,Cv,1),Ov(`hoodieNavy`,`Navy hoodie`,`cinemaSeats`),Ov(`labCoat`,`White lab coat`,`kidsShelf`),Ov(`robeSilk`,`Silk robe`,`hearthShow`),Ov(`overalls`,`Work overalls`,`parkingBays`),Ov(`raincoat`,`Yellow raincoat`,`foodTables`)]},{...Av(24,`Employee of the Month`,660,1.9),spawn:Tv,gates:{},finale:`employeeOfMonth`,decoys:{courtIsland:3,courtBenches:4,sportsAisle:2,clearanceAisle:2,cinemaLobby:2,fashionWindowB:3,foodTables:3},targets:[{kind:`boss`,outfit:`suitRegional`,label:`The Regional Manager`,tags:3,start:{hideIn:`courtIsland`}},Dv(40,22.5,xv,1.2),Ov(`cardigan`,`Knit cardigan`,`sportsAisle`),Ov(`puffer`,`Puffer jacket`,`clearanceAisle`),Ov(`tracksuit`,`Blue tracksuit`,`cinemaLobby`)]}],Mv=[...G0,...jv],Nv=[`teeGrey`,`teeBlack`,`shirtWhite`,`jacketOlive`,`denim`,`hoodieNavy`],Pv=[{id:`meridian`,name:`Meridian Mall`,slots:12,planned:{4:`shift.4`}},{id:`sunset`,name:`Sunset Outlet`,slots:12},{id:`bridal`,name:`Bridal Row`,slots:12}];function Fv(e,t,n){let r=new Set(e.map(e=>e.id));return e.map((i,a)=>{let o=[];t.forEach((t,a)=>{if((r.has(t.mall)?t.mall:e[0].id)!==i.id)return;let s=a+1>n.unlocked?`locked`:n.best[t.id]?`done`:`next`;o.push({n:o.length+1,idx:a,shift:t,state:s,best:n.best[t.id]??null})});let s=o.length;for(let e=s+1;e<=Math.max(i.slots,s);e++)o.push({n:e,idx:null,shift:null,state:`soon`,planned:i.planned?.[e]??null});return{mall:i,page:a,slots:o,built:s,open:s>0&&o[0].state!==`locked`,done:o.filter(e=>e.state===`done`).length}})}function Iv(e,t){return e.filter(e=>e.mall===t.mall).indexOf(t)+1||t.id}var Lv=e=>Q(`shift.${e.id}`,null,e.name),Rv=e=>`${Math.round(e*100)}%`;function zv({onResume:e,onRestart:t,onSettings:n,onQuit:r,extra:i}){return Z(`div.screen`,{},Z(`div.card.narrow`,{},Z(`h2.verdict`,{text:Q(`pause.title`)}),Z(`div.btns`,{},Z(`button.primary`,{onClick:e},Q(`pause.resume`)),Z(`button`,{onClick:t},Q(`pause.restart`)),Z(`button`,{onClick:n},Q(`set.title`)),Z(`button`,{onClick:r},Q(`pause.quit`)),i)))}function Bv({shift:e,won:t,reason:n=null,finale:r=!1,hasNext:i,onNext:a,onRetry:o,onQuit:s}){let c=e.runners.length,l=Iv(Mv,e.def),u=Math.min(e.time,e.duration);return Z(`div.screen`,{},Z(`div.card.split`,{},Z(`div.col`,{},Z(`p.small`,{text:Q(`result.header`,{n:l,name:Lv(e.def)})}),t&&r?Z(`h2.verdict.finale`,{text:Q(`result.finale`)}):null,Z(`h2.verdict${t?``:`.bad`}${t&&r?`.sub`:``}`,{text:Vv(t,n,r)}),Z(`div.btns`,{},t&&i?Z(`button.primary`,{onClick:a},Q(`result.next`)):null,Z(`button${t&&i?``:`.primary`}`,{onClick:o},Q(t?`result.replay`:`result.retry`)),Z(`button`,{onClick:s},Q(`result.title`)))),Z(`div.report`,{},Hv(Q(`result.tagged`),`${e.stats.caught} / ${c}`),Hv(Q(`result.time`),u1(u)),Hv(Q(`result.wrong`),String(e.stats.wrongTags)),Hv(Q(`result.crashed`),String(e.stats.bonks)),e.runners.map(e=>Hv(Q(`outfit.${e.outfit}`,null,e.label),Q(e.state===`tagged`?`result.isTagged`:`result.missing`))))))}function Vv(e,t,n){return Q(e?n?`result.finaleSub`:`result.won`:t===`grabbed`?`result.grabbed`:t===`time`?`result.timeUp`:`result.lost`)}function Hv(e,t){return Z(`div.row`,{},Z(`span`,{text:e}),Z(`b`,{text:t}))}var Uv=[`game`,`graphics`,`controls`,`language`];function Wv(e){let t=()=>e.onChange(e.settings),n={game:()=>Gv(e,t),graphics:()=>Kv(e,t),controls:()=>qv(e),language:()=>Jv(e)},r=Z(`div.set-body`),i=Z(`div.set-tabs`,{role:`tablist`},Uv.map(e=>Z(`button.set-tab`,{role:`tab`,"data-tab":e,onClick:()=>a(e)},Q(`set.tab.${e}`))));function a(e){for(let t of i.children){let n=t.dataset.tab===e;t.classList.toggle(`on`,n),t.setAttribute(`aria-selected`,String(n))}r.replaceChildren(...n[e]()),r.scrollTop=0}return a(Uv.includes(e.tab)?e.tab:`game`),Z(`div.screen.setscreen`,{},Z(`div.setcard`,{},Z(`div.set-top`,{},Z(`h2`,{text:Q(`set.title`)}),Z(`button.primary.set-done`,{onClick:e.onBack},Q(`set.done`))),Z(`div.set-main`,{},i,r)))}function Gv({settings:e,touch:t},n){return[Xv(Zv(e,`sensitivity`,Q(t?`set.lookSpeed`:`set.mouseSpeed`),[.3,2.5,.05],Yv,n),Zv(e,`volume`,Q(`set.volume`),[0,1,.05],Rv,n)),Xv(Qv(e,`invertY`,Q(`set.invert`),n),Qv(e,`cameraMotion`,Q(`set.cameraMotion`),n),Qv(e,`showClock`,Q(`set.showClock`),n))]}function Kv({settings:e,autoLevel:t},n){let r=Z(`p.set-note`),i=()=>{r.textContent=e.quality===`auto`?Q(`set.autoPicked`,{level:Q(`q.${t()}`)}):``};i();let a=[`auto`,`low`,`medium`,`high`].map(e=>[e,Q(`q.${e}`)]),o=[[30,`30`],[60,`60`],[0,Q(`set.fpsMax`)]];return[Xv($v(e,`quality`,Q(`set.quality`),a,()=>{n(),i()}),r),Xv($v(e,`fpsCap`,Q(`set.fps`),o,n),Qv(e,`showFps`,Q(`set.showFps`),n)),Z(`p.set-note`,{text:Q(`set.graphicsNote`)})]}function qv({touch:e,onEditLayout:t}){return e?[Xv(Z(`div.set-row`,{},Z(`span.set-label`,{text:Q(`set.layout`)}),Z(`button.set-btn`,{onClick:t},Q(`set.editLayout`)))),Z(`p.set-note`,{text:Q(`set.layoutNote`)})]:[Xv(ey([`W`,`A`,`S`,`D`],Q(`key.move`)),ey([Q(`key.mouse`)],Q(`key.look`)),ey([`Shift`],Q(`key.run`)),ey([`Space`],Q(`key.jump`)),ey([`C`,`Ctrl`],Q(`key.crouch`)),ey([`F`,`RMB`],Q(`key.flash`)),ey([`E`,`LMB`],Q(`key.tag`)),ey([`M`],Q(`key.map`)),ey([`O`],Q(`key.objective`)),ey([`K`],Q(`key.clock`)),ey([`P`],Q(`key.pause`)))]}function Jv({onLang:e}){return[Z(`div.langs`,{},y1.map(t=>Z(`button.lang${t.code===T1()?`.on`:``}`,{lang:t.code,onClick:()=>e(t.code)},t.name))),Z(`p.set-note`,{text:Q(`set.langNote`)})]}var Yv=e=>`${e.toFixed(2)}×`;function Xv(...e){return Z(`div.set-group`,{},...e)}function Zv(e,t,n,[r,i,a],o,s){let c=Z(`output.set-val`,{text:o(e[t])}),l=Z(`input`,{type:`range`,min:r,max:i,step:a,value:e[t]});return l.addEventListener(`input`,()=>{e[t]=Number(l.value),c.textContent=o(e[t]),s()}),Z(`label.set-row.slide`,{},Z(`span.set-label`,{text:n}),l,c)}function Qv(e,t,n,r){let i=Z(`button.set-row.switch`,{type:`button`,role:`switch`},Z(`span.set-label`,{text:n}),Z(`span.sw`)),a=()=>i.setAttribute(`aria-checked`,String(e[t]===!0));return i.addEventListener(`click`,()=>{e[t]=e[t]!==!0,a(),r()}),a(),i}function $v(e,t,n,r,i){let a=r.map(([n,r])=>{let a=Z(`button`,{type:`button`},r);return a.addEventListener(`click`,()=>{e[t]=n,o(),i()}),[n,a]}),o=()=>a.forEach(([n,r])=>r.classList.toggle(`on`,e[t]===n));return o(),Z(`div.set-row.stack`,{},Z(`span.set-label`,{text:n}),Z(`div.seg`,{},a.map(([,e])=>e)))}function ey(e,t){return Z(`div.set-row`,{},Z(`span.set-label`,{text:t}),Z(`span.caps`,{},e.map(e=>Z(`span.cap`,{text:e}))))}var ty=5,ny=e=>`${Math.round(e*100)}%`;function ry(e,[t,n],r){let i=Z(`output`),a=Z(`input`,{type:`range`,min:t,max:n,step:.05});return a.addEventListener(`input`,()=>r(Number(a.value))),{row:Z(`label.lrange`,{},Z(`span`,{text:e}),i,a),set(e){a.value=e,i.textContent=ny(e)}}}function iy(e){let t=Object.fromEntries(p0.map(e=>{let t=w0(e);return t.classList.add(`lmark`),[e,t]})),n=Z(`div.tbatt`,{},Z(`div.cells`,{},[0,1,2,3].map(()=>Z(`i`)))),r=Z(`span.ltarget`),i=ry(Q(`edit.size`),m0,e.size),a=ry(Q(`edit.opacity`),h0,e.opacity),o=(e,t,n=``)=>Z(`button${n}`,{onClick:t},Q(e)),s=Z(`div.ltools`,{},Z(`div.lhead`,{},Z(`b`,{text:Q(`edit.title`)}),r),Z(`p.small`,{text:Q(`edit.tip`)}),Z(`div.lsliders`,{},i.row,a.row),Z(`div.lactions`,{},o(`edit.reset`,e.reset),o(`edit.cancel`,e.cancel),o(`edit.save`,e.save,`.primary`))),c=Z(`div.tctl.editing`,{},...Object.values(t),n);return{el:Z(`div.ledit`,{},c,s),board:c,tools:s,marks:t,batt:n,target:r,size:i,opacity:a}}function ay(e,t,n){let r=e.offsetWidth,i=e.offsetHeight,a=(n.w-r)/2,o=[(n.h-i)/2,n.inset.t+8,n.h-n.inset.b-i-8],s=o[0],c=1/0;for(let e of o){let n=0;for(let o of Object.values(t)){let t=Math.min(a+r,o.x+o.d/2)-Math.max(a,o.x-o.d/2),s=Math.min(e+i,o.y+o.d/2)-Math.max(e,o.y-o.d/2);t>0&&s>0&&(n+=t*s)}if(n<c&&(c=n,s=e),!n)break}e.style.top=`${Math.max(0,s)}px`}function oy(e,{layout:t,onSave:n,onCancel:r}){let i=b0(t),a=`tag`,o=null,s=null,c=null,l=iy({size:e=>{i.items[a].s=e,p()},opacity:e=>{i.opacity=e,p()},reset:()=>{i=b0(null),p()},cancel:()=>h(r),save:()=>h(()=>n(i))}),{el:u,board:d,marks:f}=l;e.append(u);function p(){o=E0(),s=x0(i,o),d.style.setProperty(`--o`,i.opacity);for(let e of p0)D0(f[e],s[e]),f[e].classList.toggle(`sel`,e===a);k0(l.batt,s.pause,o.w),c?.moved||ay(l.tools,s,o),l.target.textContent=Q(`ctl.${a}`),l.size.set(i.items[a].s),l.opacity.set(i.opacity)}for(let[e,t]of Object.entries(f)){t.addEventListener(`pointerdown`,n=>{if(n.preventDefault(),!c){a=e,c={name:e,id:n.pointerId,sx:n.clientX,sy:n.clientY,x:s[e].x,y:s[e].y};try{t.setPointerCapture(n.pointerId)}catch{}p()}}),t.addEventListener(`pointermove`,t=>{if(c?.id!==t.pointerId)return;let n=t.clientX-c.sx,r=t.clientY-c.sy;!c.moved&&Math.hypot(n,r)<ty||(c.moved=!0,u.classList.add(`dragging`),i.items[e].x=(c.x+n)/o.w,i.items[e].y=(c.y+r)/o.h,p())});let n=t=>{c?.id===t.pointerId&&(c.moved&&(i.items[e].x=s[e].x/o.w,i.items[e].y=s[e].y/o.h),c=null,u.classList.remove(`dragging`),p())};t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}let m=e=>{e.code===`Escape`&&h(r)};window.addEventListener(`resize`,p),window.addEventListener(`keydown`,m);function h(e){window.removeEventListener(`resize`,p),window.removeEventListener(`keydown`,m),u.remove(),e()}p()}function sy(e,t,n){let r=e.save.settings;e.mount(Wv({settings:r,touch:e.touchMode,tab:n,autoLevel:()=>e.quality.level(),onChange:()=>e.applySettings(r),onBack:t,onEditLayout:()=>cy(e,t),onLang:n=>ly(e,n,t)}))}function cy(e,t){let n=e.save.settings;e.mount(null),oy(e.uiEl,{layout:n.touchLayout,onSave:r=>{n.touchLayout=r,e.applySettings(n),sy(e,t,`controls`)},onCancel:()=>sy(e,t,`controls`)})}async function ly(e,t,n){e.save.settings.lang=t,e_(e.save);let r=e.langReq=(e.langReq??0)+1;await E1(t),r===e.langReq&&(e.hud.relabel(),e.map.relabel(),e.touch.relabel(),e.struggle.relabel(),sy(e,n,`language`))}var uy=e=>Q(`shift.${e.id}`,null,e.name),dy=50,fy={done:`<path d="M5 12l5 5 9-10"/>`,next:`<path d="M8 5l10 7-10 7z"/>`,locked:`<rect x="6" y="11" width="12" height="9"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>`,soon:`<path d="M6 12h.01M12 12h.01M18 12h.01"/>`};function py(e){let t=Z(`span.sico`);return t.innerHTML=`<svg viewBox="0 0 24 24">${fy[e]}</svg>`,t}function my({malls:e,shifts:t,save:n,onPlay:r,onSettings:i,extra:a}){let o=Fv(e,t,n),s=Math.min(n.unlocked,t.length)-1,c=o.find(e=>e.slots.some(e=>e.idx===s))??o[0],l=c.slots.find(e=>e.idx===s)??c.slots[0],u={page:c.page,sel:l.n,swipedAt:-1/0},d=Z(`div.mallpager`),f=e=>{u.page=Math.max(0,Math.min(o.length-1,e));let t=o[u.page];u.sel=(t.slots.find(e=>e.state===`next`)??t.slots[0]).n,m()},p=e=>{performance.now()-u.swipedAt<400||(u.sel===e.n&&e.idx!==null&&e.state!==`locked`&&r(e.idx),u.sel=e.n,m())},m=()=>{let e=o[u.page];d.className=`mallpager${e.built?e.open?``:` locked`:` soon`}`,d.replaceChildren(...hy(o,u,{go:f,pick:p,onPlay:r}))};return by(d,e=>{u.swipedAt=performance.now(),f(u.page+e)}),m(),Z(`div.screen`,{},Z(`div.card.split`,{},Z(`div.col`,{},Z(`h1.title`,{dir:`ltr`},`MALL AFTER `,Z(`span`,{text:`MIDNIGHT`})),Z(`p.tagline`,{text:Q(`title.tagline`)}),Z(`button.primary`,{onClick:()=>r(l.idx)},Q(`title.clockIn`,{n:l.n,name:uy(l.shift)})),Z(`p.small.rotate-tip`,{text:Q(`title.rotate`)}),Z(`div.btns.inline`,{},Z(`button`,{onClick:i},Q(`set.title`)),a)),Z(`div.col`,{},d)))}function hy(e,t,{go:n,pick:r,onPlay:i}){let a=e[t.page],{mall:o}=a,s=Z(`div.mhead`,{},Z(`button.mnav`,{onClick:()=>n(t.page-1),disabled:t.page===0,"aria-label":Q(`title.prevMall`)},`‹`),Z(`div.mname`,{},Z(`small`,{text:Q(`title.chapter`,{n:t.page+1})}),Z(`b`,{text:o.name}),a.built?Z(`small.mprog`,{text:`${a.done} / ${a.slots.length}`}):null),Z(`button.mnav`,{onClick:()=>n(t.page+1),disabled:t.page===e.length-1,"aria-label":Q(`title.nextMall`)},`›`)),c=Z(`div.slots`,{},a.slots.map(e=>Z(`button.slot.${e.state}${e.n===t.sel?`.sel`:``}`,{onClick:()=>r(e),"aria-label":_y(e)},Z(`span`,{text:String(e.n).padStart(2,`0`)}),py(e.state))));return a.built?[s,c,vy(e,a,t,i),gy(e,t)]:[s,Z(`div.msoon`,{},Z(`b`,{text:Q(`title.comingSoon`)})),gy(e,t)]}function gy(e,t){return Z(`div.mdots`,{},e.map(e=>Z(`span${e.page===t.page?`.on`:``}`)))}function _y(e){let t=e.shift?uy(e.shift):e.planned?Q(e.planned):`???`;return Q(`title.shift`,{n:e.n,name:t})}function vy(e,t,n,r){let i=t.slots.find(e=>e.n===n.sel)??t.slots[0],a=i.idx!==null&&i.state!==`locked`;return Z(`div.slotinfo`,{},Z(`div.stxt`,{},Z(`b`,{text:_y(i)}),Z(`small`,{text:yy(e,t,i)})),a?Z(`button.primary.play`,{onClick:()=>r(i.idx)},Q(`title.play`)):null)}function yy(e,t,n){if(n.state===`done`)return Q(`title.best`,{time:u1(n.best)});if(n.state===`next`)return Q(`title.notCleared`);if(n.state===`soon`)return Q(`title.comingSoon`);if(n.n>1)return Q(`title.unlockShift`,{n:n.n-1});let r=e[t.page-1];return r?Q(`title.unlockMall`,{mall:r.mall.name}):Q(`title.locked`)}function by(e,t){let n=null;e.addEventListener(`pointerdown`,e=>{n={x:e.clientX,y:e.clientY}}),e.addEventListener(`pointerup`,e=>{if(!n)return;let r=e.clientX-n.x,i=e.clientY-n.y;n=null,Math.abs(r)>dy&&Math.abs(r)>Math.abs(i)*1.5&&t(r<0?1:-1)}),e.addEventListener(`pointercancel`,()=>{n=null})}function xy(e,t,n,r,i=!1,a=null){r.x=0,r.z=0;for(let o=0;o<2;o++){e.stamp++;let o=Math.max(0,Math.floor(t.x-n)-1),s=Math.min(e.w-1,Math.floor(t.x+n)+1),c=Math.max(0,Math.floor(t.z-n)-1),l=Math.min(e.d-1,Math.floor(t.z+n)+1),u=!1;for(let d=c;d<=l;d++)for(let c=o;c<=s;c++){let o=e.cellBoxes[d*e.w+c];for(let s=0;s<o.length;s++){let c=o[s];!(i?c.activeR:c.active)||c.stamp===e.stamp||a!==null&&a(c)||(c.stamp=e.stamp,Cy(t,n,c,r)&&(u=!0))}}if(!u)break}return Math.hypot(r.x,r.z)}function Sy(e,t,n,r,i=!1){let a=Math.max(0,Math.floor(t-r)),o=Math.min(e.w-1,Math.floor(t+r)),s=Math.max(0,Math.floor(n-r)),c=Math.min(e.d-1,Math.floor(n+r));if(a>o||s>c)return!0;for(let l=s;l<=c;l++)for(let s=a;s<=o;s++){let a=e.cellBoxes[l*e.w+s];for(let e=0;e<a.length;e++){let o=a[e];if(!(i?o.activeR:o.active))continue;let s=t-(t<o.minX?o.minX:t>o.maxX?o.maxX:t),c=n-(n<o.minZ?o.minZ:n>o.maxZ?o.maxZ:n);if(s*s+c*c<r*r)return!0}}return!1}function Cy(e,t,n,r){let i=e.x<n.minX?n.minX:e.x>n.maxX?n.maxX:e.x,a=e.z<n.minZ?n.minZ:e.z>n.maxZ?n.maxZ:e.z,o=e.x-i,s=e.z-a,c=o*o+s*s;if(c>=t*t)return!1;let l,u;if(c>1e-10){let e=Math.sqrt(c),n=(t-e)/e;l=o*n,u=s*n}else{let r=e.x-n.minX,i=n.maxX-e.x,a=e.z-n.minZ,o=n.maxZ-e.z,s=Math.min(r,i,a,o);l=s===r?-(r+t):s===i?i+t:0,u=s===a?-(a+t):s===o?o+t:0}return e.x+=l,e.z+=u,r.x+=l,r.z+=u,!0}function wy(e,t,n,r,i){let a=n.x-e.x,o=n.z-e.z,s=a*a+o*o,c=t+r;if(s>=c*c)return 0;let l=Math.sqrt(s)||1e-4,u=c-l,d=a/l,f=o/l;return e.x-=d*u*i,e.z-=f*u*i,n.x+=d*u*(1-i),n.z+=f*u*(1-i),u}var Ty=new Set(Am.over),Ey=e=>e.crawl===!0&&!e.activeR,Dy=e=>Ty.has(e.tag),Oy=e=>Dy(e)||Ey(e),ky={stand:{speed:1,eye:Dm.eye},crouch:{speed:Om.speed,eye:Om.eye},crawl:{speed:km.speed,eye:km.eye}};function Ay(e){e.stance=`stand`,e.eyeBase=Dm.eye,e.eye=Dm.eye,e.air=0,e.jumpT=0}var jy=e=>ky[e.stance].speed;function My(e){let t=e.air>Am.clear;return e.stance===`crawl`?t?Oy:Ey:t?Dy:null}function Ny(e,t,n,r,i,a){let o=n.crouch===!0&&e.jumpT===0;if(e.stance=e.stance===`crawl`&&Fy(r,e.x,e.z,Dm.radius)||o&&Fy(r,e.x,e.z,Dm.radius+km.near)?`crawl`:o?`crouch`:`stand`,n.jump&&Py(e,a)&&(e.jumpT=t*.5,e.stamina-=Am.stamina,i.push({type:`jump`})),e.jumpT>0){e.jumpT+=t;let n=e.jumpT/Am.time;n>=1?(e.jumpT=0,e.air=0,i.push({type:`land`})):e.air=Math.sin(Math.PI*n)}e.eyeBase=$l(e.eyeBase,ky[e.stance].eye,Dm.eyeSpeed*t),e.eye=e.eyeBase+Am.height*e.air}function Py(e,t){return!t&&e.jumpT===0&&e.stance===`stand`&&!e.exhausted&&e.stamina>=Am.stamina}function Fy(e,t,n,r){let i=Math.max(0,Math.floor(t-r)),a=Math.min(e.w-1,Math.floor(t+r)),o=Math.max(0,Math.floor(n-r)),s=Math.min(e.d-1,Math.floor(n+r));for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){if(!e.crawl[c*e.w+o])continue;let i=t-Math.max(o,Math.min(o+1,t)),a=n-Math.max(c,Math.min(c+1,n));if(i*i+a*a<r*r)return!0}return!1}var Iy={x:0,z:0};function Ly(e){let t={x:e.x,z:e.z,yaw:e.yaw,pitch:0,vx:0,vz:0,speed:0,stamina:Dm.staminaMax,exhausted:!1,sprinting:!1,flashOn:!0,battery:1,stepAcc:0,tagCooldown:0,grab:null,grabImmune:0};return Ay(t),t}var Ry=e=>-Math.sin(e.yaw),zy=e=>-Math.cos(e.yaw);function By(e,t,n,r,i,a=!1){e.yaw=n.yaw,e.pitch=Xl(n.pitch,-Dm.pitchLimit,Dm.pitchLimit),e.tagCooldown=Math.max(0,e.tagCooldown-t),Ny(e,t,n,r,i,a);let o=Ry(e),s=zy(e),c=o*n.moveY+-s*n.moveX,l=s*n.moveY+o*n.moveX,u=Math.hypot(c,l);u>1&&(c/=u,l/=u);let d=n.sprint&&n.moveY>.3&&!e.exhausted&&e.stance===`stand`;e.air===0&&(e.sprinting=d&&u>.1);let f=(e.sprinting?Dm.sprint:Dm.walk)*jy(e),p=c*f,m=l*f,h=Math.min(1,Dm.accel*t*.25)*(e.jumpT>0?Am.airControl:1);e.vx+=(p-e.vx)*h,e.vz+=(m-e.vz)*h,e.x+=e.vx*t,e.z+=e.vz*t,xy(r,e,Dm.radius,Iy,!1,My(e)),e.speed=Math.hypot(e.vx,e.vz),Hy(e,t),Uy(e,t,n,i),e.jumpT===0&&Vy(e,t,i)}function Vy(e,t,n){let r=e.stance!==`stand`;e.stepAcc+=e.speed*t;let i=r?Om.stride:e.sprinting?.95:.75;e.stepAcc>i&&(e.stepAcc-=i,n.push({type:`pstep`,run:e.sprinting,soft:r}))}function Hy(e,t){e.sprinting?e.stamina-=t:e.stamina+=Dm.staminaRegen*t*(e.speed<.5?1.5:1),e.stamina=Xl(e.stamina,0,Dm.staminaMax),e.stamina<=0?e.exhausted=!0:e.exhausted&&e.stamina>Dm.staminaMinToSprint&&(e.exhausted=!1)}function Uy(e,t,n,r){n.flash&&(e.flashOn?(e.flashOn=!1,r.push({type:`flash`,on:!1})):e.battery>jm.minToTurnOn?(e.flashOn=!0,r.push({type:`flash`,on:!0})):r.push({type:`flashDead`})),e.flashOn?(e.battery-=jm.drain*t,e.battery<=0&&(e.battery=0,e.flashOn=!1,r.push({type:`flashDead`}))):e.battery=Math.min(1,e.battery+jm.recharge*t)}var Wy={x:0,z:0};function Gy(e,t,n,r,i=1){if(r){e.speed=$l(e.speed,0,Nm[e.kind].brake*t),qy(e,t,n);return}let a=n.g,o=e.stuckT>.3?0:Z1(a,a.walkR,e.x,e.z,e.path,e.pathLen,6,e.radius*1.1),s=e.path[o],c=s%a.w+.5,l=(s/a.w|0)+.5,u=e.path[Math.min(e.pathLen-1,o+4)],d=u%a.w+.5-c,f=(u/a.w|0)+.5-l;Ky(e,t,n,c,l,i,d*d+f*f>.01?Math.abs(Ql(tu(d,f)-tu(c-e.x,l-e.z))):0)}function Ky(e,t,n,r,i,a,o=0){let s=Nm[e.kind],c=Ql(tu(r-e.x,i-e.z)-e.heading),l=Zl(s.turnLow,s.turnHigh,Xl(e.speed/s.top,0,1));e.heading=Ql(e.heading+Xl(c,-l*t,l*t));let u=Math.max(Math.abs(c),o*.7),d=Zl(s.top,s.corner,Xl((u-.25)/.9,0,1))*a;e.speed=$l(e.speed,d,(e.speed<d?s.accel:s.brake)*t),qy(e,t,n)}function qy(e,t,n){let r=Nm[e.kind],i=e.kind===`hop`?Yy(e,t,n):1,a=Math.sin(e.heading)*e.speed*i,o=Math.cos(e.heading)*e.speed*i;e.x+=a*t,e.z+=o*t;let s=xy(n.g,e,e.radius,Wy,!0);if(e.stuckT=e.speed>1&&s>e.speed*t*.6?e.stuckT+t:Math.max(0,e.stuckT-t),s>5e-4){let t=-(a*Wy.x+o*Wy.z)/s;e.speed>r.bonkSpeed&&t>e.speed*.55?Qy(e,n.events,`bonk`):t>0&&(e.speed=Math.max(0,e.speed-t*.5))}e.board&&e.board.on&&(e.board.x=e.x,e.board.z=e.z,e.board.heading=e.heading),(e.kind===`run`||e.kind===`boss`)&&e.speed>.6&&Jy(e,e.speed*t,n.events)}function Jy(e,t,n){e.stepAcc+=t,e.stepAcc<=Nm.stepLength*e.size||(e.stepAcc-=Nm.stepLength*e.size,n.push({type:`step`,id:e.id,x:e.x,z:e.z}))}function Yy(e,t,n){let r=e.hopPh,i=e.speed>.3?e.speed*t/Nm.hop.stride:r>0?t*2.5:0;return e.hopPh+=i,e.hopPh>=1&&(e.hopPh=e.speed>.3?e.hopPh-1:0,n.events.push({type:`step`,id:e.id,x:e.x,z:e.z})),r===e.hopPh?0:Math.PI/2*Math.sin(Math.PI*e.hopPh)}function Xy(e){e.spot&&(e.spot.occupant=null),e.spot=null}function Zy(e,t,n,r=e.face){Xy(e),e.state=t,e.timer=n,e.speed=0,e.frozen=!1,e.beamT=0,e.face=r}function Qy(e,t,n){$y(e,Nm[e.kind].stun),t.push({type:n,id:e.id,x:e.x,z:e.z})}function $y(e,t){e.state=`stun`,e.timer=t,e.speed=0,e.frozen=!1,e.face=`panic`,e.board&&(e.board.on=!1)}function e2(e,t,n){return Ql(e+Xl(Ql(t-e),-n,n))}function t2(e,t){return t.grabArmed&&e.dist<Pm.stalkRange&&e.lookCos<Pm.stalkLookCos&&!e.inCone}function n2(e,t,n){if(e.face=`grin`,!t2(e,n))e.state=`flee`,e.planT=0,n.events.push({type:`bolt`,id:e.id,x:e.x,z:e.z});else{if(e.dist<Pm.stalkStop)return Gy(e,t,n,!0);e.planT-=t,e.planT<=0&&(e.planT=Nm.planEvery,e.pathLen=X1(n.g,n.g.walkR,n.nav.playerDist,xf(n.g,e.x,e.z),e.path,Im.lookCells)),Gy(e,t,n,e.pathLen===0,Pm.stalkSpeed)}}function r2(e,t){return t.tagsLeft--,e.events.push({type:`bossHit`,id:t.id,left:t.tagsLeft}),t.tagsLeft<=0?!1:(Zy(t,`reel`,Pm.reel,`panic`),!0)}function i2(e,t,n){let r=Nm[e.kind],i=e.size??1;return{id:t,kind:e.kind,outfit:e.outfit,label:e.label,size:i,radius:r.radius*i,x:0,z:0,heading:0,speed:0,state:`wait`,timer:0,frozen:!1,beamT:0,releaseT:0,noSightT:0,spotT:0,hideT:0,spot:null,pose:0,face:`grin`,board:e.kind===`skate`?{x:0,z:0,heading:0,on:!0}:null,stepAcc:0,hopPh:0,stuckT:0,tagsLeft:e.kind===`boss`?e.tags??3:1,partner:e.partner??null,linked:!1,leash:null,noHide:!1,hasGoal:!1,goalX:0,goalZ:0,grabT:0,lurk:!1,groundSpeed:0,lastX:0,lastZ:0,path:new Int32Array(Im.lookCells),pathLen:0,planT:0,goalMap:new Float32Array(n),dist:99,seen:!1,inBeam:!1,inCone:!1,lookCos:-1}}var a2=new Set([`tagged`,`grab`,`stare`,`reel`,`booth`]);function o2(e,t,n,r){e.x=t,e.z=n,e.heading=r,e.board&&Object.assign(e.board,{x:t,z:n,heading:r,on:!0})}function s2(e,t){e.state=`hide`,e.spot=t,t.occupant=e,e.x=t.x,e.z=t.z,e.heading=t.yaw,e.speed=0,e.hideT=0,e.spotT=0,e.face=`blank`,e.board&&(e.board.on=!1,e.board.x=t.x+Math.cos(t.yaw)*.55,e.board.z=t.z-Math.sin(t.yaw)*.55,e.board.heading=t.yaw+.4)}function c2(e,t){Xy(e),e.state=`recover`,e.timer=Nm.recover,e.face=`grin`,e.board&&(e.board.on=!0),t.push({type:`bolt`,id:e.id,x:e.x,z:e.z})}function l2(e){e.state=`flee`,e.face=`grin`,e.noSightT=0,e.planT=0,e.board&&(e.board.on=!0)}function u2(e){Zy(e,`grab`,0,`grin`),e.board&&(e.board.on=!1)}function d2(e,t,n){e.lastX=e.x,e.lastZ=e.z,h2(e,t,n)||e.leash||m2[e.state]?.(e,t,n)}function f2(e,t,n,r=0){let i=tu(t.player.x-e.x,t.player.z-e.z)+r;e.heading=e2(e.heading,i,n*6)}function p2(e,t){return e.timer-=t,e.timer>0?!1:(l2(e),!0)}var m2={wait(e,t,n){e.timer-=t,e.timer>0||(e.state=`flee`,e.speed=Nm[e.kind].top*.45,n.events.push({type:`bolt`,id:e.id,x:e.x,z:e.z}))},hide:g2,recover(e,t,n){f2(e,n,t,Math.PI),p2(e,t)},stun(e,t){e.speed=0,p2(e,t)},flee:x2,goHide:S2,stare(e,t,n){f2(e,n,t),p2(e,t)&&e.hasGoal&&(e.state=`scatter`,e.timer=Nm.scatterTime,e.hasGoal=!1,v2(e,n,e.goalX,e.goalZ),e.planT=0)},scatter(e,t,n){let r=e.goalX-e.x,i=e.goalZ-e.z;if(!p2(e,t)){if(r*r+i*i<.5||(e.planT-=t,e.planT<=0&&(e.planT=Nm.planEvery,y2(e,n,e.goalX,e.goalZ)),e.pathLen===0))return l2(e);Gy(e,t,n,!1)}},mourn(e,t){e.speed=0,p2(e,t)},reel(e,t){e.speed=0,p2(e,t)},stalk:n2};function h2(e,t,n){return e.inBeam&&e.state!==`stun`&&!a2.has(e.state)?(e.beamT+=t,e.releaseT=0,!e.frozen&&e.beamT>=jm.freezeDelay&&(e.frozen=!0,e.speed=0,e.state!==`hide`&&(e.face=`panic`),n.events.push({type:`freeze`,id:e.id,x:e.x,z:e.z}))):(e.beamT=0,e.frozen&&(e.releaseT+=t,e.releaseT>=jm.releaseDelay&&(e.frozen=!1,n.events.push({type:`unfreeze`,id:e.id}),e.state===`hide`?e.dist<Nm.spotFar&&c2(e,n.events):e.state!==`wait`&&e.state!==`mourn`&&(e.state=`recover`,e.timer=Nm.recover,e.face=`grin`)))),e.frozen}function g2(e,t,n){e.hideT+=t;let r=n.player.stance===`stand`?1:Om.spotScale;if(e.dist<Nm.spotNear*r&&!e.lurk)return c2(e,n.events);if(e.seen&&e.dist<Nm.spotFar*r&&e.lookCos>Nm.spotLookCos){if(e.spotT+=t,e.spotT>Nm.spotLookTime)return c2(e,n.events)}else e.spotT=Math.max(0,e.spotT-t*.5);let i=n.nav.playerDist[xf(n.g,e.x,e.z)];if(e.hideT>Nm.relocateAfter&&i>Nm.relocateMinPlayerDist){let t=n.chooseSpot(e);t?(Xy(e),_2(e,t,n),e.face=`blank`,e.board&&(e.board.on=!0),n.events.push({type:`relocate`,id:e.id})):e.hideT=0}}function _2(e,t,n){e.state=`goHide`,e.spot=t,t.occupant=e,v2(e,n,t.x,t.z),e.planT=0}function v2(e,t,n,r){let i=t.g;q1(i,i.walkR,e.goalMap,t.nav.queue,n,r,1/0,xf(i,e.x,e.z),Nm.goalSlack)}function y2(e,t,n,r){let i=xf(t.g,e.x,e.z);e.goalMap[i]===1/0&&v2(e,t,n,r),e.pathLen=X1(t.g,t.g.walkR,e.goalMap,i,e.path,Im.lookCells)}function b2(e,t){e.state===`goHide`&&e.spot&&v2(e,t,e.spot.x,e.spot.z),e.planT=0}function x2(e,t,n){if(e.face=`grin`,e.kind===`boss`&&t2(e,n))e.state=`stalk`,e.planT=0;else{if(!e.seen||e.dist>Nm.loseDist?e.noSightT+=t:e.noSightT=0,e.noSightT>Nm.loseTime&&e.dist>10&&!e.noHide){let t=n.chooseSpot(e);if(e.noSightT=0,t){_2(e,t,n);return}}e.planT-=t,e.planT<=0&&(e.planT=Nm.planEvery,e.pathLen=X1(n.g,n.g.walkR,n.nav.safety,xf(n.g,e.x,e.z),e.path,Im.lookCells)),Gy(e,t,n,e.pathLen===0)}}function S2(e,t,n){if(e.seen&&e.dist<Nm.spotFar*.8&&e.lookCos>Nm.spotLookCos){Xy(e),l2(e),n.events.push({type:`bolt`,id:e.id,x:e.x,z:e.z});return}let r=e.spot.x-e.x,i=e.spot.z-e.z;r*r+i*i<.09?s2(e,e.spot):(e.planT-=t,e.planT<=0&&(e.planT=Nm.planEvery,y2(e,n,e.spot.x,e.spot.z)),e.pathLen===0||Math.hypot(r,i)<1.6?Ky(e,t,n,e.spot.x,e.spot.z,.35):Gy(e,t,n,!1,.75))}var C2={x:0,z:0},w2={init(e){let t=[];for(let n of e.runners){if(n.partner===null||n.partner<n.id)continue;let r=e.runners[n.partner];n.linked=r.linked=!0,n.noHide=r.noHide=!0,r.leash=n,n.state===`hide`&&r.state===`hide`&&T2(e,n,r),t.push({a:n,b:r,split:!1})}return{pairs:t}},sense(e,t){for(let e of t.pairs){if(e.split)continue;let t=e.a.inBeam||e.b.inBeam;e.a.inBeam=t,e.b.inBeam=t}},step(e,t,n){for(let r of t.pairs)r.split||E2(e,r,n)}};function T2(e,t,n){let r=n.spot,i=Math.hypot(n.x-t.x,n.z-t.z);for(let n of e.slots){let e=Math.hypot(n.x-t.x,n.z-t.z);!n.occupant&&e<i&&(r=n,i=e)}r!==n.spot&&(Xy(n),s2(n,r))}function E2(e,t,n){let{a:r,b:i}=t;if(r.state===`tagged`||i.state===`tagged`)return D2(e,t);if(i.state===`stun`&&r.state!==`stun`&&$y(r,i.timer),i.state=r.state,i.timer=r.timer,i.face=r.face,i.speed=r.speed,r.state===`hide`&&i.spot||(Xy(i),i.heading=r.heading,i.frozen||r.frozen))return;let a=Fm.couple.gap,o=r.x-Math.cos(r.heading)*a,s=r.z+Math.sin(r.heading)*a;Sy(e.g,o,s,i.radius,!0)&&(o=r.x-Math.sin(r.heading)*a,s=r.z-Math.cos(r.heading)*a);let c=Math.hypot(o-i.x,s-i.z);if(c>1e-4){let e=Math.min(c*Math.min(1,n*12),(r.speed+3)*n);i.x+=(o-i.x)/c*e,i.z+=(s-i.z)/c*e}xy(e.g,i,i.radius,C2,!0);let l=Math.hypot(i.x-i.lastX,i.z-i.lastZ);i.groundSpeed=l/n,i.speed>.6&&Jy(i,l,e.events)}function D2(e,t){t.split=!0;let{a:n,b:r}=t;n.linked=r.linked=!1,n.noHide=r.noHide=!1,r.leash=null;let i=n.state===`tagged`?r:n,a=i===n?r:n;i.state!==`tagged`&&(Zy(i,`mourn`,Fm.couple.mourn,`panic`),i.heading=tu(a.x-i.x,a.z-i.z),e.events.push({type:`coupleSplit`,id:i.id}))}var O2={init(e,t){let n=Fm.fittingRoom,r=e.layout.booths.find(e=>e.id===t.booth);if(!r)throw Error(`fittingRoom: no booth "${t.booth}" in layout`);let[i,a,o,s]=r.r,c=t.outfits.length,l=Math.sin(r.face),u=Math.cos(r.face),d=Math.abs(u)>.5,f=d?s:o,p=d?o:s,m=t.outfits.map((t,d)=>{let m=i2({kind:`hop`,outfit:t,label:t},e.runners.length,e.g.w*e.g.d);e.runners.push(m);let h=(d-(c-1)/2)*(p/c);return o2(m,i+o/2+l*f*n.inset+Math.abs(u)*h,a+s/2+u*f*n.inset+Math.abs(l)*h,r.face),Zy(m,`booth`,1/0,`blank`),m});return m.forEach((e,t)=>{e.partner=m[(t+1)%c].id,e.linked=!0}),{booth:r,pair:m,open:!1,focus:{kind:`curtain`,booth:r.id}}},focus(e,t){if(t.open)return null;let n=e.player,r=t.booth.x-n.x,i=t.booth.z-n.z,a=Math.hypot(r,i);return a>Fm.fittingRoom.reach||a>.5&&(Ry(n)*r+zy(n)*i)/a<.5?null:t.focus},use(e,t){let{booth:n}=t,r=Fm.fittingRoom;t.open=!0,yf(e.g,n.curtain),e.planT=0,e.events.push({type:`boothOpen`,booth:n.id});let i=Math.sin(n.face),a=Math.cos(n.face);t.pair.forEach((e,t)=>{if(e.state!==`booth`)return;Zy(e,`stare`,r.stare,`panic`),e.linked=!1;let o=t%2?1:-1;e.hasGoal=!0,e.goalX=n.x+i*r.out+a*o*r.scatter,e.goalZ=n.z+a*r.out-i*o*r.scatter})}},k2=[0,.35,-.35,.7,-.7],A2={init(e,t){let n=e.g.areaNames.indexOf(t.area);if(n<0)throw Error(`fakeScare: no area "${t.area}" in layout`);return{area:n,after:t.after??Fm.fakeScare.after,done:!1}},step(e,t){if(t.done||e.state!==`play`||e.time<t.after||e.player.grab)return;let n=e.player;if(e.g.area[xf(e.g,n.x,n.z)]!==t.area||!j2(e))return;let r=M2(e,t.area);r&&(t.done=!0,e.events.push({type:`fakeScare`,x:r.x,z:r.z}))}};function j2(e){for(let t of e.runners)if(t.state!==`tagged`&&t.state!==`hide`&&t.seen&&t.dist<Fm.fakeScare.quiet)return!1;return!0}function M2(e,t){let n=e.g,r=e.player,[i,a]=Fm.fakeScare.ahead,o=Ry(r),s=zy(r);for(let e of k2){let c=o*Math.cos(e)-s*Math.sin(e),l=o*Math.sin(e)+s*Math.cos(e);for(let e=i;e>=a;e--){let i=r.x+c*e,a=r.z+l*e,o=xf(n,i,a);if(n.walkP[o]&&n.area[o]===t&&Sf(n,r.x,r.z,i,a))return{x:i,z:a}}}return null}var N2={couple:w2,fittingRoom:O2,fakeScare:A2};function P2(e){e.moments=(e.def.moments??[]).map(t=>{let n=N2[t.type];if(!n)throw Error(`Unknown moment type "${t.type}" in shift ${e.def.id}`);return{mod:n,def:t,state:n.init(e,t)}})}function F2(e){for(let t of e.moments)t.mod.sense?.(e,t.state)}function I2(e,t){for(let n of e.moments)n.mod.step?.(e,n.state,t)}function L2(e){for(let t of e.moments){let n=t.mod.focus?.(e,t.state);if(n)return n.moment=t,n}return null}function R2(e,t){t.moment.mod.use(e,t.moment.state,t)}function z2(e){let t=[];for(let n of e.displays)n.slots.forEach(([e,r,i],a)=>t.push({id:`${n.id}.${a}`,display:n.id,x:e,z:r,yaw:i,occupant:null}));return t}function B2(e){e.def.targets.forEach((t,n)=>{let r=e.runners[n];if(t.start){if(t.start.hideIn){let n=e.slots.filter(e=>e.display===t.start.hideIn&&!e.occupant);r.pose=e.rng.int(cf.length),s2(r,e.rng.pick(n))}else o2(r,t.start.x,t.start.z,t.start.heading),r.state=`wait`,r.timer=t.start.delay}})}function V2(e){let t=new Set(e.def.targets.map(e=>e.outfit)),n=Nv.filter(e=>!t.has(e));for(let[t,r]of Object.entries(e.def.decoys)){let i=e.rng.shuffle(e.slots.filter(e=>e.display===t&&!e.occupant));for(let t=0;t<Math.min(r,i.length);t++){let r=i[t],a={id:e.decoys.length,x:r.x,z:r.z,yaw:r.yaw,outfit:e.rng.pick(n),pose:e.rng.int(cf.length),flagged:!1,lookCos:-1,dist:99};r.occupant=a,e.decoys.push(a)}}}function H2(e,t){let{g:n,nav:r}=e;q1(n,n.walkR,r.scratch,r.queue,t.x,t.z,Nm.spotSearch);let i=null,a=1/0;for(let t of e.slots){if(t.occupant)continue;let o=xf(n,t.x,t.z),s=r.scratch[o],c=r.playerDist[o];if(s===1/0||c<9)continue;let l=s-.6*Math.min(c,30)+e.rng.next()*4;l<a&&(a=l,i=t)}return i&&(t.pose=e.rng.int(cf.length)),i}var U2=new Set([`hide`,`stun`,`wait`,`recover`,`mourn`]),W2=new Set([`stare`,`reel`,`grab`,`booth`]);function G2(e,t,n){let r=e.player;if(e.focus=n?null:q2(e),!t.interact||r.tagCooldown>0||!e.focus)return;let i=e.focus;if(i.kind===`panel`||i.kind===`gate`){r.tagCooldown=Mm.cooldown,e.events.push(qm(i.gate));return}if(i.moment){r.tagCooldown=Mm.cooldown,R2(e,i);return}if(r.tagCooldown=Mm.cooldown,i.kind===`decoy`){i.ref.flagged=!0,e.time+=Mm.wrongPenalty,e.stats.wrongTags++,e.events.push({type:`wrongTag`,id:i.ref.id,penalty:Mm.wrongPenalty});return}let a=i.ref;a.frozen||U2.has(a.state)||a.groundSpeed<1.2&&!W2.has(a.state)?a.kind===`boss`&&r2(e,a)||K2(e,a):e.events.push({type:`tagMiss`,id:a.id})}function K2(e,t){t.state=`tagged`,t.frozen=!1,t.speed=0,t.face=`blank`,e.stats.caught++,e.events.push({type:`tag`,id:t.id,x:t.x,z:t.z})}function q2(e){let t=null,n=Mm.aimCos;for(let r of e.runners)r.state!==`tagged`&&r.seen&&r.dist<Mm.reach&&r.lookCos>n&&(n=r.lookCos,t={kind:`runner`,ref:r});for(let r of e.decoys)!r.flagged&&r.dist<Mm.reach&&r.lookCos>n&&(n=r.lookCos,t={kind:`decoy`,ref:r});return t||(L2(e)??Y2(e))}var J2={x:0,z:0};function Y2(e){let t=e.player,n=Ry(t),r=zy(t);for(let i of e.gates)for(let e of i.panels){let a=e.x-t.x,o=e.z+e.face*.05-t.z,s=Math.hypot(a,o);if(s<Lm.panelReach&&(n*a+r*o)/s>.55)return X2(`panel`,i)}let i=null,a=Lm.directReach;for(let o of e.gates){if(o.panels.length)continue;let e=Jm(o,t.x,t.z,J2);e>=a||(e<.7||(n*(J2.x-t.x)+r*(J2.z-t.z))/e>.35)&&(a=e,i=o)}return i?X2(`gate`,i):null}function X2(e,t){return{kind:e,gate:t,closed:t.target>.5,jammed:t.stuck,sealed:t.sealed}}function Z2(e,t){e.hints.shown.has(t)||(e.hints.shown.add(t),e.events.push({type:`hint`,key:t}))}var Q2=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function $2(e,t){let n=e.player,r=e.g,i=a4(r,t),a=Math.hypot(t.x-n.x,t.z-n.z),o=a>Bm.walkIn+zm.clear&&(!i||o4(n,i)>zm.clear);if(a<zm.nearby&&o&&Sf(r,n.x,n.z,t.x,t.z))return t4(e,t,e4(),i);let s=n4(r,t),c=r4(e,s);if(!c)return t4(e,t,e4(),i);let l=0;for(let e=1;e<c.length;e++)l+=Math.hypot(c[e].x-c[e-1].x,c[e].z-c[e-1].z);return t4(e,t,{fly:Math.min(zm.flyMax,Math.max(zm.flyMin,l/zm.flySpeed)),path:c,shot:s},i)}function e4(){return{fly:0,path:null,shot:null}}function t4(e,t,n,r){let i=n.fly+Bm.walkIn/Bm.speed+zm.cameoAt,a=r?i4(e,i,{...r}):null;return{...n,cameo:a?.id??-1,cross:a?.cross??null,u:0,scaredAt:null}}function n4(e,t){let n=zm.shotBack;for(;n>2;n-=.5){let r=t.x+t.dirX*n,i=t.z+t.dirZ*n;if(bf(e,r,i)&&e.walkP[xf(e,r,i)]&&Sf(e,r,i,t.x,t.z))break}return{x:t.x+t.dirX*n,z:t.z+t.dirZ*n,lookX:t.x+t.dirX*Bm.walkIn,lookZ:t.z+t.dirZ*Bm.walkIn}}function r4(e,t){let n=e.g,r=e.nav.playerDist,i=xf(n,t.x,t.z);if(!(r[i]<1/0))return null;let a=[i];for(let e=0;e<n.w*n.d&&r[i]>1.5;e++){let e=i%n.w,t=(i-e)/n.w,o=-1;for(let[a,s]of Q2){if(!bf(n,e+a,t+s)||a&&s&&!(n.walkP[t*n.w+e+a]&&n.walkP[(t+s)*n.w+e]))continue;let c=(t+s)*n.w+e+a;n.walkP[c]&&r[c]<(o<0?r[i]:r[o])&&(o=c)}if(o<0)break;i=o,a.push(i)}let o=[{x:e.player.x,z:e.player.z}];for(let e=a.length-1;e>0;e--)o.push({x:a[e]%n.w+.5,z:Math.floor(a[e]/n.w)+.5});return o.push({x:t.x,z:t.z}),o}function i4(e,t,n){let r=e.runners.filter(e=>e.state!==`tagged`&&!e.linked&&e.partner==null),i=r.filter(e=>e.kind===`run`||e.kind===`hop`||e.kind===`boss`),a=(i.length?i:r)[0];return a?(n.t0=t,n.speed=zm.dash,a.state=`cameo`,a.frozen=!1,a.speed=0,a.face=`grin`,a.x=n.ax,a.z=n.az,a.heading=tu(n.bx-n.ax,n.bz-n.az),a.board&&Object.assign(a.board,{x:a.x,z:a.z,heading:a.heading,on:!0}),{id:a.id,cross:n}):null}function a4(e,t){let n=-t.dirZ,r=t.dirX;for(let i of[zm.cross,zm.cross+.6,zm.cross-.4]){let a=t.x+t.dirX*i,o=t.z+t.dirZ*i;if(!bf(e,a,o)||!e.walkR[xf(e,a,o)])continue;let s=s4(e,a,o,-n,-r),c=s4(e,a,o,n,r);if(!(s+c<2.6))return{ax:a-n*s,az:o-r*s,bx:a+n*c,bz:o+r*c}}return null}function o4(e,t){let n=t.bx-t.ax,r=t.bz-t.az,i=Math.max(0,Math.min(1,((e.x-t.ax)*n+(e.z-t.az)*r)/(n*n+r*r)));return Math.hypot(e.x-(t.ax+i*n),e.z-(t.az+i*r))}function s4(e,t,n,r,i){let a=0;for(let o=.3;o<=zm.reach+.5;o+=.3){let s=t+r*o,c=n+i*o;if(!bf(e,s,c)||!e.walkR[xf(e,s,c)])break;a=o}return Math.max(0,Math.min(zm.reach,a-.5))}function c4(e){let t=e.outro;if(!t||t.cameo<0)return;let n=e.runners[t.cameo],r=t.cross,i=Math.hypot(r.bx-r.ax,r.bz-r.az),a=Math.min(1,Math.max(0,(e.sceneT-r.t0)*r.speed/i));t.u=a,n.x=r.ax+(r.bx-r.ax)*a,n.z=r.az+(r.bz-r.az)*a,n.groundSpeed=a>0&&a<1?r.speed:0,n.board&&Object.assign(n.board,{x:n.x,z:n.z,heading:n.heading})}var l4=[[1,0],[-1,0],[0,1],[0,-1]],u4={x:0,z:0};function d4(e,t,n=null){e.state=t,e.endReason=n,e.events.push({type:`end`,result:t,reason:n})}var f4=e=>e.state===`outro`||e.state===`finale`;function p4(e,t){if(e.state===`play`){e.runners.every(e=>e.state===`tagged`)?e.def.finale?m4(e,`finale`,{type:`finale`}):d4(e,`won`):e.time>=e.duration&&!e.player.grab&&h4(e);return}if(!f4(e))return;if(e.sceneT+=t,e.state===`finale`){e.sceneT>=Rm.finaleTime&&d4(e,`won`);return}let n=e.outro?.fly??0;if(e.sceneT>=n)for(let n of e.staff)v4(e,n,t);c4(e);let r=e.outro?.scaredAt;(r!=null&&e.staff.every(e=>e.scared)&&e.sceneT>=r+zm.hold||e.sceneT>=n+Rm.outroTime)&&d4(e,`lost`,`time`)}function m4(e,t,n){e.state=t,e.sceneT=0,e.events.push(n)}function h4(e){let t=g4(e),n=-t.dirZ,r=t.dirX;for(let i=0;i<Bm.count;i++){let a=(i-(Bm.count-1)/2)*Bm.spacing;e.staff.push({id:i,x:t.x+n*a,z:t.z+r*a,heading:tu(t.dirX,t.dirZ),t:0,speed:0,scared:!1,dirX:t.dirX,dirZ:t.dirZ,walked:0})}e.outro=$2(e,t),m4(e,`outro`,{type:`staffArrive`,x:t.x,z:t.z,fly:e.outro.fly})}function g4(e){let t=e.g,n=e.nav.playerDist,r=null,i=1/0;for(let e=0;e<t.type.length;e++){if(t.type[e]!==K.EXIT)continue;let a=e%t.w,o=(e-a)/t.w;for(let[e,s]of l4){let c=(o+s)*t.w+a+e;!bf(t,a+e,o+s)||!t.walkP[c]||n[c]>=i||(i=n[c],r={x:a+.5+e*.6,z:o+.5+s*.6,dirX:e,dirZ:s})}}return r??_4(e)??{x:e.def.spawn.x,z:e.def.spawn.z,dirX:1,dirZ:0}}function _4(e){let t=e.player,n=null,r=1/0;for(let i of e.gates){let e=Math.hypot(i.cx-t.x,i.cz-t.z);if(e>=r)continue;r=e;let a=i.alongX?0:Math.sign(t.x-i.cx)||1,o=i.alongX?Math.sign(t.z-i.cz)||1:0;n={x:i.cx+a*.6,z:i.cz+o*.6,dirX:a,dirZ:o}}return n}function v4(e,t,n){t.t+=n;let r=e.outro,i=r&&r.cameo>=0?e.runners[r.cameo]:null;if(i&&r.u>0&&r.u<1&&t.walked>=Bm.walkIn&&(t.heading=tu(i.x-t.x,i.z-t.z)),t.scared)return;if(t.walked<Bm.walkIn){let r=Math.min(Bm.speed*n,Bm.walkIn-t.walked);t.x+=t.dirX*r,t.z+=t.dirZ*r,t.walked+=r,t.speed=Bm.speed,xy(e.g,t,Bm.radius,u4);return}if(t.speed=0,i){r.u>=zm.react+t.id*.07&&y4(e,t,i);return}let a=b4(e,t);!a&&t.t<Bm.walkIn/Bm.speed+Bm.giveUp||y4(e,t,a??e.player)}function y4(e,t,n){t.scared=!0,t.heading=tu(n.x-t.x,n.z-t.z),e.outro&&(e.outro.scaredAt=e.sceneT),e.events.push({type:`staffScared`,id:t.id,x:t.x,z:t.z})}function b4(e,t){let n=e.runners[e.outro?.cameo??-1];if(n&&x4(e,t,n))return n;for(let n of e.runners)if(n.state!==`tagged`&&x4(e,t,n))return n;return x4(e,t,e.player)?e.player:null}function x4(e,t,n){return Math.hypot(n.x-t.x,n.z-t.z)<Bm.sight&&Sf(e.g,t.x,t.z,n.x,n.z)}var S4=new Set([`flee`,`recover`,`goHide`,`stalk`]),C4={x:0,z:0};function w4(e){return e.grab?e.grab.delay*(e.evil?Vm.evilScale:1):1/0}var T4=e=>e.grab!==null&&e.grab.phase!==`escape`;function E4(e,t){let n=e.player;n.grabImmune=Math.max(0,n.grabImmune-t);let r=e.state===`play`&&e.grabDelay<1/0&&n.grab===null&&n.grabImmune<=0;e.ctx.grabArmed=r;let i=null;for(let n of e.runners){n.lurk=r&&n.state===`hide`&&n.lookCos<0;let a=r?D4(e,n):0;n.grabT=a>0?n.grabT+t:0,a>0&&n.grabT>=a&&!i&&(i=n)}i&&O4(e,i)}function D4(e,t){if(t.frozen||t.inCone||t.linked||t.dist>Vm.reach)return 0;let n=t.state===`hide`&&t.lookCos<0;return!n&&!S4.has(t.state)||!Sf(e.g,t.x,t.z,e.player.x,e.player.z,e.g.walkR)?0:e.grabDelay*(n?Vm.ambushScale:1)*(t.kind===`boss`?Pm.grabScale:1)}function O4(e,t){let n=e.player,r=!e.hints.shown.has(`grab`);Z2(e,`grab`),u2(t);let i=n.x-t.x,a=n.z-t.z,o=Math.hypot(i,a);o>.001?(i/=o,a/=o):(i=Math.sin(n.yaw),a=Math.cos(n.yaw));let s=k4(e.g,n.x,n.z,i,a);n.vx=n.vz=0,n.grab={id:t.id,phase:`shove`,t:0,age:0,meter:0,zoneLo:0,zoneHi:0,progress:Vm.progressStart,first:r,dirX:i,dirZ:a,wall:s<Vm.shoveDist-1e-6,sx:n.x,sz:n.z,reach:s,width:r?Vm.zoneFirst:Vm.zone,ph1:e.rng.next()*Math.PI*2,ph2:e.rng.next()*Math.PI*2},F4(n.grab,0),e.events.push({type:`grabStart`,id:t.id,x:t.x,z:t.z})}function k4(e,t,n,r,i){let a=.05,o=0;for(;o+a<=Vm.shoveDist+1e-6&&!Sy(e,t+r*(o+a),n+i*(o+a),Dm.radius);)o+=a;return o}function A4(e,t,n){let r=e.player.grab;if(!r)return;r.t+=t,r.age+=t;let i=e.runners[r.id];switch(r.phase){case`shove`:M4(e,r,i),r.t>=Vm.shove&&j4(r,`struggle`);break;case`struggle`:P4(e,r,i,t,n);break;case`escape`:r.t>=Vm.escapeLinger&&(e.player.grab=null);break;case`dead`:r.t>=Vm.deadTime&&e.state===`play`&&d4(e,`lost`,`grabbed`)}}function j4(e,t){e.phase=t,e.t=0}function M4(e,t,n){let r=e.player,i=Math.min(1,t.t/Vm.shove),a=1-(1-i)*(1-i)*(1-i);r.x=t.sx+t.dirX*t.reach*a,r.z=t.sz+t.dirZ*t.reach*a,xy(e.g,r,Dm.radius,C4),N4(e,t,n)}function N4(e,t,n){let r=e.player,i=Dm.radius+n.radius+.08;n.x=r.x-t.dirX*i,n.z=r.z-t.dirZ*i,n.heading=tu(t.dirX,t.dirZ),xy(e.g,n,n.radius,C4,!0)}function P4(e,t,n,r,i){if(t.meter=Xl(t.meter+(i?Vm.rise:-Vm.fall)*r,0,1),F4(t,t.t),t.meter>=1)t.progress=Math.max(0,t.progress-Vm.burst),t.meter=Vm.burstReset,e.events.push({type:`grabSlip`,id:t.id});else{let e=t.meter>=t.zoneLo&&t.meter<=t.zoneHi;t.progress=Xl(t.progress+(e?Vm.gain:-Vm.loss)*r,0,1)}t.progress>=1?I4(e,t,n):(t.progress<=0&&t.t>Vm.grace||t.age>Vm.maxT)&&(j4(t,`dead`),e.events.push({type:`grabEnd`,id:t.id,result:`dead`}))}function F4(e,t){let[n,r,i,a]=Vm.drift,o=e.width/2,s=Xl(.5+n*Math.sin(r*t+e.ph1)+i*Math.sin(a*t+e.ph2),Vm.zoneMin+o,Vm.zoneMax-o);e.zoneLo=s-o,e.zoneHi=s+o}function I4(e,t,n){j4(t,`escape`),t.progress=1,n.x-=t.dirX*Vm.knockback,n.z-=t.dirZ*Vm.knockback,xy(e.g,n,n.radius,C4,!0),$y(n,Vm.escapeStun),n.grabT=0,e.player.grabImmune=Vm.cooldown,e.events.push({type:`grabEnd`,id:t.id,result:`escape`})}function L4(e,t){e.time>.4&&Z2(e,`start`);for(let t of e.events)t.type===`freeze`&&e.runners[t.id].state!==`hide`&&Z2(e,`frozen`),t.type===`tag`&&Z2(e,`caught`),t.type===`bump`&&Z2(e,`bump`);z4(e,t,R4(e)),e.player.battery<.2&&Z2(e,`battery`),e.focus?.kind===`panel`&&Z2(e,`panel`),e.time>9&&Z2(e,`map`),V4(e)}function R4(e){let t=!1;for(let n of e.runners){if(n.state===`tagged`)continue;n.seen&&n.lookCos>.7&&(t=!0);let r=n.state===`flee`||n.state===`recover`;r&&n.seen&&n.lookCos>.75&&n.dist<18&&Z2(e,`beam`),r&&n.inCone&&n.dist>jm.freezeRange&&e.hints.shown.has(`beam`)&&Z2(e,`tooFar`),n.state===`hide`&&n.seen&&n.dist<10&&e.time>25&&Z2(e,`breathing`)}return t}function z4(e,t,n){let r=e.runners.filter(e=>e.state!==`tagged`),i=r.length>0&&r.every(e=>e.state===`hide`||e.state===`goHide`||e.state===`booth`);if(e.hints.lostT=i&&!n?e.hints.lostT+t:0,e.hints.lostT>8&&e.time>20&&Z2(e,`lost`),e.hints.lostT<Hm.after||(e.hints.radioT=(e.hints.radioT??Hm.every)+t,e.hints.radioT<Hm.every))return;e.hints.radioT=0;let a=r[e.hints.radioIdx++%r.length];e.events.push({type:`radio`,area:B4(e,a),label:a.label})}function B4(e,t){let n=e.g,r=n.areaNames[n.area[xf(n,t.x,t.z)]]??`corridor`;return r===`corridor`?t.x<(e.layout.corridorSplit??n.w/2)?`corridorWest`:`corridorEast`:r}function V4(e){let t=e.player;for(let n of e.gates)n.blockP&&n.stuck&&!n.sealed&&n.kind===`shutter`&&Math.abs(t.x-n.cx)<3&&Math.abs(t.z-n.cz)<n.half+1&&Z2(e,`detour`)}var H4=Math.PI,U4={id:`mall01`,w:64,d:26,areas:[{t:`staff`,r:[3,1,54,2],id:`staff`},{t:`staff`,r:[27,3,2,11],id:`staff`},{t:`store`,r:[3,4,17,10],id:`sports`},{t:`store`,r:[36,4,20,10],id:`clothing`},{t:`curtain`,r:[52,4,1,8]},{t:`wall`,r:[53,4,3,8]},{t:`corridor`,r:[1,15,62,8],id:`corridor`},{t:`door`,r:[7,3,2,1],id:`staff`},{t:`door`,r:[40,3,2,1],id:`staff`},{t:`glass`,r:[3,14,17,1]},{t:`store`,r:[9,14,4,1],id:`sports`},{t:`facade`,r:[20,14,7,1]},{t:`door`,r:[27,14,2,1],id:`staff`},{t:`facade`,r:[29,14,7,1]},{t:`glass`,r:[36,14,20,1]},{t:`store`,r:[42,14,4,1],id:`clothing`},{t:`facade`,r:[56,14,7,1]},{t:`facade`,r:[2,23,12,1]},{t:`facade`,r:[16,23,14,1]},{t:`facade`,r:[37,23,11,1]},{t:`facade`,r:[50,23,11,1]},{t:`exit`,r:[63,16,1,6]}],pillars:{xs:[6,14,22,30,38,46,54],zs:[15,22]},areaLabels:{sports:`Courtside Sports`,clothing:`Threadhouse`,staff:`the staff corridor`,corridorWest:`the west corridor`,corridorEast:`the east corridor`},signs:[{kind:`store`,text:`COURTSIDE SPORTS`,x0:3,x1:20,z:14},{kind:`store`,text:`THREADHOUSE`,x0:36,x1:56,z:14}],doorSigns:[{x:28,y:3.15,z:15,face:1},{x:8,y:3,z:4,face:1},{x:41,y:3,z:4,face:1}],gates:[{id:`corridor`,kind:`shutter`,r:[33,15,1,8],panels:[{x:34.6,z:23,face:-1},{x:31.4,z:23,face:-1}]},{id:`sportsFront`,kind:`shutter`,r:[9,14,4,1]},{id:`clothingFront`,kind:`shutter`,r:[42,14,4,1]},{id:`staffMain`,kind:`door`,r:[27,14,2,1]},{id:`sportsBack`,kind:`door`,r:[7,3,2,1]},{id:`clothingBack`,kind:`door`,r:[40,3,2,1]}],lights:[...[5,13,21,29,37,45,53,60].map(e=>({x:e,z:19,y:4.17,power:1,len:1.6})),{x:11.5,z:8.5,y:3.17,power:.22,len:1.2},{x:44,z:8.5,y:3.17,power:.2,len:1.2},{x:28,z:2,y:2.77,power:.32,len:1.2,flicker:!0},{x:8,z:2,y:2.77,power:.16,len:1},{x:41,z:2,y:2.77,power:.16,len:1}],props:[{type:`bench`,x:9,z:21.6,rot:0},{type:`bench`,x:25,z:16.4,rot:H4},{type:`bench`,x:50,z:21.6,rot:0},{type:`planter`,x:18,z:21.6},{type:`planter`,x:42,z:21.6},{type:`planter`,x:57.5,z:16.4},{type:`bin`,x:16.2,z:21.7},{type:`bin`,x:52,z:16.3},{type:`wetSign`,x:47.6,z:17.3,rot:.4},{type:`desk`,x:60.5,z:21.5,rot:0},{type:`hangSign`,x:40.5,z:19,rot:H4/2},{type:`platform`,x:6.2,z:12.5},{type:`shelf`,x:3.3,z:6,rot:H4/2},{type:`shelf`,x:3.3,z:7.5,rot:H4/2},{type:`shelf`,x:3.3,z:9,rot:H4/2},{type:`boardRack`,x:13,z:4.12},{type:`rack`,x:12,z:7.5},{type:`rack`,x:16,z:7.5},{type:`rack`,x:12,z:10.5},{type:`rack`,x:16,z:10.5},{type:`table`,x:7.5,z:7.5},{type:`counter`,x:17.5,z:5},{type:`platform`,x:38.6,z:12.5},{type:`platform`,x:49.4,z:12.5},{type:`rack`,x:39,z:6.5},{type:`rack`,x:42,z:6.5},{type:`rack`,x:45,z:6.5},{type:`rack`,x:48,z:6.5},{type:`rack`,x:39,z:9.5},{type:`rack`,x:42,z:9.5},{type:`rack`,x:45,z:9.5},{type:`rack`,x:48,z:9.5},{type:`counter`,x:49.5,z:4.6},{type:`table`,x:50.6,z:8.2,rot:H4/2},{type:`boxes`,x:18,z:1.35},{type:`boxes`,x:34.5,z:1.35},{type:`cart`,x:47,z:2.6},{type:`boxes`,x:55.6,z:1.4},{type:`boxes`,x:4.2,z:2.6}],displays:[{id:`sportsWindow`,slots:[[4.9,12.4,.25],[6.3,12.8,0],[7.7,12.4,-.25]]},{id:`sportsCorner`,slots:[[18.3,12.3,-.5],[18.4,10.6,-1.3]]},{id:`clothingWindowA`,slots:[[37.3,12.4,.2],[38.6,12.8,0],[39.9,12.4,-.2]]},{id:`clothingWindowB`,slots:[[48.1,12.4,.2],[49.4,12.8,0],[50.7,12.4,-.2]]},{id:`clothingAisle`,slots:[[43.5,8,-H4/2],[46.5,8,H4/2]]},{id:`staffEnd`,slots:[[55.3,2.4,-H4/2]]}]},W4=[{id:`silk1`,r:[46,27,2,2],curtain:[46,29,2,1]},{id:`silk2`,r:[50,27,2,2],curtain:[50,29,2,1]},{id:`silk3`,r:[58,27,2,2],curtain:[58,29,2,1]}].map(e=>({...e,x:e.curtain[0]+e.curtain[2]/2,z:e.curtain[1]+.5,face:0})),G4=[{t:`corridor`,r:[69,31,8,7],id:`southCorridor`},{t:`corridor`,r:[12,38,86,8],id:`southCorridor`},{t:`staff`,r:[14,24,2,13],id:`staff`},{t:`door`,r:[14,23,2,1],id:`staff`},{t:`door`,r:[14,37,2,1],id:`staff`},{t:`store`,r:[20,27,22,10],id:`stride`},{t:`store`,r:[44,27,20,10],id:`silk`},{t:`wall`,r:[44,27,20,3]},...W4.flatMap(e=>[{t:`store`,r:e.r,id:`silk`},{t:`curtain`,r:e.curtain}]),{t:`facade`,r:[12,37,2,1]},{t:`facade`,r:[16,37,4,1]},{t:`glass`,r:[20,37,22,1]},{t:`store`,r:[28,37,4,1],id:`stride`},{t:`facade`,r:[42,37,2,1]},{t:`glass`,r:[44,37,20,1]},{t:`store`,r:[52,37,4,1],id:`silk`},{t:`facade`,r:[64,37,5,1]},{t:`facade`,r:[77,37,21,1]},{t:`store`,r:[20,47,48,19],id:`harlows`},{t:`staff`,r:[70,47,6,19],id:`dock`},{t:`store`,r:[78,47,19,12],id:`glow`},{t:`facade`,r:[12,46,8,1]},{t:`glass`,r:[20,46,48,1]},{t:`store`,r:[36,46,6,1],id:`harlows`},{t:`store`,r:[56,46,4,1],id:`harlows`},{t:`facade`,r:[68,46,2,1]},{t:`staff`,r:[70,46,6,1],id:`dock`},{t:`facade`,r:[76,46,2,1]},{t:`glass`,r:[78,46,19,1]},{t:`store`,r:[85,46,4,1],id:`glow`},{t:`store`,r:[20,67,78,8],id:`dock`},{t:`staff`,r:[70,66,6,1],id:`dock`},{t:`door`,r:[28,66,2,1],id:`staff`}],K4=[{id:`southWing`,kind:`shutter`,r:[69,31,8,1],sealedText:`SOUTH WING - OPENING SOON`},{id:`westLink`,kind:`door`,r:[14,23,2,1]},{id:`westLinkSouth`,kind:`door`,r:[14,37,2,1]},{id:`strideFront`,kind:`shutter`,r:[28,37,4,1]},{id:`silkFront`,kind:`shutter`,r:[52,37,4,1]},{id:`harlowsA`,kind:`shutter`,r:[36,46,6,1],sealedText:`HARLOW'S - OPENING SOON`},{id:`harlowsB`,kind:`shutter`,r:[56,46,4,1],sealedText:`HARLOW'S - OPENING SOON`},{id:`glowFront`,kind:`shutter`,r:[85,46,4,1],sealedText:`GLOW PHARMACY - OPENING SOON`},{id:`dockHall`,kind:`shutter`,r:[70,46,6,1],sealedText:`LOADING DOCK - STAFF ONLY`,panels:[{x:68.6,z:46,face:-1}]},{id:`dockShutter`,kind:`shutter`,r:[70,66,6,1],crawl:!0},{id:`harlowsBack`,kind:`door`,r:[28,66,2,1]}],q4=[...[16,24,32,40,48,56,64,72.5,80,88,95].map(e=>({x:e,z:42,y:4.17,power:1,len:1.6})),{x:72.5,z:34,y:4.17,power:1,len:1.6},{x:15,z:30,y:2.77,power:.22,len:1,flicker:!0},{x:26,z:31.5,y:3.17,power:.2,len:1.2},{x:36,z:31.5,y:3.17,power:.2,len:1.2},{x:50,z:33,y:3.17,power:.18,len:1.2},{x:58,z:33,y:3.17,power:.18,len:1.2},{x:84,z:52,y:3.17,power:.22,len:1.2},{x:92,z:52,y:3.17,power:.22,len:1.2},...[26,38,50,62].flatMap(e=>[52,60].map(t=>({x:e,z:t,y:3.17,power:.24,len:1.4}))),{x:73,z:52,y:2.77,power:.18,len:1},{x:73,z:61,y:2.77,power:.14,len:1,flicker:!0},{x:30,z:71,y:3.17,power:.16,len:1.2,flicker:!0},{x:50,z:71,y:3.17,power:.2,len:1.2},{x:72,z:71,y:3.17,power:.2,len:1.2},{x:90,z:71,y:3.17,power:.14,len:1.2}],J4=[{type:`hangSign`,x:72.5,z:33,rot:0},{type:`kiosk`,x:46.5,z:42},...[22,58,84].map(e=>({type:`bench`,x:e,z:44.4,rot:0})),...[30,66,92].map(e=>({type:`bench`,x:e,z:39.6,rot:$})),...[19,40,77].map(e=>({type:`planter`,x:e,z:39.4})),...[33,62,95].map(e=>({type:`planter`,x:e,z:44.6})),{type:`bin`,x:54,z:39.3},{type:`bin`,x:87,z:44.7},{type:`floorRobot`,x:78.4,z:44.3}],Y4=[{type:`platform`,x:24,z:35.6},{type:`platform`,x:36,z:35.6},...[23,26.5,30,33.5,36.5].map(e=>({type:`shoeWall`,x:e,z:27.25})),{type:`tryBench`,x:26,z:31.5},{type:`tryBench`,x:34,z:31.5},{type:`footStool`,x:28.1,z:31.5},{type:`footStool`,x:36.1,z:31.5},...[29.2,30.8,22.2].map(e=>({type:`legDisplay`,x:e,z:33.5})),{type:`counter`,x:40,z:28.2,rot:$/2}],X4=[{type:`platform`,x:47,z:35.6},{type:`platform`,x:59,z:35.6},{type:`lingerieTable`,x:49,z:33.6},{type:`lingerieTable`,x:54,z:33.8},{type:`hangRail`,x:54,z:31.2},{type:`hangRail`,x:61,z:32},{type:`braTorso`,x:45.6,z:33.2},{type:`braTorso`,x:46.8,z:33.2},{type:`counter`,x:62.4,z:31.4,rot:$/2}],Z4=[{type:`platform`,x:82,z:47.7},{type:`platform`,x:93,z:47.7},...[50.5,54.5].flatMap(e=>[81,86].map(t=>({type:`pharmacyShelf`,x:t,z:e}))),{type:`pharmacyCounter`,x:92.5,z:57.5},...[83,85.2,87.4].map(e=>({type:`wigHeads`,x:e,z:58.6})),{type:`wigHeads`,x:91,z:49.8},{type:`wigHeads`,x:91,z:55.8}],Q4=[...[25,31,46,52,63].map(e=>({type:`platform`,x:e,z:47.7})),...[27,32,37,42,47,52,57,62].flatMap((e,t)=>[54.5,59.5].map((n,r)=>({type:(t+r)%2?`longRack`:`roundRack`,x:e,z:n}))),{type:`escalatorDecor`,x:66,z:57},{type:`perfumeCounter`,x:44.5,z:64.3},{type:`counter`,x:22.4,z:57,rot:$/2},...[24,66].map(e=>({type:`table`,x:e,z:51}))],$4=[...[24,27,36,39,58,61,82,85,94].map((e,t)=>({type:t%2?`crates`:`pallets`,x:e,z:74.3})),...[33,66,88].map(e=>({type:`rollCage`,x:e,z:68.2})),{type:`forklift`,x:56,z:70.5},{type:`boxes`,x:73,z:48.4},{type:`boxes`,x:70.6,z:57}],e3=[{id:`strideWindow`,slots:X0(24,35.8,1)},{id:`strideWindowB`,slots:X0(36,35.8,1)},{id:`strideFloor`,slots:[[39.5,30.5,-$/2],[39.5,33.5,-$/2]]},{id:`silkWindow`,slots:X0(47,35.8,1)},{id:`silkWindowB`,slots:X0(59,35.8,1)},{id:`silkFloor`,slots:[[56.5,32.2,$],[58.5,34,-$/2]]},{id:`southCourt`,slots:[[43.6,42,-$/2],[49.4,42,$/2]]},{id:`glowWindow`,slots:X0(81.5,47.2,-1)},{id:`glowWindowB`,slots:X0(92.5,47.2,-1)},{id:`glowAisle`,slots:[[83.5,52.5,$/2],[83.5,56.5,-$/2],[94.5,53,-$/2]]},{id:`harlowsWindowA`,slots:[...X0(23.5,47.2,-1),...X0(29.5,47.2,-1)]},{id:`harlowsWindowB`,slots:[...X0(45.5,47.2,-1),...X0(63,47.2,-1)]},{id:`harlowsFloor`,slots:[24.5,29.5,34.5,39.5,44.5,49.5,54.5,59.5,64.5].flatMap((e,t)=>[52,57,62].map((n,r)=>[e,n,(t+r)%4*($/2)+.3]))},{id:`dockLine`,slots:[24,30,42,46,52,64,76,80,90].map(e=>[e,70.6,-$/2])},{id:`dockHall`,slots:[[74.6,63,$]]}],t3={areas:G4,booths:W4,gates:K4,lights:q4,props:[...J4,...Y4,...X4,...Z4,...Q4,...$4],displays:e3,pillars:[25,37,61,82,91].flatMap(e=>[[e,38],[e,45]]),areaLabels:{southCorridor:`the south wing`,stride:`Stride Lab`,silk:`Silk Hours`,harlows:`Harlow's`,glow:`Glow Pharmacy`,dock:`the loading dock`},signs:[{kind:`store`,text:`STRIDE LAB`,x0:20,x1:42,z:37},{kind:`store`,text:`SILK HOURS`,x0:44,x1:64,z:37},{kind:`store`,text:`HARLOW'S`,x0:20,x1:68,z:46,face:-1},{kind:`store`,text:`GLOW PHARMACY`,x0:78,x1:97,z:46,face:-1}],doorSigns:[{x:15,y:3.15,z:23,face:-1},{x:15,y:3.15,z:38,face:1},{x:29,y:3,z:67,face:1}]},n3=Math.PI,r3=[{t:`corridor`,r:[63,15,1,8],id:`corridor`},{t:`staff`,r:[57,1,41,2],id:`staff`},{t:`atrium`,r:[64,9,18,22],id:`atrium`},{t:`staff`,r:[79,3,2,5],id:`staff`},{t:`door`,r:[79,8,2,1],id:`staff`},{t:`facade`,r:[64,8,15,1]},{t:`facade`,r:[64,31,18,1]},{t:`corridor`,r:[82,15,16,8],id:`eastCorridor`},{t:`store`,r:[83,4,14,10],id:`electronics`},{t:`glass`,r:[83,14,14,1]},{t:`store`,r:[88,14,4,1],id:`electronics`},{t:`door`,r:[89,3,2,1],id:`staff`},{t:`store`,r:[83,24,14,12],id:`furniture`},{t:`glass`,r:[83,23,14,1]},{t:`store`,r:[88,23,4,1],id:`furniture`},{t:`door`,r:[82,27,1,2],id:`furniture`},{t:`exit`,r:[98,16,1,6]}],i3=[{id:`eastWing`,kind:`shutter`,r:[63,15,1,8],sealedText:`EAST WING - OPENING SOON`,panels:[{x:61.6,z:23,face:-1}]},{id:`eastStaff`,kind:`door`,r:[57,1,1,2]},{id:`atriumEast`,kind:`shutter`,r:[82,15,1,8]},{id:`electronicsFront`,kind:`shutter`,r:[88,14,4,1]},{id:`furnitureFront`,kind:`shutter`,r:[88,23,4,1]},{id:`electronicsBack`,kind:`door`,r:[89,3,2,1]},{id:`atriumStaff`,kind:`door`,r:[79,8,2,1]},{id:`furnitureSide`,kind:`door`,r:[82,27,1,2]}],a3=[12,19,26].flatMap(e=>[70.5,76].map(t=>({x:t,z:e,y:6.3,power:1.15,len:1.6}))),o3=[...[66.5,70.5,75.5,79.5].flatMap(e=>[11.5,27.5].map(t=>({type:`diningSet`,x:e,z:t}))),{type:`kiosk`,x:73,z:19.5},{type:`planter`,x:65,z:23.6},{type:`planter`,x:81,z:14.4},{type:`bench`,x:90,z:21.6,rot:0},{type:`planter`,x:85,z:16.4},{type:`bin`,x:92.5,z:16.3},{type:`desk`,x:95.5,z:21.5,rot:0},{type:`hangSign`,x:85,z:19,rot:n3/2},{type:`tvWall`,x:90,z:4.12},{type:`gondola`,x:86,z:8},{type:`gondola`,x:94,z:8},{type:`gondola`,x:90,z:9.5},{type:`counter`,x:95.4,z:4.8},{type:`platform`,x:85.6,z:12.5},{type:`sofa`,x:86,z:27,rot:0},{type:`sofa`,x:86,z:31.5,rot:n3},{type:`bed`,x:94,z:27.6},{type:`bed`,x:94,z:32.4,rot:n3},{type:`wardrobe`,x:85,z:35.5},{type:`wardrobe`,x:88.5,z:35.5},{type:`wardrobe`,x:96.5,z:30,rot:n3/2},{type:`boxes`,x:62,z:1.35},{type:`boxes`,x:74,z:2.6},{type:`cart`,x:84,z:2.6},{type:`boxes`,x:96.4,z:1.4}],s3=[{id:`electronicsWindow`,slots:[[84.3,12.4,.2],[85.7,12.8,0],[87.1,12.4,-.2]]},{id:`furnitureShow`,slots:[[89.4,27.6,-n3/2],[91.4,30.2,n3/2],[89.6,34.4,.3]]},{id:`foodCourt`,slots:[[70.3,19.5,-n3/2],[75.7,19.5,n3/2]]},{id:`eastStaffEnd`,slots:[[96.6,2.5,-n3/2]]}],c3={mall01:U4,mallMain:{id:`mallMain`,w:100,d:76,corridorSplit:33,night:{x:101,z:19},areas:[...U4.areas.filter(e=>e.t!==`exit`),...r3,...t3.areas],booths:t3.booths,pillars:{...U4.pillars,list:[[86,15],[94,15],[86,22],[94,22],[67,13],[79,13],[67,25],[79,25],...t3.pillars]},areaLabels:{...U4.areaLabels,atrium:`the food court`,electronics:`Voltline Electronics`,furniture:`Nestworks Home`,eastCorridor:`the east wing`,...t3.areaLabels},signs:[...U4.signs,{kind:`store`,text:`VOLTLINE ELECTRONICS`,x0:83,x1:97,z:14},{kind:`store`,text:`NESTWORKS HOME`,x0:83,x1:97,z:23,face:-1},{kind:`store`,text:`NOODLE BAR`,x0:64,x1:69,z:8},{kind:`store`,text:`GRILL HOUSE`,x0:69,x1:74,z:8},{kind:`store`,text:`FRESH JUICE`,x0:74,x1:79,z:8},...t3.signs],doorSigns:[...U4.doorSigns,{x:80,y:3.15,z:9,face:1},{x:90,y:3,z:4,face:1},...t3.doorSigns],gates:[...U4.gates,...i3,...t3.gates],lights:[...U4.lights,...[86,94].map(e=>({x:e,z:19,y:4.17,power:1,len:1.6})),...a3,{x:90,z:8.5,y:3.17,power:.2,len:1.2},{x:90,z:29.5,y:3.17,power:.2,len:1.2},{x:66,z:2,y:2.77,power:.15,len:1},{x:89,z:2,y:2.77,power:.16,len:1},...t3.lights],props:[...U4.props,...o3,...t3.props],displays:[...U4.displays,...s3,...t3.displays]},sunset:hv},l3=.28;function u3(e,{seed:t=1,seenHints:n=[]}={}){let r=c3[e.layout],i=ff(r),a=eu(t),o={def:e,layout:r,g:i,nav:G1(i),rng:a,player:Ly(e.spawn),slots:z2(r),decoys:[],runners:[],gates:[],time:0,duration:e.duration,state:`intro`,endReason:null,sceneT:0,staff:[],outro:null,events:[],focus:null,stats:{caught:0,wrongTags:0,bonks:0},hints:{shown:new Set(n),lostT:0,radioT:null,radioIdx:0},planT:0,safetyDue:!1,grabDelay:w4(e)};o.runners=e.targets.map((e,t)=>i2(e,t,i.w*i.d)),B2(o),V2(o),P2(o),o.gates=(r.gates??[]).map(t=>Wm(i,t,e.gates?.[t.id]));for(let e of o.gates)Km(i,e,!0);return o.ctx={g:i,nav:o.nav,player:o.player,events:o.events,chooseSpot:e=>H2(o,e)},o.step=(e,t)=>f3(o,e,t),o.hour=()=>Rm.startHour+Math.min(o.time,o.duration)/o.duration*(Rm.endHour-Rm.startHour),o}var d3={moveX:0,moveY:0,sprint:!1,flash:!1,interact:!1,jump:!1,crouch:!1,yaw:0,pitch:0};function f3(e,t,n){if(e.events.length=0,e.state===`won`||e.state===`lost`)return;e.state!==`finale`&&(e.time+=t),e.state===`intro`&&e.time>Rm.introTime&&(e.state=`play`);let r=e.player,i=T4(r)||f4(e);By(r,t,i?m3(n):n,e.g,e.events,i);for(let t of e.decoys)wy(r,Dm.radius,t,l3,1);p3(e,t);for(let t of e.runners)h3(e,t);for(let t of e.decoys)h3(e,t);F2(e),A4(e,t,n.struggle===!0),E4(e,t);for(let n of e.runners)d2(n,t,e.ctx),g3(e,n),n.groundSpeed=Math.hypot(n.x-n.lastX,n.z-n.lastZ)/t;I2(e,t),G2(e,n,T4(r)||f4(e)),_3(e,t),f4(e)||L4(e,t),p4(e,t)}function p3(e,t){e.safetyDue?(e.safetyDue=!1,J1(e.g,e.nav)):(e.planT-=t,e.planT>0||(e.planT=Nm.planEvery,q1(e.g,e.g.walkP,e.nav.playerDist,e.nav.queue,e.player.x,e.player.z),e.safetyDue=!0))}function m3(e){return d3.flash=e.flash,d3.crouch=e.crouch,d3.yaw=e.yaw,d3.pitch=e.pitch,d3}function h3(e,t){let n=e.player,r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i),o=jm.aimHeight-n.eye,s=Math.hypot(a,o)||1,c=Math.cos(n.pitch);t.dist=a,t.lookCos=(Ry(n)*c*r+Math.sin(n.pitch)*o+zy(n)*c*i)/s,t.state!==void 0&&(t.seen=a<45&&Sf(e.g,n.x,n.z,t.x,t.z),t.inCone=n.flashOn&&t.seen&&a<jm.lightRange&&t.lookCos>Math.cos(jm.halfAngle),t.inBeam=t.inCone&&a<jm.freezeRange&&!a2.has(t.state))}function g3(e,t){let n=e.player;if(t.state===`grab`)return;if(t.state===`tagged`||t.frozen){wy(n,Dm.radius,t,t.radius,1);return}let r=t.speed>Nm.bodyBlockSpeed;wy(n,Dm.radius,t,t.radius,.35)>0&&r&&(Qy(t,e.events,`bump`),e.stats.bonks++);for(let n of e.decoys)wy(t,t.radius,n,l3,1)}function _3(e,t){let n=!1;for(let r of e.gates)Gm(e.g,r,t)&&(n=!0);if(n){e.planT=0;for(let t of e.runners)b2(t,e.ctx)}}var v3={calmAfterScare:25,fakeFollow:[4,6],fakeFollowMin:15,afterGrab:3,comedyAfterScare:8,maxTensionForScare:.75,decay:.05,chaseFloor:.35,bumps:{grabStart:.45,scare:.35,fakeScare:.2,bump:.15,bolt:.08}},y3=new Set([`outro`,`finale`,`won`,`lost`]),b3=class{constructor({random:e=Math.random}={}){this.random=e,this.history=[],this.reset()}reset({firstEver:e=!1}={}){this.t=0,this.tension=0,this.lastScare=-1/0,this.pending=null,this.firstEver=e,this.grabEndedAt=-1/0,this.wasGrabbed=!1}update(e,t,n){this.t+=e;let r=!!t.player.grab;this.wasGrabbed&&!r&&(this.grabEndedAt=this.t),this.wasGrabbed=r;for(let e of n)this.onEvent(e,t);return this.updateTension(e,t),y3.has(t.state)&&(this.pending=null),this.due(r)}onEvent(e,t){let n=v3.bumps[e.type];n&&(this.tension=Math.min(1,this.tension+n)),e.type===`tag`&&this.rollOnTag(t),e.type===`fakeScare`&&this.followFake()}rollOnTag(e){this.pending||e.player.grab||this.firstEver&&e.stats.caught<=1||this.t-this.lastScare<Math.max(Um.cooldown,v3.calmAfterScare)||this.tension>=v3.maxTensionForScare||this.random()>=Um.chance||this.schedule(Um.delay)}followFake(){if(this.pending||this.t-this.lastScare<v3.fakeFollowMin)return;let[e,t]=v3.fakeFollow;this.schedule(e+this.random()*(t-e))}schedule(e,t=null){this.pending={at:this.t+e,name:t??this.pickVariant()}}pickVariant(){let e=Um.variants.filter(e=>!this.history.includes(e)),t=e[Math.floor(this.random()*e.length)]??Um.variants[0];return this.history=[t,...this.history].slice(0,2),t}updateTension(e,t){this.tension=Math.max(0,this.tension-v3.decay*e),t.runners.some(e=>e.state===`flee`&&e.dist<10)&&(this.tension=Math.max(this.tension,v3.chaseFloor))}due(e){let t=this.pending;return!t||this.t<t.at||e||this.t-this.grabEndedAt<v3.afterGrab?null:(this.pending=null,this.lastScare=this.t,this.tension=Math.min(1,this.tension+v3.bumps.scare),t.name)}force(e){this.pending={at:this.t,name:e??this.pickVariant()},this.grabEndedAt=-1/0}comedyOk(){return this.t-this.lastScare>=v3.comedyAfterScare&&this.tension<.6}};function x3(e){window.__g={game:e,get shift(){return e.shift},step:(t=60)=>(e.frameEvents.length=0,e.stepSim(t),e.shift.events),frame:(t=1)=>{for(let n=0;n<t;n++)e.tick(1/60)},scare:t=>e.pacing.force(t),teleport:(t,n,r=e.input.yaw,i=0)=>{Object.assign(e.shift.player,{x:t,z:n}),e.prev.x=t,e.prev.z=n,e.input.setView(r,i)}}}var S3=`https://sdk.crazygames.com/crazygames-sdk-v3.js`,C3=null,w3=!1;function T3(e){return window.CrazyGames?.SDK?Promise.resolve(!0):new Promise(t=>{let n=document.createElement(`script`),r=setTimeout(()=>t(!1),e);n.src=S3,n.async=!0,n.onload=()=>{clearTimeout(r),t(!0)},n.onerror=()=>{clearTimeout(r),t(!1)},document.head.appendChild(n)})}var E3=e=>{try{return e()}catch{return}},D3={env:`none`,get on(){return!!C3},async init(e=3500){if(new URLSearchParams(location.search).has(`nosdk`))return!1;let t=await T3(e),n=window.CrazyGames?.SDK;if(!t||!n)return!1;try{await Promise.race([n.init(),new Promise((t,n)=>setTimeout(()=>n(Error(`timeout`)),e))])}catch{return!1}return this.env=n.environment||`none`,this.env!==`crazygames`&&this.env!==`local`?!1:(C3=n,!0)},loadingStart(){E3(()=>C3?.game.loadingStart())},loadingStop(){E3(()=>C3?.game.loadingStop())},gameplay(e){e!==w3&&C3&&(w3=e,E3(()=>e?C3.game.gameplayStart():C3.game.gameplayStop()))},happytime(){E3(()=>C3?.game.happytime())},onMute(e){if(!C3)return;let t=()=>!!E3(()=>C3.game.settings?.muteAudio);e(t()),E3(()=>C3.game.addSettingsChangeListener(()=>e(t())))}},O3=.1,k3=class{constructor({gameEl:e,uiEl:t,params:n}){this.params=n,this.save=Qg(),this.renderer=new jg(e),this.input=new Ng(this.renderer.canvas,{noLock:n.has(`nolock`)}),this.audio=new Jg,this.director=new c1(this.audio);let r=()=>this.audio.start();window.addEventListener(`pointerdown`,r,{once:!0,capture:!0}),window.addEventListener(`keydown`,r,{once:!0,capture:!0}),this.uiEl=t,this.hud=new F1(t),this.hud.onClock=()=>this.toggleClock(),this.map=new i0(t),this.hud.mountMini(this.map.mini,()=>this.input.press(`map`)),this.touch=new O0(t,this.input,{onPause:()=>this.pause()}),this.hud.mountBattery(this.touch.batt),this.struggle=new j0(t,this.input),this.hud.onObjective=e=>{this.save.settings.objectiveOpen=e,e_(this.save)},this.fpsCap=60,this.quality=new r_(this.renderer,this.save,e=>this.hud.setFps(e)),this.setTouchMode(n.has(`touch`)||matchMedia(`(pointer: coarse)`).matches),document.documentElement.classList.toggle(`rec`,n.has(`rec`)),window.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&!this.touchMode&&this.setTouchMode(!0)}),this.screen=null,this.mode=`title`,this.shift=null,this.shiftIdx=0,this.acc=0,this.frameEvents=[],this.prev={x:0,z:0},this.endT=0,this.pacing=new b3,this.applySettings(this.save.settings),this.input.onUnlock=()=>this.pause(),n.has(`nolock`)||document.addEventListener(`visibilitychange`,()=>document.hidden&&this.pause()),document.addEventListener(`visibilitychange`,()=>this.syncGameplay()),window.addEventListener(`keydown`,e=>{e.code!==`KeyP`||e.repeat||(this.mode===`play`?this.pause():this.mode===`paused`&&this.screen===this.pauseEl&&this.resume())}),x3(this)}start(){let e=Number(this.params.get(`shift`));this.loadShift(e?e-1:Math.min(this.save.unlocked,Mv.length)-1),e?this.play(e-1):this.showTitle(),this.last=performance.now(),this.nextAt=this.last;let t=e=>{if(requestAnimationFrame(t),this.fpsCap){let t=1e3/this.fpsCap;if(e<this.nextAt-2)return;this.nextAt=Math.max(this.nextAt+t,e-t)}let n=(e-this.last)/1e3;this.last=e,this.quality.frame(n,this.mode===`play`,this.fpsCap,this.touchMode),this.tick(Math.min(O3,n))};requestAnimationFrame(t)}applySettings(e){this.input.sensitivity=e.sensitivity,this.input.invertY=e.invertY===!0,this.audio.setVolume(e.volume),this.renderer.cameraMotion=e.cameraMotion===!1?0:1,this.hud.setClock(e.showClock!==!1),this.hud.setObjectiveOpen(e.objectiveOpen??!this.touchMode),this.hud.showFps(e.showFps===!0),this.touch.setLayout(e.touchLayout),this.fpsCap=e.fpsCap,this.quality.apply(this.touchMode),e_(this.save)}setTouchMode(e){this.touchMode=e,this.input.touchMode=e,document.documentElement.classList.toggle(`is-touch`,e),this.hud.setTouch(e),this.map.setTouch(e),this.struggle.setTouch(e),this.renderer.setTouch(e),this.applySettings(this.save.settings),e&&(this.input.unlock(),this.mode===`play`&&this.touch.show(!0))}toggleClock(){let e=this.save.settings;e.showClock=e.showClock===!1,this.applySettings(e)}openSettings(e,t){sy(this,e,t)}mount(e){this.screen?.remove(),this.screen=e,e&&this.uiEl.append(e)}loadShift(e){this.shiftIdx=e;let t=Number(this.params.get(`seed`))||Date.now()&65535;this.shift=u3(Mv[e],{seed:t,seenHints:this.save.seenHints}),this.params.has(`god`)&&(this.shift.duration=1e9),this.renderer.load(this.shift),this.input.setView(this.shift.player.yaw,0),this.input.crouchToggle=!1,this.pacing.reset({firstEver:Mv[e].id===1&&this.save.unlocked<=1}),this.prev.x=this.shift.player.x,this.prev.z=this.shift.player.z}showTitle(){this.mode=`title`,this.input.enabled=!1,this.input.unlock(),this.hud.show(!1),this.touch.show(!1),this.mount(my({malls:Pv,shifts:Mv,save:this.save,onPlay:e=>this.play(e),onSettings:()=>this.openSettings(()=>this.showTitle()),extra:F0()}))}play(e){(e!==this.shiftIdx||this.shift.time>0)&&this.loadShift(e),this.mount(null);let t=this.audio.start();this.director.attach(this.shift),Promise.resolve(t).then(()=>this.director.chime(!1,.4)),this.hud.bind(this.shift),this.map.bind(this.shift),this.hud.show(!0),this.hudShown=!0,this.touch.show(this.touchMode),this.input.enabled=!0,this.input.lock(),this.mode=`play`,this.acc=0}pause(){this.mode===`play`&&(this.mode=`paused`,this.input.enabled=!1,this.input.unlock(),this.touch.show(!1),this.showPause())}showPause(){this.mount(this.pauseEl=zv({onResume:()=>this.resume(),onRestart:()=>this.play(this.shiftIdx),onSettings:()=>this.openSettings(()=>this.showPause()),onQuit:()=>{this.director.detach(),this.loadShift(this.shiftIdx),this.showTitle()},extra:F0()}))}resume(){this.mount(null),this.touch.show(this.touchMode&&this.hudShown!==!1),this.input.enabled=!0,this.input.lock(),this.mode=`play`}finish(e){let t=this.shift,n=e===`won`;if(n){this.save.unlocked=Math.max(this.save.unlocked,t.def.id+1);let e=this.save.best[t.def.id];(!e||t.time<e)&&(this.save.best[t.def.id]=t.time),e_(this.save)}this.mode=`result`,this.hud.updatePrompt(null),this.touch.show(!1),this.input.enabled=!1,this.input.unlock();let r=this.shiftIdx+1<Mv.length;this.mount(Bv({shift:t,won:n,reason:t.endReason,finale:!!t.def.finale,hasNext:r,onNext:()=>this.play(this.shiftIdx+1),onRetry:()=>this.play(this.shiftIdx),onQuit:()=>{this.director.detach(),this.loadShift(this.shiftIdx),this.showTitle()}}))}stepSim(e){let t=this.shift;for(let n=0;n<e;n++){this.prev.x=t.player.x,this.prev.z=t.player.z,t.step(Em,this.input.sample());for(let e of t.events)this.frameEvents.push(e)}}tick(e){let t=this.shift;this.frameEvents.length=0;let n=1;if(this.mode===`play`||this.mode===`ending`){this.acc+=e;let t=Math.floor(this.acc/Em);this.acc-=t*Em,this.stepSim(Math.min(t,8)),n=this.acc/Em}else this.mode===`title`&&(this.input.yaw+=e*.05);this.handleEvents();let r=t.player,i={x:this.prev.x+(r.x-this.prev.x)*n,z:this.prev.z+(r.z-this.prev.z)*n,yaw:this.input.yaw,pitch:this.input.pitch,speed:this.mode===`play`?r.speed:0,eye:r.eye,air:r.air,stance:r.stance,flashOn:r.flashOn,battery:r.battery,sprint:this.mode===`play`&&r.sprinting};if(this.mode===`ending`&&(this.endT-=e,this.endT<=0&&this.finish(t.state)),t.state===`outro`&&this.hudShown!==!1&&(this.hud.show(!1),this.touch.show(!1),this.map.open&&this.map.toggle(!1),this.hudShown=!1),this.mode!==`title`){let n=this.hud.update(e,t,this.frameEvents);this.touch.update(r,n),this.map.drawMini(t.time)}this.struggle.update(this.mode===`play`||this.mode===`ending`?t:null),this.input.take(`map`)&&this.mode===`play`&&this.map.toggle(),this.input.take(`clock`)&&this.toggleClock(),this.input.take(`objective`)&&this.mode===`play`&&this.hud.toggleObjective(),this.mode!==`play`&&this.map.open&&this.map.toggle(!1),this.map.update(t,this.frameEvents,t.time),this.mode===`play`&&this.playScare(this.pacing.update(e,t,this.frameEvents)),this.director.update(e,t,this.frameEvents,i),this.renderer.render(t,i,e,this.input.frameLook(),this.frameEvents),this.syncGameplay()}syncGameplay(){let e=this.shift.state===`outro`||this.shift.state===`finale`;D3.gameplay(this.mode===`play`&&!e&&!document.hidden)}handleEvents(){for(let e of this.frameEvents)(e.type===`tag`||e.type===`wrongTag`||e.type===`tagMiss`)&&this.renderer.viewmodel.tag(),e.type===`flash`&&this.renderer.viewmodel.click(),e.type===`hint`&&!this.save.seenHints.includes(e.key)&&(this.save.seenHints.push(e.key),e_(this.save)),e.type===`bump`&&this.renderer.addShake(.8),e.type===`bonk`&&this.shift.runners[e.id].dist<10&&this.renderer.addShake(.25),e.type===`tag`&&this.hud.pulse(),e.type===`finale`&&D3.happytime(),e.type===`end`&&(this.mode=`ending`,this.endT=e.reason||this.shift.def.finale?.6:1.4)}playScare(e){e&&(this.renderer.jumpscare.play(e),this.director.scare(e),this.renderer.addShake(.7))}},A3=new URLSearchParams(location.search),j3=A3.get(`lang`)??Qg().settings.lang??w1();Promise.all([E1(j3),D3.init()]).then(()=>{D3.loadingStart();let e=new k3({gameEl:document.getElementById(`game`),uiEl:document.getElementById(`ui`),params:A3});D3.onMute(t=>e.audio.setMuted(t)),e.start(),D3.loadingStop()});