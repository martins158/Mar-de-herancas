(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,O=1030,k=1031,te=1033,A=33776,j=33777,ne=33778,re=33779,M=35840,ie=35841,ae=35842,oe=35843,se=36196,N=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,P=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,I=2400,Ie=2401,Le=2402,Re=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=35048,Ke=2e3;function qe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Je(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ye(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Xe(){let e=Ye(`canvas`);return e.style.display=`block`,e}var Ze={};function Qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function $e(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Ze||(Ze[t]=!0,L(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=1234567,ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function dt(e,t,n){return e===t?0:(n-e)/(t-e)}function ft(e,t,n){return(1-n)*e+n*t}function pt(e,t,n,r){return ft(e,t,1-Math.exp(-n*r))}function mt(e,t=1){return t-Math.abs(lt(e,t*2)-t)}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function _t(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vt(e,t){return e+Math.random()*(t-e)}function yt(e){return e*(.5-Math.random())}function bt(e){e!==void 0&&(at=e);let t=at+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xt(e){return e*ot}function St(e){return e*st}function Ct(e){return!(e&e-1)&&e!==0}function wt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Tt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Et(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Dt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var kt={DEG2RAD:ot,RAD2DEG:st,generateUUID:ct,clamp:z,euclideanModulo:lt,mapLinear:ut,inverseLerp:dt,lerp:ft,damp:pt,pingpong:mt,smoothstep:ht,smootherstep:gt,randInt:_t,randFloat:vt,randFloatSpread:yt,seededRandom:bt,degToRad:xt,radToDeg:St,isPowerOfTwo:Ct,ceilPowerOfTwo:wt,floorPowerOfTwo:Tt,setQuaternionFromProperEuler:Et,normalize:Ot,denormalize:Dt},B=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jt.copy(this).projectOnVector(e),this.sub(jt)}reflect(e){return this.sub(jt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jt=new V,Mt=new At,H=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nt.makeScale(e,t)),this}rotate(e){return this.premultiply(Nt.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nt=new H,Pt=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ft=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function It(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return et(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return et(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var Lt=It();function Rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bt,Vt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bt===void 0&&(Bt=Ye(`canvas`)),Bt.width=e.width,Bt.height=e.height;let t=Bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ye(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rt(t[e]/255)*255):t[e]=Rt(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ht=0,Ut=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wt(r[t].image)):e.push(Wt(r[t]))}else e=Wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Gt=0,Kt=new V,qt=class r extends rt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=ct(),this.name=``,this.source=new Ut(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Kt).x}get height(){return this.source.getSize(Kt).y}get depth(){return this.source.getSize(Kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){L(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var Jt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=new qt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ut(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xt=class extends Yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$t=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],A=r[14],j=r[3],ne=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*ne,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*ee+s*A+c*M,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*ne,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*ee+d*A+f*M,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*ne,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*ee+h*A+g*M,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*ne,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*ee+y*A+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=en.set(r[0],r[1],r[2]).length(),o=en.set(r[4],r[5],r[6]).length(),s=en.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tn.copy(this);let c=1/a,l=1/o,u=1/s;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=l,tn.elements[5]*=l,tn.elements[6]*=l,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new V,tn=new $t,nn=new V(0,0,0),rn=new V(1,1,1),an=new V,on=new V,sn=new V,cn=new $t,ln=new At,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},fn=0,pn=new V,mn=new At,hn=new $t,gn=new V,_n=new V,vn=new V,yn=new At,bn=new V(1,0,0),xn=new V(0,1,0),Sn=new V(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},Dn=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new un,r=new At,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new H}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Dn.DEFAULT_UP=new V(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},On={type:`move`},kn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(On)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},An={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Mn={h:0,s:0,l:0};function Nn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=lt(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Nn(i,r,e+1/3),this.g=Nn(i,r,e),this.b=Nn(i,r,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=An[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return Lt.workingToColorSpace(Pn.copy(this),e),Math.round(z(Pn.r*255,0,255))*65536+Math.round(z(Pn.g*255,0,255))*256+Math.round(z(Pn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,r=Pn.g,i=Pn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=ze){Lt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,r=Pn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Mn);let n=ft(jn.h,Mn.h,t),r=ft(jn.s,Mn.s,t),i=ft(jn.l,Mn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new W;W.NAMES=An;var Fn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},In=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new V,Rn=new V,zn=new V,Bn=new V,Vn=new V,Hn=new V,Un=new V,Wn=new V,Gn=new V,Kn=new V,qn=new Jt,Jn=new Jt,Yn=new Jt,Xn=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ln.subVectors(e,t),r.cross(Ln);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ln.subVectors(r,t),Rn.subVectors(n,t),zn.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(Rn),s=Ln.dot(zn),c=Rn.dot(Rn),l=Rn.dot(zn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Bn)!==null&&Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Bn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Bn.x),s.addScaledVector(a,Bn.y),s.addScaledVector(o,Bn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return qn.setScalar(0),Jn.setScalar(0),Yn.setScalar(0),qn.fromBufferAttribute(e,t),Jn.fromBufferAttribute(e,n),Yn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(qn,i.x),a.addScaledVector(Jn,i.y),a.addScaledVector(Yn,i.z),a}static isFrontFacing(e,t,n,r){return Ln.subVectors(n,t),Rn.subVectors(e,t),Ln.cross(Rn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Ln.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Vn.subVectors(r,n),Hn.subVectors(i,n),Wn.subVectors(e,n);let s=Vn.dot(Wn),c=Hn.dot(Wn);if(s<=0&&c<=0)return t.copy(n);Gn.subVectors(e,r);let l=Vn.dot(Gn),u=Hn.dot(Gn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Vn,a);Kn.subVectors(e,i);let f=Vn.dot(Kn),p=Hn.dot(Kn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Hn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Un.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Un,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Vn,a).addScaledVector(Hn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,$n):$n.fromBufferAttribute(r,t),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),cr.subVectors(this.max,sr),tr.subVectors(e.a,sr),nr.subVectors(e.b,sr),rr.subVectors(e.c,sr),ir.subVectors(nr,tr),ar.subVectors(rr,nr),or.subVectors(tr,rr);let t=[0,-ir.z,ir.y,0,-ar.z,ar.y,0,-or.z,or.y,ir.z,0,-ir.x,ar.z,0,-ar.x,or.z,0,-or.x,-ir.y,ir.x,0,-ar.y,ar.x,0,-or.y,or.x,0];return!dr(t,tr,nr,rr,cr)||(t=[1,0,0,0,1,0,0,0,1],!dr(t,tr,nr,rr,cr))?!1:(lr.crossVectors(ir,ar),t=[lr.x,lr.y,lr.z],dr(t,tr,nr,rr,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new V,new V,new V,new V,new V,new V,new V,new V],$n=new V,er=new Zn,tr=new V,nr=new V,rr=new V,ir=new V,ar=new V,or=new V,sr=new V,cr=new V,lr=new V,ur=new V;function dr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ur.fromArray(e,a);let o=i.x*Math.abs(ur.x)+i.y*Math.abs(ur.y)+i.z*Math.abs(ur.z),s=t.dot(ur),c=n.dot(ur),l=r.dot(ur);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fr=new V,pr=new B,mr=0,hr=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXY(t,pr.x,pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix4(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyNormalMatrix(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.transformDirection(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class extends hr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_r=class extends hr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends hr{constructor(e,t,n){super(new Float32Array(e),t,n)}},vr=new Zn,yr=new V,br=new V,xr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(br)),this.expandByPoint(yr.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sr=0,Cr=new $t,wr=new Dn,Tr=new V,Er=new Zn,Dr=new Zn,Or=new V,kr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(qe(e)?_r:gr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cr.makeRotationFromQuaternion(e),this.applyMatrix4(Cr),this}rotateX(e){return Cr.makeRotationX(e),this.applyMatrix4(Cr),this}rotateY(e){return Cr.makeRotationY(e),this.applyMatrix4(Cr),this}rotateZ(e){return Cr.makeRotationZ(e),this.applyMatrix4(Cr),this}translate(e,t,n){return Cr.makeTranslation(e,t,n),this.applyMatrix4(Cr),this}scale(e,t,n){return Cr.makeScale(e,t,n),this.applyMatrix4(Cr),this}lookAt(e){return wr.lookAt(e),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,Er.min),this.boundingBox.expandByPoint(Or),Or.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(Or)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Er.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(Er.min,Dr.min),Er.expandByPoint(Or),Or.addVectors(Er.max,Dr.max),Er.expandByPoint(Or)):(Er.expandByPoint(Dr.min),Er.expandByPoint(Dr.max))}Er.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Or.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Or));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Or.fromBufferAttribute(a,t),o&&(Tr.fromBufferAttribute(e,t),Or.add(Tr)),r=Math.max(r,n.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new hr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new B,f=new B,p=new B,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new hr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Or.fromBufferAttribute(e,t),Or.normalize(),e.setXYZ(t,Or.x,Or.y,Or.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new hr(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=We,this.updateRanges=[],this.version=0,this.uuid=ct()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ct()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ct()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jr=new V,Mr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix4(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyNormalMatrix(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.transformDirection(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),i=Ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new hr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Nr=0,Pr=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){L(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Fr=class extends Pr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ir,Lr=new V,Rr=new V,zr=new V,Br=new B,Vr=new B,Hr=new $t,Ur=new V,Wr=new V,Gr=new V,Kr=new B,qr=new B,Jr=new B,Yr=class extends Dn{constructor(e=new Fr){if(super(),this.isSprite=!0,this.type=`Sprite`,Ir===void 0){Ir=new kr;let e=new Ar(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute(`position`,new Mr(e,3,0,!1)),Ir.setAttribute(`uv`,new Mr(e,2,3,!1))}this.geometry=Ir,this.material=e,this.center=new B(.5,.5),this.count=1}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Rr.setFromMatrixScale(this.matrixWorld),Hr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-zr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Xr(Ur.set(-.5,-.5,0),zr,a,Rr,r,i),Xr(Wr.set(.5,-.5,0),zr,a,Rr,r,i),Xr(Gr.set(.5,.5,0),zr,a,Rr,r,i),Kr.set(0,0),qr.set(1,0),Jr.set(1,1);let o=e.ray.intersectTriangle(Ur,Wr,Gr,!1,Lr);if(o===null&&(Xr(Wr.set(-.5,.5,0),zr,a,Rr,r,i),qr.set(0,1),o=e.ray.intersectTriangle(Ur,Gr,Wr,!1,Lr),o===null))return;let s=e.ray.origin.distanceTo(Lr);s<e.near||s>e.far||t.push({distance:s,point:Lr.clone(),uv:Xn.getInterpolation(Lr,Ur,Wr,Gr,Kr,qr,Jr,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Xr(e,t,n,r,i,a){Br.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Vr.copy(Br):(Vr.x=a*Br.x-i*Br.y,Vr.y=i*Br.x+a*Br.y),e.copy(t),e.x+=Vr.x,e.y+=Vr.y,e.applyMatrix4(Hr)}var Zr=new V,Qr=new V,$r=new V,ei=new V,ti=new V,ni=new V,ri=new V,ii=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zr.copy(this.origin).addScaledVector(this.direction,t),Zr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Qr.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(Qr);let i=e.distanceTo(t)*.5,a=-this.direction.dot($r),o=ei.dot(this.direction),s=-ei.dot($r),c=ei.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Qr).addScaledVector($r,d),f}intersectSphere(e,t){Zr.subVectors(e.center,this.origin);let n=Zr.dot(this.direction),r=Zr.dot(Zr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Zr)!==null}intersectTriangle(e,t,n,r,i){ti.subVectors(t,e),ni.subVectors(n,e),ri.crossVectors(ti,ni);let a=this.direction.dot(ri),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,e);let s=o*this.direction.dot(ni.crossVectors(ei,ni));if(s<0)return null;let c=o*this.direction.dot(ti.cross(ei));if(c<0||s+c>a)return null;let l=-o*ei.dot(ri);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oi=new $t,si=new ii,ci=new xr,li=new V,ui=new V,di=new V,fi=new V,pi=new V,mi=new V,hi=new V,gi=new V,K=class extends Dn{constructor(e=new kr,t=new ai){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){mi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(pi.fromBufferAttribute(s,e),a?mi.addScaledVector(pi,r):mi.addScaledVector(pi.sub(t),r))}t.add(mi)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ci.copy(n.boundingSphere),ci.applyMatrix4(i),si.copy(e.ray).recast(e.near),!(ci.containsPoint(si.origin)===!1&&(si.intersectSphere(ci,li)===null||si.origin.distanceToSquared(li)>(e.far-e.near)**2))&&(oi.copy(i).invert(),si.copy(e.ray).applyMatrix4(oi),(n.boundingBox===null||si.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=vi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=vi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=vi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=vi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _i(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;gi.copy(s),gi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(gi);return l<n.near||l>n.far?null:{distance:l,point:gi.clone(),object:e}}function vi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ui),e.getVertexPosition(c,di),e.getVertexPosition(l,fi);let u=_i(e,t,n,r,ui,di,fi,hi);if(u){let e=new V;Xn.getBarycoord(hi,ui,di,fi,e),i&&(u.uv=Xn.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=Xn.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=Xn.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};Xn.getNormal(ui,di,fi,t.normal),u.face=t,u.barycoord=e}return u}var yi=class extends qt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bi=class extends hr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xi=new $t,Si=new $t,Ci=[],wi=new Zn,Ti=new $t,Ei=new K,Di=new xr,Oi=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ti)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xi),wi.copy(e.boundingBox).applyMatrix4(xi),this.boundingBox.union(wi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xi),Di.copy(e.boundingSphere).applyMatrix4(xi),this.boundingSphere.union(Di)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ei.geometry=this.geometry,Ei.material=this.material,Ei.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Di.copy(this.boundingSphere),Di.applyMatrix4(n),e.ray.intersectsSphere(Di)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xi),Si.multiplyMatrices(n,xi),Ei.matrixWorld=Si,Ei.raycast(e,Ci);for(let e=0,n=Ci.length;e<n;e++){let n=Ci[e];n.instanceId=i,n.object=this,t.push(n)}Ci.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ki=new V,Ai=new V,ji=new H,Mi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ki.subVectors(n,t).cross(Ai.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ki),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ji.getNormalMatrix(e),r=this.coplanarPoint(ki).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new xr,Pi=new B(.5,.5),Fi=new V,Ii=class{constructor(e=new Mi,t=new Mi,n=new Mi,r=new Mi,i=new Mi,a=new Mi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ke,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476+Pi.distanceTo(e.center),Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fi.x=r.normal.x>0?e.max.x:e.min.x,Fi.y=r.normal.y>0?e.max.y:e.min.y,Fi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Li=class extends Pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ri=new V,zi=new V,Bi=new $t,Vi=new ii,Hi=new xr,Ui=new V,Wi=new V,Gi=class extends Dn{constructor(e=new kr,t=new Li){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ri.fromBufferAttribute(t,e-1),zi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ri.distanceTo(zi);e.setAttribute(`lineDistance`,new G(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hi.copy(n.boundingSphere),Hi.applyMatrix4(r),Hi.radius+=i,e.ray.intersectsSphere(Hi)===!1)return;Bi.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Bi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ki(this,e,Vi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ki(this,e,Vi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ki(this,e,Vi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ki(this,e,Vi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ri.fromBufferAttribute(s,i),zi.fromBufferAttribute(s,a),n.distanceSqToSegment(Ri,zi,Ui,Wi)>r)return;Ui.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ui);if(!(c<t.near||c>t.far))return{distance:c,point:Wi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var qi=class extends qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ji=class extends qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends qt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xi=class extends Yi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zi=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qi=class e extends kr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$i=class e extends kr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},q=class e extends kr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class e extends q{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class e extends kr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},na=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new $t;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ra=class extends na{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ia=class extends ra{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function aa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var oa=new V,sa=new V,ca=new aa,la=new aa,ua=new aa,da=class extends na{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(sa.subVectors(r[0],r[1]).add(r[0]),c=sa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(oa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=oa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ca.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),la.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ua.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ca.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),la.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ua.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ca.calc(s),la.calc(s),ua.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pa(e,t){let n=1-e;return n*n*t}function ma(e,t){return 2*(1-e)*e*t}function ha(e,t){return e*e*t}function ga(e,t,n,r){return pa(e,t)+ma(e,n)+ha(e,r)}function _a(e,t){let n=1-e;return n*n*n*t}function va(e,t){let n=1-e;return 3*n*n*e*t}function ya(e,t){return 3*(1-e)*e*e*t}function ba(e,t){return e*e*e*t}function xa(e,t,n,r,i){return _a(e,t)+va(e,n)+ya(e,r)+ba(e,i)}var Sa=class extends na{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,r.x,i.x,a.x,o.x),xa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends na{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,r.x,i.x,a.x,o.x),xa(e,r.y,i.y,a.y,o.y),xa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends na{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends na{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends na{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ga(e,r.x,i.x,a.x),ga(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends na{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ga(e,r.x,i.x,a.x),ga(e,r.y,i.y,a.y),ga(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends na{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fa(o,s.x,c.x,l.x,u.x),fa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:da,CubicBezierCurve:Sa,CubicBezierCurve3:Ca,EllipseCurve:ra,LineCurve:wa,LineCurve3:Ta,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Da,SplineCurve:Oa}),Aa=class extends na{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ka[n.type]().fromJSON(n))}return this}},ja=class extends Aa{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ea(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Sa(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Oa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ra(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ma=class extends ja{constructor(e){super(e),this.uuid=ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ja().fromJSON(n))}return this}};function Na(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Pa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Va(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ia(a,o,n,s,c,l,0),o}function Pa(e,t,n,r,i){let a;if(i===fo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=co(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=co(i/r|0,e[i],e[i+1],a);return a&&eo(a,a.next)&&(lo(a),a=a.next),a}function Fa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(eo(n,n.next)||$a(n.prev,n,n.next)===0)){if(lo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ia(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ka(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ra(e,r,i,a):La(e)){t.push(c.i,e.i,l.i),lo(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=za(Fa(e),t),Ia(e,t,n,r,i,a,2)):o===2&&Ba(e,t,n,r,i,a):Ia(Fa(e),t,n,r,i,a,1);break}}}function La(e){let t=e.prev,n=e,r=e.next;if($a(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Za(i,s,a,c,o,l,m.x,m.y)&&$a(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ra(e,t,n,r){let i=e.prev,a=e,o=e.next;if($a(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ja(p,m,t,n,r),v=Ja(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Za(s,u,c,d,l,f,y.x,y.y)&&$a(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Za(s,u,c,d,l,f,b.x,b.y)&&$a(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Za(s,u,c,d,l,f,y.x,y.y)&&$a(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Za(s,u,c,d,l,f,b.x,b.y)&&$a(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function za(e,t){let n=e;do{let r=n.prev,i=n.next.next;!eo(r,i)&&to(r,n,n.next,i)&&ao(r,i)&&ao(i,r)&&(t.push(r.i,n.i,i.i),lo(n),lo(n.next),n=e=i),n=n.next}while(n!==e);return Fa(n)}function Ba(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Qa(o,e)){let s=so(o,e);o=Fa(o,o.next),s=Fa(s,s.next),Ia(o,t,n,r,i,a,0),Ia(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Va(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Pa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ya(o))}i.sort(Ha);for(let e=0;e<i.length;e++)n=Ua(i[e],n);return n}function Ha(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ua(e,t){let n=Wa(e,t);if(!n)return t;let r=so(n,e);return Fa(r,r.next),Fa(n,n.next)}function Wa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(eo(e,n))return n;do{if(eo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Xa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ao(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ga(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ga(e,t){return $a(e.prev,e,t.prev)<0&&$a(t.next,e,e.next)<0}function Ka(e,t,n,r){let i=e;do i.z===0&&(i.z=Ja(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,qa(i)}function qa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ja(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Ya(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Xa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Za(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Xa(e,t,n,r,i,a,o,s)}function Qa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!io(e,t)&&(ao(e,t)&&ao(t,e)&&oo(e,t)&&($a(e.prev,e,t.prev)||$a(e,t.prev,t))||eo(e,t)&&$a(e.prev,e,e.next)>0&&$a(t.prev,t,t.next)>0)}function $a(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function eo(e,t){return e.x===t.x&&e.y===t.y}function to(e,t,n,r){let i=ro($a(e,t,n)),a=ro($a(e,t,r)),o=ro($a(n,r,e)),s=ro($a(n,r,t));return!!(i!==a&&o!==s||i===0&&no(e,n,t)||a===0&&no(e,r,t)||o===0&&no(n,e,r)||s===0&&no(n,t,r))}function no(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ro(e){return e>0?1:e<0?-1:0}function io(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&to(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ao(e,t){return $a(e.prev,e,e.next)<0?$a(e,t,e.next)>=0&&$a(e,e.prev,t)>=0:$a(e,t,e.prev)<0||$a(e,e.next,t)<0}function oo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function so(e,t){let n=uo(e.i,e.x,e.y),r=uo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function co(e,t,n,r){let i=uo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function lo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function uo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var po=class{static triangulate(e,t,n=2){return Na(e,t,n)}},mo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ho(e),go(n,e);let a=e.length;t.forEach(ho);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,go(n,t[e]);let o=po.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ho(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function go(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var _o=class e extends kr{constructor(e=new Ma([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?vo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!mo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];mo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));if(s<=10000000000000001e-36*c*c){e.splice(r,1),n--;continue}t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let A=[],j,ne=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);A.push(j),ne=ne.concat(j)}let re;if(p===0)re=mo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],te[t],a);N(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=A[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],j[e],a);N(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=mo.triangulateShape(e,t)}let M=re.length,ie=d+f;for(let e=0;e<O;e++){let t=l?ee(C[e],ne[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),N(x.x,x.y,x.z)):N(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?ee(C[t],ne[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),N(x.x,x.y,x.z)):N(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],te[e],r);N(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=A[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],j[e],r);_?N(i.x,i.y+g[s-1].y,g[s-1].x+n):N(i.x,i.y,c+n)}}}ae(),oe();function ae(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<M;e++){let n=re[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<M;e++){let n=re[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<M;e++){let t=re[e];ce(t[2],t[1],t[0])}for(let e=0;e<M;e++){let t=re[e];ce(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function N(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yo(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ka[i.type]().fromJSON(i)),new e(r,t.options)}},vo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function yo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var bo=class e extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xo=class e extends kr{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},So=class e extends kr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Co=class e extends kr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wo=class e extends kr{constructor(e=new Ma([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;mo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];mo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=mo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return To(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function To(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Eo=class e extends kr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Do=class e extends kr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Oo=class e extends kr{constructor(e=new Da(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ko(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(jo(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(jo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ao(e){let t={};for(let n=0;n<e.length;n++){let r=ko(e[n]);for(let e in r)t[e]=r[e]}return t}function jo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Mo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function No(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var Po={clone:ko,merge:Ao},Fo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Io=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lo=class extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fo,this.fragmentShader=Io,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=Mo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ro=class extends Lo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},zo=class extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bo=class extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ho(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Uo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Wo=class extends Uo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I,endingEnd:I}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ie:i=e,o=2*t-n;break;case Le:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ie:a=e,s=2*n-t;break;case Le:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Go=class extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ko=class extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qo=class extends Uo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},Jo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Je(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Jo.prototype.ValueTypeName=``,Jo.prototype.TimeBufferType=Float32Array,Jo.prototype.ValueBufferType=Float32Array,Jo.prototype.DefaultInterpolation=Pe;var Yo=class extends Jo{constructor(e,t,n){super(e,t,n)}};Yo.prototype.ValueTypeName=`bool`,Yo.prototype.ValueBufferType=Array,Yo.prototype.DefaultInterpolation=Ne,Yo.prototype.InterpolantFactoryMethodLinear=void 0,Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`color`;var Zo=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName=`number`;var Qo=class extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)At.slerpFlat(i,0,a,c-o,a,c,s);return i}},$o=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};$o.prototype.ValueTypeName=`quaternion`,$o.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Jo{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName=`string`,es.prototype.ValueBufferType=Array,es.prototype.DefaultInterpolation=Ne,es.prototype.InterpolantFactoryMethodLinear=void 0,es.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};ts.prototype.ValueTypeName=`vector`;var ns={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rs(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rs(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rs(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var is=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},as=class{constructor(e){this.manager=e===void 0?is:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var os=new WeakMap,ss=class extends as{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ns.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=os.get(a);e===void 0&&(e=[],os.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ye(`img`);function s(){l(),t&&t(this);let n=os.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}os.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ns.remove(`image:${e}`);let n=os.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}os.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ns.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},cs=class extends as{constructor(e){super(e)}load(e,t,n,r){let i=new qt,a=new ss(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ls=class extends Dn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},us=new $t,ds=new V,fs=new V,ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ds.setFromMatrixPosition(e.matrixWorld),t.position.copy(ds),fs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fs),t.updateMatrixWorld(),us.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(us,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(us)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ms=new V,hs=new At,gs=new V,_s=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ms,hs,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ms,hs,gs.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ms,hs,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ms,hs,gs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new V,ys=new B,bs=new B,xs=class extends _s{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,ys,bs),t.subVectors(bs,ys)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=class extends ps{constructor(){super(new xs(90,1,.5,500)),this.isPointLightShadow=!0}},Cs=class extends ls{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ss}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ws=class extends _s{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ts=class extends ps{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Ts}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ds=class extends ls{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Os=class extends kr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ks=-90,As=1,js=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xs(ks,As,e,t);r.layers=this.layers,this.add(r);let i=new xs(ks,As,e,t);i.layers=this.layers,this.add(i);let a=new xs(ks,As,e,t);a.layers=this.layers,this.add(a);let o=new xs(ks,As,e,t);o.layers=this.layers,this.add(o);let s=new xs(ks,As,e,t);s.layers=this.layers,this.add(s);let c=new xs(ks,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ms=class extends xs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ns=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ps.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ps(){this._document.hidden===!1&&this.reset()}var Fs=`\\[\\]\\.:\\/`,Is=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ls=`[^\\[\\]\\.:\\/]`,Rs=`[^`+Fs.replace(`\\.`,``)+`]`,zs=`((?:WC+[\\/:])*)`.replace(`WC`,Ls),Bs=`(WCOD+)?`.replace(`WCOD`,Rs),Vs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ls),Hs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ls),Us=RegExp(`^`+zs+Bs+Vs+Hs+`$`),Ws=[`material`,`materials`,`bones`,`map`],Gs=class{constructor(e,t,n){let r=n||Ks.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ks=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Is,``)}static parseTrackName(e){let t=Us.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ws.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;R(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ks.Composite=Gs,Ks.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ks.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ks.prototype.GetterByBindingType=[Ks.prototype._getValue_direct,Ks.prototype._getValue_array,Ks.prototype._getValue_arrayElement,Ks.prototype._getValue_toArray],Ks.prototype.SetterByBindingTypeAndVersioning=[[Ks.prototype._setValue_direct,Ks.prototype._setValue_direct_setNeedsUpdate,Ks.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_array,Ks.prototype._setValue_array_setNeedsUpdate,Ks.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_arrayElement,Ks.prototype._setValue_arrayElement_setNeedsUpdate,Ks.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_fromArray,Ks.prototype._setValue_fromArray_setNeedsUpdate,Ks.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function qs(e,t,n,r){let i=Js(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case ee:return e*t/i.components*i.byteLength;case O:return e*t*2/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case te:return e*t*4/i.components*i.byteLength;case A:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case M:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case N:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case P:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Js(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function Ys(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Xs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Zs={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`},J={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Qs={basic:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Zs.meshbasic_vert,fragmentShader:Zs.meshbasic_frag},lambert:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:Zs.meshlambert_vert,fragmentShader:Zs.meshlambert_frag},phong:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zs.meshphong_vert,fragmentShader:Zs.meshphong_frag},standard:{uniforms:Ao([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zs.meshphysical_vert,fragmentShader:Zs.meshphysical_frag},toon:{uniforms:Ao([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:Zs.meshtoon_vert,fragmentShader:Zs.meshtoon_frag},matcap:{uniforms:Ao([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Zs.meshmatcap_vert,fragmentShader:Zs.meshmatcap_frag},points:{uniforms:Ao([J.points,J.fog]),vertexShader:Zs.points_vert,fragmentShader:Zs.points_frag},dashed:{uniforms:Ao([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zs.linedashed_vert,fragmentShader:Zs.linedashed_frag},depth:{uniforms:Ao([J.common,J.displacementmap]),vertexShader:Zs.depth_vert,fragmentShader:Zs.depth_frag},normal:{uniforms:Ao([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Zs.meshnormal_vert,fragmentShader:Zs.meshnormal_frag},sprite:{uniforms:Ao([J.sprite,J.fog]),vertexShader:Zs.sprite_vert,fragmentShader:Zs.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zs.background_vert,fragmentShader:Zs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Zs.backgroundCube_vert,fragmentShader:Zs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zs.cube_vert,fragmentShader:Zs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zs.equirect_vert,fragmentShader:Zs.equirect_frag},distance:{uniforms:Ao([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zs.distance_vert,fragmentShader:Zs.distance_frag},shadow:{uniforms:Ao([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:Zs.shadow_vert,fragmentShader:Zs.shadow_frag}};Qs.physical={uniforms:Ao([Qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Zs.meshphysical_vert,fragmentShader:Zs.meshphysical_frag};var $s={r:0,b:0,g:0},ec=new $t,tc=new H;tc.set(-1,0,0,0,1,0,0,0,1);function nc(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new K(new Qi(1,1,1),new Lo({name:`BackgroundCubeMaterial`,uniforms:ko(Qs.backgroundCube.uniforms),vertexShader:Qs.backgroundCube.vertexShader,fragmentShader:Qs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ec.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tc),l.material.toneMapped=Lt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new So(2,2),new Lo({name:`BackgroundMaterial`,uniforms:ko(Qs.background.uniforms),vertexShader:Qs.background.vertexShader,fragmentShader:Qs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB($s,No(e)),n.buffers.color.setClear($s.r,$s.g,$s.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function rc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ic(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ac(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function oc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Mi,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sc=4,cc=[.125,.215,.35,.446,.526,.582],lc=20,uc=256,dc=new ws,fc=new W,pc=null,mc=0,hc=0,gc=!1,_c=new V,vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_c}=i;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(pc,mc,hc),this._renderer.xr.enabled=gc,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:Be,depthBuffer:!1},r=bc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=yc(r)),this._blurMaterial=Cc(r,e,t),this._ggxMaterial=Sc(r,e,t)}return r}_compileMaterial(e){let t=new K(new kr,e);this._renderer.compile(t,dc)}_sceneToCubeUV(e,t,n,r,i){let a=new xs(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(fc),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new K(new Qi,new ai({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(fc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;xc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;xc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,dc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-sc?n-d+sc:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,xc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,dc),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,xc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,dc)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&R(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):lc;m>lc&&L(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lc}`);let h=[],g=0;for(let e=0;e<lc;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];xc(t,3*v*(r>_-sc?r-_+sc:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,dc)}};function yc(e){let t=[],n=[],r=[],i=e,a=e-sc+1+cc.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-sc?s=cc[o-e+sc-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new kr;h.setAttribute(`position`,new hr(f,3)),h.setAttribute(`uv`,new hr(p,2)),h.setAttribute(`faceIndex`,new hr(m,1)),r.push(new K(h,null)),i>sc&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function bc(e,t,n){let r=new Xt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function xc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Sc(e,t,n){return new Lo({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:uc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ec(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Cc(e,t,n){let r=new Float32Array(lc),i=new V(0,1,0);return new Lo({name:`SphericalGaussianBlur`,defines:{n:lc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function wc(){return new Lo({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tc(){return new Lo({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}var Dc=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new qi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qi(5,5,5),i=new Lo({name:`CubemapFromEquirect`,uniforms:ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new js(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Oc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Dc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new vc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new vc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function kc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ac(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?_r:gr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function jc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Mc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Nc(e,t,n){let r=new WeakMap,i=new Jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Zt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Pc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Fc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ic(e,t,n,r,i){let a=new Xt(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new Yi(t,n):void 0}),o=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),s=new kr;s.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let c=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new K(s,c),u=new ws(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,_=[],v=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&_.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},Lt.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=Fc[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var Lc=new qt,Rc=new Yi(1,1),zc=new Zt,Bc=new Qt,Vc=new qi,Hc=[],Uc=[],Wc=new Float32Array(16),Gc=new Float32Array(9),Kc=new Float32Array(4);function qc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Hc[i];if(a===void 0&&(a=new Float32Array(i),Hc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Jc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Yc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xc(e,t){let n=Uc[t];n===void 0&&(n=new Int32Array(t),Uc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Zc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jc(n,t))return;e.uniform2fv(this.addr,t),Yc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Jc(n,t))return;e.uniform3fv(this.addr,t),Yc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jc(n,t))return;e.uniform4fv(this.addr,t),Yc(n,t)}}function tl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Yc(n,t)}else{if(Jc(n,r))return;Kc.set(r),e.uniformMatrix2fv(this.addr,!1,Kc),Yc(n,r)}}function nl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Yc(n,t)}else{if(Jc(n,r))return;Gc.set(r),e.uniformMatrix3fv(this.addr,!1,Gc),Yc(n,r)}}function rl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Yc(n,t)}else{if(Jc(n,r))return;Wc.set(r),e.uniformMatrix4fv(this.addr,!1,Wc),Yc(n,r)}}function il(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jc(n,t))return;e.uniform2iv(this.addr,t),Yc(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jc(n,t))return;e.uniform3iv(this.addr,t),Yc(n,t)}}function sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jc(n,t))return;e.uniform4iv(this.addr,t),Yc(n,t)}}function cl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jc(n,t))return;e.uniform2uiv(this.addr,t),Yc(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jc(n,t))return;e.uniform3uiv(this.addr,t),Yc(n,t)}}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jc(n,t))return;e.uniform4uiv(this.addr,t),Yc(n,t)}}function fl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Rc.compareFunction=n.isReversedDepthBuffer()?518:515,a=Rc):a=Lc,n.setTexture2D(t||a,i)}function pl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Bc,i)}function ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Vc,i)}function hl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||zc,i)}function gl(e){switch(e){case 5126:return Zc;case 35664:return Qc;case 35665:return $c;case 35666:return el;case 35674:return tl;case 35675:return nl;case 35676:return rl;case 5124:case 35670:return il;case 35667:case 35671:return al;case 35668:case 35672:return ol;case 35669:case 35673:return sl;case 5125:return cl;case 36294:return ll;case 36295:return ul;case 36296:return dl;case 35678:case 36198:case 36298:case 36306:case 35682:return fl;case 35679:case 36299:case 36307:return pl;case 35680:case 36300:case 36308:case 36293:return ml;case 36289:case 36303:case 36311:case 36292:return hl}}function _l(e,t){e.uniform1fv(this.addr,t)}function vl(e,t){let n=qc(t,this.size,2);e.uniform2fv(this.addr,n)}function yl(e,t){let n=qc(t,this.size,3);e.uniform3fv(this.addr,n)}function bl(e,t){let n=qc(t,this.size,4);e.uniform4fv(this.addr,n)}function xl(e,t){let n=qc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sl(e,t){let n=qc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cl(e,t){let n=qc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wl(e,t){e.uniform1iv(this.addr,t)}function Tl(e,t){e.uniform2iv(this.addr,t)}function El(e,t){e.uniform3iv(this.addr,t)}function Dl(e,t){e.uniform4iv(this.addr,t)}function Ol(e,t){e.uniform1uiv(this.addr,t)}function kl(e,t){e.uniform2uiv(this.addr,t)}function Al(e,t){e.uniform3uiv(this.addr,t)}function jl(e,t){e.uniform4uiv(this.addr,t)}function Ml(e,t,n){let r=this.cache,i=t.length,a=Xc(n,i);Jc(r,a)||(e.uniform1iv(this.addr,a),Yc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Rc:Lc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Nl(e,t,n){let r=this.cache,i=t.length,a=Xc(n,i);Jc(r,a)||(e.uniform1iv(this.addr,a),Yc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Bc,a[e])}function Pl(e,t,n){let r=this.cache,i=t.length,a=Xc(n,i);Jc(r,a)||(e.uniform1iv(this.addr,a),Yc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Vc,a[e])}function Fl(e,t,n){let r=this.cache,i=t.length,a=Xc(n,i);Jc(r,a)||(e.uniform1iv(this.addr,a),Yc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||zc,a[e])}function Il(e){switch(e){case 5126:return _l;case 35664:return vl;case 35665:return yl;case 35666:return bl;case 35674:return xl;case 35675:return Sl;case 35676:return Cl;case 5124:case 35670:return wl;case 35667:case 35671:return Tl;case 35668:case 35672:return El;case 35669:case 35673:return Dl;case 5125:return Ol;case 36294:return kl;case 36295:return Al;case 36296:return jl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ml;case 35679:case 36299:case 36307:return Nl;case 35680:case 36300:case 36308:case 36293:return Pl;case 36289:case 36303:case 36311:case 36292:return Fl}}var Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gl(t.type)}},Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Il(t.type)}},zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Vl(e,t){e.seq.push(t),e.map[t.id]=t}function Hl(e,t,n){let r=e.name,i=r.length;for(Bl.lastIndex=0;;){let a=Bl.exec(r),o=Bl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Vl(n,l===void 0?new Ll(s,e,t):new Rl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new zl(s),Vl(n,e)),n=e}}}var Ul=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Hl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Wl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Gl=37297,Kl=0;function ql(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Jl=new H;function Yl(e){Lt._getMatrix(Jl,Lt.workingColorSpace,e);let t=`mat3( ${Jl.elements.map(e=>e.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Xl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ql(e.getShaderSource(t),r)}return i}function Zl(e,t){let n=Yl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Ql={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function $l(e,t){let n=Ql[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var eu=new V;function tu(){return Lt.getLuminanceCoefficients(eu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eu.x.toFixed(4)}, ${eu.y.toFixed(4)}, ${eu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function nu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(au).join(`
`)}function ru(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function iu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function au(e){return e!==``}function ou(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function su(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cu=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(e){return e.replace(cu,du)}var uu=new Map;function du(e,t){let n=Zs[t];if(n===void 0){let e=uu.get(t);if(e!==void 0)n=Zs[e],L(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return lu(n)}var fu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(e){return e.replace(fu,mu)}function mu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var gu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function _u(e){return gu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var vu={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function yu(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:vu[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var bu={302:`ENVMAP_MODE_REFRACTION`};function xu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:bu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Su={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Cu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Su[e.combine]||`ENVMAP_BLENDING_NONE`}function wu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Tu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=_u(n),l=yu(n),u=xu(n),d=Cu(n),f=wu(n),p=nu(n),m=ru(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(au).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(au).join(`
`),_.length>0&&(_+=`
`)):(g=[hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(au).join(`
`),_=[hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Zs.tonemapping_pars_fragment,n.toneMapping===0?``:$l(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Zs.colorspace_pars_fragment,Zl(`linearToOutputTexel`,n.outputColorSpace),tu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(au).join(`
`)),o=lu(o),o=ou(o,n),o=su(o,n),s=lu(s),s=ou(s,n),s=su(s,n),o=pu(o),s=pu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Wl(i,i.VERTEX_SHADER,y),S=Wl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Xl(i,x,`vertex`),n=Xl(i,S,`fragment`);R(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ul(i,h),T=iu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Gl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Kl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Eu=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ou(e),t.set(e,n)),n}},Ou=class{constructor(e){this.id=Eu++,this.code=e,this.usedTimes=0}};function ku(e){return e===1030||e===37490||e===36285}function Au(e,t,n,r,i,a){let o=new dn,s=new Du,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,ee,O,k;if(C){let e=Qs[C];D=e.vertexShader,ee=e.fragmentShader}else D=i.vertexShader,ee=i.fragmentShader,s.update(i),O=s.getVertexShaderID(i),k=s.getFragmentShaderID(i);let te=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,re=!!i.map,M=!!i.matcap,ie=!!x,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap,N=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.dispersion>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=fe&&!!i.anisotropyMap,ye=pe&&!!i.clearcoatMap,be=pe&&!!i.clearcoatNormalMap,xe=pe&&!!i.clearcoatRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,Te=ge&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=_e&&!!i.transmissionMap,Ae=_e&&!!i.thicknessMap,je=!!i.gradientMap,P=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,F=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(F=e.toneMapping);let Fe={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:j,instancingColor:j&&h.instanceColor!==null,instancingMorph:j&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&ku(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ve,clearcoat:pe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,dispersion:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:_e,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:re&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:se&&m(i.bumpMap.channel),normalMapUv:N&&m(i.normalMap.channel),displacementMapUv:ce&&m(i.displacementMap.channel),emissiveMapUv:le&&m(i.emissiveMap.channel),metalnessMapUv:ue&&m(i.metalnessMap.channel),roughnessMapUv:de&&m(i.roughnessMap.channel),anisotropyMapUv:ve&&m(i.anisotropyMap.channel),clearcoatMapUv:ye&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&m(i.sheenRoughnessMap.channel),specularMapUv:Ee&&m(i.specularMap.channel),specularColorMapUv:De&&m(i.specularColorMap.channel),specularIntensityMapUv:Oe&&m(i.specularIntensityMap.channel),transmissionMapUv:ke&&m(i.transmissionMap.channel),thicknessMapUv:Ae&&m(i.thicknessMap.channel),alphaMapUv:P&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(re||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:h.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&Lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Qs[t];n=Po.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Tu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function ju(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Mu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Nu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Pu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Mu),r.length>1&&r.sort(t||Nu),i.length>1&&i.sort(t||Nu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Fu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Pu,e.set(t,[i])):n>=r.length?(i=new Pu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Iu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Lu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ru=0;function zu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Bu(e){let t=new Iu,n=Lu(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new $t,o=new $t;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(zu);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Ru++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Vu(e){let t=new Bu(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Hu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Vu(e),t.set(n,[a])):r>=i.length?(a=new Vu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Uu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wu=`uniform sampler2D shadow_pass;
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
}`,Gu=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ku=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],qu=new $t,Ju=new V,Yu=new V;function Xu(e,t,n){let i=new Ii,a=new B,s=new B,c=new Jt,l=new Bo,u=new Vo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Lo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Uu,fragmentShader:Wu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new kr;y.setAttribute(`position`,new hr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new K(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Xt(a.x,a.y,{format:O,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Yi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Dc(a.x),p.map.depthTexture=new Xi(a.x,m)):(p.map=new Xt(a.x,a.y),p.map.depthTexture=new Yi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}let x=p.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<x;t++){if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ju.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ju),Yu.copy(e.position),Yu.add(Gu[t]),e.up.copy(Ku[t]),e.lookAt(Yu),e.updateMatrixWorld(),n.makeTranslation(-Ju.x,-Ju.y,-Ju.z),qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(qu,e.coordinateSystem,e.reversedDepth)}else p.updateMatrices(d);i=p.getFrustum(),E(n,l,p.camera,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Xt(a.x,a.y,{format:O,type:g})),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value=n.mapSize,_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value=n.mapSize,v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Zu(e,t){function n(){let t=!1,n=new Jt,r=null,i=new Jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),j=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),j=ne>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Jt().fromArray(ae),N=new Jt().fromArray(oe);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(de(e.BLEND),g=!1);return}if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function xe(t){t!==O&&(j&&e.lineWidth(t),O=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+A-1),M!==t&&(e.activeTexture(t),M=t)}function Te(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+A-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function P(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function I(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function ze(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,se.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Pe,texImage3D:F,pixelStorei:I,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:P,scissor:Ie,viewport:Le,reset:Be}}function Qu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Ye(`canvas`)}function T(e,t,n){let r=1,i=Fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.generateMipmaps}function ee(e){l.generateMipmap(e)}function O(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:Lt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function A(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),re(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),ie(t)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&M(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function M(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ie(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let ae=0;function oe(){ae=0}function se(){return ae}function N(e){ae=e}function ce(){let e=ae;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ae+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&Pe(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){xe(n,e,t);return}e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){xe(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);if(e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version){Se(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,j));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&M(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Lt.getPrimaries(Lt.workingColorSpace),n=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=F(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=k(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=A(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&be(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=qs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}t.clearLayerUpdates()}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data)}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=qs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=l.RGBA,i=l.RGBA,a=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,r,i,a,e),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Fe(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Fe(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&ee(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Lt.getPrimaries(Lt.workingColorSpace),o=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=F(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=k(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=A(t,h);_e(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Fe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&ee(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=k(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ne(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Me(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ne(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Me(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Me(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=k(i.internalFormat,a,o,i.normalized,i.colorSpace);Ne(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Me(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Me(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,(!i.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,j)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else ue(t.depthTexture,0);let a=i.__webglTexture,o=Me(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ne(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)Ne(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`Unknown depthTexture format`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function De(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)}function Oe(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ne);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ne(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=k(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Me(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&ee(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&ee(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&ee(i),d.unbindTexture()}e.depthBuffer&&Ee(e)}function ke(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=O(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),ee(t),d.unbindTexture()}}}let Ae=[],je=[];function P(e){if(e.samples>0){if(Ne(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ae.length=0,je.length=0,Ae.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.resolveDepthBuffer===!1&&(Ae.push(a),je.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,je)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ae))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Me(e){return Math.min(p.maxSamples,e.samples)}function Ne(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Pe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function F(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ce,this.resetTextureUnits=oe,this.getTextureUnits=se,this.setTextureUnits=N,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=De,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function $u(e,t){function n(n,r=``){let i,a=Lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ed=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,td=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lo({vertexShader:ed,fragmentShader:td,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new So(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new nd,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new B,O=null,k=new xs;k.viewport=new Jt;let te=new xs;te.viewport=new Jt;let A=[k,te],j=new Ms,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getHandSpace()};function M(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Yi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Xt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let oe=new V,se=new V;function N(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=k.near=t,j.far=te.far=k.far=n,(ne!==j.near||re!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ne=j.near,re=j.far),j.layers.mask=e.layers.mask|6,k.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ce(j,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?N(j,k,te):j.projectionMatrix.copy(k.projectionMatrix),le(e,j,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ue=null;function de(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new xs,o.layers.enable(n),o.viewport=new Jt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Zi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let fe=new Ys;fe.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},id=new $t,ad=new H;ad.set(-1,0,0,0,1,0,0,0,1);function od(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,No(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(id.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ad),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function sd(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return R(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var cd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ld=null;function ud(){return ld===null&&(ld=new yi(cd,16,16,O,g),ld.name=`DFG_LUT`,ld.minFilter=o,ld.magFilter=o,ld.wrapS=t,ld.wrapT=t,ld.generateMipmaps=!1,ld.needsUpdate=!0),ld}var dd=class{constructor(e={}){let{canvas:t=Xe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([te,k,ee]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new V,O=null,A=null,j=[],ne=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null;this._outputColorSpace=ze;let oe=0,se=0,N=null,ce=-1,le=null,ue=new Jt,de=new Jt,fe=null,pe=new W(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Jt(0,0,he,ge),xe=new Jt(0,0,he,ge),Se=!1,Ce=new Ii,we=!1,Te=!1,Ee=new $t,De=new V,Oe=new Jt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return N===null?_e:1}let P=n;function Me(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,z,!1),P===null){let t=`webgl2`;if(P=Me(t,e),P===null)throw Me(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw R(`WebGLRenderer: `+e.message),e}let Ne,Pe,F,Fe,I,Ie,Le,Re,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Ze,$e,et,nt,rt,it;function at(){Ne=new kc(P),Ne.init(),nt=new $u(P,Ne),Pe=new ac(P,Ne,e,nt),F=new Zu(P,Ne),Pe.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),Fe=new Mc(P),I=new ju,Ie=new Qu(P,Ne,F,I,Pe,nt,Fe),Le=new Oc(M),Re=new Xs(P),rt=new rc(P,Re),Be=new Ac(P,Re,Fe,rt),Ve=new Pc(P,Be,Re,rt,Fe),Ze=new Nc(P,Pe,Ie),qe=new oc(I),He=new Au(M,Le,Ne,Pe,rt,qe),Ue=new od(M,I),We=new Fu,Ge=new Hu(Ne),Ye=new nc(M,Le,F,Ve,x,s),Je=new Xu(M,Ve,Pe),it=new sd(P,Fe,Pe,F),$e=new ic(P,Ne,Fe),et=new jc(P,Ne,Fe),Fe.programs=He.programs,M.capabilities=Pe,M.extensions=Ne,M.properties=I,M.renderLists=We,M.shadowMap=Je,M.state=F,M.info=Fe}at(),S!==1009&&(re=new Ic(S,t.width,t.height,r,i));let ot=new rd(M,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){if(ot.isPresenting){L(`WebGLRenderer: Can't change size while VR device is presenting.`);return}he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){R(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),F.viewport(ue.copy(be).multiplyScalar(_e).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),F.scissor(de.copy(xe).multiplyScalar(_e).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){F.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=C.has(t)}if(e){let e=N.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,z,!1),Ye.dispose(),We.dispose(),Ge.dispose(),I.dispose(),Le.dispose(),Ve.dispose(),rt.dispose(),it.dispose(),He.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,ht),ot.removeEventListener(`sessionend`,gt),_t.stop()};function st(e){e.preventDefault(),Qe(`WebGLRenderer: Context Lost.`),ie=!0}function ct(){Qe(`WebGLRenderer: Context Restored.`),ie=!1;let e=Fe.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;at(),Fe.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function z(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),I.remove(e)}function dt(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=Dt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Re.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*je()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*je()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,n),e.side=0,e.needsUpdate=!0,Ct(e,t,n),e.side=2):Ct(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),A=Ge.get(n),A.init(t),ne.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ft(a,n,e),r.add(a)}else ft(t,n,e),r.add(t)}}),A=ne.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){I.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Ys;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,ot.setAnimationLoop(e),e===null?_t.stop():_t.start()},ot.addEventListener(`sessionstart`,ht),ot.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=re!==null&&(N===null||n)&&re.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),A=Ge.get(e,ne.length),A.init(t),A.state.textureUnits=Ie.getTextureUnits(),ne.push(A),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ce.setFromProjectionMatrix(Ee,Ke,t.reversedDepth),Te=this.localClippingEnabled,we=qe.init(this.clippingPlanes,Te),O=We.get(e,j.length),O.init(),j.push(O),ot.enabled===!0&&ot.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,M.sortObjects)}vt(e,t,0,M.sortObjects),O.finish(),M.sortObjects===!0&&O.sort(ve,ye),Ae=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ae&&Ye.addToRenderList(O,e),this.info.render.frame++,we===!0&&qe.beginShadows();let i=A.state.shadowsArray;if(Je.render(i,e,t),we===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}Ae&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(O,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ae&&Ye.render(e),yt(O,e,t)}N!==null&&se===0&&(Ie.updateMultisampleRenderTarget(N),Ie.updateRenderTargetMipmap(N)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),rt.resetDefaultState(),ce=-1,le=null,ne.pop(),ne.length>0?(A=ne[ne.length-1],Ie.setTextureUnits(A.state.textureUnits),we===!0&&qe.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,j.pop(),O=j.length>0?j[j.length-1]:null,ae!==null&&ae.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)A.pushLightProbeGrid(e);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||Ce.intersectsSprite(e)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let t=Ve.update(e),i=e.material;i.visible&&O.push(e,t,i,n,Oe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||Ce.intersectsObject(e))){let t=Ve.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Oe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&O.push(e,t,s,n,Oe.z,o)}}else i.visible&&O.push(e,t,i,n,Oe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),we===!0&&qe.setGlobalState(M.clippingPlanes,n),r&&F.viewport(ue.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Xt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(pe),me=M.getClearAlpha(),me<1&&M.setClearColor(16777215,.5),M.clear(),Ae&&Ye.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),we===!0&&qe.setGlobalState(M.clippingPlanes,r),xt(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(pe,me),p!==void 0&&(r.viewport=p),M.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Ct(e,t,n){t.isScene!==!0&&(t=ke);let r=I.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=He.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Tt(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=A.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ul.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=ke),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=A.state.lights;if(we===!0&&(Te===!0||e!==le)){let t=e===le&&r.id===ce;qe.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=A.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Ct(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(F.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ce&&(ce=r.id,C=!0),v.needsLights){let e=Et(A.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||le!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(P,`projectionMatrix`,e.projectionMatrix),T.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(P,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&T.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Ie),y.state.spotShadowMap.length>0&&T.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Ie),y.state.pointShadowMap.length>0&&T.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Ie)),i.isSkinnedMesh){T.setOptional(P,i,`bindMatrix`),T.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(P,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(T.setOptional(P,i,`batchingTexture`),T.setValue(P,`batchingTexture`,i._matricesTexture,Ie),T.setOptional(P,i,`batchingIdTexture`),T.setValue(P,`batchingIdTexture`,i._indirectTexture,Ie),T.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(P,`batchingColorTexture`,i._colorsTexture,Ie));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Ze.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=ud()),C){if(T.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Ot(E,w),a&&r.fog===!0&&Ue.refreshFogUniforms(E,a),Ue.refreshMaterialUniforms(E,r,_e,ge,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Ul.upload(P,wt(v),E,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ul.upload(P,wt(v),E,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(P,`center`,i.center),T.setValue(P,`modelViewMatrix`,i.modelViewMatrix),T.setValue(P,`normalMatrix`,i.normalMatrix),T.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,x),it.bind(n,x)}}return x}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let B=P.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){N=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,F.viewport(ue),F.scissor(de),F.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=B),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ue),F.scissor(de),F.setScissorTest(fe),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),!Pe.textureFormatReadable(c)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Pe.textureTypeReadable(l)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),!Pe.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Pe.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0);let f=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,f);let p=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tt(P,p,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.deleteBuffer(d),P.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()};let At=P.createFramebuffer(),jt=P.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,At),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,jt);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){oe=0,se=0,N=null,F.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},fd=class{constructor(){this.scene=new In,this.scene.background=new W(8900331),this.scene.fog=new Fn(8900331,100,800),this.camera=new xs(60,window.innerWidth/window.innerHeight,.1,2e3),this.camera.position.set(0,8,14),this._createLights()}_createLights(){let e=new Es(16777215,1.2);e.position.set(50,80,30),e.castShadow=!0,this.scene.add(e),this.scene.add(new Ds(16777215,.3))}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}},pd=class{constructor({sceneManager:e,maxDelta:t=.1}){this.sceneManager=e,this.maxDelta=t,this.view=e,this.renderScale=1,this._resizeListeners=[],this.renderer=new dd({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(this._pixelRatio()),this.renderer.shadowMap.enabled=!0,document.body.appendChild(this.renderer.domElement),this.timer=new Ns,this.timer.connect(document),this._onFrame=null,window.addEventListener(`resize`,this._onResize)}_pixelRatio(){return Math.min(window.devicePixelRatio,2)*this.renderScale}setRenderScale(e){e!==this.renderScale&&(this.renderScale=e,this.renderer.setPixelRatio(this._pixelRatio()),this.renderer.setSize(window.innerWidth,window.innerHeight))}setView(e){this.view=e??this.sceneManager}addResizeListener(e){this._resizeListeners.push(e)}_onResize=()=>{this.sceneManager.onResize();for(let e of this._resizeListeners)e();this.renderer.setSize(window.innerWidth,window.innerHeight)};start(e){this._onFrame=e,this._animate()}_animate=()=>{this.timer.update();let e=Math.min(this.timer.getDelta(),this.maxDelta),t=this.timer.getElapsed();this._onFrame&&this._onFrame(e,t),this.renderer.render(this.view.scene,this.view.camera),requestAnimationFrame(this._animate)};dispose(){window.removeEventListener(`resize`,this._onResize),this.timer.dispose()}};function md(e,t){return 1-Math.exp(-e*t)}function hd(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function gd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function _d(e,t){let n=Math.imul(e,374761393)^Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function vd(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=_d(n,r),l=_d(n+1,r),u=_d(n,r+1),d=_d(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function yd(e,t){return vd(e,t)*.55+vd(e*2.1+5.2,t*2.1+1.3)*.3+vd(e*4.3+9.1,t*4.3+7.7)*.15}var bd=class{constructor({camera:e,target:t=null,offset:n=new V(0,8,14),smoothing:r=5}={}){this.camera=e,this.target=t,this.offset=n.clone(),this.smoothing=r,this._desiredOffset=new V,this._desiredPosition=new V}setTarget(e){this.target=e}update(e){this.target&&(this._desiredOffset.copy(this.offset).applyQuaternion(this.target.quaternion),this._desiredPosition.copy(this.target.position).add(this._desiredOffset),this.camera.position.lerp(this._desiredPosition,md(this.smoothing,e)),this.camera.lookAt(this.target.position))}},xd=`mardeherancas:settings`,Sd={forward:[`KeyW`,`ArrowUp`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],interact:[`KeyE`,`Space`],fish:[`KeyG`,`KeyF`],stow:[`KeyQ`,null],journal:[`KeyJ`,null]},Cd={forward:`Avançar`,left:`Esquerda`,right:`Direita`,interact:`Interagir / conversar / avançar diálogo`,fish:`Pescar (lançar / puxar)`,stow:`Guardar a vara`,journal:`Abrir o diário`},wd=[.5,.75,1,1.25];function Td(e){return e?e.startsWith(`Key`)?e.slice(3):e.startsWith(`Digit`)?e.slice(5):{ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Space:`Espaço`,Enter:`Enter`,ShiftLeft:`Shift`,ShiftRight:`Shift`,ControlLeft:`Ctrl`,ControlRight:`Ctrl`,AltLeft:`Alt`,AltRight:`Alt`,Tab:`Tab`,Backspace:`Backspace`}[e]??e:`—`}var Ed=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,[...t]])),Dd=class{constructor(){this.volume=.7,this.renderScale=1,this.keymap=Ed(Sd),this._listeners=[],this._load()}setVolume(e){this.volume=Math.min(1,Math.max(0,e)),this._commit()}setRenderScale(e){wd.includes(e)&&(this.renderScale=e,this._commit())}setKey(e,t,n){if(this.keymap[e]){for(let e of Object.values(this.keymap))for(let t=0;t<e.length;t++)e[t]===n&&(e[t]=null);this.keymap[e][t]=n,this._commit()}}resetKeymap(){this.keymap=Ed(Sd),this._commit()}onChange(e){return this._listeners.push(e),()=>{let t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}}_commit(){this._save();for(let e of this._listeners)e(this)}_save(){try{localStorage.setItem(xd,JSON.stringify({volume:this.volume,renderScale:this.renderScale,keymap:this.keymap}))}catch{}}_load(){try{let e=localStorage.getItem(xd);if(!e)return;let t=JSON.parse(e);if(typeof t.volume==`number`&&(this.volume=Math.min(1,Math.max(0,t.volume))),wd.includes(t.renderScale)&&(this.renderScale=t.renderScale),t.keymap&&typeof t.keymap==`object`)for(let e of Object.keys(Sd)){let n=t.keymap[e];Array.isArray(n)&&(this.keymap[e]=[0,1].map(e=>typeof n[e]==`string`?n[e]:null))}}catch{}}},Od=class{constructor({settings:e=null}={}){this.settings=e,this.keys={forward:!1,backward:!1,left:!1,right:!1,interact:!1,fish:!1,stow:!1,journal:!1},this._journalQueued=!1,this._pauseQueued=!1,this._interactQueued=!1,this._fishDown=new Set,this._fishPressed=!1,this._fishReleased=!1,this._stowQueued=!1,this._onKeyDown=e=>{e.code===`Escape`&&!e.repeat&&(this._pauseQueued=!0),this._setKeyState(e.code,!0,e.repeat)},this._onKeyUp=e=>this._setKeyState(e.code,!1,!1),this._onBlur=()=>this.reset(),window.addEventListener(`keydown`,this._onKeyDown),window.addEventListener(`keyup`,this._onKeyUp),window.addEventListener(`blur`,this._onBlur)}get keymap(){return this.settings?this.settings.keymap:Sd}_actionFor(e){for(let[t,n]of Object.entries(this.keymap))if(n.includes(e))return t;return null}_setKeyState(e,t,n){let r=this._actionFor(e);if(r){if(r===`fish`){if(t){if(n)return;this._fishDown.size===0&&(this._fishPressed=!0),this._fishDown.add(e)}else this._fishDown.delete(e)&&this._fishDown.size===0&&(this._fishReleased=!0);this.keys.fish=this._fishDown.size>0;return}r===`stow`&&t&&!n&&(this._stowQueued=!0),r===`journal`&&t&&!n&&(this._journalQueued=!0),r===`interact`&&t&&!n&&(this._interactQueued=!0),this.keys[r]=t}}isForward(){return this.keys.forward}isBackward(){return this.keys.backward}isLeft(){return this.keys.left}isRight(){return this.keys.right}getMoveAxis(){return+!!this.keys.forward-!!this.keys.backward}getTurnAxis(){return+!!this.keys.left-!!this.keys.right}getHorizontalAxis(){return+!!this.keys.right-!!this.keys.left}consumeInteract(){let e=this._interactQueued;return this._interactQueued=!1,e}get fishHeld(){return this._fishDown.size>0}consumeFishPress(){let e=this._fishPressed;return this._fishPressed=!1,e}consumeFishRelease(){let e=this._fishReleased;return this._fishReleased=!1,e}consumeJournal(){let e=this._journalQueued;return this._journalQueued=!1,e}consumePause(){let e=this._pauseQueued;return this._pauseQueued=!1,e}consumeStow(){let e=this._stowQueued;return this._stowQueued=!1,e}reset(){for(let e of Object.keys(this.keys))this.keys[e]=!1;this._interactQueued=!1,this._fishDown.clear(),this._fishPressed=!1,this._fishReleased=!1,this._stowQueued=!1,this._journalQueued=!1,this._pauseQueued=!1}dispose(){window.removeEventListener(`keydown`,this._onKeyDown),window.removeEventListener(`keyup`,this._onKeyUp),window.removeEventListener(`blur`,this._onBlur)}},kd=`mardeherancas:save`,Ad=1,jd=class{constructor(){this.phase=`menu`,this.inventory=[],this.visitedIslands=new Set,this.totalIslands=0,this.talkedTo=new Set,this.tutorials=new Set,this.fishCaught=0,this.fishLog={},this.flags=new Set,this.collected=new Set,this.tutorialFails={},this._listeners=[],this._load()}static clearSave(){try{localStorage.removeItem(kd)}catch{}}setTotalIslands(e){this.totalIslands=e,this._notify()}get isComplete(){return this.totalIslands>0&&this.visitedIslands.size>=this.totalIslands}setPhase(e){this.phase=e,this._notify()}addItem(e){this.inventory.push(e),this._notify()}hasItem(e){return this.inventory.includes(e)}visitIsland(e){let t=!this.visitedIslands.has(e);return this.visitedIslands.add(e),t&&(this.isComplete&&(this.phase=`won`),this._save(),this._notify()),t}hasVisited(e){return this.visitedIslands.has(e)}markTalked(e){this.talkedTo.has(e)||(this.talkedTo.add(e),this._notify())}hasTalked(e){return this.talkedTo.has(e)}completeTutorial(e){this.tutorials.has(e)||(this.tutorials.add(e),this._save(),this._notify())}hasTutorial(e){return this.tutorials.has(e)}failTutorial(e){this.tutorialFails[e]=(this.tutorialFails[e]??0)+1,this._save(),this._notify()}tutorialAttempts(e){return this.tutorialFails[e]??0}recordCatch(e){return this.fishLog[e.id]=(this.fishLog[e.id]??0)+1,e.junk||(this.fishCaught+=1),this._save(),this._notify(),this.fishCaught}setFlag(e){this.flags.has(e)||(this.flags.add(e),this._save(),this._notify())}hasFlag(e){return this.flags.has(e)}collectItem(e){return!this.collected.has(e)&&(this.collected.add(e),this._save(),this._notify(),!0)}hasCollected(e){return this.collected.has(e)}onChange(e){return this._listeners.push(e),()=>{let t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}}_notify(){for(let e of this._listeners)e(this)}_save(){try{localStorage.setItem(kd,JSON.stringify({v:Ad,fishCaught:this.fishCaught,fishLog:this.fishLog,flags:[...this.flags],collected:[...this.collected],tutorialFails:this.tutorialFails,tutorials:[...this.tutorials],visited:[...this.visitedIslands]}))}catch{}}_load(){try{let e=localStorage.getItem(kd);if(!e)return;let t=JSON.parse(e);if(t.v!==Ad)return;this.fishCaught=Number(t.fishCaught)||0,this.fishLog=t.fishLog&&typeof t.fishLog==`object`?t.fishLog:{},this.flags=new Set(Array.isArray(t.flags)?t.flags:[]),this.collected=new Set(Array.isArray(t.collected)?t.collected:[]),this.tutorialFails=t.tutorialFails&&typeof t.tutorialFails==`object`?t.tutorialFails:{},this.tutorials=new Set(Array.isArray(t.tutorials)?t.tutorials:[]),this.visitedIslands=new Set(Array.isArray(t.visited)?t.visited:[])}catch{}}},Md=class{constructor({gameState:e=null}={}){this.gameState=e,this._visible=!0,this._objective=null,this._promptText=null,this.card=document.createElement(`div`),this.card.style.cssText=`
      position: fixed;
      top: 14px;
      left: 14px;
      max-width: 300px;
      padding: 10px 16px 12px;
      background: rgba(6, 16, 26, 0.55);
      border-left: 3px solid #ffd9a0;
      border-radius: 6px;
      color: #fff;
      font-family: Georgia, serif;
      pointer-events: none;
      display: none;
      z-index: 10;
    `,this.cardTitle=document.createElement(`div`),this.cardTitle.style.cssText=`
      font-size: 12px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #ffd9a0;
      margin-bottom: 4px;
    `,this.cardText=document.createElement(`div`),this.cardText.style.cssText=`font-size: 17px; line-height: 1.35;`,this.card.append(this.cardTitle,this.cardText),document.body.appendChild(this.card),this.tool=document.createElement(`div`),this.tool.style.cssText=`
      position: fixed;
      top: 14px;
      right: 14px;
      padding: 6px 12px;
      background: rgba(6, 16, 26, 0.55);
      border-right: 3px solid #ffd9a0;
      border-radius: 6px;
      color: #fff;
      font-family: Georgia, serif;
      font-size: 15px;
      pointer-events: none;
      display: none;
      z-index: 10;
    `,document.body.appendChild(this.tool),this._toolText=null,this.prompt=document.createElement(`div`),this.prompt.style.cssText=`
      position: fixed;
      top: 7%;
      left: 50%;
      transform: translateX(-50%);
      padding: 10px 22px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-family: Georgia, serif;
      font-size: 20px;
      text-align: center;
      border-radius: 10px;
      pointer-events: none;
      display: none;
      z-index: 10;
    `,document.body.appendChild(this.prompt),this._render()}setVisible(e){this._visible=e,this._render()}setObjective(e,t=``){this._objective=e?{title:e,text:t}:null,this._render()}setToolHint(e){this._toolText=e||null,this._render()}setPrompt(e){let t=e||null;t!==this._promptText&&(this._promptText=t,this.prompt.textContent=t??``,this.prompt.style.display=t?`block`:`none`)}setCompass(){}updatePosition(){}_render(){this.tool.style.display=this._visible&&this._toolText?`block`:`none`,this.tool.textContent=this._toolText??``;let e=this._visible&&this._objective;this.card.style.display=e?`block`:`none`,e&&(this.cardTitle.textContent=this._objective.title,this.cardText.textContent=this._objective.text)}dispose(){this.card.remove(),this.tool.remove(),this.prompt.remove()}},Nd=`Você`,Pd={mae:{name:`Mãe`,lines:[{text:`Já de pé? Nem o galo levantou ainda.`},{text:`Fiz café. Passei duas vezes no coador, o pó anda rendendo pouco... mas rende.`},{text:`Eu não dormi. Essa casa estala a noite inteira. Antes eu achava que era vento.`},{text:`Sabe que ainda faço comida pra três? Quando vejo, já tá no fogo. Aí a gente come devagar, pra não sobrar.`},{speaker:Nd,text:`A senhora ainda guarda a rede do pai, não guarda?`},{text:`Guardo. Dobrada, no baú, com cânfora. Não é pra usar. É pra... sei lá. Pra não ter que decidir.`},{text:`Seu pai não fala. Passa a tarde olhando o barco. Eu fiquei com raiva dele um tempo, sabe? Agora só tenho pena. E isso é pior.`},{text:`Eu não vou te pedir pra ficar. Já pedi coisa demais pra esse mar e ele nunca me respondeu.`},{text:`Vai falar com ele. E, filho... o que você achar lá fora, conta pra mim. Mesmo que seja ruim. Aqui a gente se acostumou a não contar nada.`}],repeat:[{text:`Vai, meu filho. Ele tá lá no fim do cais. Faz tempo que ensaia o que vai te dizer.`}]},anselmo:{name:`Seu Anselmo`,lines:[{text:`Quarenta e dois anos de rede, rapaz. Sabe o que eu puxei ontem? Alga, uma bota e um pedaço de remo que nem era nosso.`},{text:`A bota era número quarenta. Do meu irmão era quarenta. Besteira de velho, eu sei.`},{text:`Olha aqueles cascos ali, apodrecendo. Ninguém afundou barco nenhum. A gente foi deixando o porto afundar devagarinho. Dói menos assim.`},{speaker:Nd,text:`O senhor nunca pensou em ir embora?`},{text:`Toda manhã. Aí olho o céu e penso: pra onde vai um homem que só sabe ler nuvem? Na cidade ninguém paga por isso.`},{text:`Seu pai era o melhor desse cais. Quando ele voltava, o porto parava pra ver a vela entrar. A criançada corria pra ajudar com o peixe.`},{text:`Cuidado quando ele contar essa história. Ele conta como se a culpa fosse dele. Não foi. Ou não foi só.`},{text:`Ah, uma coisa. Meu pai falava de uma ilha que acendia de noite, lá pro lado onde o mar escurece. Eu nunca vi. Também nunca fui procurar, né?`},{text:`Vai com Deus. Eu seguro as pontas por aqui. Ainda sei fazer isso.`}],repeat:[{text:`A maré anda baixa de tudo, rapaz. Menos de saudade.`}]},iracema:{name:`Dona Iracema`,lines:[{text:`Naquele dia o céu tava limpo. Limpíssimo. Ele riu e disse que ia e voltava pro almoço.`},{text:`Depois foi meu menino atrás do pai. Hoje eu tenho dois barcos que ninguém compra e duas cadeiras que ninguém tem coragem de tirar da mesa.`},{text:`Toda casa daqui tem uma cadeira dessas. A gente não fala. Passa o pão por cima do vazio e segue.`},{speaker:Nd,text:`A senhora acende aquele lampião todo fim de tarde, não é?`},{text:`Todo. Sei que ninguém volta por causa dele. Mas se eu apagar... aí acabou, entende? E eu ainda não aprendi a deixar acabar.`},{text:`Meu marido falava de uma luz, lá longe, onde nem tem farol. Dizia que era a única que nunca apagava. Eu achava conversa de pescador.`},{text:`Agora fico me perguntando se ele não foi atrás dela.`},{speaker:Nd,text:`Eu vou trazer de volta o que for possível.`},{text:`Não traga ninguém, filho. Nem nada. Traga você. É só o que esse porto ainda não perdeu.`}],repeat:[{text:`O lampião vai estar aceso. Pra você também.`}]},pai:{name:`Pai`,lines:[{text:`Veio. Achei que ia ficar na cama até o sol esquentar as tábuas.`},{text:`Olha esse barco. Eu mesmo pintei o casco, dois invernos atrás. Aguentou melhor que eu.`},{speaker:Nd,text:`Pai... o que aconteceu de verdade?`},{text:`Eu falhei, filho. É pouca palavra, mas não achei outra.`},{text:`Trinta anos a gente alimentou essa cidade. Um dia o mar fechou a porta e nenhum de nós soube bater.`},{text:`Passei meses atrás de culpado. Clima, governo, barco grande. Não mudou nada. O cais continuou vazio, e eu continuei sendo o homem que não trouxe nada pra casa.`},{text:`Não te chamei pra pedir perdão. Te chamei pra entregar o que sobrou: um barco e uma bússola.`},{text:`Era do seu avô. Ela não aponta o norte. Aponta pro lugar onde ele pescava, a Primeira Boia, no mar aberto, pro sudeste. Ele jurava que a água ali era mais escura. Mais viva.`},{text:`Pesca lá. Pesca de verdade, até a bússola entender que você sabe o que faz. Meu pai era teimoso: só mostrava o resto pra quem provasse o básico.`},{text:`Eu não consigo mais ir. Não são os joelhos. É que o mar me conhece pelo que perdi. Em você ele ainda não achou nada.`},{speaker:Nd,text:`E se eu também não achar nada?`},{text:`Aí você achou o mar. Já é mais do que esse porto te deu. E volta, tá? Sua mãe vai deixar a luz acesa.`},{text:`Vai. Antes que eu mude de ideia e te peça pra ficar.`}],repeat:[{text:`O barco está pronto. Eu é que nunca estive.`}],action:{label:`Zarpar`}}},Fd={mae:{lines:[{text:`Sua mãe te passou café, né? Ela passa duas vezes no coador quando tá nervosa. Fingi que não vi.`}]},anselmo:{lines:[{text:`E o Anselmo deve ter falado de mim com voz de velório. Ele exagera. Só um pouco.`}]},iracema:{lines:[{text:`A Iracema te pediu pra não trazer ninguém, não pediu? Ela diz isso pra todos. É o jeito dela de pedir que a gente volte.`}]}};function Id(e,t=new Set){let n=Pd[e];if(!n)return null;if(t.has(e)&&n.repeat&&!n.action)return{name:n.name,lines:n.repeat,action:null};let r=n.lines;if(e===`pai`){r=[...n.lines];let e=Object.entries(Fd).filter(([e])=>t.has(e)).flatMap(([,e])=>e.lines);r.splice(2,0,...e)}return{name:n.name,lines:r,action:n.action??null}}var Ld=42,Rd=350,zd=`
.mdh-dlg {
  position: fixed; left: 50%; bottom: 4vh; transform: translateX(-50%);
  width: min(860px, 92vw); box-sizing: border-box; padding: 18px 26px 14px;
  display: none; flex-direction: column; gap: 8px; z-index: 20;
  background: linear-gradient(180deg, rgba(20, 14, 12, 0.9), rgba(10, 8, 10, 0.94));
  border: 1px solid rgba(255, 214, 150, 0.45); border-radius: 14px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.55);
  color: #f6ead2; font-family: Georgia, 'Times New Roman', serif; user-select: none; cursor: pointer;
  animation: mdh-dlg-in 0.25s ease-out;
}
@keyframes mdh-dlg-in { from { opacity: 0; transform: translate(-50%, 12px); } to { opacity: 1; transform: translate(-50%, 0); } }
.mdh-dlg-name { font-size: 17px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #ffcf7a; }
.mdh-dlg-name.you { color: #9ec8e8; }
.mdh-dlg-text { font-size: 21px; line-height: 1.5; min-height: 4.5em; white-space: pre-wrap; }
.mdh-dlg-text.you { font-style: italic; color: #dbeaf5; }
.mdh-dlg-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 40px; }
.mdh-dlg-hint { font-size: 14px; opacity: 0.65; }
.mdh-dlg-hint kbd {
  font-family: inherit; padding: 1px 8px; border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 5px; background: rgba(255, 255, 255, 0.1);
}
.mdh-dlg-action {
  display: none; padding: 9px 30px; font: inherit; font-size: 19px; color: #1c120a;
  background: #ffcf7a; border: 0; border-radius: 9px; cursor: pointer;
  transition: transform 0.15s, background 0.15s;
}
.mdh-dlg-action:hover { background: #ffe0a3; transform: translateY(-1px); }
`;function Bd(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}var Vd=class{constructor({settings:e=null,audio:t=null}={}){this.settings=e,this.audio=t,this._open=!1,this._lines=[],this._index=0,this._shown=0,this._timer=0,this._typing=!1,this._action=null,this._actionShownAt=0,this._onClose=null,this._onAction=null,this._style=document.createElement(`style`),this._style.textContent=zd,document.head.appendChild(this._style),this.root=Bd(`div`,`mdh-dlg`),this.nameEl=Bd(`div`,`mdh-dlg-name`),this.textEl=Bd(`div`,`mdh-dlg-text`),this.hintEl=Bd(`span`,`mdh-dlg-hint`),this.actionBtn=Bd(`button`,`mdh-dlg-action`),this.actionBtn.tabIndex=-1,this.actionBtn.addEventListener(`click`,e=>{e.stopPropagation(),this._fireAction()});let n=Bd(`div`,`mdh-dlg-foot`);n.append(this.hintEl,this.actionBtn),this.root.append(this.nameEl,this.textEl,n),this.root.addEventListener(`click`,()=>this.advance()),document.body.appendChild(this.root)}get isOpen(){return this._open}open({name:e,lines:t,action:n=null,onClose:r=null,onAction:i=null}){t?.length&&(this._name=e,this._lines=t,this._index=0,this._action=n,this._onClose=r,this._onAction=i,this._open=!0,this.root.style.display=`flex`,this._startLine())}advance(){if(this._open){if(this._typing){this._shown=this._fullText.length,this._renderText(),this._finishTyping();return}if(this._index<this._lines.length-1){this.audio?.play(`advance`),this._index++,this._startLine();return}if(this._action){performance.now()-this._actionShownAt>=Rd&&this._fireAction();return}this.close()}}skip(){this._open&&(this._action?this._fireAction():this.close())}update(e){if(this._open&&this._typing){for(this._timer+=e;this._typing;){let e=this._fullText[this._shown]??``,t=this._delayFor(e);if(this._timer<t)break;if(this._timer-=t,this._shown++,this._shown%2==0&&e!==` `&&e!==`
`&&this.audio?.play(this._isYou?`tickYou`:`tick`),this._shown>=this._fullText.length){this._renderText(),this._finishTyping();return}}this._renderText()}}close(){if(!this._open)return;this._open=!1,this._typing=!1,this.root.style.display=`none`;let e=this._onClose;this._onClose=null,e?.()}dispose(){this.root.remove(),this._style.remove()}_delayFor(e){let t=1/Ld;return`.!?…`.includes(e)?t*9:`,;:`.includes(e)?t*4:t}_startLine(){let e=this._lines[this._index],t=e.speaker??this._name,n=t===Nd;this._isYou=n,this._fullText=e.text,this._shown=0,this._timer=0,this._typing=!0,this.nameEl.textContent=t,this.nameEl.classList.toggle(`you`,n),this.textEl.classList.toggle(`you`,n),this.actionBtn.style.display=`none`,this._renderText(),this._renderHint()}_finishTyping(){this._typing=!1,this._index===this._lines.length-1&&this._action&&(this.actionBtn.textContent=this._action.label,this.actionBtn.style.display=`inline-block`,this._actionShownAt=performance.now()),this._renderHint()}_renderText(){this.textEl.textContent=this._fullText.slice(0,this._shown)}_renderHint(){let e=Td(this.settings?.keymap?.interact?.[0]??`KeyE`),t=this._index===this._lines.length-1,n=`continuar`;this._typing?n=`mostrar tudo`:t&&(n=this._action?this._action.label.toLowerCase():`fechar`),this.hintEl.replaceChildren(Bd(`kbd`,``,e),document.createTextNode(` ${n}`))}_fireAction(){if(!this._open||!this._action)return;let e=this._onAction;this.close(),e?.()}},Hd=1600,Ud=900,Wd=`#061a3a`,Gd=[[40,150,110],[230,130,140],[400,160,100],[590,140,130],[770,150,105]],Kd=[210,380,575,750,945];function qd(e){let t=e;return()=>(t=t*16807%2147483647)/2147483647}function Jd(e,t,n,r,i=0){let a=Hd/r,o=`M-50 ${e}`;for(let e=0;e<r+2;e++)o+=` q${a/4} ${(e+i)%2==0?-n:n} ${a/2} 0 t${a/2} 0`;return`<path d="${o} V${Ud} H-50Z" fill="${t}"/>`}function Yd(e,t,n,r,i=0){return Jd(e,t,n,r,i)+Jd(e,Wd,n,r,i).replace(`<path`,`<path class="mdhm-a mdhm-tint" opacity="0"`)}function Xd(){let e=qd(11),t=``;for(let n=0;n<80;n++){let n=[1,1.5,2][Math.floor(e()*3)];t+=`<circle cx="${Math.round(e()*Hd)}" cy="${Math.round(e()*420)}" r="${n}" fill="#fff4d6" opacity="${(.4+e()*.55).toFixed(2)}"/>`}return t}function Zd(){let e=``,t=``;for(let[n,r,i]of Gd)e+=`<rect x="${n}" y="${560-i}" width="${r}" height="${i}" fill="#26182c"/><polygon points="${n-12},${560-i} ${n+r/2},${520-i-40} ${n+r+12},${560-i}" fill="#1a1020"/>`,t+=`<rect x="${n+r/2-12}" y="${580-i}" width="24" height="30" fill="#ffd27a"/>`;let n=``;for(let e=-20;e<=940;e+=80)n+=`<rect x="${e}" y="588" width="8" height="46" fill="#1a1020"/>`;let r=``;for(let e of Kd)r+=`<rect x="${e}" y="500" width="6" height="64" fill="#1a1020"/><circle cx="${e+3}" cy="498" r="26" fill="url(#mdhm-lamp)"/>`;return`<g transform="translate(20 159) scale(.68)">${n}<rect x="-60" y="560" width="1020" height="30" fill="#3a2230"/>${e}<g class="mdhm-a mdhm-lit">${t}${r}</g></g>`}function Qd(){return`<g transform="translate(1190 540) scale(1.15)"><g transform="translate(0 26) translate(8 -60) scale(1.1) translate(-8 60)"><path d="M-8 -60 L-2 -150 H18 L24 -58Z" fill="#1c3038"/><rect x="-6" y="-166" width="28" height="18" fill="#ffd98a"/><g class="mdhm-a mdhm-lit"><circle class="mdhm-pulse" cx="8" cy="-157" r="74" fill="url(#mdhm-glow)"/></g></g><path d="M-170 0 Q-120 -50 -60 -42 Q-20 -90 30 -50 Q100 -60 170 0Z" fill="#14232b"/></g>`}function $d(){return`<g transform="translate(230 722) scale(1.1)"><g class="mdhm-a mdhm-travel"><g class="mdhm-bob"><path d="M-90 0 Q-70 40 -30 44 H60 Q95 36 110 -4Z" fill="#6b3a1e"/><path d="M-90 0H110" stroke="#c98a4b" stroke-width="6"/><path d="M0 -6 V-170" stroke="#3a2010" stroke-width="6"/><path d="M6 -165 Q70 -80 70 -14 H6Z" fill="#f4e4c1"/><path d="M-6 -140 Q-50 -70 -52 -14 H-6Z" fill="#e2c996"/><g class="mdhm-a mdhm-lit"><circle cx="-70" cy="-22" r="50" fill="url(#mdhm-lamp)"/><rect x="-76" y="-34" width="12" height="18" rx="3" fill="#ffd27a"/></g></g></g></g>`}var ef=`
.mdhm-a { animation-duration: 64s; animation-iteration-count: infinite; animation-timing-function: ease-in-out; }
.mdhm-night { animation-name: mdhm-night; }
.mdhm-tint { animation-name: mdhm-tint; }
.mdhm-lit { animation-name: mdhm-lit; }
.mdhm-sun { animation-name: mdhm-sun; }
.mdhm-moon { animation-name: mdhm-moon; }
.mdhm-rsun { animation-name: mdhm-rsun; }
.mdhm-rmoon { animation-name: mdhm-rmoon; }
.mdhm-travel { animation-name: mdhm-travel; animation-timing-function: linear; }
.mdhm-bob { animation: mdhm-bob 3.04s ease-in-out infinite alternate; }
.mdhm-pulse { animation: mdhm-pulse 2.88s ease-in-out infinite alternate; }
.mdhm-s1 { animation: mdhm-sway 5.6s ease-in-out infinite alternate; }
.mdhm-s2 { animation: mdhm-sway 7.2s ease-in-out infinite alternate-reverse; }
.mdhm-s3 { animation: mdhm-sway 8.8s ease-in-out infinite alternate; }
.mdhm-s4 { animation: mdhm-sway 4.8s ease-in-out infinite alternate-reverse; }
@keyframes mdhm-night { 0%, 10% { opacity: 0; } 50%, 86% { opacity: 1; } 100% { opacity: 0; } }
@keyframes mdhm-tint { 0%, 10% { opacity: 0; } 50%, 86% { opacity: .92; } 100% { opacity: 0; } }
@keyframes mdhm-lit { 0%, 10% { opacity: .45; } 50%, 86% { opacity: 1; } 100% { opacity: .45; } }
@keyframes mdhm-sun { 0% { transform: translateY(0); } 46%, 90% { transform: translateY(340px); } 100% { transform: translateY(0); } }
@keyframes mdhm-moon { 0%, 36% { transform: translateY(400px); } 58%, 80% { transform: translateY(0); } 94%, 100% { transform: translateY(400px); } }
@keyframes mdhm-rsun { 0% { opacity: .5; } 40%, 92% { opacity: 0; } 100% { opacity: .5; } }
@keyframes mdhm-rmoon { 0%, 50% { opacity: 0; } 62%, 80% { opacity: .5; } 92%, 100% { opacity: 0; } }
@keyframes mdhm-travel { 0% { transform: translateX(0); opacity: 0; } 4% { opacity: 1; } 96% { opacity: 1; } 100% { transform: translateX(1240px); opacity: 0; } }
@keyframes mdhm-bob { from { transform: translateY(-3px) rotate(-1.6deg); } to { transform: translateY(4px) rotate(1.6deg); } }
@keyframes mdhm-pulse { from { opacity: .75; } to { opacity: 1; } }
@keyframes mdhm-sway { from { transform: translateX(-26px); } to { transform: translateX(26px); } }
@media (prefers-reduced-motion: reduce) {
  .mdhm-a, .mdhm-bob, .mdhm-pulse, .mdhm-s1, .mdhm-s2, .mdhm-s3, .mdhm-s4 { animation: none !important; }
  .mdhm-night, .mdhm-tint, .mdhm-rmoon { opacity: 0; }
  .mdhm-lit { opacity: .45; }
  .mdhm-rsun { opacity: .5; }
  .mdhm-moon { transform: translateY(400px); }
}
`;function tf(){let e=`<rect width="${Hd}" height="${Ud}" fill="url(#mdhm-dusk)"/><rect class="mdhm-a mdhm-night" width="${Hd}" height="${Ud}" fill="url(#mdhm-nightsky)"/><g class="mdhm-a mdhm-night">${Xd()}</g>`,t=`<g class="mdhm-s1">${Yd(520,`#c8644a`,6,12)}</g><g class="mdhm-s2">${Yd(580,`#9b4a4a`,9,10,1)}</g><g class="mdhm-s3">${Yd(660,`#5e3a52`,12,8)}</g>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Hd} ${Ud}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><style>${ef}</style><defs>
<radialGradient id="mdhm-glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="mdhm-lamp"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
<radialGradient id="mdhm-moonglow"><stop offset="0" stop-color="#fff0c8" stop-opacity=".5"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient>
<radialGradient id="mdhm-vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<radialGradient id="mdhm-shade" cx=".5" cy=".45" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="mdhm-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a52"/><stop offset=".55" stop-color="#e8794a"/><stop offset="1" stop-color="#ffd48a"/></linearGradient>
<linearGradient id="mdhm-nightsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#091729"/><stop offset="1" stop-color="#245566"/></linearGradient>
</defs>${e}<g class="mdhm-a mdhm-sun"><circle cx="860" cy="505" r="195" fill="#ffe7b0" opacity=".18"/><circle cx="860" cy="505" r="135" fill="#ffe7b0"/></g><g class="mdhm-a mdhm-moon"><circle cx="640" cy="200" r="130" fill="url(#mdhm-moonglow)"/><circle cx="640" cy="200" r="60" fill="#fff0c8"/><circle cx="622" cy="184" r="11" fill="#e9d9ae"/><circle cx="658" cy="214" r="15" fill="#e9d9ae"/><circle cx="636" cy="226" r="7" fill="#e9d9ae"/></g>${Qd()}<g class="mdhm-a mdhm-night"><polygon points="1199,372 560,300 560,460" fill="#ffe9a8" fill-opacity=".16"/></g>${t}<g class="mdhm-a mdhm-rsun" fill="#ffe0a0"><ellipse cx="860" cy="545" rx="120" ry="7"/><ellipse cx="860" cy="580" rx="90" ry="6"/><ellipse cx="860" cy="620" rx="60" ry="5"/></g><g class="mdhm-a mdhm-rmoon" fill="#fff0c8"><ellipse cx="640" cy="545" rx="70" ry="5"/><ellipse cx="640" cy="585" rx="50" ry="4"/><ellipse cx="640" cy="630" rx="34" ry="4"/></g>${Zd()}<g class="mdhm-s4">${Yd(760,`#3a2342`,16,6,1)}</g>${$d()}<g class="mdhm-s1">${Yd(840,`#241430`,20,5)}</g><rect width="${Hd}" height="${Ud}" fill="url(#mdhm-shade)"/><rect width="${Hd}" height="${Ud}" fill="url(#mdhm-vig)"/></svg>`}var nf=`
.mdh-menu {
  position: fixed; inset: 0; z-index: 30;
  display: none; flex-direction: column; align-items: center; justify-content: center;
  background: radial-gradient(ellipse at center, rgba(5, 30, 50, 0.25), rgba(2, 12, 24, 0.65));
  -webkit-backdrop-filter: blur(9px); backdrop-filter: blur(9px);
  color: #fff; font-family: Georgia, 'Times New Roman', serif; user-select: none;
}
.mdh-title {
  font-size: clamp(36px, 7vw, 72px); font-weight: 600; letter-spacing: 0.06em;
  margin: 0 0 6px; text-align: center; text-shadow: 0 4px 24px rgba(0, 0, 0, 0.55);
}
.mdh-sub { margin: 0 0 36px; font-size: 18px; font-style: italic; opacity: 0.8; text-align: center; }
.mdh-col { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.mdh-btn {
  min-width: 260px; padding: 13px 22px; font: inherit; font-size: 20px; color: #fff;
  background: rgba(255, 255, 255, 0.12); border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 10px; cursor: pointer;
  transition: background 0.15s, transform 0.15s, border-color 0.15s;
}
.mdh-btn:hover { background: rgba(255, 255, 255, 0.24); transform: translateY(-1px); }
.mdh-btn:active { transform: translateY(0); }
.mdh-btn.small { min-width: 0; padding: 7px 14px; font-size: 15px; }
.mdh-btn.key { min-width: 96px; }
.mdh-btn.active { background: rgba(255, 200, 110, 0.35); border-color: rgba(255, 210, 130, 0.9); }
.mdh-panel {
  width: min(580px, 92vw); max-height: 78vh; overflow-y: auto; box-sizing: border-box;
  padding: 22px 26px; background: rgba(8, 24, 40, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.25); border-radius: 14px;
}
.mdh-panel h2 { margin: 0 0 18px; font-size: 26px; text-align: center; font-weight: 600; }
.mdh-section { margin-bottom: 22px; }
.mdh-section h3 { margin: 0 0 10px; font-size: 18px; font-weight: 600; color: #ffd9a0; }
.mdh-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.mdh-hint { margin: 8px 0 0; font-size: 13px; opacity: 0.65; }
.mdh-range { flex: 1; min-width: 160px; accent-color: #ffd9a0; }
.mdh-keys { display: grid; grid-template-columns: 1fr auto auto; gap: 8px 10px; align-items: center; }
.mdh-keys .head { font-size: 13px; opacity: 0.65; text-align: center; }
.mdh-art { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
.mdh-art svg { display: block; width: 100%; height: 100%; }
.mdh-menu > :not(.mdh-art) { position: relative; z-index: 1; }
.mdh-menu-pause { background: radial-gradient(ellipse at center, rgba(5, 30, 50, 0.45), rgba(2, 12, 24, 0.82)); }
.mdh-menu-pause .mdh-title { font-size: clamp(30px, 5vw, 54px); }
/* jogo pausado: as animações de tela (cenas, painéis) congelam junto */
body.mdh-paused *:not(.mdh-menu):not(.mdh-menu *) { animation-play-state: paused !important; }
`;function rf(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}var af=class{constructor({settings:e,onPlay:t,mode:n=`main`}){this.settings=e,this.onPlay=t,this.mode=n;let r=n===`pause`;this._cancelCapture=null,this._style=document.createElement(`style`),this._style.textContent=nf,document.head.appendChild(this._style),this.root=rf(`div`,r?`mdh-menu mdh-menu-pause`:`mdh-menu`),r||(this.art=rf(`div`,`mdh-art`),this.art.innerHTML=tf(),this.root.appendChild(this.art)),this.root.appendChild(rf(`h1`,`mdh-title`,r?`Pausado`:`Mar de Heranças`)),this.root.appendChild(rf(`p`,`mdh-sub`,r?`O mar espera.`:`Uma travessia pelo velho mar`)),this._buildMain(),this._buildSettings(),document.body.appendChild(this.root),this._unsubscribe=e.onChange(()=>this._sync()),this._onFullscreen=()=>this._syncFullscreen(),document.addEventListener(`fullscreenchange`,this._onFullscreen),this._sync(),this._showView(`main`)}_buildMain(){this.mainView=rf(`div`,`mdh-col`);let e=rf(`button`,`mdh-btn`,this.mode===`pause`?`Continuar`:`Jogar`);e.addEventListener(`click`,()=>this.onPlay?.());let t=rf(`button`,`mdh-btn`,`Configurações`);t.addEventListener(`click`,()=>this._showView(`settings`)),this.mainView.append(e,t),this.root.appendChild(this.mainView)}_buildSettings(){this.panel=rf(`div`,`mdh-panel`),this.panel.appendChild(rf(`h2`,``,`Configurações`));let e=rf(`div`,`mdh-section`);e.appendChild(rf(`h3`,``,`Volume`));let t=rf(`div`,`mdh-row`);this.volumeInput=rf(`input`,`mdh-range`),this.volumeInput.type=`range`,this.volumeInput.min=`0`,this.volumeInput.max=`100`,this.volumeInput.step=`1`,this.volumeInput.addEventListener(`input`,()=>{this.settings.setVolume(Number(this.volumeInput.value)/100)}),this.volumeLabel=rf(`span`,``,``),this.volumeLabel.style.minWidth=`44px`,t.append(this.volumeInput,this.volumeLabel),e.appendChild(t),this.panel.appendChild(e);let n=rf(`div`,`mdh-section`);n.appendChild(rf(`h3`,``,`Resolução da tela`));let r=rf(`div`,`mdh-row`);this.scaleButtons=wd.map(e=>{let t=rf(`button`,`mdh-btn small`,`${Math.round(e*100)}%`);return t.addEventListener(`click`,()=>this.settings.setRenderScale(e)),r.appendChild(t),{scale:e,button:t}}),this.fullscreenButton=rf(`button`,`mdh-btn small`,``),this.fullscreenButton.addEventListener(`click`,()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}),r.appendChild(this.fullscreenButton),n.appendChild(r),n.appendChild(rf(`p`,`mdh-hint`,`Escala de renderização: valores menores rodam mais leve; 100% = resolução nativa.`)),this.panel.appendChild(n);let i=rf(`div`,`mdh-section`);i.appendChild(rf(`h3`,``,`Controles e teclas`)),this.keysGrid=rf(`div`,`mdh-keys`),i.appendChild(this.keysGrid),this.interactHint=rf(`p`,`mdh-hint`,``),i.appendChild(this.interactHint),i.appendChild(rf(`p`,`mdh-hint`,`Clique numa tecla e aperte a nova (Esc cancela). Cada ação tem uma tecla principal e uma alternativa.`)),i.appendChild(rf(`p`,`mdh-hint`,`Esc pausa o jogo e abre o menu de pausa (esta tecla não pode ser trocada).`));let a=rf(`button`,`mdh-btn small`,`Restaurar padrão`);a.style.marginTop=`10px`,a.addEventListener(`click`,()=>this.settings.resetKeymap()),i.appendChild(a),this.panel.appendChild(i);let o=rf(`button`,`mdh-btn`,`Voltar`);o.style.display=`block`,o.style.margin=`0 auto`,o.addEventListener(`click`,()=>this._showView(`main`)),this.panel.appendChild(o),this.root.appendChild(this.panel)}_showView(e){this._cancelCapture?.(),this.mainView.style.display=e===`main`?`flex`:`none`,this.panel.style.display=e===`settings`?`block`:`none`}_sync(){let{volume:e,renderScale:t}=this.settings;this.volumeInput.value=String(Math.round(e*100)),this.volumeLabel.textContent=`${Math.round(e*100)}%`;for(let{scale:e,button:n}of this.scaleButtons)n.classList.toggle(`active`,e===t);this._syncFullscreen(),this._renderKeys()}_syncFullscreen(){this.fullscreenButton.textContent=document.fullscreenElement?`Tela cheia: ligada`:`Tela cheia: desligada`,this.fullscreenButton.classList.toggle(`active`,!!document.fullscreenElement)}_renderKeys(){this.keysGrid.replaceChildren(),this.keysGrid.append(rf(`span`,`head`,`Ação`),rf(`span`,`head`,`Principal`),rf(`span`,`head`,`Alternativa`));for(let[e,t]of Object.entries(Cd)){this.keysGrid.appendChild(rf(`span`,``,t));for(let t of[0,1]){let n=rf(`button`,`mdh-btn small key`,Td(this.settings.keymap[e][t]));n.addEventListener(`click`,()=>this._startCapture(n,e,t)),this.keysGrid.appendChild(n)}}let[e,t]=this.settings.keymap.interact,n=t?`${Td(e)} ou ${Td(t)}`:Td(e);this.interactHint.textContent=`Interagir (${n}): conversar com as pessoas do porto, avançar os diálogos e zarpar.`}_startCapture(e,t,n){this._cancelCapture?.(),e.textContent=`Pressione…`,e.classList.add(`active`);let r=()=>{window.removeEventListener(`keydown`,i,!0),this._cancelCapture=null},i=e=>{e.preventDefault(),e.stopImmediatePropagation(),r(),e.code===`Escape`?this._renderKeys():this.settings.setKey(t,n,e.code)};window.addEventListener(`keydown`,i,!0),this._cancelCapture=()=>{r(),this._renderKeys()}}back(){return this.panel.style.display===`block`&&(this._showView(`main`),!0)}show(){this.root.style.display=`flex`,this._showView(`main`)}hide(){this._cancelCapture?.(),this.root.style.display=`none`}dispose(){this._cancelCapture?.(),this._unsubscribe(),document.removeEventListener(`fullscreenchange`,this._onFullscreen),this.root.remove(),this._style.remove()}},of=class{constructor(){this.el=document.createElement(`div`),this.el.style.cssText=`
      position: fixed;
      inset: 0;
      background: #000;
      opacity: 0;
      pointer-events: none;
      z-index: 50;
    `,document.body.appendChild(this.el)}to(e,t=.5){return this.el.style.transition=`opacity ${t}s ease`,this.el.offsetWidth,this.el.style.opacity=String(e),new Promise(e=>setTimeout(e,t*1e3))}dispose(){this.el.remove()}},sf={horizon:8900331,top:3835592},cf={deep:338759,shallow:2071472,petrolDeep:202783,petrolShallow:1525842},lf=[30,50,-80],uf=9.81,df=.4658,ff=class e{static WAVES=[{direction:20,wavelength:160,amplitude:1.6},{direction:-35,wavelength:95,amplitude:.9},{direction:115,wavelength:55,amplitude:.5},{direction:200,wavelength:32,amplitude:.25}];constructor({size:t=1600,segments:n=320,sunDirection:r=new V(...lf),sunColor:i=new W(1,.92,.75),deepColor:a=new W(cf.deep),shallowColor:o=new W(cf.shallow),skyTopColor:s=new W(sf.top),skyHorizonColor:c=new W(sf.horizon),speedScale:l=.6,island:u={x:-51,z:-9,rx:34,rz:22,fall:2.5},island2:d=null}={}){this.size=t,this.cell=t/n,this.speedScale=l,this.time=0,this._deepColor=a.clone(),this._shallowColor=o.clone(),this._petrolDeep=new W(cf.petrolDeep),this._petrolShallow=new W(cf.petrolShallow),this._island={fall:2.5,...u},this._island2=d?{fall:2.5,...d}:null,this._waves=e.WAVES.map(({direction:e,wavelength:t,amplitude:n})=>{let r=kt.degToRad(e),i=Math.PI*2/t;return{dx:Math.cos(r),dz:Math.sin(r),k:i,omega:Math.sqrt(uf*i)*l,amplitude:n}}),this.geometry=new So(t,t,n,n),this.geometry.rotateX(-Math.PI/2),this.material=new Lo({defines:{WAVE_COUNT:this._waves.length},uniforms:Po.merge([J.fog,{uTime:{value:0},uSpeed:{value:l},uWaves:{value:this._waves.map(e=>new Jt(e.dx,e.dz,e.k,e.amplitude))},uSunDir:{value:r.clone().normalize()},uSunColor:{value:i.clone()},uDeepColor:{value:a.clone()},uShallowColor:{value:o.clone()},uSkyTop:{value:s.clone()},uSkyHorizon:{value:c.clone()},uIsland:{value:new Jt(u.x,u.z,u.rx,u.rz)},uIslandFall:{value:this._island.fall},uIsland2:{value:d?new Jt(d.x,d.z,d.rx,d.rz):new Jt(1e6,1e6,1,1)},uIsland2Fall:{value:this._island2?this._island2.fall:2.5}}]),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,fog:!0}),this.uniforms=this.material.uniforms,this.mesh=new K(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.onBeforeRender=(e,t,n)=>this._followCamera(n)}_followCamera(e){let t=e.matrixWorld.elements,n=Math.round(t[12]/this.cell)*this.cell,r=Math.round(t[14]/this.cell)*this.cell;(n!==this.mesh.position.x||r!==this.mesh.position.z)&&(this.mesh.position.set(n,0,r),this.mesh.updateMatrixWorld())}update(e){this.time=e,this.uniforms.uTime.value=e}_getDamping(e,t){let n=(e-this._island.x)/this._island.rx,r=(t-this._island.z)/this._island.rz,i=Math.sqrt(n*n+r*r),a=kt.smoothstep(i,1,this._island.fall);if(this._island2){let n=(e-this._island2.x)/this._island2.rx,r=(t-this._island2.z)/this._island2.rz;a=Math.min(a,kt.smoothstep(Math.sqrt(n*n+r*r),1,this._island2.fall))}return a}getHeightAt(e,t){let n=this._getDamping(e,t);if(n<=.001)return 0;let r=0;for(let n of this._waves){let i=n.k*(n.dx*e+n.dz*t)+n.omega*this.time;r+=n.amplitude*(Math.exp(Math.sin(i)-1)-df)}return r*n}setPetrol(e){let t=kt.clamp(e,0,1);this.uniforms.uDeepColor.value.copy(this._deepColor).lerp(this._petrolDeep,t),this.uniforms.uShallowColor.value.copy(this._shallowColor).lerp(this._petrolShallow,t)}setSunDirection(e){this.uniforms.uSunDir.value.copy(e).normalize()}addTo(e){e.add(this.mesh)}dispose(){this.geometry.dispose(),this.material.dispose()}};ff.vertexShader=`
  uniform float uTime;
  uniform float uSpeed;
  uniform vec4 uWaves[WAVE_COUNT];
  uniform vec4 uIsland; // xy = centro, z = rx, w = rz
  uniform float uIslandFall; // distância (em raios da elipse) em que o mar volta a 100%
  uniform vec4 uIsland2; // segunda ilha: xy = centro, z = rx, w = rz
  uniform float uIsland2Fall;

  varying vec3 vWorldPos;
  varying vec2 vSlope;
  varying float vHeight;
  varying float vDamp;

  const float GRAVITY = 9.81;
  const float WAVE_MEAN = 0.4658;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);

    // Fator de amortecimento próximo à ilha oval
    vec2 ic = uIsland.xy;
    vec2 ir = uIsland.zw;
    vec2 delta = (world.xz - ic) / ir;
    float dist = length(delta);
    float damp = smoothstep(1.0, uIslandFall, dist);
    vec2 delta2 = (world.xz - uIsland2.xy) / uIsland2.zw;
    damp = min(damp, smoothstep(1.0, uIsland2Fall, length(delta2)));

    float h = 0.0;
    vec2 slope = vec2(0.0);
    for (int i = 0; i < WAVE_COUNT; i++) {
      vec2 dir = uWaves[i].xy;
      float k = uWaves[i].z;
      float amp = uWaves[i].w;
      float phase = k * dot(dir, world.xz) + sqrt(GRAVITY * k) * uSpeed * uTime;
      float crest = exp(sin(phase) - 1.0);
      h += amp * (crest - WAVE_MEAN);
      slope += dir * (amp * k * crest * cos(phase));
    }

    h *= damp;
    slope *= damp;

    world.y += h;
    vWorldPos = world.xyz;
    vSlope = slope;
    vHeight = h;
    vDamp = damp;

    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ff.fragmentShader=`
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyHorizon;

  #ifdef USE_FOG
    uniform vec3 fogColor;
    uniform float fogNear;
    uniform float fogFar;
  #endif

  varying vec3 vWorldPos;
  varying vec2 vSlope;
  varying float vHeight;
  varying float vDamp;

  float oceanHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float oceanNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = oceanHash(i);
    float b = oceanHash(i + vec2(1.0, 0.0));
    float c = oceanHash(i + vec2(0.0, 1.0));
    float d = oceanHash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float oceanFbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * oceanNoise(p);
      p = p * 2.03 + 17.0;
      a *= 0.5;
    }
    return v;
  }

  vec2 ripple(vec2 p, vec2 dir, float k, float amp, float speed) {
    vec2 d = normalize(dir);
    return d * (amp * k * cos(k * dot(d, p) + speed * uTime));
  }

  vec3 skyColor(vec3 dir) {
    return mix(uSkyHorizon, uSkyTop, pow(clamp(dir.y, 0.0, 1.0), 0.6));
  }

  void main() {
    vec3 toCamera = cameraPosition - vWorldPos;
    float dist = length(toCamera);
    vec3 V = toCamera / dist;
    vec3 L = normalize(uSunDir);

    float detail = (1.0 - smoothstep(80.0, 400.0, dist)) * vDamp;
    vec2 p = vWorldPos.xz;
    vec2 slope = vSlope;
    slope += detail * (
        ripple(p, vec2( 1.0,  0.3), 0.55, 0.16, 1.1)
      + ripple(p, vec2(-0.7,  1.0), 0.95, 0.09, 1.5)
      + ripple(p, vec2( 0.2, -1.0), 1.60, 0.05, 2.0)
    );
    vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float ndl = max(dot(N, L), 0.0);

    float crest = smoothstep(-0.2, 1.4, vHeight);
    float backlit = pow(clamp(dot(L, -V), 0.0, 1.0), 2.0);
    vec3 body = mix(uDeepColor, uShallowColor, 0.12 + 0.30 * ndl + 0.30 * crest);
    body += uShallowColor * crest * backlit * 0.8;

    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 sky = skyColor(R) + uSunColor * pow(max(dot(R, L), 0.0), 24.0) * 0.25;
    float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
    vec3 color = mix(body, sky, fresnel);

    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float spec = pow(ndh, 400.0) * 4.0 + pow(ndh, 60.0) * 0.18;
    color += uSunColor * spec * mix(0.5, 1.0, fresnel);

    float n1 = oceanFbm(p * 0.22 + vec2(uTime * 0.05, -uTime * 0.04));
    float foam = smoothstep(0.62, 1.05, vHeight + (n1 - 0.5) * 0.55) * vDamp;
    vec3 foamColor = mix(vec3(0.55, 0.62, 0.68), vec3(0.95, 0.98, 1.0), ndl);
    color = mix(color, foamColor, foam * 0.9);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>

    #ifdef USE_FOG
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, dist));
    #endif
  }
`;var pf=class{constructor({topColor:e=3835592,horizonColor:t=8900331,sunDirection:n=new V(50,80,30),radius:r=900}={}){this.material=new Lo({side:1,depthWrite:!1,fog:!1,uniforms:{uTopColor:{value:new W(e)},uHorizonColor:{value:new W(t)},uSunDirection:{value:n.clone().normalize()}},vertexShader:`
        varying vec3 vDirection;
        void main() {
          vDirection = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDirection;
        varying vec3 vDirection;

        void main() {
          vec3 dir = normalize(vDirection);
          float height = clamp(dir.y, 0.0, 1.0);

          vec3 color = mix(uHorizonColor, uTopColor, pow(height, 0.6));

          float sun = pow(max(dot(dir, uSunDirection), 0.0), 256.0);
          color += vec3(1.0, 0.95, 0.8) * sun;

          gl_FragColor = vec4(color, 1.0);
          #include <colorspace_fragment>
        }
      `}),this.mesh=new K(new Eo(r,32,16),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1}update(e){this.mesh.position.copy(e)}addTo(e){e.add(this.mesh)}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},mf=18,hf=40,gf=5,_f=-26,vf=20.5,yf=18.8,bf=2.6,xf=-23,Sf=-3.5,Cf=-5.5,wf=25.5,Tf=[{id:`mae`,name:`Mãe`,x:-19.2,facing:1,look:{coat:`#5b6577`,skirt:`#5b6577`,shawl:`#8a6f5a`,hair:`#4a3a38`,hairStyle:`back`,bun:!0,scale:.95,stoop:.04}},{id:`anselmo`,name:`Seu Anselmo`,x:-6.5,facing:1,look:{coat:`#b59a3c`,pants:`#3b3d4a`,hat:{type:`pointed`,color:`#2f3a46`},beard:`#cfcfcf`,cane:!0,scale:.93,stoop:.16}},{id:`iracema`,name:`Dona Iracema`,x:6.8,facing:-1,look:{coat:`#3a3340`,skirt:`#2d2833`,shawl:`#6a5a78`,hair:`#3a2c26`,hairStyle:`back`,scale:.92,stoop:.07}},{id:`pai`,name:`Pai`,x:vf,facing:1,look:{coat:`#6b4a35`,pants:`#2a2a32`,hat:{type:`cap`,color:`#3a2a1e`},beard:`#8a8a8a`,lantern:!0,scale:1.08,stoop:.06}}],Ef=(e,t={})=>new ai({color:e,...t});function Y(e,t,n,r=0,i=0,a=0,o){let s=new K(new So(e,t),Ef(n,o));return s.position.set(r,i,a),s}function Df(e,t,n=0,r=0,i=0,a){let o=new K(new $i(e,32),Ef(t,a));return o.position.set(n,r,i),o}function Of(e,t,n=0,r){let i=new K(new wo(new Ma(e.map(([e,t])=>new B(e,t)))),Ef(t,r));return i.position.z=n,i}function kf(e,t=2,n=256){let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,n);for(let[t,n]of e)a.addColorStop(t,n);i.fillStyle=a,i.fillRect(0,0,t,n);let o=new Ji(r);return o.colorSpace=ze,o}function Af(t){let n=document.createElement(`canvas`);n.width=256,n.height=32;let r=n.getContext(`2d`);for(let e=0;e<8;e++)r.fillStyle=e%2?`#6d4a2b`:`#85593a`,r.fillRect(e*32,0,32,32),r.fillStyle=`#3a2616`,r.fillRect(e*32,0,2,32),r.fillStyle=`#2a1a0e`,r.fillRect(e*32+8,5,3,3),r.fillRect(e*32+8,24,3,3);let i=new Ji(n);return i.colorSpace=ze,i.wrapS=e,i.repeat.set(t,1),i}var jf=class{constructor(){this.scene=new In,this.camera=new ws(-16,16,mf/2,-9,.1,100),this.camera.position.set(0,0,10),this.characterX=xf,this._facing=1,this._walkPhase=0,this._layers=[],this._clouds=[],this._lampHalos=[],this._wavelets=[],this.npcs=[],this._buildSky(),this._buildFarLayers(),this._buildSea(),this._buildPier(),this._buildBuildings(),this._buildProps(),this._buildBoat(),this._buildFrontWater(),this._buildCharacter(),this._buildNPCs(),this.onResize(),this.reset()}_addLayer(e){let t=new U;return this.scene.add(t),this._layers.push({group:t,factor:e}),t}_buildSky(){this.scene.background=kf([[0,`#26335f`],[.3,`#6b4f7e`],[.45,`#e58f62`],[.5,`#f7cf8e`],[1,`#f7cf8e`]])}_buildFarLayers(){let e=this._addLayer(.95);e.add(Df(5.5,`#ffd08a`,8,1,-9.6,{transparent:!0,opacity:.22})),e.add(Df(2.6,`#ffe2a8`,8,1,-9.5));let t=this._addLayer(.9);for(let e=0;e<5;e++){let n=Df(4+e%3,`#f0a98a`,-50+e*24,4+e%3*1.6,-9.8,{transparent:!0,opacity:.35});n.scale.y=.22,t.add(n),this._clouds.push(n)}let n=this._addLayer(.85),r=[];for(let e=-70;e<=70;e+=5)r.push([e,.5+1.2*Math.abs(Math.sin(e*.07+1))+.8*Math.sin(e*.23)**2]);r.push([70,-1],[-70,-1]),n.add(Of(r,`#5a5a86`,-9.2));let i=this._addLayer(.7),a=[];for(let e=-70;e<=70;e+=5)a.push([e,.3+1.6*Math.abs(Math.sin(e*.09))+.9*Math.sin(e*.27+1)**2]);a.push([70,-1],[-70,-1]),i.add(Of(a,`#3b3d66`,-9));let o=new U;o.position.set(-22,.2,-8.9),o.add(Of([[-1.1,0],[1.1,0],[.7,6.2],[-.7,6.2]],`#e8e0d0`,0)),o.add(Of([[-.95,2],[.95,2],[.86,3.4],[-.86,3.4]],`#b5473a`,.01)),o.add(Y(2.2,.25,`#2b2a35`,0,6.3,.02)),o.add(Y(1,.9,`#ffd47a`,0,6.9,.02)),o.add(Of([[-.8,7.35],[.8,7.35],[0,8.2]],`#b5473a`,.02)),o.add(Of([[.5,6.9],[14,8.6],[14,5.2]],`#ffe9b0`,-.01,{transparent:!0,opacity:.12})),i.add(o)}_buildSea(){let e=this._addLayer(1),t=kf([[0,`#5c8fa6`],[.25,`#2f6482`],[1,`#0f2e47`]]),n=new K(new So(200,9.5),Ef(`#ffffff`,{map:t}));n.position.set(0,-4.75,-8.5),e.add(n),this._shimmer=[];let r=this._addLayer(.95);for(let e=0;e<7;e++){let t=Y(5-e*.55,.14,`#f2b36b`,8,-.5-e*.55,-8.4,{transparent:!0,opacity:.55});r.add(t),this._shimmer.push(t)}}_buildPier(){let e=this._addLayer(0),t=53.5,n=-2.5/2;for(let t=-27;t<=25;t+=5)e.add(Y(.55,5.8,`#3d2a18`,t,-6.4,-.5));let r=new K(new So(t,.5),Ef(`#ffffff`,{map:Af(t/4)}));r.position.set(n,-3.75,0),e.add(r),e.add(Y(t,.3,`#4a3220`,n,-4.15,.01));for(let t=-26;t<=wf;t+=5)e.add(Y(1.2,.35,`#2e1f12`,t,-4.5,-.3))}_addWindow(e,t,n,r){e.add(Y(1,1.1,`#2a1d18`,t,n,r)),e.add(Y(.78,.88,`#ffd47a`,t,n,r+.01)),e.add(Y(.08,.88,`#2a1d18`,t,n,r+.02))}_addHouse(e,t,n,r,i,a){let o=new U;o.position.set(t,Sf,-3),o.add(Y(n,r,i,0,r/2,0)),o.add(Y(n,.18,`#3b2a20`,0,r*.5,.005)),o.add(Y(.18,r,`#3b2a20`,-n/2+.09,r/2,.005)),o.add(Y(.18,r,`#3b2a20`,n/2-.09,r/2,.005)),o.add(Y(.7,1.4,a,n*.25,r+1,-.01)),o.add(Of([[-n/2-.5,r],[n/2+.5,r],[0,r+n*.35]],a,.01));let s=Math.max(1,Math.round(n/3)),c=n/s;for(let e=0;e<s;e++){let t=-n/2+(e+.5)*c;this._addWindow(o,t,r*.72,.02),e===0?(o.add(Y(1.2,2.2,`#3a2418`,t,1.1,.02)),o.add(Df(.07,`#d9b45a`,t+.35,1,.03))):this._addWindow(o,t,r*.3,.02)}e.add(o)}_buildBuildings(){let e=this._addLayer(0),t=[[6,5,`#a8734f`,`#4a2f2a`],[7.5,6.2,`#7d8fa3`,`#35404f`],[6,4.4,`#c29a5b`,`#5a3a2e`],[8,5.4,`#8b5e4b`,`#2f3a46`],[5.5,4,`#9a8f7a`,`#4a2f2a`]],n=(44-t.reduce((e,t)=>e+t[0],0))/(t.length-1);this._lampXs=[];let r=-26.5;t.forEach(([i,a,o,s],c)=>{this._addHouse(e,r+i/2,i,a,o,s),r+=i,c<t.length-1&&this._lampXs.push(r+n/2),r+=n}),this._lampXs.push(20)}_buildProps(){let e=this._addLayer(0),t=(t,n)=>{let r=new U;r.position.set(t,n,.8),r.add(Y(1.4,1.4,`#8a6238`,0,.7,0)),r.add(Y(1.4,.1,`#4a3220`,0,.12,.01)),r.add(Y(1.4,.1,`#4a3220`,0,1.28,.01)),r.add(Y(.1,1.4,`#4a3220`,-.65,.7,.01)),r.add(Y(.1,1.4,`#4a3220`,.65,.7,.01)),e.add(r)};t(-11.5,Sf),t(14,Sf),t(15.5,Sf),t(14.7,-2.1);let n=t=>{let n=new U;n.position.set(t,Sf,.8),n.add(Y(1,1.4,`#6b4a2f`,0,.7,0)),n.add(Y(1.04,.1,`#2e2018`,0,.35,.01)),n.add(Y(1.04,.1,`#2e2018`,0,1.05,.01)),e.add(n)};n(-4),n(5.5),n(17.5);for(let t of this._lampXs){let n=new U;n.position.set(t,Sf,.6),n.add(Y(.2,4,`#2b2622`,0,2,0)),n.add(Y(.7,.7,`#ffcf70`,0,4.2,.01)),n.add(Y(.9,.12,`#2b2622`,0,4.65,.02));let r=Df(1.9,`#ffcf70`,0,4.2,-.01,{transparent:!0,opacity:.14});n.add(r),this._lampHalos.push(r),e.add(n)}let r=new U;r.position.set(24.2,Sf,.8),r.add(Y(.5,.7,`#2b2622`,0,.35,0)),r.add(Y(.8,.18,`#2b2622`,0,.75,.01)),e.add(r)}_buildBoat(){let e=new U;e.position.set(31,Cf,.1),e.add(Y(.3,7.5,`#3b2a1a`,.8,5.25,-.02)),e.add(Of([[1.1,8.4],[1.1,2.4],[5.2,2.4]],`#e9ddc0`,-.01)),e.add(Of([[.5,8.2],[.5,2.6],[-4.2,2.2]],`#d8c9a6`,-.01)),e.add(Of([[.9,9],[.9,8.4],[2.2,8.7]],`#b5473a`,0)),e.add(Of([[-5.2,1.5],[5.8,1.9],[4.3,-1],[-3.9,-1]],`#7a4a2a`,.02)),e.add(Of([[-5.15,1.2],[5.7,1.55],[5.65,1.3],[-5.1,.95]],`#c9a14a`,.03)),e.add(Y(.35,.9,`#2b2622`,-4.4,1.9,.01)),e.add(Df(.25,`#ffcf70`,-4.4,2.1,.02)),this.boat=e,this.scene.add(e)}_buildFrontWater(){let e=this._addLayer(1);e.add(Y(200,4,`#123a55`,0,-7.5,.4,{transparent:!0,opacity:.6})),e.add(Y(200,.12,`#cfe6ee`,0,Cf,.41,{transparent:!0,opacity:.5}));let t=this._addLayer(0);for(let e=0;e<19;e++){let n=Y(2.2,.1,`#cfe6ee`,-45+e*5.1,-5.9-e*.618%1*2.8,.42,{transparent:!0,opacity:.4});n.userData.baseX=n.position.x,t.add(n),this._wavelets.push(n)}}_buildCharacter(){let e=new U,t=e=>{let t=Y(.28,.9,`#2a2a32`,0,0,0);return t.geometry.translate(0,-.45,0),t.position.set(e,.9,0),t};this._legL=t(-.17),this._legR=t(.17),e.add(this._legL,this._legR),e.add(Y(.8,1.1,`#3b5f8a`,0,1.45,.01)),e.add(Y(.8,.14,`#2a2a32`,0,1,.02)),e.add(Df(.34,`#e5b98f`,0,2.3,.02)),e.add(Df(.05,`#2a2a32`,.14,2.32,.03)),e.add(Y(1,.16,`#2a2a32`,0,2.55,.03)),e.add(Of([[-.4,2.6],[.4,2.6],[0,3.1]],`#2a2a32`,.04)),this.character=e,this.scene.add(e)}_makeFigure(e){let{coat:t,pants:n=`#2a2a32`,skirt:r=null,shawl:i=null,hair:a=null,hairStyle:o=null,bun:s=!1,hat:c=null,beard:l=null,cane:u=!1,lantern:d=!1,stoop:f=0}=e,p=new U;r?(p.add(Of([[-.5,1],[.5,1],[.68,.18],[-.68,.18]],r,0)),p.add(Y(.26,.2,`#2a2a32`,-.17,.1,.01)),p.add(Y(.26,.2,`#2a2a32`,.17,.1,.01))):(p.add(Y(.28,.9,n,-.17,.45,0)),p.add(Y(.28,.9,n,.17,.45,0)));let m=new U;m.position.set(0,.9,0),m.rotation.z=-f;let h=new W(t).multiplyScalar(.72);if(m.add(Y(.8,1.1,t,0,.55,.01)),m.add(Y(.8,.14,`#2a2a32`,0,.1,.02)),m.add(Y(.2,.85,h,.06,.5,.035)),i&&m.add(Of([[-.55,1.08],[.55,1.08],[0,.3]],i,.03)),m.add(Df(.34,`#e5b98f`,0,1.4,.02)),m.add(Df(.05,`#2a2a32`,.14,1.42,.03)),a&&o===`back`){m.add(Df(.35,a,-.07,1.43,.012));let e=[];for(let t=10;t<=175;t+=15){let n=t*Math.PI/180;e.push([.355*Math.cos(n),1.4+.355*Math.sin(n)])}e.push([-.3,1.5],[-.1,1.57],[.12,1.6],[.3,1.52]),m.add(Of(e,a,.022)),s||m.add(Df(.14,a,-.32,1.28,.011))}else a&&m.add(Df(.36,a,-.05,1.48,.012));return s&&m.add(Df(.17,a,-.3,1.72,.011)),l&&m.add(Of([[.02,1.28],[.32,1.28],[.26,.9],[.02,.86]],l,.025)),c?.type===`pointed`?(m.add(Y(1,.16,c.color,0,1.65,.03)),m.add(Of([[-.4,1.7],[.4,1.7],[0,2.2]],c.color,.04))):c?.type===`cap`&&(m.add(Y(.8,.3,c.color,0,1.78,.04)),m.add(Y(.5,.1,c.color,.42,1.66,.04))),p.add(m),u&&p.add(Y(.08,1.9,`#4a3220`,.55,.95,.045)),d&&(p.add(Y(.3,.38,`#ffcf70`,.66,.6,.05)),p.add(Y(.34,.06,`#2b2622`,.66,.82,.055)),p.add(Df(.9,`#ffcf70`,.66,.6,.04,{transparent:!0,opacity:.16}))),p}_makeBubble(){let e=new U;e.add(Df(.55,`#f6ead2`,0,0,.05,{transparent:!0,opacity:.93})),e.add(Of([[-.15,-.45],[.15,-.45],[0,-.85]],`#f6ead2`,.05));for(let t of[-1,0,1])e.add(Df(.07,`#3a2a20`,t*.22,0,.06));return e}_buildNPCs(){Tf.forEach((e,t)=>{let n=new U;n.position.set(e.x,Sf,1);let r=new U,i=this._makeFigure(e.look);r.add(i);let a=e.look.scale??1;r.scale.set(a*e.facing,a,1),n.add(r);let o=3.1*a+1.1,s=this._makeBubble();s.position.set(0,o,.1),n.add(s),this.scene.add(n),this.npcs.push({id:e.id,name:e.name,x:e.x,facing:e.facing,holder:n,figure:r,body:i,bubble:s,bubbleY:o,baseScale:a,phase:t*1.7,talked:!1})})}reset(){this.characterX=xf,this._facing=1,this._walkPhase=0,this.camera.position.x=kt.clamp(this.characterX,-this._cameraLimit(),this._cameraLimit()),this._applyLayers(),this.character.position.set(this.characterX,Sf,1.2),this.character.scale.x=1;for(let e of this.npcs)e.talked=!1,e.bubble.visible=!0}getNearbyNPC(){let e=null,t=bf;for(let n of this.npcs){let r=Math.abs(n.x-this.characterX);r<=t&&(e=n,t=r)}return e}faceNPC(e){this._facing=Math.sign(e.x-this.characterX)||this._facing,this.character.scale.x=this._facing}markTalked(e){let t=this.npcs.find(t=>t.id===e);t&&(t.talked=!0,t.bubble.visible=!1)}onResize(){let e=mf/2*(window.innerWidth/window.innerHeight);this.camera.left=-e,this.camera.right=e,this.camera.top=mf/2,this.camera.bottom=-9,this.camera.updateProjectionMatrix()}_cameraLimit(){return Math.max(0,hf-this.camera.right)}_applyLayers(){for(let{group:e,factor:t}of this._layers)e.position.x=this.camera.position.x*t}update(e,t,n,{frozen:r=!1}={}){let i=r?0:n.getHorizontalAxis();this.characterX=kt.clamp(this.characterX+i*gf*e,_f,yf),i!==0&&(this._facing=i);let a=i!==0;a&&(this._walkPhase+=e*11);let o=a?Math.sin(this._walkPhase)*.6:0,s=md(20,e);this._legL.rotation.z+=(o-this._legL.rotation.z)*s,this._legR.rotation.z+=(-o-this._legR.rotation.z)*s;let c=a?Math.abs(Math.sin(this._walkPhase))*.08:0;this.character.position.set(this.characterX,Sf+c,1.2),this.character.scale.x=this._facing;let l=this._cameraLimit(),u=kt.clamp(this.characterX,-l,l);this.camera.position.x+=(u-this.camera.position.x)*md(4,e),this._applyLayers();for(let e of this.npcs){e.body.position.y=Math.sin(t*1.6+e.phase)*.03;let n=this.characterX-e.x,r=Math.abs(n)<5.6&&Math.sign(n)||e.facing;e.figure.scale.x=e.baseScale*r,e.bubble.position.y=e.bubbleY+Math.sin(t*2.4+e.phase)*.12}this.boat.position.y=Cf+Math.sin(t*1.2)*.12,this.boat.rotation.z=Math.sin(t*.9)*.02,this._wavelets.forEach((e,n)=>{e.position.x=e.userData.baseX+Math.sin(t*.8+n)*.7}),this._shimmer.forEach((e,n)=>{e.scale.x=.8+.2*Math.sin(t*1.7+n*1.3)}),this._lampHalos.forEach((e,n)=>{e.material.opacity=.13+.04*Math.sin(t*3+n*2)});for(let t of this._clouds)t.position.x+=e*.3,t.position.x>70&&(t.position.x=-70)}dispose(){this.scene.traverse(e=>{e.geometry?.dispose(),e.material&&(e.material.map?.dispose(),e.material.dispose())}),this.scene.background?.dispose?.()}};function Mf(e,t,n){if(typeof document>`u`)return null;let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);return i?(n(i,e,t),new Ji(r)):null}function Nf(){return Mf(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.35,`rgba(255,255,255,0.35)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)})}function Pf(){return Mf(256,64,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(255,255,255,0.0)`),r.addColorStop(.35,`rgba(255,255,255,0.85)`),r.addColorStop(.55,`rgba(255,255,255,0.45)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=gd(5);e.globalCompositeOperation=`destination-out`;for(let r=0;r<160;r++)e.globalAlpha=.25+i()*.5,e.beginPath(),e.arc(i()*t,i()*n,1+i()*4,0,Math.PI*2),e.fill()})}function Ff(){return Mf(128,64,(e,t,n)=>{e.strokeStyle=`rgba(120,100,70,0.95)`,e.lineWidth=2;for(let r=0;r<=t;r+=12)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();for(let r=0;r<=n;r+=12)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke()})}var If=3.4,Lf=-36,Rf=-4,zf=-3,Bf=3.2,Vf=4,Hf=.975,Uf={grass:420,shrubs:70,flowers:220,rocks:70,logs:8},Wf=.6,Gf=Rf,Kf=zf,qf={x:-82,z:-13,rx:50,rz:33},Jf=1.12,Yf=.93,Xf=.8,Zf={minX:Lf,maxX:-3.5,minZ:-4.9,maxZ:-1.0999999999999999},Qf=[{x:-16,z:-10,yaw:.35},{x:-24,z:7,yaw:-.2}],$f={x:-19,z:1.0999999999999996,yaw:.1},ep={x:-31,z:9.5,yaw:-.5},tp=qf.rx*Jf,np=qf.rz*Jf;function rp(e){return .955+.02*Math.sin(2*e+.9)+.012*Math.sin(3*e+2.2)+.008*Math.sin(7*e+.3)}function ip(e,t){let n=e/tp,r=t/np;return Math.hypot(n,r)/rp(Math.atan2(r,n))}function ap(){let e=[{row:0,z:-31,d:6,l:7.5,h:5,wall:`#a8734f`,roof:`#4a2f2a`},{row:0,z:-20,d:6,l:7,h:6.2,wall:`#7d8fa3`,roof:`#35404f`},{row:0,z:-10,d:5,l:6,h:4.4,wall:`#c29a5b`,roof:`#5a3a2e`},{row:0,z:6,d:5.5,l:6,h:4,wall:`#9a8f7a`,roof:`#4a2f2a`},{row:1,z:-26,d:5,l:6.5,h:4.6,wall:`#6f7f6a`,roof:`#3a2f2a`},{row:1,z:-4,d:5.5,l:7,h:5.2,wall:`#b08a6a`,roof:`#4a3a30`}],{x:t,z:n,rx:r,rz:i}=qf,a=e=>t+Yf*r*Math.sqrt(Math.max(0,1-((e-n)/(Yf*i))**2));return e.map(e=>{let t=e.d*Xf,n=e.l*Xf,r=Math.min(a(e.z-n/2),a(e.z+n/2))-2.5-t/2;return{...e,d:t,l:n,h:e.h*Xf,x:e.row===0?r:r-13}})}var op=ap(),sp=[-96,-34],cp=e=>qf.x+Yf*qf.rx*Math.sqrt(Math.max(0,1-((e-qf.z)/(Yf*qf.rz))**2)),lp=(()=>{let e=[];for(let t=14;t>=-38;t-=4)e.push([cp(t)-1.3-0,t]);let t=[[-26,zf],[-30,-3.5]],n=e.reduce((e,t)=>Math.abs(t[1]-zf)<Math.abs(e[1]-zf)?t:e,e[0]);return t.push([n[0],zf]),{street:e,link:t}})();function up(e,t,n){let r=1/0;for(let i=0;i<n.length-1;i++){let[a,o]=n[i],[s,c]=n[i+1],l=s-a,u=c-o,d=Math.min(1,Math.max(0,((e-a)*l+(t-o)*u)/(l*l+u*u)));r=Math.min(r,Math.hypot(e-(a+l*d),t-(o+u*d)))}return r}var dp=(e,t)=>Math.min(up(e,t,lp.street),up(e,t,lp.link)),fp=[[-112,4,18,6.1],[-116,-22,13,3.9],[-98,14,9,2.1]],pp=[...op.map(e=>[e.x,e.z,Math.max(e.d,e.l)/2+1.6]),[sp[0],sp[1],5]];function mp(e,t){let n=ip(e-qf.x,t-qf.z),r=-3.4*hd(Hf,1.14,n)+.5*hd(1.06,.92,n);r+=.9*hd(.985,.9,n),r+=3*hd(.89,.8,n),r+=(yd(e*.09+3,t*.09-5)-.5)*.9*hd(.95,.75,n);for(let[n,i,a,o]of fp)r+=o*Math.exp(-(((e-n)**2+(t-i)**2)/(.62*a*a)));for(let[n,i,a]of pp)r+=(Vf-r)*hd(a+3,a,Math.hypot(e-n,t-i));return r-=.08*Math.exp(-((dp(e,t)/1.2)**2))*hd(.9,.8,n),r}var hp=e=>new W(e),gp={wet:hp(`#7a6a4e`),sand:hp(`#c4ae86`),sand2:hp(`#a89574`),dry:hp(`#98925c`),grass:hp(`#5a6d42`),grass2:hp(`#43583a`),dirt:hp(`#7b6850`),rock:hp(`#6e6d70`),hill:hp(`#3b3d66`),hill2:hp(`#4a4d78`)};function _p(e,t,n,r){let i=yd(e*.28+11,t*.28+4),a=vd(e*1.3,t*1.3);n<.55?r.copy(gp.wet).lerp(gp.sand2,hd(-.3,.55,n)*.55):(r.copy(gp.sand).lerp(gp.sand2,i*.9),r.lerp(gp.dry,hd(.9,2.2,n+(i-.5)*1)),r.lerp(a>.5?gp.grass:gp.grass2,hd(2.5,3.8,n+(i-.5)*1.2)));let o=hd(5,8.5,n);o>0&&(r.lerp(a>.55?gp.hill2:gp.hill,o*.8),r.lerp(gp.rock,hd(.7,.9,vd(e*.5+40,t*.5))*o*.4));let s=Math.exp(-((dp(e,t)/1)**2))*hd(2.8,3.6,n);return s>.01&&r.lerp(gp.dirt,Math.min(1,s*.9)),r}function vp(e,t,n){let r=gd(n),i=document.createElement(`canvas`);i.width=64,i.height=128;let a=i.getContext(`2d`);a.fillStyle=e,a.fillRect(0,0,64,128),a.fillStyle=t;for(let e=0;e<26;e++)a.globalAlpha=.15+r()*.35,a.fillRect(Math.floor(r()*64),0,1+Math.floor(r()*2),128);a.globalAlpha=1,a.fillStyle=`#2a1a0e`,a.fillRect(10,8,3,3),a.fillRect(50,8,3,3),a.fillRect(10,117,3,3),a.fillRect(50,117,3,3);let o=new Ji(i);return o.colorSpace=ze,o}var yp=class t{constructor(){this.group=new U,this._glows=[],this._beam=null,this._rng=gd(1847),this._sway=[],this._foam=[],this._tmp=new Dn,this._glowMap=Nf(),this._foamMap=Pf(),this._netMap=Ff(),this._plankMats=[new zo({map:vp(`#85593a`,`#5a3a22`,1),roughness:.95}),new zo({map:vp(`#6d4a2b`,`#47301c`,2),roughness:.95}),new zo({map:vp(`#7a5233`,`#4f331d`,3),roughness:.95})],this._darkWood=new zo({color:`#3d2a18`,roughness:1}),this._beamWood=new zo({color:`#2e1f12`,roughness:1}),this._buildLand(),this._buildFoam(),this._buildRocks(),this._buildVegetation(),this._buildTrees(),this._buildBeach(),this._buildPier(),this._buildPierDetails(),this._buildProps(),this._buildLamps(),this._buildWrecks(),this._buildVillage(),this._buildLighthouse(),this.group.scale.setScalar(Wf),this.group.position.set(Gf*.4,0,Kf*.4)}_box(e,t,n,r,i,a,o,s=this.group){let c=new K(new Qi(e,t,n),r);return c.position.set(i,a,o),c.castShadow=!0,s.add(c),c}_std(e,t={}){return new zo({color:e,roughness:.95,...t})}_hide(e,t){let n=this._tmp;n.position.set(0,-50,0),n.scale.setScalar(1e-4),n.updateMatrix(),e.setMatrixAt(t,n.matrix)}_spot({uMin:e=0,uMax:t=.86,hMin:n=2.6,avoidStreet:r=!0}={}){let i=this._rng;for(let a=0;a<70;a++){let a=qf.x+(i()*2-1)*tp,o=qf.z+(i()*2-1)*np,s=ip(a-qf.x,o-qf.z);if(s<e||s>t)continue;let c=mp(a,o);if(!(c<n)&&!(r&&dp(a,o)<1.6)&&!op.some(e=>Math.abs(a-e.x)<e.d/2+1.1&&Math.abs(o-e.z)<e.l/2+1.1)&&!(Math.hypot(a-sp[0],o-sp[1])<4.4)&&!(a>-39&&Math.abs(o-zf)<3.4)&&!(Math.hypot(a-ep.x,o-ep.z)<4.5))return[a,c,o]}return null}_buildLand(){let e=new So(tp*2*1.2,np*2*1.2,200,130);e.rotateX(-Math.PI/2),e.translate(qf.x,0,qf.z);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new W;for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getZ(e),o=mp(i,a);t.setY(e,o),_p(i,a,o,r),n[e*3]=r.r,n[e*3+1]=r.g,n[e*3+2]=r.b}e.setAttribute(`color`,new hr(n,3)),e.computeVertexNormals();let i=new K(e,this._std(`#ffffff`,{vertexColors:!0,roughness:1,flatShading:!0}));i.receiveShadow=!0,i.castShadow=!0,this.group.add(i)}_buildFoam(){if(this._foamMap){this._foamMap.wrapS=e,this._foamMap.repeat.set(6,1);for(let[e,t,n,r]of[[.97,1.1,.2,0],[1.02,1.2,.15,Math.PI]]){let i=new Float32Array(1446),a=new Float32Array(964),o=[];for(let s=0;s<=240;s++){let c=s/240*Math.PI*2,l=rp(c),u=1+.02*Math.sin(c*11+r)+.012*Math.sin(c*23);for(let r=0;r<2;r++){let o=(r===0?e:t)*u,d=s*2+r;i.set([qf.x+Math.cos(c)*tp*o*l,n,qf.z+Math.sin(c)*np*o*l],d*3),a.set([s/240,r],d*2)}s<240&&o.push(s*2,s*2+1,s*2+2,s*2+1,s*2+3,s*2+2)}let s=new kr;s.setAttribute(`position`,new hr(i,3)),s.setAttribute(`uv`,new hr(a,2)),s.setIndex(o);let c=new K(s,new ai({map:this._foamMap,color:`#eef6fa`,transparent:!0,opacity:.5,depthWrite:!1,side:2}));c.renderOrder=2,c.frustumCulled=!1,this.group.add(c),this._foam.push({mesh:c,phase:r,cx:qf.x,cz:qf.z})}}}_buildRocks(){let e=new bo(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.78+vd(n*2.3+3,i*2.3+r*2)*.5;t.setXYZ(e,n*a,r*a*.8,i*a)}e.computeVertexNormals();let n=new Oi(e,this._std(`#ffffff`,{flatShading:!0}),Uf.rocks);n.castShadow=!0;let r=this._tmp,i=new W,a=this._rng;for(let e=0;e<Uf.rocks;e++){let t=e%3==0?this._spot({uMin:.82,uMax:.96,hMin:.4,avoidStreet:!1}):e%3==1?this._spot({uMax:.7,hMin:6.5}):this._spot({uMin:.7,uMax:.9,hMin:1.2});if(!t){this._hide(n,e);continue}let o=.35+a()*a()*1.9;r.position.set(t[0],t[1]+o*.2,t[2]),r.rotation.set(a()*.5,a()*6.28,a()*.5),r.scale.set(o*(1+a()*.6),o*(.7+a()*.4),o),r.updateMatrix(),n.setMatrixAt(e,r.matrix),i.set(`#6d6c70`).lerp(hp(`#a09c94`),a()*.7),t[1]>2.4&&a()>.45&&i.lerp(hp(`#5d7048`),.5),t[1]<1.4&&i.lerp(hp(`#3a3d3f`),.45),n.setColorAt(e,i)}this.group.add(n)}_buildVegetation(){let e=this._tmp,t=new W,n=this._rng,r=new ea(.1,1,4,1);r.translate(0,.5,0);let i=new Oi(r,this._std(`#ffffff`,{roughness:1}),Uf.grass*6),a=0;for(let r=0;r<Uf.grass;r++){let r=this._spot({uMax:.9,hMin:2});if(!r)continue;let o=.7+n()*.9,s=hp(`#587a3f`).lerp(hp(`#b3a45f`),n()*(r[1]<3.4?.8:.45));for(let c=0;c<6;c++,a++){let c=n()*6.28,l=n()*.6;e.position.set(r[0]+Math.cos(c)*l,r[1]-.05,r[2]+Math.sin(c)*l),e.rotation.set((n()-.5)*.5,0,.25+n()*.35),e.scale.set(1,o*(.6+n()*.7),1),e.updateMatrix(),i.setMatrixAt(a,e.matrix),t.copy(s).offsetHSL(0,0,(n()-.5)*.08),i.setColorAt(a,t)}}i.count=a,this.group.add(i);let o=new Oi(new bo(1,1),this._std(`#ffffff`,{roughness:1,flatShading:!0}),Uf.shrubs);o.castShadow=!0;for(let r=0;r<Uf.shrubs;r++){let i=this._spot({uMax:.86,hMin:2.8});if(!i){this._hide(o,r);continue}let a=.7+n()*1.1;e.position.set(i[0],i[1]+a*.35,i[2]),e.rotation.set(0,n()*6.28,0),e.scale.set(a*1.2,a*.7,a),e.updateMatrix(),o.setMatrixAt(r,e.matrix),t.set(`#3b5a3f`).lerp(hp(`#6b7d3f`),n()*.7).lerp(hp(`#2c4a35`),n()*.4),o.setColorAt(r,t)}this.group.add(o);let s=new Oi(new Eo(.13,5,4),new ai({color:`#ffffff`}),Uf.flowers),c=[`#f2d36b`,`#f4efe0`,`#b9a2d8`,`#e79a7a`];for(let r=0;r<Uf.flowers;r++){let i=this._spot({uMax:.84,hMin:3});if(!i){this._hide(s,r);continue}e.position.set(i[0],i[1]+.3+n()*.3,i[2]),e.rotation.set(0,0,0),e.scale.setScalar(.8+n()*.7),e.updateMatrix(),s.setMatrixAt(r,e.matrix),s.setColorAt(r,t.set(c[Math.floor(n()*c.length)]))}this.group.add(s)}_buildTrees(){let e=this._std(`#5b4631`),t=[this._std(`#44663a`,{flatShading:!0}),this._std(`#55743f`,{flatShading:!0})],n=this._rng,r=0;for(let i=0;i<40&&r<14;i++){let i=this._spot({uMax:.82,hMin:3.6});if(!i)continue;let[a,o,s]=i;if(a>cp(s)-6)continue;r++;let c=3.8+n()*2.6+Math.max(0,o-4)*.2,l=new U;l.position.set(a,o-.1,s);let u=new da([new V(0,0,0),new V(-.1,c*.4,.15),new V(-.7,c*.8,-.1),new V(-1.5,c,0)]),d=new K(new Oo(u,10,.22,6),e);d.castShadow=!0,l.add(d);let f=new U;f.position.copy(u.getPoint(1));for(let e=0;e<4;e++){let n=new K(new bo(1,1),t[e%2]),r=e/4*6.28+.6;n.position.set(Math.cos(r)*1.1-.5,e%2*.3,Math.sin(r)*1),n.scale.set(1.9-e*.12,1,1.5),n.castShadow=!0,f.add(n)}l.add(f),this.group.add(l),this._sway.push({crown:f,phase:a})}}_buildBeach(){let t=this._rng,n=new Eo(1,28,12,0,Math.PI*2,0,Math.PI/2),r=n.attributes.position,i=new Float32Array(r.count*3),a=hp(`#8a5a36`),o=hp(`#6f4527`),s=new W;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),c=r.getZ(e),l=Math.abs(t);c*=1-.7*l*l*l;let u=n+.18*t*t;r.setXYZ(e,t,u,c);let d=Math.floor(Math.acos(Math.min(1,Math.max(-1,n/1.3)))*9);s.copy(d%2?a:o).offsetHSL(0,0,(d*2654435761>>>0)%100/100*.04-.02),i[e*3]=s.r,i[e*3+1]=s.g,i[e*3+2]=s.b}n.setAttribute(`color`,new hr(i,3)),n.computeVertexNormals();let c=new U,l=new K(n,this._std(`#ffffff`,{vertexColors:!0}));l.scale.set(3.4,1.1,1.4),l.castShadow=!0,c.add(l),this._box(6.2,.14,.16,this._std(`#4a301b`),0,1.12,0,c);let u=new K(new Do(1,.04,4,40,Math.PI),this._std(`#41667a`));u.scale.set(3.3,.8,1.35),u.rotation.x=Math.PI/2,u.position.y=.15,c.add(u),c.position.set(ep.x,mp(ep.x,ep.z)-.05,ep.z),c.rotation.set(.05,ep.yaw,-.04),this.group.add(c);let d=this._std(`#6b5237`),f=(t,n,r)=>{let i=new U;i.position.set(t,mp(t,n),n),i.rotation.y=r;for(let e of[-2,2]){let t=new K(new q(.1,.14,3.2,6),d);t.position.set(e,1.4,0),t.castShadow=!0,i.add(t)}if(this._box(4.4,.1,.1,d,0,2.9,0,i),this._netMap){this._netMap.wrapS=this._netMap.wrapT=e;let t=new So(3.8,1.9,14,5),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e)/3.8+.5;n.setZ(e,Math.sin(t*Math.PI*3)*.07),n.setY(e,n.getY(e)-Math.sin(t*Math.PI)*.3*(1-(n.getY(e)+.95)/1.9))}t.computeVertexNormals();let r=new K(t,new ai({map:this._netMap,transparent:!0,alphaTest:.2,side:2,color:`#b9a27a`}));r.position.y=1.9,i.add(r)}this.group.add(i)};f(-31,-9,1.3),f(-30,17,1.6);let p=this._std(`#8a6f45`,{side:2});for(let[e,t,n,r]of[[2.6,1.2,.4,0],[3.2,-.2,-.3,0],[2.9,.6,.1,.62]]){let i=ep.x+e,a=ep.z+t,o=new K(new q(.4,.44,1,8,1,!0).rotateZ(Math.PI/2),p);o.position.set(i,mp(i,a)+.45+r,a),o.rotation.y=n,o.castShadow=!0,this.group.add(o)}let m=this._std(`#a79b86`,{roughness:1});for(let e=0;e<Uf.logs;e++){let e=this._spot({uMin:.86,uMax:.95,hMin:.5,avoidStreet:!1});if(!e)continue;let n=new K(new q(.13,.2,1.4+t()*2.6,6),m);n.rotation.set(Math.PI/2+(t()-.5)*.2,0,t()*3.14),n.position.set(e[0],e[1]+.15,e[2]),n.castShadow=!0,this.group.add(n)}}_buildPier(){for(let e=-35.7,t=0;e<Rf;e+=.58,t++){let t=this._plankMats[Math.floor(this._rng()*this._plankMats.length)],n=this._box(.5,.14,Bf,t,e,3.33+(this._rng()-.5)*.03,zf);n.rotation.y=(this._rng()-.5)*.03,n.receiveShadow=!0}for(let e of[-1.4000000000000001,0,Bf/2-.2])this._box(32,.22,.26,this._beamWood,-20,3.12,zf+e);for(let e=-35;e<=Rf;e+=3)this._box(.3,.26,3.7,this._beamWood,e,2.8499999999999996,zf);let e=this._rng,t=(t,n,r)=>{let i=r+4,a=new K(new q(.2,.25,i,8),this._darkWood);a.position.set(t,r-i/2,n),a.rotation.z=(e()-.5)*.04,a.castShadow=!0,this.group.add(a)},n=0;for(let e=-35;e<=Rf;e+=4,n++)for(let r of[-1,1]){let i=n%2==0?3.8:3.1;t(e,zf+r*1.6500000000000001,i)}let r=new K(new q(.28,.34,.7,10),this._std(`#2b2622`));r.position.set(-4.5,3.75,zf),this.group.add(r);let i=new K(new q(.45,.28,.16,10),this._std(`#2b2622`));i.position.set(-4.5,4.15,zf),this.group.add(i)}_buildProps(){let e=this._std(`#8a6238`),t=this._std(`#4a3220`),n=(n,r,i)=>{let a=this._box(1.4,1.4,1.4,e,n,r+.7,i);return this._box(1.44,.1,1.44,t,n,r+.14,i),this._box(1.44,.1,1.44,t,n,r+1.26,i),a};n(-12,If,-2.5),n(-10.5,If,-2.8),n(-11.3,4.8,-2.6).rotation.y=.2;let r=this._std(`#6b4a2f`),i=this._std(`#2e2018`),a=(e,t)=>{let n=new K(new q(.5,.5,1.4,12),r);n.position.set(e,4.1,t),n.castShadow=!0,this.group.add(n);for(let n of[-.35,.35]){let r=new K(new q(.53,.53,.1,12),i);r.position.set(e,4.1+n,t),this.group.add(r)}};a(-22,-3.6),a(-8,-3.7),a(-6.6,-2.5);let o=new K(new Do(.38,.1,8,16),this._std(`#b59b6a`));o.rotation.x=Math.PI/2,o.position.set(-5.4,3.5,-2.1),this.group.add(o)}_buildLamps(){let e=this._std(`#2b2622`),t=new ai({color:`#ffcf70`});[-30,-22,-14,-7].forEach((n,r)=>{let i=-4.449999999999999;this._box(.12,3.4,.12,e,n,5.1,i),this._box(.5,.1,.5,e,n,6.85,i),this._box(.34,.4,.34,t,n,6.65,i).castShadow=!1;let a=new Yr(new Fr({map:this._glowMap,color:`#ffb85c`,transparent:!0,opacity:.55,depthWrite:!1,blending:2}));a.position.set(n,6.65,i),a.scale.setScalar(4.2),this.group.add(a),this._glows.push({material:a.material,base:.5,phase:r*2.1})});let n=new Cs(`#ffb55a`,28,26,2);n.position.set(-7,6.6,-4.449999999999999),this.group.add(n)}_buildPierDetails(){let e=this._std(`#b59b6a`,{roughness:1}),t=[],n=0;for(let e=-35;e<=Rf;e+=4,n++)n%2==0&&t.push(e);for(let n of[-1,1]){let r=zf+n*1.6500000000000001;for(let n=0;n<t.length-1;n++){let i=new V(t[n],3.78,r),a=new V(t[n+1],3.78,r),o=i.clone().lerp(a,.5);o.y-=.55,this.group.add(new K(new Oo(new Da(i,o,a),10,.05,4),e))}}for(let t=0;t<3;t++){let n=new K(new Do(.31+t*.01,.04,4,14),e);n.rotation.x=Math.PI/2,n.position.set(-4.5,3.6+t*.1,zf),this.group.add(n)}let r=new U,i=new K(new Eo(1,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),this._std(`#7a5232`,{side:2}));i.scale.set(2.3,.75,.95),i.castShadow=!0,r.add(i),this._box(3.2,.06,.9,this._std(`#3b2a1a`),0,-.32,0,r);for(let e of[-.9,.2,1.2])this._box(.14,.08,1.7,this._std(`#9a7a4c`),e,.02,0,r);let a=new K(new Do(1,.04,4,32,Math.PI),this._std(`#41667a`));a.scale.set(2.3,.75,.95),a.rotation.set(Math.PI/2,0,Math.PI),a.position.y=-.05,r.add(a),r.position.set($f.x,.28,$f.z),r.rotation.y=$f.yaw,this.group.add(r),this._dinghy=r;let o=new V($f.x-.8,3.1,-1.4+.05),s=new V($f.x-2,.55,$f.z-.3),c=o.clone().lerp(s,.5);c.y-=.5,this.group.add(new K(new Oo(new Da(o,c,s),10,.04,4),e))}_buildWrecks(){let e=this._std(`#4a3220`),t=this._std(`#35261a`),n=(n,r,i,a)=>{let o=new U,s=new K(new _o(new Ma([new B(-3.2,.9),new B(3.4,1.2),new B(2.6,-.6),new B(-2.6,-.6)]),{depth:1.8,bevelEnabled:!1}),e);s.position.z=-.9,s.castShadow=!0,o.add(s);for(let e=-2;e<=2;e++){let n=this._box(.12,1.5,.12,t,e*1.15,1.45,e%2?.7:-.7,o);n.rotation.z=(this._rng()-.5)*.25}let c=new K(new q(.1,.14,3.2,6),t);c.position.set(.4,2.2,0),c.rotation.z=-.35,o.add(c),o.position.set(n,-.15,r),o.rotation.set(0,i,a),this.group.add(o)};n(Qf[0].x,Qf[0].z,Qf[0].yaw,.22),n(Qf[1].x,Qf[1].z,Qf[1].yaw,-.18)}_buildVillage(){let e=op;t._houses=e;let n=gd(4242),r=this._std(`#3b2a20`),i=new ai({color:`#ffd47a`}),a=this._std(`#3a2418`),o=this._std(`#6b675f`,{flatShading:!0}),s=this._std(`#2a1d15`),c=[`#3f5f5a`,`#5a3f3f`,`#3f4f6a`,`#4f5f3f`],l=[`#e79a7a`,`#f2d36b`,`#d98fb0`,`#f4efe0`];e.forEach((e,t)=>{let u=new U;u.position.set(e.x,Vf,e.z),this._box(e.d+.24,.8,e.l+.24,o,0,-.15,0,u),this._box(e.d,e.h,e.l,this._std(e.wall),0,e.h/2,0,u);let d=new K(new _o(new Ma([new B(-e.d/2-.5,0),new B(e.d/2+.5,0),new B(0,e.d*.4)]),{depth:e.l+.8,bevelEnabled:!1}),this._std(e.roof));d.position.set(0,e.h,-(e.l+.8)/2),d.castShadow=!0,u.add(d),this._box(.18,.14,e.l+.9,r,0,e.h+e.d*.4+.04,0,u);for(let t of[-1,1])for(let n=1;n<=2;n++){let r=n/3,i=this._box(.05,.04,e.l+.85,this._std(e.roof).clone(),t*(e.d/2+.5)*(1-r),e.h+e.d*.4*r+.03,0,u);i.material.color.offsetHSL(0,0,.05),i.rotation.z=-t*Math.atan2(e.d*.4,e.d/2+.5)}if(t%2==0){let t=this._box(.6,1.8,.6,o,-e.d*.18,e.h+e.d*.4*.7+.55,e.l*.22,u);this._box(.78,.14,.78,this._std(`#3b3a38`),t.position.x,t.position.y+.95,t.position.z,u)}let f=e.d/2+.03;this._box(.1,.18,e.l,r,f,e.h*.5,0,u);for(let t of[-1,1])this._box(.1,e.h,.18,r,f,e.h/2,t*(e.l/2-.09),u);let p=Math.max(1,Math.round(e.l/3)),m=e.l/p;for(let r=0;r<p;r++){let d=-e.l/2+(r+.5)*m,p=c[(t+r)%c.length],h=e=>{let t=new K(new So(.8,.9),i);t.position.set(f+.01,e,d),t.rotation.y=Math.PI/2,u.add(t),this._box(.05,.06,.85,s,f+.03,e,d,u),this._box(.05,.95,.06,s,f+.03,e,d,u),this._box(.1,.07,1,s,f+.07,e-.5,d,u);for(let t of[-1,1])this._box(.06,.95,.34,this._std(p),f+.04,e,d+t*.6,u)};if(r===0){let e=new K(new So(1.2,2.2),a);e.position.set(f+.01,1.3,d),e.rotation.y=Math.PI/2,u.add(e),this._box(.08,2.3,.08,s,f+.03,1.45,d-.65,u),this._box(.08,2.3,.08,s,f+.03,1.45,d+.65,u),this._box(.08,.1,1.4,s,f+.03,2.62,d,u),this._box(.55,.2,1.7,o,f+.35,.32,d,u),this._box(.45,.2,1.5,o,f+.8,.12,d,u);let n=new V(f+.2,2.9,d+.95);this._box(.06,.5,.06,s,n.x,n.y+.05,n.z,u);let r=this._box(.22,.28,.22,new ai({color:`#ffcf70`}),n.x+.12,n.y-.25,n.z,u);if(r.castShadow=!1,this._glowMap){let e=new Yr(new Fr({map:this._glowMap,color:`#ffb85c`,transparent:!0,opacity:.4,depthWrite:!1,blending:2}));e.position.copy(r.position),e.scale.setScalar(2.2),u.add(e),this._glows.push({material:e.material,base:.38,phase:t*1.7})}}else{h(e.h*.3+.35);let t=this._box(.28,.2,1,this._std(`#5a3f2a`),f+.17,e.h*.3+.35-.62,d,u);for(let e=0;e<4;e++){let r=new K(new Eo(.1,5,4),new ai({color:l[Math.floor(n()*4)]}));r.position.set(t.position.x,t.position.y+.17,d-.4+e*.27),u.add(r)}}h(e.h*.72+.2)}if(t%2==1){let t=new K(new q(.42,.38,.9,10),this._std(`#6b4a2f`));t.position.set(f+.6,.55,e.l/2+.2),t.castShadow=!0,u.add(t),this._box(.7,.6,.7,this._std(`#8a6238`),f+.4,.4,-e.l/2-.1,u).rotation.y=.3}this.group.add(u)})}_buildLighthouse(){let e=new U;e.position.set(sp[0],Vf,sp[1]),e.scale.setScalar(.8);let t=this._std(`#e8e0d0`),n=this._std(`#b5473a`),r=this._std(`#2b2a35`),i=this._std(`#6b675f`,{flatShading:!0}),a=new K(new q(3.3,3.8,1.8,12),i);a.position.y=.4,e.add(a);let o=new K(new q(1.5,2.5,16,14),t);o.position.y=8,o.castShadow=!0,e.add(o);for(let[t,r]of[[4.2,2.2],[8.6,2.2],[13,2.2]]){(t-0)/16;let i=2.5-t/16*1,a=new K(new q(i-r/16*.2+.06,i+r/16*.2+.06,r,14),n);a.position.y=t,e.add(a)}for(let t of[6.4,10.8]){let n=2.5-t/16*1+.05,r=new K(new So(.45,.8),new ai({color:`#ffd47a`}));r.position.set(n,t,0),r.rotation.y=Math.PI/2,e.add(r)}let s=new K(new So(1.1,1.9),this._std(`#2a1b10`));s.position.set(2.3612499999999996,2.7,0),s.rotation.y=Math.PI/2,e.add(s),this._box(.9,.3,1.7,i,2.7612499999999995,1.4,0,e);let c=new K(new q(2.4,1.95,.45,14),r);c.position.y=16.2,e.add(c);for(let t=0;t<14;t++){let n=t/14*Math.PI*2,i=new K(new q(.04,.04,.95,4),r);i.position.set(Math.cos(n)*2.3,16.85,Math.sin(n)*2.3),e.add(i)}let l=new K(new Do(2.3,.04,4,28),r);l.rotation.x=Math.PI/2,l.position.y=17.3,e.add(l);let u=new K(new q(1.2,1.2,2.2,12),new ai({color:`#ffd47a`}));u.position.y=17.5,e.add(u);for(let t=0;t<10;t++){let n=t/10*Math.PI*2,i=new K(new q(.05,.05,2.3,4),r);i.position.set(Math.cos(n)*1.24,17.5,Math.sin(n)*1.24),e.add(i)}let d=new K(new ea(1.7,1.8,12),n);d.position.y=19.5,e.add(d);let f=new K(new q(.04,.04,1,4),r);f.position.y=20.7,e.add(f);let p=new ea(5,80,16,1,!0);p.translate(0,-40,0),p.rotateZ(Math.PI/2);let m=new K(p,new ai({color:`#ffe9b0`,transparent:!0,opacity:.13,side:2,depthWrite:!1,blending:2}));this._beam=new U,this._beam.position.y=17.5,this._beam.add(m),e.add(this._beam),this.group.add(e)}getObstacles(){let e=e=>Gf+(e-Gf)*Wf,n=e=>Kf+(e-Kf)*Wf,r=t=>({minX:e(t.minX),maxX:e(t.maxX),minZ:n(t.minZ),maxZ:n(t.maxZ)}),i=[];for(let t of Qf)for(let r of[-2.4,-.8,.8,2.4])i.push({x:e(t.x+r*Math.cos(t.yaw)),z:n(t.z-r*Math.sin(t.yaw)),r:1.15*Wf});for(let t of[-1.1,1.1])i.push({x:e($f.x+t*Math.cos($f.yaw)),z:n($f.z-t*Math.sin($f.yaw)),r:1.25*Wf});return{boxes:[r(Zf)],circles:i,ellipses:[t.ISLAND_CONFIG]}}addTo(e){e.add(this.group)}update(e){this._beam&&(this._beam.rotation.y=e*.35);for(let t of this._glows)t.material.opacity=t.base+.08*Math.sin(e*3+t.phase);for(let t of this._sway)t.crown.rotation.z=Math.sin(e*.7+t.phase)*.035,t.crown.rotation.x=Math.sin(e*.53+t.phase*2)*.025;for(let t of this._foam){let n=.5+.5*Math.sin(e*.9+t.phase);t.mesh.material.opacity=.25+.4*n;let r=1+.012*n;t.mesh.scale.set(r,1,r),t.mesh.position.set(t.cx*(1-r),0,t.cz*(1-r))}this._dinghy&&(this._dinghy.position.y=.28+Math.sin(e*1.4)*.05,this._dinghy.rotation.z=Math.sin(e*1.1)*.025,this._dinghy.rotation.x=Math.sin(e*.9+1)*.02)}dispose(){this.group.traverse(e=>{e.geometry?.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of t)e.map?.dispose(),e.dispose()}),this._glowMap?.dispose(),this._foamMap?.dispose(),this._netMap?.dispose(),this.group.removeFromParent()}};yp.ISLAND_CONFIG={x:Gf+(qf.x-Gf)*Wf,z:Kf+(qf.z-Kf)*Wf,rx:qf.rx*Jf*Wf,rz:qf.rz*Jf*Wf,fall:2.5};var bp=96,xp=.5,Sp=.3,Cp=class e{constructor({positions:t,points:n,triggerRadius:r=15}={}){this.triggerRadius=r;let i=n??(t??e.defaultLayout()).map((e,t)=>({id:`poi-${t}`,name:`Ponto ${t+1}`,position:e}));this.points=i.map(e=>this._createRing(e.position,e.id,e.name,e))}getById(e){return this.points.find(t=>t.id===e)??null}setActive(e,t){let n=this.getById(e);n&&(n.active=t,n.mesh.visible=t)}static defaultLayout(){return[new V(45,0,-70),new V(-80,0,-130),new V(100,0,110)]}_createRing(e,t,n,r={}){let i=r.radius??this.triggerRadius,a=new U;a.visible=r.active??!0;let o=new Float32Array(582),s=[];for(let e=0;e<bp;e++){let t=e*2;s.push(t,t+1,t+2,t+1,t+3,t+2)}let c=new kr;c.setAttribute(`position`,new hr(o,3)),c.setIndex(s);let l=r.color??16765562,u=new ai({color:l,transparent:!0,opacity:.45,depthWrite:!1,side:2}),d=new K(c,u);d.frustumCulled=!1,d.renderOrder=3,a.add(d);let f=null;if(r.beacon){let t=new ai({color:r.color??16769696,transparent:!0,opacity:.1,depthWrite:!1,side:2,blending:2});f=new K(new q(1.5,6,140,16,1,!0),t),f.position.set(e.x,70,e.z),f.frustumCulled=!1,a.add(f)}let p={id:t,name:n,radius:i,baseColor:l,active:r.active??!0,_beam:f,position:new V(e.x,0,e.z),mesh:a,_ring:d,_materials:{ringMaterial:u}};return this._writeRing(p,null),p}_writeRing(e,t){let n=e._ring.geometry.attributes.position,r=xp/2;for(let i=0;i<=bp;i++){let a=i/bp*Math.PI*2,o=Math.cos(a),s=Math.sin(a);for(let a=0;a<2;a++){let c=e.radius+(a===0?-.25:r),l=e.position.x+o*c,u=e.position.z+s*c,d=(t?t.getHeightAt(l,u):0)+Sp;n.setXYZ(i*2+a,l,d,u)}}n.needsUpdate=!0}addTo(e){for(let t of this.points)e.add(t.mesh)}update(e,t){if(t)for(let n of this.points)n.active&&(this._writeRing(n,t),n._beam&&(n._beam.material.opacity=.09+.03*Math.sin(e*1.3)))}getReached(e,t){return this.points.filter(n=>n.active&&!t(n.id)&&Math.hypot(e.x-n.position.x,e.z-n.position.z)<n.radius)}getNearestUnvisited(e,t){let n=null,r=1/0;for(let i of this.points){if(!i.active||t(i.id))continue;let a=Math.hypot(e.x-i.position.x,e.z-i.position.z);a<r&&(r=a,n=i)}return n}refresh(e){for(let t of this.points){let n=e(t.id),{ringMaterial:r}=t._materials;r.color.set(n?7331978:t.baseColor),r.opacity=n?.2:.45}}dispose(){for(let e of this.points)e._ring.geometry.dispose(),e._materials.ringMaterial.dispose(),e._beam?.geometry.dispose(),e._beam?.material.dispose(),e.mesh.removeFromParent()}},wp=.4,Tp=.95,Ep=.12,Dp=.35,Op=[-2.6,-1.3,0,1.3,2.6],kp=e=>1*(1-.55*(Math.abs(e)/3)**2),Ap=[];for(let e of Op)for(let t of[-1,0,1])Ap.push({x:t*kp(e),z:e});var jp=.2,Mp=.26,Np=class{constructor({ocean:e,heaveFreq:t=5.2,heaveDamp:n=.9,tiltFreq:r=6.5,tiltDamp:i=.85}={}){this.ocean=e,this.kHeave=t*t,this.cHeave=2*n*t,this.kTilt=r*r,this.cTilt=2*i*r,this.y=null,this.vy=0,this.pitch=0,this.roll=0,this.vPitch=0,this.vRoll=0,this._w=new Float32Array(Ap.length)}update(e,t,n,r,i=0){if(!this.ocean)return{level:0,pitch:0,roll:0};e=Math.min(e,1/20);let a=Math.sin(r),o=Math.cos(r),s=this._w,c=0,l=0,u=0;for(let e=0;e<Ap.length;e++){let r=Ap[e];s[e]=this.ocean.getHeightAt(t+r.x*o+r.z*a,n-r.x*a+r.z*o),c+=s[e],l+=r.z,u+=r.x}let d=Ap.length,f=c/d,p=l/d,m=u/d,h=0,g=0,_=0,v=0;for(let e=0;e<d;e++){let t=Ap[e].z-p,n=Ap[e].x-m;h+=t*t,g+=n*n,_+=t*(s[e]-f),v+=n*(s[e]-f)}let y=_/h,b=v/g,x=kt.clamp(Math.atan(-y),-.2,jp),S=kt.clamp(Math.atan(b)-i*.06,-.26,Mp);this.y===null&&(this.y=f,this.pitch=x,this.roll=S);let C=e/2;for(let e=0;e<2;e++)this.vy+=((f-this.y)*this.kHeave-this.vy*this.cHeave)*C,this.y+=this.vy*C,this.vPitch+=((x-this.pitch)*this.kTilt-this.vPitch*this.cTilt)*C,this.pitch+=this.vPitch*C,this.vRoll+=((S-this.roll)*this.kTilt-this.vRoll*this.cTilt)*C,this.roll+=this.vRoll*C;this.pitch=kt.clamp(this.pitch,-.2,jp),this.roll=kt.clamp(this.roll,-.26,Mp);let w=-1/0;for(let e=0;e<d;e++){let{x:t,z:n}=Ap[e],r=-n*this.pitch+t*this.roll,i=s[e]+Ep-wp-r,a=s[e]+Dp-Tp-r;w=Math.max(w,i,a)}return this.y<w&&(this.y=w,this.vy<0&&(this.vy=0)),{level:this.y,pitch:this.pitch,roll:this.roll}}},Pp={max:320,lift:.22,teleport:6,collar:{base:.3,speed:.35,bow:.55,stern:.5,dip:.9,inset:.05,minWidth:.3,width:.5,bowWidth:.4,flow:.12,flowSpeed:.05,tile:2},wake:{minSpeed:1.2,fullSpeed:8,mainSpacing:.6,armSpacing:.9,armX:.55,mainLife:2.8,mainSize:[1.1,3.6],mainAlpha:.75,armLife:2.3,armSize:[.9,2.6],armAlpha:.5,armDrift:.9},flank:{rate:11,life:1.7,size:[.7,1.7],alpha:.5,drift:.3,tStart:.3,tEnd:.95},side:{rollMin:.07,rollFull:.25,rate:16,life:1.5,size:[.7,1.6],alpha:.7,drift:.4,tStart:.2,tEnd:.9}},Fp=e=>Math.min(1,Math.max(0,e)),Ip=(e,t,n)=>{let r=Fp((n-e)/(t-e));return r*r*(3-2*r)};function Lp(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Rp(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=Lp(20260),r=t.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(255,255,255,0.65)`),r.addColorStop(.55,`rgba(255,255,255,0.3)`),r.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=r,t.fillRect(0,0,128,128);for(let e=0;e<140;e++){let e=n()*Math.PI*2,r=Math.sqrt(n())*128*.42,i=1+n()*4.5;t.fillStyle=`rgba(255,255,255,${.35+n()*.55})`,t.beginPath(),t.arc(64+Math.cos(e)*r,64+Math.sin(e)*r,i,0,Math.PI*2),t.fill()}let i=new Ji(e);return i.colorSpace=ze,i}function zp(){let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`),r=Lp(77031),i=(e,t,n)=>{for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)n(e+r*256,t+i*128)};for(let e=0;e<46;e++){let e=r()*256,t=r()*128,a=10+r()*34,o=1.2+r()*3.2,s=.18+r()*.35;i(e,t,(e,t)=>{n.fillStyle=`rgba(255,255,255,${s})`,n.beginPath(),n.ellipse(e,t,a,o,0,0,Math.PI*2),n.fill()})}for(let e=0;e<260;e++){let e=r()*256,t=r()*128,a=.9+r()*3.6,o=.3+r()*.6;i(e,t,(e,t)=>{n.fillStyle=`rgba(255,255,255,${o})`,n.beginPath(),n.arc(e,t,a,0,Math.PI*2),n.fill()})}let a=new Ji(t);return a.colorSpace=ze,a.wrapS=a.wrapT=e,a}var Bp=`
  attribute vec3 aPos;     // centro da mancha (mundo)
  attribute vec3 aParams;  // x = tamanho, y = giro, z = opacidade
  varying vec2 vUv;
  varying float vAlpha;

  void main() {
    vec2 p = position.xy * aParams.x;
    float c = cos(aParams.y);
    float s = sin(aParams.y);
    vec2 r = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
    vec3 world = aPos + vec3(r.x, 0.0, r.y); // deitada na água (plano XZ)
    vUv = uv;
    vAlpha = aParams.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`,Vp=`
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying float vAlpha;

  void main() {
    vec4 t = texture2D(uMap, vUv);
    float m = t.a * dot(t.rgb, vec3(0.3333)); // vale para PNG com alpha e para branco-sobre-preto
    float edge = 1.0 - smoothstep(0.32, 0.5, length(vUv - 0.5)); // apaga a borda quadrada
    float a = m * edge * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Hp=`
  attribute float aAlpha; // força da espuma neste ponto do contorno (0..1)
  varying vec2 vUv;
  varying float vAlpha;

  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
  }
`,Up=`
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform float uScroll; // a espuma escorre da proa para a popa
  varying vec2 vUv;
  varying float vAlpha;

  void main() {
    // duas leituras da textura em escalas e velocidades diferentes, para não parecer um padrão repetido
    vec4 t1 = texture2D(uMap, vec2(vUv.x - uScroll, vUv.y));
    vec4 t2 = texture2D(uMap, vec2(vUv.x * 1.7 - uScroll * 0.6 + 0.31, vUv.y * 1.3 + 0.37));
    float m1 = t1.a * dot(t1.rgb, vec3(0.3333));
    float m2 = t2.a * dot(t2.rgb, vec3(0.3333));
    float m = clamp(m1 * 0.75 + m2 * 0.55, 0.0, 1.0);
    // v = 0 encostado no casco, v = 1 na borda de fora: cheio perto do casco e some para fora
    float across = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
    float a = clamp(m * (0.55 + 0.9 * across) * across * 1.6, 0.0, 1.0) * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Wp=class{constructor({ocean:e,textureUrl:t=null,hullHalfWidth:n=()=>.9,hullLength:r=6}={}){this.ocean=e,this.hullHalfWidth=n,this.hullLength=r,this._buildParticles(),this._buildCollar(),t&&this.setTexture(t),this._last=new V,this._hasLast=!1,this._fwd=0,this._rollS=0,this._time=0,this._scroll=0,this._mainAcc=0,this._armAcc=0,this._flankAcc=[0,0],this._sideAcc=0}_buildParticles(){let e=Pp.max;this._n=e,this._next=0,this._age=new Float32Array(e).fill(1),this._life=new Float32Array(e).fill(0),this._size0=new Float32Array(e),this._size1=new Float32Array(e),this._peak=new Float32Array(e),this._rot=new Float32Array(e),this._rotSpeed=new Float32Array(e),this._vx=new Float32Array(e),this._vz=new Float32Array(e),this._x=new Float32Array(e),this._z=new Float32Array(e);let t=new So(1,1);this.geometry=new Os,this.geometry.index=t.index,this.geometry.setAttribute(`position`,t.getAttribute(`position`)),this.geometry.setAttribute(`uv`,t.getAttribute(`uv`)),this._aPos=new bi(new Float32Array(e*3),3).setUsage(Ge),this._aParams=new bi(new Float32Array(e*3),3).setUsage(Ge),this.geometry.setAttribute(`aPos`,this._aPos),this.geometry.setAttribute(`aParams`,this._aParams),this.geometry.instanceCount=e,this._texture=Rp(),this.material=new Lo({uniforms:{uMap:{value:this._texture},uColor:{value:new W(.93,.97,1)}},vertexShader:Bp,fragmentShader:Vp,transparent:!0,depthWrite:!1,side:2}),this.mesh=new K(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}_buildCollar(){let e=this.hullLength,t=Pp.collar,n=[];for(let t=0;t<=22;t++){let r=t/22;n.push({lx:this.hullHalfWidth(r),lz:-e/2+r*e,t:r,side:1})}let r=this.hullHalfWidth(1);for(let t=1;t<=4;t++){let i=t/5;n.push({lx:r-2*r*i,lz:e/2,t:1,side:0})}for(let t=22;t>=0;t--){let r=t/22;n.push({lx:-this.hullHalfWidth(r),lz:-e/2+r*e,t:r,side:-1})}n.push({...n[0]}),this._pts=n;let i=n.length;for(let e=0;e<i;e++){let t=n[e===0?i-2:e-1],r=n[e===i-1?1:e+1],a=r.lx-t.lx,o=r.lz-t.lz,s=Math.hypot(a,o)||1;a/=s,o/=s,n[e].nx=o,n[e].nz=-a}n[0].nx=n[i-1].nx=0,n[0].nz=n[i-1].nz=-1;let a=i*2;this._collarPos=new hr(new Float32Array(a*3),3).setUsage(Ge),this._collarAlpha=new hr(new Float32Array(a),1).setUsage(Ge);let o=new Float32Array(a*2);for(let a=0;a<i;a++){let i=n[a],s=i.side===0?(e+(r-i.lx)/(2*r))/t.tile:(i.lz+e/2)/t.tile;o[a*4]=s,o[a*4+1]=0,o[a*4+2]=s,o[a*4+3]=1}let s=[];for(let e=0;e<i-1;e++){let t=e*2;s.push(t,t+1,t+2,t+1,t+3,t+2)}this.collarGeometry=new kr,this.collarGeometry.setAttribute(`position`,this._collarPos),this.collarGeometry.setAttribute(`uv`,new hr(o,2)),this.collarGeometry.setAttribute(`aAlpha`,this._collarAlpha),this.collarGeometry.setIndex(s),this._stripTexture=zp(),this.collarMaterial=new Lo({uniforms:{uMap:{value:this._stripTexture},uColor:{value:new W(.93,.97,1)},uScroll:{value:0}},vertexShader:Hp,fragmentShader:Up,transparent:!0,depthWrite:!1,side:2}),this.collarMesh=new K(this.collarGeometry,this.collarMaterial),this.collarMesh.frustumCulled=!1,this.collarMesh.renderOrder=2}setTexture(t){new cs().load(t,t=>{t.colorSpace=ze,t.wrapS=t.wrapT=e;let n=this.material.uniforms.uMap.value,r=this.collarMaterial.uniforms.uMap.value;this.material.uniforms.uMap.value=t,this.collarMaterial.uniforms.uMap.value=t,n!==t&&n.dispose(),r!==t&&r!==n&&r.dispose(),this._texture=t,this._stripTexture=t})}addTo(e){e.add(this.collarMesh),e.add(this.mesh)}clear(){this._life.fill(0),this._aParams.array.fill(0),this._aParams.needsUpdate=!0,this._hasLast=!1,this._fwd=0,this._mainAcc=this._armAcc=this._sideAcc=0,this._flankAcc=[0,0]}_toWorld(e,t,n,r,i){let a=Math.cos(t),o=Math.sin(t);return i.x=e.x+n*a+r*o,i.z=e.z-n*o+r*a,i}_emit({x:e,z:t,vx:n=0,vz:r=0,life:i,size:a,peak:o}){let s=this._next;this._next=(s+1)%this._n,this._x[s]=e,this._z[s]=t,this._vx[s]=n,this._vz[s]=r,this._age[s]=0,this._life[s]=i*(.85+Math.random()*.3);let c=.85+Math.random()*.3;this._size0[s]=a[0]*c,this._size1[s]=a[1]*c,this._peak[s]=o,this._rot[s]=Math.random()*Math.PI*2,this._rotSpeed[s]=(Math.random()-.5)*.6}_emitAtHull(e,t,n,r,i,a,o){let s=-this.hullLength/2+r*this.hullLength;this._toWorld(e,t,n*(this.hullHalfWidth(r)+.08),s,o),this._emit({x:o.x,z:o.z,vx:n*Math.cos(t)*i.drift,vz:-n*Math.sin(t)*i.drift,life:i.life,size:i.size,peak:a})}update(e,t,n,r){if(!(e>0))return;e=Math.min(e,.1),this._time+=e;let i=-Math.sin(n),a=-Math.cos(n),o=0;if(!this._hasLast)this._hasLast=!0;else{let n=t.x-this._last.x,r=t.z-this._last.z;Math.hypot(n,r)>Pp.teleport?(this.clear(),this._hasLast=!0):(o=n*i+r*a,this._fwd+=(o/e-this._fwd)*(1-Math.exp(-8*e)))}this._last.copy(t),this._rollS+=(r-this._rollS)*(1-Math.exp(-6*e));let s=Pp.wake,c=Ip(s.minSpeed,s.fullSpeed,this._fwd),l={x:0,z:0};if(this._fwd>s.minSpeed&&o>0){this._mainAcc+=o,this._armAcc+=o;let e=this.hullLength/2+.1;for(;this._mainAcc>=s.mainSpacing;)this._mainAcc-=s.mainSpacing,this._toWorld(t,n,(Math.random()-.5)*.3,e+Math.random()*.3,l),this._emit({x:l.x,z:l.z,life:s.mainLife,size:s.mainSize,peak:s.mainAlpha*(.5+.5*c)});for(;this._armAcc>=s.armSpacing;){this._armAcc-=s.armSpacing;for(let r of[-1,1])this._toWorld(t,n,r*s.armX,e-.4,l),this._emit({x:l.x,z:l.z,vx:r*Math.cos(n)*s.armDrift,vz:-r*Math.sin(n)*s.armDrift,life:s.armLife,size:s.armSize,peak:s.armAlpha*(.4+.6*c)})}}else this._mainAcc=this._armAcc=0;let u=Pp.flank;if(c>0)for(let r=0;r<2;r++){let i=r===0?-1:1;for(this._flankAcc[r]+=u.rate*c*e;this._flankAcc[r]>=1;){--this._flankAcc[r];let e=u.tStart+Math.random()*(u.tEnd-u.tStart);this._emitAtHull(t,n,i,e,u,u.alpha*(.4+.6*c),l)}}else this._flankAcc=[0,0];let d=Pp.side,f=Ip(d.rollMin,d.rollFull,Math.abs(r));if(f>0){let i=r>0?-1:1;for(this._sideAcc+=d.rate*f*(.6+.4*c)*e;this._sideAcc>=1;){--this._sideAcc;let e=d.tStart+Math.random()*(d.tEnd-d.tStart);this._emitAtHull(t,n,i,e,d,d.alpha*(.5+.5*f),l)}}else this._sideAcc=0;this._step(e),this._updateCollar(e,t,n,c)}_updateCollar(e,t,n,r){let i=Pp.collar,a=Pp.side,o=Ip(a.rollMin,a.rollFull,Math.abs(this._rollS)),s=this._rollS>0?-1:1,c=Math.cos(n),l=Math.sin(n),u=this._collarPos.array,d=this._collarAlpha.array,f={x:0,z:0};for(let e=0;e<this._pts.length;e++){let n=this._pts[e],a=i.base+i.speed*r;a+=i.bow*r*Ip(.35,0,n.t)*(n.side===0?0:1),a+=i.stern*(.35+.65*r)*Ip(.65,1,n.t)*(n.side===0?1.2:.8),n.side===s&&(a+=i.dip*o*Ip(.05,.3,n.t)*(1-Ip(.9,1,n.t))),a*=.88+.12*Math.sin(this._time*2.1+e*.9),a=Fp(a);let p=i.minWidth+i.width*a;(n.side!==0||n.t===0)&&(p+=i.bowWidth*r*Ip(.3,0,n.t));for(let r=0;r<2;r++){let o=r===0?-i.inset:p,s=n.lx+n.nx*o,m=n.lz+n.nz*o;f.x=t.x+s*c+m*l,f.z=t.z-s*l+m*c;let h=(e*2+r)*3;u[h]=f.x,u[h+1]=this.ocean.getHeightAt(f.x,f.z)+Pp.lift,u[h+2]=f.z,d[e*2+r]=a}}this._collarPos.needsUpdate=!0,this._collarAlpha.needsUpdate=!0,this._scroll+=(i.flow+i.flowSpeed*Math.max(0,this._fwd))*e,this.collarMaterial.uniforms.uScroll.value=this._scroll%1e3}_step(e){let t=this._aPos.array,n=this._aParams.array,r=Math.exp(-1.5*e);for(let i=0;i<this._n;i++){if(this._life[i]<=0)continue;this._age[i]+=e;let a=this._age[i]/this._life[i];if(a>=1){this._life[i]=0,n[i*3]=0,n[i*3+2]=0;continue}this._x[i]+=this._vx[i]*e,this._z[i]+=this._vz[i]*e,this._vx[i]*=r,this._vz[i]*=r,this._rot[i]+=this._rotSpeed[i]*e;let o=1-(1-a)*(1-a),s=Ip(0,.08,a)*(1-a)**1.4;t[i*3]=this._x[i],t[i*3+1]=this.ocean.getHeightAt(this._x[i],this._z[i])+Pp.lift,t[i*3+2]=this._z[i],n[i*3]=this._size0[i]+(this._size1[i]-this._size0[i])*o,n[i*3+1]=this._rot[i],n[i*3+2]=this._peak[i]*s}this._aPos.needsUpdate=!0,this._aParams.needsUpdate=!0}get alive(){let e=0;for(let t=0;t<this._n;t++)this._life[t]>0&&e++;return e}dispose(){this.geometry.dispose(),this.material.dispose(),this.collarGeometry.dispose(),this.collarMaterial.dispose(),this._stripTexture!==this._texture&&this._stripTexture.dispose(),this._texture.dispose(),this.mesh.removeFromParent(),this.collarMesh.removeFromParent()}},Gp={length:6,beam:1.3,floorY:.4,sectionPower:.75},Kp=e=>.95+.65*(1-e)**2.2+.18*e**3,qp=e=>-.55+.5*(1-e)**2.5+.2*e**3,Jp=e=>Gp.beam*Math.sin(Math.PI*.88*e)**.65,Yp=e=>-Gp.length/2+e*Gp.length;function Xp(e,t){let n=Kp(e),r=n-qp(e),i=kt.clamp((n-t)/r,0,1),a=Math.asin(i**(1/Gp.sectionPower));return Jp(e)*Math.cos(a)}function Zp(e,t){let n=Kp(e),r=n-qp(e);return[Jp(e)*Math.cos(t),n-r*Math.sin(t)**+Gp.sectionPower,Yp(e)]}function Qp(e=28,t=16){let n=[],r=[],i=[];for(let i=0;i<=e;i++){let a=i/e;for(let e=0;e<=t;e++)n.push(...Zp(a,e/t*Math.PI)),r.push(a*2,e/t*2)}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,a=r+t+1;i.push(r,r+1,a,r+1,a+1,a)}let a=new kr;return a.setAttribute(`position`,new G(n,3)),a.setAttribute(`uv`,new G(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function $p(e=16){let t=new Ma;for(let n=0;n<=e;n++){let[r,i]=Zp(1,n/e*Math.PI);n===0?t.moveTo(r,i):t.lineTo(r,i)}t.closePath();let n=new wo(t),r=n.attributes.position,i=n.attributes.uv;for(let e=0;e<r.count;e++)i.setXY(e,r.getX(e)*.6,r.getY(e)*.6);return n.translate(0,0,Gp.length/2),n}function em(e=28){let t=[],n=[],r=[];for(let r=0;r<=e;r++){let i=r/e,a=Xp(i,Gp.floorY)*.985,o=Yp(i);t.push(-a,Gp.floorY,o,a,Gp.floorY,o),n.push(o*.7,-a,o*.7,a)}for(let t=0;t<e;t++){let e=t*2;r.push(e,e+2,e+1,e+2,e+3,e+1)}let i=new kr;return i.setAttribute(`position`,new G(t,3)),i.setAttribute(`uv`,new G(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function tm(){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=[`#7a5636`,`#8a6340`,`#6d4a2d`,`#93693f`];for(let e=0;e<4;e++){n.fillStyle=r[e%r.length],n.fillRect(0,e*64,256,64);for(let t=0;t<26;t++){let t=e*64+Math.random()*64;n.strokeStyle=`rgba(30, 18, 8, ${.08+Math.random()*.16})`,n.lineWidth=.6+Math.random()*1.2,n.beginPath(),n.moveTo(0,t),n.bezierCurveTo(76.8,t+(Math.random()-.5)*4,179.2,t+(Math.random()-.5)*4,256,t),n.stroke()}n.fillStyle=`rgba(15, 8, 3, 0.85)`,n.fillRect(0,e*64,256,2.5),n.fillRect(Math.random()*256,e*64,2,64)}let i=new Ji(t);return i.wrapS=i.wrapT=e,i.colorSpace=ze,i}function nm(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#d8c9a3`,t.fillRect(0,0,256,256),t.strokeStyle=`rgba(90, 70, 40, 0.07)`,t.lineWidth=1;for(let e=0;e<256;e+=3)t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();t.strokeStyle=`rgba(70, 50, 25, 0.45)`,t.setLineDash([5,4]);for(let e=64;e<256;e+=64)t.beginPath(),t.moveTo(e,0),t.lineTo(e,256),t.stroke();for(let e of[{x:30,y:40,w:56,h:46,c:`#bfa679`},{x:150,y:120,w:62,h:52,c:`#a8916a`},{x:72,y:170,w:44,h:50,c:`#c9b48a`}])t.setLineDash([]),t.fillStyle=e.c,t.fillRect(e.x,e.y,e.w,e.h),t.setLineDash([4,3]),t.strokeStyle=`rgba(60, 40, 20, 0.7)`,t.strokeRect(e.x+3,e.y+3,e.w-6,e.h-6);t.setLineDash([]);let n=t.createLinearGradient(0,179.2,0,256);n.addColorStop(0,`rgba(90, 65, 35, 0)`),n.addColorStop(1,`rgba(90, 65, 35, 0.35)`),t.fillStyle=n,t.fillRect(0,179.2,256,76.8);let r=new Ji(e);return r.colorSpace=ze,r}function rm(e,t,n,r=.02){let i=new V().subVectors(t,e),a=new K(new q(r,r,i.length(),5),n);return a.position.copy(e).addScaledVector(i,.5),a.quaternion.setFromUnitVectors(new V(0,1,0),i.normalize()),a}var im=class e{constructor({position:t=new V(0,0,0),speed:n=12,turnSpeed:r=1.6,input:i=null,ocean:a=null,foamTexture:o=null}={}){this.speed=n,this.turnSpeed=r,this.input=i,this.ocean=a,this.mesh=new U,this.mesh.position.copy(t),this.boat=e.createBoatMesh(),this.boat.position.y=-this.mesh.position.y,this.mesh.add(this.boat),this._level=0,this._forward=new V,this.body=a?new Np({ocean:a}):null,this.foam=a?new Wp({ocean:a,textureUrl:o,hullHalfWidth:e=>Xp(e,0),hullLength:Gp.length}):null}static createBoatMesh(){let e=new U,t=tm(),n=nm(),r=new zo({map:t,roughness:.92,side:2}),i=new zo({color:4861722,roughness:.9}),a=new zo({color:9071173,roughness:.9}),o=new zo({color:11901803,roughness:1});e.add(new K(Qp(),r)),e.add(new K($p(),r)),e.add(new K(em(),r));let s=[];for(let e=0;e<=28;e++){let t=e/28;s.push(new V(Jp(t),Kp(t),Yp(t)))}s.push(new V(0,Kp(1)+.03,Gp.length/2));for(let e=28;e>=1;e--){let t=e/28;s.push(new V(-Jp(t),Kp(t),Yp(t)))}let c=new da(s,!0,`centripetal`);e.add(new K(new Oo(c,140,.065,6,!0),i));for(let t of[.42,.72]){let n=.85,r=new K(new Qi(Xp(t,n)*2*.97,.07,.3),a);r.position.set(0,n,Yp(t)),e.add(r)}let l=-1.3,u=Gp.floorY+4.8,d=new K(new q(.05,.085,4.8,8),i);d.position.set(0,Gp.floorY+2.4,l),e.add(d);let f=4.55,p=new K(new q(.04,.045,3.5,6),i);p.rotation.z=Math.PI/2+.04,p.position.set(0,f,l),e.add(p);let m=new Ma;m.moveTo(0,0),m.lineTo(.7,-.08),m.lineTo(0,-.28),m.closePath();let h=new K(new wo(m),new zo({color:10894639,roughness:.9,side:2}));h.position.set(0,u-.05,l),h.rotation.y=Math.PI/2,e.add(h);let g=3.1,_=2.6,v=new So(g,_,14,10),y=v.attributes.position;for(let e=0;e<y.count;e++){let t=y.getX(e)/(g/2),n=(y.getY(e)+_/2)/_;y.setZ(e,-.45*(1-t*t)*Math.sin(Math.PI*n)**.8)}v.computeVertexNormals();let b=new K(v,new zo({map:n,roughness:.95,side:2,emissive:16777215,emissiveMap:n,emissiveIntensity:.3}));b.position.set(0,f-_/2,-1.2),e.add(b);let x=(l+Gp.length/2)/Gp.length;e.add(rm(new V(0,u-.05,l),new V(0,Kp(0),Yp(0)),o)),e.add(rm(new V(0,u-.05,l),new V(0,Kp(1),Yp(1)),o));for(let t of[-1,1])e.add(rm(new V(0,3.4,l),new V(t*Jp(x)*.97,Kp(x),l),o));let S=new K(new Qi(.05,1.3,.55),i);S.position.set(0,.5,Gp.length/2+.28),e.add(S);let C=new K(new Qi(.07,.07,1.5),i);C.position.set(0,Kp(1)+.08,2.3),C.rotation.x=-.05,e.add(C);let w=new K(new q(.03,.03,.4,6),i);w.position.set(0,Kp(0)+.15,Yp(0)+.05),e.add(w);let T=new K(new Qi(.16,.2,.16),new zo({color:16761963,emissive:16751150,emissiveIntensity:1.4,roughness:.6}));T.position.set(0,Kp(0)+.45,Yp(0)+.05),e.add(T);let E=new K(new xo([[0,0],[.2,0],[.26,.12],[.29,.3],[.26,.48],[.2,.6],[0,.6]].map(([e,t])=>new B(e,t)),14),new zo({color:7031339,roughness:.9}));E.position.set(-.55,Gp.floorY,1.9),e.add(E);let D=new zo({color:2829099,roughness:.6,metalness:.5});for(let t of[.15,.45]){let n=new K(new Do(.268,.018,6,16),D);n.rotation.x=Math.PI/2,n.position.set(-.55,Gp.floorY+t,1.9),e.add(n)}let ee=new K(new Qi(.5,.45,.5),a);return ee.position.set(.55,Gp.floorY+.225,2.2),ee.rotation.y=.4,e.add(ee),e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e}update(e){let t=0;if(this.input){t=this.input.getTurnAxis(),t!==0&&(this.mesh.rotation.y+=t*this.turnSpeed*e);let n=Math.max(0,this.input.getMoveAxis());n!==0&&(this._forward.set(0,0,-1).applyQuaternion(this.mesh.quaternion).multiplyScalar(n*this.speed*e),this.mesh.position.add(this._forward))}this._updateBuoyancy(e,t)}float(e){this._updateBuoyancy(e,0)}_updateBuoyancy(e,t){if(this.body){let{x:n,z:r}=this.mesh.position,{level:i,pitch:a,roll:o}=this.body.update(e,n,r,this.mesh.rotation.y,t);this._level=i,this.boat.rotation.x=a,this.boat.rotation.z=o,this.boat.position.y=i-this.mesh.position.y,this.foam?.update(e,this.mesh.position,this.mesh.rotation.y,o);return}let n=1-Math.exp(-5*e),r=0,i=0,a=0;if(this.ocean){let{x:e,z:t}=this.mesh.position,n=this.mesh.rotation.y,o=-Math.sin(n),s=-Math.cos(n),c=Math.cos(n),l=-Math.sin(n),u=2.4,d=1.1,f=(e,t)=>this.ocean.getHeightAt(e,t),p=f(e+o*u,t+s*u),m=f(e-o*u,t-s*u),h=f(e+c*d,t+l*d),g=f(e-c*d,t-l*d);r=(f(e,t)+p+m+h+g)/5,i=Math.atan2(p-m,u*2),a=Math.atan2(h-g,d*2)}a-=t*.06,this._level+=(r-this._level)*n,this.boat.rotation.x+=(i-this.boat.rotation.x)*n,this.boat.rotation.z+=(a-this.boat.rotation.z)*n,this.boat.position.y=this._level-this.mesh.position.y,this.foam?.update(e,this.mesh.position,this.mesh.rotation.y,this.boat.rotation.z)}addTo(e){e.add(this.mesh),this.foam?.addTo(e)}dispose(){this.foam?.dispose(),this.boat.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.emissiveMap?.dispose(),e.material.dispose())})}},am=class{constructor({radius:e=5.2,height:t=1,color:n=16756782,smoothing:r=10}={}){this.radius=e,this.height=t,this.smoothing=r;let i=new Ma;i.moveTo(0,1.4),i.lineTo(.8,.2),i.lineTo(.3,.2),i.lineTo(.3,-1),i.lineTo(-.3,-1),i.lineTo(-.3,.2),i.lineTo(-.8,.2),i.closePath();let a=new _o(i,{depth:.2,bevelEnabled:!1});a.rotateX(-Math.PI/2),this.material=new ai({color:n,depthTest:!1,transparent:!0}),this.arrow=new K(a,this.material),this.arrow.renderOrder=10,this.arrow.scale.setScalar(1.3),this.mesh=new U,this.mesh.add(this.arrow),this.mesh.visible=!1}addTo(e){e.add(this.mesh)}update(e,t,n){if(!n){this.mesh.visible=!1;return}this.mesh.visible=!0;let r=Math.atan2(-(n.x-t.x),-(n.z-t.z))-this.mesh.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),this.mesh.rotation.y+=r*md(this.smoothing,e);let i=this.mesh.rotation.y;this.mesh.position.set(t.x-Math.sin(i)*this.radius,t.y+this.height,t.z-Math.cos(i)*this.radius)}dispose(){this.arrow.geometry.dispose(),this.material.dispose()}},om=.95,sm=.27,cm=.58,lm=.42,um=.4,dm=6,fm=.3,pm=(e,t,n)=>new V(e,t,n),mm=(e,t,n,r,i,a=0)=>({grip:pm(...e),dir:pm(...t).normalize(),lean:n,rW:r,lW:i,bend:a}),hm=[.57,.58,-.45],gm=[0,.2,-.98],_m={stowed:mm(hm,gm,0,0,0),reach:mm(hm,gm,1,1,0),ready:mm([.1,1.12,-.42],[0,.55,-.83],.08,1,1,.05),windup:mm([.16,1.45,-.12],[0,.78,.62],-.12,1,1,.1),swing:mm([.1,1.28,-.5],[0,.38,-.92],.28,1,1,.25),follow:mm([.1,1.15,-.5],[0,.08,-1],.2,1,1,.1),wait:mm([.1,1.12,-.45],[0,.18,-.98],.1,1,1,.08),reel:mm([.1,1.15,-.45],[0,.42,-.9],.15,1,1,.1),lift:mm([.12,1.4,-.3],[0,.85,-.53],-.05,1,1,.15)},vm=new V,ym=new V,bm=new V,xm=new V(0,1,0),Sm=new V(0,0,-1),Cm=class{constructor({position:e=new V(.3,.4,.75),yaw:t=-Math.PI/2}={}){this.group=new U,this.group.position.copy(e),this.group.rotation.y=t,this.mode=`stowed`,this._seq=[],this._seqStep=null,this._seqTimer=0,this._jerk=0,this._rate=8,this._released=!1,this._time=0,this._charge=0,this._tension=0,this._crank=!1,this._crankAngle=0,this.cur={grip:_m.stowed.grip.clone(),dir:_m.stowed.dir.clone(),lean:0,rW:0,lW:0,bend:0},this._materials=[],this._build(),this.update(.016,0)}_mat(e,t={}){let n=new zo({color:e,roughness:.9,...t});return this._materials.push(n),n}_mesh(e,t,n,r=0,i=0,a=0){let o=new K(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o}_build(){let e=this._mat(`#3b5f8a`),t=this._mat(`#33527a`),n=this._mat(`#2a2a32`),r=this._mat(`#e5b98f`);for(let e of[-.12,.12])this._mesh(new Qi(.2,.9,.22),n,this.group,e,.45,0);this.torso=new U,this.torso.position.y=om,this.group.add(this.torso),this._mesh(new Qi(.54,.64,.3),e,this.torso,0,.32,0),this._mesh(new Qi(.56,.08,.32),n,this.torso,0,.03,0),this._mesh(new Eo(.17,14,10),r,this.torso,0,.82,0),this._mesh(new q(.29,.29,.035,16),n,this.torso,0,.95,0),this._mesh(new ea(.18,.34,12),n,this.torso,0,1.13,0),this._arms=[1,-1].map(e=>({side:e,upper:this._mesh(new q(.06,.055,1,8),t,this.group),fore:this._mesh(new q(.05,.045,1,8),t,this.group),hand:this._mesh(new Eo(.06,10,8),r,this.group)})),this._buildRod()}_buildRod(){let e=this._mat(`#3a2a1c`),t=this._mat(`#8a7650`),n=this._mat(`#a8a8a6`,{metalness:.6,roughness:.4});this.rod=new U,this.group.add(this.rod);let r=new q(.028,.026,.6,8);r.rotateX(-Math.PI/2),this._mesh(r,e,this.rod,0,0,.30000000000000004/2);let i=new q(.06,.06,.05,12);i.rotateZ(Math.PI/2),this._mesh(i,n,this.rod,0,-.08,-.05),this._mesh(new Qi(.018,.05,.018),n,this.rod,.04,-.08,-.05),this._rodSegs=[];let a=this.rod;for(let e=0;e<dm;e++){let n=new U;n.position.z=e===0?-.15:-.3;let r=kt.lerp(.024,.008,e/dm),i=new q(kt.lerp(.024,.008,(e+1)/dm),r,fm,6);i.rotateX(-Math.PI/2),i.translate(0,0,-.3/2),this._mesh(i,t,n),a.add(n),this._rodSegs.push(n),a=n}this.rodTip=new Dn,this.rodTip.position.z=-.3,a.add(this.rodTip)}pickUp(){this._seq=[{mode:`reach`,dur:.6,rate:9},{mode:`ready`,dur:.8,rate:6}]}putAway(){this._seq=[{mode:`reach`,dur:.8,rate:5},{mode:`stowed`,dur:.7,rate:8}]}setMode(e,t=6){this._seq=[],this._seqStep=null,this.mode=e,this._rate=t}setCharge(e){this.mode!==`charge`&&(this._seq=[],this._seqStep=null,this.mode=`charge`,this._rate=10),this._charge=kt.clamp(e,0,1)}cast(){this._released=!1,this._seq=[{mode:`windup`,dur:.12,rate:14},{mode:`swing`,dur:.14,rate:22},{mode:`swing`,dur:.01,rate:22,onEnter:()=>this._released=!0},{mode:`follow`,dur:.55,rate:7},{mode:`wait`,dur:.2,rate:5}]}consumeRelease(){let e=this._released;return this._released=!1,e}setTension(e){this._tension=kt.clamp(e,0,1)}setCrank(e){this._crank=e}jerk(){this._jerk=1}get isReady(){return this._seq.length===0&&this.mode===`ready`}get isStowed(){return this._seq.length===0&&this.mode===`stowed`}get busy(){return this._seq.length>0}_targetPose(){if(this.mode===`charge`){let e=_m.ready,t=_m.windup,n=this._charge,r=n>.95?Math.sin(this._time*55)*.02:0;return{grip:vm.copy(e.grip).lerp(t.grip,n),dir:ym.copy(e.dir).lerp(t.dir,n).normalize(),lean:kt.lerp(e.lean,t.lean,n)+r,rW:1,lW:1,bend:kt.lerp(e.bend,t.bend,n)}}return _m[this.mode]??_m.ready}update(e,t=this._time+e){if(this._time=t,this._seq.length>0){let t=this._seq[0];this._seqStep!==t&&(this._seqStep=t,this._seqTimer=0,this.mode=t.mode,this._rate=t.rate,t.onEnter?.()),this._seqTimer+=e,this._seqTimer>=t.dur&&(this._seq.shift(),this._seqStep=null)}let n=this._targetPose(),r=1-Math.exp(-this._rate*e),i=this.cur;i.grip.lerp(n.grip,r),i.dir.lerp(n.dir,r).normalize(),i.lean+=(n.lean-i.lean)*r,i.rW+=(n.rW-i.rW)*r,i.lW+=(n.lW-i.lW)*r,i.bend+=(n.bend-i.bend)*r,this._jerk>0&&(this._jerk=Math.max(0,this._jerk-e*4));let a=this.mode===`reel`?this._tension:0,o=a>.55?Math.sin(t*38)*.008*(a-.4):0;this.rod.position.copy(i.grip),this.rod.position.y+=o,this.rod.quaternion.setFromUnitVectors(Sm,i.dir);let s=i.bend+a*.55+this._jerk*.5;for(let e of this._rodSegs)e.rotation.x=-s/dm;this.torso.rotation.x=-i.lean;let c=Math.cos(i.lean),l=Math.sin(i.lean),u=om+cm*c,d=-.58*l,f=bm.copy(i.grip),p=null;this._crank&&this.mode===`reel`&&(this._crankAngle+=e*11,p=[Math.cos(this._crankAngle)*.07,Math.sin(this._crankAngle)*.07]);for(let e of this._arms){let t=e.side*sm,n=vm.set(t,u,d),r=ym.set(t+e.side*.05,u-.66,d+.04),a=e.side===1?f.clone():f.clone().addScaledVector(i.dir,-.28);e.side===1&&p&&(a.addScaledVector(i.dir,-.05),a.x+=p[0],a.y+=p[1]);let o=e.side===1?i.rW:i.lW,s=r.clone().lerp(a,kt.clamp(o,0,1));this._solveArm(e,n.clone(),s)}}_solveArm(e,t,n){let r=n.clone().sub(t),i=Math.min(r.length(),.8180000000000001),a=r.normalize(),o=t.clone().addScaledVector(a,i),s=(lm*lm-um*um+i*i)/(2*i||1),c=Math.sqrt(Math.max(lm*lm-s*s,0)),l=pm(e.side*.6,-.7,.25);l.addScaledVector(a,-l.dot(a)).normalize();let u=t.clone().addScaledVector(a,s).addScaledVector(l,c);this._placeLimb(e.upper,t,u),this._placeLimb(e.fore,u,o),e.hand.position.copy(o)}_placeLimb(e,t,n){let r=vm.copy(n).sub(t),i=r.length()||1e-4;e.position.copy(t).addScaledVector(r,.5),e.scale.set(1,i,1),e.quaternion.setFromUnitVectors(xm,r.divideScalar(i))}getRodTip(e=new V){return this.group.updateWorldMatrix(!0,!0),this.rodTip.getWorldPosition(e)}dispose(){this.group.traverse(e=>e.geometry?.dispose());for(let e of this._materials)e.dispose();this.group.removeFromParent()}},wm=class{constructor({position:e=new V(-.42,.4,-.2),yaw:t=0}={}){this.group=new U,this.group.position.copy(e),this.group.rotation.y=t,this.group.visible=!1,this._materials=[],this._build()}_mat(e,t={}){let n=new zo({color:e,roughness:.9,...t});return this._materials.push(n),n}_mesh(e,t,n,r=0,i=0,a=0){let o=new K(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o}_build(){let e=this._mat(`#c2961f`),t=this._mat(`#6e6455`),n=this._mat(`#2a2a32`),r=this._mat(`#d9a67f`),i=this._mat(`#e9e6df`),a=this._mat(`#1d2a3a`);for(let e of[-.1,.1])this._mesh(new Qi(.17,.17,.5),n,this.group,e,.5,-.22),this._mesh(new Qi(.16,.5,.16),n,this.group,e,.25,-.5);this.torso=new U,this.torso.position.set(0,.55,.05),this.group.add(this.torso),this._mesh(new Qi(.46,.56,.3),e,this.torso,0,.28,0),this._mesh(new Qi(.54,.16,.38),t,this.torso,0,.55,.02),this._mesh(new Qi(.4,.3,.08),t,this.torso,0,.32,.18);for(let t of[-1,1]){let n=this._mesh(new Qi(.11,.1,.45),e,this.torso,t*.28,.1,-.2);n.rotation.x=.35,this._mesh(new Eo(.055,8,6),r,this.torso,t*.28,-.02,-.42)}this.head=new U,this.head.position.set(0,.7,0),this.torso.add(this.head),this._mesh(new Eo(.16,14,10),r,this.head,0,.06,0),this._mesh(new Eo(.15,12,8),i,this.head,0,-.05,-.06).scale.set(1,1.1,.85),this._mesh(new q(.17,.18,.1,14),a,this.head,0,.2,0),this._mesh(new Qi(.22,.02,.12),a,this.head,0,.17,-.16)}setVisible(e){this.group.visible=e}update(e,t=0){if(!this.group.visible)return;let n=Math.sin(t*1.3);this.torso.scale.y=1+n*.012,this.torso.rotation.x=.08+Math.sin(t*.5)*.02,this.head.rotation.y=Math.sin(t*.35)*.25,this.head.rotation.x=.1+Math.sin(t*.9)*.03}dispose(){this.group.traverse(e=>e.geometry?.dispose());for(let e of this._materials)e.dispose();this.group.removeFromParent()}},Tm=24,Em=6,Dm=class{constructor({ocean:e=null}={}){this.ocean=e,this.group=new U,this.group.visible=!1,this.state=`hidden`,this.floatPos=new V,this.sag=.3,this._from=new V,this._target=new V,this._flightT=0,this._flightDur=1,this._landed=!1,this._submerge=0,this._kick=0,this._biting=!1,this._time=0,this._buildBobber(),this._buildLine(),this._buildRipples(),this._buildFish()}_buildBobber(){this.bobber=new U;let e=new zo({color:14039594,roughness:.5}),t=new zo({color:15921126,roughness:.5}),n=new K(new Eo(.17,14,10,0,Math.PI*2,0,Math.PI/2),e),r=new K(new Eo(.17,14,10,0,Math.PI*2,Math.PI/2,Math.PI/2),t),i=new K(new q(.012,.012,.3,5),t);i.position.y=.3,this.bobber.add(n,r,i),this.bobber.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.group.add(this.bobber)}_buildLine(){this._linePositions=new Float32Array(72);let e=new kr;e.setAttribute(`position`,new hr(this._linePositions,3)),this.line=new Gi(e,new Li({color:15856104,transparent:!0,opacity:.85})),this.line.frustumCulled=!1,this.group.add(this.line)}_buildRipples(){let e=new Co(.3,.4,36);e.rotateX(-Math.PI/2),this._ripples=[];for(let t=0;t<Em;t++){let t=new K(e,new ai({color:15267058,transparent:!0,opacity:0,depthWrite:!1}));t.visible=!1,t.renderOrder=4,this.group.add(t),this._ripples.push({mesh:t,age:0,life:1.5,active:!1,size:1})}this._rippleIndex=0}_buildFish(){this.fish=new U,this._fishMat=new zo({color:12175313,roughness:.35,metalness:.3});let e=new K(new Eo(.5,14,10),this._fishMat);e.scale.set(1,.34,.26);let t=new K(new ea(.22,.4,4),this._fishMat);t.rotation.z=Math.PI/2,t.position.x=-.62,this.fish.add(e,t),this.fish.visible=!1,this.fish.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.group.add(this.fish),this._catch=null}launch(e,t,n){this._from.copy(e),this._target.copy(t),this._flightT=0,this._flightDur=Math.max(n,.2),this._landed=!1,this._submerge=0,this._biting=!1,this._kick=0,this.sag=.15,this.state=`flight`,this.group.visible=!0,this.floatPos.copy(e)}consumeLanded(){let e=this._landed;return this._landed=!1,e}setFloatPosition(e,t){this.floatPos.x=e,this.floatPos.z=t}setSubmerge(e){this._submerge=e}setSlack(e){this.sag=kt.lerp(.05,1.6,kt.clamp(e,0,1))}nibble(){this._kick=.22,this.ripple(this.floatPos.x,this.floatPos.z,.6)}bite(){this._biting=!0,this.ripple(this.floatPos.x,this.floatPos.z,1.2)}endBite(){this._biting=!1}ripple(e,t,n=1){let r=this._ripples[this._rippleIndex++%Em];r.active=!0,r.age=0,r.size=n,r.mesh.visible=!0,r.mesh.position.set(e,this._waterHeight(e,t)+.12,t)}playCatch(e,t=12175313){this._fishMat.color.setHex(t),this._catch={from:this.floatPos.clone(),to:e.clone(),t:0,dur:.9},this.fish.visible=!0,this.bobber.visible=!1,this.line.visible=!1}hide(){this.state=`hidden`,this.group.visible=!1,this._catch=null,this.fish.visible=!1,this.bobber.visible=!0,this.line.visible=!0,this._biting=!1;for(let e of this._ripples)e.active=!1,e.mesh.visible=!1}_waterHeight(e,t){return this.ocean?this.ocean.getHeightAt(e,t):0}update(e,t,n){if(this._time=t,this.state!==`hidden`||this._catch){if(this.state===`flight`){this._flightT+=e/this._flightDur;let t=Math.min(this._flightT,1),n=Math.sin(Math.PI*t)*(2.5+this._from.distanceTo(this._target)*.12);this.floatPos.lerpVectors(this._from,this._target,t),this.floatPos.y=kt.lerp(this._from.y,this._waterHeight(this._target.x,this._target.z),t)+n,this.bobber.position.copy(this.floatPos),t>=1&&(this.state=`floating`,this._landed=!0,this.ripple(this._target.x,this._target.z,1.5))}if(this.state===`floating`){this._kick*=Math.exp(-4*e);let n=this._kick+this._submerge*.3;this._biting&&(n+=.3+Math.sin(t*22)*.1);let r=Math.sin(t*2.1+this.floatPos.x)*.035;this.floatPos.y=this._waterHeight(this.floatPos.x,this.floatPos.z)+.05+r-n,this.bobber.position.copy(this.floatPos),this.bobber.rotation.z=Math.sin(t*1.7)*.12+(this._biting?Math.sin(t*30)*.2:0)}n&&this._updateLine(n),this._updateRipples(e),this._updateCatch(e)}}_updateLine(e){let t=this.floatPos,n=this.state===`flight`?.15:this.sag,r=e.distanceTo(t),i=n*Math.min(r,20)*.12;for(let n=0;n<Tm;n++){let r=n/23,a=n*3;this._linePositions[a]=kt.lerp(e.x,t.x,r),this._linePositions[a+1]=kt.lerp(e.y,t.y+.2,r)-i*4*r*(1-r),this._linePositions[a+2]=kt.lerp(e.z,t.z,r)}this.line.geometry.attributes.position.needsUpdate=!0}_updateRipples(e){for(let t of this._ripples){if(!t.active)continue;t.age+=e;let n=t.age/t.life;if(n>=1){t.active=!1,t.mesh.visible=!1;continue}t.mesh.scale.setScalar((1+n*5)*t.size),t.mesh.material.opacity=(1-n)*.55}}_updateCatch(e){let t=this._catch;if(!t)return;t.t+=e/t.dur;let n=Math.min(t.t,1);this.fish.position.lerpVectors(t.from,t.to,n),this.fish.position.y+=Math.sin(Math.PI*n)*2.2,this.fish.rotation.z=Math.sin(n*24)*.5,this.fish.rotation.y=Math.atan2(-(t.to.z-t.from.z),t.to.x-t.from.x),n>=1&&(this._catch=null,this.fish.visible=!1)}addTo(e){e.add(this.group)}dispose(){this.group.traverse(e=>{e.geometry?.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of t)e.dispose()}),this.group.removeFromParent()}},Om={achado:{label:`Achado`,weight:4,index:0},comum:{label:`Comum`,weight:60,index:1},incomum:{label:`Incomum`,weight:26,index:2},raro:{label:`Raro`,weight:10,index:3},lendario:{label:`Lendário`,weight:3,index:4}},km=e=>e,Am=[{id:`sardinha`,name:`Sardinha`,tier:`comum`,kg:[.1,.4],strength:.7,spots:[`primeira-boia`],color:12899292,art:km({h:11,length:118,tail:`fork`,dorsal:`single`,pattern:`horizontal`,base:`#7f98a8`,belly:`#eef0e6`,accent:`#2f4a5e`}),lore:`Prata miúda. Seu Anselmo diz que dá pra ler a maré pela pressa dela.`},{id:`tainha`,name:`Tainha`,tier:`comum`,kg:[.8,2.2],strength:.9,spots:[`primeira-boia`],color:11451844,art:km({h:15,length:134,tail:`fork`,dorsal:`double`,pattern:`horizontal`,base:`#8ea0a4`,belly:`#efece0`,accent:`#44585c`}),lore:`Pulava no cais de manhã, antes. Hoje só em quem sabe esperar.`},{id:`pescada`,name:`Pescada-amarela`,tier:`comum`,kg:[1,3],strength:.9,weight:.8,spots:[`primeira-boia`],color:14271098,art:km({h:16,length:138,tail:`round`,dorsal:`long`,pattern:`none`,base:`#d6b95e`,belly:`#f3ecd2`,accent:`#8a6a22`}),lore:`Dourada de barriga cheia. Dona Iracema fazia caldo com ela aos domingos.`},{id:`corvina`,name:`Corvina`,tier:`comum`,kg:[1.5,4],strength:1,weight:.8,spots:[`primeira-boia`],color:10134696,art:km({h:19,length:140,tail:`round`,dorsal:`long`,pattern:`scales`,base:`#8a949a`,belly:`#e9e6dc`,accent:`#3d474d`}),lore:`Ronca quando é tirada da água, como se reclamasse do incômodo.`},{id:`robalo`,name:`Robalo`,tier:`incomum`,kg:[1.5,4.5],strength:1.1,spots:[`primeira-boia`],color:9414304,art:km({h:19,length:148,tail:`fork`,dorsal:`double`,pattern:`horizontal`,base:`#7d9a8e`,belly:`#ece9d8`,accent:`#2c4a40`}),lore:`Desconfiado e teimoso. O pai dizia que robalo é peixe que escolhe quem pega.`},{id:`cavala`,name:`Cavala`,tier:`incomum`,kg:[1.5,4],strength:1.15,spots:[`primeira-boia`],color:6130336,art:km({h:16,length:150,tail:`lunate`,dorsal:`double`,pattern:`vertical`,base:`#4f86a0`,belly:`#e9efe9`,accent:`#1d3f56`}),lore:`Rápida e de rabo afiado. Briga como quem tem pressa de voltar pro fundo.`},{id:`garoupa`,name:`Garoupa`,tier:`incomum`,kg:[3,9],strength:1.25,weight:.8,spots:[`primeira-boia`],color:9075290,art:km({h:26,length:140,tail:`round`,dorsal:`long`,pattern:`spots`,base:`#8f7b58`,belly:`#e6dcc0`,accent:`#4a3a22`}),lore:`Mora no escuro das pedras. Quem pega uma, conta por anos.`},{id:`dourado`,name:`Dourado`,tier:`raro`,kg:[3,8],strength:1.3,spots:[`primeira-boia`],color:14726972,art:km({h:22,length:150,tail:`lunate`,dorsal:`sail`,pattern:`none`,base:`#d8a82c`,belly:`#f4e7b0`,accent:`#7a5410`}),lore:`Brilha como moeda e foge como dívida. O avô só tinha pescado dois.`},{id:`atum`,name:`Atum`,tier:`raro`,kg:[12,35],strength:1.6,weight:.8,spots:[`primeira-boia`],color:5205903,art:km({h:27,length:156,tail:`lunate`,dorsal:`double`,pattern:`none`,base:`#34506e`,belly:`#dfe4e6`,accent:`#16273a`}),lore:`Uma força que não é de peixe de porto. Parece que veio de outro mar.`},{id:`dourado-velho`,name:`Dourado Velho`,tier:`lendario`,kg:[18,30],strength:2,spots:[`ilha-lanterna`],color:15777856,art:km({h:28,length:160,tail:`lunate`,dorsal:`sail`,pattern:`scales`,base:`#e0aa24`,belly:`#f8ecb8`,accent:`#6a4608`,halo:!0}),lore:`Dizem que é o mesmo que o avô quase pescou. Tem cicatriz de anzol antigo.`},{id:`lampreia-rainha`,name:`Lampreia-Rainha`,tier:`lendario`,kg:[6,12],strength:2.1,spots:[`ilha-lanterna`],color:8048832,art:km({h:11,length:166,tail:`round`,dorsal:`long`,pattern:`spots`,base:`#5fb8a8`,belly:`#e0f2e8`,accent:`#1d5a52`,halo:!0}),lore:`Acende por dentro, igual à lanterna da ilha. Ninguém explica.`},{id:`baleia-fantasma`,name:`Baleia-Fantasma`,tier:`lendario`,kg:[400,900],strength:2.6,weight:.4,spots:[`ilha-lanterna`],color:13621480,art:km({h:32,length:160,tail:`lunate`,dorsal:`single`,pattern:`horizontal`,base:`#b9c6dc`,belly:`#f3f5fa`,accent:`#4a5a7a`,halo:!0}),lore:`Mais lenda que peixe. Quem a vê, jura que ela olha de volta.`},{id:`bota-velha`,name:`Bota velha (nº 40)`,tier:`achado`,junk:!0,kg:[.4,.6],strength:.3,weight:.4,spots:[`primeira-boia`],color:5916214,art:{junk:`boot`},lore:`Seu Anselmo vai querer saber. Era número quarenta.`},{id:`remo-quebrado`,name:`Pedaço de remo`,tier:`achado`,junk:!0,kg:[1,2],strength:.3,weight:.4,spots:[`primeira-boia`],color:8018488,art:{junk:`oar`},lore:`Tem iniciais entalhadas, gastas demais pra ler.`},{id:`lata`,name:`Lata enferrujada`,tier:`achado`,junk:!0,kg:[.2,.4],strength:.2,weight:.4,spots:[`primeira-boia`],color:9067066,art:{junk:`can`},lore:`O mar devolve o que a gente joga fora. Educadamente.`},{id:`alga`,name:`Alga embolada`,tier:`achado`,junk:!0,kg:[.3,.8],strength:.2,weight:.4,spots:[`primeira-boia`],color:4876858,art:{junk:`weed`},lore:`Pesada de água e de nada.`}],jm=Object.fromEntries(Am.map(e=>[e.id,e])),Mm=e=>jm[e]??null,Nm=e=>Am.filter(t=>t.spots.includes(e)),Pm={intro:(e,t)=>t?{title:`Mais um treino`,text:`Não foi dessa vez, e tudo bem: ainda é só treino. Agora vou com uma dica de mestre. Respira fundo e vamos de novo.`}:{title:`Só um treino`,text:`Faz tempo que o porto não vê peixe. Isto aqui é só um treino, pra ver se eu ainda sei fazer o que sempre fiz: pescar. Nada se perde se eu errar, então sem pressa.`},firstCast:(e,t)=>t?`De novo, sem pressa. Segure ${e.fish()} para a força e solte para lançar: o amarelo já é suficiente.`:`Primeira pescaria! Segure ${e.fish()} para carregar a força (verde fraco, vermelho fortíssimo) e solte para lançar.`,qte:(e,t)=>({title:t?`O momento certo (de novo)`:`O momento certo`,text:t?`O peixe mordeu outra vez. O tempo para de novo no ponto perfeito: é só apertar ${e.fish()}. O que vem depois é onde a coisa pega, então guarde a atenção para lá.`:`O peixe mordeu! O ponteiro vermelho corre pela barra, e você aperta ${e.fish()} quando ele estiver na zona verde. Quanto mais perto do traço branco, melhor. Dessa vez o tempo parou no ponto perfeito. É só apertar.`,focus:`zone`}),reelIntro:(e,t)=>t?{title:`Dica de mestre`,text:`Meu pai dizia: não corra atrás do peixe, converse com ele. O ponteiro tem inércia, então NÃO espere ele chegar: dê toques curtos em ${e.fish()}, como quem puxa um fio. Segurar demais passa direto da zona; soltar demais afrouxa. Olhe para onde a zona VAI, não para onde ela está.`,focus:`zone`}:{title:`Recolhendo o peixe`,text:`Agora é cabo de guerra. SEGURE ${e.fish()} para puxar o ponteiro para a direita e SOLTE para ele voltar. Mantenha-o dentro da zona verde: dentro dela, o peixe vem para o barco (barra de baixo). A zona anda de um lado para o outro, e o peixe também puxa.`,focus:`zone`},reelDanger:(e,t)=>t?{title:`Dica de mestre`,text:`Respira. Quem se desespera, puxa demais. Deixe o ponteiro voltar sozinho e só então toque ${e.fish()} de novo. A linha aguenta um pouco de folga, mas não aguenta pânico.`,focus:`zone`}:{title:`Cuidado com a linha`,text:`Fora da zona a linha fica frouxa (a barra brilha em vermelho) e o peixe ganha terreno. Se passar tempo demais assim, a isca solta e ele leva. Volte para a zona com ${e.fish()}.`,focus:`zone`}},Fm=1.8,Im=.07,Lm=8,Rm=34,zm=[4,7],Bm=2.6,Vm={show:.6,read:1.8,hold:.3},Hm={zoneWidth:.3,speed:.95,maxPasses:3},Um={zoneHalf:.11,tutorialZoneHalf:.15,holdAccel:1.7,releaseAccel:1.7,damping:3,progressRate:.1,progressLoss:.04,slackLimit:1.5,resultTime:2.8,catchDelay:1.5},Wm=(e,t)=>e+Math.random()*(t-e),Gm=e=>Math.min(Math.max(e,0),1),Km=class{constructor({input:e,sailor:t,rig:n,ui:r,ocean:i=null,boat:a,keys:o=null,tutorial:s=null,spotId:c=`primeira-boia`,onCatch:l=null,audio:u=null}){this.audio=u,this.onCatch=l,this._exitAfterResult=!1,this._pendingResult=null,this.keys=o??{fish:()=>`G`,stow:()=>`Q`},this.tutorial=s,this.spotId=c,this._pause=null,this._timeScale=1,this._tutorialRun=!1,this._retry=!1,this._introShown=!1,this.input=e,this.sailor=t,this.rig=n,this.ui=r,this.ocean=i,this.boat=a,this.phase=`off`,this.focusDistance=6,this._tmpTip=new V,this._tmpTarget=new V,this._dir=new V(1,0,0),this._timer=0,this._power=0,this._castDistance=Lm,this._reel=null,this._qte=null,this._fish=Mm(`sardinha`),this.lastCatch=null,this.stats={caught:0,lost:0,junk:0}}get active(){return this.phase!==`off`}start(){this.active||(this.input.reset(),this.sailor.pickUp(),this.ui.setHint(``),this.focusDistance=6,this._tutorialRun=this.tutorial?.pending()??!1,this._retry=this._tutorialRun&&(this.tutorial?.attempts?.()??0)>0,this._introShown=!1,this._timeScale=1,this._setPhase(`pickup`))}_setPhase(e){this.phase=e,this._timer=0,this.audio?.fishingPhase(e)}_boatDirection(){let e=this.boat.rotation.y;return this._dir.set(Math.cos(e),0,-Math.sin(e))}_pointAt(e,t=0,n=this._tmpTarget){let r=this.boat.position;return n.set(r.x+this._dir.x*e-this._dir.z*t,0,r.z+this._dir.z*e+this._dir.x*t),n}_pickFish(e){if(this._tutorialRun)return Mm(`tainha`);let t=Nm(this.spotId),n=t.map(t=>{let n=Om[t.tier];return Math.max(.05,n.weight*(t.weight??1)*(1+(n.index-1.5)*(e-.5)*.9))}),r=Math.random()*n.reduce((e,t)=>e+t,0);for(let e=0;e<t.length;e++)if(r-=n[e],r<=0)return t[e];return t[0]}_pauseWith(e,t,{hold:n=!1}={}){let r=Pm[e](this.keys,this._retry);this._pause={onResume:t,hold:n,shown:0,armed:!1,heldFor:0},this.ui.showTutorial({...r,key:this.keys.fish(),hold:n}),this.input.consumeFishPress(),this.input.consumeFishRelease()}_updatePause(e){let t=this._pause;if(t.hold){this.input.consumeFishPress(),this.input.consumeFishRelease(),t.shown+=e;let n=this.input.fishHeld;if(!t.armed){if(!n&&t.shown>=Vm.show||t.shown>=Vm.read)t.armed=!0;else return}if(t.heldFor=n?t.heldFor+e:0,t.heldFor<Vm.hold)return}else if(this.input.consumeFishRelease(),!this.input.consumeFishPress())return;let{onResume:n}=t;this._pause=null,this.ui.hideTutorial(),n?.()}_readyOrIntro(){this._tutorialRun&&!this._introShown?(this._introShown=!0,this.ui.hideResult(),this._pauseWith(`intro`,()=>this._toReady())):this._toReady()}_toReady(){this.rig.hide(),this.ui.hideGauge(),this.ui.hidePower(),this.ui.hideResult(),this.sailor.setMode(`ready`),this.sailor.setCrank(!1),this.sailor.setTension(0),this.input.consumeFishPress(),this.input.consumeFishRelease(),this.focusDistance=6,this.ui.setHint(this._tutorialRun?Pm.firstCast(this.keys,this._retry):`Segure ${this.keys.fish()} para lançar  ·  ${this.keys.stow()} guarda a vara`),this._setPhase(`ready`)}update(e,t){if(this._pause)this._updatePause(e);else switch(this.phase){case`pickup`:this._updatePickup();break;case`ready`:this._updateReady();break;case`charging`:this._updateCharging(e);break;case`casting`:this._updateCasting(e);break;case`waiting`:this._updateWaiting(e);break;case`qte`:this._updateQte(e);break;case`reel`:this._updateReel(e,t);break;case`result`:this._updateResult(e);break;case`putaway`:this._updatePutAway()}let n=this._pause?0:this._timeScale;this.sailor.update(e*n,t),(this.rig.state!==`hidden`||this.phase!==`off`)&&this.rig.update(e*n,t,this.sailor.getRodTip(this._tmpTip))}_updatePickup(){this.input.consumeFishPress(),this.sailor.isReady&&this._readyOrIntro()}_updateReady(){if(this.input.consumeStow()){this.ui.setHint(``),this.sailor.putAway(),this._setPhase(`putaway`);return}this.input.consumeFishPress()&&(this._power=0,this.input.consumeFishRelease(),this.ui.showPower(),this.ui.setPower(0),this.ui.setHint(`Solte para lançar`),this._setPhase(`charging`))}_updateCharging(e){if(this._power=Gm(this._power+e/Fm),this.sailor.setCharge(this._power),this.ui.setPower(this._power),this.audio?.setCharge(this._power),this.input.consumeFishRelease()||!this.input.fishHeld){if(this.input.consumeFishRelease(),this._power<Im){this.ui.hidePower(),this._toReady();return}this._boatDirection(),this._castDistance=kt.lerp(Lm,Rm,this._power**.9),this.focusDistance=this._castDistance,this.sailor.cast(),this.ui.setHint(``),this._setPhase(`casting`)}}_updateCasting(e){if(this._timer+=e,this._timer>.5&&this.ui.hidePower(),this.sailor.consumeRelease()){let e=Wm(-1,1)*this._castDistance*.04,t=this._pointAt(this._castDistance,e);t.y=this.rig.ocean?this.rig.ocean.getHeightAt(t.x,t.z):0;let n=.55+this._castDistance*.018;this.rig.launch(this.sailor.getRodTip(this._tmpTip),t,n),this.audio?.play(`cast`),this._cast={x:t.x,z:t.z,lateral:e}}this.rig.consumeLanded()&&(this.audio?.play(`splash`),this.sailor.setMode(`wait`),this.ui.setHint(`Aguarde o peixe fisgar...`),this._waitTotal=Wm(zm[0],zm[1]),this._nibbleAt=Wm(1.2,Math.max(1.6,this._waitTotal-1.2)),this._nibbled=!1,this._setPhase(`waiting`))}_updateWaiting(e){if(this._timer+=e,this.input.consumeFishPress(),this.input.consumeFishRelease(),this.input.consumeStow()){this._toReady();return}!this._nibbled&&this._timer>=this._nibbleAt&&(this._nibbled=!0,this.rig.nibble()),this._timer>=this._waitTotal&&this._startQte()}_startQte(){let e=Hm.zoneWidth/2;this._qte={zoneCenter:Wm(.2+e,.8-e),pointer:0,dir:1,passes:0,tutorial:this._tutorialRun},this._fish=this._pickFish(this._power),this.rig.bite(),this.sailor.jerk(),this.ui.showGauge(`qte`),this.ui.setGauge({pointer:0,zoneCenter:this._qte.zoneCenter,zoneWidth:Hm.zoneWidth}),this.ui.setHint(this._tutorialRun?`Peixe fisgou! Olhe o ponteiro...`:`Peixe fisgou! Aperte ${this.keys.fish()} com o ponteiro na zona verde!`),this.ui.flash(`FISGOU!`,`bite`),this.input.consumeFishPress(),this._setPhase(`qte`)}_updateTutorialQte(e){let t=this._qte;this.input.consumeFishPress();let n=Gm((t.zoneCenter-t.pointer)/.28);this._timeScale=.3+.7*n,this.ui.setSlowmo(n<.95),t.pointer=Math.min(t.zoneCenter,t.pointer+Hm.speed*(.12+.88*n*n)*e),this.ui.setGauge({pointer:t.pointer}),!(t.pointer<t.zoneCenter-5e-4)&&(t.pointer=t.zoneCenter,this.ui.setGauge({pointer:t.pointer}),this._pauseWith(`qte`,()=>{this.ui.setSlowmo(!1),this._timeScale=1,this.ui.flash(`PERFEITO!`,`good`),this._startReel(1)}))}_updateQte(e){let t=this._qte;if(t.tutorial){this._updateTutorialQte(e);return}let n=Hm.speed*(1+t.passes*.12);if(t.pointer+=t.dir*n*e,t.pointer>=1&&(t.pointer=1,t.dir=-1,t.passes+=1),t.pointer<=0&&(t.pointer=0,t.dir=1,t.passes+=1),this.ui.setGauge({pointer:t.pointer}),this.input.consumeFishPress()){let e=Hm.zoneWidth/2,n=Math.abs(t.pointer-t.zoneCenter);if(n<=e){let t=1-n/e;this.ui.flash(t>.8?`PERFEITO!`:t>.45?`BOM!`:`QUASE!`,t>.45?`good`:`ok`),this._startReel(t)}else this.ui.flash(`ERROU!`,`miss`),this._finish(!1,`Errou o tempo: o peixe escapou levando a isca.`);return}t.passes>=Hm.maxPasses&&(this.ui.flash(`DEVAGAR DEMAIS!`,`miss`),this._finish(!1,`Demorou demais: o peixe escapou levando a isca.`))}_startReel(e){this.rig.endBite();let t=this._fish,n=this._tutorialRun,r=n?Um.tutorialZoneHalf:Um.zoneHalf;this._reel={needle:.5,velocity:0,progress:.1+.2*e,slack:0,force:0,forceTarget:0,forceTimer:.6,amplitude:(.55+.45*t.strength)*(n?.7:1),startDistance:this._castDistance,startLateral:this._cast?.lateral??0,zoneHalf:r,zone:{center:.5,target:.5,vel:0,timer:.9},zoneSpeed:n?.6:1,waitRelease:!1,tutorial:n,dangerShown:!1},this.ui.showGauge(`reel`),this.ui.setGauge({zoneCenter:.5,zoneWidth:r*2,pointer:.5,fishX:.5,danger:0}),this.ui.setProgress(this._reel.progress),this.ui.setHint(`Segure ${this.keys.fish()} para puxar  ·  solte para dar linha  ·  siga a zona verde`),this.sailor.setMode(`reel`),this._setPhase(`reel`),n&&this._pauseWith(`reelIntro`,null,{hold:!0})}_updateReel(e,t){let n=this._reel,r=this.input.fishHeld;this.input.consumeFishPress(),this.input.consumeFishRelease(),n.waitRelease&&(r?r=!1:n.waitRelease=!1),this.audio?.setReel(r);let i=n.zone;if(i.timer-=e,i.timer<=0){let e=Math.random()<.5?-1:1,t=Wm(.14,.3),r=i.center+e*t;(r<.25||r>.75)&&(r=i.center-e*t),i.target=Math.min(Math.max(r,.22),.78),i.timer=Wm(1,2.2)/n.zoneSpeed}if(i.vel+=((i.target-i.center)*7-i.vel*3.4)*e,i.center=Math.min(Math.max(i.center+i.vel*e,.2),.8),n.forceTimer-=e,n.forceTimer<=0){let e=Math.random()<.22;n.forceTarget=(Math.random()*2-1)*n.amplitude*(e?1:.65),n.forceTimer=Wm(.7,1.8)}n.force+=(n.forceTarget-n.force)*(1-Math.exp(-3*e));let a=(r?Um.holdAccel:-Um.releaseAccel)+n.force;n.velocity+=a*e,n.velocity*=Math.exp(-Um.damping*e),n.needle+=n.velocity*e;let o=!1;(n.needle<=0||n.needle>=1)&&(n.needle=Gm(n.needle),n.velocity=0,o=!0);let s=Math.abs(n.needle-i.center)<=n.zoneHalf;s?(n.progress+=Um.progressRate*e,n.slack=Math.max(0,n.slack-2*e)):(n.progress=Math.max(0,n.progress-Um.progressLoss*e),n.slack+=e*(o?2.5:1));let c=Gm(n.slack/Um.slackLimit),l=kt.lerp(Bm,n.startDistance,1-n.progress);this.focusDistance=Math.max(l,6);let u=Math.sin(t*5)*.5+n.force*1.1;this._pointAt(l,n.startLateral*(1-n.progress)+u),this.rig.setFloatPosition(this._tmpTarget.x,this._tmpTarget.z),this.rig.setSubmerge(.5+.5*Math.abs(n.force)/n.amplitude),this.rig.setSlack(s?.1:c),Math.random()<e*3&&this.rig.ripple(this._tmpTarget.x,this._tmpTarget.z,.7),this.sailor.setTension(Gm(Math.abs(n.needle-i.center)*2*.5+.4*Math.abs(n.force)/n.amplitude)),this.sailor.setCrank(r),this.ui.setGauge({zoneCenter:i.center,zoneWidth:n.zoneHalf*2,pointer:n.needle,fishX:i.center+n.force/n.amplitude*.08,danger:c}),this.ui.setProgress(n.progress),n.progress>=1?this._finish(!0):n.slack>=Um.slackLimit?this._finish(!1,`A linha ficou frouxa: a isca soltou e o peixe levou.`):n.tutorial&&!n.dangerShown&&n.slack>.35&&(n.dangerShown=!0,this._pauseWith(`reelDanger`,null,{hold:!0}))}_finish(e,t=``){if(this.audio?.play(e?`catch`:`lost`),this.ui.hideGauge(),this.sailor.setCrank(!1),this.sailor.setTension(0),this.input.consumeFishPress(),this.input.consumeFishRelease(),this._tutorialRun&&(e?(this.tutorial?.done(),this._tutorialRun=!1):(this.tutorial?.failed?.(),this._retry=!0,this._introShown=!1,t=`Foi só um treino, nada se perdeu. Vamos de novo, agora com uma dica de mestre.`)),e){let e=this._fish,t=Wm(e.kg[0],e.kg[1]);e.junk?this.stats.junk+=1:this.stats.caught+=1,this.lastCatch={fish:e,kg:t};let n=this.onCatch?.({fish:e,kg:t})??null;this.sailor.setMode(`lift`,9);let r=this.sailor.getRodTip(this._tmpTip).clone();r.y-=.8,this.rig.playCatch(r,e.color),this._pendingResult={ok:!0,title:e.junk?`Você puxou: ${e.name}`:`${e.name} fisgado!`,subtitle:`${t.toFixed(1).replace(`.`,`,`)} kg${n?`  ·  ${n}`:``}`,fish:e}}else this._pendingResult=null,this.stats.lost+=1,this.rig.endBite(),this.rig.hide(),this.sailor.setMode(`ready`),this.ui.showResult({ok:!1,title:`A isca se foi`,subtitle:t});this.ui.setHint(``),this._setPhase(`result`)}_updateResult(e){if(this._timer+=e,this.input.consumeFishPress(),this.input.consumeFishRelease(),this._pendingResult){if(this._timer<Um.catchDelay)return;this.ui.showResult(this._pendingResult),this._pendingResult=null,this._timer=0;return}this._timer>=Um.resultTime&&(this._exitAfterResult?(this._exitAfterResult=!1,this._pendingResult=null,this.rig.hide(),this.ui.hideAll(),this.sailor.putAway(),this._setPhase(`putaway`)):this._readyOrIntro())}endSessionAfterResult(){this._exitAfterResult=!0}_updatePutAway(){this.input.consumeFishPress(),this.sailor.isStowed&&(this.rig.hide(),this.ui.hideAll(),this._setPhase(`off`))}dispose(){this.rig.hide(),this.ui.hideAll()}},qm=[{z:-2.6,r:.6},{z:-.9,r:1.1},{z:.9,r:1.1},{z:2.5,r:.85}],Jm=class{constructor({hull:e=qm,iterations:t=3}={}){this.hull=e,this.iterations=t,this.boxes=[],this.circles=[],this.ellipses=[]}addBox(e,t,n,r){this.boxes.push({minX:e,maxX:t,minZ:n,maxZ:r})}addCircle(e,t,n){this.circles.push({x:e,z:t,r:n})}addEllipse(e,t,n,r){this.ellipses.push({x:e,z:t,rx:n,rz:r})}addObstacles({boxes:e=[],circles:t=[],ellipses:n=[]}={}){for(let t of e)this.addBox(t.minX,t.maxX,t.minZ,t.maxZ);for(let e of t)this.addCircle(e.x,e.z,e.r);for(let e of n)this.addEllipse(e.x,e.z,e.rx,e.rz)}resolve(e,t){let n=Math.sin(t),r=Math.cos(t),i=!1;for(let t=0;t<this.iterations;t++){let t=!1;for(let i of this.hull){let a=e.x+i.z*n,o=e.z+i.z*r;for(let n of this.boxes)this._pushFromBox(e,a,o,i.r,n)&&(t=!0);for(let n of this.circles)this._pushFromCircle(e,a,o,i.r,n)&&(t=!0);for(let n of this.ellipses)this._pushFromEllipse(e,a,o,i.r,n)&&(t=!0)}if(!t)break;i=!0}return i}_pushFromBox(e,t,n,r,i){let a=Math.min(Math.max(t,i.minX),i.maxX),o=Math.min(Math.max(n,i.minZ),i.maxZ),s=t-a,c=n-o,l=s*s+c*c;if(l>=r*r&&l!==0)return!1;if(l>1e-10){let t=Math.sqrt(l),n=r-t;return e.x+=s/t*n,e.z+=c/t*n,!0}let u=t-i.minX,d=i.maxX-t,f=n-i.minZ,p=i.maxZ-n,m=Math.min(u,d,f,p);return m===u?e.x-=u+r:m===d?e.x+=d+r:m===f?e.z-=f+r:e.z+=p+r,!0}_pushFromEllipse(e,t,n,r,i){let a=t-i.x,o=n-i.z,s=Math.sqrt(a*a/(i.rx*i.rx)+o*o/(i.rz*i.rz));if(s<1e-6)return e.x+=i.rx+r,!0;let c=a/(i.rx*i.rx*s),l=o/(i.rz*i.rz*s),u=Math.hypot(c,l),d=(s-1)/u;if(d>=r)return!1;let f=r-d;return e.x+=c/u*f,e.z+=l/u*f,!0}_pushFromCircle(e,t,n,r,i){let a=t-i.x,o=n-i.z,s=r+i.r,c=a*a+o*o;if(c>=s*s)return!1;let l=Math.sqrt(c);if(l<1e-6)return e.x+=s,!0;let u=s-l;return e.x+=a/l*u,e.z+=o/l*u,!0}},Ym=`#2b1d12`,Xm=0,Zm={boot:`<path d="M70 28 L70 70 Q70 82 82 84 L150 84 Q166 84 166 72 Q166 62 150 60 L118 54 L108 28 Z" fill="#6a4a30" stroke="${Ym}" stroke-width="2.4" stroke-linejoin="round"/><path d="M70 74 L166 74" stroke="${Ym}" stroke-width="2.2"/><path d="M76 36 L104 36" stroke="${Ym}" stroke-width="2" opacity=".5"/>`,oar:`<path d="M30 92 L150 38" stroke="#8a6a44" stroke-width="7" stroke-linecap="round"/><path d="M30 92 L150 38" stroke="${Ym}" stroke-width="2" opacity=".5"/><path d="M142 20 Q172 22 178 44 Q160 52 146 42 Q136 34 142 20Z" fill="#8a6a44" stroke="${Ym}" stroke-width="2.4" stroke-linejoin="round"/>`,can:`<ellipse cx="110" cy="42" rx="34" ry="9" fill="#b0836a" stroke="${Ym}" stroke-width="2.4"/><path d="M76 42 L76 78 Q110 94 144 78 L144 42" fill="#9a6a4e" stroke="${Ym}" stroke-width="2.4"/><path d="M82 52 L82 74 M96 56 L96 80 M124 56 L124 80" stroke="${Ym}" stroke-width="1.6" opacity=".4"/>`,weed:`<path d="M60 90 Q70 50 90 70 Q96 30 118 60 Q130 24 146 62 Q168 44 160 92 Q110 100 60 90Z" fill="#587a42" stroke="${Ym}" stroke-width="2.4" stroke-linejoin="round"/><path d="M80 86 Q92 60 100 78 M120 86 Q130 56 140 80" stroke="${Ym}" stroke-width="1.6" fill="none" opacity=".45"/>`};function Qm(e={},{width:t=220}={}){let n=`fa${Xm++}`;if(e.junk)return`<svg viewBox="0 0 220 120" width="${t}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><filter id="${n}w"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></defs><g filter="url(#${n}w)">${Zm[e.junk]??Zm.can}</g></svg>`;let{h:r=18,length:i=138,tail:a=`fork`,dorsal:o=`single`,pattern:s=`none`,base:c=`#8fa6a0`,belly:l=`#ece5d0`,accent:u=`#3d4f4c`,halo:d=!1}=e,f=204-i,p=e=>e.toFixed(1),m=`M204 60 C${p(170)} ${p(60-r*1.3)} ${p(f+46)} ${p(60-r*1.15)} ${f} ${p(60-r*.34)} L${f} ${p(60+r*.34)} C${p(f+46)} ${p(60+r*1.15)} ${p(170)} ${p(60+r*1.3)} 204 60Z`,h={fork:`M${f+3} ${p(60-r*.34)} L${f-32} ${p(60-r*1.05)} Q${f-17} 60 ${f-32} ${p(60+r*1.05)} L${f+3} ${p(60+r*.34)}Z`,round:`M${f+3} ${p(60-r*.34)} Q${f-10} ${p(60-r*.7)} ${f-28} ${p(60-r*1)} Q${f-40} 60 ${f-28} ${p(60+r*1)} Q${f-10} ${p(60+r*.7)} ${f+3} ${p(60+r*.34)}Z`,lunate:`M${f+3} ${p(60-r*.34)} Q${f-8} ${p(60-r*.8)} ${f-36} ${p(60-r*1.5)} Q${f-14} 60 ${f-36} ${p(60+r*1.5)} Q${f-8} ${p(60+r*.8)} ${f+3} ${p(60+r*.34)}Z`},g=60-r*.92,_={single:`M${f+50} ${p(g)} L${f+64} ${p(60-r*1.95)} Q${f+82} ${p(60-r*1.4)} ${f+96} ${p(g+3)}Z`,double:`M${f+38} ${p(g+2)} L${f+46} ${p(60-r*1.7)} L${f+60} ${p(g)}Z M${f+70} ${p(g)} L${f+80} ${p(60-r*1.6)} L${f+98} ${p(g+3)}Z`,long:`M${f+30} ${p(g+3)} Q${f+70} ${p(60-r*1.75)} ${f+114} ${p(g+4)}Z`,sail:`M${f+44} ${p(g+2)} Q${f+72} ${p(60-r*3.1)} ${f+116} ${p(g+4)}Z`},v=`M${f+34} ${p(60+r*.88)} L${f+44} ${p(60+r*1.5)} Q${f+58} ${p(60+r*1.25)} ${f+68} ${p(60+r*.95)}Z`,y=`M142 ${p(60+r*.35)} Q122 ${p(60+r*1.15)} 110 ${p(60+r*1.05)} Q118 ${p(60+r*.5)} 132 ${p(60+r*.3)}Z`,b=``;if(s===`vertical`)for(let e=f+34;e<154;e+=13)b+=`<path d="M${e} ${p(60-r*1.3)} Q${e+5} 60 ${e} ${p(60+r*1.3)}" stroke="${u}" stroke-width="3.4" fill="none" opacity=".55"/>`;else if(s===`horizontal`)for(let e of[-.45,.05,.5])b+=`<path d="M${f+10} ${p(60+r*e)} Q${p((f+204)/2)} ${p(60+r*e-3)} 174 ${p(60+r*e*.8)}" stroke="${u}" stroke-width="2.6" fill="none" opacity=".5"/>`;else if(s===`spots`)for(let e=0;e<16;e++){let t=f+22+e*37%(i-60),n=60+(e*53%100/100-.5)*r*1.6;b+=`<circle cx="${t}" cy="${p(n)}" r="${2.4+e%3}" fill="${u}" opacity=".5"/>`}else if(s===`scales`)for(let e=-1;e<=1;e++)for(let t=f+22;t<158;t+=14)b+=`<path d="M${t} ${p(60+e*r*.55-4)} q7 4 0 9" stroke="${u}" stroke-width="1.6" fill="none" opacity=".5"/>`;let x=``;for(let e=f+24;e<168;e+=7)x+=`<path d="M${e} ${p(60+r*.5)} l-5 ${p(r*.7)}" stroke="${Ym}" stroke-width="1" opacity=".3"/>`;return`<svg viewBox="0 0 220 120" width="${t}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
  <linearGradient id="${n}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${l}"/></linearGradient>
  <radialGradient id="${n}g"><stop offset="0" stop-color="#f6d778" stop-opacity=".55"/><stop offset="1" stop-color="#f6d778" stop-opacity="0"/></radialGradient>
  <clipPath id="${n}c"><path d="${m}"/></clipPath>
  <filter id="${n}w"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
</defs>
${d?`<circle cx="${(f+204)/2}" cy="60" r="${i*.55}" fill="url(#${n}g)"/>`:``}
<g filter="url(#${n}w)" stroke="${Ym}" stroke-width="2.3" stroke-linejoin="round">
  <path d="${h[a]??h.fork}" fill="${c}"/>
  <path d="${_[o]??_.single}" fill="${c}"/>
  <path d="${v}" fill="${l}"/>
  <path d="${m}" fill="url(#${n}b)"/>
  <g clip-path="url(#${n}c)" stroke="none">${b}${x}</g>
  <path d="${y}" fill="${l}"/>
  <path d="M152 ${p(60-r*.55)} Q143 60 152 ${p(60+r*.6)}" fill="none"/>
  <path d="M204 60 l-9 3" fill="none"/>
  <circle cx="174" cy="${p(60-r*.18)}" r="5" fill="#f4ecd8"/>
  <circle cx="175" cy="${p(60-r*.18)}" r="2.3" fill="${Ym}" stroke="none"/>
</g>
</svg>`}var $m=`
<svg viewBox="0 0 100 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M94 28C80 5 46 1 29 22L7 5c4 13 4 33 0 46l22-17c17 21 51 17 65-6Z" fill="#f2f2f0"/>
  <circle cx="76" cy="24" r="3.6" fill="#1d1f22"/>
  <path d="M62 14c4 8 4 20 0 28" stroke="#cfcfcb" stroke-width="2.2" fill="none" stroke-linecap="round"/>
</svg>`,eh=`
.mdh-fish { position: fixed; inset: 0; z-index: 25; pointer-events: none; font-family: Georgia, 'Times New Roman', serif; color: #f4ecd8; }
.mdh-fish [hidden] { display: none !important; }

/* ---- força do arremesso ---- */
.mdh-fish-power { position: absolute; left: 50%; top: 15%; width: min(48vw, 480px); transform: translateX(-50%); text-align: center; }
.mdh-fish-power .label { font-size: 15px; letter-spacing: 0.3em; text-shadow: 0 2px 6px #000; margin-bottom: 8px; }
.mdh-fish-power .track { position: relative; height: 22px; border-radius: 11px; overflow: hidden;
  background: linear-gradient(180deg, #4b4e53 0%, #25272a 45%, #0d0e10 100%);
  box-shadow: inset 0 2px 3px rgba(255,255,255,0.12), 0 6px 14px rgba(0,0,0,0.5); }
.mdh-fish-power .fill { position: absolute; inset: 0; border-radius: 11px;
  background: linear-gradient(90deg, #2fd04a 0%, #a6d63a 32%, #f3c12c 58%, #f0731d 80%, #e3201b 100%);
  clip-path: inset(0 100% 0 0); }
.mdh-fish-power .fill::after { content: ''; position: absolute; inset: 0; border-radius: inherit;
  background: linear-gradient(180deg, rgba(255,255,255,0.28), rgba(255,255,255,0) 45%, rgba(0,0,0,0.3)); }
.mdh-fish-power.max .track { animation: mdh-fish-pulse 0.28s ease-in-out infinite alternate; }
@keyframes mdh-fish-pulse { from { box-shadow: 0 0 6px 1px rgba(255,50,30,0.5), 0 6px 14px rgba(0,0,0,0.5); } to { box-shadow: 0 0 22px 6px rgba(255,50,30,0.95), 0 6px 14px rgba(0,0,0,0.5); } }

/* ---- barra do quicktime / recolher ---- */
.mdh-fish-gauge { position: absolute; left: 50%; top: 46%; width: min(86vw, 1000px); transform: translateX(-50%); --d: 0; }
.mdh-fish-gauge .track { position: relative; height: 38px; border-radius: 19px;
  background: linear-gradient(180deg, #54575c 0%, #2a2c2f 42%, #0c0d0f 100%);
  box-shadow: inset 0 2px 3px rgba(255,255,255,0.14), 0 7px 16px rgba(0,0,0,0.55),
    0 0 calc(var(--d) * 30px) calc(var(--d) * 6px) rgba(255, 40, 30, calc(var(--d) * 0.9)); }
.mdh-fish-gauge .zone { position: absolute; top: 0; height: 100%; border-radius: 16px; overflow: hidden;
  background: linear-gradient(90deg, #c8160f 0%, #e0701a 16%, #c9cf1d 34%, #35cc1f 50%, #c9cf1d 66%, #e0701a 84%, #c8160f 100%); }
.mdh-fish-gauge .zone::after { content: ''; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(255,255,255,0.24), rgba(255,255,255,0) 42%, rgba(0,0,0,0.4)); }
.mdh-fish-gauge .marker { position: absolute; top: -26px; width: 7px; height: 64px; background: #fff; border-radius: 1px;
  transform: translateX(-50%); box-shadow: 0 0 5px rgba(0,0,0,0.55); }
.mdh-fish-gauge .fishicon { position: absolute; top: -90px; width: 104px; transform: translateX(-50%); filter: drop-shadow(0 3px 5px rgba(0,0,0,0.55)); }
.mdh-fish-gauge .fishicon svg { display: block; width: 100%; animation: mdh-fish-bob 1.3s ease-in-out infinite alternate; }
@keyframes mdh-fish-bob { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-5px) rotate(2deg); } }
.mdh-fish-gauge .ptr { position: absolute; top: -58px; width: 3px; height: 130px; background: #e3141a; transform: translateX(-50%);
  box-shadow: 0 0 4px rgba(0,0,0,0.6); }
.mdh-fish-gauge .ptr::after { content: ''; position: absolute; left: 50%; bottom: 0; width: 15px; height: 3px; background: #e3141a; transform: translateX(-50%); }

/* progresso do peixe sendo trazido (só no recolher) */
.mdh-fish-progress { width: 44%; margin: 78px auto 0; }
.mdh-fish-progress .cap { display: flex; justify-content: space-between; font-size: 13px; letter-spacing: 0.2em; text-shadow: 0 2px 5px #000; margin-bottom: 6px; opacity: 0.85; }
.mdh-fish-progress .bar { position: relative; height: 10px; border-radius: 5px; background: rgba(0,0,0,0.6); border: 1px solid rgba(255,255,255,0.16); }
.mdh-fish-progress .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 5px; background: linear-gradient(90deg, #1f8f7a, #7fe3c8); }
.mdh-fish-progress .mini { position: absolute; top: -14px; width: 30px; transform: translateX(-50%); }
.mdh-fish-progress .mini svg { display: block; width: 100%; }

/* ---- textos ---- */
.mdh-fish-hint { position: absolute; left: 50%; top: 7%; transform: translateX(-50%); width: 92vw; text-align: center; font-size: 20px; text-shadow: 0 2px 8px #000, 0 0 3px #000; }
.mdh-fish-flash { position: absolute; left: 50%; top: 32%; transform: translateX(-50%); font-size: 44px; font-weight: bold; letter-spacing: 0.08em; text-shadow: 0 3px 10px #000; opacity: 0; white-space: nowrap; }
.mdh-fish-flash.show { animation: mdh-fish-flash 1.1s ease-out forwards; }
.mdh-fish-flash.good { color: #7dff6a; } .mdh-fish-flash.ok { color: #ffd34d; }
.mdh-fish-flash.miss { color: #ff5a4a; } .mdh-fish-flash.bite { color: #ffffff; }
@keyframes mdh-fish-flash { 0% { opacity: 0; transform: translateX(-50%) scale(0.6); } 15% { opacity: 1; transform: translateX(-50%) scale(1.12); } 70% { opacity: 1; transform: translateX(-50%) scale(1); } 100% { opacity: 0; transform: translateX(-50%) scale(1); } }

.mdh-fish-result { position: absolute; left: 50%; top: 34%; transform: translateX(-50%); min-width: 320px; max-width: 86vw; padding: 22px 34px 24px; text-align: center;
  border-radius: 16px; background: rgba(12,16,20,0.82); border: 1px solid rgba(255,255,255,0.18); box-shadow: 0 10px 34px rgba(0,0,0,0.6);
  animation: mdh-fish-pop 0.35s ease-out; }
.mdh-fish-result .icon { width: 150px; margin: 0 auto 6px; }
.mdh-fish-result .icon svg { display: block; width: 100%; }
.mdh-fish-result .title { font-size: 30px; }
.mdh-fish-result .sub { font-size: 19px; opacity: 0.85; margin-top: 6px; }
.mdh-fish-result.ok { border-color: rgba(125,255,106,0.55); }
.mdh-fish-result.lost { border-color: rgba(255,90,74,0.55); }
.mdh-fish-result.lost .icon { opacity: 0.35; filter: grayscale(1); }
@keyframes mdh-fish-pop { from { opacity: 0; transform: translateX(-50%) scale(0.85); } to { opacity: 1; transform: translateX(-50%) scale(1); } }

/* ---- cartão de pergaminho (peixe pescado) ---- */
.mdh-fish-result.ok { background: linear-gradient(#efe3c6, #e2d2ac); color: #2b1d12; border: 3px double #6b4a2b; border-radius: 6px;
  box-shadow: 0 10px 34px rgba(0,0,0,0.6), inset 0 0 40px rgba(120,80,30,0.25); }
.mdh-fish-result .tier { font-size: 12px; letter-spacing: 0.3em; text-transform: uppercase; margin-bottom: 4px; min-height: 1em; }
.mdh-fish-result .tier.comum { color: #5b5b50; } .mdh-fish-result .tier.incomum { color: #2f6b3a; }
.mdh-fish-result .tier.raro { color: #2a4f8f; } .mdh-fish-result .tier.achado { color: #6b4a2b; }
.mdh-fish-result .tier.lendario { color: #a8741a; text-shadow: 0 0 8px #f0c860; }
.mdh-fish-result .icon svg { width: 100%; height: auto; }

/* ---- tutorial (jogo pausado) e câmera lenta ---- */
.mdh-fish-tut { position: absolute; left: 50%; top: 16%; transform: translateX(-50%); width: min(560px, 90vw); padding: 18px 26px 16px; text-align: center;
  border-radius: 6px; background: linear-gradient(#efe3c6, #e2d2ac); color: #2b1d12; border: 3px double #6b4a2b;
  box-shadow: 0 10px 34px rgba(0,0,0,0.6), inset 0 0 40px rgba(120,80,30,0.25); animation: mdh-fish-pop 0.3s ease-out; }
.mdh-fish-tut .title { font-size: 22px; font-weight: bold; margin-bottom: 8px; }
.mdh-fish-tut .text { font-size: 17px; line-height: 1.45; }
.mdh-fish-tut .cont { margin-top: 12px; font-size: 15px; letter-spacing: 0.12em; animation: mdh-fish-blink 1.1s ease-in-out infinite alternate; }
@keyframes mdh-fish-blink { from { opacity: 0.45; } to { opacity: 1; } }
.mdh-fish-gauge[data-focus="zone"] .zone { animation: mdh-fish-zone 0.8s ease-in-out infinite alternate; }
@keyframes mdh-fish-zone { from { box-shadow: 0 0 0 0 rgba(255,255,255,0); } to { box-shadow: 0 0 18px 4px rgba(255,255,255,0.85); } }
.mdh-fish::before { content: ''; position: absolute; inset: 0; opacity: 0; transition: opacity 0.35s; pointer-events: none;
  background: radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(8,18,34,0.6) 100%); }
.mdh-fish.slow::before { opacity: 1; }
`,th=class{constructor(){this.style=document.createElement(`style`),this.style.textContent=eh,document.head.appendChild(this.style),this.root=document.createElement(`div`),this.root.className=`mdh-fish`,this.root.innerHTML=`
      <div class="mdh-fish-power" hidden>
        <div class="label">FORÇA</div>
        <div class="track"><div class="fill"></div></div>
      </div>
      <div class="mdh-fish-gauge" hidden>
        <div class="track">
          <div class="zone"></div>
          <div class="marker"></div>
          <div class="fishicon">${$m}</div>
          <div class="ptr"></div>
        </div>
        <div class="mdh-fish-progress" hidden>
          <div class="cap"><span>PEIXE</span><span>BARCO</span></div>
          <div class="bar"><div class="fill"></div><div class="mini">${$m}</div></div>
        </div>
      </div>
      <div class="mdh-fish-hint"></div>
      <div class="mdh-fish-flash"></div>
      <div class="mdh-fish-tut" hidden>
        <div class="title"></div>
        <div class="text"></div>
        <div class="cont"></div>
      </div>
      <div class="mdh-fish-result" hidden>
        <div class="icon">${$m}</div>
        <div class="tier"></div>
        <div class="title"></div>
        <div class="sub"></div>
      </div>`,document.body.appendChild(this.root);let e=e=>this.root.querySelector(e);this.el={power:e(`.mdh-fish-power`),powerFill:e(`.mdh-fish-power .fill`),gauge:e(`.mdh-fish-gauge`),zone:e(`.mdh-fish-gauge .zone`),marker:e(`.mdh-fish-gauge .marker`),fishIcon:e(`.mdh-fish-gauge .fishicon`),pointer:e(`.mdh-fish-gauge .ptr`),progress:e(`.mdh-fish-progress`),progressFill:e(`.mdh-fish-progress .fill`),progressFish:e(`.mdh-fish-progress .mini`),hint:e(`.mdh-fish-hint`),flash:e(`.mdh-fish-flash`),result:e(`.mdh-fish-result`),resultIcon:e(`.mdh-fish-result .icon`),resultTier:e(`.mdh-fish-result .tier`),resultTitle:e(`.mdh-fish-result .title`),tut:e(`.mdh-fish-tut`),tutTitle:e(`.mdh-fish-tut .title`),tutText:e(`.mdh-fish-tut .text`),tutCont:e(`.mdh-fish-tut .cont`),resultSub:e(`.mdh-fish-result .sub`)},this._hint=``}showPower(){this.el.power.hidden=!1}setPower(e){let t=Math.min(Math.max(e,0),1);this.el.powerFill.style.clipPath=`inset(0 ${((1-t)*100).toFixed(2)}% 0 0)`,this.el.power.classList.toggle(`max`,t>=.97)}hidePower(){this.el.power.hidden=!0}showGauge(e){this.el.gauge.hidden=!1,this.el.progress.hidden=e!==`reel`,this.setGauge({danger:0})}setGauge({pointer:e,zoneCenter:t,zoneWidth:n,fishX:r,danger:i}={}){if(t!==void 0||n!==void 0){t!==void 0&&(this._zoneCenter=t),n!==void 0&&(this._zoneWidth=n);let e=this._zoneCenter??.5,i=this._zoneWidth??.3;this.el.zone.style.left=`${((e-i/2)*100).toFixed(2)}%`,this.el.zone.style.width=`${(i*100).toFixed(2)}%`,this.el.marker.style.left=`${(e*100).toFixed(2)}%`,r===void 0&&(this.el.fishIcon.style.left=`${(e*100).toFixed(2)}%`)}r!==void 0&&(this.el.fishIcon.style.left=`${(r*100).toFixed(2)}%`),e!==void 0&&(this.el.pointer.style.left=`${(e*100).toFixed(2)}%`),i!==void 0&&this.el.gauge.style.setProperty(`--d`,i.toFixed(3))}setProgress(e){let t=Math.min(Math.max(e,0),1);this.el.progressFill.style.width=`${(t*100).toFixed(1)}%`,this.el.progressFish.style.left=`${(t*100).toFixed(1)}%`}hideGauge(){this.el.gauge.hidden=!0}setHint(e){e!==this._hint&&(this._hint=e,this.el.hint.textContent=e)}flash(e,t=`good`){let n=this.el.flash;n.className=`mdh-fish-flash ${t}`,n.textContent=e,n.offsetWidth,n.classList.add(`show`)}showResult({ok:e,title:t,subtitle:n=``,fish:r=null}){this.el.result.className=`mdh-fish-result ${e?`ok`:`lost`}`,this.el.resultIcon.innerHTML=r?.art?Qm(r.art,{width:150}):$m;let i=r?Om[r.tier]:null;this.el.resultTier.textContent=i?.label??``,this.el.resultTier.className=`tier ${r?.tier??``}`,this.el.resultTitle.textContent=t,this.el.resultSub.textContent=n,this.el.result.hidden=!1}hideResult(){this.el.result.hidden=!0}showTutorial({title:e,text:t,key:n,focus:r=``,hold:i=!1}){this.el.tutTitle.textContent=e,this.el.tutText.textContent=t,this.el.tutCont.textContent=i?`Segure ${n} para continuar`:`Pressione ${n} para continuar`,this.el.tut.hidden=!1,r&&(this.el.gauge.dataset.focus=r)}hideTutorial(){this.el.tut.hidden=!0,delete this.el.gauge.dataset.focus}setSlowmo(e){this.root.classList.toggle(`slow`,!!e)}hideAll(){this.hidePower(),this.hideGauge(),this.hideResult(),this.hideTutorial(),this.setSlowmo(!1),this.setHint(``)}dispose(){this.root.remove(),this.style.remove()}},nh=[{id:`primeira-boia`,name:`Primeira Boia`,position:[100,0,110],active:!0},{id:`ilha-lanterna`,name:`Ilha da Lanterna`,position:[280,0,-100],radius:34,beacon:!0,active:!1},{id:`esperanca-ii`,name:`Esperança II`,position:[250,0,30],radius:14,active:!1},{id:`porto-casa`,name:`Porto`,position:[0,0,0],radius:16,active:!1},{id:`ilha-final`,name:`A Ilha Final`,position:[30,0,-150],radius:30,beacon:!0,color:13625087,active:!1}],rh={holdTime:3.5,maxSpeed:1.3},ih={minX:-51,maxX:335,minZ:-170,maxZ:200,warn:14},ah={wrongWay:`Rumo errado: não há nada por aqui. Volte e siga a bússola.`},X=`Você`,oh={note:{name:`Bilhete`,lines:[{speaker:X,text:`Tem algo preso na boca dele... um anzol. Velho, enferrujado. E um pedaço de pano encerado amarrado na linha.`},{speaker:X,text:`Essa letra. Eu conheço esse jeito de fazer o "g". É do vovô.`},{text:`"Se está lendo isto, aprendeu a esperar. Já é metade do caminho."`},{text:`"Pesque só o que a casa come. Nunca o que o mar guarda. Quem esquecer isso, não volta."`},{text:`"A luz que nunca apaga fica onde o mar escurece. Siga a bússola. E não conte pra ninguém. Ainda."`},{speaker:X,text:`A agulha da bússola girou. Ela quer ir mais longe.`}]},rescue:{name:`Capitão Dutra`,lines:[{speaker:X,text:`Há um vulto preso ao mastro quebrado, enrolado num cobertor. Não acena. Eu o puxo para dentro do barco antes que a próxima onda venha.`},{text:`Água.`},{speaker:X,text:`Dou o cantil. Ele bebe sem pressa, como quem aprendeu quanto custa cada gole.`},{text:`Esse remendo na sua vela. Conheço a mão que fez. Você é neto do Tobias.`},{speaker:X,text:`Era meu avô. O senhor o conhecia?`},{text:`Fui um dos cinco que ele juntou. Dutra, capitão do Esperança II. Saímos em dois. O Nilo não passou da terceira noite. Fiquei sozinho com ele, e depois sem ele.`},{text:`Foi numa quinta-feira. Cinco barcos, cinco juramentos. Pescar só o que a casa come. Nunca contar onde fica a ilha. Nem pra mulher. Nem pra filho.`},{speaker:X,text:`A garrafa do pacto. Então é verdade.`},{text:`A ilha é o berçário. Todo peixe que chegou ao nosso porto nasceu lá. Seu avô descobriu e escondeu. Não por avareza. Porque sabia que, se soubessem, esvaziavam.`},{text:`O pacto aguentou trinta anos. Depois o porto passou fome. Fui eu o primeiro a lançar rede lá dentro.`},{text:`Disse a mim mesmo que era só uma vez. É o que todo mundo diz.`},{speaker:X,text:`E o Raimundo? E o Davi?`},{text:`Raimundo era um dos cinco. Calou até o fim. O fim veio do mesmo jeito.`},{text:`O menino... uma noite vi um barquinho passando rumo à luz. Pequeno demais para aquele mar. Eu vi. E não gritei.`},{speaker:X,text:`Fico sem palavra. Dona Iracema acende o lampião toda noite. Ela ainda espera.`},{text:`Então ela acende uma luz para um mar que não devolve. E foi a gente que ensinou esse porto a esperar calado.`},{speaker:X,text:`Eu só quero trazer alguma coisa de volta para o porto.`},{text:`Foi o que eu quis também. Cuidado com o que o querer faz da gente. Me leve até lá. Devo isso ao seu avô. Calar ou contar é seu. Eu escolhi uma vez, e ainda estou pagando.`},{speaker:X,text:`A agulha da bússola gira de novo. Dutra se encolhe no banco e não diz mais nada. O barco segue mais pesado do que veio.`}]},islandDutra:{name:`Ilha da Lanterna`,lines:[{speaker:X,text:`A luz sobe de uma torre baixa, de pedra escura. Embaixo, uma praia estreita, um cais curto e uma cabana. Nenhum outro barco. Ninguém.`},{speaker:`Capitão Dutra`,text:`Faz muito tempo que não vejo isso de perto.`},{speaker:X,text:`Ele não olha para a ilha. Olha para as próprias mãos.`},{speaker:`Capitão Dutra`,text:`Não é a ilha que pesa, rapaz. É o que eu tirei dela.`},{speaker:X,text:`O mar em volta está parado. Parado demais, como se prendesse o fôlego.`},{speaker:`Capitão Dutra`,text:`Aqui ele se acalma sozinho. Seu avô dizia que era respeito. Nunca soube de quem.`},{speaker:X,text:`Eu vim pelo porto. Agora que estou aqui, não sei se quero saber o que ele deixou naquela cabana.`},{speaker:`Capitão Dutra`,text:`Vá. Eu espero no barco. Já fiz minha parte aqui, e foi a pior.`}]},cabin:{name:`Diário do avô`,lines:[{speaker:X,text:`A porta cede sem resistência. Dentro, uma mesa, um catre, uma lamparina apagada. E um caderno de capa de lona, aberto, como se ele tivesse acabado de sair.`},{speaker:X,text:`Reconheço o "g" antes de ler qualquer palavra.`},{text:`"Achei a ilha por erro, numa noite sem lua. A luz já estava acesa. Não havia ninguém. Não perguntei quem a acende. Tive medo da resposta."`},{text:`"Todo peixe do nosso porto nasce nesta água. Contei por três anos antes de acreditar. O que a rede leva daqui, o mar não repõe."`},{text:`"Por isso o pacto. Não é segredo por vergonha. É segredo porque quem sabe, quer. E quem quer, leva."`},{text:`"Escrevi a regra: só o que a casa come. Nenhum peixe a mais, nem para vender, nem para salvar um vizinho. Sei o que isso custa. Carrego sozinho."`},{text:`"Se você leu até aqui, o mar deixou você chegar. Não sei se é um convite ou um aviso."`},{text:`"Não vou dizer o que fazer. Só peço que decida sabendo o preço."`},{speaker:X,text:`Fecho o caderno. Calar custa o porto. Contar custa a ilha. Eu só queria ajudar. Agora preciso saber o que ajudar quer dizer.`},{speaker:X,text:`Lá fora a água está parada, cheia do que o porto nunca viu. O pacto diz para não lançar a linha aqui. Ninguém vai me impedir.`}]},dutraHome:{name:`Capitão Dutra`,lines:[{speaker:X,text:`Fecho a porta da cabana. O caderno fica onde estava. Ele escreveu para quem chegasse, não para quem levasse.`},{speaker:X,text:`No barco, o Dutra não olha para a torre. Olha para a água, na direção do porto.`},{text:`Leu tudo?`},{speaker:X,text:`Li.`},{text:`Ele não escreveu o meu nome. Nem o do Nilo. Quem carrega sozinho não aponta ninguém.`},{text:`Rapaz. Me leve para casa.`},{speaker:X,text:`Para o porto? Lá ninguém sabe que o senhor está vivo.`},{text:`Tem uma mulher que acende um lampião todo fim de tarde. Eu vi o que ela perdeu passar por mim e fiquei calado. Quero dizer isso olhando para ela. O mar já ouviu demais de mim.`},{text:`Não sei quanto tempo me sobra. Não quero gastar o resto aqui.`},{speaker:X,text:`A ilha fica para trás, com a luz acesa. Ninguém a acendeu agora. Viro a proa para casa.`}]},homecoming:{name:`Capitão Dutra`,lines:[{speaker:X,text:`O porto aparece menor do que eu lembrava. Menos fumaça nas chaminés do que eu lembrava. E na ponta do cais, um lampião ainda aceso em plena manhã.`},{speaker:X,text:`Dona Iracema está de pé ao lado do lampião, como se tivesse passado a noite ali. E todas as outras.`},{text:`Pare aqui. Deixe que ela veja o barco primeiro.`},{speaker:X,text:`O Dutra se levanta devagar, apoiado no banco. Pela primeira vez desde o naufrágio, fica de pé.`},{text:`Agora é comigo. Eu conto o que vi, olhando para ela. O resto é seu.`},{speaker:X,text:`O resto. Atrás de mim, a ilha continua acesa, sem saber quem a olha. À minha frente, o porto espera por uma resposta.`},{speaker:X,text:`Minha mãe pediu: o que você achar lá fora, conta pra mim. Eu achei. Falta decidir o quanto eu conto.`}]},finalArrival:{name:`A Ilha Final`,lines:[{speaker:X,text:`Não há torre nesta ilha. Nem luz acesa. Só uma língua de areia, uns arbustos baixos e um cais pequeno, de tábuas claras, virado para mim.`},{speaker:X,text:`O mar em volta está liso como pano esticado. Nada range, nada grita. Até o vento ficou para trás.`},{speaker:X,text:`Eu não vim buscar nada. Vim porque a bússola não quis mais girar. E o avô escreveu: aprender a esperar já é metade do caminho.`},{speaker:X,text:`Paro o barco. Lanço a linha. E espero.`}]},grandfather:{name:`Vovô Tobias`,lines:[{speaker:X,text:`Os peixes vêm devagar, um depois do outro, como se alguém os mandasse. Quando levanto os olhos, a névoa da praia se abre.`},{speaker:X,text:`Um homem desce pela areia. Anda devagar, de chapéu, pisando cada tábua do cais como quem sabe onde ela cede.`},{speaker:X,text:`Ainda não vejo o rosto. Não preciso. Conheço esse jeito de andar. Meu pai anda assim, e eu nunca soube de onde vinha.`},{speaker:X,text:`Largo a vara. Não consigo dizer a palavra. Se eu disser, talvez ele suma.`}]},grandfatherHug:{name:`Vovô Tobias`,lines:[{text:`Você esperou. Eu sabia que esperava.`},{speaker:X,text:`Vovô. Eu li o caderno. Li o bilhete. Eu pensei que o senhor...`},{text:`Eu sei o que você pensou. Depois a gente conversa sobre tudo: o pacto, o porto, o que cada um de nós carregou calado.`},{text:`Agora me deixa só olhar para você um pouco. Faz tempo que o silêncio é a minha única companhia.`},{speaker:X,text:`Ele cheira a sal e a madeira velha. Eu não solto.`},{text:`Tem lugar nesse barco para mais um velho?`},{speaker:X,text:`Sempre teve.`}]},islandPlaceholder:{name:`Ilha da Lanterna`,lines:[{speaker:X,text:`A luz está bem aqui. Mas a ilha ainda não aparece... o mar muda de cor neste ponto.`},{speaker:X,text:`Preciso me preparar para o que vem. (Fim da demonstração por enquanto: a travessia continua nas próximas etapas.)`}]}},sh={goFishing:()=>({title:`Objetivo`,text:`Vá para a área de pesca inicial.`}),backFishing:({n:e,goal:t})=>({title:`Peixes`,text:`Volte à Primeira Boia e continue pescando (${e}/${t}).`}),fish:({n:e,goal:t,fishKey:n})=>({title:`Primeira Boia`,text:e===0?`Pare o barco e pesque (${n}).`:`Continue pescando (${n}): peixes ${e}/${t}.`}),goWreck:()=>({title:`Luz de socorro`,text:`Uma luz vermelha pisca ao longe: alguém pede ajuda. Siga a bússola.`}),wreckHere:()=>({title:`Esperança II`,text:`Reduza e fique parado perto dos destroços para puxar o náufrago.`}),goIsland:()=>({title:`Ilha da Lanterna`,text:`Siga a bússola até a luz que nunca apaga.`}),goIslandDutra:()=>({title:`Ilha da Lanterna`,text:`O Capitão Dutra está a bordo. Siga a bússola até a luz que nunca apaga.`}),islandHere:()=>({title:`Ilha da Lanterna`,text:`A luz está aqui.`}),cabin:({interactKey:e})=>({title:`Ilha da Lanterna`,text:`Há uma cabana na praia. Chegue perto do cais e pressione ${e}.`}),goHome:()=>({title:`Voltar para casa`,text:`O Capitão Dutra pediu para voltar ao porto. Siga a bússola.`}),homeDone:()=>({title:`Porto`,text:`Você voltou. Falta decidir o que contar.`}),goFinal:()=>({title:`Mar aberto`,text:`Falta decidir o que contar. Mas uma luz pálida surgiu além do porto. Siga a bússola.`}),finalFish:({finalN:e,finalGoal:t,fishKey:n})=>({title:`A Ilha Final`,text:`Pare o barco e pesque (${n}): peixes ${e}/${t}.`}),finalDone:()=>({title:`Mar aberto`,text:`Vocês seguem juntos. O resto do caminho ainda será escrito.`}),islandFish:({fishKey:e})=>({title:`Ilha da Lanterna`,text:`A água daqui tem peixes que o porto nunca viu. O pacto diz para não pescar aqui (${e}).`})},ch=[{id:`garrafa-raimundo`,kind:`bottle`,name:`Carta de Raimundo`,position:[40,62],lean:`tell`,art:{shape:`bottle`,glass:`#6b9a74`,seal:`wax`,sealColor:`#a23a2a`},author:`Raimundo`,intro:`Uma garrafa lacrada com cera. Dentro, uma folha de caderno dobrada em quatro.`,message:[`"Iracema, se isto chegar até você: a luz existe. Eu não menti. Só não podia contar. Fiz uma promessa."`,`"Não apague o lampião. Eu enxergo ele daqui. — Raimundo"`],outro:`Dona Iracema vai querer saber disso. Se eu tiver coragem de contar.`},{id:`garrafa-davi`,kind:`bottle`,name:`Carta de Davi`,position:[150,170],lean:`tell`,art:{shape:`bottle`,glass:`#7fa6b8`,seal:`cork`,paper:`#f6f0dc`,scribble:!0},author:`Davi`,intro:`A letra é de criança, cheia de rasuras. A data foi riscada.`,message:[`"Pai, achei seu caderno. Vou até a luz buscar o senhor. A mãe não precisa saber."`,`"Se eu demorar, não fique bravo. — Davi"`],outro:`O menino de Dona Iracema. Ele chegou até aqui.`},{id:`reliquia-boia`,kind:`relic`,name:`Boia de cortiça`,position:[-30,70],art:{shape:`buoy`},text:`Cortiça gasta pelo sal, com duas letras queimadas a ferro: T.B. Ainda flutua, teimosa.`},{id:`reliquia-caneca`,kind:`relic`,name:`Caneca esmaltada`,position:[60,-60],art:{shape:`mug`},text:`Esmalte lascado e um resto de café seco no fundo. Alguém bebeu ali há pouco, ou há muito tempo. O mar não conta.`},{id:`garrafa-tobias`,kind:`bottle`,name:`O pacto`,position:[166,40],after:`note-found`,lean:`silence`,art:{shape:`bottle`,glass:`#4f7a5a`,seal:`wax`,sealColor:`#7a2d1c`,mark:!0,paper:`#eadcb6`},author:`Tobias`,intro:`O lacre tem a mesma marca do bilhete do vovô.`,message:[`"Quinta-feira. Cinco barcos, cinco juramentos: pescar só o que a casa come. E ninguém conta onde fica a ilha. Nem pra mulher, nem pra filho."`,`"Se um dia eu falhar com isso, que o mar me cobre. — T. Barbosa"`],outro:`Cinco barcos. O vovô, e quem mais?`},{id:`reliquia-relogio`,kind:`relic`,name:`Relógio de bolso`,position:[190,8],after:`note-found`,art:{shape:`watch`},text:`Parado às 4h12. Na tampa, um nome riscado que não dá mais pra ler.`},{id:`garrafa-dutra`,kind:`bottle`,name:`Carta de Dutra`,position:[212,-22],after:`note-found`,lean:`tell`,art:{shape:`bottle`,glass:`#8fb0a0`,seal:`cork`,paper:`#e6d6aa`,torn:!0},author:`Dutra`,intro:`Papel de carta de navegação, rasgado nas bordas. A tinta ainda não desbotou.`,message:[`"A quem encontrar: o Esperança II está à deriva, a leste do cabo. Dois de nós sobraram."`,`"Quebramos o pacto por fome e o mar cobrou. Perdoem. — Dutra"`],outro:`À deriva, a leste. Tem gente viva lá.`},{id:`reliquia-anzol`,kind:`relic`,name:`Anzol de ouro`,position:[236,-40],after:`note-found`,art:{shape:`hook`},text:`Ouro de verdade, gasto de tanto uso. Quem pesca com ouro não pesca por fome.`},{id:`reliquia-retalho`,kind:`relic`,name:`Retalho de vela`,position:[200,-60],after:`note-found`,art:{shape:`patch`},intro:`Esse remendo cruzado... eu conheço esse ponto.`,text:`É igual ao remendo da vela do seu barco. Mesmo ponto. Mesma mão.`},{id:`garrafa-norte`,kind:`bottle`,name:`Carta do Porto do Norte`,position:[250,-70],after:`note-found`,lean:`tell`,art:{shape:`bottle`,glass:`#a8b8a0`,seal:`tar`,paper:`#d8cfb4`,ink:`#222222`},author:`Uma mãe do Norte`,intro:`Escrita com carvão, num pedaço de saco de farinha.`,message:[`"Aqui no Porto do Norte o mar também fechou. Dizem que vocês guardaram alguma coisa."`,`"Se for verdade, dividam. Pelo amor de Deus."`],outro:`Não era só o nosso porto. Quantos mais?`}],lh={enabled:!0,minGap:85,edge:22,clearance:30,candidates:12,harbor:{x:-51,z:-9,r:80},early:{x:[10,205],z:[-120,190]},late:{x:[60,325],z:[-160,190]},zones:{"garrafa-dutra":{x:[175,325],z:[-160,120]}}},uh=`mardeherancas:itemseed`;function dh(){try{return!1}catch{return!1}}function fh(){return Math.random()*4294967296>>>0||1}function ph(){try{let e=new URLSearchParams(globalThis.location?.search??``),t=e.has(`novo`)||dh()&&!e.has(`manter`)?0:Number(globalThis.localStorage?.getItem(uh));return t||(t=fh(),globalThis.localStorage?.setItem(uh,String(t))),t}catch{return fh()}}function mh(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function hh(e,t){let n=t.zones[e.id]??(e.after?t.late:t.early),r=(e,t)=>Math.max(e,t),i=(e,t)=>Math.min(e,t);return{x:[r(n.x[0],ih.minX+t.edge),i(n.x[1],ih.maxX-t.edge)],z:[r(n.z[0],ih.minZ+t.edge),i(n.z[1],ih.maxZ-t.edge)]}}function gh(e){let t=nh.map(t=>({x:t.position[0],z:t.position[2],r:(t.radius??15)+e.clearance}));return t.push(e.harbor),t}function _h(e,t,n=lh,r=1){let i=n.minGap*r,a=gh(n),o=[],s={},c=new Map(e.map(e=>[e.id,hh(e,n)])),l=e=>(c.get(e).x[1]-c.get(e).x[0])*(c.get(e).z[1]-c.get(e).z[0]),u=[...e].sort((e,t)=>l(e.id)-l(t.id));for(let e of u){let r=c.get(e.id),l=[];for(let e=0;e<400&&l.length<n.candidates;e++){let e=r.x[0]+t()*(r.x[1]-r.x[0]),n=r.z[0]+t()*(r.z[1]-r.z[0]);if(a.some(t=>Math.hypot(e-t.x,n-t.z)<t.r))continue;let s=o.reduce((t,r)=>Math.min(t,Math.hypot(e-r[0],n-r[1])),1/0);s<i||l.push({x:e,z:n,nearest:s})}if(!l.length)return null;let u=l.reduce((e,t)=>t.nearest>e.nearest?t:e),d=o.length?u:l[0],f=[Math.round(d.x),Math.round(d.z)];o.push(f),s[e.id]=f}return s}function vh(e,t,n=lh){if(!n.enabled)return e;let r=mh(t);for(let t=0;t<80;t++){let i=_h(e,r,n,t<40?1:t<70?.8:.6);if(i)return e.map(e=>({...e,position:i[e.id]}))}return console.warn(`[items] não coube um arranjo aleatório; usando as posições fixas de data/items.js`),e}var yh=vh(ch,ph()),bh=Object.fromEntries(yh.map(e=>[e.id,e]));function xh(e){return e.kind===`bottle`?e.message.join(`

`):e.text}var Sh=5,Ch=190;function wh(e){let t=document.createElement(`canvas`);t.width=t.height=96;let n=t.getContext(`2d`);n.beginPath(),n.arc(48,48,40,0,Math.PI*2),n.fillStyle=`rgba(22, 16, 10, 0.88)`,n.fill(),n.lineWidth=5,n.strokeStyle=`#ffd27a`,n.stroke(),n.fillStyle=`#ffe9b0`,n.font=`bold 58px Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,48,52);let r=new Ji(t);return r.colorSpace=ze,r}var Th=class{constructor({items:e,ocean:t=null}){this.ocean=t,this.group=new U,this._textures={bottle:wh(`?`),relic:wh(`!`)},this._geometries=[],this._materials=[],this.entries=e.map(e=>this._build(e))}_mat(e){let t=new zo(e);return this._materials.push(t),t}_geo(e){return this._geometries.push(e),e}_mesh(e,t,n,r=0,i=0,a=0){let o=new K(this._geo(e),t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o}_build(e){let t=new U;t.position.set(e.position[0],0,e.position[1]);let n=new U;if(t.add(n),e.kind===`bottle`){let e=this._mat({color:6262634,transparent:!0,opacity:.8,roughness:.15}),t=this._mat({color:10122312,roughness:1}),r=this._mat({color:15853256,roughness:1}),i=new U;i.rotation.z=1.25,this._mesh(new q(.22,.24,.9,12),e,i,0,0,0),this._mesh(new q(.08,.2,.3,12),e,i,0,.6,0),this._mesh(new q(.09,.09,.14,10),t,i,0,.82,0),this._mesh(new q(.08,.08,.5,8),r,i,0,-.05,0),n.add(i)}else{let e=this._mat({color:8016434,roughness:.95}),t=this._mat({color:14264636,roughness:.4,metalness:.6});this._mesh(new Qi(.85,.55,.65),e,n,0,.15,0),this._mesh(new Qi(.9,.08,.7),t,n,0,.3,0),this._mesh(new Qi(.9,.08,.7),t,n,0,0,0)}let r=new Yr(new Fr({map:this._textures[e.kind===`bottle`?`bottle`:`relic`],depthTest:!1,depthWrite:!1,transparent:!0,sizeAttenuation:!1,fog:!1}));return r.scale.set(.055,.055,1),r.position.y=3.2,r.renderOrder=12,t.add(r),this._materials.push(r.material),this.group.add(t),{data:e,holder:t,body:n,marker:r,active:!1,phase:(e.position[0]*.37+e.position[1]*.21)%6.28}}addTo(e){e.add(this.group)}refresh(e,t){for(let n of this.entries)n.active=!e(n.data.id)&&(!n.data.after||t(n.data.after)),n.holder.visible=n.active}update(e,t){for(let n of this.entries){if(!n.active)continue;let{holder:r,body:i,marker:a,data:o}=n,s=o.position[0],c=o.position[1];r.position.y=(this.ocean?this.ocean.getHeightAt(s,c):0)+.12+Math.sin(e*1.6+n.phase)*.07,i.rotation.z=Math.sin(e*1.1+n.phase)*.12,i.rotation.x=Math.cos(e*.9+n.phase)*.1,i.rotation.y=e*.15+n.phase,a.position.y=3.2+Math.sin(e*2+n.phase)*.18;let l=Math.hypot(t.x-s,t.z-c);a.material.opacity=kt.clamp((Ch-l)/70,0,1)}}getNearby(e,t=Sh){for(let n of this.entries)if(n.active&&Math.hypot(e.x-n.data.position[0],e.z-n.data.position[1])<=t)return n.data;return null}dispose(){for(let e of this._geometries)e.dispose();for(let e of this._materials)e.dispose();for(let e of Object.values(this._textures))e.dispose();this.group.removeFromParent()}},Eh=[[5.5,2.5,1.8,.4],[-6,3.5,1.2,-.9],[3.5,-6,1.5,1.2],[-4,-5,1,.3],[7.5,-3,1.3,-.5]],Dh=e=>()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Oh(){let e=document.createElement(`canvas`);e.width=512,e.height=96;let t=e.getContext(`2d`);t.fillStyle=`#3d4a55`,t.fillRect(0,0,512,96),t.fillStyle=`#e6dcc0`,t.font=`bold 54px Georgia, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`ESPERANÇA II`,256,52);let n=new Ji(e);return n.colorSpace=ze,n}function kh(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,170,150,1)`),n.addColorStop(.25,`rgba(255,60,40,0.7)`),n.addColorStop(1,`rgba(255,40,20,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Ji(e)}var Ah=class{constructor({position:e,ocean:t=null}){this.ocean=t,this.x=e[0],this.z=e[1],this.active=!1,this.rescued=!1,this._geometries=[],this._materials=[],this._textures=[],this.group=new U,this.group.position.set(this.x,0,this.z),this.group.visible=!1,this.hull=new U,this.hull.rotation.order=`YXZ`,this.hull.rotation.y=.5,this.group.add(this.hull),this._buildHull(),this._buildMast(),this._buildDebris(),this._buildLight()}_mat(e,t={}){let n=new zo({color:e,roughness:.95,...t});return this._materials.push(n),n}_mesh(e,t,n,r=0,i=0,a=0){this._geometries.push(e);let o=new K(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o}_buildHull(){let e=this._mat(`#4a5a68`),t=this._mat(`#6f5338`),n=this._mat(`#33261a`);this._mesh(new Qi(3,.5,8.6),e,this.hull,0,-.4,0),this._mesh(new Qi(2.7,.12,7.6),t,this.hull,0,.2,0),this._mesh(new Qi(.28,1.7,8),e,this.hull,-1.5,.45,0),this._mesh(new Qi(.28,1.5,4.6),e,this.hull,1.5,.4,-1.8),this._mesh(new Qi(3,1.9,.3),e,this.hull,0,.55,4.2);for(let t of[-1,1]){let n=this._mesh(new Qi(.28,1.7,3.6),e,this.hull,t*.75,.45,-4.5);n.rotation.y=-t*.36}for(let[e,t]of[[.9,1.3],[1.9,.8],[2.9,1.5],[3.6,.6]]){let r=this._mesh(new Qi(.12,t,.14),n,this.hull,1.5,.2+t/2-.3,e);r.rotation.z=.12}let r=Oh();this._textures.push(r);let i=new ai({map:r});this._materials.push(i);let a=this._mesh(new So(3.4,.64),i,this.hull,-1.65,.7,-.4);a.rotation.y=-Math.PI/2,a.castShadow=!1}_buildMast(){let e=this._mat(`#5b4129`),t=this._mat(`#d8cdb0`,{side:2});this.mast=new U,this.mast.position.set(0,.2,-1.2),this.mast.rotation.z=-1.1,this.hull.add(this.mast),this._mesh(new q(.13,.19,6.4,8),e,this.mast,0,3.2,0);let n=this._mesh(new q(.08,.08,4.2,6),e,this.mast,.2,3,0);n.rotation.z=Math.PI/2+.25;let r=new So(3.4,3.2,5,5),i=Dh(7),a=r.attributes.position;for(let e=0;e<a.count;e++)a.setZ(e,(i()-.5)*.35),a.getY(e)<-1&&a.setY(e,a.getY(e)+(i()-.5)*.6);a.needsUpdate=!0,r.computeVertexNormals();let o=this._mesh(r,t,this.mast,.35,1.35,.05);o.rotation.z=.1,o.castShadow=!1}_buildDebris(){let e=this._mat(`#7a5a38`),t=this._mat(`#d9602a`);this._debris=Eh.map(([t,n,r,i],a)=>{let o=this._mesh(new Qi(.22,.08,r),e,this.group,t,0,n);return o.rotation.y=i,{mesh:o,x:t,z:n,phase:a*1.7}});let n=this._mesh(new Do(.38,.11,8,16),t,this.group,-3.2,0,4.6);n.rotation.x=Math.PI/2,this._debris.push({mesh:n,x:-3.2,z:4.6,phase:.6})}_buildLight(){let e=kh();this._textures.push(e),this.glow=new Yr(new Fr({map:e,transparent:!0,opacity:.08,depthWrite:!1,blending:2,fog:!1})),this.glow.scale.set(4,4,1),this.glow.position.set(0,6.5,0),this.mast.add(this.glow),this._materials.push(this.glow.material),this.light=new Cs(16726570,0,35,1.6),this.light.position.set(0,6.5,0),this.mast.add(this.light);let t=new ai({color:16730677,transparent:!0,opacity:.06,depthWrite:!1,side:2,blending:2});this._materials.push(t),this.beam=this._mesh(new q(.6,3,90,12,1,!0),t,this.group,0,45,0),this.beam.castShadow=!1,this.beam.frustumCulled=!1}addTo(e){e.add(this.group)}setActive(e){this.active=e,this.group.visible=e}setRescued(e){this.rescued=e,e?(this.glow.material.opacity=0,this.light.intensity=0,this.beam.visible=!1):this.beam.visible=!0}update(e){if(!this.active)return;let t=this.ocean?this.ocean.getHeightAt(this.x,this.z):0;this.hull.position.y=t-.9+Math.sin(e*.8)*.12,this.hull.rotation.x=.16+Math.sin(e*.6)*.025,this.hull.rotation.z=.38+Math.cos(e*.5)*.03;for(let t of this._debris){let n=this.ocean?this.ocean.getHeightAt(this.x+t.x,this.z+t.z):0;t.mesh.position.y=n+.06+Math.sin(e*1.4+t.phase)*.05}if(this.rescued)return;let n=e%2.6,r=n<.2||n>.45&&n<.65||n>.9&&n<1.1?.7:.08;this.glow.material.opacity+=(r-this.glow.material.opacity)*.35,this.light.intensity=this.glow.material.opacity*1.6,this.beam.material.opacity=.03+.05*this.glow.material.opacity}dispose(){for(let e of this._geometries)e.dispose();for(let e of this._materials)e.dispose();for(let e of this._textures)e.dispose();this.group.removeFromParent()}},jh={rx:18,rz:12},Mh=1.12,Nh=.975,Ph=2.4,Fh=[4,-1.5],Ih=[-10.5,2],Lh={grass:90,rocks:34,shrubs:5},Rh={x0:-23.5,x1:-17.5,xLand:-14.8,z:2,w:1.8,y:1.25},zh=4.5,Bh=7;function Vh(e,t){return{x:e,z:t,rx:jh.rx*Mh,rz:jh.rz*Mh,fall:2.5}}function Hh(e){return .95+.022*Math.sin(2*e+.6)+.014*Math.sin(3*e+2.4)+.009*Math.sin(6*e+1.1)}var Uh=jh.rx*Mh,Wh=jh.rz*Mh;function Gh(e,t){let n=e/Uh,r=t/Wh;return Math.hypot(n,r)/Hh(Math.atan2(r,n))}var Kh=[[-14.5,2],[-10.5,2.2],[-6.5,.8],[-1.8,-.8],[1.6,-1.5]];function qh(e,t){let n=1/0;for(let r=0;r<Kh.length-1;r++){let[i,a]=Kh[r],[o,s]=Kh[r+1],c=o-i,l=s-a,u=Math.min(1,Math.max(0,((e-i)*c+(t-a)*l)/(c*c+l*l)));n=Math.min(n,Math.hypot(e-(i+c*u),t-(a+l*u)))}return n}var Jh=[[9,4,5.5,1.9],[11,-4.5,3.8,1.5],[-2,-7.2,3.2,.8],[14.5,.5,3,.9]],Yh=[[Fh[0],Fh[1],3.4],[Ih[0],Ih[1],4.2]];function Xh(e,t){let n=Gh(e,t),r=-2.8*hd(Nh,1.14,n)+.35*hd(1.06,.9,n);r+=.85*hd(.98,.76,n),r+=1.5499999999999998*hd(.82,.58,n);for(let[n,i,a,o]of Jh)r+=o*Math.exp(-(((e-n)**2+(t-i)**2)/(a*a)));r+=(yd(e*.16+8,t*.16+1)-.5)*1*hd(.92,.6,n);for(let[n,i,a]of Yh)r+=(Ph-r)*hd(a+2.4,a,Math.hypot(e-n,t-i));return r}var Zh=e=>new W(e),Qh={wet:Zh(`#3f3a33`),pebble:Zh(`#7a6e5a`),pebble2:Zh(`#5e5648`),rock:Zh(`#3a3a3c`),rock2:Zh(`#2c2d33`),moss:Zh(`#46563a`),grass:Zh(`#5a6a43`),path:Zh(`#6d6250`),hill:Zh(`#2f3158`)};function $h(e,t,n,r){let i=yd(e*.4+2,t*.4+9),a=vd(e*1.7,t*1.7);n<.4?r.copy(Qh.wet).lerp(Qh.pebble2,hd(-.2,.4,n)*.6):(r.copy(Qh.pebble).lerp(Qh.pebble2,i*.9),r.lerp(a>.5?Qh.rock:Qh.rock2,hd(.9,1.9,n+(i-.5)*.7)),r.lerp(Qh.moss,hd(1.9,2.5,n+(a-.5)*.8)*(.35+.5*i)),r.lerp(Qh.hill,hd(3,4,n)*.55));let o=Math.exp(-((qh(e,t)/.75)**2))*hd(1.2,1.8,n);return o>.01&&r.lerp(Qh.path,Math.min(1,o*.8)),r}var eg=class{constructor({position:e=[0,0]}={}){this.x=e[0],this.z=e[1],this.group=new U,this.group.position.set(this.x,0,this.z),this.group.visible=!1,this.active=!1,this._rnd=gd(777),this._glowMap=Nf(),this._foamMap=Pf(),this._glow=null,this._light=null,this._foam=[],this._tmp=new Dn,this._buildLand(),this._buildFoam(),this._buildRocks(),this._buildScrub(),this._buildTower(),this._buildCabin(),this._buildDock()}_std(e,t={}){return new zo({color:e,roughness:.95,...t})}_box(e,t,n,r,i,a,o,s=this.group){let c=new K(new Qi(e,t,n),r);return c.position.set(i,a,o),c.castShadow=!0,s.add(c),c}_spot({uMin:e=0,uMax:t=.78,hMin:n=1.2,avoidPath:r=!0}={}){for(let i=0;i<60;i++){let i=(this._rnd()*2-1)*Uh,a=(this._rnd()*2-1)*Wh,o=Gh(i,a);if(o<e||o>t)continue;let s=Xh(i,a);if(!(s<n)&&!(r&&qh(i,a)<1.2)&&!(Math.hypot(i-Fh[0],a-Fh[1])<2.4)&&!(Math.hypot(i-Ih[0],a-Ih[1])<3.8)&&!(i<-13&&Math.abs(a-Rh.z)<2))return[i,s,a]}return null}_buildLand(){let e=new So(Uh*2*1.2,Wh*2*1.2,130,86);e.rotateX(-Math.PI/2);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new W;for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getZ(e),o=Xh(i,a);t.setY(e,o),$h(i,a,o,r),n[e*3]=r.r,n[e*3+1]=r.g,n[e*3+2]=r.b}e.setAttribute(`color`,new hr(n,3)),e.computeVertexNormals();let i=new K(e,this._std(`#ffffff`,{vertexColors:!0,roughness:1,flatShading:!0}));i.receiveShadow=!0,i.castShadow=!0,this.group.add(i)}_buildFoam(){if(this._foamMap){this._foamMap.wrapS=e,this._foamMap.repeat.set(3,1);for(let[e,t,n,r]of[[.97,1.1,.1,0],[1.02,1.2,.08,Math.PI]]){let i=new Float32Array(966),a=new Float32Array(644),o=[];for(let s=0;s<=160;s++){let c=s/160*Math.PI*2,l=Hh(c),u=1+.025*Math.sin(c*9+r)+.015*Math.sin(c*17);for(let r=0;r<2;r++){let o=(r===0?e:t)*u,d=s*2+r;i.set([Math.cos(c)*Uh*o*l,n,Math.sin(c)*Wh*o*l],d*3),a.set([s/160,r],d*2)}s<160&&o.push(s*2,s*2+1,s*2+2,s*2+1,s*2+3,s*2+2)}let s=new kr;s.setAttribute(`position`,new hr(i,3)),s.setAttribute(`uv`,new hr(a,2)),s.setIndex(o);let c=new K(s,new ai({map:this._foamMap,color:`#dfe9f0`,transparent:!0,opacity:.5,depthWrite:!1,side:2}));c.renderOrder=2,c.frustumCulled=!1,this.group.add(c),this._foam.push({mesh:c,phase:r})}}}_buildRocks(){let e=new bo(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.75+vd(n*2.1+1,i*2.1+r*2)*.55;t.setXYZ(e,n*a,r*a*.85,i*a)}e.computeVertexNormals();let n=new Oi(e,this._std(`#ffffff`,{flatShading:!0}),Lh.rocks);n.castShadow=!0;let r=this._tmp,i=new W;for(let e=0;e<Lh.rocks;e++){let t=e<8,a=t?[8+this._rnd()*7,0,(this._rnd()*2-1)*7]:this._spot({uMin:.3,uMax:.95,hMin:.3});if(!a){r.scale.setScalar(1e-4),r.updateMatrix(),n.setMatrixAt(e,r.matrix);continue}let o=t?Xh(a[0],a[2]):a[1];if(t&&(o<1.2||Gh(a[0],a[2])>.93)){r.scale.setScalar(1e-4),r.updateMatrix(),n.setMatrixAt(e,r.matrix);continue}let s=t?1+this._rnd()*1.4:.3+this._rnd()*this._rnd()*1.1;r.position.set(a[0],o+s*.2,a[2]),r.rotation.set(this._rnd()*.5,this._rnd()*6.28,this._rnd()*.5),r.scale.set(s*(1+this._rnd()*.6),s*(.7+this._rnd()*.4),s),r.updateMatrix(),n.setMatrixAt(e,r.matrix),i.set(`#4a4a4f`).lerp(Zh(`#807c76`),this._rnd()*.8),this._rnd()>.55&&i.lerp(Zh(`#7d8b6a`),.4),o<1&&i.lerp(Zh(`#2f332f`),.5),n.setColorAt(e,i)}this.group.add(n)}_buildScrub(){let e=this._tmp,t=new W,n=new ea(.06,1,4,1);n.translate(0,.5,0);let r=new Oi(n,this._std(`#ffffff`,{roughness:1}),Lh.grass*6),i=0;for(let n=0;n<Lh.grass;n++){let n=this._spot({uMax:.8,hMin:1.4});if(!n)continue;let a=.4+this._rnd()*.55,o=Zh(`#58683f`).lerp(Zh(`#9a9468`),this._rnd()*.7);for(let s=0;s<6;s++,i++){let s=this._rnd()*6.28,c=this._rnd()*.35;e.position.set(n[0]+Math.cos(s)*c,n[1]-.05,n[2]+Math.sin(s)*c),e.rotation.set((this._rnd()-.5)*.4,0,.3+this._rnd()*.3),e.scale.set(1,a*(.6+this._rnd()*.7),1),e.updateMatrix(),r.setMatrixAt(i,e.matrix),t.copy(o).offsetHSL(0,0,(this._rnd()-.5)*.06),r.setColorAt(i,t)}}r.count=i,this.group.add(r);let a=this._std(`#4a3d30`);for(let e=0;e<Lh.shrubs;e++){let e=this._spot({uMax:.74,hMin:1.8});if(!e)continue;let t=new U;t.position.set(e[0],e[1]-.05,e[2]);for(let e=0;e<5;e++){let e=.9+this._rnd()*.7,n=new K(new q(.015,.045,e,4),a);n.position.y=e/2;let r=new U;r.rotation.set((this._rnd()-.5)*.9,this._rnd()*6.28,.35+this._rnd()*.5),r.add(n),t.add(r)}this.group.add(t)}}_buildTower(){let e=new U;e.position.set(Fh[0],2.15,Fh[1]);let t=this._std(`#6b675f`,{flatShading:!0}),n=this._std(`#5a564f`,{flatShading:!0}),r=this._std(`#2b2a35`),i=new K(new q(2.4,2.8,.9,10),n);i.position.y=.35,e.add(i);for(let r=0;r<14;r++){let i=1.8-r/14*.7,a=new K(new q(1.8-.7*(r+1)/14,i,.7342857142857143,12),r%2?t:n);a.position.y=.8+(r+.5)*(10/14),a.rotation.y=_d(r,9)*1.5,a.castShadow=!0,e.add(a)}let a=new K(new q(1.5,1.55,.28,12),r);a.position.y=6,e.add(a);for(let[t,n]of[[.5,4.2],[3.4,7.4]]){let r=new K(new So(.28,.55),new ai({color:`#c9a35a`})),i=1.8-.7*((n-.8)/10)+.02;r.position.set(Math.cos(t)*i,n,Math.sin(t)*i),r.rotation.y=-t+Math.PI/2,e.add(r)}let o=new K(new So(.85,1.5),this._std(`#2a1b10`));o.position.set(-1.78,1.55,0),o.rotation.y=-Math.PI/2,e.add(o);for(let t=0;t<3;t++)this._box(.5,.18,1.3-t*.12,n,-2.05-(2-t)*.25,.4+t*.15-.2,0,e);let s=new K(new q(1.75,1.45,.35,12),r);s.position.y=10.95,e.add(s);for(let t=0;t<12;t++){let n=t/12*Math.PI*2,i=new K(new q(.03,.03,.7,4),r);i.position.set(Math.cos(n)*1.68,11.4,Math.sin(n)*1.68),e.add(i)}let c=new K(new Do(1.68,.03,4,24),r);c.rotation.x=Math.PI/2,c.position.y=11.75,e.add(c);let l=new K(new q(.9,.9,1.7,10),new ai({color:`#ffe2a0`}));l.position.y=12,e.add(l);for(let t=0;t<8;t++){let n=t/8*Math.PI*2,i=new K(new q(.04,.04,1.8,4),r);i.position.set(Math.cos(n)*.93,12,Math.sin(n)*.93),e.add(i)}let u=new K(new ea(1.3,1.5,10),r);u.position.y=13.55,e.add(u);let d=new K(new q(.03,.03,.7,4),r);d.position.y=14.5,e.add(d);let f=new Yr(new Fr({map:this._glowMap,color:`#ffd990`,transparent:!0,opacity:.5,depthWrite:!1,blending:2}));f.scale.setScalar(8),f.position.y=12,e.add(f),this._glow=f;let p=new Cs(`#ffd990`,1.2,60,1.6);p.position.y=12,e.add(p),this._light=p,this.group.add(e)}_buildCabin(){let e=new U;e.position.set(Ih[0],Ph,Ih[1]),e.rotation.y=Math.PI;let t=2.8;for(let n=0;n<14;n++){let r=Zh(`#4a3626`).lerp(Zh(`#33241a`),_d(n,7)*.9);this._box(4,.21,5,this._std(r),0,(n+.5)*(t/14),0,e)}let n=this._std(`#2e1f14`);for(let r of[-1,1])for(let i of[-1,1])this._box(.2,t,.2,n,r*2,t/2,5/2*i,e);this._box(4.3,.35,5.3,this._std(`#5a564f`,{flatShading:!0}),0,.12,0,e);let r=new K(new _o(new Ma([new B(-2.5,0),new B(2.5,0),new B(0,1.68)]),{depth:5.8,bevelEnabled:!1}),this._std(`#2a2420`));r.position.set(0,t,-5.8/2),r.castShadow=!0,e.add(r);for(let n of[-1,1])for(let r=0;r<3;r++){let i=.2+r*.25,a=this._box(.05,.04,5.9,this._std(`#3a322c`),n*2.5*(1-i),t+1.68*i+.03,0,e);a.rotation.z=-n*Math.atan2(1.68,2.5)}let i=this._box(.8,3.4,.8,this._std(`#5a564f`,{flatShading:!0}),-1.8,3.6999999999999997,-1.6,e);this._box(.95,.15,.95,this._std(`#3b3a38`),i.position.x,5.449999999999999,i.position.z,e);let a=new K(new So(1.1,2),this._std(`#241710`));a.position.set(2.0399999999999996,1,-.9),a.rotation.y=Math.PI/2,e.add(a);let o=this._std(`#1b120b`);this._box(.08,2.15,.08,o,2.0599999999999996,1.07,-1.5,e),this._box(.08,2.15,.08,o,2.0599999999999996,1.07,-.9+.6,e),this._box(.08,.08,1.3,o,2.0599999999999996,2.15,-.9,e),this._box(.5,.12,1.4,this._std(`#5a564f`,{flatShading:!0}),2.28,.1,-.9,e);let s=new K(new So(.9,.8),new ai({color:`#c9a35a`}));s.position.set(2.0399999999999996,1.6,1.1),s.rotation.y=Math.PI/2,e.add(s),this._box(.06,.06,1.05,o,2.0599999999999996,1.6,1.1,e),this._box(.06,.95,.06,o,2.0599999999999996,1.6,1.1,e),this._box(.1,.06,1.15,o,2.07,1.17,1.1,e);let c=this._std(`#6b5237`);for(let t=0;t<3;t++)for(let n=0;n<6-t;n++){let r=new K(new q(.1,.1,1.1,6).rotateZ(Math.PI/2),c);r.position.set(0,.15+t*.19,2.7),r.position.x=-1.55+n*.2+t*.1,r.position.z=3.05,r.rotation.y=Math.PI/2,e.add(r)}this.group.add(e)}_buildDock(){let e=Rh.x0,t=Rh.xLand,n=t-e,r=(e+t)/2,i=Rh.w/2,a=Math.floor(n/.4),o=new Oi(new Qi(.34,.1,Rh.w),this._std(`#ffffff`,{roughness:1}),a);o.castShadow=!0,o.receiveShadow=!0;let s=this._tmp,c=new W;for(let t=0;t<a;t++)s.position.set(e+.2+t*.4,Rh.y+(_d(t,12)-.5)*.025,Rh.z+(_d(t,11)-.5)*.04),s.rotation.set(0,(_d(t,13)-.5)*.02,0),s.scale.set(1,1,1),s.updateMatrix(),o.setMatrixAt(t,s.matrix),c.set(`#5a3d25`).lerp(Zh(`#3d2a18`),_d(t,14)*.8).offsetHSL(0,0,(_d(t,15)-.5)*.04),o.setColorAt(t,c);this.group.add(o);let l=this._std(`#3d2a18`);for(let e of[-1,1])this._box(n,.2,.14,l,r,Rh.y-.17,Rh.z+e*(i-.1));let u=this._std(`#2e1f12`),d=[];for(let n=e+.3;n<t;n+=2.3)d.push(n);d.push(t-.2);for(let e of d)for(let t of[-1,1]){let n=new K(new q(.14,.18,3.4,7),u);n.position.set(e,Rh.y-1.5,Rh.z+t*(i-.1)),n.castShadow=!0,this.group.add(n)}let f=this._std(`#a8946a`,{roughness:1}),p=d.slice(0,4),m=Rh.z-(i-.1);for(let e of p){let t=new K(new q(.055,.055,.75,5),u);t.position.set(e,Rh.y+.4,m),this.group.add(t)}for(let e=0;e<p.length-1;e++){let t=new V(p[e],Rh.y+.72,m),n=new V(p[e+1],Rh.y+.72,m),r=t.clone().lerp(n,.5);r.y-=.2,this.group.add(new K(new Oo(new Da(t,r,n),8,.025,4),f))}let h=this._std(`#8a6f45`);for(let[e,n,r]of[[t-1,Rh.z+.45,.2],[t-1,Rh.z-.2,-.1]]){let t=new K(new q(.28,.3,.7,8,1,!0).rotateZ(Math.PI/2),h);t.material.side=2,t.position.set(e,Rh.y+.4,n),t.rotation.y=r,t.castShadow=!0,this.group.add(t)}let g=new K(new q(.33,.29,.8,10),this._std(`#5a3d25`));g.position.set(t-2,Rh.y+.45,Rh.z-.4),g.castShadow=!0,this.group.add(g);for(let e of[-.22,.22]){let t=new K(new Do(.32,.02,4,12),this._std(`#2f2f33`));t.rotation.x=Math.PI/2,t.position.set(g.position.x,g.position.y+e,g.position.z),this.group.add(t)}let _=new K(new Eo(1,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),this._std(`#4a3626`,{side:2}));_.scale.set(2,.5,.8),_.position.set(e+2.6,.55,Rh.z+i+1),_.rotation.y=.12,_.castShadow=!0,this.group.add(_)}setActive(e){this.active=e,this.group.visible=e}getLanding(){return{x:this.x+Rh.x0-zh,z:this.z+Rh.z,radius:Bh}}getObstacles(){let e=Rh.w/2+.2;return{boxes:[{minX:this.x+Rh.x0,maxX:this.x+Rh.x1,minZ:this.z+Rh.z-e,maxZ:this.z+Rh.z+e}],circles:[],ellipses:[Vh(this.x,this.z)]}}addTo(e){e.add(this.group)}update(e){if(!this.active)return;let t=Math.sin(e*1.1);this._glow&&(this._glow.material.opacity=.45+.05*t),this._light&&(this._light.intensity=1.2+.15*t);for(let t of this._foam){let n=.5+.5*Math.sin(e*.8+t.phase);t.mesh.material.opacity=.2+.35*n,t.mesh.scale.set(1+.015*n,1,1+.015*n)}}dispose(){this.group.traverse(e=>{e.geometry?.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of t)e.dispose()}),this._glowMap?.dispose(),this._foamMap?.dispose(),this.group.removeFromParent()}},tg={rx:16,rz:10},ng=1.15,rg=1.15,ig=1.5,ag=.975,og={grass:230,shrubs:26,flowers:90,rocks:24,logs:5},Z={x:2,z0:8.4,z1:18.5,w:1.8,y:1.65};function sg(e){return .955+.02*Math.sin(2*e+1.3)+.012*Math.sin(3*e+.4)+.008*Math.sin(5*e+2.1)}var cg=tg.rx*ng,lg=tg.rz*ng;function ug(e,t){let n=e/cg,r=t/lg;return Math.hypot(n,r)/sg(Math.atan2(r,n))}var dg=[[2,9.5],[1.6,6.5],[.4,3.4],[-1.2,.6],[-3.4,-2.2]];function fg(e,t){let n=1/0;for(let r=0;r<dg.length-1;r++){let[i,a]=dg[r],[o,s]=dg[r+1],c=o-i,l=s-a,u=Math.min(1,Math.max(0,((e-i)*c+(t-a)*l)/(c*c+l*l)));n=Math.min(n,Math.hypot(e-(i+c*u),t-(a+l*u)))}return n}var pg=[[-6,-4,4.5,1.1],[5,-5.5,3.6,.9],[-11,1.5,3,.55],[10.5,2,2.6,.5]];function mg(e,t){let n=ug(e,t),r=-2.8*hd(ag,1.14,n)+.55*hd(1.06,.9,n);r+=rg*hd(.98,.72,n),r+=ig*hd(.78,.5,n);for(let[n,i,a,o]of pg)r+=o*Math.exp(-(((e-n)**2+(t-i)**2)/(a*a)));return r+=(yd(e*.13+3,t*.13-2)-.5)*1.1*hd(.92,.6,n),r-=.1*Math.exp(-((fg(e,t)/.9)**2))*hd(.9,.7,n),r}var hg=e=>new W(e),gg={wet:hg(`#7d6c4d`),sand:hg(`#d9c698`),sand2:hg(`#c6ad7c`),dry:hg(`#a9a766`),grass:hg(`#5c7743`),grass2:hg(`#3f5b36`),dark:hg(`#2f4a2f`),path:hg(`#bfa578`),rock:hg(`#7c7a76`)};function _g(e,t,n,r,i){let a=yd(e*.35+11,t*.35+4),o=vd(e*1.6,t*1.6);n<.35?i.copy(gg.wet).lerp(gg.sand2,hd(-.2,.35,n)*.5):(i.copy(gg.sand).lerp(gg.sand2,a*.9),i.lerp(gg.dry,hd(.9,1.7,n+(a-.5)*.8)),i.lerp(o>.5?gg.grass:gg.grass2,hd(1.55,2.3,n+(a-.5)*.9)),i.lerp(gg.dark,hd(2.9,3.6,n+(o-.5)*.6)*.8));let s=Math.exp(-((fg(e,t)/.8)**2))*hd(.55,.85,n);return s>.01&&i.lerp(gg.path,Math.min(1,s*.85)),n>1.8&&vd(e*.5+40,t*.5)>.74&&i.lerp(gg.rock,.45),i}var vg=class{constructor({position:e=[0,0]}={}){this.x=e[0],this.z=e[1],this.group=new U,this.group.position.set(this.x,0,this.z),this.group.visible=!1,this.active=!1,this._rnd=gd(20261118),this._glowMap=Nf(),this._foamMap=Pf(),this._netMap=Ff(),this._glow=null,this._light=null,this._sway=[],this._foam=[],this._tmp=new Dn,this._buildLand(),this._buildFoam(),this._buildRocks(),this._buildVegetation(),this._buildTrees(),this._buildDriftwood(),this._buildRowboat(),this._buildNet(),this._buildDock()}_std(e,t={}){return new zo({color:e,roughness:.95,...t})}_box(e,t,n,r,i,a,o,s=this.group){let c=new K(new Qi(e,t,n),r);return c.position.set(i,a,o),c.castShadow=!0,s.add(c),c}_spot({uMin:e=0,uMax:t=.74,hMin:n=1.3,avoidPath:r=!0}={}){for(let i=0;i<60;i++){let i=(this._rnd()*2-1)*cg,a=(this._rnd()*2-1)*lg,o=ug(i,a);if(o<e||o>t)continue;let s=mg(i,a);if(!(s<n)&&!(r&&fg(i,a)<1.3)&&!(i>-1.5&&i<5.5&&a>5)&&!(Math.hypot(i+5.5,a-8)<3.6))return[i,s,a]}return null}_buildLand(){let e=new So(cg*2*1.2,lg*2*1.2,120,80);e.rotateX(-Math.PI/2);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new W;for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getZ(e),o=mg(i,a);t.setY(e,o),_g(i,a,o,ug(i,a),r),n[e*3]=r.r,n[e*3+1]=r.g,n[e*3+2]=r.b}e.setAttribute(`color`,new hr(n,3)),e.computeVertexNormals();let i=new K(e,this._std(`#ffffff`,{vertexColors:!0,roughness:1,flatShading:!0}));i.receiveShadow=!0,i.castShadow=!0,this.group.add(i)}_buildFoam(){if(this._foamMap){this._foamMap.wrapS=e,this._foamMap.repeat.set(3,1);for(let[e,t,n,r]of[[.97,1.12,.16,0],[1.02,1.22,.12,Math.PI]]){let i=new Float32Array(966),a=new Float32Array(644),o=[];for(let s=0;s<=160;s++){let c=s/160*Math.PI*2,l=sg(c),u=1+.025*Math.sin(c*9+r)+.015*Math.sin(c*17);for(let r=0;r<2;r++){let o=(r===0?e:t)*u,d=s*2+r;i.set([Math.cos(c)*cg*o*l,n,Math.sin(c)*lg*o*l],d*3),a.set([s/160,r],d*2)}s<160&&o.push(s*2,s*2+1,s*2+2,s*2+1,s*2+3,s*2+2)}let s=new kr;s.setAttribute(`position`,new hr(i,3)),s.setAttribute(`uv`,new hr(a,2)),s.setIndex(o);let c=new K(s,new ai({map:this._foamMap,color:`#f4fbff`,transparent:!0,opacity:.55,depthWrite:!1,side:2}));c.renderOrder=2,c.frustumCulled=!1,this.group.add(c),this._foam.push({mesh:c,phase:r})}}}_buildRocks(){let e=new bo(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.78+vd(n*2.3+3,i*2.3+r*2)*.5;t.setXYZ(e,n*a,r*a*.8,i*a)}e.computeVertexNormals();let n=new Oi(e,this._std(`#ffffff`,{flatShading:!0}),og.rocks);n.castShadow=!0;let r=this._tmp,i=new W;for(let e=0;e<og.rocks;e++){let t=e%2?this._spot({uMin:.55,uMax:.9,hMin:.4}):this._spot({uMax:.6,hMin:1.8});if(!t){r.scale.setScalar(1e-4),r.updateMatrix(),n.setMatrixAt(e,r.matrix);continue}let a=.35+this._rnd()*this._rnd()*1.5;r.position.set(t[0],t[1]+a*.25,t[2]),r.rotation.set(this._rnd()*.5,this._rnd()*6.28,this._rnd()*.5),r.scale.set(a*(1+this._rnd()*.5),a*(.7+this._rnd()*.3),a),r.updateMatrix(),n.setMatrixAt(e,r.matrix),i.set(`#6f6d6a`).lerp(hg(`#9a968e`),this._rnd()),t[1]>1.6&&this._rnd()>.45&&i.lerp(hg(`#566b3f`),.55),n.setColorAt(e,i)}this.group.add(n)}_buildVegetation(){let e=this._tmp,t=new W,n=new ea(.07,1,4,1);n.translate(0,.5,0);let r=new Oi(n,this._std(`#ffffff`,{roughness:1}),og.grass*8),i=0;for(let n=0;n<og.grass;n++){let n=this._spot({uMax:.82,hMin:1.05});if(!n)continue;let a=.55+this._rnd()*.7,o=hg(`#5b7a3f`).lerp(hg(`#b3a45f`),this._rnd()*(n[1]<1.8?.8:.4));for(let s=0;s<8&&i<og.grass*8;s++,i++){let s=this._rnd()*6.28,c=this._rnd()*.45;e.position.set(n[0]+Math.cos(s)*c,n[1]-.05,n[2]+Math.sin(s)*c),e.rotation.set((this._rnd()-.5)*.5,0,.25+this._rnd()*.35),e.scale.set(1,a*(.6+this._rnd()*.7),1),e.updateMatrix(),r.setMatrixAt(i,e.matrix),t.copy(o).offsetHSL(0,0,(this._rnd()-.5)*.08),r.setColorAt(i,t)}}r.count=i,this.group.add(r);let a=new Oi(new bo(1,1),this._std(`#ffffff`,{roughness:1,flatShading:!0}),og.shrubs);a.castShadow=!0;for(let n=0;n<og.shrubs;n++){let r=this._spot({uMax:.72,hMin:1.6});if(!r){e.scale.setScalar(1e-4),e.updateMatrix(),a.setMatrixAt(n,e.matrix);continue}let i=.55+this._rnd()*.9;e.position.set(r[0],r[1]+i*.35,r[2]),e.rotation.set(0,this._rnd()*6.28,0),e.scale.set(i*1.2,i*.7,i),e.updateMatrix(),a.setMatrixAt(n,e.matrix),t.set(`#3b5a3f`).lerp(hg(`#6b7d3f`),this._rnd()*.7).lerp(hg(`#2c4a35`),this._rnd()*.4),a.setColorAt(n,t)}this.group.add(a);let o=new Oi(new Eo(.09,5,4),new ai({color:`#ffffff`}),og.flowers),s=[`#f2d36b`,`#f4efe0`,`#b9a2d8`,`#e79a7a`];for(let n=0;n<og.flowers;n++){let r=this._spot({uMax:.7,hMin:1.7});if(!r){e.scale.setScalar(1e-4),e.updateMatrix(),o.setMatrixAt(n,e.matrix);continue}e.position.set(r[0],r[1]+.25+this._rnd()*.25,r[2]),e.rotation.set(0,0,0),e.scale.setScalar(.8+this._rnd()*.7),e.updateMatrix(),o.setMatrixAt(n,e.matrix),o.setColorAt(n,t.set(s[Math.floor(this._rnd()*s.length)]))}this.group.add(o)}_buildTrees(){let e=this._std(`#5b4631`),t=[this._std(`#44663a`,{flatShading:!0}),this._std(`#55743f`,{flatShading:!0})];for(let[n,r,i]of[[-8.2,-1.6,3.6],[-3.4,-5.2,2.9],[7.4,-2.4,3.3],[-11.4,3.3,2.4]]){let a=mg(n,r)-.1,o=new U;o.position.set(n,a,r);let s=new da([new V(0,0,0),new V(-.1,i*.4,.15),new V(-.7,i*.8,-.1),new V(-1.4,i,0)]),c=new K(new Oo(s,10,.17,6),e);c.castShadow=!0,o.add(c);let l=new U;l.position.copy(s.getPoint(1));for(let e=0;e<4;e++){let n=new K(new bo(1,1),t[e%2]),r=e/4*6.28+.6;n.position.set(Math.cos(r)*.9+-.5,e%2*.25,Math.sin(r)*.8),n.scale.set(1.5-e*.1,.8,1.2),n.castShadow=!0,l.add(n)}o.add(l),this.group.add(o),this._sway.push({crown:l,phase:n})}}_buildDriftwood(){let e=this._std(`#a79b86`,{roughness:1});for(let t=0;t<og.logs;t++){let t=this._spot({uMin:.74,uMax:.9,hMin:.25,avoidPath:!0});if(!t)continue;let n=new K(new q(.09,.14,.9+this._rnd()*1.8,6),e);n.rotation.set(Math.PI/2+(this._rnd()-.5)*.2,0,this._rnd()*3.14),n.position.set(t[0],t[1]+.12,t[2]),n.castShadow=!0,this.group.add(n)}}_buildRowboat(){let e=new U,t=new Eo(1,28,12,0,Math.PI*2,0,Math.PI/2),n=t.attributes.position,r=new Float32Array(n.count*3),i=hg(`#7a5232`),a=hg(`#6a4527`),o=new W;for(let e=0;e<n.count;e++){let t=n.getX(e),s=n.getY(e),c=n.getZ(e),l=Math.abs(t);c*=1-.7*l*l*l,s+=.18*t*t,n.setXYZ(e,t,s,c);let u=Math.floor(Math.acos(Math.min(1,Math.max(-1,n.getY(e)/1.3)))*9);o.copy(u%2?i:a).offsetHSL(0,0,(_d(u,3)-.5)*.04),r[e*3]=o.r,r[e*3+1]=o.g,r[e*3+2]=o.b}t.setAttribute(`color`,new hr(r,3)),t.computeVertexNormals();let s=new K(t,this._std(`#ffffff`,{vertexColors:!0}));s.scale.set(2.4,.78,.95),s.castShadow=!0,e.add(s);let c=this._box(4.4,.1,.12,this._std(`#4a301b`),0,.78,0,e);c.rotation.z=0;let l=new K(new Do(1,.03,4,40,Math.PI),this._std(`#41667a`));l.scale.set(2.35,.55,.92),l.rotation.set(0,0,0),l.position.y=.1,l.rotation.x=Math.PI/2,e.add(l);let u=-5.5;e.position.set(u,mg(u,8)-.02,8),e.rotation.set(.04,.35,-.03),this.group.add(e);let d=this._std(`#a58660`);for(let[e,t,n]of[[-3.3,6.2,.9],[-3.8,6.9,1.05]]){let r=new U;r.add(new K(new q(.04,.05,2.3,6).rotateZ(Math.PI/2),d));let i=this._box(.55,.05,.22,d,1.35,0,0,r);i.castShadow=!0,r.position.set(e,mg(e,t)+.08,t),r.rotation.y=n,this.group.add(r)}}_buildNet(){let t=this._std(`#6b5237`),n=-9.5;for(let e of[5.6,8.6]){let r=new K(new q(.07,.1,2.3,6),t);r.position.set(n,mg(n,e)+1,e),r.castShadow=!0,this.group.add(r)}if(!this._netMap)return;this._netMap.wrapS=this._netMap.wrapT=e;let r=new So(3,1.3,14,5),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e)/3+.5;i.setZ(e,Math.sin(t*Math.PI*3)*.05),i.setY(e,i.getY(e)-Math.sin(t*Math.PI)*.22*(1-(i.getY(e)+.65)/1.3))}r.computeVertexNormals();let a=new K(r,new ai({map:this._netMap,transparent:!0,alphaTest:.2,side:2,color:`#b9a27a`}));a.rotation.y=Math.PI/2,a.position.set(n,mg(n,14.2/2)+1.85,14.2/2),this.group.add(a)}_buildDock(){let e=Z.z1-Z.z0,t=(Z.z0+Z.z1)/2,n=Z.w/2,r=new Qi(Z.w,.1,.34),i=Math.floor(e/.4),a=new Oi(r,this._std(`#ffffff`,{roughness:1}),i);a.castShadow=!0,a.receiveShadow=!0;let o=this._tmp,s=new W;for(let e=0;e<i;e++)o.position.set(Z.x+(_d(e,1)-.5)*.04,Z.y+(_d(e,2)-.5)*.025,Z.z0+.2+e*.4),o.rotation.set(0,(_d(e,3)-.5)*.02,0),o.scale.set(1,1,1),o.updateMatrix(),a.setMatrixAt(e,o.matrix),s.set(`#b99a6c`).lerp(hg(`#8f764f`),_d(e,4)*.7).offsetHSL(0,0,(_d(e,5)-.5)*.04),a.setColorAt(e,s);this.group.add(a);let c=this._std(`#6d5436`);for(let r of[-1,1])this._box(.16,.2,e,c,Z.x+r*(n-.12),Z.y-.16,t);let l=this._std(`#4f3b27`),u=[];for(let e=Z.z0+.6;e<Z.z1;e+=2.2)u.push(e);u.push(Z.z1-.2);for(let e of u)for(let t of[-1,1]){let r=new K(new q(.13,.17,3.6,7),l);r.position.set(Z.x+t*(n-.12),Z.y-1.6,e),r.castShadow=!0,this.group.add(r)}let d=this._std(`#cdb98b`,{roughness:1}),f=u.slice(-4);for(let e of[-1]){for(let t of f){let r=new K(new q(.06,.06,.75,5),l);r.position.set(Z.x+e*(n-.12),Z.y+.4,t),this.group.add(r)}for(let t=0;t<f.length-1;t++){let r=new V(Z.x+e*(n-.12),Z.y+.72,f[t]),i=new V(Z.x+e*(n-.12),Z.y+.72,f[t+1]),a=r.clone().lerp(i,.5);a.y-=.14;let o=new Da(r,a.clone().setY(a.y-.06),i);this.group.add(new K(new Oo(o,8,.025,4),d))}}let p=new K(new q(.34,.3,.8,10),this._std(`#7a4f2c`));p.position.set(Z.x+.5,Z.y+.45,Z.z0+1.1),p.castShadow=!0,this.group.add(p);for(let e of[-.22,.22]){let t=new K(new Do(.33,.02,4,12),this._std(`#3b3b3e`));t.rotation.x=Math.PI/2,t.position.set(Z.x+.5,Z.y+.45+e,Z.z0+1.1),this.group.add(t)}let m=this._std(`#9a7a4c`);this._box(.6,.5,.6,m,Z.x-.45,Z.y+.3,Z.z0+1.7).rotation.y=.3,this._box(.45,.4,.45,m,Z.x-.4,Z.y+.75,Z.z0+1.72).rotation.y=-.2;let h=Z.x+n-.2,g=Z.z1-.4,_=new K(new q(.06,.09,2.7,6),this._std(`#4a3626`));_.position.set(h,Z.y+1.35,g),_.castShadow=!0,this.group.add(_),this._box(.5,.06,.06,this._std(`#4a3626`),h-.22,Z.y+2.62,g);let v=new V(h-.44,Z.y+2.35,g);this._box(.02,.3,.02,this._std(`#2b2b2b`),v.x,Z.y+2.5,g);let y=new K(new Eo(.17,10,8),new ai({color:`#ffe2a0`}));y.position.copy(v),this.group.add(y);let b=this._std(`#2a2a2e`);for(let[e,t]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let n=new K(new q(.012,.012,.42,4),b);n.position.set(v.x+e*.13,v.y,v.z+t*.13),this.group.add(n)}let x=new K(new ea(.22,.14,8),b);if(x.position.set(v.x,v.y+.27,v.z),this.group.add(x),this._glowMap){let e=new Yr(new Fr({map:this._glowMap,color:`#ffd990`,transparent:!0,opacity:.45,depthWrite:!1,blending:2}));e.scale.setScalar(4.2),e.position.copy(v),this.group.add(e),this._glow=e}let S=new Cs(`#ffd990`,.8,30,1.6);S.position.copy(v),this.group.add(S),this._light=S}setActive(e){this.active=e,this.group.visible=e}getObstacles(){let e=Z.w/2+.2;return{boxes:[{minX:this.x+Z.x-e,maxX:this.x+Z.x+e,minZ:this.z+Z.z0,maxZ:this.z+Z.z1}],circles:[],ellipses:[{x:this.x,z:this.z,rx:cg,rz:lg,fall:2.5}]}}addTo(e){e.add(this.group)}update(e){if(!this.active)return;let t=Math.sin(e*1.3);this._glow&&(this._glow.material.opacity=.4+.06*t),this._light&&(this._light.intensity=.8+.12*t);for(let t of this._sway)t.crown.rotation.z=Math.sin(e*.7+t.phase)*.035,t.crown.rotation.x=Math.sin(e*.53+t.phase*2)*.025;for(let t of this._foam){let n=.5+.5*Math.sin(e*.9+t.phase);t.mesh.material.opacity=.25+.4*n,t.mesh.scale.set(1+.018*n,1,1+.018*n)}}dispose(){this.group.traverse(e=>{e.geometry?.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of t)e.dispose()}),this._glowMap?.dispose(),this._foamMap?.dispose(),this._netMap?.dispose(),this.group.removeFromParent()}},yg=class{constructor({position:e,radius:t=14,holdTime:n=3.5,maxSpeed:r=1.3}){this.position=e,this.radius=t,this.holdTime=n,this.maxSpeed=r,this.progress=0,this._done=!1}update(e,t,n){let r=Math.hypot(t.x-this.position.x,t.z-this.position.z)<=this.radius,i=n<=this.maxSpeed;return this._done?{inside:r,slow:i,progress:1,done:!1}:(r&&i?this.progress+=e/this.holdTime:r?this.progress-=e/this.holdTime*.8:this.progress-=e/this.holdTime*3,this.progress=Math.min(Math.max(this.progress,0),1),this.progress>=1?(this._done=!0,{inside:r,slow:i,progress:1,done:!0}):{inside:r,slow:i,progress:this.progress,done:!1})}reset(){this.progress=0,this._done=!1}},bg=class{constructor({minX:e=-1/0,maxX:t=1/0,minZ:n=-1/0,maxZ:r=1/0,warn:i=14}={}){this.minX=e,this.maxX=t,this.minZ=n,this.maxZ=r,this.warn=i}include(e,t,n=0){Number.isFinite(e)&&Number.isFinite(t)&&(this.minX=Math.min(this.minX,e-n),this.maxX=Math.max(this.maxX,e+n),this.minZ=Math.min(this.minZ,t-n),this.maxZ=Math.max(this.maxZ,t+n))}resolve(e){let t=!1;return e.x<this.minX?(e.x=this.minX,t=!0):e.x>this.maxX&&(e.x=this.maxX,t=!0),e.z<this.minZ?(e.z=this.minZ,t=!0):e.z>this.maxZ&&(e.z=this.maxZ,t=!0),t}distanceToEdge(e){return Math.min(e.x-this.minX,this.maxX-e.x,e.z-this.minZ,this.maxZ-e.z)}isNear(e){return this.distanceToEdge(e)<this.warn}},xg={master:.12,sfx:.8,ambience:.7,music:.6,sea:.5,wash:.3,wind:.16,wake:.08,fire:.1,surf:.3,fizz:.05,gull:.3,bell:.07,pluck:.2,reverb:.35},Sg={harbor:{key:110,bright:4200,scale:[0,3,5,7,10],beat:1,skip:.1,progs:[[0,`minor`],[-4,`major`],[3,`major`],[-2,`major`],[-5,`minor`],[-7,`minor`]]},sea:{key:146.8,bright:4600,scale:[0,3,5,7,10],beat:.85,skip:.1,progs:[[0,`minor`],[-4,`major`],[3,`major`],[-2,`major`],[-5,`minor`],[-7,`minor`]]},island:{key:110,bright:2600,scale:[0,1,3,7,8],beat:1.3,skip:.28,progs:[[0,`minor`],[1,`major`],[-2,`minor`],[-4,`minor`],[-5,`major`]]},home:{key:110,bright:5200,scale:[0,2,4,7,9],beat:1.05,skip:.1,progs:[[0,`open`],[-4,`open`],[3,`open`],[-2,`open`],[-7,`open`]]}};function Cg(e,t,n){let r={minor:[0,3,7],major:[0,4,7],open:[0,7,12]}[n],i=e*2**(t/12);return[i,...r.map(e=>i*2**((e+12)/12))]}var Q=(e,t)=>e+Math.random()*(t-e),wg=e=>e[Math.floor(Math.random()*e.length)],Tg=(e,t,n)=>Math.min(n,Math.max(t,e)),Eg=[[0,1,2,3,2,1],[0,2,3,5,3,2],[0,1,3,4,3,1,2],[0,3,2,4,2,3,5],[0,1,2,4,5,4,2,1]],Dg=class{constructor({settings:e=null}={}){this.settings=e,this.ctx=null,this._mood=null,this._paused=!1,this._castPower=.6,this._reel=!1,this._reelHeld=!1,this._reelTimer=0,this._charge=null,this._next={creak:0,gull:0,pop:0,wave:0,bar:0,bell:0},this._progIdx=0,this._barsLeft=2,this._chord=null,this._pluckCache=new Map,this._phases=Array.from({length:6},()=>Math.random()*6.283),this._unlock=()=>{this.unlock(),this.ctx?.state===`running`&&this._removeUnlockListeners()},this._onVisibility=()=>{this.ctx&&(document.hidden?this.ctx.suspend?.():this._paused||this.ctx.resume?.())},window.addEventListener(`pointerdown`,this._unlock),window.addEventListener(`keydown`,this._unlock),document.addEventListener(`visibilitychange`,this._onVisibility),this._unsubscribe=e?.onChange?.(()=>this._applyVolume())}_removeUnlockListeners(){window.removeEventListener(`pointerdown`,this._unlock),window.removeEventListener(`keydown`,this._unlock)}unlock(){if(this.ctx){this.ctx.state===`suspended`&&!this._paused&&this.ctx.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this._build(),this._paused||this.ctx.resume?.()}catch(e){console.warn(`[AudioSystem] áudio indisponível:`,e),this.ctx=null}}setPaused(e){this._paused=!!e,this.ctx&&(this._paused?this.ctx.suspend?.():document.hidden||this.ctx.resume?.())}_build(){let e=this.ctx;this.master=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-20,t.knee.value=24,t.ratio.value=3,t.attack.value=.01,t.release.value=.35,t.connect(this.master),this.master.connect(e.destination),this.bus={};for(let[n,r]of Object.entries({sfx:xg.sfx,amb:xg.ambience})){let i=e.createGain();i.gain.value=r,i.connect(t),this.bus[n]=i}let n=e.createGain();n.gain.value=xg.music,this.musicLP=e.createBiquadFilter(),this.musicLP.type=`lowpass`,this.musicLP.frequency.value=Sg.harbor.bright,this.musicLP.Q.value=.4,n.connect(this.musicLP),this.musicLP.connect(t),this.bus.music=n;let r=e.createConvolver();r.buffer=this._impulse(3);let i=e.createGain();i.gain.value=xg.reverb,this.musicLP.connect(i),i.connect(r),r.connect(t),this._reverb=r,this._applyVolume(!0),console.info(`[Audio v2] volume geral máx. ${xg.master}, curva ao quadrado; menu em ${Math.round((this.settings?.volume??.7)*100)}%`),this._noise={white:this._noiseBuffer(`white`),pink:this._noiseBuffer(`pink`),brown:this._noiseBuffer(`brown`)},this.L={sea:this._loop(`brown`,`lowpass`,420,.5),wash:this._loop(`pink`,`bandpass`,900,.35),wind:this._loop(`pink`,`lowpass`,700,.4),wake:this._loop(`pink`,`bandpass`,1100,.4),fire:this._loop(`pink`,`highpass`,3500,.7),surf:this._loop(`pink`,`bandpass`,650,.35),fizz:this._loop(`white`,`highpass`,4500,.6)},this._mood=`harbor`,this._progIdx=0,this._chord=Cg(Sg.harbor.key,...Sg.harbor.progs[0]);let a=e.currentTime;this._next={creak:0,gull:a+Q(7,13),pop:0,wave:a+3,bar:a+Q(2.5,4.5),bell:a+Q(25,45)}}_impulse(e){let t=this.ctx,n=Math.floor(t.sampleRate*e),r=t.createBuffer(2,n,t.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),i=0;for(let e=0;e<n;e++)i+=.3*(Math.random()*2-1-i),t[e]=i*(1-e/n)**2.6}return r}_applyVolume(e=!1){if(!this.master)return;let t=Tg(this.settings?.volume??.7,0,1),n=xg.master*t*t,r=this.ctx.currentTime;e?this.master.gain.value=n:this.master.gain.setTargetAtTime(n,r,.05)}_noiseBuffer(e){let t=this.ctx,n=t.sampleRate,r=t.sampleRate*12,i=new Float32Array(r+n),a=0,o=0,s=0,c=0;for(let t=0;t<i.length;t++){let n=Math.random()*2-1;e===`white`?i[t]=n:e===`pink`?(a=.99765*a+n*.099046,o=.963*o+n*.2965164,s=.57*s+n*1.0526913,i[t]=(a+o+s+n*.1848)*.3):(c=(c+.02*n)/1.02,i[t]=c*3.5)}let l=t.createBuffer(1,r,t.sampleRate),u=l.getChannelData(0);u.set(i.subarray(0,r));for(let e=0;e<n;e++){let t=e/n*(Math.PI/2);u[e]=i[e]*Math.sin(t)+i[r+e]*Math.cos(t)}return l}_noiseOffset(e,t){return Math.random()*Math.max(0,this._noise[e].duration-t-.5)}_loop(e,t,n,r){let i=this.ctx,a=i.createBiquadFilter();a.type=t,a.frequency.value=n,a.Q.value=r;let o=i.createGain();o.gain.value=0,a.connect(o),o.connect(this.bus.amb);let s=[];for(let t of[1,1.013]){let n=i.createBufferSource();n.buffer=this._noise[e],n.loop=!0,n.playbackRate.value=t;let r=i.createGain();r.gain.value=.72,n.connect(r),r.connect(a),n.start(i.currentTime,Math.random()*n.buffer.duration),s.push(n)}return{src:s[0],sources:s,f:a,g:o}}update(e,t={}){let n=this.ctx;if(!n||n.state!==`running`)return;let r=n.currentTime,i=t.phase===`sailing`,a=t.scene===`cabin`,o=t.scene===`home`,s=!!t.fishing,c=t.mood===`island`,l=Math.min(Math.max(t.speed||0,0)/12,1),u=(e,t,n)=>.55*Math.sin(r*e+this._phases[0])+.3*Math.sin(r*t+this._phases[1])+.15*Math.sin(r*n+this._phases[2]),d=.5+.5*u(.45,.173,.071),f=(e,t,n=.5)=>e.setTargetAtTime(t,r,n);f(this.L.sea.g.gain,xg.sea*(a?.12:o?.7:i?1:.6)*(.85+.15*d)),f(this.L.sea.f.frequency,a?180:420,.6),f(this.L.wash.g.gain,xg.wash*.55*(a?.05:o?.9:i?.7:.5)*(.75+.25*d)),f(this.L.wind.f.frequency,500+450*l+200*u(.31,.117,.049),.8),f(this.L.wind.g.gain,xg.wind*(c?1.3:1)*(a?.1:i?.35+.65*l:.3)*(.7+.3*(.5+.5*u(.21,.087,.043))),1.2),f(this.L.wake.g.gain,i&&!s&&!t.scene?xg.wake*l*l:0,.6),f(this.L.fire.g.gain,a?xg.fire:0,.6),t.mood&&t.mood!==this._mood&&Sg[t.mood]&&this._setMood(t.mood);let p=this._next;if(r>=p.creak&&((a||i||o)&&this._creak(a?1:.7),p.creak=r+(a?Q(5,11):Q(10,22))),r>=p.gull&&(!a&&!c&&(this._gull(Q(.35,.9)),Math.random()<.3&&this._gull(Q(.6,1),Q(1,2.6))),p.gull=r+(o?Q(12,20):Q(16,28))),r>=p.pop&&(a&&this.play(`pop`),p.pop=r+Q(.12,.9)),r>=p.wave&&(this._surf(a?.08:o?1:i?.9:.75),p.wave=r+Q(7,13)),r>=p.bell){if(!a&&!o){let e=Sg[this._mood]??Sg.harbor,t=c?e.key*2:e.key*4*2**(wg([0,3,7])/12);this._bell({freq:t,far:Q(.6,.95)})}p.bell=r+Q(30,60)}if(r>=p.bar&&(p.bar=a?r+6:r+this._bar()),this._reel){this._reelTimer+=e;let t=this._reelHeld?.085:.24;this._reelTimer>=t&&(this._reelTimer=0,this._reelHeld?(this._burst({dur:.025,type:`highpass`,freq:2600,vol:.1}),this._tone({freq:95,dur:.03,type:`square`,vol:.03})):this._burst({dur:.06,type:`lowpass`,freq:1400,vol:.04}))}}_setMood(e){let t=this.ctx;this._mood=e,this._goChord(0),this._barsLeft=2,this.musicLP.frequency.setTargetAtTime(Sg[e].bright,t.currentTime,2),this._next.bar=t.currentTime+Q(2,4)}_goChord(e){let t=Sg[this._mood];this._progIdx=e,this._chord=Cg(t.key,...t.progs[e])}_nextChord(){let e=Sg[this._mood].progs.length,t=this._progIdx;if(t!==0&&Math.random()<.4)t=0;else for(;t===this._progIdx;)t=Math.floor(Math.random()*e);this._goChord(t)}_bar(){let e=Sg[this._mood]??Sg.harbor;if(this._barsLeft<=0)return this._barsLeft=2+Math.floor(Q(0,3)),Q(10,18);--this._barsLeft,this._nextChord();let[t,n,r,i]=this._chord,a=[t,n,r,i,n*2,r*2,i*2],o=e.beat*Q(.92,1.08),s=wg(Eg),c=0;if(s.forEach((t,n)=>{if(n>0&&Math.random()<e.skip){c+=o;return}let r=t===0?1.1:Q(.5,.8);this._pluck({freq:a[t],vol:xg.pluck*r,delay:Math.max(0,c+Q(-.02,.03))}),c+=o}),Math.random()<.55){let e=[n*2,r*2,i*2,n*4,r*4],t=Math.floor(Q(0,3)),a=o*Q(1.5,3),s=2+Math.floor(Q(0,3));for(let n=0;n<s;n++)this._pluck({freq:e[t],vol:xg.pluck*Q(.45,.62),delay:a}),t=Tg(t+wg([-1,-1,1,1,2,-2,0]),0,e.length-1),a+=o*Q(1.2,2.4)}return c+Q(1.5,4)}_pluckBuffer(e){let t=this._pluckCache.get(e);if(t)return t;let n=this.ctx,r=n.sampleRate,i=Math.floor(r*4),a=new Float32Array(i),o=r/e,s=0,c=0;for(let t=0;t<=e;t++)s+=.5*(Math.random()*2-1-s),a[t]=s,c+=s;c/=e+1;for(let t=0;t<=e;t++)a[t]-=c;let l=.5**(1/(o*1.4));for(let t=e+1;t<i;t++)a[t]=l*.5*(a[t-e]+a[t-e-1]);let u=0;for(let e=0;e<i;e++)u=Math.max(u,Math.abs(a[e]));let d=u>0?1/u:1,f=Math.floor(r*.5);for(let e=0;e<i;e++){let t=e>i-f?Math.cos((e-(i-f))/f*(Math.PI/2)):1;a[e]*=d*t}let p=n.createBuffer(1,i,r);return p.getChannelData(0).set(a),this._pluckCache.size>90&&this._pluckCache.delete(this._pluckCache.keys().next().value),this._pluckCache.set(e,p),p}_pluck({freq:e,vol:t=xg.pluck,delay:n=0,bus:r=`music`,pan:i=null}){let a=this.ctx,o=a.currentTime+n,s=Math.max(2,Math.round(a.sampleRate/e)),c=a.createBufferSource();c.buffer=this._pluckBuffer(s),c.playbackRate.value=e*s/a.sampleRate*(1+Q(-.0012,.0012));let l=a.createGain();l.gain.value=t,c.connect(l);let u=l;if(a.createStereoPanner){let e=a.createStereoPanner();e.pan.value=i??Q(-.35,.35),l.connect(e),u=e}u.connect(this.bus[r]),c.start(o)}_surf(e=.9){let t=this.ctx.currentTime,n=Q(2.4,4),r=Q(4.5,7.5),i=Q(.5,1)*e,{surf:a,fizz:o}=this.L;a.g.gain.setValueAtTime(a.g.gain.value,t),a.g.gain.linearRampToValueAtTime(xg.surf*i,t+n),a.g.gain.setTargetAtTime(0,t+n,r/3.5),a.f.frequency.setValueAtTime(a.f.frequency.value,t),a.f.frequency.linearRampToValueAtTime(Q(850,1200),t+n),a.f.frequency.setTargetAtTime(560,t+n,r/3),o.g.gain.setValueAtTime(o.g.gain.value,t),o.g.gain.setValueAtTime(o.g.gain.value,t+n*.7),o.g.gain.linearRampToValueAtTime(xg.fizz*i,t+n*1.05),o.g.gain.setTargetAtTime(0,t+n*1.05,r/4)}_gullWave(){if(this._gullWaveCache)return this._gullWaveCache;let e=new Float32Array(41),t=new Float32Array(41);for(let e=1;e<=40;e++)t[e]=1/e**.9*(e%2?1:.75);return this._gullWaveCache=this.ctx.createPeriodicWave(e,t),this._gullWaveCache}_gull(e=.7,t=0,n=null){let r=this.ctx,i=r.currentTime+t,a=r.createGain();a.gain.value=xg.gull*(1-.6*e);let o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.value=5800-3800*e,a.connect(o);let s=o;if(r.createStereoPanner){let e=r.createStereoPanner();e.pan.value=Q(-.7,.7),o.connect(e),s=e}s.connect(this.bus.amb);let c=r.createGain();c.gain.value=.08+.32*e,o.connect(c),c.connect(this._reverb);let l=Q(1250,1650),u=n??wg([`mew`,`kyow`,`kyow`,`long`]),d=[];if(u===`mew`){let e=1+Math.floor(Q(0,2));for(let t=0;t<e;t++)d.push({dur:Q(.45,.62),f:l*(1-t*.06),amp:1-t*.2,gap:Q(.2,.32),peakAt:.3,from:.8,to:.68})}else if(u===`kyow`){let e=2+Math.floor(Q(0,3));for(let t=0;t<e;t++)d.push({dur:Q(.26,.34),f:l*(1-t*.03),amp:1-t*.12,gap:Q(.12,.2),peakAt:.18,from:.7,to:.6})}else{let e=6+Math.floor(Q(0,3));for(let t=0;t<e;t++){let n=Math.sin((t+.7)/(e+.4)*Math.PI);d.push({dur:.24+t*.022,f:l*1.12*(1-t*.035),amp:.5+.5*n,gap:.15+t*.012,peakAt:.22,from:.72,to:.62})}}let f=i;for(let e of d)this._gullNote(f,e,a),f+=e.dur+e.gap}_gullNote(e,{dur:t,f:n,amp:r,peakAt:i,from:a,to:o},s){let c=this.ctx,l=new Float32Array(48),u=0;for(let e=0;e<48;e++){let r=e/47,s=r<i?a+(1.06-a)*Math.sin(r/i*(Math.PI/2)):1.06-(1.06-o)*((r-i)/(1-i))**.85;u+=(Q(-1,1)*.014-u)*.4,l[e]=n*s*(1+u+.012*Math.sin(r*t*2*Math.PI*31))}let d=this._gullWave(),f=c.createGain(),p=[0,9].map(n=>{let r=c.createOscillator();return r.setPeriodicWave(d),r.detune.value=n,r.frequency.setValueCurveAtTime(l,e,t),r.connect(f),r}),m=c.createGain();m.gain.value=.8;let h=c.createOscillator(),g=c.createGain();h.frequency.value=Q(60,85),g.gain.value=.2,h.connect(g),g.connect(m.gain);let _=c.createGain();_.gain.setValueAtTime(1e-4,e),_.gain.linearRampToValueAtTime(r,e+.03),_.gain.exponentialRampToValueAtTime(r*.55,e+t*.6),_.gain.exponentialRampToValueAtTime(1e-4,e+t);for(let[e,t,n]of[[1500,3.5,5],[2800,5,2.6],[4200,6,1.1]]){let r=c.createBiquadFilter();r.type=`bandpass`,r.frequency.value=e,r.Q.value=t;let i=c.createGain();i.gain.value=n,f.connect(r),r.connect(i),i.connect(m)}m.connect(_),_.connect(s);for(let n of[...p,h])n.start(e),n.stop(e+t+.05);let v=c.createBufferSource();v.buffer=this._noise.pink;let y=c.createBiquadFilter();y.type=`bandpass`,y.frequency.value=2800,y.Q.value=.9;let b=c.createGain();b.gain.setValueAtTime(1e-4,e),b.gain.linearRampToValueAtTime(.3*r,e+.03),b.gain.exponentialRampToValueAtTime(1e-4,e+t),v.connect(y),y.connect(b),b.connect(s),v.start(e,this._noiseOffset(`pink`,t)),v.stop(e+t+.05)}_bell({freq:e,vol:t=xg.bell,far:n=.6,strikes:r=2}){let i=this.ctx,a=i.currentTime,o=i.createGain();o.gain.value=t*(1-.5*n);let s=i.createBiquadFilter();s.type=`lowpass`,s.frequency.value=6e3-3800*n,o.connect(s),s.connect(this.bus.amb);let c=i.createGain();c.gain.value=.2+.4*n,s.connect(c),c.connect(this._reverb);let l=[[1,1,5],[2,.5,3.2],[2.76,.4,2.4],[5.4,.18,1.2],[8.93,.08,.7]];for(let t=0;t<r;t++){let n=a+t*Q(1.1,1.5),r=e*(t?.89:1);for(let[e,t,a]of l){let s=i.createOscillator(),c=i.createGain();s.type=`sine`,s.frequency.value=r*e,c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(t,n+.004),c.gain.exponentialRampToValueAtTime(1e-4,n+a),s.connect(c),c.connect(o),s.start(n),s.stop(n+a+.05)}}}_creak(e=1){let t=5+Math.floor(Q(0,7)),n=Q(260,520),r=0;for(let i=0;i<t;i++)this._burst({dur:Q(.025,.05),type:`bandpass`,freq:n*Q(.8,1.25),q:4,vol:.05*e*Q(.5,1),delay:r,kind:`pink`}),r+=Q(.035,.085);this._tone({freq:Q(110,150),to:Q(150,200),dur:r+.1,type:`triangle`,vol:.006*e,attack:.05})}fishingPhase(e){this.ctx&&(this._stopCharge(),this._reel=e===`reel`,this._reelTimer=0,e===`charging`?this._startCharge():e===`pickup`?this.play(`pickup`):e===`qte`?this.play(`bite`):e===`putaway`&&this.play(`stow`))}setCharge(e){this._castPower=e,this._charge&&this._charge.osc.frequency.setTargetAtTime(140+460*e,this.ctx.currentTime,.03)}setReel(e){this._reelHeld=!!e}_startCharge(){this._castPower=0;let e=this.ctx,t=e.createOscillator(),n=e.createBiquadFilter(),r=e.createGain();t.type=`triangle`,t.frequency.value=140,n.type=`lowpass`,n.frequency.value=900,r.gain.value=1e-4,r.gain.setTargetAtTime(.022,e.currentTime,.08),t.connect(n),n.connect(r),r.connect(this.bus.sfx),t.start(),this._charge={osc:t,g:r}}_stopCharge(){if(!this._charge)return;let{osc:e,g:t}=this._charge,n=this.ctx.currentTime;t.gain.setTargetAtTime(1e-4,n,.03),e.stop(n+.2),this._charge=null}_tone({freq:e,to:t=null,dur:n=.2,type:r=`sine`,vol:i=.1,attack:a=.005,delay:o=0,bus:s=`sfx`}){let c=this.ctx,l=c.currentTime+o,u=c.createOscillator(),d=c.createGain();u.type=r,u.frequency.setValueAtTime(e,l),t&&u.frequency.exponentialRampToValueAtTime(t,l+n),d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(i,l+a),d.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(d),d.connect(this.bus[s]),u.start(l),u.stop(l+n+.05)}_burst({dur:e=.2,type:t=`bandpass`,freq:n=1e3,to:r=null,q:i=1,vol:a=.1,attack:o=.005,delay:s=0,kind:c=`white`,bus:l=`sfx`}){let u=this.ctx,d=u.currentTime+s,f=u.createBufferSource();f.buffer=this._noise[c];let p=u.createBiquadFilter();p.type=t,p.Q.value=i,p.frequency.setValueAtTime(n,d),r&&p.frequency.exponentialRampToValueAtTime(r,d+e);let m=u.createGain();m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(a,d+o),m.gain.exponentialRampToValueAtTime(1e-4,d+e),f.connect(p),p.connect(m),m.connect(this.bus[l]),f.start(d,this._noiseOffset(c,e)),f.stop(d+e+.05)}_lineZing(e=.6){let t=Tg(e,0,1),n=.55+.5*t,r=2600+1400*t;this._burst({dur:.06,type:`highpass`,freq:3e3,q:.7,vol:.08,attack:.002}),this._tone({freq:r,to:r*.55,dur:n,type:`sine`,vol:.04,attack:.02,delay:.02}),this._tone({freq:r*1.5,to:r*.8,dur:n*.8,type:`sine`,vol:.011,attack:.02,delay:.03}),this._burst({dur:n,type:`bandpass`,freq:r*.9,to:r*.5,q:6,vol:.05,attack:.03,delay:.02});let i=Math.round(10+8*t),a=.03,o=.022;for(let e=0;e<i;e++)this._tone({freq:2300-e*28,to:1700-e*22,dur:.02,type:`triangle`,vol:.032*(1-e/(i*1.3)),delay:a}),a+=o,o*=1.12}play(e){let t=this.ctx;if(!t||t.state!==`running`)return;let n=(Sg[this._mood]??Sg.harbor).scale;switch(e){case`tick`:{let e=440*2**(wg(n)/12)*wg([1,1,2]);this._tone({freq:e,dur:.05,type:`sine`,vol:.04}),this._tone({freq:e*2,dur:.025,type:`sine`,vol:.008});break}case`tickYou`:{let e=220*2**(wg(n)/12)*wg([1,1,2]);this._tone({freq:e,dur:.05,type:`sine`,vol:.045}),this._tone({freq:e*2,dur:.025,type:`sine`,vol:.008});break}case`advance`:this._tone({freq:523.3,to:659.3,dur:.08,type:`triangle`,vol:.05});break;case`ui`:this._tone({freq:440,dur:.18,type:`sine`,vol:.07}),this._tone({freq:659.3,dur:.22,type:`sine`,vol:.045,delay:.06}),this._tone({freq:1318.5,dur:.12,type:`sine`,vol:.012,delay:.06});break;case`page`:this._burst({dur:.22,type:`bandpass`,freq:3200,to:1400,q:.8,vol:.12}),this._burst({dur:.12,type:`highpass`,freq:4e3,vol:.05,delay:.14});break;case`door`:this._creak(1.6),this._burst({dur:.25,type:`lowpass`,freq:260,vol:.3,delay:.5,kind:`brown`});break;case`creak`:this._creak(1);break;case`pop`:this._burst({dur:.03+Math.random()*.03,type:`highpass`,freq:Q(1800,3500),vol:Q(.04,.16)});break;case`gull`:this._gull(Q(.2,.8));break;case`pickup`:this._burst({dur:.16,type:`bandpass`,freq:1500,q:1.2,vol:.08}),this._tone({freq:200,to:260,dur:.1,type:`triangle`,vol:.05,delay:.06});break;case`cast`:this._burst({dur:.3,type:`bandpass`,freq:600,to:2200,q:1.5,vol:.08}),this._lineZing(this._castPower);break;case`splash`:this._burst({dur:.5,type:`lowpass`,freq:1800,to:400,vol:.26,kind:`pink`}),this._tone({freq:300,to:760,dur:.1,type:`sine`,vol:.06,delay:.04});break;case`bite`:this._pluck({freq:659.3,vol:.3,bus:`sfx`,pan:0}),this._pluck({freq:880,vol:.3,bus:`sfx`,pan:0,delay:.12}),this._burst({dur:.25,type:`lowpass`,freq:1200,vol:.12,kind:`pink`});break;case`catch`:[440,523.3,659.3,880].forEach((e,t)=>this._pluck({freq:e,vol:.3,bus:`sfx`,pan:0,delay:t*.1})),this._burst({dur:.5,type:`lowpass`,freq:2e3,to:500,vol:.2,kind:`pink`,delay:.05});break;case`lost`:this._pluck({freq:392,vol:.3,bus:`sfx`,pan:0}),this._pluck({freq:293.7,vol:.3,bus:`sfx`,pan:0,delay:.2}),this._burst({dur:.3,type:`lowpass`,freq:900,vol:.1,kind:`pink`});break;case`stow`:this._burst({dur:.2,type:`bandpass`,freq:900,to:300,vol:.09});break;case`bottle`:this._tone({freq:2200,dur:.4,type:`sine`,vol:.05}),this._tone({freq:3310,dur:.3,type:`sine`,vol:.03,delay:.02}),this._tone({freq:320,to:120,dur:.09,type:`sine`,vol:.16,delay:.18}),this._burst({dur:.2,type:`bandpass`,freq:3e3,vol:.05,delay:.4});break;case`relic`:this._bell({freq:880,vol:.09,far:.1,strikes:1}),this._burst({dur:.18,type:`lowpass`,freq:600,vol:.12,kind:`brown`});break;case`rescue`:this._burst({dur:.7,type:`lowpass`,freq:1600,to:300,vol:.28,kind:`pink`}),[220,329.6,440,659.3].forEach((e,t)=>this._pluck({freq:e,vol:.3,bus:`sfx`,pan:0,delay:.5+t*.16}))}}dispose(){this._removeUnlockListeners(),document.removeEventListener(`visibilitychange`,this._onVisibility),this._unsubscribe?.(),this._stopCharge?.(),this.ctx?.close?.(),this.ctx=null}},Og=`
.mdh-rb { position: fixed; left: 50%; top: 11vh; transform: translateX(-50%); z-index: 10; display: none; flex-direction: column; align-items: center; gap: 6px;
  font-family: Georgia, 'Times New Roman', serif; color: #f6ead2; text-shadow: 0 1px 4px rgba(0,0,0,0.8); pointer-events: none; }
.mdh-rb-label { font-size: 19px; }
.mdh-rb-track { width: min(340px, 70vw); height: 12px; border-radius: 8px; background: rgba(10, 8, 10, 0.65); border: 1px solid rgba(255, 214, 150, 0.5); overflow: hidden; }
.mdh-rb-fill { height: 100%; width: 0; background: linear-gradient(90deg, #ff8a5a, #ffd27a); transition: width 0.1s linear; }
.mdh-rb.fast .mdh-rb-fill { background: linear-gradient(90deg, #7a3a2a, #a85a3a); }
`,kg=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},Ag=class{constructor(){this._style=kg(`style`),this._style.textContent=Og,document.head.appendChild(this._style),this.root=kg(`div`,`mdh-rb`),this.labelEl=kg(`div`,`mdh-rb-label`);let e=kg(`div`,`mdh-rb-track`);this.fillEl=kg(`div`,`mdh-rb-fill`),e.appendChild(this.fillEl),this.root.append(this.labelEl,e),document.body.appendChild(this.root),this._shown=!1}show({progress:e,slow:t}){this._shown||(this._shown=!0,this.root.style.display=`flex`),this.root.classList.toggle(`fast`,!t),this.labelEl.textContent=t?`Fique parado perto dos destroços…`:`Devagar: reduza para puxar o náufrago`,this.fillEl.style.width=`${Math.round(e*100)}%`}hide(){this._shown&&(this._shown=!1,this.root.style.display=`none`)}dispose(){this.root.remove(),this._style.remove()}},jg=`#2b1d12`,Mg=0,Ng=e=>e.toFixed(1);function Pg(e){let t=e.glass??`#6b9a74`,n=e.paper??`#f1e6c8`,r=e.ink??jg,i=e.sealColor??`#a23a2a`,a=e.torn?`M52 52 L68 52 L68 60 L65 63 L68 68 L64 72 L68 78 L68 92 L52 92Z`:`M52 52 L68 52 L68 92 L52 92Z`,o=``;if(e.scribble)o=`<path d="M54 58 l4 -3 l3 5 l3 -5 l3 4 M54 68 l5 3 l-3 4 l5 1 M60 82 l3 -4 l4 5" fill="none" stroke="${r}" stroke-width="1.4" opacity=".7"/>`;else for(let t of[59,65,71,77,83])o+=`<path d="M55 ${t} H${e.torn&&t%2?63:65}" stroke="${r}" stroke-width="1.3" opacity=".6"/>`;let s;return s=e.seal===`wax`?`<path d="M49 27 Q45 8 60 8 Q75 8 71 27 Q72 34 62 32 Q60 36 56 32 Q48 33 49 27Z" fill="${i}"/>`+(e.mark?`<path d="M60 14 V26 M54 20 H66" stroke="#f1e6c8" stroke-width="2.2" opacity=".7" fill="none"/>`:`<circle cx="60" cy="20" r="4" fill="none" stroke="#f1e6c8" stroke-width="1.6" opacity=".45"/>`):e.seal===`tar`?`<path d="M50 26 Q48 10 60 10 Q72 10 70 26 Q70 31 60 31 Q50 31 50 26Z" fill="#2a2622"/>`:`<rect x="53" y="9" width="14" height="16" rx="2" fill="#9a7448"/><path d="M56 13 H64 M56 18 H64" stroke="${jg}" stroke-width="1" opacity=".4"/>`,`<g transform="rotate(-18 60 62)">
  <path d="${a}" fill="${n}"/>
  <g stroke="none">${o}</g>
  <path d="M44 46 L44 98 Q44 107 53 107 L67 107 Q76 107 76 98 L76 46 Q76 39 66 33 L66 22 L54 22 L54 33 Q44 39 44 46Z" fill="${t}" fill-opacity=".6"/>
  <path d="M49 52 V94" stroke="#fff" stroke-width="2.6" opacity=".4" fill="none" stroke-linecap="round"/>
  ${s}
</g>`}function Fg(){let e=``;for(let t of[50,58,66,74,82])e+=`<path d="M${Ng(32+Math.abs(t-66)*.4)} ${t} Q60 ${t+3} ${Ng(88-Math.abs(t-66)*.4)} ${t}" fill="none" stroke="${jg}" stroke-width="1" opacity=".3"/>`;return`<path d="M47 40 Q60 2 73 40" fill="none" stroke="#8a6a44" stroke-width="5"/>
  <path d="M47 40 Q60 2 73 40" fill="none" stroke="${jg}" stroke-width="1.2" opacity=".5"/>
  <ellipse cx="60" cy="68" rx="32" ry="33" fill="#c79a5f"/>
  ${e}
  <ellipse cx="60" cy="68" rx="32" ry="33" fill="none"/>
  <text x="60" y="75" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#3a1d0e" stroke="none">T.B.</text>`}function Ig(){return`<path d="M86 52 Q110 52 110 70 Q110 88 86 88" fill="none" stroke="${jg}" stroke-width="9"/>
  <path d="M86 52 Q110 52 110 70 Q110 88 86 88" fill="none" stroke="#e8e2d0" stroke-width="5" stroke-linecap="round"/>
  <path d="M32 40 L32 92 Q32 102 42 102 L78 102 Q88 102 88 92 L88 40Z" fill="#e8e2d0"/>
  <path d="M32 40 H88" stroke="#2f4f7a" stroke-width="6"/>
  <ellipse cx="60" cy="40" rx="28" ry="7" fill="#5a3a22"/>
  <path d="M40 74 l5 7 l-6 3Z M70 90 l5 4 l-6 2Z M80 62 l3 5 l-5 1Z" fill="#6a5a48" stroke="none"/>
  <path d="M38 50 V94" stroke="#fff" stroke-width="3" opacity=".45" fill="none" stroke-linecap="round"/>`}function Lg(){let e=``;for(let t=0;t<12;t++){let n=t*Math.PI/6,r=t%3==0?20:23;e+=`<path d="M${Ng(60+Math.sin(n)*r)} ${Ng(64-Math.cos(n)*r)} L${Ng(60+Math.sin(n)*26)} ${Ng(64-Math.cos(n)*26)}" stroke="${jg}" stroke-width="${t%3==0?2.2:1.2}" fill="none"/>`}return`<circle cx="60" cy="14" r="7" fill="none" stroke="#b8862c" stroke-width="3"/>
  <rect x="53" y="19" width="14" height="10" rx="2" fill="#d9a93c"/>
  <circle cx="60" cy="64" r="35" fill="#d9a93c"/>
  <circle cx="60" cy="64" r="28" fill="#f1e6c8"/>
  ${e}
  <path d="M60 64 L71.3 72.2" stroke="${jg}" stroke-width="3" fill="none"/>
  <path d="M60 64 L80.9 57.2" stroke="${jg}" stroke-width="2" fill="none"/>
  <circle cx="60" cy="64" r="2.6" fill="${jg}"/>
  <path d="M46 48 L57 62 L51 78" fill="none" stroke="${jg}" stroke-width="1.2" opacity=".5"/>`}function Rg(){return`<path d="M62 20 L62 72 Q62 98 40 98 Q22 98 22 78" fill="none" stroke="${jg}" stroke-width="12"/>
  <path d="M62 20 L62 72 Q62 98 40 98 Q22 98 22 78" fill="none" stroke="#e0b23e" stroke-width="7"/>
  <path d="M22 80 L12 66 L31 68Z" fill="#e0b23e"/>
  <circle cx="62" cy="14" r="7" fill="none" stroke="${jg}" stroke-width="9"/>
  <circle cx="62" cy="14" r="7" fill="none" stroke="#e0b23e" stroke-width="4.5"/>
  <path d="M66 34 V70" stroke="#fff" stroke-width="2" opacity=".5" fill="none" stroke-linecap="round"/>
  <path d="M86 28 l6 -6 M92 40 h8 M84 16 v-7" stroke="#d9a93c" stroke-width="2.4" fill="none"/>`}function zg(){let e=``;for(let t=0;t<6;t++){let n=30+t*11,r=54-t*1.2;e+=`<path d="M${n} ${Ng(r)} l7 8 M${n} ${Ng(r+8)} l7 -8" stroke="#6a4a30" stroke-width="2.2" fill="none"/>`}return`<path d="M18 28 L52 22 L100 24 L103 52 L99 86 L60 92 L24 98 L20 62Z" fill="#e2d5b0"/>
  <path d="M26 34 L96 30 M26 90 L96 84" stroke="#6a4a30" stroke-width="1.6" stroke-dasharray="5 4" fill="none" opacity=".7"/>
  ${e}
  <path d="M20 62 L22 60 L19 56" fill="none" stroke="${jg}" stroke-width="1.2" opacity=".5"/>`}var Bg={bottle:Pg,buoy:Fg,mug:Ig,watch:Lg,hook:Rg,patch:zg};function Vg(e={},{width:t=120,upright:n=!1}={}){let r=`ia${Mg++}`,i=(Bg[e.shape]??Bg.bottle)(e);return n&&(e.shape??`bottle`)===`bottle`&&(i=i.replace(`rotate(-18 60 62)`,`rotate(0 60 62)`)),`<svg viewBox="0 0 120 120" width="${t}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><filter id="${r}w"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></defs>
<g filter="url(#${r}w)" stroke="${jg}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${i}</g>
</svg>`}var Hg=`
.mdh-jr { position: fixed; inset: 0; z-index: 28; display: none; align-items: center; justify-content: center; background: rgba(4, 10, 18, 0.55);
  font-family: Georgia, 'Times New Roman', serif; color: #2b1d12; }
.mdh-jr-book { width: min(880px, 94vw); max-height: 86vh; display: flex; flex-direction: column; padding: 22px 28px 20px;
  background: linear-gradient(#efe3c6, #e2d2ac); border: 3px double #6b4a2b; border-radius: 6px;
  box-shadow: 0 16px 50px rgba(0,0,0,0.65), inset 0 0 50px rgba(120,80,30,0.28); }
.mdh-jr-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.mdh-jr-title { font-size: 26px; font-weight: bold; letter-spacing: 0.06em; }
.mdh-jr-tabs { display: flex; gap: 8px; }
.mdh-jr-tab, .mdh-jr-close { font: inherit; font-size: 16px; padding: 6px 14px; color: #2b1d12; background: rgba(107,74,43,0.12);
  border: 1px solid #6b4a2b; border-radius: 4px; cursor: pointer; }
.mdh-jr-tab.on { background: #6b4a2b; color: #efe3c6; }
.mdh-jr-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; overflow-y: auto; padding: 4px; min-height: 150px; }
.mdh-jr-card { padding: 8px 8px 6px; text-align: center; border: 1px solid rgba(107,74,43,0.6); border-radius: 4px; background: rgba(255,250,235,0.45); cursor: pointer; }
.mdh-jr-card.sel { outline: 2px solid #a8741a; }
.mdh-jr-card.unknown { opacity: 0.45; cursor: default; }
.mdh-jr-card .art { height: 58px; display: flex; align-items: center; justify-content: center; }
.mdh-jr-card .art svg { max-height: 58px; width: auto; max-width: 100%; }
.mdh-jr-card .nm { font-size: 14px; margin-top: 4px; }
.mdh-jr-card .tier { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.7; }
.mdh-jr-detail { margin-top: 12px; padding: 12px 16px; min-height: 84px; white-space: pre-line; font-size: 17px; line-height: 1.45;
  border-top: 2px solid rgba(107,74,43,0.5); }
.mdh-jr-detail b { display: block; font-size: 19px; margin-bottom: 4px; }
.mdh-jr-foot { margin-top: 8px; font-size: 13px; opacity: 0.65; text-align: right; }
`,Ug=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},Wg=class{constructor({gameState:e,keyLabel:t=()=>`J`}){this.gameState=e,this.keyLabel=t,this._tab=`fish`,this._selected=null,this._open=!1,this._style=Ug(`style`),this._style.textContent=Hg,document.head.appendChild(this._style),this.root=Ug(`div`,`mdh-jr`);let n=Ug(`div`,`mdh-jr-book`),r=Ug(`div`,`mdh-jr-head`);r.appendChild(Ug(`div`,`mdh-jr-title`,`Diário do Barco`)),this.tabsEl=Ug(`div`,`mdh-jr-tabs`),this._tabButtons={};for(let[e,t]of[[`fish`,`Peixes`],[`bottle`,`Garrafas`],[`relic`,`Relíquias`]]){let n=Ug(`button`,`mdh-jr-tab`,t);n.tabIndex=-1,n.addEventListener(`click`,()=>this._setTab(e)),this._tabButtons[e]=n,this.tabsEl.appendChild(n)}let i=Ug(`button`,`mdh-jr-close`,`✕`);i.tabIndex=-1,i.addEventListener(`click`,()=>this.close()),r.append(this.tabsEl,i),this.gridEl=Ug(`div`,`mdh-jr-grid`),this.detailEl=Ug(`div`,`mdh-jr-detail`),this.footEl=Ug(`div`,`mdh-jr-foot`),n.append(r,this.gridEl,this.detailEl,this.footEl),this.root.appendChild(n),document.body.appendChild(this.root)}get isOpen(){return this._open}open(){this._open=!0,this.root.style.display=`flex`,this._render()}close(){this._open=!1,this.root.style.display=`none`}toggle(){this._open?this.close():this.open()}_setTab(e){this._tab=e,this._selected=null,this._render()}_entries(){let e=this.gameState;return this._tab===`fish`?Am.map(t=>({id:t.id,known:(e.fishLog[t.id]??0)>0,name:t.name,tier:Om[t.tier].label,art:Qm(t.art,{width:120}),title:`${t.name}  ·  ${Om[t.tier].label}`,text:`${t.lore}\n\nPescados: ${e.fishLog[t.id]??0}`})):yh.filter(e=>e.kind===this._tab).map(t=>({id:t.id,known:e.hasCollected(t.id),name:t.name,tier:``,art:Vg(t.art,{width:90}),title:t.kind===`bottle`?`${t.name}  ·  ${t.author}`:t.name,text:xh(t)}))}_render(){for(let[e,t]of Object.entries(this._tabButtons))t.classList.toggle(`on`,e===this._tab);let e=this._entries();this.gridEl.replaceChildren();let t=e.filter(e=>e.known).length;for(let t of e){let e=Ug(`div`,`mdh-jr-card${t.known?``:` unknown`}${this._selected===t.id?` sel`:``}`),n=Ug(`div`,`art`);n.innerHTML=t.known?t.art:`<span style="font-size:34px">?</span>`,e.append(n,Ug(`div`,`nm`,t.known?t.name:`???`)),t.known&&t.tier&&e.appendChild(Ug(`div`,`tier`,t.tier)),t.known&&e.addEventListener(`click`,()=>{this._selected=t.id,this._render()}),this.gridEl.appendChild(e)}let n=e.find(e=>e.id===this._selected&&e.known);this.detailEl.replaceChildren(),n?this.detailEl.append(Ug(`b`,``,n.title),document.createTextNode(n.text)):this.detailEl.textContent=t?`Escolha um cartão para ler.`:`Nada por aqui ainda. O mar guarda o que ainda não devolveu.`,this.footEl.textContent=`${t}/${e.length} encontrados  ·  ${this.keyLabel()} fecha o diário`}dispose(){this.root.remove(),this._style.remove()}},Gg=1500,Kg=2900,qg=250,Jg=`
.mdh-bs { position: fixed; inset: 0; z-index: 27; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
  background: rgba(4, 10, 18, 0.72); font-family: Georgia, 'Times New Roman', serif; color: #2b1d12; cursor: pointer; user-select: none; }
.mdh-bs-intro { max-width: min(640px, 88vw); min-height: 1.5em; text-align: center; font-size: 20px; font-style: italic; color: #dbeaf5; line-height: 1.4;
  opacity: 0; transition: opacity 0.6s; }
.mdh-bs[data-stage="1"] .mdh-bs-intro, .mdh-bs[data-stage="2"] .mdh-bs-intro { opacity: 1; }
.mdh-bs-stage { position: relative; width: 260px; height: 250px; flex: none; transition: height 0.9s ease; }
.mdh-bs[data-stage="3"] .mdh-bs-stage { height: 70px; }
.mdh-bs-bottle { position: absolute; left: 50%; top: 50%; width: 220px; opacity: 0;
  transform: translate(-50%, -30%) rotate(-10deg) scale(0.8); transition: transform 1s ease-out, opacity 0.8s; filter: drop-shadow(0 8px 14px rgba(0,0,0,0.5)); }
.mdh-bs-bottle svg { display: block; width: 100%; height: auto; }
.mdh-bs[data-stage="1"] .mdh-bs-bottle { opacity: 1; transform: translate(-50%, -50%) rotate(-3deg) scale(1); animation: mdh-bs-bob 2.4s ease-in-out infinite 1s; }
.mdh-bs[data-stage="2"] .mdh-bs-bottle { opacity: 1; transform: translate(-50%, -40%) rotate(4deg) scale(1); }
.mdh-bs[data-stage="3"] .mdh-bs-bottle { opacity: 0.55; transform: translate(-50%, -50%) rotate(0deg) scale(0.34); }
@keyframes mdh-bs-bob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -7px; } }
.mdh-bs-roll { position: absolute; left: 50%; top: 24%; width: 24px; height: 84px; margin-left: -12px; opacity: 0; border: 2px solid #2b1d12; border-radius: 7px;
  background: repeating-linear-gradient(#f1e6c8 0 9px, #e2d2ac 9px 11px); transform: translateY(20px) rotate(0deg);
  transition: transform 1.3s ease-out, opacity 0.5s; }
.mdh-bs[data-stage="2"] .mdh-bs-roll { opacity: 1; transform: translateY(-96px) rotate(8deg); }
.mdh-bs-sheet { box-sizing: border-box; width: min(580px, 90vw); max-height: 0; overflow: hidden; opacity: 0; padding: 0 34px;
  background: linear-gradient(#efe3c6, #e2d2ac); border: 3px double #6b4a2b; border-radius: 6px; border-width: 0;
  box-shadow: 0 16px 50px rgba(0,0,0,0.65), inset 0 0 50px rgba(120,80,30,0.28);
  transition: max-height 1s ease, opacity 0.6s, padding 1s ease; }
.mdh-bs[data-stage="3"] .mdh-bs-sheet { max-height: 56vh; opacity: 1; padding: 22px 34px 24px; border-width: 3px; overflow-y: auto; }
.mdh-bs-title { font-size: 13px; letter-spacing: 0.3em; text-transform: uppercase; color: #6b4a2b; text-align: center; margin-bottom: 10px; }
.mdh-bs-msg { font-size: 21px; font-style: italic; line-height: 1.55; margin: 0 0 12px; opacity: 0; transition: opacity 0.8s; }
.mdh-bs[data-stage="3"] .mdh-bs-msg { opacity: 1; transition-delay: 0.7s; }
.mdh-bs[data-stage="3"] .mdh-bs-msg:nth-of-type(2) { transition-delay: 1.4s; }
.mdh-bs[data-stage="3"] .mdh-bs-msg:nth-of-type(3) { transition-delay: 2.1s; }
.mdh-bs-outro { max-width: min(640px, 88vw); text-align: center; font-size: 18px; font-style: italic; color: #dbeaf5; line-height: 1.4; margin-top: 8px;
  opacity: 0; transition: opacity 0.8s 2s; }
.mdh-bs[data-stage="3"] .mdh-bs-outro { opacity: 1; }
.mdh-bs-hint { margin-top: 6px; font-size: 13px; color: #f6ead2; opacity: 0.6; }
.mdh-bs-hint kbd { font-family: inherit; padding: 1px 8px; border: 1px solid rgba(255,255,255,0.5); border-radius: 5px; background: rgba(255,255,255,0.1); }
.mdh-bs.skip, .mdh-bs.skip * { transition: none !important; animation: none !important; }
`,Yg=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},Xg=class{constructor({settings:e=null}={}){this.settings=e,this._open=!1,this._stage=0,this._openedAt=0,this._timers=[],this._style=Yg(`style`),this._style.textContent=Jg,document.head.appendChild(this._style),this.root=Yg(`div`,`mdh-bs`),this.introEl=Yg(`div`,`mdh-bs-intro`);let t=Yg(`div`,`mdh-bs-stage`);this.bottleEl=Yg(`div`,`mdh-bs-bottle`),t.append(this.bottleEl,Yg(`div`,`mdh-bs-roll`)),this.sheetEl=Yg(`div`,`mdh-bs-sheet`),this.outroEl=Yg(`div`,`mdh-bs-outro`),this.hintEl=Yg(`div`,`mdh-bs-hint`),this.root.append(this.introEl,t,this.sheetEl,this.outroEl,this.hintEl),this.root.addEventListener(`click`,()=>this.advance()),document.body.appendChild(this.root)}get isOpen(){return this._open}open(e){this._clearTimers(),this._open=!0,this._openedAt=performance.now(),this.introEl.textContent=`“${e.intro}”`,this.bottleEl.innerHTML=Vg(e.art,{width:220,upright:!0}),this.sheetEl.replaceChildren(Yg(`div`,`mdh-bs-title`,e.name),...e.message.map(e=>Yg(`p`,`mdh-bs-msg`,e))),this.outroEl.textContent=`“${e.outro}”`,this.root.classList.remove(`skip`),this.root.style.display=`flex`,this._setStage(1),this._timers.push(setTimeout(()=>this._setStage(2),Gg)),this._timers.push(setTimeout(()=>this._setStage(3),Kg))}advance(){if(this._open&&!(performance.now()-this._openedAt<qg)){if(this._stage<3){this._clearTimers(),this.root.classList.add(`skip`),this._setStage(3);return}this.close()}}close(){this._open&&(this._clearTimers(),this._open=!1,this.root.style.display=`none`)}dispose(){this._clearTimers(),this.root.remove(),this._style.remove()}_setStage(e){this._stage=e,this.root.dataset.stage=String(e);let t=Td(this.settings?.keymap?.interact?.[0]??`KeyE`);this.hintEl.replaceChildren(Yg(`kbd`,``,t),document.createTextNode(e<3?` abrir logo`:` guardar no diário`))}_clearTimers(){for(let e of this._timers)clearTimeout(e);this._timers=[]}},Zg=250,Qg=`Algo boia por aqui. Eu puxo para dentro do barco.`,$g=`
.mdh-ic { position: fixed; inset: 0; z-index: 27; display: none; align-items: center; justify-content: center; background: rgba(4, 10, 18, 0.45);
  font-family: Georgia, 'Times New Roman', serif; color: #2b1d12; cursor: pointer; user-select: none; }
.mdh-ic-card { width: min(460px, 90vw); box-sizing: border-box; padding: 20px 30px 16px; text-align: center;
  background: linear-gradient(#efe3c6, #e2d2ac); border: 3px double #6b4a2b; border-radius: 6px;
  box-shadow: 0 16px 50px rgba(0,0,0,0.65), inset 0 0 50px rgba(120,80,30,0.28); animation: mdh-ic-in 0.35s ease-out; }
@keyframes mdh-ic-in { from { opacity: 0; transform: translateY(14px) scale(0.94); } to { opacity: 1; transform: none; } }
.mdh-ic-kind { font-size: 12px; letter-spacing: 0.3em; text-transform: uppercase; color: #6b4a2b; }
.mdh-ic-art { margin: 4px auto 0; width: 170px; }
.mdh-ic-art svg { display: block; width: 100%; height: auto; }
.mdh-ic-name { font-size: 28px; font-weight: bold; margin-top: 2px; }
.mdh-ic-intro { font-size: 16px; font-style: italic; opacity: 0.75; margin-top: 8px; line-height: 1.4; }
.mdh-ic-text { font-size: 19px; line-height: 1.5; margin-top: 10px; padding-top: 10px; border-top: 2px solid rgba(107,74,43,0.5); }
.mdh-ic-hint { margin-top: 12px; font-size: 13px; opacity: 0.6; }
.mdh-ic-hint kbd { font-family: inherit; padding: 1px 8px; border: 1px solid rgba(43,29,18,0.6); border-radius: 5px; background: rgba(43,29,18,0.08); }
`,e_=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},t_=class{constructor({settings:e=null}={}){this.settings=e,this._open=!1,this._openedAt=0,this._style=e_(`style`),this._style.textContent=$g,document.head.appendChild(this._style),this.root=e_(`div`,`mdh-ic`),this.card=e_(`div`,`mdh-ic-card`),this.kindEl=e_(`div`,`mdh-ic-kind`,`Relíquia recolhida`),this.artEl=e_(`div`,`mdh-ic-art`),this.nameEl=e_(`div`,`mdh-ic-name`),this.introEl=e_(`div`,`mdh-ic-intro`),this.textEl=e_(`div`,`mdh-ic-text`),this.hintEl=e_(`div`,`mdh-ic-hint`),this.card.append(this.kindEl,this.artEl,this.nameEl,this.introEl,this.textEl,this.hintEl),this.root.appendChild(this.card),this.root.addEventListener(`click`,()=>this.advance()),document.body.appendChild(this.root)}get isOpen(){return this._open}open(e){this._open=!0,this._openedAt=performance.now(),this.artEl.innerHTML=Vg(e.art,{width:170}),this.nameEl.textContent=e.name,this.introEl.textContent=`“${e.intro??Qg}”`,this.textEl.textContent=e.text;let t=Td(this.settings?.keymap?.interact?.[0]??`KeyE`);this.hintEl.replaceChildren(e_(`kbd`,``,t),document.createTextNode(` guardar no diário`)),this.card.style.animation=`none`,this.card.offsetWidth,this.card.style.animation=``,this.root.style.display=`flex`}advance(){this._open&&(performance.now()-this._openedAt<Zg||this.close())}close(){this._open=!1,this.root.style.display=`none`}dispose(){this.root.remove(),this._style.remove()}},n_=650,r_={picture:{ox:800,oy:196,amp:2.4,dur:6.4,delay:-1.3},lantern:{ox:1090,oy:62,amp:3.2,dur:5.2,delay:-2.6},net:{ox:1445,oy:92,amp:1.4,dur:7.6,delay:-3.1},fish:{ox:462,oy:62,amp:4.2,dur:4.3,delay:-.8},chair:{ox:1245,oy:852,amp:3.6,dur:5.6,delay:-2},horizon:{ox:290,oy:332,amp:3,dur:7,delay:-4}},i_=(e,t)=>{let n=r_[e];return`<g class="sway" style="--ox:${n.ox}px;--oy:${n.oy}px;--amp:${n.amp}deg;--dur:${n.dur}s;--delay:${n.delay}s">${t}</g>`};function a_(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}var o_=e=>Math.round(e*10)/10;function s_(e){let t=[`#6a472d`,`#5f3f28`,`#70492c`,`#583a24`,`#664429`],n=``;for(let r=0,i=0;r<1600;r+=100,i++){let i=t[Math.floor(e()*t.length)];n+=`<rect x="${r}" y="60" width="100" height="672" fill="${i}"/>`;for(let t=0;t<3;t++){let t=r+14+e()*72;n+=`<path d="M${o_(t)} 62 C${o_(t+5)} 260 ${o_(t-6)} 460 ${o_(t+2)} 730" stroke="#2a1a10" stroke-opacity="${o_(.1+e()*.14)}" stroke-width="${o_(1+e()*1.5)}" fill="none"/>`}if(e()<.45){let t=160+e()*480,i=r+22+e()*56;n+=`<ellipse cx="${o_(i)}" cy="${o_(t)}" rx="${o_(6+e()*5)}" ry="${o_(10+e()*8)}" fill="#3a2414" fill-opacity=".55"/><ellipse cx="${o_(i)}" cy="${o_(t)}" rx="3" ry="6" fill="#241409" fill-opacity=".6"/>`}n+=`<rect x="${r}" y="60" width="3" height="672" fill="#1e1209" fill-opacity=".55"/>`}return n}function c_(e){let t=`<rect x="0" y="730" width="1600" height="170" fill="url(#cabFloor)"/>`,n=[`#5a3a22`,`#4d311c`,`#63402a`,`#52361f`],r=[];for(let e=-200;e<=1800;e+=150)r.push(e);for(let i=0;i<r.length-1;i++){let a=r[i],o=r[i+1],s=800+(a-800)*.74,c=800+(o-800)*.74;t+=`<polygon points="${o_(s)},730 ${o_(c)},730 ${o},900 ${a},900" fill="${n[Math.floor(e()*n.length)]}" fill-opacity=".85"/>`,t+=`<line x1="${o_(s)}" y1="730" x2="${a}" y2="900" stroke="#1e1209" stroke-opacity=".6" stroke-width="2"/>`}for(let e of[772,822,870])t+=`<rect x="0" y="${e}" width="1600" height="2" fill="#1e1209" fill-opacity=".28"/>`;return t+=`<rect x="0" y="730" width="1600" height="14" fill="#1e1209" fill-opacity=".5"/>`,t}function l_(e){let t=[`#8b8274`,`#7a7164`,`#6f685c`,`#847b6d`,`#766d60`,`#8f8678`],n=``;for(let r=60,i=0;r<732;r+=38,i++){let a=590-(i%2?40:0);for(;a<1010;){let i=62+e()*54,o=Math.max(a,590),s=Math.min(a+i,1010);s-o>14&&(n+=`<rect x="${o_(o+1)}" y="${r+1}" width="${o_(s-o-2)}" height="36" rx="7" fill="${t[Math.floor(e()*t.length)]}" stroke="#3b362f" stroke-width="2"/>`),a+=i}}return n}function u_(e){let t=``;for(let n=0;n<16;n++){let n=760+e()*80,r=(e()-.5)*70,i=-(70+e()*120),a=2.2+e()*2.6,o=-e()*5,s=1.6+e()*2.2;t+=`<circle class="ember" cx="${o_(n)}" cy="706" r="${o_(s)}" fill="${e()<.5?`#ffb347`:`#ff7a2a`}" style="--dx:${o_(r)}px;--dy:${o_(i)}px;--t:${o_(a)}s;--d:${o_(o)}s"/>`}return t}function d_(e){let t=``;for(let n=0;n<14;n++){let n=120+e()*1360,r=200+e()*520,i=-(40+e()*90),a=(e()-.5)*60;t+=`<circle class="mote" cx="${o_(n)}" cy="${o_(r)}" r="${o_(1+e()*1.4)}" fill="#ffe3b0" style="--dx:${o_(a)}px;--dy:${o_(i)}px;--t:${o_(9+e()*9)}s;--d:${o_(-e()*14)}s"/>`}return t}function f_(){let e=``;for(let t=-300;t<300;t+=26)e+=`<line x1="${1350+t}" y1="96" x2="${1350+t+320}" y2="480" /><line x1="${1530+t+40}" y1="96" x2="${1530+t-280}" y2="480" />`;let t=``;for(let e=1372;e<=1522;e+=30)t+=`<circle cx="${e}" cy="104" r="7" fill="#c8a66a" stroke="#4a3118" stroke-width="2"/>`;return`
    <clipPath id="cabNetClip"><path d="M1360 98 L1532 98 L1512 420 Q1446 480 1382 420 Z"/></clipPath>
    <line x1="1340" y1="92" x2="1552" y2="92" stroke="#3a2616" stroke-width="5" stroke-linecap="round"/>
    <path d="M1360 98 L1532 98 L1512 420 Q1446 480 1382 420 Z" fill="#241609" fill-opacity=".25"/>
    <g clip-path="url(#cabNetClip)" stroke="#c9b787" stroke-width="2" stroke-opacity=".85" fill="none">${e}</g>
    ${t}
    <circle cx="1396" cy="428" r="6" fill="#55575b" stroke="#222" stroke-width="2"/>
    <circle cx="1446" cy="450" r="6" fill="#55575b" stroke="#222" stroke-width="2"/>
    <circle cx="1498" cy="426" r="6" fill="#55575b" stroke="#222" stroke-width="2"/>`}function p_(){let e=(e,t)=>`
    <line x1="462" y1="${e-16}" x2="462" y2="${e}" stroke="#3a2616" stroke-width="2"/>
    <path d="M462 ${e} C448 ${e+14} 447 ${e+46} 462 ${e+68} C477 ${e+46} 476 ${e+14} 462 ${e} Z" fill="${t}" stroke="#2b1d12" stroke-width="2"/>
    <path d="M462 ${e+68} L450 ${e+86} L462 ${e+78} L474 ${e+86} Z" fill="${t}" stroke="#2b1d12" stroke-width="2"/>
    <path d="M455 ${e+12} Q462 ${e+30} 455 ${e+50}" stroke="#2b1d12" stroke-opacity=".35" stroke-width="1.5" fill="none"/>
    <circle cx="462" cy="${e+14}" r="2.2" fill="#2b1d12"/>`;return`<line x1="430" y1="62" x2="494" y2="62" stroke="#3a2616" stroke-width="4" stroke-linecap="round"/>
    <line x1="462" y1="62" x2="462" y2="108" stroke="#3a2616" stroke-width="2"/>
    ${e(108,`#a8a291`)}${e(206,`#9a8f78`)}`}function m_(){return`
    <line x1="1090" y1="62" x2="1090" y2="150" stroke="#2b1d12" stroke-width="3" stroke-dasharray="7 3"/>
    <path d="M1066 176 L1114 176 L1104 152 L1076 152 Z" fill="#3a3430" stroke="#1e1a17" stroke-width="2"/>
    <circle cx="1090" cy="148" r="6" fill="#3a3430" stroke="#1e1a17" stroke-width="2"/>
    <rect x="1070" y="176" width="40" height="62" fill="#ffcf8a" fill-opacity=".14" stroke="#1e1a17" stroke-width="3"/>
    <line x1="1090" y1="176" x2="1090" y2="238" stroke="#1e1a17" stroke-width="2"/>
    <path d="M1064 238 L1116 238 L1110 252 L1070 252 Z" fill="#3a3430" stroke="#1e1a17" stroke-width="2"/>
    <ellipse class="flick" cx="1098" cy="206" rx="6" ry="18" fill="#ffb868" fill-opacity=".35"/>`}function h_(){return`
    <line x1="800" y1="196" x2="722" y2="262" stroke="#2a1a10" stroke-width="3"/>
    <line x1="800" y1="196" x2="878" y2="262" stroke="#2a1a10" stroke-width="3"/>
    <circle cx="800" cy="196" r="6" fill="#8a8a90" stroke="#222" stroke-width="2"/>
    <rect x="698" y="254" width="204" height="154" rx="6" fill="#6b4a28" stroke="#2a1a10" stroke-width="3"/>
    <rect x="698" y="254" width="204" height="10" rx="5" fill="#8a6338" fill-opacity=".8"/>
    <rect x="712" y="268" width="176" height="126" fill="#e9dcc0" stroke="#2a1a10" stroke-opacity=".6" stroke-width="2"/>
    <clipPath id="cabPicClip"><rect x="722" y="278" width="156" height="106"/></clipPath>
    <g clip-path="url(#cabPicClip)">
      <rect x="722" y="278" width="156" height="106" fill="url(#cabPicSky)"/>
      <circle cx="808" cy="346" r="17" fill="#ffe08a"/>
      <rect x="722" y="346" width="156" height="40" fill="#1c4658"/>
      <path d="M722 352 Q740 347 758 352 T794 352 T830 352 T866 352 T902 352" stroke="#4b8aa0" stroke-width="2" fill="none"/>
      <path d="M722 364 Q744 359 766 364 T810 364 T854 364 T898 364" stroke="#4b8aa0" stroke-width="2" fill="none" stroke-opacity=".7"/>
      <path d="M770 345 L846 345 L836 357 L780 357 Z" fill="#2a1a10"/>
      <path d="M808 342 L808 308 L836 340 Z" fill="#ece0c2"/>
      <path d="M804 342 L804 316 L782 340 Z" fill="#d8c9a4"/>
    </g>`}function g_(){return`
    <path d="M1108 826 Q1235 890 1382 826" stroke="#2a1a10" stroke-width="16" stroke-linecap="round" fill="none"/>
    <path d="M1108 824 Q1235 888 1382 824" stroke="#8b6238" stroke-width="9" stroke-linecap="round" fill="none"/>
    <line x1="1160" y1="720" x2="1160" y2="846" stroke="#3a2616" stroke-width="12" stroke-linecap="round"/>
    <line x1="1334" y1="720" x2="1334" y2="843" stroke="#3a2616" stroke-width="12" stroke-linecap="round"/>
    <line x1="1160" y1="796" x2="1334" y2="792" stroke="#3a2616" stroke-width="7" stroke-linecap="round"/>
    <path d="M1325 722 L1366 512" stroke="#3a2616" stroke-width="13" stroke-linecap="round"/>
    <path d="M1338 700 L1374 524" stroke="#5b3d20" stroke-width="5" stroke-linecap="round"/>
    <path d="M1304 686 L1342 686 M1311 646 L1349 646 M1318 606 L1356 606 M1325 566 L1362 566" stroke="#5b3d20" stroke-width="8" stroke-linecap="round"/>
    <g transform="rotate(14 1370 516)"><rect x="1342" y="498" width="56" height="34" rx="12" fill="#6b4a28" stroke="#2a1a10" stroke-width="3"/><rect x="1348" y="502" width="44" height="6" rx="3" fill="#a37a48" fill-opacity=".7"/></g>
    <rect x="1150" y="708" width="196" height="22" rx="9" fill="#6b4a28" stroke="#2a1a10" stroke-width="3"/>
    <path d="M1162 644 L1166 716" stroke="#3a2616" stroke-width="9" stroke-linecap="round"/>
    <path d="M1148 640 Q1250 628 1340 646" stroke="#4a3018" stroke-width="12" stroke-linecap="round" fill="none"/>
    <rect x="1156" y="698" width="108" height="16" rx="8" fill="#9a7a4a" stroke="#2a1a10" stroke-width="3"/>
    <path d="M1268 698 Q1308 686 1344 696 L1340 758 Q1314 784 1294 748 Q1282 776 1272 742 Z" fill="#a8452f" stroke="#2a1a10" stroke-width="3"/>
    <path d="M1288 706 Q1298 746 1288 744 M1316 704 Q1326 748 1316 756" stroke="#e6c27a" stroke-width="5" stroke-linecap="round" fill="none" stroke-opacity=".85"/>`}function __(){let e=(e,t,n)=>Array.from({length:n},(n,r)=>`<path d="M${e} ${t+r*9} q16 -3 32 0 t34 0" stroke="#2b1d12" stroke-opacity=".6" stroke-width="2" fill="none"/>`).join(``);return`
    <ellipse cx="320" cy="858" rx="260" ry="26" fill="#000" fill-opacity=".28"/>
    <rect x="124" y="756" width="22" height="104" fill="#3a2616" stroke="#1e1209" stroke-width="2"/>
    <rect x="494" y="756" width="22" height="104" fill="#3a2616" stroke="#1e1209" stroke-width="2"/>
    <polygon points="140,688 500,688 548,734 92,734" fill="url(#cabTable)" stroke="#1e1209" stroke-width="3"/>
    <rect x="92" y="734" width="456" height="26" fill="#4d311c" stroke="#1e1209" stroke-width="3"/>
    <ellipse cx="290" cy="712" rx="130" ry="26" fill="#ffd28a" fill-opacity=".16"/>
    <path d="M212 700 L316 690 L318 726 L206 736 Z" fill="#4c4a3a" stroke="#1e1209" stroke-width="3"/>
    <path d="M318 690 L426 700 L432 736 L318 726 Z" fill="#3f3d30" stroke="#1e1209" stroke-width="3"/>
    <path d="M216 698 L314 689 L316 721 L212 730 Z" fill="#e8dcb8" stroke="#2b1d12" stroke-width="2"/>
    <path d="M320 689 L420 698 L424 730 L320 721 Z" fill="#e0d3aa" stroke="#2b1d12" stroke-width="2"/>
    ${e(224,703,3)}${e(332,700,3)}
    <path d="M316 689 L320 721" stroke="#2b1d12" stroke-opacity=".6" stroke-width="3"/>
    <ellipse cx="468" cy="716" rx="34" ry="8" fill="#000" fill-opacity=".3"/>
    <g transform="translate(-4 36)">
      <rect x="456" y="652" width="36" height="14" rx="3" fill="#a07a38" stroke="#1e1209" stroke-width="2"/>
      <rect x="462" y="610" width="24" height="42" fill="#d8c8a0" fill-opacity=".22" stroke="#1e1209" stroke-width="2.5"/>
      <path d="M460 610 L488 610 L482 598 L466 598 Z" fill="#8a7a58" stroke="#1e1209" stroke-width="2"/>
      <path d="M450 666 L498 666 L492 684 L456 684 Z" fill="#a07a38" stroke="#1e1209" stroke-width="2"/>
    </g>`}function v_(){let e=``;for(let t=0;t<8;t++){let n=t/8*Math.PI*2+.2;e+=`<circle cx="${o_(290+Math.cos(n)*132)}" cy="${o_(330+Math.sin(n)*132)}" r="5" fill="#d2a85a" stroke="#2a1a10" stroke-width="2"/>`}return`
    <circle cx="290" cy="330" r="146" fill="#1e1209" fill-opacity=".45"/>
    <circle cx="290" cy="330" r="140" fill="#6b5530" stroke="#2a1a10" stroke-width="4"/>
    <circle cx="290" cy="330" r="124" fill="url(#cabBrass)" stroke="#2a1a10" stroke-width="3"/>
    <clipPath id="cabPortClip"><circle cx="290" cy="330" r="112"/></clipPath>
    <g clip-path="url(#cabPortClip)">
      ${i_(`horizon`,`
        <rect x="60" y="60" width="460" height="290" fill="url(#cabPortSky)"/>
        <ellipse cx="410" cy="300" rx="70" ry="20" fill="#f6a860" fill-opacity=".35"/>
        <ellipse cx="220" cy="262" rx="60" ry="9" fill="#f4c89a" fill-opacity=".28"/>
        <ellipse cx="330" cy="236" rx="46" ry="7" fill="#f4c89a" fill-opacity=".2"/>
        <rect x="60" y="342" width="460" height="260" fill="url(#cabPortSea)"/>
        <path d="M150 366 Q180 360 210 366 T270 366 T330 366 T390 366" stroke="#6aa6b4" stroke-opacity=".55" stroke-width="3" fill="none"/>
        <path d="M130 392 Q166 385 202 392 T274 392 T346 392 T418 392" stroke="#6aa6b4" stroke-opacity=".4" stroke-width="3" fill="none"/>
        <path d="M330 345 L350 345 L344 356 L336 356 Z" fill="#ffd28a" fill-opacity=".6"/>`)}
    </g>
    <path d="M200 270 Q240 232 300 226" stroke="#fff" stroke-opacity=".28" stroke-width="7" stroke-linecap="round" fill="none"/>
    ${e}`}function y_(){let e=a_(4242),t=s_(e),n=c_(e),r=l_(e),i=u_(e),a=d_(e);return`<svg class="mdh-cabin-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="cabFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c2615"/><stop offset="1" stop-color="#2a190d"/></linearGradient>
    <linearGradient id="cabBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a190d"/><stop offset="1" stop-color="#3a2514"/></linearGradient>
    <linearGradient id="cabWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5230"/><stop offset="1" stop-color="#4a301a"/></linearGradient>
    <linearGradient id="cabTable" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a2c"/><stop offset="1" stop-color="#8a6238"/></linearGradient>
    <radialGradient id="cabBrass" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e2bd6a"/><stop offset=".6" stop-color="#a47c36"/><stop offset="1" stop-color="#6b5530"/></radialGradient>
    <linearGradient id="cabPortSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27406a"/><stop offset=".55" stop-color="#9c6a70"/><stop offset="1" stop-color="#f0a259"/></linearGradient>
    <linearGradient id="cabPortSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a5a6a"/><stop offset="1" stop-color="#0f2a38"/></linearGradient>
    <linearGradient id="cabPicSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27406a"/><stop offset="1" stop-color="#f2a65a"/></linearGradient>
    <linearGradient id="cabFirebox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a06"/><stop offset="1" stop-color="#3a1a0c"/></linearGradient>
    <radialGradient id="cabFlameA" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#ff9a2e"/><stop offset="1" stop-color="#e2381a"/></radialGradient>
    <radialGradient id="cabFlameB" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#ffd25a"/><stop offset="1" stop-color="#ff8a22"/></radialGradient>
    <radialGradient id="cabFlameC" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#fff3c0"/><stop offset="1" stop-color="#ffd65c"/></radialGradient>
    <radialGradient id="cabHalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff9a40" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a20" stop-opacity="0"/></radialGradient>
    <radialGradient id="cabRoomGlow" cx=".5" cy=".78" r=".75"><stop offset="0" stop-color="#ff9a44" stop-opacity=".42"/><stop offset=".5" stop-color="#ff7a2a" stop-opacity=".14"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>
    <radialGradient id="cabVignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#0a0503" stop-opacity="0"/><stop offset="1" stop-color="#0a0503" stop-opacity=".78"/></radialGradient>
    <radialGradient id="cabRug" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8a4a38"/><stop offset="1" stop-color="#4f2a22"/></radialGradient>
  </defs>

  <rect width="1600" height="900" fill="#1a0f08"/>
  ${t}
  <rect x="0" y="0" width="1600" height="64" fill="url(#cabBeam)"/>
  <rect x="0" y="58" width="1600" height="6" fill="#120a05" fill-opacity=".7"/>
  <rect x="0" y="0" width="38" height="732" fill="#2a190d"/><rect x="1562" y="0" width="38" height="732" fill="#2a190d"/>
  ${n}

  <!-- vigia (janela redonda) -->
  ${v_()}

  <!-- peixes secos, rede e lamparina de teto -->
  ${i_(`fish`,p_())}
  ${i_(`net`,f_())}
  ${i_(`lantern`,m_())}

  <!-- lareira -->
  <rect x="590" y="60" width="420" height="672" fill="#5d564b"/>
  ${r}
  <path d="M652 732 L652 598 Q652 520 800 520 Q948 520 948 598 L948 732 Z" fill="none" stroke="#4d473e" stroke-width="30"/>
  <path d="M652 732 L652 598 Q652 520 800 520 Q948 520 948 598 L948 732 Z" fill="none" stroke="#9a9182" stroke-width="22" stroke-dasharray="36 5"/>
  <path d="M666 732 L666 598 Q666 534 800 534 Q934 534 934 598 L934 732 Z" fill="url(#cabFirebox)"/>
  <path d="M740 620 Q760 580 800 590 Q840 580 862 620" stroke="#000" stroke-opacity=".35" stroke-width="14" fill="none" stroke-linecap="round"/>
  <ellipse class="flick" cx="800" cy="690" rx="250" ry="170" fill="url(#cabHalo)"/>
  <rect x="624" y="728" width="352" height="26" rx="3" fill="#8e8678" stroke="#3b362f" stroke-width="3"/>
  <rect x="624" y="728" width="352" height="5" fill="#b3aa98" fill-opacity=".6"/>
  <ellipse cx="800" cy="718" rx="112" ry="14" fill="#ff6a2a" fill-opacity=".75"/>
  <g transform="rotate(-9 800 706)"><rect x="716" y="692" width="170" height="28" rx="14" fill="#4a2c17" stroke="#1e1209" stroke-width="2"/><circle cx="886" cy="706" r="12" fill="#a8693a"/></g>
  <g transform="rotate(11 800 706)"><rect x="716" y="696" width="170" height="26" rx="13" fill="#5a3720" stroke="#1e1209" stroke-width="2"/><circle cx="716" cy="709" r="11" fill="#a8693a"/></g>
  <ellipse cx="800" cy="716" rx="70" ry="9" fill="#ff5a1a" fill-opacity=".65"/>
  <g class="flame f1" style="--ox:800px;--oy:714px"><path d="M736 714 C730 668 768 646 780 590 C790 628 812 636 822 600 C852 642 872 672 866 714 Z" fill="url(#cabFlameA)"/></g>
  <g class="flame f2" style="--ox:800px;--oy:714px"><path d="M760 714 C756 678 786 662 796 628 C806 652 826 664 836 692 C842 704 840 710 838 714 Z" fill="url(#cabFlameB)"/></g>
  <g class="flame f3" style="--ox:800px;--oy:714px"><path d="M782 714 C780 692 796 684 800 664 C808 680 822 692 820 714 Z" fill="url(#cabFlameC)"/></g>
  <g class="flame f2" style="--ox:742px;--oy:714px"><path d="M722 714 C720 692 734 684 740 664 C750 684 760 696 756 714 Z" fill="url(#cabFlameA)" fill-opacity=".9"/></g>
  <g class="flame f1" style="--ox:872px;--oy:714px"><path d="M850 714 C850 694 866 686 872 668 C882 688 890 698 886 714 Z" fill="url(#cabFlameB)" fill-opacity=".9"/></g>
  ${i}
  <rect x="558" y="455" width="484" height="36" rx="4" fill="url(#cabWood)" stroke="#1e1209" stroke-width="3"/>
  <rect x="558" y="455" width="484" height="6" fill="#a37a48" fill-opacity=".7"/>
  <path d="M590 491 L628 491 L616 520 L598 520 Z M972 491 L1010 491 L1002 520 L984 520 Z" fill="#3a2514" stroke="#1e1209" stroke-width="2"/>
  <!-- navio na garrafa, bússola e vela apagada sobre a lareira -->
  <rect x="624" y="420" width="76" height="34" rx="16" fill="#8fc4b0" fill-opacity=".55" stroke="#2b1d12" stroke-width="2.5"/>
  <path d="M640 446 L684 446 L679 452 L645 452 Z" fill="#3a2514"/><path d="M662 444 L662 428 L678 442 Z M659 444 L659 432 L648 442 Z" fill="#efe3c4"/>
  <rect x="696" y="428" width="9" height="18" fill="#c9a66a" stroke="#2b1d12" stroke-width="1.5"/>
  <circle cx="940" cy="437" r="17" fill="#b8893c" stroke="#2b1d12" stroke-width="2.5"/><circle cx="940" cy="437" r="12" fill="#efe3c4"/><path d="M940 428 L944 437 L940 446 L936 437 Z" fill="#a23a2a"/>
  <rect x="982" y="418" width="14" height="36" rx="2" fill="#e6d8b0" stroke="#2b1d12" stroke-width="2"/><path d="M989 418 q-2 -7 0 -10" stroke="#2b1d12" stroke-width="2" fill="none"/>
  ${i_(`picture`,h_())}

  <!-- mesa com o caderno do avô e a cadeira de balanço -->
  <ellipse cx="800" cy="830" rx="330" ry="56" fill="url(#cabRug)" stroke="#2a1a10" stroke-width="3"/>
  <ellipse cx="800" cy="830" rx="270" ry="40" fill="none" stroke="#e6c27a" stroke-opacity=".5" stroke-width="3" stroke-dasharray="14 8"/>
  <ellipse cx="1245" cy="856" rx="170" ry="16" fill="#000" fill-opacity=".3"/>
  ${__()}
  ${i_(`chair`,g_())}

  <!-- luz do fogo sobre a sala, grãos de poeira e sombra nas bordas -->
  <rect class="flick roomglow" width="1600" height="900" fill="url(#cabRoomGlow)"/>
  ${a}
  <rect width="1600" height="900" fill="url(#cabVignette)"/>
</svg>`}var b_=`
.mdh-cabin { position: fixed; inset: 0; z-index: 18; background: #120a06; opacity: 0; pointer-events: none; transition: opacity ${n_}ms ease; overflow: hidden; font-family: Georgia, 'Times New Roman', serif; }
.mdh-cabin[hidden] { display: none; }
.mdh-cabin.on { opacity: 1; pointer-events: auto; }
.mdh-cabin svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.mdh-cabin .title { position: absolute; top: 26px; left: 0; right: 0; text-align: center; font-style: italic; letter-spacing: .08em; font-size: clamp(16px, 2.2vw, 26px); color: #f3dfb6; text-shadow: 0 2px 8px rgba(0,0,0,.85); opacity: 0; }
.mdh-cabin.on .title { animation: mdh-cabin-title 4.6s ease .7s both; }
.mdh-cabin .sway { transform-origin: var(--ox) var(--oy); animation: mdh-cabin-sway var(--dur, 6s) ease-in-out var(--delay, 0s) infinite alternate; }
.mdh-cabin .flame { transform-origin: var(--ox) var(--oy); }
.mdh-cabin .f1 { animation: mdh-cabin-flame 1.15s ease-in-out infinite; }
.mdh-cabin .f2 { animation: mdh-cabin-flame 0.85s ease-in-out -0.3s infinite; }
.mdh-cabin .f3 { animation: mdh-cabin-flame 0.65s ease-in-out -0.5s infinite; }
.mdh-cabin .ember { opacity: 0; animation: mdh-cabin-ember var(--t) linear var(--d) infinite; }
.mdh-cabin .mote { opacity: 0; animation: mdh-cabin-mote var(--t) linear var(--d) infinite; }
.mdh-cabin .flick { animation: mdh-cabin-flick 1.7s ease-in-out infinite; }
.mdh-cabin .roomglow { animation-duration: 2.3s; }
@keyframes mdh-cabin-sway { from { transform: rotate(calc(var(--amp, 2deg) * -1)); } to { transform: rotate(var(--amp, 2deg)); } }
@keyframes mdh-cabin-flame {
  0%, 100% { transform: scale(1, 1) skewX(0deg); }
  25% { transform: scale(0.95, 1.1) skewX(3deg); }
  50% { transform: scale(1.05, 0.93) skewX(-2.5deg); }
  75% { transform: scale(0.98, 1.07) skewX(2deg); }
}
@keyframes mdh-cabin-ember {
  0% { opacity: 0; transform: translate(0, 0) scale(1); }
  12% { opacity: 1; }
  70% { opacity: 0.8; }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.3); }
}
@keyframes mdh-cabin-mote {
  0% { opacity: 0; transform: translate(0, 0); }
  20% { opacity: 0.45; }
  80% { opacity: 0.3; }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)); }
}
@keyframes mdh-cabin-flick { 0%, 100% { opacity: 1; } 18% { opacity: 0.82; } 37% { opacity: 0.96; } 58% { opacity: 0.78; } 81% { opacity: 0.93; } }
@keyframes mdh-cabin-title { 0% { opacity: 0; transform: translateY(-6px); } 18% { opacity: 1; transform: none; } 78% { opacity: 1; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .mdh-cabin *, .mdh-cabin.on .title { animation: none !important; } .mdh-cabin.on .title { opacity: 1; } }
`,x_=class{constructor({title:e=`Cabana do avô`}={}){this.style=document.createElement(`style`),this.style.textContent=b_,document.head.appendChild(this.style),this.root=document.createElement(`div`),this.root.className=`mdh-cabin`,this.root.hidden=!0,this.root.innerHTML=`${y_()}<div class="title"></div>`,this.root.querySelector(`.title`).textContent=e,document.body.appendChild(this.root),this._open=!1,this._timer=null}get isOpen(){return this._open}open(){clearTimeout(this._timer),this._open=!0,this.root.hidden=!1,this.root.offsetWidth,this.root.classList.add(`on`)}close(){this._open&&(this._open=!1,this.root.classList.remove(`on`),clearTimeout(this._timer),this._timer=setTimeout(()=>{this.root.hidden=!0},700))}dispose(){clearTimeout(this._timer),this.root.remove(),this.style.remove()}},S_=650,C_=11,w_=16,T_=400,E_=500,D_=630,O_=930,k_={x:1250,y:300,r:52},A_=[{x:40,w:110,h:96,wall:`#8a6a5a`,smoke:!1},{x:190,w:100,h:120,wall:`#6f6a88`,smoke:!0},{x:330,w:120,h:98,wall:`#8e6e56`,smoke:!1},{x:490,w:100,h:112,wall:`#6a6a88`,smoke:!1},{x:630,w:110,h:90,wall:`#8a6a5a`,smoke:!1}],j_=[170,310,470,610],M_=e=>Math.round(e*10)/10;function N_(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function P_(e){let t=``;for(let n=0;n<6;n++){let r=80+n*270+e()*90,i=70+e()*170,a=.7+e()*.9,o=n%2?`#fff1dc`:`#ffe2c4`;t+=`<g class="cloud" style="--t:${M_(70+e()*50)}s;--d:${M_(-e()*60)}s;--dx:${M_(120+e()*120)}px"><g transform="translate(${M_(r)} ${M_(i)}) scale(${M_(a)})"><ellipse cx="0" cy="0" rx="86" ry="17" fill="${o}" fill-opacity=".82"/><ellipse cx="-26" cy="-13" rx="40" ry="17" fill="${o}" fill-opacity=".82"/><ellipse cx="22" cy="-9" rx="32" ry="14" fill="${o}" fill-opacity=".82"/></g></g>`}return t}function F_(e,t,n,r,i,a,o){let s=`M-200 ${e}`;for(let e=-200;e<1800;e+=100)s+=` q 25 ${-t} 50 0 t 50 0`;return s+=` L1800 900 L-200 900 Z`,`<path class="wave" d="${s}" fill="${n}" fill-opacity="${r}" style="--dur:${i}s;--delay:${a}s;--shift:${o}px"/>`}function I_(e,t){let n=E_-e.h,r=`<polygon points="${e.x-8},${n} ${e.x+e.w/2},${n-34} ${e.x+e.w+8},${n}" fill="#4a3a4c" stroke="#2a1d2c" stroke-width="3"/>`,i=`<rect x="${e.x}" y="${n}" width="${e.w}" height="${e.h}" fill="${e.wall}" stroke="#2a1d2c" stroke-width="3"/>`,a=`<rect x="${M_(e.x+e.w/2-11)}" y="458" width="22" height="42" rx="3" fill="#3a2518" stroke="#2a1d2c" stroke-width="2"/>`,o=n+20,s=e=>`<g class="win" style="--d:${M_(-t*.9-e*.01)}s"><rect x="${M_(e)}" y="${o}" width="22" height="24" rx="2" fill="#e9d3a0" stroke="#4a3220" stroke-width="2.5"/><line x1="${M_(e+11)}" y1="${o}" x2="${M_(e+11)}" y2="${o+24}" stroke="#4a3220" stroke-width="2"/></g>`,c=s(e.x+14)+s(e.x+e.w-36),l=``;if(e.smoke){let t=e.x+e.w*.72;l+=`<rect x="${M_(t-8)}" y="${n-46}" width="16" height="34" fill="#5a4a50" stroke="#2a1d2c" stroke-width="2.5"/>`;for(let e=0;e<4;e++)l+=`<circle class="smoke" cx="${M_(t)}" cy="${n-50}" r="${9+e*2}" fill="#ece6e2" style="--t:${6+e*.7}s;--d:${M_(-e*1.6)}s"/>`}return`${i}${r}${a}${c}${l}`}function L_(){let e=``;for(let t=0;t<=840;t+=56)e+=`<line x1="${t}" y1="${E_}" x2="${t}" y2="522" stroke="#3a2412" stroke-opacity=".5" stroke-width="2"/>`;let t=``;for(let e=30;e<=820;e+=110)t+=`<rect x="${e}" y="534" width="16" height="116" fill="#4a3220" stroke="#2a1a0e" stroke-width="2"/>`;let n=``;for(let e of j_)n+=`<rect x="${e-3}" y="422" width="6" height="78" fill="#3a2a1c"/>`,n+=`<rect x="${e-7}" y="408" width="14" height="14" rx="3" fill="#c9b68a" stroke="#3a2a1c" stroke-width="2"/>`;let r=A_.map(I_).join(``);return`
    ${t}
    ${r}
    <rect x="0" y="${E_}" width="840" height="22" fill="url(#hmDeck)" stroke="#2a1a0e" stroke-width="3"/>
    ${e}
    <rect x="0" y="522" width="840" height="12" fill="#4a3220"/>
    ${n}`}function R_(){return`
    <path d="M780 ${E_} L789 424 L811 424 L820 ${E_} Z" fill="#3a2a42" stroke="#1d1424" stroke-width="2.5"/>
    <path d="M787 426 Q800 448 813 426 L810 448 Q800 460 790 448 Z" fill="#8a4a4a" stroke="#1d1424" stroke-width="2"/>
    <circle cx="800" cy="410" r="11" fill="#c89a78" stroke="#1d1424" stroke-width="2"/>
    <path d="M788 408 Q790 394 802 396 Q812 398 812 410 Q806 404 788 408 Z" fill="#4a4250"/>
    <g class="lantsway" style="--ox:810px;--oy:432px">
      <line x1="810" y1="432" x2="834" y2="456" stroke="#3a2a42" stroke-width="6" stroke-linecap="round"/>
      <ellipse class="flick" cx="834" cy="462" rx="62" ry="62" fill="url(#hmGlow)"/>
      <path d="M829 450 Q834 440 839 450" stroke="#3a2412" stroke-width="2.5" fill="none"/>
      <rect x="825" y="450" width="18" height="24" rx="3" fill="#f3dc9a" stroke="#3a2412" stroke-width="2.5"/>
      <rect x="830" y="456" width="8" height="12" rx="3" fill="#fff6d8"/>
    </g>`}function z_(){return`
    <g transform="translate(${O_} ${D_})">
      <g class="travel"><g class="bob">
        <ellipse cx="0" cy="34" rx="170" ry="10" fill="#0e2a3a" fill-opacity=".35"/>
        <rect x="-24" y="-196" width="6" height="164" fill="#5a3a22" stroke="#2a1a0e" stroke-width="2"/>
        <path d="M-18 -190 L40 -176 L-18 -162 Z" fill="#c2503a" stroke="#2a1a0e" stroke-width="2"/>
        <rect x="-27" y="-212" width="12" height="14" rx="3" fill="#c9b68a" stroke="#3a2a1c" stroke-width="2"/>
        <path d="M-150 -48 L132 -34 L114 22 Q60 34 -70 32 Q-122 26 -150 -48 Z" fill="#7a5232" stroke="#2e1c0e" stroke-width="3"/>
        <path d="M-150 -48 L132 -34" stroke="#a87440" stroke-width="6" stroke-linecap="round"/>
        <path d="M-120 -4 L100 6" stroke="#2e1c0e" stroke-opacity=".4" stroke-width="3"/>
        <rect x="46" y="-84" width="70" height="50" rx="4" fill="#6a4a2e" stroke="#2e1c0e" stroke-width="3"/>
        <rect x="62" y="-72" width="20" height="18" rx="2" fill="#e9d3a0" stroke="#2e1c0e" stroke-width="2"/>
        <path d="M-88 -34 Q-84 -80 -62 -82 Q-40 -80 -36 -34 Z" fill="#f0bc34" stroke="#4a3408" stroke-width="2.5"/>
        <circle cx="-62" cy="-94" r="12" fill="#d8b08c" stroke="#4a3408" stroke-width="2"/>
        <path d="M-72 -90 Q-62 -66 -52 -90 Q-62 -80 -72 -90 Z" fill="#f2efe6"/>
        <path d="M-75 -98 Q-62 -112 -49 -98 L-52 -102 Q-62 -108 -72 -102 Z" fill="#3a3440" stroke="#1d1424" stroke-width="1.5"/>
        <path d="M-132 -42 L-132 -98 Q-132 -108 -122 -108 Q-112 -108 -112 -98 L-112 -42 Z" fill="#26304c" stroke="#10162a" stroke-width="2"/>
        <circle cx="-122" cy="-120" r="11" fill="#26304c" stroke="#10162a" stroke-width="2"/>
      </g></g>
    </g>`}function B_(){return`
    <path d="M1370 404 Q1430 370 1468 380 Q1510 366 1566 404 Z" fill="#5c7488"/>
    <rect x="1476" y="356" width="7" height="26" fill="#6a7e92"/>
    <ellipse class="pulse" cx="1479" cy="352" rx="26" ry="26" fill="url(#hmGlow)"/>
    <circle class="pulse" cx="1479" cy="352" r="3.6" fill="#fff0c0"/>`}function V_(){let e=P_(N_(2718)),t=``;for(let e=0;e<7;e++)t+=`<ellipse class="glint" cx="${834+(e%2?6:-6)}" cy="${648+e*20}" rx="${M_(22-e*1.6)}" ry="3" fill="#fff0c0" fill-opacity=".7" style="--d:${M_(-e*.4)}s"/>`;let n=``;for(let e=0;e<6;e++)n+=`<ellipse class="glint" cx="${k_.x}" cy="${422+e*26}" rx="${M_(44-e*4)}" ry="2.8" fill="#fff4cc" fill-opacity=".8" style="--d:${M_(-e*.5)}s"/>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="O cais do porto de manhã: um barco chega à ponta do cais, onde uma mulher espera com um lampião.">
  <defs>
    <linearGradient id="hmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78b0d6"/><stop offset=".55" stop-color="#b9d9ea"/><stop offset=".85" stop-color="#f6dcae"/><stop offset="1" stop-color="#f4aa6c"/></linearGradient>
    <linearGradient id="hmSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0bf8a"/><stop offset=".2" stop-color="#6fb0c0"/><stop offset=".6" stop-color="#2f7e94"/><stop offset="1" stop-color="#1a566c"/></linearGradient>
    <linearGradient id="hmDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a87a4a"/><stop offset="1" stop-color="#7a5434"/></linearGradient>
    <linearGradient id="hmMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4e0" stop-opacity="0"/><stop offset=".5" stop-color="#fff4e0" stop-opacity=".5"/><stop offset="1" stop-color="#fff4e0" stop-opacity="0"/></linearGradient>
    <radialGradient id="hmGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".7"/><stop offset=".35" stop-color="#ffc468" stop-opacity=".2"/><stop offset="1" stop-color="#ffa840" stop-opacity="0"/></radialGradient>
    <radialGradient id="hmSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffd890" stop-opacity=".4"/><stop offset="1" stop-color="#ffc070" stop-opacity="0"/></radialGradient>
    <radialGradient id="hmVignette" cx=".5" cy=".5" r=".78"><stop offset=".6" stop-color="#1a1020" stop-opacity="0"/><stop offset="1" stop-color="#1a1020" stop-opacity=".34"/></radialGradient>
  </defs>

  <rect width="1600" height="${T_}" fill="url(#hmSky)"/>
  ${e}
  <g class="sun"><circle cx="${k_.x}" cy="${k_.y}" r="${k_.r*3.4}" fill="url(#hmSun)"/><circle cx="${k_.x}" cy="${k_.y}" r="${k_.r}" fill="#fff3c4"/></g>
  <rect y="${T_}" width="1600" height="500" fill="url(#hmSea)"/>
  ${B_()}
  ${n}
  <rect class="mist" x="-60" y="370" width="1720" height="120" fill="url(#hmMist)"/>
  ${F_(440,5,`#5fa6b8`,.5,9,-2,36)}
  ${F_(490,6,`#3f8ea4`,.55,7.5,-4,-30)}

  ${L_()}
  ${R_()}

  ${F_(626,5,`#2f7e94`,.6,6.4,-1,28)}
  ${z_()}
  ${F_(636,6,`#21657c`,.9,5.2,-3,-34)}
  ${t}
  ${F_(700,7,`#1a566c`,.9,7,-5,40)}

  <rect width="1600" height="900" fill="url(#hmVignette)"/>
</svg>`}var H_=`
.mdh-home { position: fixed; inset: 0; z-index: 18; background: #b9d9ea; opacity: 0; pointer-events: none; transition: opacity ${S_}ms ease; overflow: hidden; font-family: Georgia, 'Times New Roman', serif; }
.mdh-home[hidden] { display: none; }
.mdh-home.on { opacity: 1; pointer-events: auto; cursor: pointer; }
.mdh-home svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.mdh-home .title { position: absolute; top: 26px; left: 0; right: 0; text-align: center; font-style: italic; letter-spacing: .08em; font-size: clamp(16px, 2.2vw, 26px); color: #fff4d8; text-shadow: 0 2px 10px rgba(30,16,8,.85); opacity: 0; pointer-events: none; }
.mdh-home.on .title { animation: mdh-home-title 4.6s ease .7s both; }
.mdh-home .travel { animation: mdh-home-arrive ${C_}s cubic-bezier(.15,.55,.25,1) .4s both; }
.mdh-home .bob { transform-origin: 0px 0px; animation: mdh-home-bob 4.4s ease-in-out infinite alternate; }
.mdh-home .wave { animation: mdh-home-wave var(--dur) ease-in-out var(--delay) infinite alternate; }
.mdh-home .sun { animation: mdh-home-sun ${w_}s cubic-bezier(.2,.6,.3,1) .2s both; }
.mdh-home .cloud { animation: mdh-home-cloud var(--t) ease-in-out var(--d) infinite alternate; }
.mdh-home .mist { animation: mdh-home-mist 7s ease-in-out infinite alternate; }
.mdh-home .win { animation: mdh-home-win 5s ease-in-out var(--d) infinite; }
.mdh-home .flick { animation: mdh-home-flick 1.9s ease-in-out infinite; }
.mdh-home .glint { transform-box: fill-box; transform-origin: center; animation: mdh-home-glint 2.6s ease-in-out var(--d) infinite; }
.mdh-home .lantsway { transform-origin: var(--ox) var(--oy); animation: mdh-home-lant 4.8s ease-in-out infinite alternate; }
.mdh-home .smoke { opacity: 0; animation: mdh-home-smoke var(--t) linear var(--d) infinite; }
.mdh-home .pulse { animation: mdh-home-pulse 2.9s ease-in-out infinite; }
@keyframes mdh-home-arrive { from { transform: translateX(860px); } to { transform: translateX(0); } }
@keyframes mdh-home-bob { from { transform: translateY(-3px) rotate(-1.3deg); } to { transform: translateY(4px) rotate(1.3deg); } }
@keyframes mdh-home-wave { from { transform: translateX(calc(var(--shift) * -1)); } to { transform: translateX(var(--shift)); } }
@keyframes mdh-home-sun { from { transform: translateY(150px); } to { transform: translateY(0); } }
@keyframes mdh-home-cloud { from { transform: translateX(calc(var(--dx) * -1)); } to { transform: translateX(var(--dx)); } }
@keyframes mdh-home-mist { from { opacity: .55; transform: translateX(-24px); } to { opacity: 1; transform: translateX(24px); } }
@keyframes mdh-home-win { 0%, 100% { opacity: 1; } 40% { opacity: .85; } 70% { opacity: .95; } }
@keyframes mdh-home-flick { 0%, 100% { opacity: 1; } 18% { opacity: .82; } 37% { opacity: .96; } 58% { opacity: .78; } 81% { opacity: .93; } }
@keyframes mdh-home-glint { 0%, 100% { opacity: .85; transform: scaleX(1); } 50% { opacity: .35; transform: scaleX(.7); } }
@keyframes mdh-home-lant { from { transform: rotate(-2.6deg); } to { transform: rotate(2.6deg); } }
@keyframes mdh-home-smoke { 0% { opacity: 0; transform: translate(0, 0) scale(.6); } 20% { opacity: .5; } 100% { opacity: 0; transform: translate(26px, -110px) scale(1.8); } }
@keyframes mdh-home-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
@keyframes mdh-home-title { 0% { opacity: 0; transform: translateY(-6px); } 18% { opacity: 1; transform: none; } 78% { opacity: 1; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .mdh-home *, .mdh-home.on .title { animation: none !important; } .mdh-home.on .title { opacity: 1; } }
`,U_=class{constructor({title:e=`Volta ao porto`,onClick:t=null}={}){this.style=document.createElement(`style`),this.style.textContent=H_,document.head.appendChild(this.style),this.root=document.createElement(`div`),this.root.className=`mdh-home`,this.root.hidden=!0,this.root.innerHTML=`${V_()}<div class="title"></div>`,this.root.querySelector(`.title`).textContent=e,document.body.appendChild(this.root),this._open=!1,this._timer=null,this.onClick=t,this._handleClick=()=>{this._open&&typeof this.onClick==`function`&&this.onClick()},this.root.addEventListener(`click`,this._handleClick)}get isOpen(){return this._open}open(){clearTimeout(this._timer),this._open=!0,this.root.hidden=!1,this.root.offsetWidth,this.root.classList.add(`on`)}close(){this._open&&(this._open=!1,this.root.classList.remove(`on`),clearTimeout(this._timer),this._timer=setTimeout(()=>{this.root.hidden=!0},700))}dispose(){clearTimeout(this._timer),this.root.removeEventListener(`click`,this._handleClick),this.root.remove(),this.style.remove()}},W_=650,G_=9,K_=1800,q_=14,J_=400,Y_=626,X_=592,Z_=1e3,Q_={x:1210,y:350,r:60},$_=330,ev=534,tv={x0:480,x1:890,top:588},nv={dx:210,dy:-176,scale:.24},rv=e=>Math.round(e*10)/10;function iv(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function av(e){let t=``;for(let n=0;n<6;n++){let r=80+n*270+e()*90,i=60+e()*170,a=.7+e()*.9,o=n%2?`#fbd9b4`:`#f4b890`;t+=`<g class="cloud" style="--t:${rv(70+e()*50)}s;--d:${rv(-e()*60)}s;--dx:${rv(120+e()*120)}px"><g transform="translate(${rv(r)} ${rv(i)}) scale(${rv(a)})"><ellipse cx="0" cy="0" rx="86" ry="17" fill="${o}" fill-opacity=".85"/><ellipse cx="-26" cy="-13" rx="40" ry="17" fill="${o}" fill-opacity=".85"/><ellipse cx="22" cy="-9" rx="32" ry="14" fill="${o}" fill-opacity=".85"/></g></g>`}return t}function ov(e,t,n,r,i,a,o){let s=`M-200 ${e}`;for(let e=-200;e<1800;e+=100)s+=` q 25 ${-t} 50 0 t 50 0`;return s+=` L1800 900 L-200 900 Z`,`<path class="wave" d="${s}" fill="${n}" fill-opacity="${r}" style="--dur:${i}s;--delay:${a}s;--shift:${o}px"/>`}function sv(e,t){return`<path d="M${e-10} ${t} L${e-10} ${t-56} Q${e-10} ${t-66} ${e} ${t-66} Q${e+10} ${t-66} ${e+10} ${t-56} L${e+10} ${t} Z" fill="#26304c" stroke="#10162a" stroke-width="2"/>
    <circle cx="${e}" cy="${t-78}" r="11" fill="#26304c" stroke="#10162a" stroke-width="2"/>`}function cv(e,t,{legs:n=!1,cane:r=!1}={}){let i=n?` class="gf-leg-a"`:``,a=n?` class="gf-leg-b"`:``;return`${r?`<line x1="${e+11}" y1="${t-36}" x2="${e+15}" y2="${t}" stroke="#5a3a22" stroke-width="3" stroke-linecap="round"/>`:``}
    <rect${i} x="${e-8}" y="${t-26}" width="7" height="26" rx="2" fill="#3a3038" stroke="#1d1424" stroke-width="1.5"/>
    <rect${a} x="${e+1}" y="${t-26}" width="7" height="26" rx="2" fill="#3a3038" stroke="#1d1424" stroke-width="1.5"/>
    <path d="M${e-13} ${t-24} L${e-10} ${t-58} Q${e} ${t-64} ${e+10} ${t-58} L${e+13} ${t-24} Z" fill="#6b5f4e" stroke="#2a2018" stroke-width="2"/>
    <circle cx="${e}" cy="${t-72}" r="10.5" fill="#d4ae8a" stroke="#2a2018" stroke-width="2"/>
    <path d="M${e-8} ${t-70} Q${e} ${t-50} ${e+8} ${t-70} Q${e} ${t-64} ${e-8} ${t-70} Z" fill="#efece4" stroke="#8a857a" stroke-width="1"/>
    <path d="M${e-9.5} ${t-79} Q${e} ${t-97} ${e+9.5} ${t-79} Z" fill="#2e2a34" stroke="#1d1424" stroke-width="1.5"/>
    <ellipse cx="${e}" cy="${t-79}" rx="16" ry="3.5" fill="#2e2a34" stroke="#1d1424" stroke-width="1.5"/>`}function lv(e,t,n){return`<g class="hug-breath">
    <g transform="rotate(7 ${e} ${n})">${cv(e,n)}</g>
    <g transform="rotate(-7 ${t} ${n})">${sv(t,n)}</g>
    <path d="M${e+6} ${n-52} Q${(e+t)/2+4} ${n-44} ${t+10} ${n-50}" stroke="#6b5f4e" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M${t-6} ${n-48} Q${(e+t)/2-4} ${n-40} ${e-12} ${n-46}" stroke="#26304c" stroke-width="7" stroke-linecap="round" fill="none"/>
  </g>`}function uv(){return`
    <path d="M-80 600 L-80 430 Q40 360 170 384 Q270 336 390 376 Q480 392 540 450 Q580 500 556 592 L-80 600 Z" fill="#4f6252" stroke="#2a3228" stroke-width="3"/>
    <path d="M-80 470 Q60 430 190 448 Q300 410 420 440 Q500 456 540 500" stroke="#3b4a3e" stroke-opacity=".55" stroke-width="4" fill="none"/>
    <ellipse cx="120" cy="446" rx="38" ry="18" fill="#3b5a3f" stroke="#243024" stroke-width="2.5"/>
    <ellipse cx="232" cy="420" rx="30" ry="14" fill="#3b5a3f" stroke="#243024" stroke-width="2.5"/>
    <ellipse cx="344" cy="414" rx="42" ry="19" fill="#3b5a3f" stroke="#243024" stroke-width="2.5"/>
    <ellipse cx="470" cy="470" rx="28" ry="13" fill="#3b5a3f" stroke="#243024" stroke-width="2.5"/>
    <path d="M-80 560 Q120 545 300 568 Q440 584 560 592 L560 614 Q300 624 -80 614 Z" fill="#d8bf8e" stroke="#7a6240" stroke-width="3"/>
    <ellipse cx="150" cy="578" rx="26" ry="9" fill="#6a6a70" stroke="#34343a" stroke-width="2.5"/>
    <ellipse cx="420" cy="590" rx="18" ry="7" fill="#6a6a70" stroke="#34343a" stroke-width="2.5"/>
    <path d="M214 598 Q252 560 292 598 Z" fill="#7a5232" stroke="#2e1c0e" stroke-width="2.5"/>
    <path d="M222 596 Q252 566 284 596" stroke="#a87440" stroke-width="3" fill="none"/>`}function dv(){let e=``;for(let t=tv.x0+20;t<=tv.x1-10;t+=80)e+=`<rect x="${t}" y="${tv.top+12}" width="12" height="${666-tv.top-12}" fill="#6a5238" stroke="#2a1a0e" stroke-width="2"/>`;let t=``;for(let e=tv.x0;e<=tv.x1;e+=48)t+=`<line x1="${e}" y1="${tv.top}" x2="${e}" y2="${tv.top+12}" stroke="#5a4630" stroke-opacity=".55" stroke-width="2"/>`;return`
    ${e}
    <rect x="${tv.x0}" y="${tv.top}" width="${tv.x1-tv.x0}" height="12" fill="url(#fnDeck)" stroke="#3a2a18" stroke-width="3"/>
    ${t}
    <rect x="697" y="${tv.top-82}" width="6" height="82" fill="#4a3626"/>
    <ellipse class="flick" cx="700" cy="${tv.top-92}" rx="64" ry="64" fill="url(#fnGlow)"/>
    <rect x="692" y="${tv.top-106}" width="16" height="22" rx="3" fill="#f3dc9a" stroke="#3a2412" stroke-width="2.5"/>
    <rect x="696" y="${tv.top-100}" width="8" height="10" rx="3" fill="#fff6d8"/>`}function fv(){return`
    <g transform="translate(${Z_} ${Y_})">
      <g class="leave"><g class="bob">
        <ellipse cx="0" cy="34" rx="170" ry="10" fill="#3a2a30" fill-opacity=".35"/>
        <ellipse class="hug-glow" cx="-118" cy="-78" rx="130" ry="130" fill="url(#fnGlow)"/><ellipse class="hug-glow" cx="-118" cy="-78" rx="70" ry="70" fill="url(#fnGlow)"/>
        <rect x="14" y="-208" width="8" height="176" fill="#5a3a22" stroke="#2a1a0e" stroke-width="2"/>
        <path d="M22 -206 L64 -198 L22 -190 Z" fill="#c2503a" stroke="#2a1a0e" stroke-width="2"/>
        <g class="sail">
          <path d="M22 -204 L150 -66 L22 -66 Z" fill="#f2e6cc" stroke="#5a4a38" stroke-width="3" stroke-linejoin="round"/>
          <path d="M22 -135 L98 -66" stroke="#5a4a38" stroke-opacity=".3" stroke-width="2"/>
          <rect x="60" y="-110" width="26" height="22" fill="#d6b98a" stroke="#5a4a38" stroke-width="2" stroke-dasharray="4 3"/>
        </g>
        <rect x="22" y="-69" width="130" height="5" fill="#6a4a2e" stroke="#2e1c0e" stroke-width="2"/>
        <path d="M150 -48 L-132 -34 L-114 22 Q-60 34 70 32 Q122 26 150 -48 Z" fill="#7a5232" stroke="#2e1c0e" stroke-width="3"/>
        <path d="M150 -48 L-132 -34" stroke="#a87440" stroke-width="6" stroke-linecap="round"/>
        <path d="M120 -4 L-100 6" stroke="#2e1c0e" stroke-opacity=".4" stroke-width="3"/>
        <g class="pl-stand">${sv(-102,-34)}</g>
        <g class="pair-hug">${lv(-136,-102,-34)}</g>
        <g class="pair-side">${sv(-102,-34)}${cv(-62,-34,{cane:!0})}</g>
      </g></g>
    </g>`}function pv(){return`<g class="gf-walk"><g class="gf-fade"><g class="gf-move"><g class="gf-body">${cv($_,X_,{legs:!0,cane:!0})}</g></g></g></g>`}function mv(){let e=av(iv(3141)),t=``;for(let e=0;e<7;e++)t+=`<ellipse class="glint" cx="${Q_.x}" cy="${420+e*26}" rx="${rv(50-e*4.5)}" ry="2.8" fill="#fff4cc" fill-opacity=".8" style="--d:${rv(-e*.5)}s"/>`;let n=``;for(let e=0;e<5;e++)n+=`<ellipse class="glint" cx="${700+(e%2?5:-5)}" cy="${652+e*18}" rx="${rv(20-e*2.4)}" ry="3" fill="#ffe6a0" fill-opacity=".65" style="--d:${rv(-e*.4)}s"/>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Fim de tarde numa ilha baixa: um homem velho de chapéu desce pela areia até o cais, onde um barco espera. Os dois se abraçam e o barco parte para o sol.">
  <defs>
    <linearGradient id="fnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b88bd"/><stop offset=".45" stop-color="#c9a7b4"/><stop offset=".78" stop-color="#f3bf86"/><stop offset="1" stop-color="#f59a58"/></linearGradient>
    <linearGradient id="fnSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a468"/><stop offset=".18" stop-color="#9c7f8c"/><stop offset=".55" stop-color="#2f5f7e"/><stop offset="1" stop-color="#173f58"/></linearGradient>
    <linearGradient id="fnDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4b684"/><stop offset="1" stop-color="#a98a5a"/></linearGradient>
    <radialGradient id="fnMist" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f8dcc4" stop-opacity=".95"/><stop offset=".6" stop-color="#f8dcc4" stop-opacity=".8"/><stop offset="1" stop-color="#f8dcc4" stop-opacity="0"/></radialGradient>
    <radialGradient id="fnGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".75"/><stop offset=".35" stop-color="#ffc468" stop-opacity=".25"/><stop offset="1" stop-color="#ffa840" stop-opacity="0"/></radialGradient>
    <radialGradient id="fnSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffd890" stop-opacity=".45"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient>
    <radialGradient id="fnVignette" cx=".5" cy=".5" r=".78"><stop offset=".6" stop-color="#1a1020" stop-opacity="0"/><stop offset="1" stop-color="#1a1020" stop-opacity=".34"/></radialGradient>
  </defs>

  <rect width="1600" height="${J_}" fill="url(#fnSky)"/>
  ${e}
  <g class="pulse"><circle cx="${Q_.x}" cy="${Q_.y}" r="${Q_.r*3.4}" fill="url(#fnSun)"/><circle cx="${Q_.x}" cy="${Q_.y}" r="${Q_.r}" fill="#fff3c4"/></g>
  <rect y="${J_}" width="1600" height="500" fill="url(#fnSea)"/>
  ${t}
  ${ov(440,5,`#c98f86`,.45,9,-2,36)}
  ${ov(490,6,`#6f7f96`,.5,7.5,-4,-30)}

  ${uv()}
  <ellipse class="mist-fin" cx="270" cy="490" rx="470" ry="190" fill="url(#fnMist)"/>
  ${dv()}
  ${pv()}

  ${ov(622,5,`#3f6f8e`,.55,6.4,-1,28)}
  ${fv()}
  ${ov(632,6,`#27597a`,.9,5.2,-3,-34)}
  ${n}
  ${ov(696,7,`#173f58`,.9,7,-5,40)}

  <rect width="1600" height="900" fill="url(#fnVignette)"/>
</svg>`}var hv=`
.mdh-fin { position: fixed; inset: 0; z-index: 18; background: #e8b48a; opacity: 0; pointer-events: none; transition: opacity ${W_}ms ease; overflow: hidden; font-family: Georgia, 'Times New Roman', serif; }
.mdh-fin[hidden] { display: none; }
.mdh-fin.on { opacity: 1; pointer-events: auto; cursor: pointer; }
.mdh-fin svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.mdh-fin .title { position: absolute; top: 26px; left: 0; right: 0; text-align: center; font-style: italic; letter-spacing: .08em; font-size: clamp(16px, 2.2vw, 26px); color: #fff4d8; text-shadow: 0 2px 10px rgba(30,16,8,.85); opacity: 0; pointer-events: none; }
.mdh-fin.on .title { animation: mdh-fin-title 4.6s ease .7s both; }

/* sempre animado */
.mdh-fin .bob { transform-origin: 0px 0px; animation: mdh-fin-bob 4.4s ease-in-out infinite alternate; }
.mdh-fin .wave { animation: mdh-fin-wave var(--dur) ease-in-out var(--delay) infinite alternate; }
.mdh-fin .cloud { animation: mdh-fin-cloud var(--t) ease-in-out var(--d) infinite alternate; }
.mdh-fin .flick { animation: mdh-fin-flick 1.9s ease-in-out infinite; }
.mdh-fin .glint { transform-box: fill-box; transform-origin: center; animation: mdh-fin-glint 2.6s ease-in-out var(--d) infinite; }
.mdh-fin .pulse { animation: mdh-fin-pulse 5.2s ease-in-out infinite; }

/* etapa 'appear': a névoa se abre e o avô sai dela e anda até o cais */
.mdh-fin .mist-fin { animation: mdh-fin-mist ${G_}s ease-out .2s both; }
.mdh-fin .gf-fade { opacity: 0; animation: mdh-fin-gf-in 2.6s ease .8s both; }
.mdh-fin .gf-move { animation: mdh-fin-walk 8s cubic-bezier(.35,.1,.45,1) .8s both; }
.mdh-fin .gf-body { animation: mdh-fin-step .8s ease-in-out .8s 10 alternate; }
.mdh-fin .gf-leg-a { transform-box: fill-box; transform-origin: 50% 0; animation: mdh-fin-leg .8s ease-in-out .8s 10 alternate; }
.mdh-fin .gf-leg-b { transform-box: fill-box; transform-origin: 50% 0; animation: mdh-fin-leg .8s ease-in-out .8s 10 alternate-reverse; }

/* trocas de figura entre as etapas */
.mdh-fin .gf-walk, .mdh-fin .pl-stand { transition: opacity .6s ease; }
.mdh-fin .pair-hug, .mdh-fin .pair-side, .mdh-fin .hug-glow { opacity: 0; transition: opacity .8s ease; }
.mdh-fin[data-stage="hug"] .gf-walk, .mdh-fin[data-stage="depart"] .gf-walk,
.mdh-fin[data-stage="hug"] .pl-stand, .mdh-fin[data-stage="depart"] .pl-stand { opacity: 0; }
.mdh-fin[data-stage="hug"] .pair-hug { opacity: 1; }
.mdh-fin[data-stage="hug"] .hug-glow { opacity: 1; transition-duration: 1.4s; }
.mdh-fin[data-stage="depart"] .pair-side { opacity: 1; transition-delay: .3s; }
.mdh-fin .hug-breath { transform-box: fill-box; transform-origin: 50% 100%; }
.mdh-fin[data-stage="hug"] .hug-breath { animation: mdh-fin-breath 3.2s ease-in-out infinite alternate; }
.mdh-fin[data-stage="hug"] .hug-glow { animation: mdh-fin-glow 3.2s ease-in-out infinite alternate; }

/* etapa 'depart': a vela sobe e o barco se afasta rumo ao sol */
.mdh-fin .sail { transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(.04); }
.mdh-fin[data-stage="depart"] .sail { animation: mdh-fin-hoist 2.6s cubic-bezier(.3,.7,.3,1) .6s both; }
.mdh-fin .leave { transform-origin: 0px 0px; }
.mdh-fin[data-stage="depart"] .leave { animation: mdh-fin-leave 12s cubic-bezier(.45,.05,.35,1) 2s both; }

@keyframes mdh-fin-bob { from { transform: translateY(-3px) rotate(-1.3deg); } to { transform: translateY(4px) rotate(1.3deg); } }
@keyframes mdh-fin-wave { from { transform: translateX(calc(var(--shift) * -1)); } to { transform: translateX(var(--shift)); } }
@keyframes mdh-fin-cloud { from { transform: translateX(calc(var(--dx) * -1)); } to { transform: translateX(var(--dx)); } }
@keyframes mdh-fin-flick { 0%, 100% { opacity: 1; } 18% { opacity: .82; } 37% { opacity: .96; } 58% { opacity: .78; } 81% { opacity: .93; } }
@keyframes mdh-fin-glint { 0%, 100% { opacity: .85; transform: scaleX(1); } 50% { opacity: .35; transform: scaleX(.7); } }
@keyframes mdh-fin-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .86; } }
@keyframes mdh-fin-mist { from { opacity: 1; } to { opacity: .08; } }
@keyframes mdh-fin-gf-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes mdh-fin-walk { from { transform: translateX(0); } to { transform: translateX(${ev}px); } }
@keyframes mdh-fin-step { from { transform: translateY(0); } to { transform: translateY(-2.5px); } }
@keyframes mdh-fin-leg { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }
@keyframes mdh-fin-breath { from { transform: scaleY(1); } to { transform: scaleY(1.012); } }
@keyframes mdh-fin-glow { from { transform: scale(.9); } to { transform: scale(1.12); } }
@keyframes mdh-fin-hoist { from { transform: scaleY(.04); } to { transform: scaleY(1); } }
@keyframes mdh-fin-leave { from { transform: translate(0, 0) scale(1); } to { transform: translate(${nv.dx}px, ${nv.dy}px) scale(${nv.scale}); } }
@keyframes mdh-fin-title { 0% { opacity: 0; transform: translateY(-6px); } 18% { opacity: 1; transform: none; } 78% { opacity: 1; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .mdh-fin *, .mdh-fin.on .title { animation: none !important; transition: none !important; }
  .mdh-fin .gf-fade { opacity: 1; }
  .mdh-fin .gf-move { transform: translateX(${ev}px); }
  .mdh-fin .mist-fin { opacity: .08; }
  .mdh-fin[data-stage="depart"] .leave { transform: translate(${nv.dx}px, ${nv.dy}px) scale(${nv.scale}); }
  .mdh-fin[data-stage="depart"] .sail { transform: scaleY(1); }
  .mdh-fin.on .title { opacity: 1; }
}
`,gv=()=>typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,_v=class{constructor({title:e=`O reencontro`,onClick:t=null}={}){this.style=document.createElement(`style`),this.style.textContent=hv,document.head.appendChild(this.style),this.root=document.createElement(`div`),this.root.className=`mdh-fin`,this.root.dataset.stage=`appear`,this.root.hidden=!0,this.root.innerHTML=`${mv()}<div class="title"></div>`,this.root.querySelector(`.title`).textContent=e,document.body.appendChild(this.root),this._open=!1,this._openedAt=0,this._timers=[],this._paused=!1,this._pausedAt=0,this._hideTimer=null,this.onClick=t,this._handleClick=()=>{this._open&&typeof this.onClick==`function`&&this.onClick()},this.root.addEventListener(`click`,this._handleClick)}get isOpen(){return this._open}_later(e,t){let n={fn:e,remaining:t,startedAt:0,id:null};this._timers.push(n),this._paused||this._arm(n)}_arm(e){e.startedAt=performance.now(),e.id=setTimeout(()=>{this._timers=this._timers.filter(t=>t!==e),e.fn()},e.remaining)}_clearTimers(){for(let e of this._timers)clearTimeout(e.id);this._timers=[]}pause(){if(!this._paused&&this._open){this._paused=!0,this._pausedAt=performance.now();for(let e of this._timers)clearTimeout(e.id),e.remaining=Math.max(0,e.remaining-(this._pausedAt-e.startedAt))}}resume(){if(this._paused){this._paused=!1,this._openedAt+=performance.now()-this._pausedAt;for(let e of this._timers)this._arm(e)}}open(){clearTimeout(this._hideTimer),this._clearTimers(),this._paused=!1,this._open=!0,this.root.dataset.stage=`appear`,this.root.hidden=!1,this.root.offsetWidth,this._openedAt=performance.now(),this.root.classList.add(`on`)}hug(e){if(!this._open){e?.();return}let t=gv()?0:G_*1e3,n=Math.max(0,t-(performance.now()-this._openedAt));this._later(()=>{this.root.dataset.stage=`hug`,this._later(()=>e?.(),gv()?600:K_)},n)}depart(e){if(!this._open){e?.();return}this.root.dataset.stage=`depart`,this._later(()=>e?.(),gv()?2500:q_*1e3)}close(){this._open&&(this._open=!1,this._paused=!1,this._clearTimers(),this.root.classList.remove(`on`),clearTimeout(this._hideTimer),this._hideTimer=setTimeout(()=>{this.root.hidden=!0,this.root.dataset.stage=`appear`},700))}dispose(){this._clearTimers(),clearTimeout(this._hideTimer),this.root.removeEventListener(`click`,this._handleClick),this.root.remove(),this.style.remove()}},vv=new Dd,yv=new fd,bv=new pd({sceneManager:yv}),xv=new Od({settings:vv}),Sv=new Dg({settings:vv});new URLSearchParams(window.location.search).has(`novo`)&&jd.clearSave();var $=new jd;bv.setRenderScale(vv.renderScale),vv.onChange(e=>bv.setRenderScale(e.renderScale));var Cv=new pf;Cv.addTo(yv.scene);var wv=new yp;wv.addTo(yv.scene);var Tv=nh.find(e=>e.id===`ilha-lanterna`).position,Ev=new ff({island:yp.ISLAND_CONFIG,island2:Vh(Tv[0],Tv[2])});Ev.addTo(yv.scene);var Dv=new Jm;Dv.addObstacles(wv.getObstacles());var Ov=new eg({position:[Tv[0],Tv[2]]});Ov.addTo(yv.scene),Dv.addObstacles(Ov.getObstacles());var kv=nh.find(e=>e.id===`ilha-final`).position,Av=new vg({position:[kv[0],kv[2]]});Av.addTo(yv.scene),Dv.addObstacles(Av.getObstacles());var jv=new bg(ih);for(let e of nh)jv.include(e.position[0],e.position[2],(e.radius??15)+20);for(let e of yh){let t=e.position,n=Array.isArray(t)?t[0]:t?.x,r=Array.isArray(t)?t[t.length-1]:t?.z;(n<ih.minX||n>ih.maxX||r<ih.minZ||r>ih.maxZ)&&console.warn(`[SeaBounds] item "${e.id}" fora de SEA_BOUNDS (data/story.js): a parede foi ampliada para ele. Mova o item ou os limites.`),jv.include(n,r,30)}var Mv=new Th({items:yh,ocean:Ev});Mv.addTo(yv.scene);var Nv=new Cp({points:nh.map(e=>({...e,position:new V(...e.position)}))});Nv.addTo(yv.scene),$.setTotalIslands(0);var Pv=Nv.getById(`primeira-boia`),Fv=Nv.getById(`ilha-lanterna`),Iv=Nv.getById(`esperanca-ii`),Lv=Nv.getById(`porto-casa`),Rv=Nv.getById(`ilha-final`),zv=()=>{let e=0;for(let t=1;t<=3;t++)$.hasFlag(`final-fish-${t}`)&&e++;return e},Bv=Pv.radius,Vv=new Ah({position:[Iv.position.x,Iv.position.z],ocean:Ev});Vv.addTo(yv.scene);var Hv=new yg({position:Iv.position,radius:Iv.radius,...rh}),Uv=null;function Wv(){let e=$.hasFlag(`note-found`),t=$.hasFlag(`dutra-rescued`);Nv.setActive(`primeira-boia`,!e),Nv.setActive(`esperanca-ii`,e&&!t);let n=$.hasFlag(`dutra-home`),r=$.hasFlag(`home-returned`);Nv.setActive(`ilha-lanterna`,t&&!n),Nv.setActive(`porto-casa`,n&&!r);let i=$.hasFlag(`grandfather-met`);Nv.setActive(`ilha-final`,r&&!i),Av.setActive(r),Vv.setActive(e),Vv.setRescued(t),Ov.setActive(t),Uv?.setVisible(t&&!r),Mv.refresh(e=>$.hasCollected(e),e=>$.hasFlag(e))}Wv();var Gv=()=>$.hasFlag(`note-found`)?$.hasFlag(`dutra-rescued`)?$.hasFlag(`home-returned`)?Rv:$.hasFlag(`dutra-home`)?Lv:Fv:Iv:Pv,Kv=(e,t)=>Math.hypot(e.position.x-t.x,e.position.z-t.z),qv=e=>Td(vv.keymap[e].find(Boolean)),Jv=null;function Yv(e){let t=e?`${e}:${$.fishCaught}:${zv()}`:null;if(t===Jv)return;Jv=t;let n=e?sh[e]({n:$.fishCaught,goal:3,finalN:zv(),finalGoal:3,fishKey:qv(`fish`),interactKey:qv(`interact`)}):null;gy.setObjective(n?.title??null,n?.text??null)}var Xv=null;function Zv(e,t,n=null){let r=n??oh[e];xv.reset(),gy.setPrompt(null),wy.open({name:r.name,lines:r.lines,onClose:t})}function Qv(){Cy.open(),Zv(`grandfather`,()=>{Cy.hug(()=>{Zv(`grandfatherHug`,()=>{Cy.depart(()=>{Cy.close(),$.setFlag(`grandfather-met`),Wv()})})})})}var $v=e=>$.hasVisited(e);$.onChange(()=>{Nv.refresh($v),Mv.refresh(e=>$.hasCollected(e),e=>$.hasFlag(e))}),Nv.refresh($v);var ey=new im({position:new V(0,.6,0),input:xv,ocean:Ev});ey.addTo(yv.scene);var ty=new am;ty.addTo(yv.scene);var ny=new Cm;ey.boat.add(ny.group),Uv=new wm,ey.boat.add(Uv.group),Uv.setVisible($.hasFlag(`dutra-rescued`));var ry=new th,iy=new Dm({ocean:Ev});iy.addTo(yv.scene);var ay=!1,oy=new Km({input:xv,sailor:ny,rig:iy,ui:ry,ocean:Ev,boat:ey.mesh,audio:Sv,keys:{fish:()=>qv(`fish`),stow:()=>qv(`stow`)},spotId:`primeira-boia`,onCatch:({fish:e})=>{let t=$.recordCatch(e);if(e.junk)return null;if(e.tier===`lendario`)return $.setFlag(`island-fished`),`Ilha da Lanterna`;if(ay&&$.hasFlag(`final-reached`)&&!$.hasFlag(`grandfather-met`)){let e=zv();e<3&&$.setFlag(`final-fish-${e+1}`);let t=Math.min(e+1,3);return t>=3&&oy.endSessionAfterResult(),`Peixes ${t}/3`}return t>=3&&!$.hasFlag(`note-found`)&&(oy.endSessionAfterResult(),Xv=`note`),`Peixes ${Math.min(t,3)}/3`},tutorial:{pending:()=>!$.hasTutorial(`fishing`),done:()=>$.completeTutorial(`fishing`),failed:()=>$.failTutorial(`fishing`),attempts:()=>$.tutorialAttempts(`fishing`)}}),sy=new V(-1.5,5.5,11),cy=new V,ly=new V,uy=new V,dy=6,fy=!1,py=0,my=new bd({camera:yv.camera,target:ey.mesh,offset:new V(0,8,14)}),hy=new jf;bv.addResizeListener(()=>hy.onResize());var gy=new Md({gameState:$});gy.setVisible(!1),gy.setToolHint(`${qv(`journal`)} · Diário`);var _y=new Wg({gameState:$,keyLabel:()=>qv(`journal`)}),vy=new Xg({settings:vv}),yy=new Ag,by=new t_({settings:vv}),xy=new x_,Sy=new U_({onClick:()=>{wy.isOpen&&wy.advance()}}),Cy=new _v({onClick:()=>{wy.isOpen&&wy.advance()}}),wy=new Vd({settings:vv,audio:Sv});xy.root.addEventListener(`click`,()=>{xy.isOpen&&wy.isOpen&&wy.advance()});var Ty=new of,Ey=!1,Dy=0,Oy=new V,ky=!1,Ay=new af({settings:vv,onPlay:zy});Ay.show();var jy=new af({settings:vv,mode:`pause`,onPlay:Ly}),My=!1,Ny=0,Py=0,Fy=0;function Iy(){My||Ey||$.phase===`menu`||(My=!0,Py=Ny,xv.reset(),Sv.setPaused(!0),Cy.pause(),document.body.classList.add(`mdh-paused`),jy.show())}function Ly(){My&&(My=!1,jy.hide(),document.body.classList.remove(`mdh-paused`),Cy.resume(),Sv.setPaused(!1),xv.reset())}function Ry(){xv.reset(),ky=!1,Dy=0,ey.mesh.position.set(0,.6,0),ey.mesh.rotation.set(0,0,0),yv.camera.position.set(0,8,14),yv.camera.lookAt(ey.mesh.position)}async function zy(){Ey||=(Sv.play(`ui`),Ey=!0,await Ty.to(1,.4),Ay.hide(),hy.reset(),bv.setView(hy),$.setPhase(`harbor`),xv.reset(),await Ty.to(0,.6),!1)}function By(e){let t=Id(e.id,$.talkedTo);t&&(gy.setPrompt(null),hy.faceNPC(e),xv.reset(),wy.open({name:t.name,lines:t.lines,action:t.action,onClose:()=>{$.markTalked(e.id),hy.markTalked(e.id)},onAction:()=>Vy()}))}async function Vy(){Ey||=(Ey=!0,gy.setPrompt(null),await Ty.to(1,.6),Ry(),bv.setView(yv),$.setPhase(`sailing`),gy.setVisible(!0),xv.reset(),await Ty.to(0,.8),!1)}bv.start((e,t)=>{if(xv.consumePause()&&(My?jy.back()||Ly():Iy()),My){Fy=t-Py;return}let n=t-Fy;Ny=n,Ev.update(n),wv.update(n),Nv.update(n,Ev),Vv.update(n),Ov.update(n),Av.update(n);let{phase:r}=$;if(Sv.update(e,{phase:r,speed:Dy,fishing:oy.active,scene:xy.isOpen?`cabin`:Sy.isOpen||Cy.isOpen?`home`:null,mood:Sy.isOpen||$.hasFlag(`home-returned`)?`home`:$.hasFlag(`island-reached`)?`island`:r===`sailing`?`sea`:`harbor`}),r===`menu`){let t=n*.07;yv.camera.position.set(Math.sin(t)*24,6.5+Math.sin(n*.2)*.8,Math.cos(t)*24),yv.camera.lookAt(0,2,0),ey.float(e),ty.update(e,ey.mesh.position,null),Cv.update(yv.camera.position);return}if(r===`harbor`){if(wy.isOpen){xv.consumeInteract()&&wy.advance(),wy.update(e),hy.update(e,n,xv,{frozen:!0});return}hy.update(e,n,xv);let t=xv.consumeInteract();if(Ey)return;let r=hy.getNearbyNPC();if(r)gy.setPrompt(`Pressione ${Td(vv.keymap.interact[0])} para conversar com ${r.name}`),t&&By(r);else{let e=Td(vv.keymap.left[0]),t=Td(vv.keymap.right[0]);gy.setPrompt(`${e} / ${t} para andar pelo cais`)}return}let i=ey.mesh.position,a=Kv(Pv,i)<=Bv;if(Mv.update(n,i),Uv.update(e,n),ky&&e>0){let t=Math.hypot(i.x-Oy.x,i.z-Oy.z)/e;Dy+=(t-Dy)*md(6,e)}if(Oy.copy(i),ky=!0,_y.isOpen){yy.hide(),xv.consumeJournal()&&(_y.close(),Sv.play(`page`)),ey.float(e),gy.setPrompt(null),ty.update(e,i,null),my.update(e),Cv.update(yv.camera.position);return}let o=vy.isOpen?vy:by.isOpen?by:null;if(o){yy.hide(),xv.consumeInteract()&&o.advance(),xv.consumeJournal(),ey.float(e),gy.setPrompt(null),Yv(null),ty.update(e,i,null),my.update(e),Cv.update(yv.camera.position);return}if(wy.isOpen){yy.hide(),xv.consumeInteract()&&wy.advance(),wy.update(e),ey.float(e),gy.setPrompt(null),Yv(null),ty.update(e,i,null),my.update(e),Cv.update(yv.camera.position);return}if(Cy.isOpen){yy.hide(),xv.consumeInteract(),xv.consumeJournal(),ey.float(e),gy.setPrompt(null),Yv(null),ty.update(e,i,null),my.update(e),Cv.update(yv.camera.position);return}oy.active?ey.float(e):(ey.update(e),Dv.resolve(ey.mesh.position,ey.mesh.rotation.y),jv.resolve(ey.mesh.position));let s=$.hasFlag(`island-reached`),c=s&&Kv(Fv,i)<=Fv.radius,l=$.hasFlag(`final-reached`)&&!$.hasFlag(`grandfather-met`)&&Kv(Rv,i)<=Rv.radius,u=(a||c||l)&&!oy.active&&!Ey;u?xv.consumeFishPress()&&(oy.spotId=c?`ilha-lanterna`:`primeira-boia`,ay=l&&!c,oy.start()):oy.active||(xv.consumeFishPress(),xv.consumeFishRelease());let d=Ov.getLanding(),f=s&&!oy.active&&!Ey&&Math.hypot(i.x-d.x,i.z-d.z)<=d.radius;f?xv.consumeInteract()&&(xv.reset(),gy.setPrompt(null),xy.open(),Sv.play(`door`),Zv(`cabin`,()=>{xy.close(),$.setFlag(`cabin-read`)})):oy.active||xv.consumeInteract();let p=!oy.active&&jv.isNear(i);if(gy.setPrompt(p&&!wy.isOpen?ah.wrongWay:f&&!wy.isOpen?`Pressione ${qv(`interact`)} para entrar na cabana`:u&&!wy.isOpen?`Pressione ${qv(`fish`)} para pescar`:null),oy.update(e,n),xv.consumeJournal()&&!oy.active&&!Ey&&(_y.open(),Sv.play(`page`)),!oy.active&&!_y.isOpen&&!Ey){let e=Mv.getNearby(i);if(e){$.collectItem(e.id);let t=bh[e.id];xv.reset(),gy.setPrompt(null),(t.kind===`bottle`?vy:by).open(t),Sv.play(t.kind===`bottle`?`bottle`:`relic`)}}if(!Xv&&$.hasFlag(`cabin-read`)&&!$.hasFlag(`dutra-home`)&&(Xv=`dutraHome`),!Xv&&zv()>=3&&!$.hasFlag(`grandfather-met`)&&(Xv=`grandfather`),Xv&&!oy.active&&!Ey&&!wy.isOpen){let e=Xv;Xv=null,e===`note`?Zv(`note`,()=>{$.setFlag(`note-found`),Wv()}):e===`dutraHome`?Zv(`dutraHome`,()=>{$.setFlag(`dutra-home`),Wv()}):e===`grandfather`&&Qv()}if($.hasFlag(`note-found`)&&!$.hasFlag(`dutra-rescued`)&&!oy.active&&!Ey){let t=Hv.update(e,i,Dy);t.inside?yy.show(t):yy.hide(),t.done&&(yy.hide(),$.setFlag(`dutra-rescued`),Sv.play(`rescue`),Wv(),Zv(`rescue`))}else yy.hide();let m=Gv(),h=Kv(m,i)<=m.radius;m===Fv&&h&&!$.hasVisited(Fv.id)&&!wy.isOpen&&($.visitIsland(Fv.id),Zv($.hasFlag(`dutra-rescued`)?`islandDutra`:`islandPlaceholder`,()=>$.setFlag(`island-reached`))),m===Rv&&h&&!$.hasFlag(`final-reached`)&&!oy.active&&!wy.isOpen&&!Ey&&($.setFlag(`final-reached`),$.visitIsland(Rv.id),Zv(`finalArrival`)),m===Lv&&h&&!$.hasFlag(`home-returned`)&&!oy.active&&!wy.isOpen&&!Ey&&(Sy.open(),Zv(`homecoming`,()=>{Sy.close(),$.setFlag(`home-returned`),Wv()}));let g=null;oy.active||(g=$.hasFlag(`note-found`)?$.hasFlag(`dutra-rescued`)?$.hasFlag(`island-reached`)?$.hasFlag(`cabin-read`)?$.hasFlag(`home-returned`)?$.hasFlag(`grandfather-met`)?`finalDone`:$.hasFlag(`final-reached`)?`finalFish`:`goFinal`:`goHome`:`cabin`:h?`islandHere`:`goIslandDutra`:h?`wreckHere`:`goWreck`:a?`fish`:$.fishCaught===0?`goFishing`:`backFishing`),Yv(g),py+=(+!!a-py)*md(1.6,e),Ev.setPetrol(py);let _=!oy.active&&!h&&!$.hasFlag(`grandfather-met`);ty.update(e,i,_?m.position:null),oy.active?Hy(e):(fy=!1,my.update(e)),Cv.update(yv.camera.position)});function Hy(e){let t=yv.camera,n=ey.mesh.position,r=ey.mesh.rotation.y,i=new V(Math.cos(r),0,-Math.sin(r));dy+=(Math.max(oy.focusDistance,6)-dy)*md(2.5,e),cy.copy(sy).applyAxisAngle(Dn.DEFAULT_UP,r).add(n),ly.copy(n).addScaledVector(i,dy*.5),ly.y=.6,fy||(fy=!0,uy.copy(n).setY(2)),t.position.lerp(cy,md(2.5,e)),uy.lerp(ly,md(3,e)),t.lookAt(uy)}