(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var En=1e3,eu=1001,tu=1002,su=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,te=35840,F=35841,I=35842,ne=35843,re=36196,ie=37492,L=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,at=2302,ot=2303,R=2400,st=2401,ct=2402,lt=3200,ut=`srgb`,z=`srgb-linear`,dt=`linear`,ft=`srgb`,B=7680,pt=35044,mt=2e3;function ht(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var gt={};function _t(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function yt(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bt(...e){let t=e.join(` `);t in gt||(gt[t]=!0,yt(...e))}var xt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},St=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},H=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ct=Math.PI/180,wt=180/Math.PI;function Tt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(H[e&255]+H[e>>8&255]+H[e>>16&255]+H[e>>24&255]+`-`+H[t&255]+H[t>>8&255]+`-`+H[t>>16&15|64]+H[t>>24&255]+`-`+H[n&63|128]+H[n>>8&255]+`-`+H[n>>16&255]+H[n>>24&255]+H[r&255]+H[r>>8&255]+H[r>>16&255]+H[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function Et(e,t,n){return(1-n)*e+n*t}function en(e){return 2**Math.floor(Math.log2(e))}function tn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function nn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function rn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:yt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(on.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(on.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return K.copy(this).projectOnVector(e),this.sub(K)}reflect(e){return this.sub(K.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},K=new G,on=new an,sn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cn.makeScale(e,t)),this}rotate(e){return bt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cn.makeRotation(-e)),this}translate(e,t){return bt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cn=new sn,ln=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),un=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dn=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function fn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,hn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=ht(`canvas`)),mn.width=e.width,mn.height=e.height;let t=mn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ht(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fn(t[e]/255)*255):t[e]=fn(t[e]);return{data:t,width:e.width,height:e.height}}return yt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gn=0,_n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=Tt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vn(r[t].image)):e.push(vn(r[t]))}else e=vn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(yt(`Texture: Unable to serialize Texture.`),{})}var yn=0,bn=new G,xn=class e extends St{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=eu,i=eu,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=Tt(),this.name=``,this.source=new _n(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?yt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case En:e.x-=Math.floor(e.x);break;case eu:e.x=e.x<0?0:1;break;case tu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case En:e.y-=Math.floor(e.y);break;case eu:e.y=e.y<0?0:1;break;case tu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=300,xn.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cn=class extends St{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wn=class extends Cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tn=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=su,this.minFilter=su,this.wrapR=eu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=su,this.minFilter=su,this.wrapR=eu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},er=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),s=tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nr.copy(this);let c=1/a,l=1/o,u=1/s;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=l,nr.elements[5]*=l,nr.elements[6]*=l,nr.elements[8]*=u,nr.elements[9]*=u,nr.elements[10]*=u,t.setFromRotationMatrix(nr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new G,nr=new er,rr=new G(0,0,0),ir=new G(1,1,1),ar=new G,or=new G,sr=new G,cr=new er,lr=new an,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:yt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new G,mr=new an,hr=new er,gr=new G,_r=new G,vr=new G,yr=new an,br=new G(1,0,0),xr=new G(0,1,0),Sr=new G(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},ei=!0,ti=!0,ni=class e extends St{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=Tt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new ur,r=new an,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new er},normalMatrix:{value:new sn}}),this.matrix=new er,this.matrixWorld=new er,this.matrixAutoUpdate=ei,this.matrixWorldAutoUpdate=ti,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ei}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ei=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ti}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ti=e}};ni.DEFAULT_UP=new G(0,1,0);var ri=class extends ni{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ii={type:`move`},ai=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ii)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},si={h:0,s:0,l:0},ci={h:0,s:0,l:0};function li(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dn.workingColorSpace){return this.r=e,this.g=t,this.b=n,dn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=li(i,r,e+1/3),this.g=li(i,r,e),this.b=li(i,r,e-1/3)}return dn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&yt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:yt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);yt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=oi[e.toLowerCase()];return n===void 0?yt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return dn.workingToColorSpace(ui.copy(this),e),Math.round(U(ui.r*255,0,255))*65536+Math.round(U(ui.g*255,0,255))*256+Math.round(U(ui.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace(ui.copy(this),t);let n=ui.r,r=ui.g,i=ui.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace(ui.copy(this),t),e.r=ui.r,e.g=ui.g,e.b=ui.b,e}getStyle(e=ut){dn.workingToColorSpace(ui.copy(this),e);let t=ui.r,n=ui.g,r=ui.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(ci),si.s===0&&(si.h=ci.h),ci.s===0&&(ci.h=si.h);let n=Et(si.h,ci.h,t),r=Et(si.s,ci.s,t),i=Et(si.l,ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new q;q.NAMES=oi;var di=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},fi=class extends ni{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new G,mi=new G,hi=new G,gi=new G,_i=new G,vi=new G,yi=new G,bi=new G,xi=new G,Si=new G,Ci=new Sn,wi=new Sn,Ti=new Sn,Ei=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pi.subVectors(e,t),r.cross(pi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pi.subVectors(r,t),mi.subVectors(n,t),hi.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(mi),s=pi.dot(hi),c=mi.dot(mi),l=mi.dot(hi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gi)!==null&&gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gi.x),s.addScaledVector(a,gi.y),s.addScaledVector(o,gi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ci.setScalar(0),wi.setScalar(0),Ti.setScalar(0),Ci.fromBufferAttribute(e,t),wi.fromBufferAttribute(e,n),Ti.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ci,i.x),a.addScaledVector(wi,i.y),a.addScaledVector(Ti,i.z),a}static isFrontFacing(e,t,n,r){return pi.subVectors(n,t),mi.subVectors(e,t),pi.cross(mi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),pi.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_i.subVectors(r,n),vi.subVectors(i,n),bi.subVectors(e,n);let s=_i.dot(bi),c=vi.dot(bi);if(s<=0&&c<=0)return t.copy(n);xi.subVectors(e,r);let l=_i.dot(xi),u=vi.dot(xi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_i,a);Si.subVectors(e,i);let f=_i.dot(Si),p=vi.dot(Si);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_i,a).addScaledVector(vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ea=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(na.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(na.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=na.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,na):na.fromBufferAttribute(r,t),na.applyMatrix4(e.matrixWorld),this.expandByPoint(na);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,na),na.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ua),da.subVectors(this.max,ua),ia.subVectors(e.a,ua),aa.subVectors(e.b,ua),oa.subVectors(e.c,ua),!ha(ma,ia,aa,oa,da)))return!1;sa.subVectors(aa,ia),ca.subVectors(oa,aa),la.subVectors(ia,oa);let t=[0,-sa.z,sa.y,0,-ca.z,ca.y,0,-la.z,la.y,sa.z,0,-sa.x,ca.z,0,-ca.x,la.z,0,-la.x,-sa.y,sa.x,0,-ca.y,ca.x,0,-la.y,la.x,0];return ha(t,ia,aa,oa,da)?(fa.crossVectors(sa,ca),t=[fa.x,fa.y,fa.z],ha(t,ia,aa,oa,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,na).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(na).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ta=[new G,new G,new G,new G,new G,new G,new G,new G],na=new G,ra=new ea,ia=new G,aa=new G,oa=new G,sa=new G,ca=new G,la=new G,ua=new G,da=new G,fa=new G,pa=new G,ma=[1,0,0,0,1,0,0,0,1];function ha(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pa.fromArray(e,a);let o=i.x*Math.abs(pa.x)+i.y*Math.abs(pa.y)+i.z*Math.abs(pa.z),s=t.dot(pa),c=n.dot(pa),l=r.dot(pa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ga=new G,_a=new W,va=0,ya=class extends St{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:va++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:tn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix4(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyNormalMatrix(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.transformDirection(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?nn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?rn(e,this.array):Math.round(e*t)}},ba=class extends ya{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xa=class extends ya{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sa=class extends ya{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ca=new ea,wa=new G,J=new G,Ta=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ca.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(J.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(J)),this.expandByPoint(wa.copy(e.center).sub(J)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ea=0,eo=new er,to=new ni,no=new G,ro=new ea,io=new ea,ao=new G,oo=new G,so=new G,co=class e extends St{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=Tt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?xa:ba)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new sn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return eo.makeRotationFromQuaternion(e),this.applyMatrix4(eo),this}rotateX(e){return eo.makeRotationX(e),this.applyMatrix4(eo),this}rotateY(e){return eo.makeRotationY(e),this.applyMatrix4(eo),this}rotateZ(e){return eo.makeRotationZ(e),this.applyMatrix4(eo),this}translate(e,t,n){return eo.makeTranslation(e,t,n),this.applyMatrix4(eo),this}scale(e,t,n){return eo.makeScale(e,t,n),this.applyMatrix4(eo),this}lookAt(e){return to.lookAt(e),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&yt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ro.setFromBufferAttribute(n),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,ro.min),so.addVectors(this.boundingBox.max,ro.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(ro.min),this.boundingBox.expandByPoint(ro.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(ro.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];io.setFromBufferAttribute(n),this.morphTargetsRelative?(oo.addVectors(ro.min,io.min),so.addVectors(ro.max,io.max),ro.expandByPoint(oo),ro.expandByPoint(so)):(ro.expandByPoint(io.min),ro.expandByPoint(io.max))}ro.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ao.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ao));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ao.fromBufferAttribute(a,t),o&&(no.fromBufferAttribute(e,t),ao.add(no)),r=Math.max(r,n.distanceToSquared(ao))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ya(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ya(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ao.fromBufferAttribute(e,t),ao.normalize(),e.setXYZ(t,ao.x,ao.y,ao.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ya(a,r,i)}if(this.index===null)return yt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=pt,this.updateRanges=[],this.version=0,this.uuid=Tt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Tt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fo=new G,po=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:tn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix4(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyNormalMatrix(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.transformDirection(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){_t(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ya(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_t(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?nn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?rn(e,this.data.array):Math.round(e*t)}},mo=new G,ho=new G,go=new sn,_o=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mo.subVectors(n,t).cross(ho.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||go.getNormalMatrix(e),r=this.coplanarPoint(mo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vo=0,yo=class extends St{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=Tt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=B,this.stencilZFail=B,this.stencilZPass=B,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?yt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _o().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bo=class extends yo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xo,So=new G,Co=new G,wo=new G,To=new W,Eo=new W,es=new er,ts=new G,ns=new G,rs=new G,is=new W,as=new W,os=new W,ss=class extends ni{constructor(e=new bo){if(super(),this.isSprite=!0,this.type=`Sprite`,xo===void 0){xo=new co;let e=new lo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute(`position`,new po(e,3,0,!1)),xo.setAttribute(`uv`,new po(e,2,3,!1))}this.geometry=xo,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Co.setFromMatrixScale(this.matrixWorld),es.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Co.multiplyScalar(-wo.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;cs(ts.set(-.5,-.5,0),wo,a,Co,r,i),cs(ns.set(.5,-.5,0),wo,a,Co,r,i),cs(rs.set(.5,.5,0),wo,a,Co,r,i),is.set(0,0),as.set(1,0),os.set(1,1);let o=e.ray.intersectTriangle(ts,ns,rs,!1,So);if(o===null&&(cs(ns.set(-.5,.5,0),wo,a,Co,r,i),as.set(0,1),(o=e.ray.intersectTriangle(ts,rs,ns,!1,So))===null))return;let s=e.ray.origin.distanceTo(So);s<e.near||s>e.far||t.push({distance:s,point:So.clone(),uv:Ei.getInterpolation(So,ts,ns,rs,is,as,os,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function cs(e,t,n,r,i,a){To.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Eo.copy(To):(Eo.x=a*To.x-i*To.y,Eo.y=i*To.x+a*To.y),e.copy(t),e.x+=Eo.x,e.y+=Eo.y,e.applyMatrix4(es)}var ls=new G,us=new G,ds=new G,fs=new G,ps=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){us.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(us);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ds),o=fs.dot(this.direction),s=-fs.dot(ds),c=fs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(us).addScaledVector(ds,d),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),r=ls.dot(ls)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,I=E-ee*D,ne=O-P*A,re=k-ee*A,ie=j-P*N,L=M-ee*N,ae=ie*re-L*ne,oe=F*L-I*ie,se=ne*I-re*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hs=new er,gs=new ps,_s=new Ta,vs=new G,ys=new G,bs=new G,xs=new G,Ss=new G,Cs=new G,ws=new G,Ts=new W,Es=new W,ec=new W,tc=new Sn,nc=new Sn,rc=new G,ic=new G,Y=class extends ni{constructor(e=new co,t=new ms){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){nc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(tc.fromBufferAttribute(a[e],t),o?nc.addScaledVector(tc,r):nc.addScaledVector(tc.sub(n),r))}n.add(nc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(i),gs.copy(e.ray).recast(e.near),_s.containsPoint(gs.origin)===!1&&(gs.intersectSphere(_s,vs)===null||gs.origin.distanceToSquared(vs)>(e.far-e.near)**2)||(hs.copy(i).invert(),gs.copy(e.ray).applyMatrix4(hs),(n.boundingBox===null||gs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ac(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ac(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ac(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ac(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ac(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ys),e.getVertexAttribute(`position`,c,bs),e.getVertexAttribute(`position`,l,xs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ic.copy(s),ic.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ic);return c<n.near||c>n.far?null:{distance:c,point:ic.clone(),object:e}}(e,t,n,r,ys,bs,xs,rc);if(u){let t=new G;Ei.getBarycoord(rc,ys,bs,xs,t),i&&(e.getVertexAttribute(`uv`,s,Ts),e.getVertexAttribute(`uv`,c,Es),e.getVertexAttribute(`uv`,l,ec),u.uv=new W().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ts),e.getVertexAttribute(`uv1`,c,Es),e.getVertexAttribute(`uv1`,l,ec),u.uv1=new W().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ss),e.getVertexAttribute(`normal`,c,Cs),e.getVertexAttribute(`normal`,l,ws),u.normal=new G().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};Ei.getNormal(ys,bs,xs,n.normal),u.face=n,u.barycoord=t}return u}var oc=class extends xn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=su,l=su,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sc=class extends ya{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cc=new er,lc=new er,uc=[],dc=new ea,fc=new er,pc=new Y,mc=new Ta,hc=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ea),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),dc.copy(e.boundingBox).applyMatrix4(cc),this.boundingBox.union(dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ta),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),mc.copy(e.boundingSphere).applyMatrix4(cc),this.boundingSphere.union(mc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pc.geometry=this.geometry,pc.material=this.material,pc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(n),e.ray.intersectsSphere(mc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cc),lc.multiplyMatrices(n,cc),pc.matrixWorld=lc,pc.raycast(e,uc);for(let e=0,n=uc.length;e<n;e++){let n=uc[e];n.instanceId=i,n.object=this,t.push(n)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gc=new Ta,_c=new W(.5,.5),vc=new G,yc=class{constructor(e=new _o,t=new _o,n=new _o,r=new _o,i=new _o,a=new _o){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gc)}intersectsSprite(e){return gc.center.set(0,0,0),gc.radius=.7071067811865476+_c.distanceTo(e.center),gc.applyMatrix4(e.matrixWorld),this.intersectsSphere(gc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vc.x=r.normal.x>0?e.max.x:e.min.x,vc.y=r.normal.y>0?e.max.y:e.min.y,vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new er,xc=class e{constructor(){this.coordinateSystem=mt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yc),n[e].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sc=class extends yo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cc=new G,wc=new G,Tc=new er,Ec=new ps,el=new Ta,tl=new G,nl=new G,rl=class extends ni{constructor(e=new co,t=new Sc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Cc.fromBufferAttribute(t,e-1),wc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Cc.distanceTo(wc);e.setAttribute(`lineDistance`,new Sa(n,1))}else yt(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=i,e.ray.intersectsSphere(el)===!1)return;Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=il(this,e,Ec,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=il(this,e,Ec,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=il(this,e,Ec,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=il(this,e,Ec,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function il(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Cc.fromBufferAttribute(s,i),wc.fromBufferAttribute(s,a),n.distanceSqToSegment(Cc,wc,tl,nl)>r)return;tl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(tl);if(!(c<t.near||c>t.far))return{distance:c,point:nl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var al=new G,ol=new G,sl=class extends rl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)al.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+al.distanceTo(ol);e.setAttribute(`lineDistance`,new Sa(n,1))}else yt(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},cl=class extends yo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ll=new er,ul=new ps,dl=new Ta,fl=new G,pl=class extends ni{constructor(e=new co,t=new cl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),dl.radius+=i,e.ray.intersectsSphere(dl)===!1)return;ll.copy(r).invert(),ul.copy(e.ray).applyMatrix4(ll);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fl.fromBufferAttribute(l,n),ml(fl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fl.fromBufferAttribute(l,a),ml(fl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ml(e,t,n,r,i,a,o){let s=ul.distanceSqToPoint(e);if(s<n){let n=new G;ul.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hl=class extends xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gl=class extends xn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_l=class extends xn{constructor(e,t,n=m,r,i,a,o=su,s=su,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vl=class extends _l{constructor(e,t=m,n=301,r,i,a=su,o=su,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yl=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bl=class e extends co{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sa(c,3)),this.setAttribute(`normal`,new Sa(l,3)),this.setAttribute(`uv`,new Sa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xl=class e extends co{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sa(a,3)),this.setAttribute(`normal`,new Sa(o,3)),this.setAttribute(`uv`,new Sa(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sl=class e extends co{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Sa(u,3)),this.setAttribute(`normal`,new Sa(d,3)),this.setAttribute(`uv`,new Sa(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cl=class e extends Sl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wl=class e extends co{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Sa(i,3)),this.setAttribute(`normal`,new Sa(i.slice(),3)),this.setAttribute(`uv`,new Sa(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Tl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){yt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new er;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},El=class extends Tl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends El{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nu=new G,ru=new G,iu=new n,au=new n,ou=new n,r=class extends Tl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ru.subVectors(n[0],n[1]).add(n[0]),s=ru);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(nu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=nu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),iu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),au.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ou.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(iu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),au.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ou.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(iu.calc(o),au.calc(o),ou.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function lu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function uu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var du=class extends Tl{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(uu(e,n.x,r.x,i.x,a.x),uu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fu=class extends Tl{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(uu(e,n.x,r.x,i.x,a.x),uu(e,n.y,r.y,i.y,a.y),uu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pu=class extends Tl{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends Tl{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends Tl{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(lu(e,n.x,r.x,i.x),lu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends Tl{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(lu(e,n.x,r.x,i.x),lu(e,n.y,r.y,i.y),lu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends Tl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(cu(a,o.x,s.x,c.x,l.x),cu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:du,CubicBezierCurve3:fu,EllipseCurve:El,LineCurve:pu,LineCurve3:mu,QuadraticBezierCurve:hu,QuadraticBezierCurve3:gu,SplineCurve:_u}),yu=class extends Tl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new vu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},bu=class extends yu{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pu(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hu(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new du(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _u([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new El(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xu=class extends bu{constructor(e){super(e),this.uuid=Tt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new bu().fromJSON(n))}return this}};function Su(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(sd(o))}i.sort(rd);for(let e=0;e<i.length;e++)n=id(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Tu(a,o,n,s,c,l,0),o}function Cu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=vd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=vd(i/r|0,e[i],e[i+1],a);return a&&fd(a,a.next)&&(yd(a),a=a.next),a}function wu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(fd(n,n.next)||dd(n.prev,n,n.next)===0)){if(yd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Tu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=od(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ed(e,r,i,a):Eu(e))t.push(c.i,e.i,l.i),yd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=td(wu(e),t),Tu(e,t,n,r,i,a,2)):o===2&&nd(e,t,n,r,i,a):Tu(wu(e),t,n,r,i,a,1);break}}}function Eu(e){let t=e.prev,n=e.next;if(dd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ld(r,o,i,s,a,c,p.x,p.y)&&dd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ed(e,t,n,r){let i=e.prev,a=e.next;if(dd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=od(f,p,t,n,r),_=od(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ld(o,l,s,u,c,d,v.x,v.y)&&dd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ld(o,l,s,u,c,d,y.x,y.y)&&dd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ld(o,l,s,u,c,d,v.x,v.y)&&dd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ld(o,l,s,u,c,d,y.x,y.y)&&dd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function td(e,t){let n=e;do{let r=n.prev,i=n.next.next;!fd(r,i)&&pd(r,n,n.next,i)&&gd(r,i)&&gd(i,r)&&(t.push(r.i,n.i,i.i),yd(n),yd(n.next),n=e=i),n=n.next}while(n!==e);return wu(n)}function nd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ud(o,e)){let s=_d(o,e);o=wu(o,o.next),s=wu(s,s.next),Tu(o,t,n,r,i,a,0),Tu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function rd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function id(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(fd(e,n))return n;do{if(fd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&cd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ad(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=_d(n,e);return wu(r,r.next),wu(n,n.next)}function ad(e,t){return dd(e.prev,e,t.prev)<0&&dd(t.next,e,e.next)<0}function od(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function sd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function cd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ld(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&cd(e,t,n,r,i,a,o,s)}function ud(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&pd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(gd(e,t)&&gd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(dd(e.prev,e,t.prev)||dd(e,t.prev,t))||fd(e,t)&&dd(e.prev,e,e.next)>0&&dd(t.prev,t,t.next)>0)}function dd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fd(e,t){return e.x===t.x&&e.y===t.y}function pd(e,t,n,r){let i=hd(dd(e,t,n)),a=hd(dd(e,t,r)),o=hd(dd(n,r,e)),s=hd(dd(n,r,t));return!!(i!==a&&o!==s||i===0&&md(e,n,t)||a===0&&md(e,r,t)||o===0&&md(n,e,r)||s===0&&md(n,t,r))}function md(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function hd(e){return e>0?1:e<0?-1:0}function gd(e,t){return dd(e.prev,e,e.next)<0?dd(e,t,e.next)>=0&&dd(e,e.prev,t)>=0:dd(e,t,e.prev)<0||dd(e,e.next,t)<0}function _d(e,t){let n=bd(e.i,e.x,e.y),r=bd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function vd(e,t,n,r){let i=bd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function yd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function bd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var xd=class{static triangulate(e,t,n=2){return Su(e,t,n)}},Sd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cd(e),wd(n,e);let a=e.length;t.forEach(Cd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wd(n,t[e]);let o=xd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Td=class e extends wl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ed=class e extends co{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=U(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Sa(a,3)),this.setAttribute(`uv`,new Sa(o,2)),this.setAttribute(`normal`,new Sa(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ef=class e extends wl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tf=class e extends co{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sa(p,3)),this.setAttribute(`normal`,new Sa(m,3)),this.setAttribute(`uv`,new Sa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},nf=class e extends co{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new Sa(s,3)),this.setAttribute(`normal`,new Sa(c,3)),this.setAttribute(`uv`,new Sa(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},rf=class e extends co{constructor(e=new xu([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Sa(r,3)),this.setAttribute(`normal`,new Sa(i,3)),this.setAttribute(`uv`,new Sa(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Sd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Sd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Sd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},af=class e extends co{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sa(p,3)),this.setAttribute(`normal`,new Sa(m,3)),this.setAttribute(`uv`,new Sa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},of=class e extends co{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Sa(c,3)),this.setAttribute(`normal`,new Sa(l,3)),this.setAttribute(`uv`,new Sa(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function sf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lf(i))i.isRenderTargetTexture?(yt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cf(e){let t={};for(let n=0;n<e.length;n++){let r=sf(e[n]);for(let e in r)t[e]=r[e]}return t}function lf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dn.workingColorSpace}var df={clone:sf,merge:cf},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mf=class extends yo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new sn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new er().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hf=class extends mf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gf=class extends yo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_f=class extends gf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},vf=class extends yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=lt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yf=class extends yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cf=class extends Sf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R,endingEnd:R}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wf=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Tf=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ef=class extends Sf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=np(n,t,g,y,r);i[p]=ep(x,o,_,b,m)}return i}};function ep(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function np(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ep(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bf(t,this.TimeBufferType),this.values=bf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bf(e.times,Array),values:bf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xf(e.settings)&&(n.settings={inTangents:bf(e.settings.inTangents,Array),outTangents:bf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ef(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case ot:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return yt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xf(this.settings)&&(ip(this.settings.inTangents,e),ip(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xf(this.settings)&&(ap(this.settings.inTangents,e),ap(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ip(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ap(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rp.prototype.ValueTypeName=``,rp.prototype.TimeBufferType=Float32Array,rp.prototype.ValueBufferType=Float32Array,rp.prototype.DefaultInterpolation=it;var op=class extends rp{constructor(e,t,n){super(e,t,n)}};op.prototype.ValueTypeName=`bool`,op.prototype.ValueBufferType=Array,op.prototype.DefaultInterpolation=rt,op.prototype.InterpolantFactoryMethodLinear=void 0,op.prototype.InterpolantFactoryMethodSmooth=void 0;var sp=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}};sp.prototype.ValueTypeName=`color`;var cp=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}};cp.prototype.ValueTypeName=`number`;var lp=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)an.slerpFlat(i,0,a,c-o,a,c,s);return i}},up=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lp(this.times,this.values,this.getValueSize(),e)}};up.prototype.ValueTypeName=`quaternion`,up.prototype.InterpolantFactoryMethodSmooth=void 0;var dp=class extends rp{constructor(e,t,n){super(e,t,n)}};dp.prototype.ValueTypeName=`string`,dp.prototype.ValueBufferType=Array,dp.prototype.DefaultInterpolation=rt,dp.prototype.InterpolantFactoryMethodLinear=void 0,dp.prototype.InterpolantFactoryMethodSmooth=void 0;var fp=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}};fp.prototype.ValueTypeName=`vector`;var pp=class extends ni{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mp=class extends pp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hp=new er,gp=new G,_p=new G,vp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new er,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),_p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_p),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yp=new G,bp=new an,xp=new G,Sp=class extends ni{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new er,this.projectionMatrix=new er,this.projectionMatrixInverse=new er,this.coordinateSystem=mt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yp,bp,xp),xp.x===1&&xp.y===1&&xp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yp,bp,xp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yp,bp,xp),xp.x===1&&xp.y===1&&xp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yp,bp,xp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cp=new G,wp=new W,Tp=new W,Ep=class extends Sp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ct*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wt*2*Math.atan(Math.tan(Ct*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cp.x,Cp.y).multiplyScalar(-e/Cp.z),Cp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cp.x,Cp.y).multiplyScalar(-e/Cp.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Tp),t.subVectors(Tp,wp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ct*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},em=class extends vp{constructor(){super(new Ep(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=wt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},tm=class extends pp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new em}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},nm=class extends Sp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rm=class extends vp{constructor(){super(new nm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},im=class extends pp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new rm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},am=class extends co{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},om=-90,sm=1,cm=class extends ni{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ep(om,sm,e,t);r.layers=this.layers,this.add(r);let i=new Ep(om,sm,e,t);i.layers=this.layers,this.add(i);let a=new Ep(om,sm,e,t);a.layers=this.layers,this.add(a);let o=new Ep(om,sm,e,t);o.layers=this.layers,this.add(o);let s=new Ep(om,sm,e,t);s.layers=this.layers,this.add(s);let c=new Ep(om,sm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lm=class extends Ep{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},um=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=dm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function dm(){this._document.hidden===!1&&this.reset()}var fm=RegExp(`[\\[\\]\\.:\\/]`,`g`),pm=`[^\\[\\]\\.:\\/]`,mm=`((?:WC+[\\/:])*)`.replace(`WC`,pm),hm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,pm),gm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,pm),_m=RegExp(`^`+mm+`([^\\[\\]:\\/]+)?`+hm+gm+`$`),vm=[`material`,`materials`,`bones`,`map`],ym=[`__proto__`,`constructor`,`prototype`],bm=class{constructor(e,t,n){let r=n||xm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(fm,``)}static parseTrackName(e){let t=_m.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){yt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ym.includes(r)||ym.includes(n.objectIndex)||ym.includes(i)||ym.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xm.Composite=bm,xm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xm.prototype.GetterByBindingType=[xm.prototype._getValue_direct,xm.prototype._getValue_array,xm.prototype._getValue_arrayElement,xm.prototype._getValue_toArray],xm.prototype.SetterByBindingTypeAndVersioning=[[xm.prototype._setValue_direct,xm.prototype._setValue_direct_setNeedsUpdate,xm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_array,xm.prototype._setValue_array_setNeedsUpdate,xm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_arrayElement,xm.prototype._setValue_arrayElement_setNeedsUpdate,xm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_fromArray,xm.prototype._setValue_fromArray_setNeedsUpdate,xm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sm=new er,Cm=class{constructor(e,t,n=0,r=1/0){this.ray=new ps(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Sm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sm),this}intersectObject(e,t=!0,n=[]){return Tm(e,this,n,t),n.sort(wm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Tm(e[r],this,n,t);return n.sort(wm),n}};function wm(e,t){return e.distance-t.distance}function Tm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Tm(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Em=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),eh=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&yt(`DataUtils.toHalfFloat(): Value out of range.`),e=U(e,-65504,65504),Em.floatView[0]=e;let t=Em.uint32View[0],n=t>>23&511;return Em.baseTable[n]+((t&8388607)>>Em.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return Em.uint32View[0]=Em.mantissaTable[Em.offsetTable[t]+(e&1023)]+Em.exponentTable[t],Em.floatView[0]}(e)}};function th(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ne:return Math.max(e,16)*Math.max(t,8)/4;case te:case I:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case L:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?yt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function nh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var ih={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},ah=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bl(5,5,5),i=new mf({name:`CubemapFromEquirect`,uniforms:sf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new cm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},oh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cm(1,10,null),this._boxMesh=new Y(new bl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sh(e,t,n){return new ah(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:z,depthBuffer:n})}function ch(e,t,n){return new mf({name:e,uniforms:t,vertexShader:ih.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lh(e){return ch(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function uh(e){return ch(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dh=256,fh=256,ph=512,mh=class{constructor(e){this._cubeMapGenerator=new oh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(en(6/i),16),dh),s=Math.min(2*a,fh),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sh(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ch(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(en(n),fh),ph);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},hh={basic:{uniforms:cf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:ih.meshbasic_vert,fragmentShader:ih.meshbasic_frag},lambert:{uniforms:cf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:ih.meshlambert_vert,fragmentShader:ih.meshlambert_frag},phong:{uniforms:cf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ih.meshphong_vert,fragmentShader:ih.meshphong_frag},standard:{uniforms:cf([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ih.meshphysical_vert,fragmentShader:ih.meshphysical_frag},toon:{uniforms:cf([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new q(0)}}]),vertexShader:ih.meshtoon_vert,fragmentShader:ih.meshtoon_frag},matcap:{uniforms:cf([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:ih.meshmatcap_vert,fragmentShader:ih.meshmatcap_frag},points:{uniforms:cf([X.points,X.fog]),vertexShader:ih.points_vert,fragmentShader:ih.points_frag},dashed:{uniforms:cf([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ih.linedashed_vert,fragmentShader:ih.linedashed_frag},depth:{uniforms:cf([X.common,X.displacementmap]),vertexShader:ih.depth_vert,fragmentShader:ih.depth_frag},normal:{uniforms:cf([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:ih.meshnormal_vert,fragmentShader:ih.meshnormal_frag},sprite:{uniforms:cf([X.sprite,X.fog]),vertexShader:ih.sprite_vert,fragmentShader:ih.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ih.background_vert,fragmentShader:ih.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:ih.backgroundCube_vert,fragmentShader:ih.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ih.cube_vert,fragmentShader:ih.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ih.equirect_vert,fragmentShader:ih.equirect_frag},distance:{uniforms:cf([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ih.distance_vert,fragmentShader:ih.distance_frag},shadow:{uniforms:cf([X.lights,X.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:ih.shadow_vert,fragmentShader:ih.shadow_frag}};hh.physical={uniforms:cf([hh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:ih.meshphysical_vert,fragmentShader:ih.meshphysical_frag};var gh={r:0,b:0,g:0},_h=new er,vh=new sn;vh.set(-1,0,0,0,1,0,0,0,1);function yh(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new mh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(gh,uf(e)),n.buffers.color.setClear(gh.r,gh.g,gh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new bl(1,1,1),new mf({name:`BackgroundCubeMaterial`,uniforms:sf(hh.backgroundCube.uniforms),vertexShader:hh.backgroundCube.vertexShader,fragmentShader:hh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_h.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vh),l.material.toneMapped=dn.getTransfer(i.colorSpace)!==ft,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new tf(2,2),new mf({name:`BackgroundMaterial`,uniforms:sf(hh.background.uniforms),vertexShader:hh.background.vertexShader,fragmentShader:hh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dn.getTransfer(i.colorSpace)!==ft,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function bh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function xh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(yt(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&yt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&yt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ch(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _o,s=new sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wh=256,Th=3,Eh=20,eg=256,tg=16,ng=3,rg=new G,ig=new q,ag=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=rg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ig));let h=new cm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wh,en(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sh(e,!1,!1),n=Math.log2(e)-Th;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ch(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eg}u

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
	`),this._integrationMaterial=ch(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/tg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ng)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(eg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ch(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function og(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ag(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ag(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ah(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xa:ba)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ug(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function dg(e,t,n){let r=new WeakMap,i=new Sn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Tn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mg(e,t,n,r,i,a){let o=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new co;u.setAttribute(`position`,new Sa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sa([0,2,0,0,2,0],2));let d=new hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new nm(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _l(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var hg=new xn,gg=new _l(1,1),_g=new vl(1),vg=new Tn,yg=new e,bg=new hl,xg=[],Sg=[],Cg=new Float32Array(16),wg=new Float32Array(9),Tg=new Float32Array(4);function Eg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xg[i];if(a===void 0&&(a=new Float32Array(i),xg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n_(e,t){let n=Sg[t];n===void 0&&(n=new Int32Array(t),Sg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2fv(this.addr,t),t_(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e_(n,t))return;e.uniform3fv(this.addr,t),t_(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4fv(this.addr,t),t_(n,t)}}function s_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;Tg.set(r),e.uniformMatrix2fv(this.addr,!1,Tg),t_(n,r)}}function c_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;wg.set(r),e.uniformMatrix3fv(this.addr,!1,wg),t_(n,r)}}function l_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;Cg.set(r),e.uniformMatrix4fv(this.addr,!1,Cg),t_(n,r)}}function u_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2iv(this.addr,t),t_(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e_(n,t))return;e.uniform3iv(this.addr,t),t_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4iv(this.addr,t),t_(n,t)}}function m_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2uiv(this.addr,t),t_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e_(n,t))return;e.uniform3uiv(this.addr,t),t_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4uiv(this.addr,t),t_(n,t)}}function v_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function y_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?v_(gg):hg,n.setTexture2D(t||a,i)}function b_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yg,i)}function x_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?v_(_g):bg,n.setTextureCube(t||a,i)}function S_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vg,i)}function C_(e,t){e.uniform1fv(this.addr,t)}function w_(e,t){let n=Eg(t,this.size,2);e.uniform2fv(this.addr,n)}function T_(e,t){let n=Eg(t,this.size,3);e.uniform3fv(this.addr,n)}function E_(e,t){let n=Eg(t,this.size,4);e.uniform4fv(this.addr,n)}function e1(e,t){let n=Eg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t1(e,t){let n=Eg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n1(e,t){let n=Eg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r1(e,t){e.uniform1iv(this.addr,t)}function i1(e,t){e.uniform2iv(this.addr,t)}function a1(e,t){e.uniform3iv(this.addr,t)}function o1(e,t){e.uniform4iv(this.addr,t)}function s1(e,t){e.uniform1uiv(this.addr,t)}function c1(e,t){e.uniform2uiv(this.addr,t)}function l1(e,t){e.uniform3uiv(this.addr,t)}function u1(e,t){e.uniform4uiv(this.addr,t)}function d1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i),o;e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?v_(gg):hg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i);e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yg,a[e])}function p1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i),o;e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?v_(_g):bg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i);e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vg,a[e])}var h1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return r_;case 35664:return i_;case 35665:return a_;case 35666:return o_;case 35674:return s_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return h_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return S_}}(t.type)}},g1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return C_;case 35664:return w_;case 35665:return T_;case 35666:return E_;case 35674:return e1;case 35675:return t1;case 35676:return n1;case 5124:case 35670:return r1;case 35667:case 35671:return i1;case 35668:case 35672:return a1;case 35669:case 35673:return o1;case 5125:return s1;case 36294:return c1;case 36295:return l1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}(t.type)}},_1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},v1=/(\w+)(\])?(\[|\.)?/g;function y1(e,t){e.seq.push(t),e.map[t.id]=t}function b1(e,t,n){let r=e.name,i=r.length;for(v1.lastIndex=0;;){let a=v1.exec(r),o=v1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){y1(n,l===void 0?new h1(s,e,t):new g1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _1(s),y1(n,e)),n=e}}}var x1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);b1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function S1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var C1=37297,w1=0,T1=new sn;function E1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var e0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t0=new G;function n0(e){return e!==``}function r0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function o0(e){return e.replace(a0,s0)}function s0(e,t){let n=ih[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o0(n)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(e){return e.replace(c0,u0)}function u0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var f0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p0={302:`ENVMAP_MODE_REFRACTION`},m0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n0).join(`
`)).length>0&&(g+=`
`)):(h=[d0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n0).join(`
`),g=[d0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ih.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e0[t];return n===void 0?(yt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ih.colorspace_pars_fragment,function(e,t){let n=function(e){dn._getMatrix(T1,dn.workingColorSpace,e);let t=`mat3( ${T1.elements.map(e=>e.toFixed(4))} )`;switch(dn.getTransfer(e)){case dt:return[t,`LinearTransferOETF`];case ft:return[t,`sRGBTransferOETF`];default:return yt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dn.getLuminanceCoefficients(t0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t0.x.toFixed(4)}, ${t0.y.toFixed(4)}, ${t0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n0).join(`
`)),o=o0(o),o=r0(o,n),o=i0(o,n),s=o0(s),s=r0(s,n),s=i0(s,n),o=l0(o),s=l0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=S1(i,i.VERTEX_SHADER,v),x=S1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E1(i,b,`vertex`),n=E1(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):yt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new x1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,C1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g0=0,_0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v0(e),t.set(e,n)),n}},v0=class{constructor(e){this.id=g0++,this.code=e,this.usedTimes=0}};function y0(e,t,n,r,i,a){let o=new dr,s=new _0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&yt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=hh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,R=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?lt.length-1:null,envMapSize:I?lt[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:R,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&dn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&dn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hh[t];n=df.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x0),r.length>1&&r.sort(t||S0),i.length>1&&i.sort(t||S0)}}}function w0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C0,e.set(t,[i])):n>=r.length?(i=new C0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var E0=0;function ev(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function tv(e){let t=new T0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new er,o=new er;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ev);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function nv(e){let t=new tv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function rv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new nv(e),t.set(n,[a])):r>=i.length?(a=new nv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ov=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],sv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],cv=new er,lv=new G,uv=new G;function dv(e,t,n){let r=new yc,i=new W,a=new W,s=new Sn,c=new vf,l=new yf,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new mf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:iv,fragmentShader:av}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new co;v.setAttribute(`position`,new ya(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Y(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(yt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){yt(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){yt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new wn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new _l(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=su,f.map.depthTexture.magFilter=su}else u.isPointLight?(f.map=new ah(i.x),f.map.depthTexture=new vl(i.x,m)):(f.map=new wn(i.x,i.y),f.map.depthTexture=new _l(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=su,f.map.depthTexture.magFilter=su);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),lv.setFromMatrixPosition(u.matrixWorld),e.position.copy(lv),uv.copy(e.position),uv.add(ov[t]),e.up.copy(sv[t]),e.lookAt(uv),e.updateMatrixWorld(),n.makeTranslation(-lv.x,-lv.y,-lv.z),cv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(cv,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new wn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function fv(e,t){let n=new function(){let t=!1,n=new Sn,r=null,i=new Sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new Sn().fromArray(ee),I=new Sn().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function pv(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new W,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):ht(`canvas`)}function C(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),yt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&yt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];yt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||yt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?dt:dn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,yt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function N(e){ee(e.target)}function P(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function te(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let I=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)yt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)yt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[En]:e.REPEAT,[eu]:e.CLAMP_TO_EDGE,[tu]:e.MIRRORED_REPEAT},L={[su]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&bt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=su,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:su),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=_e(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=th(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=th(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ve(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(l.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&yt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=I;return e>=l.maxTextures&&yt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}y.clear(),g.clear()}}function mv(e,t){return{convert:function(n,r=``){let i,a=dn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,_v=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mf({vertexShader:hv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new tf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vv=class extends St{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new _v,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new W,k=null,A=null,j=new Ep;j.viewport=new Sn;let M=new Ep;M.viewport=new Sn;let N=[j,M],P=new lm,ee=null,te=null;function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&yt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&yt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new _l(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ie=null,L=new nh;L.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Ep,o.layers.enable(n),o.viewport=new Sn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},yv=new er,bv=new sn;bv.set(-1,0,0,0,1,0,0,0,1);function xv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(bv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,uf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Sv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?yt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):yt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wv=null,Tv=class{constructor(e={}){let{canvas:t=function(){let e=ht(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,ee=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,re=null,ie=null,L=null,ae=null;this._outputColorSpace=ut;let oe=0,se=0,ce=null,le=-1,ue=null,de=new Sn,fe=new Sn,pe=null,me=new q(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Sn(0,0,ge,_e),Se=new Sn(0,0,ge,_e),Ce=!1,we=new yc,Te=new xc,Ee=!1,et=!1,tt=new er,nt=new G,rt=new Sn,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let R=n;function st(e,n){return t.getContext(e,n)}let ct,lt,z,dt,ft,B,pt,gt,vt,bt,xt,St,H,Ct,wt,Tt,U,Et,en,tn,nn,rn,W;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),R===null){let t=`webgl2`;if((R=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),V(`WebGLRenderer: `+e.message),e}function an(){ct=new sg(R),ct.init(),nn=new mv(R,ct),lt=new Sh(R,ct,e,nn),z=new fv(R,ct),lt.reversedDepthBuffer&&b&&z.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),L=R.createFramebuffer(),ae=R.createFramebuffer(),dt=new ug(R),ft=new b0,B=new pv(R,ct,z,ft,lt,nn,dt),pt=new og(I),gt=new rh(R),rn=new bh(R,gt),vt=new cg(R,gt,dt,rn),bt=new fg(R,vt,gt,rn,dt),Et=new dg(R,lt,B),wt=new Ch(ft),xt=new y0(I,pt,ct,lt,rn,wt),St=new xv(I,ft),H=new w0,Ct=new rv(ct),U=new yh(I,pt,z,bt,S,u),Tt=new dv(I,bt,lt),W=new Sv(R,dt,lt,z),en=new xh(R,ct,dt),tn=new lg(R,ct,dt),dt.programs=xt.programs,I.capabilities=lt,I.extensions=ct,I.properties=ft,I.renderLists=H,I.shadowMap=Tt,I.state=z,I.info=dt}C!==1009&&(F=new mg(C,t.width,t.height,s,r,i));let K=new vv(I,R);function on(e){e.preventDefault(),_t(`WebGLRenderer: Context Lost.`),ne=!0}function sn(){_t(`WebGLRenderer: Context Restored.`),ne=!1;let e=dt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;an(),dt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function cn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=ft.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),ft.remove(e)}(t)}function un(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Ee===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=K,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){K.isPresenting?yt(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){yt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=U.getClearColor(),r=U.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),F!==null&&F.dispose(),U.dispose(),H.dispose(),Ct.dispose(),B.dispose(),ft.dispose(),pt.dispose(),bt.dispose(),vt.dispose(),rn.dispose(),W.dispose(),xt.dispose(),K.dispose(),K.removeEventListener(`sessionstart`,pn),K.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=it),B.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:dn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=pt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ft.get(r),x=P.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;wt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==wt.numPlanes||b.numIntersection!==wt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===xn(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ft.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Cn(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,x.state.sunShadowMap,B),x.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,B),x.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,x.state.spotShadowMap,B),x.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,x.state.pointShadowMap,B)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,B),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,B));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Et.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(wv===null&&(wv=new oc(Cv,16,16,k,g),wv.name=`DFG_LUT`,wv.minFilter=o,wv.magFilter=o,wv.wrapS=eu,wv.wrapT=eu,wv.generateMipmaps=!1,wv.needsUpdate=!0),wv)),E){if(O.setValue(R,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&St.refreshFogUniforms(A,a),St.refreshMaterialUniforms(A,r,ve,_e,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=M,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}x1.upload(R,Tn(b),A,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(x1.upload(R,Tn(b),A,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];W.update(n,w),W.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=vt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;rn.setup(i,r,c,n,l);let _,v=en;if(l!==null&&(_=gt.get(l),(v=tn).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ot()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ot()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=ft.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),P=Ct.get(n),P.init(t),te.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),re!==null&&re.updateLights(P.state.lightsArray),et=this.localClippingEnabled,(Ee=wt.init(this.clippingPlanes,et))===!0&&wt.setGlobalState(this.clippingPlanes,t),re!==null&&Tt.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),P=te.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ft.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new nh;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=bt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,rt.z,s,t)}}else a.visible&&N.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Ee===!0&&wt.setGlobalState(I.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new wn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(me),(he=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),at&&U.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Ee===!0&&wt.setGlobalState(I.clippingPlanes,r),yn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(me,he),p!==void 0&&(r.viewport=p),I.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=it);let r=ft.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=xt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,I),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=x1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=ft.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=ft.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){fn=e,K.setAnimationLoop(e),e===null?hn.stop():hn.start()},K.addEventListener(`sessionstart`,pn),K.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=K.enabled===!0&&K.isPresenting===!0,r=F!==null&&(ce===null||n)&&F.begin(I,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(t),t=K.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,ce),P=Ct.get(e,te.length),P.init(t),P.state.textureUnits=B.getTextureUnits(),te.push(P),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,mt,t.reversedDepth),et=this.localClippingEnabled,Ee=wt.init(this.clippingPlanes,et),N=H.get(e,ee.length),N.init(),ee.push(N),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,I.sortObjects)}gn(e,t,0,I.sortObjects),N.finish(),re!==null&&re.updateLights(P.state.lightsArray),I.sortObjects===!0&&N.sort(ye,be),(at=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1)&&U.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&wt.beginShadows();let i=P.state.shadowsArray;if(Tt.render(i,e,t),Ee===!0&&wt.endShadows(),(r&&F.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);at&&U.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(N,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),at&&U.render(e),_n(N,e,t)}ce!==null&&se===0&&(B.updateMultisampleRenderTarget(ce),B.updateRenderTargetMipmap(ce)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rn.resetDefaultState(),le=-1,ue=null,te.pop(),te.length>0?(P=te[te.length-1],B.setTextureUnits(P.state.textureUnits),Ee===!0&&wt.setGlobalState(I.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,re!==null&&re.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=ft.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ft.get(e.texture).__webglTexture=t,ft.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ft.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=ft.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,ft.get(e.texture).__webglTexture,ft.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ft.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ft.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?ft.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=ie),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=ft.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ft.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ft.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ft.get(e),r=ft.get(t),h=ft.get(n.__renderTarget),g=ft.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ft.has(e)){let n=ft.get(e),r=ft.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,L),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){ft.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}},Ev={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ey=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ty=new nm(-1,1,1,-1,0,1),ny=new class extends co{constructor(){super(),this.setAttribute(`position`,new Sa([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Sa([0,2,0,0,2,0],2))}},ry=class{constructor(e){this._mesh=new Y(ny,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},iy=class extends ey{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=df.clone(e.uniforms),this.material=new mf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ry(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ay=class extends ey{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},oy=class extends ey{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},sy=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iy(Ev),this.copyPass.material.blending=0,this.timer=new um}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ay!==void 0&&(r instanceof ay?n=!0:r instanceof oy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},cy={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},ly=class e extends ey{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new wn(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new wn(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=cy;this.highPassUniforms=df.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=df.clone(Ev.uniforms),this.blendMaterial=new mf({uniforms:this.copyUniforms,vertexShader:Ev.vertexShader,fragmentShader:Ev.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new ms,this._fsQuad=new ry(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new mf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new mf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ly.BlurDirectionX=new W(1,0),ly.BlurDirectionY=new W(0,1);var uy={uPbr:{value:null},uRoom:{value:null}},dy=e=>`vec3 dn=vec3(0.,0.,1.);float dr=0.;vec3 dax=abs(vF.xyz);vec2 du=dax.y>dax.x&&dax.y>dax.z?vO.xz:dax.x>dax.z?vO.zy:vO.xy,dux=dFdx(du),duy=dFdy(du);if(uQ>.5&&!fol&&vQ.z<.02&&pane<.5&&dot(dux,dux)+dot(duy,duy)<(uQ>1.5?.02:.0006)){float ly=vQ.y>.6?1.:vQ.x>.68?2.:${e?`0.`:`vQ.x<.6&&min(kcol.r,min(kcol.g,kcol.b))>.42?3.:0.`},sc=ly>2.5?.4:ly>1.5?.45:${e?`1.5`:`.9`};vec4 dt=textureGrad(uPbr,vec3(du*sc,ly),dux*sc,duy*sc);dn.xy=(dt.xy*2.-1.)*(ly>2.5?1.:ly>1.5?.8:.6);dr=(dt.z-.5)*(ly<.5?.5:.8);diffuseColor.rgb*=dt.w*1.13;}`,fy={value:new G},py={uT:{value:0},uRov:{value:new W(0,50)},uBeat:{value:new Sn(0,0,0,0)},uLit:{value:1},uDay:{value:1},uQ:{value:0},uRip:{value:null},uRipO:{value:new G(1e6,1e6,1)},uMir:{value:null},uWet:{value:null},uMirM:{value:new er},uSunV:{value:new G(0,1,0)}},my={value:null},hy={value:.4},gy=[[`#2f9c86`,`#3d8a2e`],[`#58bd98`,`#74b83f`],[`#75688f`,`#64748f`],[`#efe8e6`,`#f6f3ec`],[`#dcd4d2`,`#e4dccb`],[`#c9c6d2`,`#cdcac2`],[`#8c8aa0`,`#8f9193`],[`#6d7594`,`#818a92`]].map(e=>e.map(e=>{let t=new q(e);return[t.r,t.g,t.b].map(e=>Math.round(Math.sqrt(e)*255))})),_y=(e=>[e.r,e.g,e.b].map(e=>Math.round(Math.sqrt(e)*255)))(new q(`#ffc98a`)),vy=`uniform float uT,uDay;float cloudy(vec2 p){p+=uT*vec2(1.5,.6);float c=sin(p.x*.043+sin(p.y*.031)*1.7)*sin(p.y*.049+sin(p.x*.027)*1.9);return 1.-.34*uDay*smoothstep(.22,.62,c);}`;async function yy(e){let t=await fetch(`/city.kit`);if(!t.ok)throw Error(`city.kit`);let n=+t.headers.get(`content-length`)||0,r=0,i=new TransformStream({transform(t,i){r+=t.byteLength,n&&e?.(Math.min(1,r/n)),i.enqueue(t)}}),a=await new Response(t.body.pipeThrough(i).pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer(),o=new DataView(a).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,o))),c=new Uint8Array(a,4+o),l={},u=(e,t,n,r,i,a)=>{let o=0;for(let s=0;s<t;s++){let l=c[e+s]|c[e+t+s]<<8|c[e+2*t+s]<<16;o+=l&1?-(l+1)/2:l/2,n[s*r+i]=o*a}};for(let[e,t,n,r]of s.parts){let i=r,a=new Float32Array(t*3),o=new Int8Array(t*4),s=new Uint8Array(t*4),d=new Uint8Array(t*4),f=t>65535?new Uint32Array(n):new Uint16Array(n);for(let e=0;e<3;e++,i+=3*t)u(i,t,a,3,e,.005);for(let e=0;e<11;e++,i+=t){let[n,r]=e<3?[o,e]:e<7?[s,e-3]:[d,e-7],a=0;for(let e=0;e<t;e++)a=a+c[i+e]&255,n[e*4+r]=a}u(i,n,f,1,0,1);for(let e=0;e<t*4;e+=4)s[e]===255&&Math.abs(s[e+1]-_y[1])<4&&Math.abs(s[e+2]-_y[2])<4&&d[e+2]>60&&d[e+3]<9&&(d[e+3]=100);for(let e=0;e<t*4;e+=4)for(let[t,n]of gy)if(Math.abs(s[e]-t[0])<4&&Math.abs(s[e+1]-t[1])<4&&Math.abs(s[e+2]-t[2])<4){s[e]=n[0],s[e+1]=n[1],s[e+2]=n[2];break}let p=new co;p.setAttribute(`position`,new ya(a,3)),p.setAttribute(`normal`,new po(new lo(o,4),3,0,!0)),p.setAttribute(`kc`,new ya(s,4,!0)),p.setAttribute(`kq`,new ya(d,4,!0)),p.setIndex(new ya(f,1)),p.computeBoundingSphere(),l[e]=p}return{geo:l,meta:s}}function by(e=!1,t=!1){let n=new gf;return n.onBeforeCompile=n=>{n.uniforms.uGlow=hy,n.uniforms.uQ=py.uQ,Object.assign(n.uniforms,uy),n.uniforms.uSee=fy,n.uniforms.uLeaf=my,n.uniforms.uBeat=py.uBeat,n.uniforms.uT=py.uT,n.uniforms.uDay=py.uDay,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;attribute vec4 kc;attribute vec4 kq;varying vec4 vK;varying vec4 vQ;varying vec3 vO;varying vec4 vF;varying vec2 vW;${e?`attribute vec3 tint;varying vec3 vT;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vK=kc;vQ=kq;vO=position;vF=vec4(normal,0.);if(kc.g>kc.r*1.17&&kc.g>kc.b*1.3&&kq.x>.8){vF.w=1.;float sw=uT*1.7+position.x*.35+position.z*.27;transformed.xz+=vec2(sin(sw),cos(sw*.83))*.055*clamp(position.y-1.,0.,2.);}{vec4 wp=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;
#endif
vW=(modelMatrix*wp).xz;}${e?`vT=tint;`:``}`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
${vy}uniform float uQ;uniform highp sampler2DArray uPbr;uniform sampler2D uRoom;uniform float uGlow;uniform vec3 uSee;uniform vec4 uBeat;varying vec2 vW;varying vec4 vK;varying vec4 vQ;varying vec4 vF;varying vec3 vO;uniform sampler2D uLeaf;${e?`varying vec3 vT;`:``}`).replace(`#include <color_fragment>`,`${e||t?``:`if(uSee.z<0.){vec3 sp=-vViewPosition;float sk=dot(sp,uSee)/dot(uSee,uSee);if(sk<.86&&vO.y>.7){float sr=length(sp-uSee*sk)/(.7+1.9*max(sk,0.));float sb=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))*.9+.05;if(smoothstep(.75,1.25,sr)<sb)discard;}}`}vec3 kcol=vK.rgb*vK.rgb;vec4 lf=vec4(.5);bool fol=vF.w>.9;if(fol){vec3 an=abs(vF.xyz);vec2 lu=an.y>an.x&&an.y>an.z?vO.xz:an.x>an.z?vO.zy:vO.xy;lf=mix(texture2D(uLeaf,lu*.46),texture2D(uLeaf,lu.yx*.23+.4),.4);float fc=dot(normalize(vNormal),normalize(vViewPosition));${t?``:`if(lf.b<smoothstep(.62,.02,fc)*.95)discard;`}kcol*=mix(vec3(.55,.62,.5),vec3(1.12,.98,.7),lf.a)*(.42+.8*lf.b);}${e?`kcol=mix(kcol,vT,step(.5,vQ.w));`:``}float pane=step(.3,vQ.w)*step(vQ.w,.48)*uDay;kcol=mix(kcol,vec3(.10,.24,.42),pane); float wear=sin(vO.x*3.7+sin(vO.z*2.9))*sin(vO.y*3.1+sin(vO.x*1.7))*sin(vO.z*3.3+vO.y*1.3); diffuseColor.rgb=kcol*(1.+wear*.05);${dy(e)}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if(fol)normal=normalize(normal+vec3(lf.r-.5,lf.g-.5,0.)*1.5);if(dn.x!=0.||dn.y!=0.){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),p=cross(b,normal),o=cross(normal,a),t=p*dux.x+o*duy.x,w=p*dux.y+o*duy.y;float m=inversesqrt(max(max(dot(t,t),dot(w,w)),1e-12));normal=normalize(t*m*dn.x+w*m*dn.y+normal);}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(mix(vQ.x+wear*.07+dr,.08,pane),.06,1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=mix(vQ.y,.7,pane);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance=kcol*vQ.z*3.*uGlow*(1.-pane);if(vQ.w>.3&&vQ.w<.48&&pane<.98){vec2 wc=floor(du/vec2(1.15,1.4)),wh=fract(sin(vec2(dot(wc,vec2(127.1,311.7)),dot(wc,vec2(269.5,183.3))))*43758.5);vec2 wu=fract(du/vec2(1.15,1.4))*.96+.02;totalEmissiveRadiance*=textureGrad(uRoom,(floor(wh*4.)+vec2(wu.x,wu.y))*.25,dux*.2,duy*.18).rgb*2.1;}if(uBeat.w>0.){float br=distance(vW,uBeat.xy)-uBeat.z;totalEmissiveRadiance+=vec3(.1,.8,1.1)*uBeat.w*exp(-br*br*.35)*.75;}`).replace(`#include <aomap_fragment>`,`float shade=vK.a*1.028;reflectedLight.indirectDiffuse*=shade;reflectedLight.indirectSpecular*=mix(.45,1.,shade);float cs=cloudy(vW);reflectedLight.directDiffuse*=mix(.62,1.,shade)*cs;reflectedLight.directSpecular*=cs;
#if NUM_DIR_LIGHTS > 0
if(fol){vec3 sl=directionalLights[0].direction;float tl=pow(saturate(dot(-geometryViewDir,normalize(sl+normal*.35))),2.5)*1.3+saturate(-dot(normal,sl))*.32;reflectedLight.directDiffuse+=directionalLights[0].color*vec3(.20,.30,.035)*tl*(.35+.9*lf.b)*cs;}
#endif
`)},n.customProgramCacheKey=()=>`city`+e+t,n}var xy=new Map;function Sy(e,t){let n=e.uuid+t;if(xy.has(n))return xy.get(n);let r=e.attributes.position.array,i=e.attributes.normal,a=e.attributes.kc.array,o=e.index.array,s=r.length/3,c=new Uint32Array(s),l=new Map;for(let e=0;e<s;e++){let n=i.getX(e),o=i.getY(e),s=i.getZ(e),u=Math.abs(n),d=Math.abs(o),f=Math.abs(s),p=u>d&&u>f?n>0?0:1:d>f?o>0?2:3:s>0?4:5,m=((((Math.round(r[e*3]/t)+4096)*8192+Math.round(r[e*3+1]/t)+4096)*8192+Math.round(r[e*3+2]/t)+4096)*8+p)*512+(a[e*4]>>5)*64+(a[e*4+1]>>5)*8+(a[e*4+2]>>5),h=l.get(m);h===void 0?(l.set(m,e),c[e]=e):c[e]=h}let u=[];for(let e=0;e<o.length;e+=3){let t=c[o[e]],n=c[o[e+1]],r=c[o[e+2]];t!==n&&n!==r&&t!==r&&u.push(t,n,r)}let d=new co;for(let t in e.attributes)d.setAttribute(t,e.attributes[t]);return d.setIndex(new ya(o instanceof Uint32Array?new Uint32Array(u):new Uint16Array(u),1)),d.boundingSphere=e.boundingSphere,xy.set(n,d),d}var Cy={x:0,y:0,z:0,near:30,far:80},wy=class{constructor(e,t,n,r,i){let a=t=>{let a={m:new hc(i?t.clone():t,n,r),n:0};return a.m.frustumCulled=!1,a.m.receiveShadow=!0,a.m.count=0,i&&(a.t=new sc(new Float32Array(r*3),3),a.m.geometry.setAttribute(`tint`,a.t)),e.add(a.m),a};this.max=r,this.hi=a(t);let o=t.attributes.kc&&t.index.count>600?Sy(t,Cy.near<30?.11:.07):null;this.lo=o&&o.index.count<t.index.count*.7?a(o):null,this.m=this.hi.m}add(e,t){let n=e.elements,r=this.lo&&Math.hypot(n[12]-Cy.x,n[13]-Cy.y,n[14]-Cy.z)>Cy.near?this.lo:this.hi;r.n>=this.max||(e.toArray(r.m.instanceMatrix.array,r.n*16),r.t&&(r.t.array[r.n*3]=t.r,r.t.array[r.n*3+1]=t.g,r.t.array[r.n*3+2]=t.b),r.n++)}flush(){for(let e of[this.hi,this.lo])e&&(e.m.count=e.n,e.m.visible=e.n>0,e.n&&(e.m.instanceMatrix.needsUpdate=!0,e.t&&(e.t.needsUpdate=!0)),e.n=0)}};function Ty(e){e.onBeforeCompile=e=>{Object.assign(e.uniforms,py),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vG=position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vG;${vy}float gh(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}float gn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}uniform vec2 uRov;uniform vec4 uBeat;uniform float uQ;uniform sampler2D uRip,uMir,uWet;uniform vec3 uRipO,uSunV;uniform mat4 uMirM;
float road(vec3 c){return 1.-smoothstep(.02,.06,abs(c.b-c.r));}
// depth of the surface: joints between road slabs, and plates cut into the blue board
float cut(vec2 p,float rd){if(rd<0.)return 0.;if(rd>.5){vec2 j=abs(fract(p/5.5+.5)-.5)*5.5;return (1.-smoothstep(.035,.075,min(j.x,j.y)))*.9+gn(p*17.)*.16;}vec2 q=abs(fract(p/.62)-.5)*.62;return (1.-smoothstep(.17,.205,max(q.x,q.y)))*smoothstep(.52,.60,gn(p*.16+5.));}`).replace(`#include <map_fragment>`,`diffuseColor*=texture2D(map,vMapUv,-.7);float wet=0.,pud=0.;vec2 slope=vec2(0.);{float rd=road(diffuseColor.rgb);float rc=rd>.5?1.:diffuseColor.b>diffuseColor.r*1.6?0.:-1.;
if(uQ>1.5){float ds=length(vViewPosition),fd=smoothstep(34.,16.,ds);if(fd>0.){vec3 V=normalize(vec3(vG.x,0.,vG.y)-cameraPosition);vec2 st=V.xz/max(-V.y,.22)*.085*fd/14.;vec2 p=vG;float h=0.,k=cut(p,rc);for(int i=0;i<14;i++){if(k<=h)break;p+=st;h+=1./14.;k=cut(p,rc);}float e=.02,c0=cut(p,rc);slope=vec2(cut(p+vec2(e,0.),rc)-c0,cut(p+vec2(0.,e),rc)-c0)*.085/e*.55*fd;float sh=clamp((c0-cut(p+uSunV.xz/max(uSunV.y,.3)*.085*c0,rc))*1.6,0.,1.);diffuseColor.rgb*=1.-fd*(c0*.34+sh*.3);}}
if(uQ>.5){float w=texture2D(uWet,vG*vec2(1./288.,1./144.)+.5).r;wet=rd*smoothstep(.12,.5,w);pud=rd*smoothstep(.46,.54,w);diffuseColor.rgb*=mix(1.,.66,wet);slope*=1.-pud;}
float fw=length(fwidth(vG)),fa=smoothstep(.055,.012,fw),fb=smoothstep(.22,.05,fw);float blue=smoothstep(.05,.12,diffuseColor.b-diffuseColor.r);diffuseColor.rgb*=1.+blue*fa*.16*(sin(vG.x*42.)*step(0.,sin(vG.y*21.))+sin(vG.y*42.)*step(0.,sin(vG.x*21.+1.57)))*.5;float gr=1.-smoothstep(.02,.06,abs(diffuseColor.b-diffuseColor.r));diffuseColor.rgb*=1.+((gn(vG*34.)-.5)*.5*fa+(gn(vG*9.)-.5)*.2*fb)*mix(.3,1.,gr)+(gn(vG*.35)-.5)*.14*gr;}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(roughnessFactor,.5,wet*.7),.05,pud);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor*=1.-pud;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{vec2 g=slope;if(pud>0.){vec2 q=(vG-uRipO.xy)*uRipO.z;vec2 rp=vec2(0.);if(q.x>.01&&q.x<.99&&q.y>.01&&q.y<.99){const float e=1./256.;rp=vec2(texture2D(uRip,q+vec2(e,0.)).r-texture2D(uRip,q-vec2(e,0.)).r,texture2D(uRip,q+vec2(0.,e)).r-texture2D(uRip,q-vec2(0.,e)).r)*.8;}rp+=(vec2(gn(vG*3.1+uT*.7),gn(vG.yx*3.1-uT*.6))-.5)*.022;slope=rp;g+=rp*pud;}normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}`).replace(`#include <opaque_fragment>`,`if(pud>.01){float ct=saturate(dot(normal,normalize(vViewPosition))),F=mix(.24,1.,pow(1.-ct,3.));vec3 mr=fogColor*1.02;if(uQ>1.5){vec4 q=uMirM*vec4(vG.x+slope.x*2.2,0.,vG.y+slope.y*2.2,1.);mr=min(texture2D(uMir,q.xy/q.w).rgb,vec3(6.));}outgoingLight=mix(outgoingLight,mr,pud*F*.92);}
#include <opaque_fragment>`).replace(`#include <aomap_fragment>`,`float cs=cloudy(vG);reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;`).replace(`#include <emissivemap_fragment>`,`if(uBeat.w>0.){float br=distance(vG,uBeat.xy)-uBeat.z;totalEmissiveRadiance=vec3(.08,.75,1.05)*uBeat.w*exp(-br*br*.35)*.55;}`)}}function Ey(e,t,n,r,i,a=0,o=0,s=0){let c=new Y(new bl(t,n,r),i);return c.position.set(a,o+n/2,s),t2(e,c)}function e2(e,t,n,r,i=0,a=0,o=0,s=t,c=24){let l=new Y(new Sl(s,t,n,c),r);return l.position.set(i,a+n/2,o),t2(e,l)}function t2(e,t){return t.receiveShadow=!0,e.add(t),t}var n2=e=>e,r2=(e,t,n)=>e+(t-e)*n,i2=(e,t,n,r)=>r2(e,t,1-Math.exp(-n*r)),Z=(e,t,n)=>Math.max(t,Math.min(n,e));function a2(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var o2=ih,s2=(e,t,n)=>{if(!o2[e].includes(t))throw Error(`three changed: `+e);o2[e]=o2[e].replace(t,n)};s2(`tonemapping_pars_fragment`,`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) { vec3 c = clamp( NeutralToneMapping( color ), 0., 1. ); float l = dot( c, vec3( .2126, .7152, .0722 ) ), s = max( c.r, max( c.g, c.b ) ) - min( c.r, min( c.g, c.b ) );
	c = max( mix( vec3( l ), c, 1. + .2 * ( 1. - s ) ), 0. ); c *= mix( vec3( .93, 1., 1.09 ), vec3( 1.035, 1., .955 ), smoothstep( .02, .5, l ) ); return clamp( mix( c, c * c * ( 3. - 2. * c ), .1 ), 0., 1. ); }`),s2(`lights_fragment_begin`,`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`,`#if ( NUM_DIR_LIGHTS == 2 ) && defined( RE_Direct )
	getDirectionalLightInfo( directionalLights[ 0 ], directLight );
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 2
	if ( directLight.visible && receiveShadow ) {
		float cm = directionalLights[ 1 ].color.r, cf = 1., cn = 1.; vec2 ce = abs( vDirectionalShadowCoord[ 1 ].xy - .5 ) * 2.; float ck = smoothstep( 1., .86, max( ce.x, ce.y ) );
		if ( cm < .75 || ck < 1. ) cf = getShadow( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowIntensity, directionalLightShadows[ 0 ].shadowBias, directionalLightShadows[ 0 ].shadowRadius, vDirectionalShadowCoord[ 0 ] );
		if ( ck > 0. ) cn = getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] );
		directLight.color *= cm > .75 ? mix( cf, cn, ck ) : cf * mix( 1., cn, ck );
	}
	#endif
	RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`);var c2=e=>new ry(e),l2=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,u2={uCube:{value:null},uCubeK:{value:0}};function d2(e={}){let t=new _f({color:`#10141f`,metalness:.5,roughness:.4,clearcoat:1,clearcoatRoughness:.06,side:2,...e});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,u2,{uQ:py.uQ}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vFl;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFl=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vFl;uniform samplerCube uCube;uniform float uCubeK,uQ;vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
vec3 flN=normal;float flk=0.;if(uQ>1.5){float fp=length(fwidth(vFl));for(int i=0;i<2;i++){float c=i==0?.008:.015;vec3 r=h33(floor(vFl/c)+float(i)*17.);float on=step(.62,r.x)*smoothstep(c*1.9,c*.5,fp);normal=normalize(normal+(r-.5)*vec3(.5)*on);flk+=on*(r.y*.7+.3)*.5;}}float flf=pow(1.-saturate(dot(flN,normalize(vViewPosition))),1.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.10,.20),flf*.8)+flk*mix(vec3(.06,.10,.20),vec3(.34,.16,.05),flf);`).replace(`#include <clearcoat_normal_fragment_begin>`,`vec3 clearcoatNormal=flN;`).replace(`#include <lights_fragment_maps>`,o2.lights_fragment_maps.replace(`clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );`,`{vec3 rf=inverseTransformDirection(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix);clearcoatRadiance+=mix(getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness),textureLod(uCube,rf,.8).rgb,uCubeK);}`))},t}var f2=class extends ey{constructor(e,t,n){super(),this.needsSwap=!1,this.scene=e,this.cam=t,this.calm=n,this.rt=new wn(4,4,{type:g,samples:4,depthTexture:new _l(4,4,m)}),this.ray=new wn(4,4,{type:g,depthBuffer:!1}),this.rays=c2(new mf({depthTest:!1,depthWrite:!1,uniforms:{c:{value:this.rt.texture},d:{value:this.rt.depthTexture},s:{value:new W},asp:{value:1}},vertexShader:l2,fragmentShader:`varying vec2 u;uniform sampler2D c,d;uniform vec2 s;uniform float asp;void main(){vec2 v=(s-u)*.92/28.,p=u+v*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float a=0.,w=1.;for(int i=0;i<28;i++){vec2 q=clamp(p,.001,.999);float sky=step(.99999,texture2D(d,q).r);vec3 k=texture2D(c,q).rgb;vec2 r=(q-s)*vec2(asp,1.);a+=sky*min(dot(k,vec3(.33)),1.6)*exp(-dot(r,r)*3.2)*w;w*=.965;p+=v;}gl_FragColor=vec4(vec3(a/17.),1.);}`})),this.fogT=new wn(4,4,{type:g,depthBuffer:!1}),this.fogK=0,this.fogSun=null,this.fog=c2(new mf({depthTest:!1,depthWrite:!1,uniforms:{d:{value:this.rt.depthTexture},sm:{value:null},sM:{value:new er},inv:{value:new er},eye:{value:new G},sun:{value:new G(0,1,0)},sc:{value:new q},amb:{value:new q},k:{value:0},t:{value:0},lp:{value:Array.from({length:3},()=>new Sn)},lc:{value:Array.from({length:3},()=>new G)},hp:{value:new Sn},hd:{value:new G(0,0,-1)}},vertexShader:l2,fragmentShader:`varying vec2 u;uniform sampler2D d;uniform highp sampler2DShadow sm;uniform mat4 sM,inv;uniform vec3 eye,sun,sc,amb,hd,lc[3];uniform float k,t;uniform vec4 lp[3],hp;
float wisps(vec3 p){return .72+.28*sin(p.x*.11+t*.13+sin(p.z*.09-t*.07)*1.6)*sin(p.z*.13-t*.1+p.y*.2);}
void main(){vec4 w=inv*vec4(vec3(u,texture2D(d,u).r)*2.-1.,1.);w.xyz/=w.w;vec3 v=w.xyz-eye;float L=length(v);v/=L;float M=min(L,150.),j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 c=vec3(0.);float T=1.,q=max(dot(v,sun),0.),ph=.10+.55*pow(q,5.)+1.5*pow(q,28.),a=0.;
for(float i=0.;i<18.;i++){float f=(i+j)/18.,b=M*f*f;b=max(b,.02);float s=b-a;a=b;vec3 p=eye+v*b;float e=k*exp(-max(p.y,0.)*.115)*wisps(p);if(e*s<1e-5)continue;vec4 h=sM*vec4(p,1.);h.xyz/=h.w;float l=1.;if(h.x>0.&&h.x<1.&&h.y>0.&&h.y<1.&&h.z<1.)l=texture(sm,vec3(h.xy,h.z-.0015));float x=1.-exp(-e*s);c+=T*x*(sc*l*ph+amb);T*=1.-x;}
for(int i=0;i<3;i++)if(lp[i].w>0.){vec3 o=lp[i].xyz-eye;float b=dot(o,v),h=sqrt(max(dot(o,o)-b*b,.0))+.55;c+=lc[i]*lp[i].w*(atan((L-b)/h)-atan(-b/h))/h;}
if(hp.w>0.){vec3 o=eye-hp.xyz;float b=dot(o,v),e=b*b-dot(o,o)+196.;if(e>0.){e=sqrt(e);float n=max(-b-e,0.),f=min(-b+e,L);if(f>n){float s=(f-n)/14.;for(float i=0.;i<14.;i++){vec3 p=eye+v*(n+s*(i+j))-hp.xyz;float r=length(p);p/=r;c+=vec3(1.,.80,.48)*hp.w*s*smoothstep(.80,.97,dot(p,hd))*smoothstep(14.,3.,r)*smoothstep(.3,1.6,r)/(1.+r*.35);}}}}
gl_FragColor=vec4(c,T);}`}));let r=e=>Array.from({length:e},()=>new Sn);this.mix=c2(new mf({depthTest:!1,depthWrite:!1,uniforms:{c:{value:this.rt.texture},d:{value:this.rt.depthTexture},r:{value:this.ray.texture},inv:{value:new er},prev:{value:new er},om:{value:Array.from({length:6},()=>new er)},os:{value:r(6)},hz:{value:r(3)},rc:{value:new q(0,0,0)},fg:{value:this.fogT.texture},fs:{value:new G},k:{value:0},t:{value:0},asp:{value:1}},vertexShader:l2,fragmentShader:`varying vec2 u;uniform sampler2D c,d,r,fg;uniform vec3 fs;uniform mat4 inv,prev,om[6];uniform vec4 os[6],hz[3];uniform vec3 rc;uniform float k,t,asp;float lin(float z){return 1./max(1.-z,1e-6);}
void main(){vec2 q=u;for(int i=0;i<3;i++)if(hz[i].w>0.){vec2 e=(u-hz[i].xy)*vec2(asp,1.)/hz[i].z;float m=exp(-dot(e,e)*1.6)*hz[i].w;if(m>.02)q+=m*hz[i].z*.016*vec2(sin(u.y*190.-t*13.+sin(u.x*90.)*2.)+.6*sin(u.y*330.-t*21.),.6*sin(u.x*170.+t*9.+u.y*120.))/vec2(asp,1.);}
vec4 o=texture2D(c,q);if(k>0.){float z=texture2D(d,q).r;vec4 w=inv*vec4(vec3(q,z)*2.-1.,1.);w/=w.w;vec4 b=w;for(int i=0;i<6;i++)if(os[i].w>0.&&w.y>.1&&distance(w.xyz,os[i].xyz)<os[i].w){b=om[i]*w;break;}vec4 e=prev*b;vec2 v=(q-(e.xy/e.w*.5+.5))*k;float l=length(v);v*=min(1.,.035/max(l,1e-5));if(l>.0008&&e.w>0.){float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5,L=lin(z),n=1.;for(int i=0;i<8;i++){vec2 p=q+v*((float(i)+j+.5)/8.-.5);float a=lin(texture2D(d,p).r)>L*.72?1.:0.;o+=texture2D(c,p)*a;n+=a;}o/=n;}}
if(fs.z>0.){vec2 e=fs.xy;vec4 f=(texture2D(fg,u)*2.+texture2D(fg,u+e*vec2(.9,.4))+texture2D(fg,u+e*vec2(-.4,.9))+texture2D(fg,u+e*vec2(-.9,-.4))+texture2D(fg,u+e*vec2(.4,-.9)))/6.;o.rgb=o.rgb*f.a+f.rgb;}
gl_FragColor=vec4(o.rgb+texture2D(r,u).rgb*rc,1.);}`})),this.pv=new er,this.last=new er,this.was=[],this.tmp=new G,this.blur=0,this.sun=new G(0,-1,0),this.sunC=new q,this.sunK=0,this.objs=[],this.haze=[],this.time=0,this.fresh=!0}setSize(e,t){this.rt.setSize(e,t),this.ray.setSize(Math.max(4,e>>2),Math.max(4,t>>2));let n=this.fine?2:3;this.fogT.setSize(Math.max(4,e/n|0),Math.max(4,t/n|0)),this.mix.material.uniforms.fs.value.set(1.4*n/e,1.4*n/t,0),this.fresh=!0}render(e,t,n){let{cam:r,tmp:i}=this,a=this.mix.material.uniforms;e.setRenderTarget(this.rt),e.clear(),e.render(this.scene,r),this.pv.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this.fresh&&=(this.last.copy(this.pv),this.was=[],!1),a.inv.value.copy(this.pv).invert(),a.prev.value.copy(this.last),a.k.value=this.calm?0:this.blur,a.t.value=this.time,a.asp.value=r.aspect;for(let e=0;e<6;e++){let t=this.objs[e],n=a.os.value[e];if(!t){n.w=0,this.was[e]=null;continue}n.set(t.x,t.y,t.z,t.r);let r=new er().makeRotationY(-t.h).setPosition(t.x,t.y,t.z),i=this.was[e];i&&i.id===t.id?a.om.value[e].copy(i.M).multiply(r.clone().invert()):a.om.value[e].identity(),this.was[e]={id:t.id,M:r}}for(let e=0;e<3;e++){let t=this.haze[e],n=a.hz.value[e];if(n.w=0,!t)continue;i.set(t[0],t[1],t[2]).applyMatrix4(r.matrixWorldInverse);let o=-i.z;o<1.5||o>90||(i.applyMatrix4(r.projectionMatrix),n.set(i.x*.5+.5,i.y*.5+.5,t[3]*r.projectionMatrix.elements[5]*.5/o,t[4]))}i.copy(this.sun).multiplyScalar(500).add(r.position).applyMatrix4(r.matrixWorldInverse);let o=0;if(i.z<0){i.applyMatrix4(r.projectionMatrix);let t=i.x*.5+.5,n=i.y*.5+.5,a=Math.max(Math.abs(i.x),Math.abs(i.y));if((o=this.sunK*Z((1.9-a)/.8,0,1))>.01){let i=this.rays.material.uniforms;i.s.value.set(t,n),i.asp.value=r.aspect,e.setRenderTarget(this.ray),this.rays.render(e)}}a.rc.value.copy(this.sunC).multiplyScalar(o);let s=this.fog.material.uniforms,c=this.fogSun?.shadow;a.fs.value.z=0,this.fogK>1e-4&&c?.map?.depthTexture?.compareFunction&&(s.sm.value=c.map.depthTexture,s.sM.value.copy(c.matrix),s.inv.value.copy(a.inv.value),s.eye.value.copy(r.position),s.k.value=this.fogK,s.t.value=this.time,e.setRenderTarget(this.fogT),this.fog.render(e),a.fs.value.z=1),e.setRenderTarget(this.renderToScreen?null:n),this.mix.render(e),this.last.copy(this.pv)}},p2={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},m2=class extends ey{constructor(){super(),this.isOutputPass=!0,this.uniforms=df.clone(p2.uniforms),this.material=new hf({name:p2.name,uniforms:this.uniforms,vertexShader:p2.vertexShader,fragmentShader:p2.fragmentShader}),this._fsQuad=new ry(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function h2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new co;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ya(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function _2(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new ya(b,3,!1)),r}var v2=new G;function y2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;v2.copy(t),v2[r]=0,v2.normalize();let l=.5*o/(o+s),u=1-v2.angleTo(e)/c;return Math.sign(v2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var b2=class e extends bl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new G,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=y2(m,c,`z`,`y`,i,n),f[a+1]=1-y2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-y2(m,c,`z`,`y`,i,n),f[a+1]=1-y2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-y2(m,c,`x`,`z`,i,e),f[a+1]=y2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-y2(m,c,`x`,`z`,i,e),f[a+1]=1-y2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-y2(m,c,`x`,`y`,i,e),f[a+1]=1-y2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=y2(m,c,`x`,`y`,i,e),f[a+1]=1-y2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},x2=-110,S2=[{x0:-103,x1:-96,z0:2.6,z1:9.4,h0:2.8,h1:0},{x0:-121,x1:-113,z0:2.6,z1:9.4,h0:0,h1:2.6}],C2=[{x0:-132,x1:-88,z0:-21.4,z1:-16.6,h:.75,n:6}],w2={x:x2,r:4.4,za:-8.6,zb:-12.4,w:3},T2=[[-87,6,-1],[-93,w2.za,-1],[-127,w2.zb,1],[-133,6,1],[-84,-19,-1]],E2={x:-108,y:4.7,z:6,r:2.7},e4={swing:[-131,27],tramp:[-120.5,27.5],merry:[-109,27],seesaw:[-98.5,27.5],slide:[-88,27]},t4=(e,t,n=0)=>Math.abs(e)<=67-n&&Math.abs(t)<=67-n||Math.abs(t-6)<=3.4-n*.5&&Math.abs(e)<82&&Math.abs(e)>60||Math.abs(Math.abs(e)-110)<=30-n&&Math.abs(t-6)<=30-n,n4=[0,0,0];function r4(e,t){if(n4[0]=n4[1]=n4[2]=0,e>-80)return n4;for(let n of S2)if(e>=n.x0&&e<=n.x1&&t>=n.z0&&t<=n.z1){let t=(n.h1-n.h0)/(n.x1-n.x0);n4[0]=n.h0+(e-n.x0)*t,n4[1]=t}for(let n of C2)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1){let t=Math.PI*n.n/(n.x1-n.x0),r=(e-n.x0)*t;n4[0]=n.h*Math.sin(r)**2,n4[1]=n.h*t*Math.sin(2*r)}return n4}var i4=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,a4=(e,t,n)=>(n=Z((n-e)/(t-e),0,1))*n*(3-2*n),o4=(e,t)=>{let n=new oc(e,t,t);return n.wrapS=n.wrapT=En,n.magFilter=o,n.minFilter=c,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n};function s4(e=256){let t=a2(11),n=[],r=Float32Array.from({length:e},(t,n)=>Math.sin(n/e*6.283185)),i=new Float32Array(e*e);for(let r=0;r<64;r++){let i=2+24*(r/64)**1.7,a=.5+(t()+t()-1)*1.9,o=Math.round(Math.cos(a)*i),s=Math.round(Math.sin(a)*i);(o||s)&&n.push([o,s,t()*e|0,1/Math.hypot(o,s)**1.25])}for(let t=0;t<e;t++)for(let a=0;a<e;a++){let o=0;for(let[i,s,c,l]of n)o+=r[((i*a+s*t+c)%e+e)%e]*l;i[t*e+a]=o}let a=0;for(let e of i)a=Math.max(a,Math.abs(e));let o=e/14/a*.5,s=new Uint16Array(e*e*4),c=eh.toHalfFloat,l=(t,n)=>i[(n+e)%e*e+(t+e)%e];for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=(t*e+n)*4;s[r]=c((l(n+1,t)-l(n-1,t))*o+.5),s[r+1]=c((l(n,t+1)-l(n,t-1))*o+.5),s[r+2]=c(i[t*e+n]/a*.5+.5),s[r+3]=c(1)}let u=o4(s,e);return u.type=g,u}function c4(e=256,t=26){let n=a2(23),r=Array.from({length:t*t},()=>[n(),n(),.62+n()*.5,n()]),i=new Float32Array(e*e),a=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let o=0;o<e;o++){let s=o/e*t,c=n/e*t,l=s|0,u=c|0,d=0,f=0;for(let e=-1;e<2;e++)for(let n=-1;n<2;n++){let i=r[(u+e+t)%t*t+(l+n+t)%t],a=Math.hypot(l+n+i[0]-s,u+e+i[1]-c)/i[2],o=Math.sqrt(Math.max(0,1-a*a))*i[2];o>d&&(d=o,f=i[3])}i[n*e+o]=d,a[(n*e+o)*4+3]=f*255}for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n,o=(t,n)=>i[(n+e)%e*e+(t+e)%e];a[r*4]=Z(128+(o(n+1,t)-o(n-1,t))*230,0,255),a[r*4+1]=Z(128+(o(n,t+1)-o(n,t-1))*230,0,255),a[r*4+2]=Z(i[r]*235,0,255)}return o4(a,e)}function l4(e=256){let t=new Uint8Array(e*e*4);for(let n=0;n<4;n++){let r=new Float32Array(e*e),i=1;for(let t=4;t<=128;t*=2,i*=.62){let a=a2(t*7+n*131),o=Float32Array.from({length:t*t},a);for(let n=0;n<e;n++){let a=n/e*t,s=a|0;a-=s,a=a*a*(3-2*a);for(let c=0;c<e;c++){let l=c/e*t,u=l|0;l-=u,l=l*l*(3-2*l),r[n*e+c]+=i*r2(r2(o[s*t+u],o[s*t+(u+1)%t],l),r2(o[(s+1)%t*t+u],o[(s+1)%t*t+(u+1)%t],l),a)}}}let a=9,o=0;for(let e of r)a=Math.min(a,e),o=Math.max(o,e);for(let e=0;e<r.length;e++)t[e*4+n]=(r[e]-a)/(o-a)*255}return o4(t,e)}var u4=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5;return n-Math.floor(n)},d4=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),r2(r2(u4(n,r),u4(n+1,r),i),r2(u4(n,r+1),u4(n+1,r+1),i),a)},f4=(e,t,n=5)=>{let r=.5,i=0;for(let a=0;a<n;a++)i+=r*d4(e,t),e=e*2.03+17,t=t*2.03+9,r*=.5;return i},p4=(e,t,n=5)=>{let r=.5,i=0,a=1;for(let o=0;o<n;o++){let n=1-Math.abs(d4(e,t)*2-1);n*=n*a,a=Z(n*1.8,0,1),i+=r*n,e=e*2.07+31,t=t*2.07+5,r*=.5}return i},m4=(e,t)=>{let n=Math.hypot(e*.92,t),r=Math.atan2(t,e),i=Math.cos(r)*1.7,a=Math.sin(r)*1.7,o=(f4(e*.011,t*.011,4)-.47)*70,s=a4(248,330,n+o)*(1-a4(350,430,n+o))*a4(.42,.62,d4(i+9,a+3)),c=a4(430,610,n+o*1.4)*(.25+.75*a4(.2,.6,d4(i*1.3+4,a*1.3+8)))*(1-a4(740,860,n));return-7+s*(12+40*f4(e*.017+5,t*.017,5))+c*(8+104*p4(e*.0062+2,t*.0062+7,5))},h4=(e,t)=>{e=e.index?e.toNonIndexed():e;let n=new q(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new ya(i,3)),e.deleteAttribute(`uv`),e},g4=(e,t,n,r,i,a,o,s=0)=>h4(new bl(e,t,n).rotateX(s).translate(r,i,a),o),_4=(e,t,n,r,i,a,o,s=.22)=>h4(new b2(e,t,n,2,s).translate(r,i,a),o),v4=(e,t,n,r,i,a,o,s=12,c=0)=>h4(new Sl(e,t,n,s).rotateX(c).translate(r,i,a),o);function y4(e,t,n,r,i,a,o){let s=[[-.5,1,.9,0],[-.2,1,1,0],[.12,.96,1,0],[.32,.74,.9,.08],[.44,.4,.6,.2],[.5,.04,.2,.34]].map(([i,a,o,s])=>{let c=i*t,l=-.9+s*1.6,u=n+s*r;return[[-e*a*.35*o,l,c-s*1.6],[-e*a*.5*o,l+.5,c-s*.9],[-e*a*.5,u-.28,c],[-e*a*.5,u,c],[e*a*.5,u,c],[e*a*.5,u-.28,c],[e*a*.5*o,l+.5,c-s*.9],[e*a*.35*o,l,c-s*1.6]]}),c=[],l=[],u=new q(a),d=new q(o),f=new q(`#1a2233`),p=(e,t,n,r,a)=>{for(let o of[e,t,n,e,n,r])c.push(o[0]+i,o[1],o[2]),l.push(a.r,a.g,a.b)};for(let e=0;e<s.length-1;e++)for(let t=0;t<8;t++){let n=(t+1)%8;p(s[e][n],s[e][t],s[e+1][t],s[e+1][n],t===2||t===4?d:t===1||t===5||t===3?u:f)}for(let e=1;e<7;e++){let t=s[0];p(t[0],t[e],t[e+1],t[0],u)}let m=new co;return m.setAttribute(`position`,new Sa(c,3)),m.setAttribute(`color`,new Sa(l,3)),m.computeVertexNormals(),m}function b4(){let e=new gf({roughness:.5,metalness:.1});return e.onBeforeCompile=e=>{e.uniforms.uT=py.uT,e.uniforms.uDay=py.uDay,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vR;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vR=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vR;uniform float uT,uDay;float rG,rL;`).replace(`#include <color_fragment>`,`float al=vR.x+vR.z,h=-vR.y;float aa=max(fwidth(h),.004),ca=max(fwidth(al),.01);vec3 k=mix(vec3(.05,.085,.17),vec3(.095,.15,.27),step(.5,fract(h*5.5))*smoothstep(.3,.05,aa));k=mix(k,vec3(.012,.10,.30),1.-smoothstep(.30-aa,.30+aa,h));float cu=0.;for(int i=0;i<3;i++){float y=.44+float(i)*.62;cu=max(cu,1.-smoothstep(.035,.035+aa,abs(h-y)));}float c=abs(fract(al/3.2)-.5)*3.2,hole=(1.-smoothstep(.42-ca,.42+ca,c))*step(.02,h),in1=1.-smoothstep(.26-ca,.26+ca,c);cu=max(cu,hole);k=mix(k,vec3(.80,.44,.10),cu);k=mix(k,vec3(.10,.05,.02),hole*in1);rL=(1.-smoothstep(.05,.05+aa,abs(h-1.36)))*(1.-hole);k*=mix(1.,.35,smoothstep(1.75,2.15,h));rG=cu*(1.-in1*hole);diffuseColor.rgb=k;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(.5,.26,rG);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=rG*.85;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance=vec3(.06,.75,1.)*rL*(mix(1.1,.55,uDay)+2.4*pow(.5+.5*sin((vR.x-vR.z)*.09-uT*1.6),18.));`)},e}function x4(e,{small:t,sky:n}){let r=s4(t?128:256),i=my.value=c4(),a=l4(),s={uT:py.uT,hor:n.b,top:n.a,sun:n.s,sc:n.sc,day:n.k,wa:{value:r}},{m:c,pt:l}=function(e,t,n,r){let i=e?264:432,a=e?34:52,s=new Float32Array(i*a*3),c=[],l=Array.from({length:12},()=>[]),u=new Float32Array(512);for(let e=0;e<a;e++){let t=e/(a-1),n=236+210*t+420*t**2.4;for(let t=0;t<i;t++){let r=t/i*6.283185,o=Math.cos(r)*n/.92,d=Math.sin(r)*n,f=m4(o,d),p=(e*i+t)*3;s[p]=o,s[p+1]=f,s[p+2]=d;let m=(f-2)/Math.hypot(o,d),h=t/i*512|0;for(let e=h;e<h+3;e++)u[e%512]=Math.max(u[e%512],m);if(e<a-1){let n=e*i+(t+1)%i,r=e*i+t,a=[r,n,r+i,n,n+i,r+i];c.push(...a),l[t*12/i|0].push(...a)}}}let d=new co;if(d.setAttribute(`position`,new ya(s,3)),d.setIndex(c),d.computeVertexNormals(),d.attributes.normal.getY(0)<0){let e=d.attributes.normal.array;for(let t=0;t<e.length;t++)e[t]*=-1}let f=new Y(d,new mf({side:2,uniforms:{...t,fo:{value:n},ro:{value:r}},vertexShader:`varying vec3 w,n0;void main(){w=position;n0=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 w,n0;uniform float uT,day;uniform vec3 hor,top,sun,sc;uniform sampler2D fo,ro;
void main(){if(w.y<-3.2)discard;vec3 n=normalize(n0);float D=distance(w,cameraPosition),y=w.y+2.;vec4 t=texture2D(fo,w.xz/58.),T=texture2D(fo,w.zx/37.+.3);vec4 big=texture2D(ro,w.xz/260.),mid=texture2D(ro,w.zx/71.);vec3 an=abs(n);vec2 fu=an.y>.72?w.xz:an.x>an.z?w.zy:w.xy;vec4 fine=texture2D(ro,fu/34.);float st=n.y+(mid.b-.5)*.14+(fine.b-.5)*.18;
float tree=smoothstep(.70,.82,st)*smoothstep(1.6,4.2,y+(big.b-.5)*6.)*(1.-smoothstep(34.,58.,y+(big.r-.5)*46.+(mid.r-.5)*20.)),snow=smoothstep(60.,76.,y+(mid.b-.5)*34.+(fine.b-.5)*12.)*smoothstep(.52,.70,st),sand=1.-smoothstep(1.2,3.,y+(big.b-.5)*3.);
vec3 rock=mix(vec3(.085,.115,.135),vec3(.25,.28,.29),fine.b)*(.8+.4*big.g),gr=mix(vec3(.16,.21,.07),vec3(.27,.29,.12),T.b),leaf=mix(vec3(.018,.060,.018),vec3(.085,.135,.030),t.a*.45+mid.g*.55)*(.30+.55*t.b+.35*fine.g);
float lv=w.y/7.,cw=max(fwidth(lv),.001);vec3 c=mix(rock,gr,smoothstep(.62,.76,st)*(1.-smoothstep(48.,74.,y)));c=mix(c,leaf,tree);c=mix(c,mix(vec3(.035,.05,.065)*(.7+.8*fine.b),vec3(.36,.31,.22)*(.8+.4*fine.g),smoothstep(.2,1.5,y+(fine.r-.5)*1.4)),sand);c=mix(c,vec3(.86,.9,.96),snow);
vec2 b=((t.rg-.5)*1.15+(fine.rg-.5)*.6)*tree+((fine.rg-.5)*1.1+(mid.rg-.5)*.7)*(1.-tree)*(1.-snow*.5);n=normalize(n+vec3(-b.x,0.,-b.y));float l=max(dot(n,sun),0.)*smoothstep(-.05,.15,sun.y)*day;
c*=sc*l*2.5+mix(hor,top,.4)*(.30+.34*n.y)*mix(.75,1.,day);c+=leaf*sc*tree*day*pow(max(dot(normalize(w-cameraPosition),sun),0.),3.)*1.2;
c=mix(c,mix(hor,top,.16),(1.-exp(-max(D-110.,0.)*.00125))*mix(.93,1.,day));float li=step(.955,T.a)*smoothstep(.55,.75,T.b)*smoothstep(1.5,3.,y)*(1.-smoothstep(12.,26.,y));c+=vec3(1.,.62,.26)*li*(1.-day)*1.5*exp(-D*.0022);float ln=smoothstep(cw*1.6,cw*.3,abs(fract(lv)-.5))*smoothstep(2.,5.,y);c+=vec3(.05,.55,.72)*ln*(1.-day)*exp(-D*.0034)*(.10+.8*pow(.5+.5*sin(w.x*.021+w.z*.017+w.y*.12-uT*.8),12.));gl_FragColor=vec4(c,1.);`+i4}));f.matrixAutoUpdate=!1;let p=new ri;for(let e of l){let t=new co;t.setAttribute(`position`,d.attributes.position),t.setAttribute(`normal`,d.attributes.normal),t.setIndex(e);let n=new ea,r=new G;for(let t of e)n.expandByPoint(r.fromBufferAttribute(d.attributes.position,t));t.boundingSphere=n.getBoundingSphere(new Ta);let i=new Y(t,f.material);i.renderOrder=1,p.add(i)}let m=new Uint8Array(2048);u.forEach((e,t)=>m.fill(Z(e*700,0,255),t*4,t*4+4));let h=new oc(m,512,1);return h.wrapS=En,h.magFilter=h.minFilter=o,h.needsUpdate=!0,{m:p,pt:h}}(t,s,i,a);e.add(c),function(e,t,n){let r=a2(77),i=[];for(let e=0;e<4e3&&i.length<(n?14:26);e++){let e=r()*6.283,t=270+r()*330,n=Math.cos(e)*t,a=Math.sin(e)*t,o=m4(n,a);o<12||o>64||m4(n+7,a)>o+.6||m4(n-7,a)>o+.6||m4(n,a+7)>o+.6||m4(n,a-7)>o+.6||i.some(e=>Math.hypot(e[0]-n,e[2]-a)<34)||i.push([n,o,a,.8+r()*.5+t/900])}let a=h2([v4(.16,.5,12,0,6,0,`#dfe5ec`,6),g4(3.4,.16,.16,0,8.4,0,`#2b4a86`),g4(2.4,.16,.16,0,10.2,0,`#2b4a86`),v4(1.1,.3,.5,0,0,0,`#dfe5ec`,14).rotateX(1.1).translate(.2,6.6,.9),v4(2.2,2.4,1.6,3.6,.5,.6,`#1d2b52`,8),h4(new af(2.1,12,6,0,6.2832,0,1.571).translate(3.6,1.3,.6),`#e9edf2`),g4(3,1.8,2.4,-2.8,.7,-.4,`#e2452e`)]),o=new ni,s=new hc(a,new gf({vertexColors:!0,roughness:.6}),i.length);i.forEach(([e,t,n,r],i)=>{o.position.set(e,t-.4,n),o.rotation.set(0,i*2.4,0),o.scale.setScalar(r),o.updateMatrix(),s.setMatrixAt(i,o.matrix)}),s.frustumCulled=!1,e.add(s);let c=Array.from({length:14},(e,t)=>{let n=t/14*6.283+.2;return[Math.cos(n)*222,-2.05,Math.sin(n)*164,t%2]}),l=new hc(h2([v4(1.1,.8,.9,0,.2,0,`#e9edf2`,14),v4(.32,.85,1.7,0,1.4,0,`#e2452e`,12),v4(.34,.34,.34,0,2.4,0,`#f0a92e`,10)]),s.material,c.length);c.forEach(([e,t,n],r)=>{o.position.set(e,t,n),o.rotation.set(.05,r,.04),o.scale.setScalar(1.1),o.updateMatrix(),l.setMatrixAt(r,o.matrix)}),l.frustumCulled=!1,e.add(l);let u=new co;u.setAttribute(`position`,new Sa([...i.map(([e,t,n,r])=>[e,t+12.2*r,n]),...c.map(([e,t,n])=>[e,t+3,n])].flat(),3)),u.setAttribute(`cy`,new Sa([...i.map(()=>0),...c.map(e=>e[3])],1));let d=new pl(u,new mf({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`attribute float cy;uniform float uT,day;varying float b,k;void main(){k=cy;b=pow(.5+.5*sin(uT*1.9+position.x),5.)*mix(1.,.35,day);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=mix(16.,7.,day);}`,fragmentShader:`varying float b,k;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(1.,.42,.14),vec3(.05,.8,1.),k)*(pow(max(1.-d,0.),2.)+smoothstep(.3,.1,d))*b*1.6,1.);
#include <colorspace_fragment>
}`}));d.frustumCulled=!1,e.add(d)}(e,s,t),function(e){let t=[],n=(e,n,r,i,a)=>{for(let o=0;o<a;o++){let s=(o+.5)/a;t.push([r2(e,r,s),r2(n,i,s)])}};n(-70,-70.75,70,-70.75,9);for(let e of[-1,1]){n(e*70.75,-70,e*70.75,-32,2),n(e*70.75,44,e*70.75,70,1);let t=e>0?110:x2;n(t-32,-26.75,t+32,-26.75,4),n(t-32,38.75,t+32,38.75,4),n(t+e*32.75,-26,t+e*32.75,38,4)}let r=h2([v4(.55,.55,4.4,0,-1.4,0,`#1d2b52`,14),v4(.62,.62,.3,0,.35,0,`#f0a92e`,14),v4(.72,.72,.5,0,-1.1,0,`#10151f`,14),v4(.3,.52,.28,0,.94,0,`#e9edf2`,14)]),i=new ni,a=new hc(r,new gf({vertexColors:!0,roughness:.4,metalness:.25}),t.length),o=new hc(new Sl(.57,.57,.12,14),new ms({color:`#58e6ff`}),t.length);t.forEach(([e,t],n)=>{i.position.set(e,0,t),i.updateMatrix(),a.setMatrixAt(n,i.matrix),i.position.y=.68,i.updateMatrix(),o.setMatrixAt(n,i.matrix)}),e.add(a,o)}(e);let u=new Y(new xl(900,80).rotateX(-Math.PI/2),new mf({uniforms:{...s,pr:{value:l},ro:{value:a}},vertexShader:`varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 w;uniform float uT,day;uniform vec3 hor,top,sun,sc;uniform sampler2D wa,pr,ro;
float bx(vec2 p,vec2 c,vec2 h){vec2 d=abs(p-c)-h;return length(max(d,0.))+min(max(d.x,d.y),0.);}
void main(){vec2 p=w.xz;vec3 v=cameraPosition-w;float D=length(v);v/=D;
vec3 A=texture2D(wa,p/61.+uT*vec2(-.012,-.0065)).rgb-.5,B=texture2D(wa,p.yx/27.+uT*vec2(-.017,-.021)).grb-.5,C=texture2D(wa,p/9.7+uT*vec2(-.055,-.026)).rgb-.5,E=texture2D(wa,p.yx/173.+uT*vec2(-.004,-.007)).grb-.5;
float gust=.65+.9*smoothstep(-.2,.25,texture2D(wa,p/420.+uT*.0016).b-.5);vec2 s=(A.xy*.34+B.xy*.30+E.xy*.22+C.xy*.25*gust)*(.55+.45*exp(-D*.004));vec3 n=normalize(vec3(-s.x,1.,-s.y));
float d=min(min(bx(p,vec2(0.),vec2(70.)),bx(p,vec2(0.,72.4),vec2(55.5,2.5))),bx(vec2(abs(p.x),p.y),vec2(110.,6.),vec2(32.)));
float ht=A.b*.5+B.b*.3+E.b*.4,dep=.8+max(d,0.)*.55+max(d-7.,0.)*.6;vec2 rf=p-v.xz/max(v.y,.25)*min(dep,3.)*.5+s*2.;float ca=1.-abs(texture2D(wa,rf/11.+uT*.02).b+texture2D(wa,rf.yx/13.-uT*.017).b-1.)*4.2;ca=pow(clamp(ca,0.,1.),3.);
vec3 lit=(sc*(.35+.65*smoothstep(0.,.5,sun.y))*day+vec3(.05,.06,.11)),bed=vec3(.60,.52,.36)*(.55+.7*ca)*lit,body=vec3(.005,.046,.105)*(1.+ht*.9),ab=exp(-dep*vec3(.62,.24,.13));vec3 col=mix((body+vec3(.0,.024,.050)*exp(-dep*.06))*lit*1.25,bed*vec3(.40,.80,.98),ab*.85);
col+=vec3(.006,.055,.080)*smoothstep(.02,.38,ht)*pow(clamp(1.-v.y,0.,1.),2.)*lit*1.1;
vec3 r=reflect(-v,n);r.y=abs(r.y)+.012;r=normalize(r);vec3 sk=mix(hor,mix(top*vec3(1.1,1.05,.7),hor*.62,.5),smoothstep(-.02,.5,r.y));float cl=texture2D(ro,r.xz/(r.y+.3)*.16+uT*.0006).b;sk=mix(sk,mix(vec3(.9),hor,.4)*lit,smoothstep(.5,.72,cl)*smoothstep(.04,.2,r.y)*.7);float az=atan(r.z,r.x*.92)/6.283185,pe=texture2D(pr,vec2(az,.5)).r*255./700.;sk=mix(sk,mix(vec3(.05,.09,.06)*lit,mix(hor,top,.2),.62),smoothstep(.012,-.02,r.y-pe)*.85);sk+=sc*day*pow(max(dot(r,sun),0.),7.)*.25;
float fr=.02+.98*pow(1.-clamp(dot(n,v),0.,1.),5.);fr=mix(fr,min(fr,.62),smoothstep(40.,500.,D));col=mix(col,sk,fr);
float g=max(dot(reflect(-sun,n),v),0.);col+=sc*day*(pow(g,mix(900.,220.,smoothstep(20.,240.,D)))*3.2+pow(g,60.)*.16)*smoothstep(-.02,.1,sun.y);
float fn=texture2D(ro,p/17.+uT*vec2(.006,-.005)+s*.05).r*.6+texture2D(ro,p.yx/6.3-uT*.008).g*.4,ed=d+sin(uT*.7+(p.x+p.y)*.11+A.b*5.)*.8,fo=smoothstep(.46,.60,fn+.30*smoothstep(3.2,.1,ed)-.07)*smoothstep(4.2,.6,ed);fo=max(fo,smoothstep(.75,.15,ed)*.8);fo=max(fo,smoothstep(.36,.5,ht+(fn-.5)*.5)*smoothstep(.5,.62,fn)*.45*exp(-D*.008));col=mix(col,vec3(.90,.95,.97)*(lit*.8+hor*.18),clamp(fo,0.,1.)*.9);
float nt=1.-day,rp=texture2D(ro,p/vec2(13.)+s*.35).b;col+=nt*(vec3(.02,.42,.55)*exp(-max(d,0.)*.55)*(.35+.9*rp)+vec3(1.,.60,.24)*(pow(max(dot(reflect(-v,n),normalize(vec3(clamp(p.x,-60.,60.)-p.x,14.,clamp(p.y,-60.,60.)-p.y))),0.),36.)*.55*exp(-max(d,0.)*.02)));col+=day*vec3(.0,.10,.12)*exp(-max(d,0.)*1.1);col=mix(col,mix(hor,top,.05),1.-exp(-max(D-110.,0.)*.0016));gl_FragColor=vec4(col,1.);`+i4}));u.position.y=-2.05,u.frustumCulled=!1,u.renderOrder=1,e.add(u);let d=t?14:30,f=a2(5),p=new am;p.setAttribute(`position`,new Sa([0,0,-.5,0,0,.55,1,0,-.12,1,0,-.12,0,0,.55,.95,0,.3,1,0,-.12,.95,0,.3,2.1,0,.32,0,0,.55,0,0,-.5,-1,0,-.12,0,0,.55,-1,0,-.12,-.95,0,.3,-.95,0,.3,-1,0,-.12,-2.1,0,.32],3)),p.instanceCount=d;let m=[],h=[];for(let e=0;e<d;e++){let t=e/d*5|0;m.push([-40,45,0,-95,100][t]+(f()-.5)*26,17+t*3.2+f()*6,[30,10,-45,20,-5][t]+(f()-.5)*26,14+t*4+f()*9),h.push(f()*6.28,(.16+f()*.06)*(t%2?1:-1),5+f()*2.5,f()*9)}p.setAttribute(`a`,new sc(new Float32Array(m),4)),p.setAttribute(`b`,new sc(new Float32Array(h),4));let g=new Y(p,new mf({side:2,uniforms:s,vertexShader:`attribute vec4 a,b;uniform float uT;varying float s;void main(){float q=b.x+uT*b.y,fl=smoothstep(-.35,.45,sin(uT*.6+b.w));vec3 p=position*.62;float w=abs(position.x);p.y+=(sin(uT*b.z*1.6+b.w)*.42*fl+.16)*w*.5-max(w-1.,0.)*.22*(1.-fl);float bank=.32*sign(b.y);p.y+=p.x*bank;s=clamp(.86+position.x*.05*sign(b.y)-max(w-1.6,0.)*1.1,0.2,1.);float h=q+(b.y>0.?0.:3.14159);vec2 d=vec2(cos(h),sin(h));vec3 o=vec3(a.x+cos(q)*a.w,a.y+sin(uT*.3+b.w)*1.3,a.z+sin(q)*a.w);vec2 fw=vec2(-d.y,d.x);p=vec3(o.x+d.x*p.x-fw.x*p.z,o.y+p.y,o.z+d.y*p.x-fw.y*p.z);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying float s;uniform float day;void main(){gl_FragColor=vec4(vec3(s)*(.12+.8*day),1.);`+i4}));g.frustumCulled=!1,e.add(g);let _=new ni,v=new er,y=new er,b=new gf({vertexColors:!0,roughness:.34,metalness:.2,side:2}),x=new ms({vertexColors:!0}),S=h4(new bl(1.9,.22,.16),`#e9edf2`),C=new mf({transparent:!0,depthWrite:!1,uniforms:{...s,ro:{value:a}},vertexShader:`varying vec2 u;varying vec3 w;void main(){u=uv;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec2 u;varying vec3 w;uniform sampler2D ro;uniform float uT,day;uniform vec3 hor,sc;void main(){float z=1.-u.y,x=abs(u.x-.5)*2.,W=.16+z*.8;float n=texture2D(ro,w.xz/19.).b*.55+texture2D(ro,w.zx/7.+uT*.004).r*.45;float arm=smoothstep(.16+z*.05,.0,abs(x-W))*(1.-z),mid=smoothstep(.24+z*.12,.02,x)*pow(1.-z,1.6);float a=smoothstep(.40,.66,n+(arm*.75+mid)*.42-.12)*clamp(arm*1.2+mid*1.5,0.,1.)*smoothstep(0.,.03,z)*exp(-distance(w,cameraPosition)*.002);gl_FragColor=vec4(vec3(.92,.96,.98)*(sc*day*.75+hor*.2+.03),a*.85);`+i4}),w=new tf(1,1).rotateX(-Math.PI/2).rotateY(Math.PI),T=function(){let e=`#e9edf2`,t=`#1d2b52`,n=`#10151f`,r=`#8c97a8`,i=`#f0a92e`,a=`#e2452e`,o=`#58e6ff`,s=[y4(1.25,9.6,.75,.9,-1.75,e,a),y4(1.25,9.6,.75,.9,1.75,e,a),g4(4.5,.3,6.6,0,.72,-.7,t),g4(3,.22,1.7,0,.7,3.1,r,-.05),_4(2.3,.9,2.5,0,1.25,.5,t,.3),_4(3.1,1.75,2.5,0,2.5,.7,e,.55),_4(2.6,1.12,.5,0,2.52,1.78,n,.24),v4(.52,.52,.34,0,0,0,t,18).rotateZ(Math.PI/2).translate(-1.66,2.5,.7),v4(.52,.52,.34,0,0,0,t,18).rotateZ(Math.PI/2).translate(1.66,2.5,.7),v4(.26,.26,.42,0,0,0,i,14).rotateZ(Math.PI/2).translate(-1.68,2.5,.7),v4(.26,.26,.42,0,0,0,i,14).rotateZ(Math.PI/2).translate(1.68,2.5,.7),g4(1.7,.1,1.3,0,3.4,.7,t),v4(.09,.13,1.7,0,3.9,.1,r,8),v4(.38,.46,.4,0,3.62,.95,n,18),v4(.2,.38,.16,0,3.9,.95,e,18),g4(1.95,.1,2.2,-1.05,1.42,-2.2,`#16387e`,.16),g4(1.95,.1,2.2,1.05,1.42,-2.2,`#16387e`,.16),g4(.12,.5,1.6,0,1.1,-2.2,r),v4(.42,.5,.4,0,1.05,-3.7,i,14),g4(.3,1.7,.3,0,1.95,-3.95,i,.3),g4(.24,1.5,.24,0,3,-4.75,i,1.05),v4(.26,.26,.5,0,2.72,-4.2,n,12).rotateZ(0),g4(.5,.14,.2,0,3.3,-5.4,n),g4(.1,.5,.16,-.22,3.1,-5.5,r),g4(.1,.5,.16,.22,3.1,-5.5,r),v4(.3,.36,.9,-1.75,.35,-4.95,n,12),v4(.3,.36,.9,1.75,.35,-4.95,n,12)];for(let e of[-1,1])for(let t=0;t<5;t++)s.push(v4(.035,.035,.55,e*2.2,1.1,-3+t*1.45,r,5));for(let e of[-1,1])s.push(g4(.06,.05,5.9,e*2.2,1.38,-.1,r));let c=[_4(.62,.56,.12,-.58,2.6,2,o,.055),_4(.62,.56,.12,.58,2.6,2,o,.055),g4(.05,.1,6.4,-2.4,.3,-.9,o),g4(.05,.1,6.4,2.4,.3,-.9,o),v4(.1,.1,.16,0,4.82,.1,`#ff5a3c`,8),g4(.8,.07,.06,0,2.17,2.03,o),g4(1.5,.06,.06,0,1.36,1.76,`#ffc04d`)],l=[`#e2452e`,`#f0a92e`,`#2f6fd0`,`#35a07c`,`#e9edf2`,`#e2452e`],u=[y4(4.6,17,1.25,1.3,0,t,i),g4(4,.16,12.4,0,1.3,-1.6,r),_4(3.7,1.7,2.8,0,2.05,-6.2,t,.25),_4(4.2,2,2.7,0,3.75,-5.95,e,.6),_4(3.5,1.2,.5,0,3.8,-4.74,n,.24),g4(3,.14,1.9,0,4.78,-5.95,t),v4(.1,.16,2,0,5.3,-6.3,r,8),v4(.45,.5,.9,-1.1,4.8,-6.6,n,14),v4(.45,.5,.9,1.1,4.8,-6.6,n,14),g4(.22,4,.26,-2.05,3.2,.6,i),g4(.22,4,.26,2.05,3.2,.6,i),g4(.22,4,.26,-2.05,3.2,2.2,i),g4(.22,4,.26,2.05,3.2,2.2,i),g4(4.5,.3,.3,0,5.2,.6,i),g4(4.5,.3,.3,0,5.2,2.2,i),g4(.3,.26,1.9,-2.05,5.2,1.4,i),g4(.3,.26,1.9,2.05,5.2,1.4,i),g4(.9,.4,2,.4,5.45,1.4,n),v4(.03,.03,1.2,.4,4.6,1.4,n,5),g4(.8,.16,.8,.4,4,1.4,n)];[[-1,-2.9,0],[1,-2.9,1],[-1,-.3,2],[1,-.3,3],[-1,3.3,4],[1,3.3,5],[-1,-2.9,3,1],[1,-.3,0,1]].forEach(([e,t,n,r])=>{u.push(g4(1.75,1.3,2.4,e*.95,2.03+(r?1.33:0),t,l[n]));for(let i=0;i<5;i++)u.push(g4(1.8,1.2,.07,e*.95,2.03+(r?1.33:0),t-1+i*.5,l[n]))});let d=[_4(.75,.6,.12,-.8,3.85,-4.5,o,.055),_4(.75,.6,.12,.8,3.85,-4.5,o,.055),g4(.05,.1,11,-2.34,.55,-2.2,o),g4(.05,.1,11,2.34,.55,-2.2,o),v4(.12,.12,.18,0,6.38,-6.3,`#ff5a3c`,8)],f=e=>h2(e.map(e=>((e=e.index?e.toNonIndexed():e).deleteAttribute(`uv`),e)));return[[f(s),f(c),[0,4.45,.1],9.6,5.2],[f(u),f(d),[0,6,-6.3],17,5.4]]}().map(([t,n,r,i,a],o)=>{let s=o?3:5,c=(t,n)=>{let r=new hc(t,n,s);return r.frustumCulled=!1,e.add(r),r},l={n:s,f:o,at:r,len:i,wid:a,b:c(t,b),l:c(n,x),r:c(S,b),t:c(w,C)};return l.t.renderOrder=2,l});return{boats:T,U:s,rough:a,tick(e,t){u.position.x=t.position.x,u.position.z=t.position.z;for(let t of T){for(let n=0;n<t.n;n++){let r=t.f?1:-1,i=n*6.283/t.n+t.f*.5+e*r*(t.f?.0055:.011),a=(t.f?194:163)+n*3,o=(t.f?140:112)+n*3,s=t.f?1.3:1.25,c=Math.cos(i)*a,l=Math.sin(i)*o,u=Math.atan2(-Math.sin(i)*a*r,Math.cos(i)*o*r);_.position.set(c,-1.75+Math.sin(+e+n*2)*.1,l),_.rotation.set(Math.sin(e*.85+n)*.022-(t.f?0:.03),u,Math.sin(e*.7+n*2)*.035,`YXZ`),_.scale.setScalar(s),_.updateMatrix(),t.b.setMatrixAt(n,_.matrix),t.l.setMatrixAt(n,_.matrix),v.makeRotationY(e*2.2+n).setPosition(...t.at),t.r.setMatrixAt(n,y.multiplyMatrices(_.matrix,v));let d=t.len*(t.f?3.4:4.4)*s;_.position.set(c-Math.sin(u)*(d/2-t.len*.42*s),-1.98,l-Math.cos(u)*(d/2-t.len*.42*s)),_.rotation.set(0,u,0),_.scale.set(t.wid*3.4*s,1,d),_.updateMatrix(),t.t.setMatrixAt(n,_.matrix)}for(let e of[t.b,t.l,t.r,t.t])e.instanceMatrix.needsUpdate=!0}}}}var S4=[`ESP32-C3`,`MPU6050`,`TB6612`,`74HC595`,`LM358`,`AMS1117`,`ATMEGA328`,`NE555`,`CH340C`,`BME280`,`DRV8833`,`HC-SR04`];function C4(e){let t=[],n=[],r=[];for(let[i,a,o,s=0,c=0,l=0,u=1]of e){let e=i/2,d=o/2,f=[[-e,0,-d],[e,0,-d],[e,0,d],[-e,0,d]],p=f.map(([e,,t])=>[e*u,a,t*u]);for(let e of[[p[3],p[2],p[1],p[0]],...[0,1,2,3].map(e=>[f[(e+1)%4],f[e],p[e],p[(e+1)%4]])]){let i=t.length/3,a=new G(...e[0]),o=new G(...e[1]).sub(a),u=new G(...e[3]).sub(a),d=o.cross(u).normalize();for(let r of e)t.push(r[0]+s,r[1]+c,r[2]+l),n.push(d.x,d.y,d.z);r.push(i,i+1,i+2,i,i+2,i+3)}}let i=new co;return i.setAttribute(`position`,new Sa(t,3)),i.setAttribute(`normal`,new Sa(n,3)),i.setIndex(r),i}function w4(e,t,n,r,i,a=()=>!1){let o=(e,t)=>a(e+n,t+r),s=function(e,t){let n=[],r=[];for(let i of e){let e=null,a=0,o=0,s=()=>{if(e&&e.length>1){let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);t>2.2&&(n.push({...i,pts:e,run0:o}),r.push([...e[0],i.w],[...e.at(-1),i.w]))}e=null};for(let n=1;n<i.pts.length;n++){let[r,c]=i.pts[n-1],[l,u]=i.pts[n],d=Math.hypot(l-r,u-c),f=Math.max(1,Math.ceil(d/.2)),p=null;for(let i=+(n>1);i<=f;i++){let n=r+(l-r)*i/f,m=c+(u-c)*i/f;t(n,m)?(e&&(p&&e.push(p),s()),p=null):e?i===f?(e.push([n,m]),p=null):p=[n,m]:(e=[[n,m]],o=a+d*i/f,p=null)}a+=d}s()}return{nets:n,ends:r}}(t.nets,o);t={...t,nets:s.nets,pads:t.pads.filter(([e,t])=>!o(e,t)),stitch:t.stitch.filter(([e,t])=>!o(e,t)),silk:t.silk.filter(e=>!o(e.x,e.z))};let c=Cy.near<30,l=a2(n|0||3),u=new ni,d=(t,i,a,o)=>{if(!a.length)return null;if(a.length>90&&!a.part){let e=new Map;for(let t of a){let n=Math.floor((t[0]+70)/47)+`,`+Math.floor((t[2]+70)/47);e.has(n)||e.set(n,Object.assign([],{part:1})),e.get(n).push(t)}return e.forEach(e=>d(t,i,e,o)),null}let s=new hc(t,i,a.length);return a.forEach(([e,t,i,a=0,c=1,l=1,d=1,f],p)=>{u.position.set(e+n,t,i+r),u.rotation.set(0,a,0),u.scale.set(c,l,d),u.updateMatrix(),s.setMatrixAt(p,u.matrix),o&&s.setColorAt(p,new q(f))}),s.receiveShadow=!0,s.computeBoundingSphere(),e.add(s),s},f=new Y(function(e,t,n){let r=[],i=[],a=[],o=[];for(let s of e){let e=s.pts.filter((e,t,n)=>!t||Math.hypot(e[0]-n[t-1][0],e[1]-n[t-1][1])>.01);if(e.length<2)continue;let c=s.w*(s.kind===`power`?.5:.62),l=s.kind===`power`?.13:.085,u=+(s.kind===`power`||s.kind===`wiggle`||s.rn>.9),d=s.run0||0,f=-1;e.forEach((p,m)=>{let h=e[m-1]||p,g=e[m+1]||p;m&&(d+=Math.hypot(p[0]-h[0],p[1]-h[1]));let _=p[0]-h[0],v=p[1]-h[1],y=g[0]-p[0],b=g[1]-p[1],x=Math.hypot(_,v),S=Math.hypot(y,b);x||=(_=y,v=b,S),S||=(y=_,b=v,x),_/=x,v/=x,y/=S,b/=S;let C=-(v+b),w=_+y,T=Math.hypot(C,w)||1;C/=T,w/=T;let E=Math.max(.5,C*-v+w*_),D=r.length/3,O=[[-c-.07,0,-1],[-c,l,-1],[-c,l,0],[c,l,0],[c,l,1],[c+.07,0,1]];for(let[e,o,l]of O)r.push(p[0]+t+C*e/E,o+.004,p[1]+n+w*e/E),i.push(C*l*.8,l?.6:1,w*l*.8),a.push(d,s.rn,e/c,u);if(f>=0)for(let e of[0,2,4])o.push(f+e,D+e,f+e+1,f+e+1,D+e,D+e+1);f=D})}let s=new co;return s.setAttribute(`position`,new Sa(r,3)),s.setAttribute(`normal`,new Sa(i,3)),s.setAttribute(`ar`,new Sa(a,4)),s.setIndex(o),s.computeBoundingSphere(),s}(t.nets,n,r),function(){let e=new gf({roughness:.5,metalness:.2,envMapIntensity:.55,side:2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,py),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 ar;varying vec4 vR;varying vec2 vG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vR=ar;vG=position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vR;varying vec2 vG;uniform float uT,uLit,uDay;uniform vec2 uRov;uniform vec4 uBeat;`).replace(`#include <color_fragment>`,`float gold=step(.5,vR.w);diffuseColor.rgb=mix(vec3(.022,.15,.40),vec3(.86,.47,.12),gold);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=mix(.2,.8,gold);`).replace(`#include <emissivemap_fragment>`,`{float rn=vR.y,L=11.+rn*15.,sp=6.+rn*7.,x=fract((uT*sp-vR.x)/L+rn*7.)*L,near=smoothstep(15.,2.,distance(vG,uRov)),head=exp(-x*2.4),tail=exp(-x*.42),beat=0.;if(uBeat.w>0.){float br=distance(vG,uBeat.xy)-uBeat.z;beat=uBeat.w*(exp(-br*br*.35)+(br<0.?exp(br*.16):0.));}
      vec3 ec=rn<.62?vec3(.05,.62,1.):rn<.84?vec3(1.,.52,.08):vec3(1.,.16,.42);float core=1.-smoothstep(.25,1.05,abs(vR.z)),fl=.85+.15*sin(uT*31.+vR.x*2.+rn*40.);float t2=exp(-x*.75);totalEmissiveRadiance=(ec*(t2*(1.5+near*.8)+near*.06+beat*1.4+mix(.07,0.,uDay))+vec3(.75,.95,1.)*core*(head*2.4+t2*.12))*fl*mix(1.25,1.1,uDay);}`)},e}());f.receiveShadow=!0,e.add(f);let p=new gf({color:`#f0b84e`,roughness:.34,metalness:.7}),m=new gf({color:`#d4dae2`,roughness:.28,metalness:.9}),h=new gf({roughness:.55,metalness:.05});d(C4([[1,1,1,0,0,0,.9]]),p,t.pads.map(([e,t,n,r])=>[e,0,t,0,n,.075,r]));let g=new Ed((c?[[1,0],[.8,1],[.46,.9]]:[[1,0],[.86,1],[.5,1],[.44,.05]]).map(e=>new W(...e)),c?8:14),_=[];for(let[e,n,r]of s.ends)t.pads.some(t=>Math.abs(t[0]-e)<t[2]/2+.1&&Math.abs(t[1]-n)<t[3]/2+.1)||_.push([e,n,r>.3?.42:.28]);if(!i)for(let[e,n]of t.stitch)_.push([e,n,.22]);d(g,p,_.map(([e,t,n])=>[e,0,t,0,n,.1,n])),d(new xl(.5,10).rotateX(-Math.PI/2),new ms({color:`#05080f`}),_.map(([e,t,n])=>[e,.012,t,0,n,1,n]));let v=[],y=[],b=[],x=[],S=[],C=[];for(let e of t.silk){let t=e.w>e.d;if(e.dot){let n=t?Math.PI/2:0;v.push([e.x,.1,e.z,n,1,1,1,`#1b1e24`]),y.push([e.x,e.z,n,l()*S4.length|0]),b.push([e.x,0,e.z,n])}else{let n=t?0:Math.PI/2,r=l();S.push([e.x,.05,e.z,n]),r<.3?C.push([e.x,.05,e.z,n,1,1,1,[`#ff3b30`,`#35e06a`,`#ffb020`,`#38b6ff`][l()*4|0]]):x.push([e.x,.05,e.z,n,1,r<.62?.8:1.25,1,r<.62?`#15171c`:r<.85?`#b98a55`:`#8b6a45`])}}let w=e=>{e&&(e.castShadow=!i)};w(d(C4([[2.3,.22,3.75,0,0,0,1],[2.3,.3,3.75,0,.22,0,.93]]),h,v,!0));let T=[];for(let e=0;e<4;e++)for(let t of[-1,1]){let n=-1.55*.6*1.65+e*1.023;T.push([.42,.09,.3,t*1.3,.24,n],[.12,.26,.3,t*1.54,.06,n],[.5,.08,.3,t*1.8,.06,n])}d(C4(T),m,b),d(C4([[.42,.42,1,-.8,0,0,.96],[.42,.42,1,.8,0,0,.96]]),m,S),w(d(C4([[1.24,.38,.94,0,.02,0,.97]]),h,x,!0));let E=new ms;if(E.onBeforeCompile=e=>{e.uniforms.uT=py.uT,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vB;uniform float uT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float id=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;vB=.35+2.*smoothstep(-.1,.5,sin(uT*(1.5+fract(id)*3.)+id));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vB;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb*=vB;`)},d(C4([[1.2,.4,.8,0,.02,0,.8]]),E,C,!0),y.length){let t=document.createElement(`canvas`);t.width=512,t.height=64*S4.length;let i=t.getContext(`2d`);i.fillStyle=`#23262d`,i.fillRect(0,0,512,t.height),i.fillStyle=`#c9d0da`,i.textBaseline=`middle`,i.font=`700 44px "Instrument Sans Variable",sans-serif`,S4.forEach((e,t)=>{i.fillText(e,64,t*64+34),i.beginPath(),i.arc(30,t*64+32,11,0,7),i.fill()});let a=[],o=[],s=[];for(let[e,t,i,c]of y){let l=a.length/3,u=Math.sin(i),d=Math.cos(i);for(let[i,s]of[[0,0],[1,0],[1,1],[0,1]]){let l=(s-.5)*-.5,f=(i-.5)*-3.2;a.push(e+n+l*d+f*u,.627,t+r-l*u+f*d),o.push(i,1-(c+1-s)/S4.length)}s.push(l,l+1,l+2,l,l+2,l+3)}let c=new co;c.setAttribute(`position`,new Sa(a,3)),c.setAttribute(`uv`,new Sa(o,2)),c.setAttribute(`normal`,new Sa(a.map((e,t)=>+(t%3==1)),3)),c.setIndex(s);let l=new gl(t);l.colorSpace=ut,l.anisotropy=8;let u=new Y(c,new gf({map:l,roughness:.6,side:2,polygonOffset:!0,polygonOffsetFactor:-2}));u.receiveShadow=!0,e.add(u)}return _.map(([e,t])=>[e+n,t+r])}var T4={name:`Rishabh Gotawat`,handle:`TRG`,email:`rishig0407@gmail.com`,place:`Bengaluru, India`,line:`I build robots and the machine learning that runs them.`,about:`Second-year B.Tech Computer Science student in the AI and Machine Learning branch at RV University, Bengaluru, with a minor in Robotics and Industrial Automation. I like projects where hardware and software have to work together: rescue rovers, gesture gloves, networks that defend themselves.`,links:[{id:`linkedin`,label:`LinkedIn`,url:`https://www.linkedin.com/in/rishabh-gotawat-294b60330/`},{id:`github`,label:`GitHub`,url:`https://github.com/TRGCODES`},{id:`kaggle`,label:`Kaggle`,url:`https://www.kaggle.com/rishabhgotawat`},{id:`leetcode`,label:`LeetCode`,url:`https://leetcode.com/u/WFDDSZv9uA/`},{id:`instagram`,label:`Instagram`,url:`https://www.instagram.com/rishabhgotawat/`}]},E4=[{id:`arrow`,ref:`U1`,name:`ARROW Lite`,tag:`Search and rescue rover`,short:`A low-cost rover that enters unsafe places first, finds people with AI and drives itself home.`,what:`Rescue teams often enter smoky or collapsed spaces before anyone knows what is inside. ARROW Lite goes in first. It streams live video, detects people with YOLOv8 and ByteTrack, reads gas, light, GPS and battery, and plans its own route home with A* on a grid it builds as it drives.`,facts:[[`22 ms`,`direct control round trip`],[`41 × 41`,`grid built on board for A*`],[`1.5 s`,`to steer around an obstacle`]],stack:[`ESP32`,`ESP32-CAM`,`C++`,`Python`,`YOLOv8`,`ByteTrack`,`Firebase`,`WebSocket`,`3D-printed chassis`],kind:`College semester-end IoT project`,role:`Semester-end project for the IoT course at RV University, team of four`,repo:`https://github.com/TRGCODES/ARROW-Lite`,media:[[`/media/arrow-drive`,`v`,`The rover driving indoors during testing`],[`/media/arrow-people`,`v`,`Testing the dashboard: YOLOv8 finds a person in the live video, tracks them and saves the sighting. Face hidden for privacy`],[`/media/arrow-radar`,`v`,`Testing the distance radar: red means closer than the 20 cm stop zone`],[`/media/arrow-dashboard`,`p`,`The mission control dashboard in a test run, with drive modes, live video, gas, light and GPS`],[`/media/arrow-phone`,`p`,`ARROW Pilot, the phone app that drives the rover`],[`/media/arrow-system`,`p`,`How the parts talk: rover, camera, cloud and laptop`],[`/img/arrow-planner`,`p`,`Tests of the A* and Greedy route planners: cells checked, route length and unexplored cells`]],fixes:[[`The controller kept resetting`,`The motors and electronics now have separate power: a power bank for the boards, a battery pack for the wheels.`],[`Turns came out at the wrong angle`,`Each turn is now timed from real wheel movement.`],[`College Wi-Fi needs a login page, which an ESP32 cannot open`,`The rover joins a phone hotspot instead.`]],demo:`astar`},{id:`net`,ref:`U2`,name:`NetSentinel`,tag:`Self-defending campus network`,short:`A simulated 24-device campus network where a Random Forest spots attacks and writes the firewall rule that stops them.`,what:`A normal firewall checks addresses and ports, so a flood of fake visitors to a website walks straight through. NetSentinel judges behaviour instead. A Random Forest on the core router watches every connection, and when it is sure, it writes the narrowest Cisco access rule that stops the attacker.`,facts:[[`98.3%`,`F1 score on 88,172 simulated connections`],[`305,102`,`labelled connections used for training`],[`0`,`innocent hosts blocked in 15 attack runs`]],note:`On the harder public KDDTest+ benchmark, which has 17 attack types it never saw, recall is 64.1%.`,stack:[`Python`,`scikit-learn`,`Random Forest`,`NSL-KDD`,`Flask`,`JavaScript`],kind:`Computer Networks course project`,role:`Computer Networks course at RV University, team of four`,repo:`https://github.com/TRGCODES/NetSentinel`,media:[[`/media/net-dashboard`,`p`,`The campus network running normally`],[`/media/net-attack`,`p`,`A flood attack with the AI off: website health falls to 30%`],[`/media/net-blocked`,`p`,`The same attack with the AI on: it writes one firewall rule and health is back to 100%`],[`/media/net-service`,`p`,`Real visitors served during two attacks. Blue is with auto-block, red is without`],[`/media/net-lab`,`p`,`The packet lab: open a website and follow every packet, layer by layer`]],demo:`forest`},{id:`orbit`,ref:`U3`,name:`Orbital Guardian`,tag:`Live satellite collision watch`,short:`A live 3D globe of satellites and debris that finds close passes and plans the smallest burn to avoid a crash.`,what:`Orbital Guardian is a website that moves thousands of real satellites and pieces of debris around a 3D Earth, using public orbit data that refreshes every two hours. Pick any object and it finds close passes in the next 24 hours, with the distance, how sure it is and the chance of a crash. A learned model estimates how far each orbit forecast can drift, live space weather widens that range in a solar storm, and a planner looks for the smallest push that makes the pass safe.`,facts:[[`18,650`,`objects on the live globe`],[`2.19 M`,`orbit comparisons it learned from`],[`0.24 m`,`largest error against Python SGP4`]],note:`I am still working on this one, so it will keep changing. It uses public data only, so treat its risk values as a screening guide. The code is not public yet.`,stack:[`Python`,`FastAPI`,`SGP4`,`XGBoost`,`SciPy`,`JavaScript`,`CesiumJS`,`CelesTrak data`],kind:`AI/ML course, in progress`,role:`AI and ML course project at RV University, team of four`,demo:`burn`,media:[[`/media/orbit-globe`,`p`,`Every tracked object on the live globe, with a feed of the riskiest passes`],[`/media/orbit-replay`,`v`,`Replay of a real public warning: the two orbits, and the avoidance burn worked out beside them`],[`/media/orbit-pass`,`p`,`One close pass, with its distance and chance of a crash`],[`/media/orbit-steps`,`p`,`How a burn is worked out, one step at a time`],[`/media/orbit-map`,`p`,`The same objects on a flat map`]]},{id:`gestro`,ref:`U4`,name:`GESTRO`,tag:`Hand-gesture rover`,short:`Tilt your hand and the rover follows. A sensor glove drives it over a direct radio link.`,what:`A glove with a motion sensor reads how your hand tilts and sends it to the rover over ESP-NOW, with no router in between. I calibrated the sensor from logged tilt readings. A smaller 3D-printed version with a camera and laser obstacle sensing is in development, and its body is the rover you are driving here.`,facts:[[`2`,`ESP32 boards, one on the hand and one on the rover`],[`ESP-NOW`,`direct link, no Wi-Fi router`]],stack:[`ESP32-C3`,`MPU6050`,`ESP-NOW`,`C++`,`CadQuery`,`3D printing`],kind:`Personal project`,role:`Personal project`,media:[[`/media/gestro-working`,`v`,`GESTRO working on the bench, before it goes into its 3D-printed body: tilt the glove and the rover motors answer`],[`/media/gestro-glove`,`p`,`Glove electronics on a breadboard: ESP32, motion sensor, screen and battery. The screen shows gesture mode and what the rover's left, front and right sensors see`],[`/media/gestro-search`,`p`,`The glove looking for its rover over the radio link`],[`/media/gestro-rover`,`p`,`Rover electronics in the first stage: motor driver, two geared motors, distance sensors and charger`],[`/media/gestro-auto`,`p`,`Automatic mode, with the motor values on the screen`],[`/media/gestro-idle`,`p`,`Idle mode, with all three directions blocked`]],fixes:[[`The motion sensor did not answer like an MPU6050`,`I read its ID register. The board is sold as an MPU6050 but carries an MPU6500, a close relative.`]],demo:`tilt`},{id:`omni`,ref:`U5`,name:`OmniStock`,tag:`Inventory management system`,short:`Stock, purchases and sales for four staff roles, with the rules enforced inside the database.`,what:`A full-stack inventory system with separate dashboards for admin, manager, sales and purchasing. Stock levels stay correct because triggers in the database update them, not the web page.`,facts:[[`7`,`normalised tables`],[`5`,`triggers that keep stock correct`],[`4`,`role dashboards`]],stack:[`MySQL`,`Node.js`,`Express`,`JavaScript`,`Bootstrap`],kind:`DBMS course project`,role:`Database Management Systems course at RV University, team of two`,repo:`https://github.com/TRGCODES/OmniStock-Inventory-Management`,media:[[`/media/omni-manager`,`p`,`Manager view: stock value, sales and purchases. All data shown is made up`],[`/media/omni-admin`,`p`,`Admin view, with low stock flagged`],[`/media/omni-sales`,`p`,`Sales view: record a sale and the stock drops by itself`],[`/media/omni-purchase`,`p`,`Purchasing view: suppliers and orders`]],demo:`trigger`},{id:`billing`,ref:`U7`,name:`Billing app`,tag:`Bills, stock and GST for small shops`,short:`A shopkeeper adds items and gets a bill with discounts and GST worked out, ready to print.`,what:`A billing counter that runs fully in the browser. It keeps stock, takes discounts on one item or the whole bill, adds GST, saves every bill and prints it. There is nothing to install and no server to run.`,facts:[[`1 file`,`holds the whole app`],[`GST`,`worked out on every bill`],[`Dark mode`,`and a print-ready bill`]],stack:[`HTML`,`CSS`,`JavaScript`,`Bootstrap`,`LocalStorage`],kind:`Web Application course project`,role:`Web Application course at RV University`,repo:`https://github.com/TRGCODES/WEB-Based-Billing-Application`,media:[[`/media/bill-new`,`p`,`Making a bill, with GST added. The shop and items are made up`],[`/media/bill-history`,`p`,`Every saved bill can be found again and reprinted`],[`/media/bill-start`,`p`,`The start page`]]},{id:`city`,ref:`U6`,name:`Portfolio City`,tag:`My resume as a 3D world`,short:`My resume turned into a city you can drive through, with its own physics, live circuits and hand control.`,what:`Every building and robot here is modelled by a Python script in Blender, then drawn in the browser with Three.js. The rover has its own physics for grip, drifting, jumps and the loop, objects can be knocked over, and a webcam can replace the keyboard.`,facts:[[`120`,`physics steps every second`],[`1.6 MB`,`for every 3D model in the city`],[`3`,`linked circuit boards`]],stack:[`Three.js`,`JavaScript`,`Blender`,`Python`,`MediaPipe`,`Cloudflare Workers`,`D1`],kind:`Personal project`,role:`Personal project`,repo:`https://github.com/TRGCODES/portfolio-city`}],e3=[[`Robot kinematics simulator`,`Forward and inverse kinematics for a two-wheel robot and a two-joint arm, in Python and Pygame. Team of five.`],[`Image compression with SVD`,`Shrinks colour photos using singular value decomposition, in Python.`],[`Obstacle-avoiding robot`,`An Arduino robot that also senses flame and gas.`]],t3=[{t:`President, IUCEE Student Chapter`,w:`RV University`,d:`Leading the chapter and organising core team recruitment for 2026–27.`}],n3=[{t:`B.Tech, Computer Science and Engineering (AI and ML)`,w:`RV University, Bengaluru`,d:`Second year. Minor in Robotics and Industrial Automation.`}],r3={"Machine learning":[`Python`,`scikit-learn`,`Random Forest`,`YOLOv8`,`OpenCV`,`NumPy`,`AI`,`Machine learning`],"Robotics and hardware":[`ESP32`,`Arduino`,`Sensors`,`Motor control`,`ESP-NOW`,`Kinematics`,`Embedded systems`,`IoT`,`Robotics`,`3D printing`],Software:[`C++`,`JavaScript`,`MySQL`,`Firebase`,`Git`]},i3=[{t:`Intermediate Machine Learning`,by:`Kaggle`,d:`December 2026`,url:`https://www.kaggle.com/learn/certification/rishabhgotawat/intermediate-machine-learning`},{t:`Intro to Machine Learning`,by:`Kaggle`,d:`December 2026`,url:`https://www.kaggle.com/learn/certification/rishabhgotawat/intro-to-machine-learning`}],a3=`Oracle Cloud Infrastructure AI Foundations`,o3=[{id:`arrow`,x:-20,z:19,pad:[-20,30],w:15,d:12},{id:`gestro`,x:20,z:19,pad:[20,30],w:15,d:12},{id:`net`,x:-20,z:-7,pad:[-20,4],w:15,d:13},{id:`omni`,x:20,z:-7,pad:[20,4],w:16,d:12},{id:`orbit`,x:-20,z:-33,pad:[-20,-22],w:13,d:13},{id:`city`,x:20,z:-33,pad:[20,-22],w:15,d:11},{id:`billing`,x:60.4,z:-23.5,pad:[48,-23.5],w:10,d:11,side:-1},{id:`experience`,ref:`Q1`,name:`Experience tower`,x:0,z:-58,pad:[0,-48],w:11,d:11},{id:`skills`,ref:`RN1`,name:`Skills yard`,x:-27,z:-58,pad:[-27,-48],w:25,d:12},{id:`certs`,ref:`J1`,name:`Certificate hall`,x:27,z:-58,pad:[27,-48],w:19,d:9},{id:`contact`,ref:`ANT1`,name:`Contact station`,x:20,z:47,pad:[9,47],w:11,d:11},{id:`plaza`,ref:`SW1`,name:`Visitor plaza`,x:-21,z:47,pad:[-9,47],w:0,d:0},{id:`feedback`,ref:`FB1`,name:`Feedback corner`,x:46,z:46,pad:[46,36],w:13,d:8,flip:1},{id:`nvidia`,ref:`G1`,name:`NVIDIA`,x:60.4,z:20,pad:[48,20],w:11,d:14,side:-1,goal:1},{id:`anthropic`,ref:`G2`,name:`Anthropic`,x:-60.4,z:20,pad:[-48,20],w:11,d:14,side:1,goal:1},{id:`power`,ref:`PS1`,name:`Power and industry`,x:110,z:6,pad:[110,18],w:15,d:15,far:1},{id:`play`,ref:`S1`,name:`Playground and stunts`,x:-105,z:27,pad:[-106,14],w:50,d:11,far:1}].map(e=>{let t=E4.find(t=>t.id===e.id);return{...e,ref:e.ref||t.ref,name:e.name||t.name,tag:t?.tag}}),s3={nvidia:{sub:`A company I want to work for`,what:`NVIDIA builds the chips and tools that much of modern AI and robotics runs on, from training models to running them on small boards inside robots.`,fit:[`arrow`,`gestro`],why:`The work that points this way: robots that see and decide for themselves.`},anthropic:{sub:`A company I want to work for`,what:`Anthropic is an AI safety and research company. It makes the Claude models.`,fit:[`net`,`orbit`],why:`The work that points this way: models that have to be right when it matters, with honest test scores.`}},c3=[],l3=[{x:-9.6,z:22,k:`Leadership`,t:`President, IUCEE Student Chapter`,d:`RV University, 2026–27`},{x:9.8,z:-4,k:`GESTRO`,t:`Tilt a glove, drive a rover`,d:`ESP32, ESP-NOW and 3D printing`},{x:-9.8,z:-12,k:`NetSentinel`,t:`98.3% F1 score`,d:`on 88,172 simulated connections`},{x:9.8,z:-30,k:`Certified`,t:`Intermediate Machine Learning`,d:`Kaggle, December 2026`},{x:-9.8,z:-38,k:`Orbital Guardian`,t:`18,650 objects, one live globe`,d:`Close passes, crash risk and safe burns`},{x:30,z:.4,k:`Studying now`,t:`Oracle AI Foundations`,d:`after Intro and Intermediate ML`},{x:-101,z:17.5,k:`ARROW Lite`,t:`Finds people, drives itself home`,d:`YOLOv8 and A*, team of four`},{x:100.4,z:-6.5,k:`B.Tech, AI and ML`,t:`RV University, Bengaluru`,d:`Minor in Robotics and Automation`}],u3=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],d3={};function f3(e,t,n,r,i,a){if(d3[e])return d3[e];let o=a2(t),s=Math.ceil(n/.62)+1,c=Math.ceil(r/.62)+1,l=new Uint8Array(s*c),u=[],d=[],f=[],p=(e,t)=>e>1&&t>1&&e<s-2&&t<c-2&&!l[t*s+e],m=e=>e*.62-n/2,h=e=>e*.62-r/2,g=e=>Math.round((e+n/2)/.62),_=e=>Math.round((e+r/2)/.62);function v(e,t,n,r,i){let a=e.map(([e,t])=>[[e,t]]),c=[],d=e.map(e=>[...e]),f=t,g=5+(o()*9|0),_=0;for(;_<n;){g--<=0&&(f=f===t?(t+(o()<.5?1:7))%8:t,g=f===t?6+(o()*r|0):3+(o()*8|0),d.forEach((e,t)=>a[t].push([...e])));let[e,n]=u3[f],i=d.map(([t,r])=>[t+e,r+n]);if(!i.every(([t,r],i)=>p(t,r)&&(!(e&&n)||(p(d[i][0]+e,d[i][1])||b(d[i][0]+e,d[i][1]))&&(p(d[i][0],d[i][1]+n)||b(d[i][0],d[i][1]+n)))))break;i.forEach(([t,r],i)=>{c.push(r*s+t),e&&n&&c.push(d[i][1]*s+t),d[i]=[t,r]}),_++,y=new Set(c)}if(y=new Set,_<7)return!1;c.forEach(e=>l[e]=1),e.forEach(([e,t])=>l[t*s+e]=1);let v=o();return a.forEach((e,t)=>{e.push([...d[t]]),u.push({pts:e.map(([e,t])=>[m(e),h(t)]),w:i===`pair`?.2:i===`power`?.52:.24,rn:(v+t*.137)%1,kind:i})}),!0}let y=new Set,b=(e,t)=>y.has(t*s+e),x=(e,t,n,r)=>{for(let i=_(t-r/2);i<=_(t+r/2);i++)for(let t=g(e-n/2);t<=g(e+n/2);t++)t>=0&&i>=0&&t<s&&i<c&&(l[i*s+t]=1)};for(let e of i)x(e.x,e.z,e.w,e.d);for(let e of i)for(let[t,n,r]of[[0,1,0],[4,-1,0],[2,0,1],[6,0,-1]]){let i=n?e.d:e.w,a=Math.floor((i-2.4)/.62),c=0;for(;c<a;){let u=Math.min(a-c,3+(o()*6|0)),f=[];for(let t=0;t<u;t++){let a=-i/2+1.2+(c+t)*.62,o=e.x+(n?n*(e.w/2+.9):a),s=e.z+(r?r*(e.d/2+.9):a);f.push([g(o),_(s)])}c+=u+1,f.every(([e,t])=>p(e,t))&&(f.forEach(([e,t])=>d.push([m(e),h(t),n?1.05:.4,n?.4:1.05])),v(f,t,30+o()*75,22,`bus`)||f.forEach(([e,t])=>l[t*s+e]=1))}}let S=1;for(let e=0;e<n*r/26;e++){let e=(o()-.5)*(n-8),t=(o()-.5)*(r-8),i=o()<.3,s=o()<.5,c=i?4.6:2.6,l=i?3.8:1.7,u=s?l:c,m=s?c:l;if(a(e,t,Math.max(u,m)/2+.7))continue;let h=!0;for(let n=_(t-m/2)-1;h&&n<=_(t+m/2)+1;n++)for(let t=g(e-u/2)-1;t<=g(e+u/2)+1;t++)if(!p(t,n)){h=!1;break}if(h){if(x(e,t,u,m),i){for(let n=0;n<4;n++)for(let r of[-1,1]){let i=-1.55*.6*1.65+n*.62*1.65,a=s?i:r*1.95,o=s?r*1.95:i;d.push([e+a,t+o,s?.42:.95,s?.95:.42])}f.push({x:e,z:t,w:s?4:2.5,d:s?2.5:4,t:`U`+S++,dot:1});for(let n of[-1,1]){let r=[0,1,2,3].map(r=>{let i=(r-1.5)*.62;return s?[g(e+i),_(t+n*2.5)]:[g(e+n*2.5),_(t+i)]});r.every(([e,t])=>p(e,t))&&v(r,s?n>0?2:6:n>0?0:4,18+o()*46,14,`bus`)}}else{for(let n of[-1,1])d.push([e+(s?0:n*.82),t+(s?n*.82:0),s?1.05:.62,s?.62:1.05]);f.push({x:e,z:t,w:u,d:m,t:(o()<.5?`R`:`C`)+S++});for(let n of[-1,1]){let r=[s?[g(e),_(t+n*1.6)]:[g(e+n*1.6),_(t)]];p(...r[0])&&v(r,s?n>0?2:6:n>0?0:4,10+o()*30,8,o()<.2?`power`:`bus`)}}}}for(let e=0,t=0;e<900&&t<n/7;e++){let e=(o()-.5)*(n-24),i=(o()-.5)*(r-24),c=o()<.5;if(a(e,i,1))continue;let d=8+(o()*9|0),f=[],v=g(e),y=_(i),b=!0,x=(e,t)=>{let n=Math.max(Math.abs(e),Math.abs(t));for(let r=0;r<n;r++){v+=Math.sign(e),y+=Math.sign(t);for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)p(v+e,y+t)||(b=!1)}f.push([v,y])};f.push([v,y]);for(let e=0;b&&e<d;e++){let t=e%2?-5:5;c?x(t,0):x(0,t),c?x(0,2):x(2,0)}if(!b)continue;t++;let S=f.map(e=>e[0]),C=f.map(e=>e[1]);for(let e=Math.min(...C);e<=Math.max(...C);e++)for(let t=Math.min(...S);t<=Math.max(...S);t++)l[e*s+t]=1;u.push({pts:f.map(([e,t])=>[m(e),h(t)]),w:.24,rn:o(),kind:`wiggle`})}for(let e=0;e<n*5;e++){let e=3+(o()*(s-6)|0),t=3+(o()*(c-6)|0),n=o()*8|0,r=u3[(n+2)%8],i=o()<.5?2:1+(o()*5|0),a=Array.from({length:i},(n,i)=>[e+r[0]*i,t+r[1]*i]);a.every(([e,t])=>p(e,t))&&v(a,n,14+o()*60,16,i===2?`pair`:`bus`)}let C=[];for(let e=4;e<c;e+=5)for(let t=4+e%2*3;t<s;t+=6){let n=!0;for(let r=-1;n&&r<2;r++)for(let i=-1;i<2;i++)if(!p(t+r,e+i)){n=!1;break}n&&C.push([m(t),h(e)])}return d3[e]={nets:u,pads:d,silk:f,stitch:C}}function p3(e,t,n,r,i,a){let o=t=>{e.beginPath(),t.forEach(([t,n],a)=>a?e.lineTo(r(t),i(n)):e.moveTo(r(t),i(n))),e.stroke()};e.lineJoin=e.lineCap=`round`,e.strokeStyle=a.halo;for(let r of t.nets)e.lineWidth=(r.w*1.24+.3)*n,o(r.pts);e.fillStyle=a.halo;for(let[a,o,s,c]of t.pads)e.fillRect(r(a-s/2-.16),i(o-c/2-.16),(s+.32)*n,(c+.32)*n);e.strokeStyle=e.fillStyle=a.silk,e.lineWidth=.09*n,e.textAlign=`center`,e.textBaseline=`middle`;for(let a of t.silk)e.strokeRect(r(a.x-a.w/2),i(a.z-a.d/2),a.w*n,a.d*n),a.dot&&(e.beginPath(),e.arc(r(a.x-a.w/2+.45),i(a.z-a.d/2+.45),.16*n,0,7),e.fill(),e.font=`600 ${.95*n}px "Anybody Variable",sans-serif`,e.fillText(a.t,r(a.x),i(a.z)))}var m3=e=>e===2?Object.fromEntries(`mask,halo,trace,trace2,gold,hole,road,dash,silk,ridge,play1,play2,play3`.split(`,`).map(e=>[e,`#000`])):e?{mask:`rgb(0,150,20)`,halo:`rgb(0,150,0)`,trace:`rgb(0,74,70)`,trace2:`rgb(0,66,80)`,gold:`rgb(0,96,120)`,hole:`rgb(0,220,0)`,road:`rgb(0,205,0)`,dash:`rgb(0,170,0)`,silk:`rgb(0,190,0)`,ridge:`rgb(0,86,120)`,play1:`rgb(0,225,0)`,play2:`rgb(0,225,0)`,play3:`rgb(0,225,0)`}:{mask:`#1f4e80`,halo:`#143558`,trace:`#2f7fc4`,trace2:`#4aa3dc`,gold:`#f2b84b`,hole:`#0a1630`,road:`#565a60`,dash:`#fbfaf5`,silk:`#f5f3ff`,ridge:`#cf943f`,play1:`#2d7cb8`,play2:`#e0563f`,play3:`#f0b042`};function h3(e,t,n,r){let i=e/64,a=document.createElement(`canvas`);a.width=a.height=e;let o=a.getContext(`2d`),s=e=>(e+32)*i,c=m3(t);o.fillStyle=c.mask,o.fillRect(0,0,e,e),o.lineJoin=`round`,o.lineCap=`round`,p3(o,f3(`side`+n,n>0?21:33,62,62,n>0?[{x:0,z:0,w:21,d:21}]:[{x:0,z:21,w:50,d:11}],(e,t,r)=>n>0?Math.abs(Math.max(Math.abs(e)-15,Math.abs(t-1)-13))<4.5+r||Math.abs(t)<4+r&&e<0||Math.hypot(e,t)<11+r:t<6+r),i,s,s,c,t===2,(e,t,n)=>{o.fillStyle=c.gold,o.beginPath(),o.arc(s(e),s(t),n*i,0,7),o.fill(),o.fillStyle=c.hole,o.beginPath(),o.arc(s(e),s(t),n*.45*i,0,7),o.fill()});let l=(e,t,n,r)=>{o.setLineDash(r?r.map(e=>e*i):[]),o.lineCap=r?`butt`:`round`,o.strokeStyle=n,o.lineWidth=t*i,o.beginPath(),e.forEach(([e,t],n)=>n?o.lineTo(s(e),s(t)):o.moveTo(s(e),s(t))),o.stroke(),o.setLineDash([])},u=(e,t,n,r)=>{o.fillStyle=r,o.beginPath(),o.arc(s(e),s(t),n*i,0,7),o.fill()},d=(e,t,n,r,a=0,l=800)=>{o.save(),o.translate(s(t),s(n)),o.rotate(a),o.fillStyle=c.silk,o.textAlign=`center`,o.font=`${l} ${r*i}px "Anybody Variable",sans-serif`;let u=o.measureText(e).width;o.fillStyle=c.mask,o.fillRect(-u/2-.4*i,-r*i,u+.8*i,r*1.35*i),o.fillStyle=c.silk,o.fillText(e,0,0),o.restore()},f=e=>{l(e,8.1,c.gold),l(e,7.5,c.ridge)},p=e=>{l(e,7,c.road)};if(n>0){let e=[[-15,-12],[15,-12],[15,14],[-15,14],[-15,-12]],t=[[-34,0],[-15,0]];f(t),f(e),p(t),p(e),l(t,.2,c.dash,[1.6,2.2]),l(e,.2,c.dash,[1.6,2.2]),o.strokeStyle=c.gold,o.lineWidth=.3*i,o.beginPath(),o.arc(s(0),s(0),9.6*i,0,7),o.stroke(),o.fillStyle=c.gold,o.beginPath(),o.roundRect(s(-2.6),s(10),5.2*i,4*i,.7*i),o.fill(),o.fillStyle=c.ridge;for(let e=-1;e<2;e++)o.fillRect(s(e*1.5-.12),s(10.6),.24*i,2.8*i);d(`PS1 Power and industry`,0,-15.9,1.35,0,600),d(`230 V`,24,16.5,1.1,0,600)}else{let e=[[34,0],[-28,0]],t=w2.za-6,r=w2.zb-6,a=[[26,t],[0,t]],m=[[0,r],[-26,r]],h=[[28,-25],[-28,-25]],g=[[-26,0],[-26,-25]],_=[[27,0],[27,-25]];for(let t of[e,h,g,_,a,m])f(t);for(let t of[e,h,g,_,a,m])p(t);l(e,.2,c.dash,[1.6,2.2]),l(h,.2,c.dash,[1.6,2.2]);for(let[e,t,r]of[[`swing`,c.play1,5.6],[`tramp`,c.play3,5],[`merry`,c.play2,5.8],[`seesaw`,c.play1,5.1],[`slide`,c.play3,6]]){let[i,a]=e4[e];u(i-n,a-6,r,c.silk),u(i-n,a-6,r-.22,t)}o.fillStyle=c.gold,o.beginPath(),o.roundRect(s(1.4),s(6),5.2*i,4*i,.7*i),o.fill(),o.fillStyle=c.ridge;for(let e=-1;e<2;e++)o.fillRect(s(4+e*1.5-.12),s(6.6),.24*i,2.8*i);d(`S1 Playground and stunt park`,-13,6.6,1.25,0,600)}r&&(o.globalCompositeOperation=`multiply`,o.drawImage(r,0,0,e,e));let m=new gl(a);return t||(m.colorSpace=ut),m.anisotropy=16,m}async function g3(e,t,n,r,i,a){let o=[],s=e=>e>0?[110,18]:[x2+4,14],c=(e,t,n,r,i,a)=>Math.hypot(Math.max(n-e,0,e-i),Math.max(r-t,0,t-a))<4.2,l=(e,t)=>{let n=e-(e>0?110:x2),r=t-6,i=w2.za-6,a=w2.zb-6;return e>0?Math.abs(Math.max(Math.abs(n)-15,Math.abs(r-1)-13))<4.2||Math.abs(r)<4.2&&n<-14||Math.hypot(n,r)<10.6:c(n,r,-28,0,34,0)||c(n,r,-28,-25,28,-25)||c(n,r,-26,-25,-26,0)||c(n,r,27,-25,27,0)||c(n,r,0,i,26,i)||c(n,r,-26,a,0,a)},u=(e,t)=>l(e,t)||Object.values(e4).some(([n,r])=>Math.hypot(e-n,t-r)<6.4)||Math.abs(e-s(e)[0])<2.6&&Math.abs(t-s(e)[1])<2.2||[...S2,...C2].some(n=>e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1),d=b4();for(let[t,r]of[[110,`e`],[x2,`w`]]){let i=await a(`/img/ao_${r}.webp`).catch(()=>null),s=new gf({map:h3(n?1024:2048,0,t,i),roughness:1,metalness:1});s.roughnessMap=s.metalnessMap=h3(n?512:1024,1,t),Ty(s),o.push(...w4(e,f3(`side`+t),t,6,n,(e,t)=>[[.8,0],[-.8,0],[0,.8],[0,-.8],[.2,.2]].some(([n,r])=>u(e+n,t+r))));let c=new Y(new tf(64,64).rotateX(-Math.PI/2).translate(t,0,6),s);c.receiveShadow=!0,c.renderOrder=1,e.add(c);let l=new Y(new bl(64,2.4,64),d);l.position.set(t,-1.24,6),e.add(l)}let f=new ri;f.position.set(110,4.7,6),e.add(f);let p=new mf({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:py.uT,k:{value:1}},vertexShader:`varying vec3 p,n,v;void main(){p=position;n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying vec3 p,n,v;uniform float t,k;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),1.4),a=atan(p.z,p.x),w=sin(p.y*3.-t*7.+sin(a*3.+t*2.)*1.4)*.5+.5,s=pow(sin(a*5.+p.y*2.4+t*3.)*.5+.5,6.);vec3 c=mix(vec3(.06,.42,.95),vec3(.62,.9,1.15),w*f*.7+s*.5);gl_FragColor=vec4(c*f*(.4+.35*w+.45*s)*k,1.);
#include <colorspace_fragment>
}`}),m=new Y(new Sl(1.25,1.25,6.8,28,1,!0),p);f.add(m);let h=new Y(new af(1.9,28,18),p);f.add(h);let g=new gf({color:`#f0b042`,emissive:`#ff9a2e`,emissiveIntensity:.5,metalness:.8,roughness:.3}),_=[2.55,2.95,3.35].map((e,t)=>{let n=new Y(new of(e,.09,10,64),g);return f.add(n),n}),v=[[117.5,31],[123.5,31]],y=Array.from({length:3},(t,n)=>{let r=new co;r.setAttribute(`position`,new ya(new Float32Array(78),3));let i=[];for(let e=0;e<12;e++)i.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);r.setIndex(i);let a=new Y(r,new ms({color:n?`#8fd4ff`:`#eafaff`,transparent:!0,blending:2,depthWrite:!1,side:2}));return a.frustumCulled=!1,e.add(a),a}),b=0,x=new mf({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{t:py.uT},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform float t;void main(){float c=fract(u.x*3.-abs(u.y-.5)*1.5-t*1.8),a=smoothstep(.35,.5,c)*smoothstep(1.,.85,c),b=step(.44,abs(u.y-.5));gl_FragColor=vec4(mix(vec3(.05,.12,.3),vec3(.2,1.2,1.6),max(a,b)),1.);
#include <colorspace_fragment>
}`});for(let[t,n,r]of T2){let i=new Y(new tf(4.2,2.6).rotateX(-Math.PI/2),x);i.position.set(t,.03,n),r<0&&(i.rotation.y=Math.PI),e.add(i)}let S=new ri;S.position.set(E2.x,E2.y,E2.z),S.rotation.y=Math.PI/2,e.add(S);let C=new gf({color:`#ff8a3c`,emissive:`#ff5a1c`,emissiveIntensity:1.6,roughness:.4});S.add(new Y(new of(E2.r,.13,12,56),C));let w=new Y(new of(E2.r+.3,.05,8,56),C);return S.add(w),i.push([g,.5,1.6],[C,1.4,2.4]),r.push((e,t,n)=>{let r=n.x>40,i=n.x<-40;if(f.visible=n.x>-30,f.visible&&(_.forEach((e,n)=>e.rotation.set(t*(.9+n*.35),t*(.6-n*.5),n)),h.scale.setScalar(1+Math.sin(t*5)*.04)),r&&(b-=e)<0){b=.05+Math.random()*.05;let e=t%5<3.4;y.forEach((t,n)=>{if(t.visible=e&&Math.random()<(n?.7:.92),!t.visible)return;let r=t.geometry.attributes.position,i=n?.025:.055,a=0,o=0,s=0;for(let e=0;e<13;e++){let t=e/12,n=Math.sin(t*Math.PI);a+=(Math.random()-.5)*.9,o+=(Math.random()-.5)*.9,s+=(Math.random()-.5)*.9;let c=v[0][0]+(v[1][0]-v[0][0])*t+a*n*.3,l=5.5+n*.9+o*n,u=31+s*n;r.setXYZ(e*2,c,l-i,u-i),r.setXYZ(e*2+1,c,l+i,u+i)}r.needsUpdate=!0})}else r||y.forEach(e=>e.visible=!1);i&&(S.rotation.z=t*.7,w.scale.setScalar(1+.04*Math.sin(t*6)),C.emissiveIntensity=Math.max(C.emissiveIntensity,n.ringHit>0?5:0))}),o}var _3={nvidia:`#5f9600`,anthropic:`#cf5f3b`},v3=[32,6,-20,-46],y3=[-46,0,46],b3=[],x3=(e,t)=>Math.abs(t-6)<3.5&&Math.abs(e)>45&&Math.abs(e)<95||e>90&&Math.max(Math.abs(e-110)-15,Math.abs(t-7)-13)<3.5&&Math.max(Math.abs(e-110)-15,Math.abs(t-7)-13)>-3.5||e<-78&&t<10&&t>-23||v3.some(n=>Math.abs(t-n)<3.5&&Math.abs(e)<49.5)||y3.some(n=>Math.abs(e-n)<3.5&&t>-49.5&&t<(n?35.5:57))||Math.abs(e)<9&&Math.hypot(e,t-6)<8.4||Math.abs(e)<51&&t<37&&t>-51&&y3.some(n=>Math.abs(e-n)<4.6&&v3.some(r=>Math.hypot(e-n,t-r)<4.6)),S3=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e}),C3=[];function w3(e,t,n){let r=t===2,i=e/140,a=document.createElement(`canvas`);a.width=a.height=e;let o=a.getContext(`2d`),s=a2(7),c=e=>(e+70)*i,l=m3(t===2?2:+!!t);o.fillStyle=l.mask,o.fillRect(0,0,e,e),o.lineJoin=`round`,o.lineCap=`round`;let u=(e,t,n=.5)=>{o.fillStyle=l.gold,o.beginPath(),o.arc(c(e),c(t),n*i,0,7),o.fill(),o.fillStyle=l.hole,o.beginPath(),o.arc(c(e),c(t),n*.45*i,0,7),o.fill()};p3(o,f3(`main`,7,134,134,o3.filter(e=>!e.far&&e.w).map(e=>({x:e.x,z:e.z,w:e.w+(e.side?1.2:3),d:e.d+(e.side?1.2:3)})),(e,t,n)=>[[n,n],[-n,n],[n,-n],[-n,-n],[0,0]].some(([n,r])=>x3(e+n,t+r))||Math.abs(t)>61||Math.abs(Math.abs(e)-36)<6.5+n&&[19,-7,-33].some(e=>Math.abs(t-e)<8.5+n)||Math.abs(e+21)<9+n&&Math.abs(t-47)<7+n),i,c,c,l,r,u);let d=(e,t)=>{o.strokeStyle=t,o.lineWidth=e*i;for(let e of v3){let t=e===6?71:46;o.beginPath(),o.moveTo(c(-t),c(e)),o.lineTo(c(t),c(e)),o.stroke()}e>5&&(o.fillStyle=t,o.beginPath(),o.arc(c(0),c(6),(e/2+4.9)*i,0,7),o.fill());for(let e of y3)o.beginPath(),o.moveTo(c(e),c(-46)),o.lineTo(c(e),c(e?32:54)),o.stroke()};if(d(8.1,l.gold),d(7.5,l.ridge),d(7,l.road),!t)for(let e=0;e<9e3;e++){let e=(s()-.5)*104,t=(s()-.5)*110;x3(e,t)&&(o.fillStyle=s()<.5?`rgba(20,30,26,.045)`:`rgba(230,235,220,.035)`,o.beginPath(),o.ellipse(c(e),c(t),(.04+s()*.32)*i,(.03+s()*.1)*i,s()*3,0,7),o.fill())}o.lineCap=`butt`,o.setLineDash([]),o.strokeStyle=l.dash,o.lineWidth=.1*i;for(let e of v3)for(let t of[-3.1,3.1])for(let[n,r]of[[-41,-5],[5,41]])o.beginPath(),o.moveTo(c(n),c(e+t)),o.lineTo(c(r),c(e+t)),o.stroke();o.setLineDash([1.6*i,2.2*i]),d(.2,l.dash),o.setLineDash([]),o.strokeStyle=l.dash,o.lineWidth=.14*i,o.setLineDash([1.4*i,1.4*i]),o.beginPath(),o.arc(c(0),c(6),5.6*i,0,7),o.stroke(),o.setLineDash([]),o.fillStyle=l.gold,o.beginPath(),o.arc(c(0),c(6),3.1*i,0,7),o.fill();for(let e of v3)for(let t of y3)if(t||e!==6){o.fillStyle=l.road,o.beginPath(),o.arc(c(t),c(e),4.6*i,0,7),o.fill(),o.strokeStyle=l.gold,o.lineWidth=.4*i,o.beginPath(),o.arc(c(t),c(e),1.6*i,0,7),o.stroke(),o.fillStyle=l.dash;for(let[n,r]of[[6.4,0],[-6.4,0],[0,6.4],[0,-6.4]])if(x3(t+n,e+r))for(let a=-3;a<4;a++)n?o.fillRect(c(t+n-.7),c(e+a*.85-.22),1.4*i,.44*i):o.fillRect(c(t+a*.85-.22),c(e+r-.7),.44*i,1.4*i)}let f=(e,t=700)=>o.font=`${t} ${e*i}px "Anybody Variable", sans-serif`;for(let e of o3){if(e.far)continue;let n=e.side?1.2:3,r=(e.w||17)+n,a=(e.d||13)+n;o.strokeStyle=l.silk,o.lineWidth=.16*i,o.beginPath(),o.roundRect(c(e.x-r/2),c(e.z-a/2),r*i,a*i,.8*i),o.stroke();let[s,u]=e.pad;o.fillStyle=l.gold,o.beginPath(),o.roundRect(c(s-2.6),c(u-2),5.2*i,4*i,.7*i),o.fill(),o.fillStyle=l.ridge;for(let e=-1;e<2;e++)o.fillRect(c(s+e*1.5-.12),c(u-1.4),.24*i,2.8*i);if(o.fillStyle=l.silk,o.textAlign=`left`,o.textBaseline=`alphabetic`,e.side||e.flip){o.save(),e.flip?o.translate(c(e.x),c(e.z-a/2-.7)):o.translate(c(e.x+e.side*(r/2+1.9)),c(e.z)),o.rotate(e.flip?Math.PI:-e.side*Math.PI/2),o.textAlign=`center`,f(1.25,600);let n=`${e.ref} ${e.name}`,s=o.measureText(n).width;o.fillStyle=l.mask;{let t=s/2/i+.5,n=e.flip?e.x:e.x+e.side*(r/2+1.9),o=e.flip?e.z-a/2-.7:e.z;C3.push(e.flip?[n-t,o-1.5,n+t,o+1.5]:[n-1.5,o-t,n+1.5,o+t])}o.fillRect(-s/2-.4*i,-1.2*i,s+.8*i,1.6*i),e.goal&&!t&&(o.lineJoin=`round`,o.strokeStyle=`#fff`,o.lineWidth=.3*i,o.strokeText(n,0,0)),o.fillStyle=e.goal&&!t?_3[e.id]:l.silk,o.fillText(n,0,0),o.restore();continue}let d=e.z+a/2+1.7,p=e.x-r/2;f(1.35,800),o.fillText(e.ref,c(p),c(d));let m=o.measureText(e.ref+` `).width;f(1.35,500);let h=o.measureText(e.name).width;o.fillStyle=l.mask,o.fillRect(c(p-.3),c(d-1.35),m+h+.6*i,1.75*i),C3.push([p-.5,d-1.6,p+(m+h)/i+.6,d+.6]),o.fillStyle=l.silk,f(1.35,800),o.fillText(e.ref,c(p),c(d)),f(1.35,500),o.fillText(e.name,c(p)+m,c(d))}o.fillStyle=l.mask,o.fillRect(c(-62),c(63),124*i,4.4*i),o.fillStyle=l.silk,o.textAlign=`center`,f(3.1,800),o.fillText(`RISHABH GOTAWAT`,c(0),c(66.4)),f(1.2,500),o.fillText(`Robotics city, board rev 2026`,c(-52),c(66.4)),o.fillText(`Made in Bengaluru`,c(52),c(66.4));for(let e of[-64,64])for(let t of[-64,64])u(e,t,2.4);n&&(o.globalCompositeOperation=`multiply`,o.drawImage(n,0,0,e,e),o.globalCompositeOperation=`source-over`);let p=new gl(a);return t||(p.colorSpace=ut),p.anisotropy=16,p}async function T3(e,t,n){let{geo:r,meta:i}=t,a=[],s=[],c=by(),l=by(!1,!0),u=by(!0),d=[],f=await S3(`/img/ao.webp`).catch(()=>null);i.solids.forEach(([e,t,n,r])=>b3.push({x:e,z:t,hw:n,hd:r}));let p=new Y(new tf(140,140).rotateX(-Math.PI/2),new gf({map:w3(n?2048:4096,!1,f)})),m=w3(n?1024:2048,!0);p.material.roughnessMap=p.material.metalnessMap=m,p.material.roughness=p.material.metalness=1,Ty(p.material);let h=o3.filter(e=>e.pad).map(e=>[e.pad[0]-2.9,e.pad[1]-2.3,e.pad[0]+2.9,e.pad[1]+2.3]),g=(e,t,n)=>e.some(([e,r,i,a])=>t>e&&t<i&&n>r&&n<a),_=w4(e,f3(`main`),0,0,n,(e,t)=>((e,t,n)=>x3(e+n,t)||x3(e-n,t)||x3(e,t+n)||x3(e,t-n))(e,t,.8)||Math.abs(t)>62.4||g(C3,e,t)||g(h,e,t));p.receiveShadow=!0,p.renderOrder=1,e.add(p);let v=(e,t=c)=>{let n=new Y(r[e],t);return n.receiveShadow=!0,n},y=[];a.push(()=>{for(let[e,t,n,r,i,a]of y){let o=Math.hypot(i.x-Cy.x,i.z-Cy.z)-a*.8,s=o>Cy.far*(e.geometry===r?.92:1)?r:o>Cy.near*(e.geometry===n?1.2:1.4)||a>40&&Cy.near<30?n:t;e.geometry!==s&&(e.geometry=s)}});for(let t=0;t<33;t++)if(r[`s`+t]){let n=v(`s`+t),i=r[`s`+t],a=i.boundingSphere;n.castShadow=!0,e.add(n),y.push([n,i,Sy(i,.06),Sy(i,.2),a.center,a.radius])}let b=new ni;i.towers.forEach((t,i)=>{let a=new hc(n||Cy.near<30?Sy(r[`t`+i],.2):r[`t`+i],c,t.length);t.forEach(([e,t,n,r],i)=>{b.position.set(e,0,t),b.rotation.set(0,r*Math.PI/2,0),b.scale.setScalar(n),b.updateMatrix(),a.setMatrixAt(i,b.matrix)}),a.computeBoundingSphere(),a.castShadow=a.receiveShadow=!0,e.add(a)}),b.scale.setScalar(1),b.rotation.set(0,0,0);let x=new Y(new bl(140,2.4,140),b4());x.position.y=-1.24,e.add(x);let S=new Y(new bl(111,2.2,5),x.material);S.position.set(0,-1.3,72.4),e.add(S);let C=new hc(new bl(3,.1,4.6),new gf({color:`#f0b042`,roughness:.25,metalness:.9}),26);for(let e=0;e<26;e++)b.position.set(-52+e*4.16,-.16,72.5),b.updateMatrix(),C.setMatrixAt(e,b.matrix);e.add(C);let w=function(e){let t=2048,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#171d36`,r.fillRect(0,0,t,t);let i=0,a=0,o=0,s=[],c=[],l=[],u=[],d={"Machine learning":`#ff9a73`,"Robotics and hardware":`#f0c56c`,Software:`#c6d4ff`,Making:`#a4e8f5`,dark:`#f5f3ff`,nvidia:`#86d400`,anthropic:`#e8865f`},f={nvidia:`#0b0f0a`,anthropic:`#1f1512`},p=new ur,m=new G,h={};for(let[n,g,_,v,y,b,x,S,C]of e){let e=n+y+b+C,[w,T,E,D]=h[e]||=(()=>{let e=C===`dark`||f[C]?120:C===`tag`?64:130,s=Math.min(1020,Math.round(e*y/b));i+s>t&&(i=0,a+=o+6,o=0),o=Math.max(o,e),r.fillStyle=f[C]||(d[C]&&C!==`dark`&&C!==`tag`?`#1b2140`:`#171d36`),r.fillRect(i,a,s,e),r.fillStyle=d[C]||d.dark,r.textAlign=`center`,r.textBaseline=`middle`;let c=e*.6;do r.font=`700 ${c}px "Anybody Variable",sans-serif`,c-=2;while(r.measureText(n).width>s*.9);r.fillText(n,i+s/2,a+e*.53);let l=[i,a,s,e];return i+=s+6,l})(),O=s.length/3;p.set(S,x,0,`YXZ`);for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])m.set(e*y/2,n*b/2,0).applyEuler(p),s.push(g+m.x,_+m.y,v+m.z),m.set(0,0,1).applyEuler(p),l.push(m.x,m.y,m.z),c.push((w+(e+1)/2*E)/t,1-(T+(1-n)/2*D)/t);u.push(O,O+1,O+2,O,O+2,O+3)}let g=new co;g.setAttribute(`position`,new Sa(s,3)),g.setAttribute(`normal`,new Sa(l,3)),g.setAttribute(`uv`,new Sa(c,2)),g.setIndex(u);let _=new gl(n);return _.colorSpace=ut,_.anisotropy=16,new Y(g,new gf({map:_,emissiveMap:_,emissive:`#ffffff`,emissiveIntensity:.12,roughness:.5,side:2}))}(i.signs);w.receiveShadow=!0,e.add(w),d.push([w.material,.12,.75]);let T=document.createElement(`canvas`);T.width=T.height=64;{let e=T.getContext(`2d`),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(.4,`#777`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,64,64)}let E=new ms({color:`#ffb861`,transparent:!0,opacity:0,depthWrite:!1,blending:2,map:new gl(T)}),D=new hc(new tf(10,10).rotateX(-Math.PI/2),E,i.lamps.length);i.lamps.forEach(([e,t],n)=>{b.position.set(e,.05,t),b.updateMatrix(),D.setMatrixAt(n,b.matrix)}),D.frustumCulled=!1,e.add(D),d.push([E,0,.5,`opacity`]);let O=t=>{let n=o3.find(e=>e.id===t),r=new ri;return r.position.set(n.x,0,n.z),e.add(r),r},k=e=>new ms(e),A;for(let e of o3){let t={arrow:12,gestro:11,net:12,omni:7,billing:11,orbit:15,city:11,experience:23,skills:3,certs:7.5,contact:15,feedback:7,nvidia:13,anthropic:11,plaza:.6,power:10,play:5}[e.id];s.push({id:e.id,box:new ea(new G(e.x-(e.w||17)/2,0,e.z-(e.d||13)/2),new G(e.x+(e.w||17)/2,t,e.z+(e.d||13)/2))})}{let e=O(`arrow`),t=v(`radar`);t.position.set(-3.3,11.9,-1.6),e.add(t);let n=new Y(new Cl(5.5,17,28,1,!0).translate(0,-8.5,0).rotateX(-Math.PI/2+.62),k({color:`#ffd07a`,transparent:!0,opacity:.045,side:2,depthWrite:!1,blending:2}));t.add(n),a.push((e,n)=>{t.rotation.y=Math.sin(n*.4)*1.9})}{let e=O(`gestro`),t=[[-5.4,.8,1.2,.42],[-3.4,1.12,0,.1],[-1.1,1.28,0,.03],[1.2,1.16,0,-.05],[3.4,.94,0,-.15]].map(([t,n,r,i],a)=>{let o=new ri;o.position.set(t,a?4.8:2.95,r-1),o.rotation.z=i,o.scale.setScalar(n),e.add(o);let s=[];for(let e=0;e<3;e++){let t=v(`fing`+e);t.position.y=e?[0,2.3,2.05][e]:0,o.add(t),s.push(t),o=t}return s}),n=A={fingers:null,cur:[1,1,1,1,1]};a.push((e,r)=>t.forEach((t,i)=>{let a=n.fingers?n.fingers[i]:Z(1.15+Math.sin(r*.9-i*.6)*.9,0,1);n.cur[i]+=(a-n.cur[i])*(1-Math.exp(-7*e));let o=n.cur[i];t.forEach((e,t)=>e.rotation.x=(1-o)*[.85,1.1,.95][t])}))}{let e=O(`net`),t=Array.from({length:18},(t,n)=>{let r=n/18*6.283,i=v(`shutter`);return i.position.set(Math.sin(r)*6.35,0,Math.cos(r)*6.35),i.rotation.y=r,e.add(i),i}),n=new Td(.5,0),r=new gf({color:`#8ce9ff`,emissive:`#1fb0e8`,emissiveIntensity:1.2,roughness:.3}),i=new gf({color:`#ff6a4a`,emissive:`#e23a1a`,emissiveIntensity:1.6,roughness:.3}),o=Array.from({length:6},(t,a)=>{let o=new Y(n,a===2?i:r);return e.add(o),{m:o,a:a*1.05+.3,bad:a===2,o:a/6}});a.push((e,n)=>{let r=0,i=0;for(let e of o){let t=(n*.15+e.o)%1,a,o=5.2;e.bad?(a=t<.5?15-t*2*7.6:7.4+(t-.5)*2*10,o=3.2+(t>.5?Math.sin((t-.5)*6.28)*3:0),t>.26&&t<.7&&(r=1,i=e.a)):(a=15-t*13,o=5.4+Math.max(0,t-.35)*8),e.m.position.set(Math.sin(e.a)*a,o,Math.cos(e.a)*a),e.m.rotation.set(n,n*.7,0),e.m.scale.setScalar(Z(Math.min(t,1-t)*9,.01,1))}t.forEach((t,n)=>{let a=Math.abs((n/18*6.283-i+9.425)%6.283-3.1416),o=r&&a<.85?2.2:-1.5;t.position.y+=(o-t.position.y)*(1-Math.exp(-6*e))})})}{let e=O(`orbit`),t=new ri;t.position.y=11.4,e.add(t);let n=[0,1].map(e=>new gf({color:e?`#8fe6ff`:`#f0b042`,emissive:`#1fb0e8`,emissiveIntensity:1,roughness:.4})),r=[.5,-.45].map((e,r)=>{let i=new ri;i.rotation.set(r*.3,0,e),t.add(i),i.add(new Y(new of(5.4,.045,8,120).rotateX(Math.PI/2),n[r]));let a=v(`sat`);return a.scale.setScalar(.85),i.add(a),a}),i=new G,o=new G,s=new q(`#1fb0e8`),c=new q(`#ff3a1a`);a.push((e,t)=>{[[.5,0],[-.38,2]].forEach(([e,n],i)=>{let a=t*e+n;r[i].position.set(Math.cos(a)*5.4,0,Math.sin(a)*5.4),r[i].rotation.set(0,-a,0)}),r[0].getWorldPosition(i),r[1].getWorldPosition(o);for(let e of n)e.emissive.lerpColors(c,s,Z((i.distanceTo(o)-2.4)/4,0,1)),e.color.copy(e.emissive)})}{let e=O(`city`),t=[new gf({color:`#ffc36b`,emissive:`#ffa63a`,emissiveIntensity:1.2}),new gf({color:`#e2572b`,emissive:`#f0553a`,emissiveIntensity:.9})],n=new bl(.22,1,.1),r=[-1,1].map((r,i)=>Array.from({length:9},(a,o)=>{let s=new Y(n,t[i]);return s.position.set(r*4-1.24+o*.31,i?6.25:5.45,i?1.7:1.42),e.add(s),s})),i=new Y(new of(.78,.09,8,32).rotateY(Math.PI/2),t[0]);e.add(i),a.push((e,t)=>{let n=t*.45%2,a=n<1?0:1;r.forEach((n,r)=>n.forEach((n,i)=>{let o=r===a?.3+1.25*Math.abs(Math.sin(t*8+i*1.7)*Math.sin(t*3.1+i)):.16;n.scale.y+=(o-n.scale.y)*(1-Math.exp(-16*e))}));let o=Z((a?2-n:n)*1.4-.2,0,1);i.position.set(-1.6+o*o*(3-2*o)*3.1,6.6,-1)})}{let e=O(`certs`),t=new gf({color:`#f0b042`,roughness:.28,metalness:.9}),n=new gf({color:`#8d9ca1`,roughness:.4,metalness:.7});[-5.2,0,5.2].forEach((r,i)=>{let o=i3[i],s=new ri;s.position.set(r,3.4,0),e.add(s);let c=new Y(new bl(3.5,2.5,.14),o?t:n);s.add(c);let l=document.createElement(`canvas`);l.width=512,l.height=358;let u=l.getContext(`2d`);u.fillStyle=`#fbf8ef`,u.fillRect(0,0,512,358),u.strokeStyle=`#f0b042`,u.lineWidth=6,u.strokeRect(16,16,480,326),u.fillStyle=`#171d36`,u.textAlign=`center`;let d=o?[...o.t.replace(/ Machine/,`|Machine`).split(`|`),o.by]:[`Next one`,`in progress`];d.forEach((e,t)=>{let n=t===d.length-1?34:52;do u.font=`${t===d.length-1?500:700} ${n}px "Anybody Variable",sans-serif`,n-=2;while(u.measureText(e).width>440);u.fillText(e,256,179+(t-(d.length-1)/2)*74+14)});let f=new gl(l);f.colorSpace=ut,f.anisotropy=4;let p=new gf({map:f,roughness:.5});for(let e of[1,-1]){let t=new Y(new tf(3.2,2.24),p);t.position.z=.08*e,e<0&&(t.rotation.y=Math.PI),s.add(t)}a.push((e,t)=>{s.rotation.y=Math.sin(t*.6+i)*.45,s.position.y=3.4+Math.sin(t*.9+i*2)*.07})})}{let e=O(`nvidia`);e.rotation.y=-Math.PI/2;let t=new xu;t.moveTo(.3,-.12),t.quadraticCurveTo(.9,-.42,1.36,-.12),t.lineTo(1.4,.2),t.quadraticCurveTo(.9,.1,.3,.14);let n=new rf(t,6),r=new er,i=new hc(n,new gf({color:`#8f9ab8`,metalness:.5,roughness:.4,side:2}),27),o=[2.75,6.2,9.65];i.frustumCulled=!1,e.add(i);let s=new er;a.push((e,t,n)=>{if(!(Math.hypot(n.x-60,n.z-20)>95)){for(let e=0;e<3;e++)for(let n=0;n<9;n++)r.makeRotationZ(-t*(2.6+e*.5)-n*.698),s.makeTranslation(-2.2,o[e],3.74).multiply(r),i.setMatrixAt(e*9+n,s);i.instanceMatrix.needsUpdate=!0}})}{let e=O(`billing`);e.rotation.y=-Math.PI/2;let t=new Y(new bl(3.5,.07,.05),new gf({color:`#ff5a3c`,emissive:`#ff3a1a`,emissiveIntensity:2}));t.position.set(0,7,-.62),e.add(t),a.push((e,n)=>{t.position.y=9.1+Math.sin(n*1.3)*1.9})}{let e=O(`contact`),t=v(`dish`);t.position.y=14.6,t.scale.setScalar(.95),e.add(t),a.push((e,n)=>{t.rotation.y=Math.sin(n*.25)*2.6});for(let t=0;t<3;t++){let n=new Y(new of(1,.03,6,56).rotateX(Math.PI/2),k({color:`#ffb23e`,transparent:!0,depthWrite:!1}));n.position.y=15.4,e.add(n),a.push((e,r)=>{let i=(r*.35+t/3)%1;n.scale.setScalar(1+i*7),n.material.opacity=(1-i)*.7})}}{let t=new Y(new af(.3,14,10),k({color:`#ff5a3a`}));t.position.set(0,24.6,-58),e.add(t),a.push((e,n)=>t.scale.setScalar(.7+.5*Math.max(0,Math.sin(n*3))))}{let t=new ri;t.position.set(9.4,0,38.4),t.rotation.y=-.42,t.scale.setScalar(.72),e.add(t),b3.push({x:9.4,z:38.4,hw:2.4,hd:1.1});let n=new Uint8Array(640).fill(128),r=new oc(n,160,1);r.magFilter=r.minFilter=o,r.wrapS=En,r.needsUpdate=!0;let i=new gf({color:`#1d2544`,roughness:.45,metalness:.4}),s=new gf({color:`#f0b042`,roughness:.3,metalness:.8}),c=(e,n,r,i,a,o,s)=>{let c=new Y(new bl(e,n,r),s);c.position.set(i,a,o),c.castShadow=c.receiveShadow=!0,t.add(c)};c(6.6,3.7,.5,0,4.35,-.3,i),c(6.9,.16,.62,0,6.24,-.3,s),c(.36,2.6,.36,-2.4,1.3,-.3,i),c(.36,2.6,.36,2.4,1.3,-.3,i),c(6.4,.3,1.7,0,.15,-.3,i);let l=document.createElement(`canvas`);l.width=1024,l.height=560;let u=l.getContext(`2d`);u.fillStyle=`#000`,u.fillRect(0,0,1024,560),u.fillStyle=`#fff`,u.font=`700 40px "Anybody Variable",sans-serif`,u.fillText(`Your drive, live`,40,64),u.font=`600 30px "Instrument Sans Variable",sans-serif`,[[`Speed`,206],[`Steering`,358],[`City pulse`,504]].forEach(([e,t])=>u.fillText(e,40,t+10));let d=new gl(l);d.anisotropy=4;let f={d:{value:r},l:{value:d},o:{value:0},k:py.uLit},p=new Y(new tf(6.2,3.39),new mf({uniforms:f,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform sampler2D d,l;uniform float o,k;float ln(float y,float c,float h,int ch){float x=clamp((u.x-.24)/.72,0.,1.)*.985+o,e=.0063;vec4 a=texture2D(d,vec2(x,.5)),b=texture2D(d,vec2(x+e,.5));float v=ch==0?a.r:ch==1?a.g:a.b,w=ch==0?b.r:ch==1?b.g:b.b,s=(w-v)*h/e,q=abs(y-c-(v-.5)*h)/sqrt(1.+s*s*.3);return smoothstep(.011,.004,q)+.35*exp(-q*46.);}
void main(){vec2 g=abs(fract(u*vec2(16.,9.))-.5);float gr=smoothstep(.47,.5,max(g.x,g.y));vec3 c=vec3(.012,.02,.07)+vec3(.03,.06,.16)*gr;float m=step(.24,u.x)*step(u.x,.96);c+=m*(vec3(.12,.85,1.1)*ln(u.y,.63,.2,0)+vec3(1.,.62,.16)*ln(u.y,.36,.16,1)+vec3(1.,.3,.16)*ln(u.y,.1,.14,2));c=mix(c,vec3(.9,.95,.86),texture2D(l,u).r*.9);gl_FragColor=vec4(c*1.25,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));p.position.set(0,4.35,-.03),t.add(p);let m=0,h=0,g=0;a.push((e,t,i)=>{if((h+=e)<.033)return;let a=Math.min(4,h/.033|0);h-=a*.033;let o=Z(Math.atan2(Math.sin(i.h-g),Math.cos(i.h-g))/(a*.033)/3,-1,1);g=i.h;let s=py.uBeat.value,c=s.w>0?Math.exp(-((s.z-9)**2)/14)*Math.sin((s.z-9)*1.1+1.2):0;for(let e=0;e<a;e++)n.set([Z(20+Math.abs(i.v)*13,0,255),128+o*110,128+c*125+Math.sin(t*2)*3,255],m*4),m=(m+1)%160;f.o.value=m/160+.004,r.needsUpdate=!0})}{let t=new ri;t.position.set(0,5.4,6),t.scale.setScalar(1.12),e.add(t);let n=new gl(await S3(`/img/me.webp`).then(e=>{let t=document.createElement(`canvas`);return t.width=t.height=512,t.getContext(`2d`).drawImage(e,0,0,512,512),t}).catch(()=>document.createElement(`canvas`)));n.colorSpace=ut,n.anisotropy=16;let r=new ms({map:n,color:`#f2f2f2`,toneMapped:!1}),i=new gf({color:`#f0b042`,roughness:.26,metalness:.9}),o=new gf({color:`#1a2140`,roughness:.45,metalness:.3}),s=new gf({color:`#8df0ff`,emissive:`#25c4ff`,emissiveIntensity:1.1}),c=new ri;t.add(c);let l=(e,t)=>{let n=new Y(e,t);return n.castShadow=!1,c.add(n),n};l(new Sl(2.62,2.62,.34,64).rotateX(Math.PI/2),o),l(new of(2.52,.13,12,80),i).position.z=.17,l(new of(2.52,.13,12,80),i).position.z=-.17,l(new of(2.36,.035,8,80),s).position.z=.25,l(new of(2.36,.035,8,80),s).position.z=-.25;for(let e of[1,-1]){let t=l(new xl(2.36,64),r);t.position.z=.23*e,e<0&&(t.rotation.y=Math.PI)}let u=new hc(new bl(.2,.42,.16),i,28);for(let e=0;e<28;e++){let t=e/28*6.2832;b.position.set(Math.sin(t)*2.8,Math.cos(t)*2.8,0),b.rotation.set(0,0,-t),b.updateMatrix(),u.setMatrixAt(e,b.matrix)}b.rotation.set(0,0,0),c.add(u);let f=[3.45,3.8].map((e,n)=>{let r=new ri;r.add(new Y(new of(e,.04,8,90,n?4.6:5.4),n?i:s));let a=new hc(new bl(.24,.24,.24),n?s:i,3);for(let t=0;t<3;t++)b.position.set(Math.cos(t*1.7+.4)*e,Math.sin(t*1.7+.4)*e,0),b.updateMatrix(),a.setMatrixAt(t,b.matrix);return r.add(a),t.add(r),r}),p=new Y(new Sl(2.2,.5,3.2,36,1,!0),new mf({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:py.uT,k:py.uLit},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform float t,k;void main(){float l=.6+.4*sin(u.y*46.-t*5.);gl_FragColor=vec4(vec3(.1,.9,.5)*pow(max(0.,1.-u.y),1.4)*l*.42*k,1.);}`}));p.position.set(0,2.75,6),e.add(p),d.push([s,1,2]);let m=0;a.push((e,n,r)=>{let i=r.x,a=r.z-6,o=Math.hypot(i,a)<60?Math.atan2(i,a):Math.sin(n*.4)*.7;m+=Math.atan2(Math.sin(o-m),Math.cos(o-m))*(1-Math.exp(-1.7*e)),t.position.y=5.4+Math.sin(n*1.1)*.16,c.rotation.set(Math.sin(n*.8)*.04,m,Math.sin(n*.6)*.03),f[0].rotation.set(.35,m+.25,n*.5),f[1].rotation.set(-.3,m-.2,-n*.36)})}_.push(...await g3(e,v,n,a,d,S3));let j=i.rotors.map(([t,n,r,i])=>{let a=v(`rotor`);return a.position.set(t,n,r),a.scale.setScalar(i),e.add(a),a});return a.push((e,t)=>j.forEach((n,r)=>{n.rotation.z-=e*(1.5+r*.25+Math.sin(t*.3+r)*.4)})),{spots:_,showScores:function(e,t,n,r){let i=1024,a=document.createElement(`canvas`);a.width=2048,a.height=2e3;let o=a.getContext(`2d`),s=new gl(a);s.colorSpace=ut,s.anisotropy=8;let c=`"Anybody Variable",sans-serif`,l=(e,t,n,r,i,a,s)=>{do o.font=`${r} ${n}px ${c}`,n-=2;while(o.measureText(e).width>t&&n>20);o.fillStyle=s,o.fillText(e,a,i)},u=(e,t)=>{let n=e%2*i,r=(e>>1)*400,a=o.createLinearGradient(n,r,n+i,r+400);a.addColorStop(0,`#141d45`),a.addColorStop(1,`#23317a`),o.fillStyle=a,o.fillRect(n,r,i,400),o.fillStyle=`rgba(141,240,255,.07)`;for(let e=0;e<12;e++)o.fillRect(n,r+e*34,i,2);return o.fillStyle=t,o.fillRect(n+48,r+52,12,296),o.textAlign=`left`,o.textBaseline=`alphabetic`,[n+92,r]};t.forEach((e,t)=>{let[n,r]=u(t,[`#ffb547`,`#5fe6ff`,`#ff6b4f`][t%3]);l(e.k,880,44,650,r+104,n,`#8df0ff`);let i=e.t.split(` `),a=e.t,s=``;if(o.font=`800 92px ${c}`,o.measureText(e.t).width>1100){let e=Math.ceil(i.length/2);a=i.slice(0,e).join(` `),s=i.slice(e).join(` `)}s?(l(a,880,84,800,r+194,n,`#ffffff`),l(s,880,84,800,r+278,n,`#ffffff`)):l(a,880,104,800,r+236,n,`#ffffff`),l(e.d,880,42,550,r+344,n,`#c9d1f5`)});let d=e=>{let n=t.length,[r,i]=u(n,`#ffb547`);l(`Fastest rescues`,880,50,700,i+92,r,`#8df0ff`),o.font=`650 46px ${c}`,e.length||l(`No times yet. Be the first.`,880,62,750,i+226,r,`#fff`),e.slice(0,5).forEach((e,t)=>{let n=i+152+t*53;o.font=`700 42px ${c}`,o.fillStyle=t?`#e6eaff`:`#ffb547`,o.textAlign=`left`,o.fillText(`${t+1}  ${e.tag}`,r,n,640),o.textAlign=`right`,o.fillText((e.ms/1e3).toFixed(1)+` s`,r+880,n),o.textAlign=`left`}),s.needsUpdate=!0};d([]);let f=[...t,{x:-8.8,z:37.4}],p=f.length,m=new hc(new bl(4.78,2.0378125000000002,.16),new gf({color:`#f0b042`,roughness:.28,metalness:.85}),p),h=new ms({color:`#5fe6ff`,transparent:!0,opacity:.55,blending:2,depthWrite:!1}),g=new hc(new Cl(.2,.95,14,1,!0).rotateX(Math.PI),h,p*2),_=new hc(new Sl(.24,.17,.34,16),new gf({color:`#262d47`,roughness:.4,metalness:.5}),p*2),v=new ms({map:s,color:`#ffffff`});for(let t of[m,g,_])t.frustumCulled=!1,e.add(t);let y=f.map((t,n)=>{let r=new tf(4.5,1.7578125),i=r.attributes.uv;for(let e=0;e<4;e++)i.setXY(e,(n%2+i.getX(e))/2,1-((n>>1)+1-i.getY(e))/5);let a=new Y(r,v),o=new Y(r,v);a.position.z=.1,o.position.z=-.1,o.rotation.y=Math.PI;let s=new ri;return s.add(a,o),e.add(s),{o:s,b:t,ry:0}}),b=new ni,x=new er;return n.push((e,t,n)=>{y.forEach(({o:r,b:i},a)=>{let o=y[a],s=n.x-i.x,c=n.z-i.z,l=Math.hypot(s,c)<48?Math.atan2(s,c):Math.sin(t*.3+a)*.5,u=Math.atan2(Math.sin(l-o.ry),Math.cos(l-o.ry));o.ry+=u*(1-Math.exp(-1.6*e)),r.position.set(i.x,(i.y||4.5)+Math.sin(t*.9+a*1.7)*.18,i.z),r.rotation.set(Math.sin(t*.7+a)*.025,o.ry,Math.sin(t*.8+a*2)*.02-Z(u,-1,1)*.08,`YXZ`),r.updateMatrix(),m.setMatrixAt(a,r.matrix);for(let e of[0,1])b.rotation.set(0,0,0),b.scale.set(1,1,1),b.position.set((e-.5)*4.5*.72,-1.17890625,0),b.updateMatrix(),_.setMatrixAt(a*2+e,x.multiplyMatrices(r.matrix,b.matrix)),b.position.y-=.6,b.scale.set(1,.8+.25*Math.sin(t*23+a*3+e),1),b.updateMatrix(),g.setMatrixAt(a*2+e,x.multiplyMatrices(r.matrix,b.matrix))}),m.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=_.instanceMatrix.needsUpdate=!0}),d}(e,l3,a,d),tick:a,hit:s,night:d,hand:A,mat:c,matS:l,matT:u,glow:hy}}var E3={cone:{e:[.21,.28,.21],m:.5,r:.3},box:{e:[.38,.31,.38],m:1,r:.42},barrel:{e:[.33,.48,.33],m:1.6,r:.4},ball:{e:[.7,.7,.7],m:.6,r:.7,round:1}},e6=[`#f0553a`,`#3f7fd0`,`#f0b042`,`#38c6c0`].map(e=>new q(e));function t6(e,t,n,r,i,a,o=!1){let s=n*r,c=new Float32Array(s).fill(1/0),l=new Int32Array(s).fill(-1),u=new Uint8Array(s),d=[],f=[],p=e=>Math.hypot(e%n-a%n,(e/n|0)-(a/n|0)),m=(e,t)=>{d.push([e,t]);let n=d.length-1;for(;n;){let e=n-1>>1;if(d[e][0]<=d[n][0])break;[d[e],d[n]]=[d[n],d[e]],n=e}},h=()=>{let e=d[0],t=d.pop();if(d.length){d[0]=t;let e=0;for(;;){let t=2*e+1;if(t>=d.length||(t+1<d.length&&d[t+1][0]<d[t][0]&&t++,d[e][0]<=d[t][0]))break;[d[t],d[e]]=[d[e],d[t]],e=t}}return e};for(c[i]=0,m(p(i),i);d.length;){let i=h()[1];if(u[i])continue;if(u[i]=1,f.push(i),i===a){let e=[];for(let t=a;t>=0;t=l[t])e.push(t);return{path:e.reverse(),order:f}}let s=i%n,d=i/n|0;for(let a=-1;a<2;a++)for(let f=-1;f<2;f++){if(!a&&!f)continue;let h=s+a,g=d+f;if(h<0||g<0||h>=n||g>=r)continue;let _=g*n+h;if(e[_]||u[_]||a&&f&&(e[d*n+h]||e[g*n+s]))continue;let v=c[i]+Math.hypot(a,f)*(t?t[_]:1);v<c[_]&&(c[_]=v,l[_]=i,m((o?0:v)+p(_),_))}}return{path:null,order:f}}function n6(e,t,n,r,i=1){let a=Math.min(Math.hypot(e,t),(n+r)*.999),o=Math.hypot(e,t)||1;e*=a/o,t*=a/o;let s=Math.max(-1,Math.min(1,(a*a-n*n-r*r)/(2*n*r))),c=i*Math.acos(s);return[Math.atan2(t,e)-Math.atan2(r*Math.sin(c),n+r*Math.cos(c)),c]}function r6(e,t,n=25,r=4,i=Math.random){let a=e[0].length,o=(e,t)=>{let n=e+t;return n?1-(e/n)**2-(t/n)**2:0},s=(n,r)=>{let c=n.reduce((e,n)=>e+t[n],0);if(!r||!c||c===n.length||n.length<4)return c/n.length;let l=null;for(let r=0;r<10;r++){let r=i()*a|0,s=e[n[i()*n.length|0]][r],c=0,u=0,d=0,f=0;for(let i of n)e[i][r]<=s?t[i]?c++:u++:t[i]?d++:f++;if(!(c+u)||!(d+f))continue;let p=((c+u)*o(c,u)+(d+f)*o(d,f))/n.length;(!l||p<l.g)&&(l={g:p,f:r,v:s})}return l?{f:l.f,v:l.v,l:s(n.filter(t=>e[t][l.f]<=l.v),r-1),r:s(n.filter(t=>e[t][l.f]>l.v),r-1)}:c/n.length},c=Array.from({length:n},()=>s(e.map(()=>i()*e.length|0),r));return e=>{let t=0;for(let n of c){for(;typeof n==`object`;)n=e[n.f]<=n.v?n.l:n.r;t+=n}return t/n}}function i6(e,t){let n=(t,n)=>t+e()*(n-t),r=e()*3|0;return t?(r===0?[n(40,160),n(42,99),1+(e()*2|0),n(0,4)]:r===1?[n(10,50),n(30,95),5+(e()*40|0),n(0,2)]:[n(8,30),n(24,70),1,n(.2,4)]).map(e=>+e.toFixed(1)):(r?[n(1,26),n(0,26),1+(e()*4|0),n(1,60)]:[n(20,80),n(8,58),1+(e()*7|0),n(.4,12)]).map(e=>+e.toFixed(1))}function a6(e,t=.75){let n=(n,r)=>Math.hypot(e[n].x-e[r].x,(e[n].y-e[r].y)*t,e[n].z-e[r].z||0),r=(n,r,i)=>{let a=[e[n].x-e[r].x,(e[n].y-e[r].y)*t,e[n].z-e[r].z||0],o=[e[i].x-e[r].x,(e[i].y-e[r].y)*t,e[i].z-e[r].z||0];return(a[0]*o[0]+a[1]*o[1]+a[2]*o[2])/(Math.hypot(...a)*Math.hypot(...o)||1e-6)},i=n(0,9)||1e-6,a=[[8,6,5],[12,10,9],[16,14,13],[20,18,17]].map(([e,t,i])=>Math.max(0,Math.min(1,(n(e,0)/n(t,0)-.92)/.3*.6+Math.max(0,-r(i,t,e))*.4)));a.unshift(Math.max(0,Math.min(1,(n(4,9)/i-.5)/.42*.7+Math.max(0,-r(2,3,4)-.5)*.6)));let o=a.filter((e,t)=>e>(t?.5:.62)).length,s=e[5].x-e[0].x,c=(e[5].y-e[0].y)*t,l=e[17].x-e[0].x,u=(e[17].y-e[0].y)*t,d=(s*u-c*l)/(Math.hypot(s,c)*Math.hypot(l,u)||1e-6)*1.6,f=(e[9].x+e[13].x)/2,p=(e[9].y+e[13].y)/2;return{fingers:a,count:o,facing:Math.max(-1,Math.min(1,d)),angle:Math.atan2(e[0].x-f,(e[0].y-p)*t)}}function o6(e=1.3,t=7){let n=null,r=0,i=(e,t)=>1/(1+1/(2*Math.PI*e*t));return(a,o)=>n===null||o>.19?(r=0,n=a):(r+=((a-n)/o-r)*i(1,o),n+=(a-n)*i(e+t*Math.abs(r),o))}var{sin:Q,cos:s6,PI:c6,max:l6,min:u6,abs:d6,hypot:f6,atan2:p6}=Math,m6=G,h6=er;new q(`#f0553a`);var g6=[`#f0553a`,`#f0b042`,`#4a86d8`,`#38c6c0`].map(e=>new q(e)),_6=e=>e*e*(3-2*e),v6=(e,t)=>p6(Q(t-e),s6(t-e)),y6=.0295,b6=e=>new gf({side:2,...e});async function x6(){let e=new ri,t=new ri,n=new ri,r=n2(new ri);t.position.y=.9,n.position.y=-.9,t.add(n),e.add(t),n.add(r);let i=b6({color:`#e02c2c`,emissive:`#ff1e12`,emissiveIntensity:.35,roughness:.35}),a={shell:b6({color:`#141926`,roughness:.24,metalness:.5}),base:b6({color:`#1b1e23`,roughness:.6}),visor:i,laser:b6({color:`#3b4a8c`,roughness:.5}),wheelL:b6({color:`#d9d4c4`,roughness:.7}),wheelR:b6({color:`#d9d4c4`,roughness:.7})},o=[],s=[];try{let e=await(await fetch(`/gestro.bin`)).arrayBuffer(),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),c=4+t;for(let t of i){let i=new Int16Array(e,c+t.off,t.v*3),l=new Uint16Array(e,c+t.off+t.v*6,t.i),u=t.name.startsWith(`wheel`),d=u?t.name===`wheelL`?-37:37:0,f=u?16:0,p=new Float32Array(t.v*3);for(let e=0;e<t.v;e++)p[e*3]=(i[e*3]/200-d)*y6,p[e*3+1]=(i[e*3+2]/200-f)*y6,p[e*3+2]=-i[e*3+1]/200*y6;let m=new co;m.setAttribute(`position`,new ya(p,3)),m.setIndex(new ya(l,1)),m=_2(m,.6);let h=new Y(m,a[t.name]);if(s.push({name:t.name,geo:m,mat:a[t.name],cx:d*y6,cz:f*y6}),u){let e=n2(new ri);e.position.set(d*y6,f*y6,0),t2(e,h),n.add(e),o.push(e)}else t2(r,h)}}catch{e2(r,1.6,1.7,a.shell,0,.3),Ey(r,2.2,.5,.3,i,0,1.2,-1.45)}let c=new tm(`#ffe2ae`,0,30,.5,.6,1.2);c.position.set(0,1.45,-1.5),c.target.position.set(0,0,-12),e.add(c,c.target);let l=new Y(new rf(new xu([[0,.62],[.62,-.3],[0,-.02],[-.62,-.3]].map(e=>new W(...e)))).rotateX(-Math.PI/2),new ms({color:`#e8321f`}));l.position.set(0,.07,-8.8),l.scale.setScalar(1.5);let u=new ri;u.rotation.order=`YXZ`,u.add(l),e.add(u);let d=new Y(new tf(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new ms({color:`#5fe6ff`,transparent:!0,opacity:.55,depthWrite:!1}));d.position.set(0,.065,-2.1),d.visible=!1,u.add(d);let f=new Y(new of(1.6,.035,8,72).rotateX(Math.PI/2),b6({color:`#d98a4e`,roughness:.28,metalness:.85})),p=f.material;f.position.y=.74,r.add(f);for(let[e,t,n]of[[1.6,.028,.5],[1.6,.028,1.6]]){let i=new Y(new of(e,t,8,64).rotateX(Math.PI/2),p);i.position.y=n,r.add(i)}for(let e of[-1,1]){for(let[t,n]of[[.94,.05],[1.07,.05],[1.2,.05]]){let i=new Y(new of(1.6,n,6,12,.62).rotateX(Math.PI/2).rotateY(e>0?.31:Math.PI+.31),p);i.position.y=t,r.add(i)}let t=new Y(new af(.12,14,10).scale(1,1,.5),new ms({color:`#5fe6ff`}));t.position.set(e*.34,1.36,-1.56),r.add(t)}let m=b6({color:`#5b3a22`,roughness:.5,metalness:.6}),h=new ms({color:`#7df0ff`}),g=[-2,-1,0,1,2].map(e=>{let t=e*.13,n=new Y(new af(.075,12,8),m);return n.position.set(Math.sin(t)*1.6,1.4,Math.cos(t)*1.6),r.add(n),n}),_=new Y(new af(.085,12,8),new ms({color:`#5fe6ff`}));_.position.set(0,1.72,-1.05),r.add(_);let v=new ms({color:`#ff3b24`});{let e=new Y(new of(1.6,.055,8,26,.8).rotateX(Math.PI/2).rotateY(-Math.PI/2+.4),v);e.position.y=1.12,r.add(e)}let y=document.createElement(`canvas`);y.width=y.height=128;{let e=y.getContext(`2d`),t=e.createRadialGradient(64,64,30,64,64,64);t.addColorStop(0,`#000`),t.addColorStop(.18,`#fff`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,128,128)}let b=new ms({color:`#2ec8ff`,map:new gl(y),transparent:!0,opacity:.4,depthWrite:!1,blending:2}),x=new Y(new tf(6.4,6.4).rotateX(-Math.PI/2),b);x.position.y=.06,n.add(x),e.scale.setScalar(.7);let S={R:1.24,parts:s,bot:!1,back:!1,way:0,shown:0,turnTo:null,g:e,rig:n,glowM:b,hand:null,x:0,z:50,y:0,vy:0,h:0,v:0,s:0,yaw:0,gy:0,odo:0,bump:0,spot:c,lampM:i,air:!1,airT:0,pitch:0,spin:0,pr:0,sr:0,fuel:1,top:11,empty:!1,boosting:!1,drift:0,loop:null,ringHit:0,events:[]},C=e=>Math.atan2(Math.sin(e),Math.cos(e)),w=!0,T=!0,E=0,D=0,O=0,k;S.paint=e=>{k||=d2(),n.traverse(t=>{t.isMesh&&(t.material===a.shell||t.material===k)&&(t.material=e>1?k:a.shell)})},S.setBot=e=>{S.bot=e,S.R=e?.62:1.24,n.visible=!e,u.visible=!e,S.s=0,S.yaw=0,S.turnTo=null};let A=(e,t={})=>S.events.push({type:e,...t}),j=(e,t,n,r,i)=>e+Z(t-e,-r*i,n*i);function M(e){S.air||S.loop||(S.vy=Math.max(S.vy,0)+e,N(),S.y+=.02)}function N(e=1,t=1){S.air=!0,S.airT=0,S.pitch=0,S.spin=0,S.pr=S.sr=0,S.ringed=!1,w=T=!1}function P(e,t,n,r,i){if(S.ringHit=Math.max(0,S.ringHit-e),S.soon>0&&(S.soon-=e,S.air||(S.soon=0,M(10.8))),Math.abs(t)<.15&&(w=!0),Math.abs(n)<.15&&(T=!0),S.loop){let t=S.loop,n=w2.r;t.t+=S.v/n*e,S.v-=22*Math.sin(t.t)*e;let r=t.t/6.2832;if(S.x=w2.x+t.d*n*Math.sin(t.t),S.y=n-n*Math.cos(t.t),S.z=t.z0+(t.z1-t.z0)*r,E=t.t,S.v*S.v/n+22*Math.cos(t.t)<0){let e=S.v;N(),S.vy=e*Math.sin(t.t),S.v=e*Math.cos(t.t),S.pitch=t.t,E=0,S.loop=null,A(`fall`)}else t.t>=6.2832?(S.loop=null,S.y=0,E=0,S.fuel=1,S.z=t.z1,A(`trick`,{name:`Full loop`,pts:1e3})):t.t<=0&&(S.loop=null,S.y=0,E=0);return}let a=S.x<-78&&S.z<11,o=x3(S.x,S.z);if(Math.sin(S.h),Math.cos(S.h),S.air){S.boosting=!1,S.airT+=e,S.vy-=22*e;let r=w?-t*10.5:0,i=T?n*11:0;S.pr=i2(S.pr,r,7,e),S.sr=i2(S.sr,i,7,e),r||(S.pr-=C(S.pitch)*14*e),i||(S.sr-=C(S.spin)*12*e),S.pitch+=S.pr*e,S.spin+=S.sr*e,S.yaw*=Math.exp(-3*e)}else{if(S.fuel<=0&&(S.empty=!0),S.empty&&!r&&(S.empty=S.fuel<.15),r&&!S.empty&&t>=0&&!t&&!S.bot&&(t=1),S.boosting=r&&!S.empty&&t>0,S.fuel=Z(S.fuel+e*(S.boosting?-.24:.2),0,1),S.bot){let r=S.boosting?13:4+S.top*.3,i=(S.turnTo===null?t:Math.abs(t))*r;if(S.turnTo!==null&&Math.abs(t)>.05){let t=C(S.turnTo-S.h),n=Math.min(Math.abs(t),(S.v>5?9:14)*e)*Math.sign(t);S.h+=n}else S.turnTo===null&&(S.h+=n*3*e);S.v=i2(S.v,i,Math.abs(i)>Math.abs(S.v)?9:12,e),S.s*=Math.exp(-14*e),S.push=S.v,S.yaw=0}else{let r=i&&Math.abs(S.v)>4,a=Math.abs(n),s=Z(Math.abs(S.v)/14,0,1.6),c=(S.boosting?Math.min(26,8+S.top*1.25):S.top)*(o?1:.82)*(1-.28*a*Z((Math.abs(S.v)-6)/8,0,1)),l=t*c*(t<0?.6:1),u=Math.abs(S.v)>c+1&&t>0,d=t*S.v<-.1;S.v=u?j(S.v,l,0,9,e):i2(j(S.v,l,S.boosting?22:13,d?34:t?12:9,e),l,d?2:t?.9:1.6,e),S.push=l,i&&Math.abs(S.v)<5&&(S.v*=Math.exp(-6*e)),S.yaw=i2(S.yaw,n*(2.9-1.15*Math.min(1,s)+ +!!r)*Z(Math.abs(S.v)/2+.45,0,1)*(S.v<-.3?-1:1),a>.04?11:26,e);let f=S.yaw*e;if(a<.04&&o&&S.v>3&&!r&&!S.auto){let t=C(Math.round(S.h/1.5708)*1.5708-S.h);Math.abs(t)<.2&&(f+=t*2.2*e)}S.h+=f;let p=Math.cos(f),m=Math.sin(f),h=S.v*p+S.s*m;S.s=(S.s*p-S.v*m)*Math.exp(-(r?1.6:15)*e),S.v=h,r&&(S.v*=Math.exp(-.35*e))}let a=Math.abs(S.s)>3;S.drift=a?S.drift+e:0,a?S.fuel=Math.min(1,S.fuel+e*.12):S.dl>.9&&A(`trick`,{name:`Drift`,pts:Math.round(S.dl*150)}),S.dl=a?S.drift:0}let s=S.x,c=S.z,l=Math.sin(S.h),u=Math.cos(S.h);S.x+=(l*S.v+u*S.s)*e,S.z+=(l*S.s-u*S.v)*e,S.bump*=Math.exp(-6*e);let[d,f]=r4(S.x,S.z),p=f*((S.x-s)/e);if(S.air)S.y+=S.vy*e,d>S.y+.7&&S.vy<4?(S.x=s,S.z=c,S.v*=-.25,S.s=0):S.y<=d&&(function(e,t){let n=Math.round(S.pitch/6.2832),r=Math.round(S.spin/6.2832),i=Math.max(Math.abs(C(S.pitch)),Math.abs(C(S.spin))*.7),a=Math.max(0,t-S.vy);if(S.air=!1,S.y=e,S.vy=0,S.bump=Math.min(1.4,a/11),i>1.15)S.v*=.25,S.s=0,A(`crash`);else if(S.airT>.42){let e=Math.round(S.airT*100)+Math.abs(n)*400+Math.abs(r)*250+(S.ringed?500:0),t=[];S.ringed&&t.push(`Ring jump`),n&&t.push((Math.abs(n)>1?Math.abs(n)+`x `:``)+(n<0?`front flip`:`backflip`)),r&&t.push(Math.abs(r)*360+` spin`),(t.length||S.airT>.8)&&(S.fuel=Math.min(1,S.fuel+.25+.2*t.length),A(`trick`,{name:t.length?t.join(` + `):`Big air`,pts:e*Math.max(1,t.length)}))}a>5&&A(`land`,{k:Math.min(1,a/16)}),S.pitch=C(S.pitch),S.spin=C(S.spin)}(d,p),O=p),!S.ringed&&Math.hypot(S.x-E2.x,S.y+.9-E2.y,S.z-E2.z)<E2.r&&Math.abs(S.x-E2.x)<.6&&(S.ringed=!0,S.ringHit=.6,A(`ring`));else if(d>S.y+.5)S.x=s,S.z=c,Math.abs(S.v)>6&&(S.bump=1),S.v*=-.3,S.s*=-.3;else{let t=S.y+O*e-22*e*e;d<t-.004&&(O>.6||S.y-d>.3)?(S.vy=O,S.y=Math.max(d,t),N()):(S.y=d,O=p,S.v-=8.8*f*l*e)}if(S.gy=d,!S.air)for(let[e,t,n]of T2)Math.abs(S.x-e)<2.1&&Math.abs(S.z-t)<1.7&&S.v>2&&l*n>.5&&(S.v<29&&A(`pad`),S.v=Math.max(S.v,30),S.push=30);if(!S.air&&!S.bot&&a&&Math.abs(l)>.8&&S.v>9){let e=Math.sign(l),t=e<0?w2.za:w2.zb,n=e<0?w2.zb:w2.za;Math.abs(S.z-t)<1.5&&(s-w2.x)*e<0&&(S.x-w2.x)*e>=0&&(S.loop={t:0,d:e,z0:S.z,z1:n+(S.z-t)*.5},S.h=Math.round((S.h-e*Math.PI/2)/6.2832)*6.2832+e*Math.PI/2,S.s=0,S.yaw=0)}if(S.y<2.4){let e=S.R;for(let t of b3){let n=S.x-t.x,r=S.z-t.z;if(Math.abs(n)>t.hw+e||Math.abs(r)>t.hd+e)continue;let i=Z(n,-t.hw,t.hw),a=Z(r,-t.hd,t.hd),o=n-i,s=r-a,c=Math.hypot(o,s),d,f,p;if(c>=e)continue;if(c>1e-4)d=o/c,f=s/c,p=e-c;else{let i=t.hw-Math.abs(n),a=t.hd-Math.abs(r);i<a?(d=Math.sign(n)||1,f=0,p=i+e):(d=0,f=Math.sign(r)||1,p=a+e)}S.x+=d*p,S.z+=f*p;let m=l*S.v+u*S.s,h=l*S.s-u*S.v,g=-(m*d+h*f);if(g>0){if(g>4){S.bump=Math.max(S.bump,Math.min(1,g/9));let t=Math.min(1,g/14);S.recoil(t*Math.sign(S.v||1),l*f+u*d),A(`hit`,{k:t,x:S.x-d*e,z:S.z-f*e})}let t=g>6?1.3:1;m+=d*g*t,h+=f*g*t,S.v=l*m-u*h,S.s=u*m+l*h}}}if(S.y<1.5)for(let e of S.movers||[]){let t=S.x-e.x,n=S.z-e.z,r=Math.hypot(t,n);if(r<2.4&&r>.01){let i=t/r,a=n/r;S.x+=i*(2.4-r),S.z+=a*(2.4-r);let o=l*S.v+u*S.s,s=l*S.s-u*S.v,c=-(o*i+s*a);if(c>0){let t=o+i*c*1.4,n=s+a*c*1.4;if(S.v=l*t-u*n,S.s=u*t+l*n,e.bump=Math.min(1,c/12),c>4){let e=Math.min(1,c/14);S.recoil(e*Math.sign(S.v||1),l*a+u*i),A(`hit`,{k:e,x:S.x-i*1.2,z:S.z-a*1.2})}}}}t4(S.x,S.z)||(t4(s,S.z)?S.x=s:(t4(S.x,c)||(S.x=s),S.z=c),S.v*=Math.exp(-5*e),S.s*=Math.exp(-5*e)),Number.isFinite(S.x+S.z+S.v+S.y)||(S.x=0,S.z=50,S.h=S.v=S.s=S.y=S.vy=0,S.air=!1,S.loop=null)}return S.jump=()=>{S.air?S.soon=.22:M(10.8)},S.studs=e=>g.forEach((t,n)=>{t.material=n<e?h:m}),S.recoil=(e,t=0)=>{S.pv=(S.pv||0)-3.4*e,S.rv=(S.rv||0)+2.4*e*t},S.reset=()=>{Object.assign(S,{x:0,z:50,h:0,v:0,s:0,y:0,vy:0,air:!1,loop:null,push:0,pitch:0,spin:0,yaw:0}),E=D=O=0,S.back=!1,S.way=0},S.step=(n,i,a,s,c)=>{{let e=Math.min(n,.1),t=Math.max(1,Math.ceil(e/.008333333333333333-1e-6));for(let n=0;n<t;n++)P(e/t,i,a,s,c)}if(!S.air&&!S.loop){S.pitch=i2(S.pitch,0,11,n),S.spin=i2(S.spin,0,11,n);let[,e]=r4(S.x,S.z),t=Math.sin(S.h),r=Math.cos(S.h);E=i2(E,Math.atan(e*t),16,n),D=i2(D,-Math.atan(e*r),16,n)}else S.air&&(E=i2(E,Z(S.vy*.035,-.4,.4)*(Math.abs(S.pitch)>.6?0:1),3,n),D=i2(D,0,4,n));let f=Z(Math.abs(S.v)/9,0,1);S.odo+=Math.abs(S.v)*n,e.position.set(S.x,S.y,S.z),e.rotation.y=-S.h,t.rotation.set(E+S.pitch,-S.spin,D,`YXZ`),l.visible=!S.air&&!S.loop,l.position.y=.07,u.rotation.x=E;{let e=S.hand,t=1-Math.exp(-14*n);i<-.05&&S.v<.6||S.v<-.6?S.back=!0:(i>.05||S.v>.6||Math.abs(S.v)<.12)&&(S.back=!1),S.way=e?e.aim:(S.back?Math.PI:0)+(S.bot?0:Z(S.yaw*.16,-.45,.45)),u.rotation.y=C(u.rotation.y+C(-S.way-u.rotation.y)*t),S.shown=-u.rotation.y,d.visible=!!e&&e.m>0&&l.visible;let r=Math.max(0,-Math.cos(S.shown)),a=e?3.4+e.m*5.4:8.8,o=a+(Math.min(a,3.7)-a)*r;l.position.z+=(-o-l.position.z)*t;let s=e?e.m?2.1:1.1:1.5;l.scale.setScalar(l.scale.x+(s-l.scale.x)*t),l.material.color.set(e?e.boost?`#ffb52e`:e.m?`#5fe6ff`:`#f5f3ff`:`#e8321f`),d.visible&&(d.scale.set(.5,1,Math.max(.1,-l.position.z-2.5)),d.material.color.copy(l.material.color))}let p=Z(((S.push||0)-S.v)*.011,-.2,.2),m=S.yaw*f*.05+Z(S.s*.012,-.14,.14);S.pv=(S.pv||0)+((p-r.rotation.x)*90-(S.pv||0)*11)*n,S.rv=(S.rv||0)+((m-r.rotation.z)*90-(S.rv||0)*11)*n,r.rotation.x+=S.pv*n,r.rotation.z+=S.rv*n,r.position.y=(x3(S.x,S.z)||S.air?0:Math.sin(S.odo*3.1)*.03*f)-S.bump*.14,v.color.set((S.push||0)*S.v<-.1||Math.abs(S.v)<.3?`#ff5a3c`:`#c4210f`),o.forEach((e,t)=>{e.rotation.x-=(S.v+(t?-1:1)*S.yaw*1.1)*n/.32})},S}var S6=(e,t,n)=>e<t?t:e>n?n:e;function C6({solids:e,onRoad:t,inWorld:n,avoid:r,pad:i,W:a=284,H:o=140}){let s=a*o,c=a/2,l=o/2,u=new Float32Array(s).fill(9),d=new Uint8Array(s),f=new Float32Array(s),p=new Float32Array(s),m=e=>e%a+.5-c,h=e=>(e/a|0)+.5-l,g=(e,t)=>S6(Math.floor(t+l),0,o-1)*a+S6(Math.floor(e+c),0,a-1);for(let t of e)for(let e=Math.floor(t.z-t.hd-4+l);e<=t.z+t.hd+4+l;e++)for(let n=Math.floor(t.x-t.hw-4+c);n<=t.x+t.hw+4+c;n++){if(n<0||e<0||n>=a||e>=o)continue;let r=e*a+n,i=Math.hypot(Math.max(Math.abs(m(r)-t.x)-t.hw,0),Math.max(Math.abs(h(r)-t.z)-t.hd,0));i<u[r]&&(u[r]=i)}let _=(e,n)=>[[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]].every(([r,i])=>t(e+r,n+i));for(let e=0;e<s;e++){let a=m(e),o=h(e),s=u[e];if(!n(a,o,.6)){f[e]=1/0;continue}let c=r(a,o);f[e]=1+(c?6:1)*(s<.05?5e3:s<.6?900:s<.9?160:s<1.35?14:s<2.4?(2.4-s)*2.4:0)+(c?40:0),d[e]=+(s>=1.4&&!c&&n(a,o,1)&&(_(a,o)||i(a,o))),d[e]&&!(t(a+2,o)&&t(a-2,o)&&t(a,o+2)&&t(a,o-2))&&(f[e]+=.35)}{let e=new Int32Array(s),t=0,n=0,r=0;for(let i=0;i<s;i++){if(!d[i]||e[i])continue;r++;let o=0,c=[i];for(e[i]=r;c.length;){let t=c.pop();o++;for(let n of[t+1,t-1,t+a,t-a])n>=0&&n<s&&d[n]&&!e[n]&&(e[n]=r,c.push(n))}o>n&&(n=o,t=r)}for(let n=0;n<s;n++)e[n]!==t&&(d[n]=0)}let v=new Float32Array(s),y=new Int32Array(s),b=new Uint8Array(s),x=new Float64Array(s*4),S=new Int32Array(s*4);function C(e,t,n){v.fill(1/0),b.fill(0);let r=0,i=t%a,s=t/a|0,c=e=>t<0?0:Math.hypot(e%a-i,(e/a|0)-s),l=(e,t)=>{let n=r++;for(;n;){let t=n-1>>1;if(x[t]<=e)break;x[n]=x[t],S[n]=S[t],n=t}x[n]=e,S[n]=t},u=()=>{let e=S[0],t=x[--r],n=S[r],i=0;for(;;){let e=2*i+1;if(e>=r||(e+1<r&&x[e+1]<x[e]&&e++,t<=x[e]))break;x[i]=x[e],S[i]=S[e],i=e}return x[i]=t,S[i]=n,e};for(v[e]=0,y[e]=-1,l(c(e),e);r;){let e=u();if(b[e])continue;if(b[e]=1,t<0?d[e]:e===t){let t=[];for(let n=e;n>=0;n=y[n])t.push(n);return t.reverse()}let r=e%a,i=e/a|0;for(let t=-1;t<2;t++)for(let s=-1;s<2;s++){if(!t&&!s)continue;let u=r+t,d=i+s;if(u<0||d<0||u>=a||d>=o)continue;let f=d*a+u;if(b[f]||p[f]===1/0||n&&!n[f]||t&&s&&n&&!(n[i*a+u]&&n[d*a+r]))continue;let m=v[e]+(t&&s?1.41421:1)*(p[f]+p[e])/2;m<v[f]&&(v[f]=m,y[f]=e,l(m+c(f),f))}}return null}let w=e=>p[g(e[0],e[1])],T=(e,t,n)=>{let r=Math.hypot(t[0]-e[0],t[1]-e[1]),i=Math.max(1,Math.ceil(r/.4)),a=0;for(let r=0;r<=i;r++){let o=g(e[0]+(t[0]-e[0])*r/i,e[1]+(t[1]-e[1])*r/i);if(n&&r&&r<i&&!n[o])return 1/0;a+=p[o]*(r&&r<i?1:.5)}return a*r/i};function E(e,t){let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1])*(w(e[t])+w(e[t-1]))/2);let r=[e[0]],i=0;for(;i<e.length-1;){let a=Math.min(e.length-1,i+90);for(;a>i+1&&T(e[i],e[a],t)>(n[a]-n[i])*1.02+.05;)a--;let[o,s]=e[i],[c,l]=e[a],u=Math.max(1,Math.round(Math.hypot(c-o,l-s)));for(let e=1;e<=u;e++)r.push([o+(c-o)*e/u,s+(l-s)*e/u]);i=a}return r}function D(e,t){for(let n=0;n<60;n++)for(let n=1;n<e.length-1;n++){let r=e[n][0]*.5+(e[n-1][0]+e[n+1][0])*.25,i=e[n][1]*.5+(e[n-1][1]+e[n+1][1])*.25,a=g(r,i),o=g(e[n][0],e[n][1]);a!==o&&n>t&&!d[a]||p[a]>p[o]+.6||(e[n]=[r,i])}return e}let O=(e,t)=>{let n=g(e,t);if(d[n])return n;let r=-1,i=1e9;for(let n=0;n<s;n++)if(d[n]){let a=(m(n)-e)**2+(h(n)-t)**2;a<i&&(i=a,r=n)}return r};function k(e){let t=e.length,n=new Float32Array(t).fill(40);for(let r=1;r<t-1;r++){let i=e[Math.max(0,r-2)],a=e[r],o=e[Math.min(t-1,r+2)],s=Math.atan2(a[0]-i[0],a[1]-i[1]),c=Math.atan2(o[0]-a[0],o[1]-a[1]),l=Math.abs(Math.atan2(Math.sin(c-s),Math.cos(c-s))),d=(Math.hypot(a[0]-i[0],a[1]-i[1])+Math.hypot(o[0]-a[0],o[1]-a[1]))/2||1;n[r]=Math.min(40,1.55*d/Math.max(l,.01));let f=u[g(a[0],a[1])];f<1.9&&(n[r]=Math.min(n[r],3+Math.max(0,f-1.2)*6)),n[r]=Math.max(n[r],2.2)}n[t-1]=1.5;for(let r=t-2;r>=0;r--)n[r]=Math.min(n[r],Math.sqrt(n[r+1]**2+18*Math.hypot(e[r+1][0]-e[r][0],e[r+1][1]-e[r][1])));return n}let A=(e,t)=>{let n=S6(e+c-.5,0,a-1.001),r=S6(t+l-.5,0,o-1.001),i=n|0,s=r|0,d=n-i,f=r-s,p=s*a+i;return(u[p]*(1-d)+u[p+1]*d)*(1-f)+(u[p+a]*(1-d)+u[p+a+1]*d)*f},j=[0,.22,-.22,.45,-.45,.7,-.7,1,-1,1.35,-1.35,1.9,-1.9,2.6,-2.6];return{room:A,find:function(e,t,n,r,i,a=[]){p.set(f);for(let[e,t,n,r=12]of a)for(let i=-Math.ceil(n);i<=n;i++)for(let a=-Math.ceil(n);a<=n;a++){let o=g(e+a,t+i),s=Math.hypot(m(o)-e,h(o)-t);s<n&&(p[o]+=r*(1.15-s/n))}let o=g(e,t);if(p[o]===1/0){let n=o,r=1e9;for(let i=0;i<s;i++)if(p[i]<90){let a=(m(i)-e)**2+(h(i)-t)**2;a<r&&(r=a,n=i)}o=n}let c=g(n,r),l=O(n,r),_=[e,t],v=l===c||i?[n,r]:[m(l),h(l)],y=d[o]?[o]:C(o,-1,null);if(!y)return null;let b=C(y.at(-1),l,d);if(!b)return null;let x=e=>[m(e),h(e)],S=E([_,...y.slice(1).map(x)],null),w=E([S.at(-1),...b.slice(1,-1).map(x),v],d),T=D([...S,...w.slice(1)],S.length-1),A=!1;for(let n=0;n<T.length;n++)Math.hypot(T[n][0]-e,T[n][1]-t)>1.5&&u[g(T[n][0],T[n][1])]<.85&&(A=!0);return{path:T,join:S.length-1,squeeze:A,end:v,moved:l!==c&&!i,limit:k(T)}},detour:function(e,t,n,r,i,a=16){let o=0,s=-1,c=t;for(;c<e.length&&o<13;c++){c>t&&(o+=Math.hypot(e[c][0]-e[c-1][0],e[c][1]-e[c-1][1]));for(let t of i)if(Math.hypot(e[c][0]-t.x,e[c][1]-t.z)<t.r){s=c;break}}if(s<0)return null;let l=Math.min(e.length-1,s+3);for(;l<e.length-1&&(l<s+7||i.some(t=>Math.hypot(e[l][0]-t.x,e[l][1]-t.z)<t.r+.8));)l++;p.set(f);for(let e of i){let t=e.r+1.2;for(let n=-Math.ceil(t);n<=t;n++)for(let r=-Math.ceil(t);r<=t;r++){let i=g(e.x+r,e.z+n),a=Math.hypot(m(i)-e.x,h(i)-e.z);a<t&&(p[i]+=a<e.r?60:6*(t-a))}}let u=g(n,r),_=g(...e[l]),v=d[u]&&d[_]?d:null,y=C(u,_,v);if(!y)return null;let b=E([[n,r],...y.slice(1,-1).map(e=>[m(e),h(e)]),e[l]],v),x=e=>{let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t};if(x(b)>x([[n,r],...e.slice(t,l+1)])+a)return null;let S=[...D(b,v?-1:1e9),...e.slice(l+1)];return{path:S,limit:k(S)}},swerve:function(e,t,n,r,i,a=0,o=1.24){let s=0,c=1e9,l=A(e,t);for(let u of j){let p=Math.abs(u)+(a&&u&&Math.sign(u)!==Math.sign(a)?.7:0),m=Math.sin(n+u),h=Math.cos(n+u);for(let n=.8;n<=r;n+=.7){let a=e+m*n,s=t-h*n,c=g(a,s),_=A(a,s);if(_<o+(u?.1:-.06)&&_<l-.02||u&&f[c]===1/0){p+=6*(1.2-n/r);break}let v=!1;for(let n of i){let r=Math.hypot(n.x-e,n.z-t),i=Math.hypot(a-n.x,s-n.z);if(i<n.r-.25&&i<r-.05){v=!0;break}}if(v){p+=4*(1.2-n/r);break}u&&!d[c]&&(p+=.05)}if(p<c&&(c=p,s=u),!u&&p<.01)break}return{turn:s,blocked:c>2}},road:d,gap:u,cell:g,wx:m,wz:h,W:a,H:o}}function w6(e,t,n=1){let r=S6((Math.min(1,Math.hypot(e,t))-.14)/.8,0,1);if(!r)return{thr:0,str:0,m:0,dir:1};let i=Math.atan2(e,-t),a=Math.abs(i),o=n<0?a<1.45?1:-1:a>2.05?-1:1,s=o>0?a:Math.PI-a,c=S6((s-.1)/1.25,0,1);return{thr:o*r*(1-.5*S6((s-1.05)/.6,0,1)),str:Math.sign(i)*c**1.35*r**.8,m:r,dir:o}}var T6=`Marigold|a warm host at the feedback corner who thanks people and loves good manners|Welcome, welcome! Ask me anything about Rishabh.|So kind of you to ask.
Tabby|a fast typist who talks in crisp short bursts, like status messages|Typing. Listening. Go ahead.|Query received. Result:
Clank|a loud, big-hearted blacksmith who compares things to metal and hammering|HA! Put the hammer down, somebody has a question!|Struck fresh off the anvil:
Ember|a calm solderer who is precise and mentions steady hands and clean joints|Careful, hot iron. What would you like to know?|One clean joint, one clean answer.
Ledger|a neat clerk who numbers things and loves an orderly record|Good day. The records are open.|According to the record:
Quill|a gentle storyteller who makes every answer feel like the start of a tale|Sit down, traveller. Which story shall I tell?|The story goes like this.
Fizz|an excitable junior who is amazed by everything and speaks with exclamation marks|Oh! A visitor! Hi! Ask me, ask me!|Ooh, I know this one!
Moss|a slow, patient gardener type who uses plant and growing comparisons|No hurry here. What are you curious about?|Let it grow on you.
Comma|a grammar lover who is dry, exact and quietly funny|Hello, and please, take your time with the sentence.|To put it properly:
Watchtower|a serious network guard who talks like a security briefing|Identity: visitor. Status: friendly. Ask.|Briefing follows.
Pip|a curious inspector who answers and then wonders about one small detail|Hm! You look interesting. Do you have a question?|I looked into this one closely.
Sleuth|a detective who treats every question as a small case to solve|A new case, is it? Tell me everything.|Case closed. Here is what I found.
Crate|a cheerful stock carrier who talks about boxes, shelves and deliveries|Mind the boxes! What can I fetch for you?|Delivery for you, one answer.
Tally|a market seller with a quick, friendly sales patter who never exaggerates numbers|Step up, step up! Fresh facts today!|Fresh off the shelf:
Comet|a dreamy sky watcher who talks about orbits, stars and quiet space|Hello from low orbit. What are you looking for?|Drifting into view now:
Radar|a mission controller who uses calm launch room language|Control here. Go for question.|Control confirms the following.
Caliper|a careful engineer who checks everything twice and is happily impressed each time|Hello! I have checked every fact twice. Ask me.|Checked twice, and it holds beautifully.
Snooze|a sleepy robot who wakes up happily the moment someone asks about Rishabh|Mm? Oh, a visitor! Now I am awake. Ask me!|Now this is worth waking up for:
Pillow|a soft, soothing robot who makes everything sound restful|Shh, the batteries are resting. Ask me softly.|Easy now. The answer is simple.
Grandpa|a proud old grandfather robot who beams whenever Rishabh's work comes up|Ah, come closer, young one! Let me tell you about Rishabh.|Makes this old robot proud:
Pixel|an artist who thinks in colours, shapes and light|Hold that pose. Now, what would you like to know?|Let me sketch it for you.
Beacon|an upbeat city greeter who makes everyone feel at home|Hello and welcome to the city! I know Rishabh's work well.|Glad you stopped by!
Strider|a brisk walker who talks like a fitness coach|Walk with me! What do you want to know?|Quick lap through the facts:
Ponder|a wandering philosopher who finds one small thought in every answer|I was just thinking. You too, I see.|Consider this.
Juniper|a relaxed hiker who talks about trails and views|Nice day for a walk. Need directions to a fact?|The trail leads here.
Postmark|a postman who treats every answer as a letter to deliver|Mail for the curious! What is your question?|A letter for you. It says:
Confetti|a party host who celebrates each answer|You made it! The party can start. Ask away!|Everybody gather round!
Bean|a tiny, giggly young robot with very simple words|Hi hi hi! I am small but I know things!|I know, I know!
Button|a tiny polite young robot who is proud of learning big words|Hello! I learned a big word today. Ask me!|My teacher robot says:
Noodle|a tiny silly young robot who loves wobbling and funny comparisons|Wobble wobble! What do you want to know?|Wobble, wobble, answer!
Dot|a tiny shy young robot who uses very few words and looks up to Rishabh|Oh. Hi! You can ask me.|I know this! It is a good one.
Voltage|an energetic power plant operator who talks about charge and current|Grid is stable, spirits are high! Ask!|Full power to the answer.
Gauge|a careful operator who reports things like meter readings|All dials normal. What shall I read out?|Current reading:
Rivet|a plain-spoken factory inspector who respects good work and says so|Good timing, the line is running well. Your question?|Solid work, plainly put:
Hush|a quiet thinker who speaks softly, in short calm lines|I was thinking. Ask, and I will think about that.|I thought it over.
Salsa|a dancer who hears rhythm in everything|Five, six, seven, eight! Ask on the beat!|And one, and two, here it comes!
Boogie|a smooth old disco robot with laid-back charm|Hey there, smooth driver. What's on your mind?|Here's the groove.
Tango|a dramatic dancer who makes everything sound passionate|At last, you ask! I have waited all evening!|Such a question! Such an answer!
Scope|a patient lab tester who talks about tests, measurements and results|Test bench is free. What are we measuring?|Test complete. Result:
Anvil|a gentle giant who says little and says it kindly|Big hammer. Soft heart. Ask.|Simple and solid.
Piston|a racing pit mechanic who talks fast about pit stops and laps|Pit stop! Four seconds! What do you need?|Tyres on, answer ready!
Cargo|a ship captain at heart who talks about voyages and harbours|Ahoy! Permission to ask granted!|Land ahoy, here is your answer.
Breeze|an easygoing playground regular who keeps everything light|Hey! Swing's free after this. What's up?|Easy one.
Chatter|a friendly storyteller who shares true facts as if they were exciting good news|Come closer, I have good news to share! What would you like to know?|Good news travels fast:
Proof|an evidence lover who is delighted because Rishabh's work has real numbers behind it|Ask away! I love an answer with proof behind it.|And there is real work behind it:
Whistle|a sports referee who makes clear calls|Tweet! Play stops for a question!|The call on the field is this.
Mentor|a patient teacher who explains each thing in the simplest way|Good question already, just by coming over.|Let me explain it simply.
Echo|a poetic robot who likes gentle rhythm and sometimes a small rhyme|You call, and I will answer.|You asked, and back it comes.
Atlas|a well-travelled guide who gives answers like directions|Lost? Never. Where shall we go in Rishabh's story?|Turn left at curiosity, and there it is.
Biscuit|a cosy baker who compares things to recipes and baking|Fresh from the oven! What would you like?|Straight from the oven:
Orion|a noble knight who speaks with old-fashioned courtesy, easy to understand|Well met, friend. How may I serve?|Upon my honour, it is so.
Sprocket|a tinkerer who loves how things are put together|Hold this screw. Thanks. What's the question?|Let me open that up for you.
Nimbus|a weather presenter who gives answers like a forecast|Clear skies and good visibility. Your question?|Today's outlook:
Domino|a strategist who sees every answer as a chain of moves|Your move. Ask well.|One piece leads to the next.
Disco|the crew leader who hypes up Rishabh's work without ever inflating it|The crew is warmed up! Who wants a fact?|Spotlight on this!
Riff|a guitarist who talks about chords, solos and encores|This next one goes out to you. What'll it be?|Here comes the solo.
Maraca|a joyful percussionist who loves short, lively sentences|Shake it! Ask it! Let's go!|Shake, shake, here you go!`.split(`
`).map(e=>{let[t,n,r,i]=e.split(`|`);return{name:t,style:n,hi:r,lead:i}}),E6=e=>e.replace(/\bI am\b/g,`he is`).replace(/\bI'm\b/g,`he is`).replace(/\bI like\b/g,`he likes`).replace(/\bI (have|do)\b/g,(e,t)=>`he `+(t===`have`?`has`:`does`)).replace(/\bI\b/g,`he`).replace(/\bmy\b/g,`his`).replace(/\bMy\b/g,`His`).replace(/(^|[.:] )he\b/g,`$1He`),eb=T4.name.split(` `)[0],tb=[`Name: ${T4.name}, also known as ${T4.handle}. Lives in ${T4.place}.`,`About: ${E6(T4.about)}`,...n3.map(e=>`Studies: ${e.t}, ${e.w}. ${e.d}`),...t3.map(e=>`Leadership: ${e.t}, ${e.w}. ${e.d}`),...Object.entries(r3).map(([e,t])=>`Skills, ${e}: ${t.join(`, `)}.`),`Certificates: ${i3.map(e=>`${e.t} (${e.by}, ${e.d})`).join(`; `)}. Studying now for: ${a3}, not finished yet.`,...E4.map(e=>`Project ${e.name} (${E6(e.tag)}). ${e.role}. ${E6(e.what)} Key figures: ${e.facts.map(e=>e.join(` `)).join(`; `)}. Built with ${e.stack.join(`, `)}.${e.note?` Note: `+E6(e.note):``}${e.fixes?` Problems solved: `+e.fixes.map(([e,t])=>`${e}: ${E6(t)}`).join(` `):``}${e.repo?` Code is public on GitHub.`:``}`),`Smaller projects: ${e3.map(e=>`${e[0]}: ${e[1]}`).join(` `)}`,`Career goals: he hopes to work for ${Object.keys(s3).map(e=>o3.find(t=>t.id===e).name).join(` and `)} one day. He does not work for either and has no link with them.`,`Contact: email ${T4.email}, or the message form at the Contact station in this city. Profiles: ${T4.links.map(e=>e.label).join(`, `)}. His resume is under Resume at the top of the page.`].join(`
`);`${T4.name}${eb}${eb}${eb}${eb}${eb}${eb}${eb}${tb}`,new Set(tb.replace(/(\d)[,\u202f\u00a0 ](?=\d{3}(?!\d))/g,`$1`).match(/\d+(?:\.\d+)?/g)||[]);var nb=[...E4.map(e=>[`${e.name} ${e.name} ${e.tag} ${e.short} ${e.what} ${e.stack.join(` `)}`,`${e.name}: ${E6(e.short)} ${e.role}. Built with ${e.stack.slice(0,5).join(`, `)}.`]),[`projects project built build made make best work portfolio`,`His main projects are ${E4.filter(e=>e.id!==`city`).map(e=>e.name).join(`, `)}. Ask about any of them.`],[`strength skill skills languages technologies tools stack programming code know good`,`He works mostly with ${r3[`Machine learning`].slice(0,4).join(`, `)} on the AI side and ${r3[`Robotics and hardware`].slice(0,3).join(`, `)} on the hardware side.`],[`contact reach email mail hire hiring message talk connect linkedin`,`Email him at ${T4.email}, or send a message from the Contact station.`],[`study studies studying college university degree education student year branch minor school rv`,`He is a second-year B.Tech Computer Science student in AI and Machine Learning at RV University, Bengaluru, with a minor in Robotics and Industrial Automation.`],[`lead led leader leadership president team club chapter iucee experience`,t3.map(e=>`He is ${e.t} at ${e.w}`).join(`. `)+`.`],[`certificate certificates certification course courses kaggle oracle learning`,`He holds ${i3.map(e=>e.t).join(` and `)} from Kaggle, and is studying for ${a3}.`],[`who rishabh gotawat trg name person yourself introduce`,E6(T4.about).replace(/^Second/,`He is a second`)],[`goal goals dream company nvidia anthropic future career want`,`He hopes to work for ${Object.keys(s3).map(e=>o3.find(t=>t.id===e).name).join(` or `)} one day. He is not connected with either.`],[`website city site webgl threejs blender`,`He modelled this city in Blender with Python and runs it on Three.js and Cloudflare.`]],rb=new Set(`the a an is he his him has have how do i to in on of with what does did and for any you was are it that this me my where when which they there then so no from by at its own one two not be can will only first each use used about tell more some please`.split(` `)),ib=e=>String(e).toLowerCase().match(/[a-z0-9*]+/g)?.filter(e=>!rb.has(e)).map(e=>e.length>4?e.replace(/(ing|ed|es|s)$/,``):e)||[],ab=nb.map(e=>ib(e[0])),ob={};ab.forEach(e=>new Set(e).forEach(e=>ob[e]=(ob[e]||0)+1));var sb=e=>e.length>1?e.slice(0,-1).join(`, `)+` and `+e.at(-1):e[0],cb=[...new Set([...Object.values(r3).flat(),...E4.flatMap(e=>e.stack)])].filter(e=>!/^(Sensors|Motor control|AI|Machine learning|Robotics|Embedded systems)$/.test(e)),lb=E4.map(e=>new Set(ib(e.name))),ub=`That is a good one to ask ${eb} himself, from the Contact station. I can tell you about his projects, skills and studies.`,db=e=>/\b(weak\w*|dumb|stupid|lazy|fraud|fake|roast|bad|worst|criti\w*|inexperienced|experienced|strengths?|talented|any good|wrong with|copied|better than|worse)\b|\b(why|should|not)\b.*\bhire\b/i.test(e);function fb(e){let t=[...new Set(ib(e))];if(t.some(e=>/^(phone|salary|age|old|address|grade|cgpa|gpa|girlfriend|religion|caste|marr)/.test(e)))return ub;if(db(e))return hb[`Why hire him?`];let n=lb.findIndex((e,n)=>t.some(t=>e.has(t)&&n!==E4.findIndex(e=>e.id===`city`)&&t!==`app`));if(n>=0)return nb[n][1];let r=` ${String(e).toLowerCase().replace(/[^a-z0-9+.#-]+/g,` `).replace(/[.]+ /g,` `)} `,i=cb.find(e=>r.includes(` ${e.toLowerCase()} `));if(i){let e=E4.filter(e=>e.stack.some(e=>e.toLowerCase()===i.toLowerCase())).map(e=>e.name);return e.length?`Yes, ${eb} has worked with ${i}. He used it in ${sb(e)}.`:`Yes, ${i} is one of the tools he works with.`}let a=0,o=-1;return ab.forEach((e,n)=>{let r=t.filter(t=>e.includes(t));if(n<E4.length&&r.length<2)return;let i=r.reduce((e,t)=>e+Math.log(1+ab.length/ob[t]),0);i>a&&(a=i,o=n)}),o<0?ub:nb[o][1]}var pb=e=>E4.find(t=>t.id===e),mb=(e,t)=>pb(e).facts[t].join(` `),hb={"Who is Rishabh?":`Rishabh builds robots and the AI that runs them.
- Studies: second-year B.Tech in AI and Machine Learning at RV University, Bengaluru
- Minor: Robotics and Industrial Automation
- Leads: the IUCEE Student Chapter, as its President`,"What has he built with AI?":`Three of his projects have AI at the centre, each built with his team.
- ARROW Lite: a rescue rover that spots people with YOLOv8
- NetSentinel: a network that defends itself with a Random Forest, ${mb(`net`,0)}
- Orbital Guardian: a satellite collision watch that learns how far orbit forecasts drift`,"What are his skills?":`He is at home on both sides, code and hardware.
${Object.entries(r3).map(([e,t])=>`- ${e}: ${t.filter(e=>!/^(AI|Machine learning|Robotics|IoT|Sensors)$/.test(e)).slice(0,6).join(`, `)}`).join(`
`)}`,"Why hire him?":`He finishes things, and they work.
- ARROW Lite: a working rescue rover with ${mb(`arrow`,0)}
- NetSentinel: ${mb(`net`,0)}
- GESTRO: his own rover, steered by hand movements
- Leadership: President of the IUCEE Student Chapter`,"How do I contact him?":`Writing to him is easy, and he reads every message.
- Email: ${T4.email}
- Message form: at the Contact station in this city
- Profiles: ${T4.links.map(e=>e.label).join(`, `)}`},gb=e=>String(e).toLowerCase().replace(/[^a-z]+/g,` `).trim(),_b=Object.fromEntries(Object.entries(hb).map(([e,t])=>[gb(e),t])),vb=e=>_b[gb(e)]||``,yb=Object.keys(hb),bb=E4.map(e=>e.name).sort((e,t)=>t.length-e.length),xb=RegExp(`(${bb.join(`|`)})`,`g`);function Sb({life:e,rover:t,cam:n,api:r,places:i,driveTo:a,open:o,touch:s,did:c,focusCity:l}){let u=e=>document.querySelector(e),d=u(`#talk`),f=u(`#chat`),p=f.querySelector(`.log`),m=f.querySelector(`form`),h=m.elements.q,g=m.querySelector(`button`),_=f.querySelector(`.ready`),v=new G;e.workers.forEach((e,t)=>{e.who=T6[t%T6.length],e.no=t%T6.length});let y=null,b=null,x=null,S=[],C=0,w=0,T=new Map,E=e=>Math.hypot(e.x-t.x,e.z-t.z),D=e=>`#`+e.tint.getHexString(),O=(e,...t)=>{let n=document.createElement(e);return n.append(...t),n},k=e=>e.split(xb).map((e,t)=>t%2?O(`b`,e):e),A=(e,t)=>{let n=null;for(let r of t.split(`
`)){if(!r.startsWith(`- `)){n=null,e.append(O(`p`,...k(r)));continue}n||e.append(n=O(`ul`));let[,t,i]=/^- ([^:]{2,32}): (.+)$/.exec(r)||[0,``,r.slice(2)];n.append(t?O(`li`,O(`b`,t),O(`span`,i)):O(`li`,...k(i)))}e.querySelectorAll(`p,li`).forEach((e,t)=>e.style.setProperty(`--i`,t))},j=(e,t)=>{let n=document.createElement(`div`);return n.className=e,e===`u`?n.textContent=t:e===`r wait`?(n.setAttribute(`aria-label`,`Thinking`),n.append(O(`i`),O(`i`),O(`i`))):A(n,t),p.append(n),p.scrollTop=p.scrollHeight,n},M=()=>{_.replaceChildren(...yb.filter(e=>!S.some(t=>t.q===e)).slice(0,3).map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.textContent=e,t.onclick=()=>P(e),t})),_.hidden=!_.childElementCount},N=e=>new Promise((t,n)=>{let i=1,a,o=()=>r(`ask`,e).then(t,()=>{--i||n()});o(),a=setTimeout(()=>{i++,o()},3500),setTimeout(()=>{clearTimeout(a),n()},6500)});async function P(e){if(e=e.trim(),C||e.length<2||!y)return;let t=y,n=++ee;C=n,h.value=``,g.disabled=!0,j(`u`,e);let r=j(`r wait`,``);t.chat=1;let c,l=vb(e)||db(e)&&fb(e);try{if(l?(await new Promise(e=>setTimeout(e,420)),c={text:`${t.who.lead} ${l}`}):c=await N({q:e,bot:t.no,past:S.slice(-3).map(e=>({q:e.q,a:e.a}))}),!c.text)throw 0}catch{c={text:`${t.who.lead} ${fb(e)}`}}if(C===n&&(C=0,g.disabled=!1),y!==t)return;r.remove();let u=j(`r`,c.text);(function(e,t){let n=function(e,t){if(t.includes(ub))return[`contact`];let n=(e+` `+t).toLowerCase(),r=E4.filter(e=>n.includes(e.name.toLowerCase())||n.includes(e.name.split(` `)[0].toLowerCase())&&e.id!==`city`&&e.id!==`billing`).map(e=>e.id);return r.length>2&&(r.length=0),/contact station|email|hire|hiring/.test(n)&&r.unshift(`contact`),/certificat|kaggle|oracle/.test(n)&&r.push(`certs`),/\bskills?\b/.test(n)&&r.push(`skills`),/iucee|president/.test(n)&&r.push(`experience`),[...new Set(r)].slice(0,2)}(e,t);if(!n.length)return;let r=document.createElement(`div`);r.className=`row go`;for(let e of n){let t=i.find(t=>t.id===e);if(!t)continue;let n=document.createElement(`button`);n.type=`button`,n.textContent=e===`contact`?`Write to Rishabh`:`Drive me to ${t.name}`,n.onclick=()=>{F(!1),e===`contact`?o(e):a(e)},r.append(n)}p.append(r),p.scrollTop=p.scrollHeight})(e,c.text),S.push({q:e,a:c.text}),M(),p.scrollTop=u.offsetTop-(s?8:50),t.chat=2,clearTimeout(t.hush),t.hush=setTimeout(()=>{t.chat&&=1},Math.min(9e3,1500+c.text.length*45)),s||h.focus({preventScroll:!0})}let ee=0;function te(e){if(!e)return;c(`robot`),y&&F(!1),y=e,x={x:t.x,z:t.z},e.chat=2,e.hush=setTimeout(()=>{e.chat===2&&(e.chat=1)},2500),w=1.4,C=0,g.disabled=!1,d.hidden=!0;let n=T.get(e);S=n?.past||[],f.querySelector(`h2`).textContent=e.who.name,f.style.setProperty(`--bot`,D(e)),f.setAttribute(`aria-label`,`Chat with ${e.who.name}, a robot`),p.replaceChildren(...n?.nodes||[]),n||j(`r`,e.who.hi),p.querySelectorAll(`.wait`).forEach(e=>e.remove()),M(),f.hidden=!1,document.body.classList.add(`chatting`),p.scrollTop=p.scrollHeight,h.placeholder=`Ask about Rishabh`,(s?f:h).focus({preventScroll:!0})}function F(e=!0){return y?(T.set(y,{past:S,nodes:[...p.childNodes]}),clearTimeout(y.hush),y.chat=0,y=null,f.hidden=!0,document.body.classList.remove(`chatting`),e&&l(),!0):!1}return m.onsubmit=e=>{e.preventDefault(),P(h.value)},f.querySelector(`.x`).onclick=()=>F(),d.onclick=()=>te(b),{get on(){return y},get tagged(){return b},start:te,close:F,nearest:()=>e.workers.reduce((e,t)=>E(t)<E(e)?t:e),ask:P,pick(t){let r=null,i=1e9;for(let a of e.workers){let e=t.distanceToPoint(v.set(a.x,(a.y||0)+1.1*a.k/.66,a.z)),o=v.distanceTo(n.position);e<.75&&E(a)<16&&o<i&&(i=o,r=a)}return r&&[r,i]},aim(e){return!y||w<=0?null:(w-=e,Math.atan2(y.x-t.x,-(y.z-t.z)))},stopAim(){w=0},step(r){y&&(Math.hypot(t.x-x.x,t.z-x.z)>8||y.ko>0)&&F();let i=null,a=6.5;if(r&&!y)for(let t of e.workers){if(t.ko>0)continue;let e=E(t)-(t===b?.8:0);e>a||(v.set(t.x,(t.y||0)+2.7*t.k,t.z).project(n),v.z>1||Math.abs(v.x)>.8||Math.abs(v.y)>.8||(a=e,i=[t,v.x,v.y]))}i?(i[0]!==b&&(b=i[0],d.textContent=`Ask ${b.who.name}${s?``:` (T)`}`,d.style.setProperty(`--bot`,D(b))),d.hidden=!1,d.style.transform=`translate(-50%,-100%) translate(${((i[1]+1)/2*innerWidth).toFixed(1)}px,${((1-i[2])/2*innerHeight-6).toFixed(1)}px)`):(b=null,d.hidden=!0)}}}var Cb=[[`cells`,`Find all 24 power cells`,24],[`places`,`Visit all 17 places`,17],[`trick`,`Land a trick`,1],[`loop`,`Drive the loop`,1],[`jump`,`Jump over 3 metres high`,1],[`chat`,`Ask a robot a question`,1],[`night`,`Drive at night`,1],[`rescue`,`Finish a rescue run`,1],[`badges`,`Win the 5 project challenges`,5]],wb={arrow:`Rescue`,net:`Cyber`,orbit:`Orbit`,gestro:`Motion`,omni:`Systems`},Tb=[[0,`Plain`,null],[6,`Blue spark`,[`#36c6ff`]],[12,`Fire`,[`#ff7a2e`,`#ffc23a`]],[18,`Candy`,[`#ff5fa8`,`#8a6bff`]],[24,`Rainbow`,[`#ff4d4d`,`#ffb02e`,`#5ee05e`,`#36c6ff`,`#a06bff`]]];function Eb({did:e,scene:t,nav:n,rover:r,store:i,fx:a,sound:o,say:s,places:c,calm:l,changed:u}){let d;try{d=JSON.parse(i.get(`quest`)||`{}`)}catch{d={}}d={cells:[],places:[],done:[],badges:[],trail:0,...d},Array.isArray(d.badges)||(d.badges=[]),Array.isArray(d.cells)||(d.cells=[]),Array.isArray(d.places)||(d.places=[]),Array.isArray(d.done)||(d.done=[]);let f=()=>{i.set(`quest`,JSON.stringify(d)),u?.()},p=a2(19),m=[],h=[];for(let e=0;e<n.road.length;e+=3)n.road[e]&&n.gap[e]>1.8&&h.push(e);for(let e=0;m.length<24&&e<9e3;e++){let t=h[p()*h.length|0],r=n.wx(t),i=n.wz(t),a=e<6e3?17:11;Math.hypot(r,i-50)<9||m.some(e=>Math.hypot(e[0]-r,e[1]-i)<a)||c.some(e=>e.pad&&Math.hypot(e.pad[0]-r,e.pad[1]-i)<4)||m.push([r,i])}let g=m.length,_=new ni,v=new hc(new Sl(.34,.34,.9,14),new gf({color:`#35e0ff`,emissive:`#12bfff`,emissiveIntensity:1.5,roughness:.25}),g),y=new hc(new Sl(.4,.4,.2,14),new gf({color:`#f0b042`,roughness:.3,metalness:.8}),g*2),b=document.createElement(`canvas`);b.width=b.height=64;{let e=b.getContext(`2d`),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(.35,`#555`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,64,64)}let x=new hc(new tf(3.2,3.2).rotateX(-Math.PI/2),new ms({map:new gl(b),color:`#22c8ff`,transparent:!0,opacity:.55,blending:2,depthWrite:!1}),g);for(let e of[v,y,x])e.frustumCulled=!1,t.add(e);let S=m.map(()=>0),C=0,w=0,T=0,E=0,D=e=>{if(d.done.includes(e))return;d.done.push(e);let t=Cb.find(t=>t[0]===e);o.play(`win`),s(`Goal reached: ${t[1]}.`,5200),a.burst(r.x,r.y+2.4,r.z),d.done.length===Cb.length&&(s(`You explored the whole city. Thank you for playing! Rishabh would love to hear from you.`,9e3),O=9),f()},O=0,k=()=>{let e=null,t=1e9;return m.forEach(([n,i],a)=>{if(d.cells.includes(a))return;let o=Math.hypot(n-r.x,i-r.z);o<t&&(t=o,e=[n,i])}),e};return r.studs(d.badges.length),{S:d,spots:m,near:k,get party(){return O},get left(){return g-d.cells.length},visit(e){c.some(t=>t.id===e)&&!d.places.includes(e)&&(d.places.push(e),o.play(`place`),s(`New place: ${c.find(t=>t.id===e).name}. ${d.places.length} of ${c.length}.`),d.places.length>=c.length&&D(`places`),f())},mark:D,setTrail(e){d.cells.length>=Tb[e][0]&&(d.trail=e,f())},reset(){Object.assign(d,{cells:[],places:[],done:[],badges:[],trail:0}),r.studs(0),f()},badge(t){wb[t]&&!d.badges.includes(t)&&(d.badges.push(t),e(`challenge`),r.studs(d.badges.length),o.play(`win`),a.burst(r.x,r.y+2.4,r.z),s(`${wb[t]} badge won. A new light glows on your rover.`,5200),d.badges.length===5&&D(`badges`),f())},got:e=>e[0]===`cells`?d.cells.length:e[0]===`places`?d.places.length:e[0]===`badges`?d.badges.length:+d.done.includes(e[0]),tick(t,n,i){O=Math.max(0,O-t),m.forEach(([c,u],p)=>{let m=d.cells.includes(p);if(!m&&i&&Math.hypot(c-r.x,u-r.z)<1.9&&Math.abs(r.y)<2.6){d.cells.push(p),e(`cell`),S[p]=1,o.play(`cell`,d.cells.length-1),a.burst(c,1.4,u),T=0;let t=d.cells.length,n=Tb.findIndex(e=>e[0]===t);n>0?(d.trail=n,o.play(`win`),s(`Power cell ${t} of ${g}. New trail unlocked: ${Tb[n][1]}.`,5200)):s(`Power cell ${t} of ${g}.`,2200),t===g&&D(`cells`),f()}S[p]>0&&(S[p]=Math.max(0,S[p]-t*2.6));let h=m?S[p]:1,b=1.05+(l?0:Math.sin(n*2+p*1.3)*.14)+(m?(1-h)*2.6:0),C=l?0:n*1.6+p;for(let[e,t,n]of[[v,p,0],[y,p*2,.5],[y,p*2+1,-.5]])_.rotation.set(.22,C,0,`YXZ`),_.position.set(0,n,0).applyEuler(_.rotation),_.position.x+=c,_.position.y+=b,_.position.z+=u,_.scale.setScalar(Math.max(h,1e-4)),_.updateMatrix(),e.setMatrixAt(t,_.matrix);_.rotation.set(0,0,0),_.position.set(c,.13,u),_.scale.setScalar(m?1e-4:1+(l?0:Math.sin(n*3+p)*.12)),_.updateMatrix(),x.setMatrixAt(p,_.matrix)});for(let e of[v,y,x])e.instanceMatrix.needsUpdate=!0;let u=Tb[d.trail]?.[2];if(u&&!l&&Math.abs(r.v)>3&&(w+=t)>.035){w=0,C=(C+1)%(u.length*5);let e=new q(u[C/5|0]),t=Math.sin(r.h),n=Math.cos(r.h);for(let i of[-.62,.62])a.puff(r.x-t*1.1+n*i,r.y+.32,r.z+n*1.1+t*i,(Math.random()-.5)*.5,.35,(Math.random()-.5)*.5,e.r*1.5,e.g*1.5,e.b*1.5,.75,.34,.75)}if(i&&Math.abs(r.v)<.5){if((T+=t)>26&&E<4){T=0,E++;let e=c.filter(e=>!d.places.includes(e.id)).sort((e,t)=>Math.hypot(e.x-r.x,e.z-r.z)-Math.hypot(t.x-r.x,t.z-r.z))[0];s(e&&E%2?`${e.name} is close by and new to you. Tap it to drive there.`:k()?`A power cell is glowing nearby. The map shows them as blue dots.`:`Try the stunt park across the west bridge.`,6e3)}}else T=0}}}function e8({scene:e,rover:t,life:n,nature:r,nav:i,fx:a,sound:o,say:s,pulse:c,salute:l,kit:u,mat:d,calm:f,isDark:p}){let m=new ni,h=new ri,g=null,_=42,v=``,y=[],b=(e,n)=>Math.hypot(e-t.x,n-t.z),x=new Y(u.drone,d),S=new Y(u.crt,d),C=new Y(new Sl(.7,.7,9,20,1,!0).translate(0,4.5,0),new ms({color:`#ffc65a`,transparent:!0,opacity:.3,blending:2,depthWrite:!1,side:2}));x.scale.setScalar(1.5),h.add(x,S,C);let w=new Y(new Cl(.55,26,8,1,!0).translate(0,-13,0),new ms({color:`#dff4ff`,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1}));w.frustumCulled=!1,h.add(w);let T=[`#e2452e`,`#f0a92e`,`#2f8fe0`,`#35c0a0`,`#ff7bb0`],E=new hc(new af(.62,14,10).scale(1,1.18,1),new gf({roughness:.28}),16),D=Array.from({length:16},(e,t)=>[Math.cos(t*2.4)*(1.5+t*.45),Math.sin(t*2.4)*(1.5+t*.45),2.2+t*7%5*.32,t*1.3]);D.forEach((e,t)=>E.setColorAt(t,new q(T[t%5]))),E.frustumCulled=!1,h.add(E);for(let e of h.children)e.visible=!1;e.add(h);let O=()=>{for(let e=0;e<6e3;e++){let e=Math.random()*i.road.length|0;if(!i.road[e]||i.gap[e]<2)continue;let t=i.wx(e),n=i.wz(e),r=b(t,n);if(r>13&&r<30)return[t,n]}return null},k={drop:{start(e){let t=O();if(!t)return!1;[e.x,e.z]=t,e.a=Math.random()*6.28,s(`Supply drop! Reach the gold light for a full boost tank.`,6e3),o.play(`launch`,.5,0),x.visible=S.visible=!0,e.down=!1},tick(e,n,r){let i=Z(e.t/3.4,0,1),c=Z((e.t-4.2)/3,0,1),l=(1-(1-(1-i)**2))*46+c*c*60;return x.position.set(e.x+Math.cos(e.a)*l,7.5+Math.sin(r*3)*.15+c*12,e.z+Math.sin(e.a)*l),x.rotation.y=-e.a+(c?Math.PI:0),x.visible=c<1,e.t<3.6?S.position.copy(x.position).y-=1.1:(e.v=(e.v||0)+20*n,S.position.y=Math.max(0,S.position.y-e.v*n),!e.down&&S.position.y<=0&&(e.down=!0,S.position.set(e.x,0,e.z),o.play(`land`,.7),C.position.set(e.x,0,e.z),C.visible=!0)),C.material.opacity=.24+.1*Math.sin(r*4),e.down&&b(e.x,e.z)<2.2&&t.y<2?(t.fuel=1,a.burst(e.x,1.2,e.z),o.play(`win`),s(`Boost tank full. Nice catch!`,3500),!0):e.t>38}},sky:{start(e){e.n=+!p(),e.n?(E.visible=!0,e.x=t.x+Math.sin(t.h)*14,e.z=t.z-Math.cos(t.h)*14,s(`Balloons! Somebody is celebrating.`,4e3)):(w.visible=!0,e.a=Math.random()*6.28,s(`A shooting star. Make a wish.`,4e3),o.play(`spark`,.4))},tick(e,n,r){if(e.n)return D.forEach(([t,n,i,a],o)=>{let s=-1+e.t*i;m.position.set(e.x+t+Math.sin(r*.8+a)*.7,s,e.z+n+Math.cos(r*.7+a)*.7),m.rotation.set(0,0,Math.sin(r+a)*.12),m.scale.setScalar(Z(s+1,.01,1)),m.updateMatrix(),E.setMatrixAt(o,m.matrix)}),E.instanceMatrix.needsUpdate=!0,e.t>24;let i=e.t/1.6,a=190-i*380,o=Math.sin(e.a),s=Math.cos(e.a);return w.position.set(t.x+s*a-o*150,120-i*46,t.z+o*a+s*150),w.quaternion.setFromUnitVectors(m.up,new G(-s*380,-46,-o*380).normalize()),w.material.opacity=Math.sin(Z(i,0,1)*Math.PI)*.95,i>=1}},signal:{start(e){e.n=0,s(`Signal test: watch the light cross the city.`,4e3)},tick(e){return e.t>e.n*1.4&&(c([[0,-7],[-46,6],[46,-20]][e.n%3]),e.n++),e.n>2}},dance:{start(e){if(e.w=n.workers.filter(e=>!e.R&&!e.chat&&!(e.ko>0)).sort((e,t)=>b(e.x,e.z)-b(t.x,t.z)).slice(0,5),!e.w.length||b(e.w[0].x,e.w[0].z)>26)return!1;e.old=e.w.map(e=>e.act),e.w.forEach(e=>{e.act=`dance`}),s(`The robots near you are having a dance break.`,4500),o.play(`win`)},tick(e){return e.t>16},end(e){e.w.forEach((t,n)=>{t.act=e.old[n]})}},boats:{start(e){e.n=0,s(`The robot boats salute you.`,4e3),o.play(`launch`,.7,0)},tick(e){if(e.t>e.n*.55){let t=r.boats[e.n%2],n=t.b.instanceMatrix.array,i=(e.n>>1)%t.n*16;l(n[i+12],n[i+14]),e.n++}return e.n>7}}},A=()=>{if(g){k[g.id].end?.(g),g=null;for(let e of h.children)e.visible=!1;_=60+Math.random()*60}},j=e=>{A();let t={id:e,t:0};if(k[e].start(t)===!1){k[e].end&&(t.w=[]);for(let e of h.children)e.visible=!1;return!1}return g=t,v=e,!0};return{begin:j,get now(){return g?.id||``},names:Object.keys(k),stop:A,tick(e,t,n){if(g){g.t+=e,k[g.id].tick(g,e,t)&&A();return}if(!n||f||(_-=e)>0)return;y.length||(y=Object.keys(k).sort(()=>Math.random()-.5));let r=y.pop();r===v&&y.length&&(r=y.pop()),j(r)||(_=6)}}}var t8=e=>{let t=document.createElement(`div`);return t.innerHTML=e,t};function n8(e,t,n,r){let i=document.createElement(`canvas`),a=Math.min(2,devicePixelRatio||1);i.width=t*a,i.height=n*a,i.style.aspectRatio=t+`/`+n,i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,r),e.append(i);let o=i.getContext(`2d`);return o.scale(a,a),[i,o,e=>{let r=i.getBoundingClientRect();return[(e.clientX-r.left)/r.width*t,(e.clientY-r.top)/r.height*n]}]}var r8={bg:`#0c1230`,line:`#3a4c98`,gold:`#ffb547`,silk:`#f5f3ff`,red:`#ff7a55`,go:`#8ce9ff`};function i8(e,t,n,r){let i=t8(`<p></p><span class="clock"></span>`);i.className=`goalbar`,e.append(i);let a=i.querySelector(`p`),o=i.querySelector(`.clock`),s=r,c=!1,l=!1,u=0,d,f=(e=n)=>{a.innerHTML=`<b>${t.has()?`${t.badge} badge won.`:`Challenge.`}</b> ${e}`,o.textContent=r?Math.ceil(s)+` s`:``,i.classList.toggle(`won`,l||t.has())};f();let p=()=>{let e=performance.now();s-=(e-u)/1e3,u=e,s<=0?(s=0,c=!1,clearInterval(d),f(`Time is up. Your next move starts the clock again.`),i.classList.add(`late`),s=r):o.textContent=Math.ceil(s)+` s`};return{get on(){return c||!r},move(){!r||c||l||(i.classList.remove(`late`),s=r,c=!0,u=performance.now(),f(),clearInterval(d),d=setInterval(p,100))},win(e){l||r&&!c||(l=!0,c=!1,clearInterval(d),t.win(),f(e))},stop(){clearInterval(d)}}}var a8={astar(e,t){e.append(t8(`<h3>Plan the route home</h3><p>Draw walls between the rover and home, then compare the two planners ARROW Lite can use.</p>`));let n=i8(e,t,`Build a maze. Make the A* route home at least 34 cells long, without closing it.`,40),r=new Uint8Array(336),i=!1,a,o;for(let e=3;e<12;e++)r[e*24+12]=1;let[s,c,l]=n8(e,384,224,`Grid with rover, walls and planned route`),u=t8(`<div class="row"><button data-a="0" aria-pressed="true">A*</button><button data-a="1" aria-pressed="false">Greedy</button><button data-a="c">Clear walls</button></div><p class="read" aria-live="polite"></p>`);e.append(u);let d=0,f=()=>{c.fillStyle=r8.bg,c.fillRect(0,0,384,224);let e=new Set(o.order.slice(0,d));for(let t=0;t<336;t++){let n=t%24*16,i=(t/24|0)*16;c.fillStyle=r[t]?r8.red:e.has(t)?`#3a4c98`:`#17214f`,c.fillRect(n+1,i+1,14,14)}d>=o.order.length&&o.path&&(c.strokeStyle=r8.gold,c.lineWidth=4,c.lineJoin=`round`,c.beginPath(),o.path.forEach(e=>c.lineTo((e%24+.5)*16,((e/24|0)+.5)*16)),c.stroke());for(let[e,t,n]of[[170,`R`,`#ff6b4f`],[189,`H`,r8.gold]])c.fillStyle=n,c.beginPath(),c.arc((e%24+.5)*16,((e/24|0)+.5)*16,9,0,7),c.fill(),c.fillStyle=`#0b1026`,c.font=`700 11px "Instrument Sans Variable",sans-serif`,c.textAlign=`center`,c.fillText(t,(e%24+.5)*16,((e/24|0)+.5)*16+4)},p=()=>{cancelAnimationFrame(a),o=t6(r,null,24,14,170,189,i),d=0;let e=()=>{if(d+=5,f(),d<o.order.length)a=requestAnimationFrame(e);else{let e=0;o.path?.forEach((t,n,r)=>{n&&(e+=Math.hypot(t%24-r[n-1]%24,(t/24|0)-(r[n-1]/24|0)))}),u.querySelector(`.read`).textContent=o.path?`${i?`Greedy`:`A*`} checked ${o.order.length} cells and found a route ${e.toFixed(1)} cells long.`:`No way through. Clear a gap in the walls.`,o.path&&!i&&e>=34&&n.win(`A ${e.toFixed(1)} cell route, and the rover still gets home.`)}};e()},m=null,h=e=>{let[t,n]=l(e),i=(n/16|0)*24+(t/16|0);i<0||i>=336||i===170||i===189||(m===null&&(m=+!r[i]),r[i]=m,d=1e9,f())};return s.style.touchAction=`none`,s.onpointerdown=e=>{n.move(),s.setPointerCapture(e.pointerId),m=null,h(e),s.onpointermove=h},s.onpointerup=s.onpointercancel=()=>{s.onpointermove=null,p()},u.onclick=e=>{let t=e.target.dataset.a;t&&(t===`c`?r.fill(0):(i=t===`1`,u.querySelectorAll(`[aria-pressed]`).forEach(t=>t.setAttribute(`aria-pressed`,t===e.target))),p())},p(),()=>{cancelAnimationFrame(a),n.stop()}},forest(e,t){e.append(t8(`<h3>You against the Random Forest</h3><p>Ten connections arrive at the router. Block the attacks, allow the real visitors. A forest of 25 small trees, trained in your browser just now, plays the same round.</p>`));let n=i8(e,t,`Get 8 of 10 right, or do at least as well as the forest.`,0),r=a2(Date.now()),i=[],a=[];for(let e=0;e<400;e++){let e=+(r()<.5);i.push(i6(r,e)),a.push(e)}let o=r6(i,a,25,4,r),s=0,c=0,l=0,u,d,f=t8(``);e.append(f);let p=[`Connections per second`,`Never completed`,`Ports touched`,`Data per connection`],m=[``,`%`,``,` KB`],h=(e=``)=>{s===10?((c>=8||c>=l)&&n.win(`You got ${c} of 10, the forest ${l}.`),f.innerHTML=`<p class="big">You ${c}, forest ${l}</p><p>${c>l?`You beat the machine.`:c===l?`A draw. Your instincts match 25 trees.`:`The forest wins this one.`} This is a toy version with four features. NetSentinel uses 100 trees and 41.</p><div class="row"><button data-g="again">Play again</button></div>`):(s++,d=+(r()<.5),u=i6(r,d),f.innerHTML=`<p class="read" aria-live="polite">${e||`Connection 1 of 10`}</p><dl class="pkt">${u.map((e,t)=>`<div><dt>${p[t]}</dt><dd>${e}${m[t]}</dd></div>`).join(``)}</dl><div class="row"><button data-g="0">Allow</button><button data-g="1" class="hot">Block</button></div>`)};f.onclick=e=>{let t=e.target.dataset.g;if(!t)return;if(t===`again`)return s=c=l=0,h();let n=o(u),r=+t===d;c+=r,l+=+(n>.5)===d,h(`${r?`Right`:`Wrong`}: that was ${d?`an attack`:`a real visitor`}. The forest said ${Math.round(n*100)}% attack. Score: you ${c}, forest ${l}. Connection ${Math.min(s+1,10)} of 10`)},h()},burn(e,t){e.append(t8(`<h3>Dodge the collision</h3><p>The dot is where the other satellite will pass. Push it outside the red danger circle with a small burn, using as little fuel as you can.</p>`));let n=i8(e,t,`Get safe by hand with 2.1 m/s of fuel or less.`,30),r=[1.1,-.6],i=[[2.1,.5],[-.4,1.5]],a=[0,0],o,[s,c]=n8(e,384,230,`Encounter view with danger circle and miss point`),l=t8(`<label>Along the orbit <input type="range" min="-4" max="4" step=".02" value="0" data-i="0"></label><label>Sideways <input type="range" min="-4" max="4" step=".02" value="0" data-i="1"></label><p class="read" aria-live="polite"></p><div class="row"><button data-p="1">Let the planner do it</button><button data-p="0">Reset</button></div>`);e.append(l);let u=()=>i.map((e,t)=>r[t]+e[0]*a[0]+e[1]*a[1]),d=e=>[192+e[0]*15,115-e[1]*15],f=[],p=e=>{let t=u(),n=Math.hypot(...t),r=Math.hypot(...a);c.fillStyle=r8.bg,c.fillRect(0,0,384,230),c.strokeStyle=`#1f2b62`,c.lineWidth=1;for(let e=0;e<384;e+=15)c.beginPath(),c.moveTo(e+12,0),c.lineTo(e+12,230),c.moveTo(0,e+10),c.lineTo(384,e+10),c.stroke();c.fillStyle=`rgba(224,86,43,.25)`,c.strokeStyle=r8.red,c.lineWidth=2,c.beginPath(),c.arc(192,115,75,0,7),c.fill(),c.stroke(),c.fillStyle=r8.silk,c.fillRect(185,110,14,10),c.fillStyle=`#6f8fe0`,c.fillRect(172,112,11,6),c.fillRect(201,112,11,6),c.strokeStyle=r8.gold,c.beginPath(),f.forEach(e=>c.lineTo(...d(e))),c.stroke();let[i,o]=d(t);c.fillStyle=n>=5?r8.go:r8.red,c.beginPath(),c.arc(i,o,7,0,7),c.fill(),l.querySelector(`.read`).textContent=`${e||``} Miss distance ${n.toFixed(2)} km ${n>=5?`(safe)`:`(needs 5 km)`}, fuel used ${r.toFixed(2)} m/s.`,l.querySelectorAll(`input`).forEach((e,t)=>{document.activeElement!==e&&(e.value=a[t])})};return l.onchange=()=>{let e=Math.hypot(...u()),t=Math.hypot(...a);e>=5&&t<=2.1&&n.win(`Safe by ${e.toFixed(2)} km with ${t.toFixed(2)} m/s.`)},l.oninput=e=>{n.move(),cancelAnimationFrame(o),a[e.target.dataset.i]=+e.target.value,f.push(u()),f.length>200&&f.shift(),p()},l.onclick=e=>{let t=e.target.dataset.p;if(t===void 0||(cancelAnimationFrame(o),a=[0,0],f=[u()],p(),t===`0`))return;let n=0,r=(e=.045)=>{let t=u();a=[0,1].map(n=>a[n]+e*(i[0][n]*t[0]+i[1][n]*t[1]))},s=()=>Math.hypot(...u()),c=()=>{n++;let e=s()<5&&n<60;if(e)r();else{a=a.map(e=>e*.985);let e=0;for(;s()<5&&e++<60;)r(.004)}f.push(u()),p(e?`Gradient ascent: climbing to safety.`:n<260?`Gradient descent: trimming fuel.`:`Done.`),n<260&&(o=requestAnimationFrame(c))};c()},f=[u()],p(),()=>{cancelAnimationFrame(o),n.stop()}},tilt(e,t){e.append(t8(`<h3>Be the glove</h3><p>Drag the pad the way you would tilt your hand and watch how the rover splits it between two motors.</p>`));let n=i8(e,t,`Tilt to each blue ring and hold it there. Five rings.`,25),r=[[0,-.72],[.66,-.3],[-.66,-.3],[.5,.55],[0,-.45]],i=0,a=0,[o,s,c]=n8(e,384,210,`Tilt pad and motor speed bars`),l=[0,0],u=!1,d,f=()=>{u||(l=l.map(e=>e*.85));let e=-l[1],t=l[0],o=e+t,c=e-t,p=Math.max(1,Math.abs(o),Math.abs(c));if(o/=p,c/=p,s.fillStyle=r8.bg,s.fillRect(0,0,384,210),s.strokeStyle=r8.line,s.lineWidth=2,s.beginPath(),s.arc(105,105,84,0,7),s.moveTo(21,105),s.lineTo(189,105),s.moveTo(105,21),s.lineTo(105,189),s.stroke(),i<r.length){let[e,t]=r[i],o=u&&Math.hypot(l[0]-e,l[1]-t)<.2;a=o?a+1:0,s.strokeStyle=o?`#6fe39a`:r8.go,s.lineWidth=3+a*.12,s.beginPath(),s.arc(105+e*84,105+t*84,25,0,7),s.stroke(),n.on||(i=0),a>32&&(a=0,++i===r.length&&n.win(`Five clean tilts. The rover would have followed every one.`))}s.fillStyle=r8.gold,s.beginPath(),s.arc(105+l[0]*84,105+l[1]*84,20,0,7),s.fill(),s.font=`600 13px "Instrument Sans Variable",sans-serif`,s.textAlign=`center`,[[`Left motor`,o,255],[`Right motor`,c,330]].forEach(([e,t,n])=>{s.fillStyle=`#17214f`,s.fillRect(n-18,25,36,140),s.fillStyle=t<0?r8.red:r8.go,s.fillRect(n-18,95,36,-t*70),s.fillStyle=r8.silk,s.fillText(e,n,184),s.fillText(Math.round(t*255),n,201)}),d=requestAnimationFrame(f)},p=e=>{let[t,n]=c(e),r=(t-105)/84,i=(n-105)/84,a=Math.max(1,Math.hypot(r,i));l=[r/a,i/a]};o.style.touchAction=`none`,o.onpointerdown=e=>{n.move(),o.setPointerCapture(e.pointerId),u=!0,p(e),o.onpointermove=p},o.onpointerup=o.onpointercancel=()=>{u=!1,o.onpointermove=null},f();let m=t8(`<p>Better still, use your real hand. Your camera drives the rover and the five towers outside copy your fingers.</p><div class="row"><button class="hot">Drive with my hand</button></div>`);return m.querySelector(`button`).onclick=()=>t.hand(!0),e.append(m),()=>{cancelAnimationFrame(d),n.stop()}},trigger(e,t){e.append(t8(`<h3>Watch a trigger work</h3><p>Sell or restock an item. The page only records the sale. The database rule changes the stock.</p>`));let n=i8(e,t,`Sell every shelf down to exactly 0. A refused sale resets the shelves.`,30),r={"Motor driver":6,"ESP32 board":4,"Ultrasonic sensor":9},i=t8(``);e.append(i);let a=[],o=()=>{i.innerHTML=`<table><thead><tr><th>Item</th><th>In stock</th><th></th></tr></thead><tbody>${Object.entries(r).map(([e,t])=>`<tr><td>${e}</td><td class="${t?t<4?`low`:``:`out`}">${t}${t?t<4?`, low`:``:`, out`}</td><td class="row"><button data-k="${e}" data-d="-2" aria-label="Sell 2 of ${e}">Sell 2</button><button data-k="${e}" data-d="5" aria-label="Buy 5 of ${e}">Buy 5</button></td></tr>`).join(``)}</tbody></table><ul class="log" aria-live="polite">${a.slice(0,3).map(e=>`<li>${e}</li>`).join(``)}</ul>`};return i.onclick=e=>{let{k:i,d:s}=e.target.dataset;if(!i)return;n.move();let c=r[i]+ +s;c<0?(a.unshift(`trg_BeforeSaleInsert stopped the sale: only ${r[i]} left.`),t.has()||Object.assign(r,{"Motor driver":6,"ESP32 board":4,"Ultrasonic sensor":9})):(r[i]=c,a.unshift(`${s<0?`trg_AfterSaleInsert`:`trg_AfterPurchaseInsert`} set ${i} to ${c}.`),Object.values(r).every(e=>!e)&&n.win(`Every sale counted by the database, none by the page.`)),o()},o(),()=>n.stop()}},o8={mail:`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M48 64c-26.5 0-48 21.5-48 48 0 15.1 7.1 29.3 19.2 38.4l208 156c17.1 12.8 40.5 12.8 57.6 0l208-156c12.1-9.1 19.2-23.3 19.2-38.4 0-26.5-21.5-48-48-48L48 64zM0 196L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-188-198.4 148.8c-34.1 25.6-81.1 25.6-115.2 0L0 196z"/></svg>`,phone:`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M160.2 25C152.3 6.1 131.7-3.9 112.1 1.4l-5.5 1.5c-64.6 17.6-119.8 80.2-103.7 156.4 37.1 175 174.8 312.7 349.8 349.8 76.3 16.2 138.8-39.1 156.4-103.7l1.5-5.5c5.4-19.7-4.7-40.3-23.5-48.1l-97.3-40.5c-16.5-6.9-35.6-2.1-47 11.8l-38.6 47.2C233.9 335.4 177.3 277 144.8 205.3L189 169.3c13.9-11.3 18.6-30.4 11.8-47L160.2 25z"/></svg>`,link:`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path fill="currentColor" d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>`,linkedin:`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="currentColor" d="M100.3 448l-92.9 0 0-299.1 92.9 0 0 299.1zM53.8 108.1C24.1 108.1 0 83.5 0 53.8 0 39.5 5.7 25.9 15.8 15.8s23.8-15.8 38-15.8 27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3zM447.9 448l-92.7 0 0-145.6c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7l0 148.1-92.8 0 0-299.1 89.1 0 0 40.8 1.3 0c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3l0 164.3-.1 0z"/></svg>`,github:`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M216.5 362.5c-66-8-112.5-55.5-112.5-117 0-25 9-52 24-70-6.5-16.5-5.5-51.5 2-66 20-2.5 47 8 63 22.5 19-6 39-9 63.5-9s44.5 3 62.5 8.5c15.5-14 43-24.5 63-22 7 13.5 8 48.5 1.5 65.5 16 19 24.5 44.5 24.5 70.5 0 61.5-46.5 108-113.5 116.5 17 11 28.5 35 28.5 62.5l0 52C323 491.5 335.5 500 350.5 494 441 459.5 512 369 512 257 512 115.5 397 0 255.5 0S0 115.5 0 257c0 111 70.5 203 165.5 237.5 13.5 5 26.5-4 26.5-17.5l0-40c-7 3-16 5-24 5-33 0-52.5-18-66.5-51.5-5.5-13.5-11.5-21.5-23-23-6-.5-8-3-8-6 0-6 10-10.5 20-10.5 14.5 0 27 9 40 27.5 10 14.5 20.5 21 33 21s20.5-4.5 32-16c8.5-8.5 15-16 21-21z"/></svg>`,instagram:`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="currentColor" d="M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>`,kaggle:`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path fill="currentColor" d="M304.2 501.5L158.4 320.3 298.2 185c2.6-2.7 1.7-10.5-5.3-10.5l-69.2 0c-3.5 0-7 1.8-10.5 5.3l-132.3 133.7 0-306c0-5-2.5-7.5-7.5-7.5L21.5 0C16.5 0 14 2.5 14 7.5l0 497c0 5 2.5 7.5 7.5 7.5l51.9 0c5 0 7.5-2.5 7.5-7.5l0-109 30.8-29.3 110.5 140.6c3 3.5 6.5 5.3 10.5 5.3l66.9 0c3.5 0 5.5-1 6-3l-1.4-7.6z"/></svg>`,leetcode:`<svg aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>`},s8=`modulepreload`,c8={},l8={},u8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},d8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return u8(c8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?l8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:s8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete l8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(l8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$=(e,t=document)=>t.querySelector(e),f8=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),p8=matchMedia(`(prefers-reduced-motion:reduce)`).matches,m8=matchMedia(`(pointer:coarse)`).matches,h8=m8||innerWidth<760,g8=location.hostname.endsWith(`.github.io`)||window.__mirror?`https://rishabh.trgcodes.workers.dev/api/`:`/api/`,_8=()=>{let e=tx.get(`visitor`);return/^[0-9a-f]{32}$/.test(e)||(e=[...crypto.getRandomValues(new Uint8Array(16))].map(e=>e.toString(16).padStart(2,`0`)).join(``),tx.set(`visitor`,e)),tx.get(`visitor`)===e?e:``},v8=()=>{try{let e=new URL(document.referrer).hostname;return e===location.hostname?``:e}catch{return``}},y8=async(e,t)=>{let n=await fetch(g8+e,t?{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t)}:{}),r=await n.json().catch(()=>({}));if(!n.ok)throw Error(r.error||`The city server did not answer. Try again in a minute.`);return r},b8=async(e,t,n)=>{for(let r of[0,2500,8e3,2e4]){r&&await new Promise(e=>setTimeout(e,r));try{let r=await fetch(`https://api.web3forms.com/submit`,{method:`POST`,keepalive:!0,headers:{"content-type":`application/json`,accept:`application/json`},body:JSON.stringify({access_key:e,subject:n,from_name:`Portfolio City`,...t})});if(r.ok&&(await r.json()).success)return!0;if(r.status>=400&&r.status<429)return!1}catch{}}return!1},x8={list:()=>{try{return JSON.parse(tx.get(`outbox`)||`[]`)}catch{return[]}},async send(e,t,n){if(!e)return;let r=Date.now();tx.set(`outbox`,JSON.stringify([...x8.list(),{id:r,key:e,d:t,subject:n}].slice(-5))),await b8(e,t,n)&&tx.set(`outbox`,JSON.stringify(x8.list().filter(e=>e.id!==r)))},flush(){let e=x8.list();tx.set(`outbox`,`[]`),e.forEach(e=>x8.send(e.key,e.d,e.subject))}},S8={arrow:[`Robotics`,`AI and ML`],gestro:[`Robotics`],net:[`AI and ML`,`Software`],orbit:[`AI and ML`],omni:[`Software`],billing:[`Software`],city:[`Software`]},C8=[`Driving`,`The look`,`Robots and dances`,`The projects`,`Circuits and sensors`,`Easy to use`],w8,T8=(e,t=3800)=>{$(`#toast`).textContent=e,clearTimeout(w8),t&&(w8=setTimeout(()=>$(`#toast`).textContent=``,t))},E8=[`#ff6b4f`,`#ffb547`,`#f5f3ff`,`#6f8fe0`,`#38c6c0`,`#b4577a`],ex=[`Hello from my robot`,`Great work`,`Love the rover`,`Let's build something`,`Good luck`,`I want one of these`],tx={get:e=>{try{return localStorage.getItem(e)||``}catch{return``}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},nx=tx.get(`name`),rx=tx.get(`mine`)||navigator.webdriver,ix=new Set,ax=[],ox,sx=Promise.resolve(),cx=()=>{if(clearTimeout(ox),!ax.length)return;let e=ax;ax=[],sx.then(()=>fetch(g8+`did`,{method:`POST`,keepalive:!0,headers:{"content-type":`text/plain`},body:JSON.stringify({id:_8(),did:e})})).catch(()=>{})},lx=e=>{rx||ix.has(e)||(ix.add(e),ax.push(e),clearTimeout(ox),ox=setTimeout(cx,4e3))};addEventListener(`pagehide`,cx),document.addEventListener(`visibilitychange`,()=>{document.hidden&&cx()}),document.addEventListener(`click`,e=>{e.target.closest?.(`a[target=_blank][href^="https"]`)&&lx(`link`)});var ux={links:T4.links,robots:[],scores:[],visits:0},dx=[[-20,12.8,-7,14,20],[102.4,3,31.5,9,15],[123.5,5.4,31,9,15]];(async function(){let e=(()=>{try{let e=document.createElement(`canvas`).getContext(`webgl2`,{powerPreference:`high-performance`}),t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``;return e.getExtension(`WEBGL_lose_context`)?.loseContext(),n}catch{return``}})();h8||/Intel|Mali|Adreno|SwiftShader|llvmpipe|Basic/i.test(e);let t;try{t=new Tv({canvas:$(`#view`),antialias:!/SwiftShader|llvmpipe|Basic/i.test(e)||!!window.__aa,powerPreference:`high-performance`})}catch{$(`#load`).innerHTML=`Your browser cannot show 3D. <a href="/resume" style="color:#ffb547">The resume has everything.</a>`,$(`#start`).hidden=!0;return}await Promise.all([`800 40px "Anybody Variable"`,`500 40px "Anybody Variable"`,`700 40px "Anybody Variable"`].map(e=>document.fonts.load(e))).catch(()=>{});let n=(()=>{let e=t.getContext(),n=e.getExtension(`WEBGL_debug_renderer_info`);return n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):``})(),r=h8||/Intel|Mali|Adreno|SwiftShader|llvmpipe|Basic/i.test(n)||!n,i={low:{name:`Low`,px:12e5,near:13,far:28,shade:4,r:1,q:0},medium:{name:`Medium`,px:27e5,near:18,far:42,shade:.7,r:1.5,q:1},high:{name:`High`,px:5e6,near:34,far:90,shade:.25,r:2,rich:1,q:2},ultra:{name:`Ultra`,px:9e6,near:60,far:150,shade:.1,r:2.5,rich:1,over:1.25,q:3}},a=/SwiftShader|llvmpipe|Basic/i.test(n)||!n?`low`:h8?`medium`:/RTX|Radeon(\(TM\))? RX [67-9]\d{3}|Apple M\d (Pro|Max|Ultra)/i.test(n)?`ultra`:r?`medium`:`high`,s=tx.get(`gfx`);i[s]||(s=``);let l=i[s||a],u=()=>Math.max(h8?1:Math.min(1,devicePixelRatio),Math.min(devicePixelRatio*(l.over||1),h8?Math.min(1.75,l.r):l.r,Math.sqrt(l.px/(innerWidth*innerHeight)))),d=u(),f=!!l.rich;if(t.setPixelRatio(d),t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.toneMapping=5,t.toneMappingExposure=1.05,tx.get(`plain`)){for(let e in i)i[e].q=0,i[e].rich=0;f=!1}else t.debug.onShaderError=(e,t,n,r)=>{console.warn(`shader`,e.getProgramInfoLog(t),e.getShaderInfoLog(r)),tx.set(`plain`,`1`);let i=!1;try{i=pa}catch{}tx.get(`plain`)&&!i&&location.reload()};let p=new fi,m=new Ep(50,1,.5,1100),h=new ag(t),_=new G(-52,50,34),v=(e=``)=>new mf({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:new q(`#1c6fdc`)},b:{value:new q(`#bfe0fa`)},s:{value:_.clone().normalize()},sc:{value:new q(`#fff0d2`)},k:{value:1},t:{value:0},nt:{value:0},mo:{value:new G(0,-1,0)}},vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.999999;}`,fragmentShader:`varying vec3 p;uniform vec3 a,b,s,sc,mo;uniform float k,t,nt;float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(p);float h=d.y,m=max(dot(d,s),0.);vec3 c=mix(b,a,smoothstep(-.02,.42,h));c+=sc*(pow(m,6.)*.22+pow(m,60.)*.5+pow(m,900.)*3.)*k;if(nt>.02&&h>0.){vec2 g=d.xz/(1.+h)*70.,i=floor(g);float r=h2(i);if(r>.955){vec2 o=fract(g)-.5-(vec2(h2(i+3.),h2(i+7.))-.5)*.6;c+=vec3(1.,.96,.88)*smoothstep(.13,.0,length(o))*nt*smoothstep(.02,.2,h)*(.45+.55*sin(t*(1.+r*30.-28.)+r*900.))*1.3;}float mm=dot(d,mo);c+=vec3(.95,.97,1.)*(smoothstep(.99905,.9993,mm)*(.85-.25*ns(d.xz*90.))*1.5+pow(max(mm,0.),90.)*.22)*nt;}vec2 q=d.xz/(h+.22)*1.6+t*.004;float cl=ns(q)*.5+ns(q*2.1)*.28+ns(q*4.3)*.15+ns(q*9.)*.07;float dn=smoothstep(.47,.64,cl)*smoothstep(.03,.16,h),lt=smoothstep(.5,.86,cl+.10*(ns(q*2.1+s.xz*.35)-.5));c=mix(c,mix(vec3(1.02),mix(a,vec3(.72,.77,.84),.75),lt)*mix(vec3(.035,.045,.10),vec3(1.),k)*mix(vec3(1.),sc,.85*(1.-smoothstep(.0,.9,sc.b))),dn*.94);${e}gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),y=v(),b=new Y(new af(300,32,20),y);p.add(b),b.renderOrder=2;{let e=new fi,n=v(`if(h<0.)c=mix(b*.7,vec3(.2,.27,.34),smoothstep(0.,-.25,h));`);e.add(new Y(new af(50,32,20),n));let r=(t,n,r,i,a,o,s)=>{let c=new Y(new tf(i,a),new ms({color:new q(o).multiplyScalar(s),side:2}));c.position.set(t,n,r),c.lookAt(0,0,0),e.add(c)};r(-26,22,18,14,14,`#fff2dc`,9),r(30,14,-16,16,10,`#cfe6ea`,2.2),t.toneMapping=0,p.environment=h.fromScene(e,.03).texture,t.toneMapping=5}let x={sky:new q(`#1c6fdc`),hor:new q(`#bfe0fa`),sun:3.6,hemi:.75,env:.7,glow:.42,lit:.9,sc:new q(`#fff0d2`)},S={sky:new q(`#101b3d`),hor:new q(`#33497d`),sun:1.25,hemi:.85,env:.27,glow:1.5,lit:1.5,sc:new q(`#a9b8ff`)},C={sky:new q(`#3b5aa6`),hor:new q(`#f3a982`),sc:new q(`#ff9a4a`),sun3:new q(`#ff8a3c`)};p.fog=new di(x.hor.clone(),.0026);let T=new mp(`#e2efff`,`#8d8f88`,1),E=new im(`#ffd3a0`,3.5);p.add(T,E,E.target),E.position.copy(_).multiplyScalar(1.6),E.castShadow=!0,E.shadow.autoUpdate=!1;let O=h8?2048:4096;E.shadow.mapSize.set(O,O),Object.assign(E.shadow.camera,{left:-88,right:88,top:74,bottom:-74,near:10,far:260}),E.shadow.bias=-5e-4,E.shadow.normalBias=.07,E.shadow.radius=1.3,function(e){let t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=e?256:512,i=new Float32Array(65536).map(n),a=new Float32Array(65536),s=(e,t,n)=>{let r=Math.floor(e),a=Math.floor(t),o=e-r,s=t-a;o=o*o*(3-2*o),s=s*s*(3-2*s);let c=(e,t)=>i[(t%n+n)%n*256+(e%n+n)%n],l=c(r,a),u=c(r+1,a),d=c(r,a+1),f=c(r+1,a+1);return l+(u-l)*o+(d+(f-d)*o-l-(u-l)*o)*s};for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=0,r=.5,i=8;for(let a=0;a<5;a++,r*=.5,i*=2)n+=r*s(t/256*i,e/256*i,i);a[e*256+t]=n}let l=(e,t)=>a[(Math.floor(t*256)&255)*256+(Math.floor(e*256)&255)],u=new Uint8Array(r*r*4*4),d=new Float32Array(r*r),f=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))))*n*(3-2*n),p=Array.from({length:34},()=>[n(),n(),n()*6.28,.03+n()*.12]),m=new Float32Array(r*r);for(let[e,t,n,i]of p)for(let a=0;a<i;a+=.5/r){let i=Math.floor((e+Math.cos(n)*a+1)*r)%r,o=Math.floor((t+Math.sin(n)*a+1)*r)%r;m[o*r+i]=1}let h=[(e,t,n)=>{let r=m[n];return[l(e*6,t*6)*.16-r*.22,(l(e,t)-.5)*.42+r*.25,.97+(l(e+.3,t)-.5)*.12+r*.05]},(e,t)=>{let n=l(e,t*24)*.6+l(e*2+.4,t*48)*.4;return[n*.28,(n-.5)*.7+(l(e,t)-.5)*.25,.96+(n-.5)*.3]},(e,t)=>{let n=f(.36,.28,l(e*4+.1,t*4)),r=l(e*2,t*2);return[r*.5+l(e*8,t*8)*.25-n*.9,n*.2+(r-.5)*.2,.97+(l(e,t)-.5)*.34-n*.16]},(e,t)=>{let n=Math.min(e,1-e),r=Math.min(t%.5,.5-t%.5),i=Math.min(n,r),a=f(.0095,.004,i),o=0;for(let n of[.035,.965])for(let r of[.035,.25,.465,.535,.75,.965])o=Math.max(o,f(.011,.006,Math.hypot(e-n,t-r)));let s=f(.52,.75,l(e*3,t*.5))*f(.5,0,.5-t%.5)*.1;return[l(e*8,t*8)*.05-a*1.6+o*.5,a*.4+s*1.4+(l(e,t)-.5)*.3,.985-a*.42-s-f(.03,.008,i)*.05]}];for(let e=0;e<4;e++){let t=e*r*r*4;for(let n=0;n<r;n++)for(let i=0;i<r;i++){let a=n*r+i,[o,s,c]=h[e](i/r,n/r,a);d[a]=o,u[t+a*4+2]=Math.max(0,Math.min(255,128+s*127)),u[t+a*4+3]=Math.max(0,Math.min(255,c*230))}let n=r/256*2.2;for(let e=0;e<r;e++)for(let i=0;i<r;i++){let a=e*r+i,o=(d[e*r+(i+1)%r]-d[e*r+(i+r-1)%r])*n,s=(d[(e+1)%r*r+i]-d[(e+r-1)%r*r+i])*n,c=1/Math.hypot(o,s,1);u[t+a*4]=128-o*c*127,u[t+a*4+1]=128-s*c*127}}let g=new Tn(u,r,r,4);g.format=w,g.wrapS=g.wrapT=En,g.minFilter=c,g.magFilter=o,g.generateMipmaps=!0,g.anisotropy=e?2:8,g.needsUpdate=!0,uy.uPbr.value=g;let _=document.createElement(`canvas`);_.width=_.height=512;let v=_.getContext(`2d`);for(let e=0;e<16;e++){let t=e%4*128,r=(e>>2)*128,i=e%5!=3,a=e%3==1;v.save(),v.beginPath(),v.rect(t,r,128,128),v.clip(),v.translate(t,r);let o=v.createLinearGradient(0,0,0,128);if((i?a?[`#dff1ff`,`#7fa6c8`,`#2a3e58`]:[`#fff0cf`,`#e0a45c`,`#5a3820`]:[`#2a2f44`,`#1d2134`,`#12141f`]).forEach((e,t)=>o.addColorStop(t/2,e)),v.fillStyle=o,v.fillRect(0,0,128,128),i&&(v.fillStyle=`#fff`,v.fillRect(24,8,34,5),v.fillRect(74,8,34,5)),v.fillStyle=i?`rgba(30,24,34,.72)`:`rgba(0,0,0,.4)`,e%4==0)for(let e=0;e<3;e++){v.fillRect(10,40+e*24,54,4);for(let t=0;t<5;t++)v.fillRect(13+t*10,40+e*24-8-n()*8,7,16)}if((e%4==1||e%4==2)&&(v.fillRect(16,92,96,7),v.fillRect(22,99,6,29),v.fillRect(100,99,6,29),v.fillRect(44,62,40,26),v.fillStyle=i?`#8fe9ff`:`#2b5a70`,v.fillRect(47,65,34,20)),e%4==3&&(v.beginPath(),v.arc(88,74,20,0,7),v.arc(74,60,13,0,7),v.fill(),v.fillRect(80,92,16,36)),e%6==2){v.fillStyle=i?`rgba(255,240,214,.8)`:`rgba(60,66,90,.8)`;for(let e=0;e<66;e+=7)v.fillRect(0,e,128,5)}v.restore()}let y=new gl(_);y.colorSpace=ut,y.wrapS=y.wrapT=En,y.anisotropy=4,uy.uRoom.value=y}(h8),Cy.near=l.near,Cy.far=l.far;let k=await yy(e=>{$(`#load`).textContent=`Building the city, ${Math.round(e*100)}%`}),A=await T3(p,k,h8),j=await x6();p.add(j.g);let M=function(e,t,n,r,i,a,o){let s=(o||[]).map(t=>{let n=new hc(t.geo,t.mat,7);return n.frustumCulled=!1,n.count=0,e.add(n),{...t,m:n,n:0}});{let[e,n,r]=function(e,t){let n=e.index.array,r=e.attributes.position,i=r.count,a=new Map,o=new Int32Array(i),s=e=>{for(;o[e]!==e;)e=o[e]=o[o[e]];return e};for(let e=0;e<i;e++){o[e]=e;let t=Math.round(r.getX(e)*500)+`_`+Math.round(r.getY(e)*500)+`_`+Math.round(r.getZ(e)*500);a.has(t)?o[e]=s(a.get(t)):a.set(t,e)}for(let e=0;e<n.length;e+=3){let t=s(n[e]);o[s(n[e+1])]=t,o[s(n[e+2])]=t}let c=new Map;for(let e=0;e<i;e++){let t=s(e);c.set(t,Math.max(c.get(t)??-9,r.getY(e)))}let l=[],u=[];for(let e=0;e<n.length;e+=3)(c.get(s(n[e]))<t?u:l).push(n[e],n[e+1],n[e+2]);let d=(t,n)=>{let i=new co;for(let t in e.attributes)i.setAttribute(t,e.attributes[t]);if(n){let e=r.array.slice();for(let t=1;t<e.length;t+=3)e[t]+=n;i.setAttribute(`position`,new ya(e,3))}return i.setIndex(new ya(new Uint16Array(t),1)),i.computeBoundingSphere(),i};return[d(l,0),d(u,.56),u.length]}(t.shin,-.55);r&&(t.shin=e,t.foot=n)}let c={},l=(n,a,o)=>c[n]=new wy(e,t[n],o?i:r,a,o);for(let[e,t]of[[`torso`,1],[`head`,1],[`pelvis`,1],[`uarm`,2],[`farm`,2],[`thigh`,2],[`shin`,2],[`foot`,2]])l(e,t*130,!0);let u=function(e,t){let n=[],r=[],i=[],a=[];for(let e=0;e<=14;e++)for(let t=0;t<=10;t++){let o=e/14,s=t/10*6.2832,c=1+(e%2?.1:-.06)*(e>0&&e<14);n.push(Math.cos(s)*c,.5-o,Math.sin(s)*c),r.push(Math.cos(s),0,Math.sin(s));let l=Math.min(1,Math.max(0,(o-.12)/.76));if(i.push(l*l*(3-2*l)),e<14&&t<10){let n=e*11+t;a.push(n,n+1,n+10+1,n+1,n+10+2,n+10+1)}}let o=new am,s=(e,t,n)=>o.setAttribute(e,new Sa(t,n));s(`position`,n,3),s(`normal`,r,3),s(`wt`,i,1),o.setIndex(a);let c=[`a0`,`a1`,`a2`,`b0`,`b1`,`b2`,`dim`].map(e=>{let n=new sc(new Float32Array(t*4),4);return n.setUsage(35048),o.setAttribute(e,n),n}),l=new gf({color:`#1b1d26`,roughness:.82,metalness:0});l.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float wt;attribute vec4 a0,a1,a2,b0,b1,b2,dim;vec3 skin(vec4 p){return mix(vec3(dot(a0,p),dot(a1,p),dot(a2,p)),vec3(dot(b0,p),dot(b1,p),dot(b2,p)),wt);}`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=normalize(skin(vec4(normal,0.)));`).replace(`#include <begin_vertex>`,`vec3 transformed=skin(vec4(position*vec3(dim.x,dim.y,dim.x),1.));`)};let u=new Y(o,l);u.frustumCulled=!1,u.receiveShadow=!0,e.add(u);let d=0,f=(e,t,n)=>{for(let r=0;r<3;r++){let i=c[e+r].array;i[n]=t[r],i[n+1]=t[4+r],i[n+2]=t[8+r]}};return{mesh:u,add(e,n,r,i){if(d>=t)return;let a=d++*4,o=n.elements,s=e.elements;f(0,s,a),f(3,o,a);for(let e=0;e<3;e++)c[e].array[a+3]=c[3+e].array[a+3]=o[12+e];c[6].array[a]=r,c[6].array[a+1]=i},flush(){if(o.instanceCount=d,u.visible=d>0,d)for(let e of c)e.clearUpdateRanges(),e.addUpdateRange(0,d*4),e.needsUpdate=!0;d=0}}}(e,a?90:240);for(let[e,t]of[[`dbody`,8],[`dhead`,8],[`dup`,32],[`dlow`,32],[`swingseat`,3],[`plank`,1],[`merrygo`,1],[`aw1`,7],[`aw2`,7],[`aw3`,7],[`aw4`,7],[`aturret`,14],[`aupper`,14],[`afore`,14],[`awrist`,14],[`agv`,8],[`drone`,12],[`train`,3],[`crt`,40],[`pcb`,24]])l(e,t);let d=document.createElement(`canvas`);d.width=d.height=64;{let e=d.getContext(`2d`),t=e.createRadialGradient(32,32,4,32,32,32);t.addColorStop(0,`rgba(14,18,26,.72)`),t.addColorStop(.55,`rgba(14,18,26,.34)`),t.addColorStop(1,`rgba(14,18,26,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}let f=new hc(new tf(1,1).rotateX(-c6/2),new ms({map:new gl(d),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),200);f.frustumCulled=!1,f.renderOrder=1,e.add(f);let p=0,m=new ni;m.rotation.order=`YXZ`;let h=(e,t,n,r,i=0,a=.04,o=0)=>{p>199||(m.position.set(e+.26*(1+o*.8),a,t-.2*(1+o*.5)),m.rotation.set(0,i,0),m.scale.set(n,1,r),m.updateMatrix(),m.matrix.toArray(f.instanceMatrix.array,p++*16))},g=new hc(new xl(.46,20).rotateX(-c6/2),new ms({color:`#262c44`,transparent:!0,opacity:.3,depthWrite:!1,side:2}),48);g.frustumCulled=!1,e.add(g);let _=0,v=new Float32Array(480).fill(-99),y=new Float32Array(480),b=new Float32Array(160),x=new co;x.setAttribute(`position`,new ya(v,3));let S=new pl(x,new cl({color:`#ffd48a`,size:.11,transparent:!0,blending:2,depthWrite:!1}));S.frustumCulled=!1,e.add(S);let C=0,w=(e,t,n)=>{let r=C++%160;v.set([e,t,n],r*3),y.set([(Math.random()-.5)*3,1+Math.random()*3,(Math.random()-.5)*3],r*3),b[r]=.5},T=new ms({color:`#fff1cf`,transparent:!0,blending:2,depthWrite:!1,map:(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`#fff`),n.addColorStop(.2,`#ffd9a0`),n.addColorStop(1,`#000`),t.fillStyle=n,t.fillRect(0,0,64,64),new gl(e)})()}),E=Array.from({length:4},()=>{let t=new ss(T);return t.visible=!1,e.add(t),t}),D=0,O=new h6,k=new h6,A=new h6,j=new h6,M=new h6,N=new ur,P=new an,ee=new m6,te=new m6(1,1,1),F=new m6,I=new yc,ne=new h6,re=new Ta,ie=new h6,L=(e,t,n,r,i,a,o=0,s=0)=>e.multiplyMatrices(t,A.compose(ee.set(n,r,i),P.setFromEuler(N.set(a,o,s,`YXZ`)),te)),ae=(e,t,n,r,i)=>O.compose(ee.set(e,t,n),P.setFromEuler(N.set(0,r,0)),F.set(i,i,i)),oe=(e,t,n,r)=>(re.center.set(e,t,n),re.radius=r,I.intersectsSphere(re)),se=e=>{let t=[],n=e.length,r=0;for(let i=0;i<n;i++){let a=e[i],o=e[(i+1)%n],s=f6(o[0]-a[0],o[1]-a[1]);t.push([a,o,s,r]),r+=s}return{seg:t,L:r}},ce=(e,t)=>{t=(t%e.L+e.L)%e.L;let n=e.seg.find(e=>t<=e[3]+e[2])||e.seg.at(-1),r=n[2]?(t-n[3])/n[2]:0;return[n[0][0]+(n[1][0]-n[0][0])*r,n[0][1]+(n[1][1]-n[0][1])*r,p6(n[1][0]-n[0][0],n[1][1]-n[0][1])]},le=(e,t,n)=>[0,1].map(r=>({x:e+(r?1:-1)*.78*s6(n),z:t-(r?1:-1)*.78*Q(n),ry:n+(r?-c6/2:c6/2),act:`talk`,side:r})),ue=[[-8.6,38.6],[-7.2,37.5],[-5.8,38.6]].map(([e,t])=>({x:e,z:t,ry:.35,act:`dance`})),de=[...n.workers,...le(7.6,24,.3),...le(-7.4,12,-.5),...le(7.6,-13,1.2),...le(33,26.4,.1),...ue].map((e,t)=>({k:.66,...e,ph:t*1.73,tint:g6[t%4],att:0,d:t*3,sp:0,R:e.path&&se(e.path),h:e.ry})),fe=[],pe=(...e)=>{for(let t=0;t<15;t++)fe[t]=e[t]};function me(e,t,n,r){let i=Q(n*1.8)*.02;pe(i,Q(n*.7)*.05,0,0,Q(n*.5)*.25,0,.08,.1+i,-.25,.08,-.1-i,-.25,.05+.04*Q(n*.45),.05*Q(n*.45),0);let a=fe;if(t===`type`)a[6]=-.62+Q(n*7)*.05,a[7]=.12,a[8]=-1+Q(n*9)*.08,a[9]=-.62+Q(n*8+1)*.05,a[10]=-.12,a[11]=-1+Q(n*10+2)*.08,a[3]=.22,a[4]=Q(n*.6)*.35;else if(t===`solder`)a[0]=.16,a[6]=-.75,a[7]=.2,a[8]=-1.05,a[9]=-.72+Q(n*1.3)*.14,a[10]=-.1+Q(n*.9)*.1,a[11]=-1+Q(n*1.7)*.16,a[3]=.34,a[4]=0;else if(t===`inspect`)a[6]=-.8,a[7]=.15,a[8]=-1.25,a[9]=-.45+Q(n*.8)*.5,a[10]=-.15,a[11]=-.7+Q(n*1.1)*.4,a[3]=.12+Q(n*.8)*.15,a[4]=Q(n*.55)*.5,a[1]=Q(n*.55-.5)*.14;else if(t===`carry`)a[6]=a[9]=-.85,a[7]=.05,a[10]=-.05,a[8]=a[11]=-.65;else if(t===`wave`)a[9]=-.2,a[10]=-2.35+Q(n*6)*.28,a[11]=-.25,a[2]=-.06,a[5]=.1;else if(t===`rest`)a[3]=.42,a[6]=a[9]=.02,a[7]=.06,a[10]=-.06,a[8]=a[11]=-.08,a[12]=.03,a[13]=0,a[4]=0;else if(t===`hammer`){let t=n/1.1%1,r=t<.6?_6(t/.6):t<.72?1-(t-.6)/.12:0;if(a[0]=.24-r*.22,a[3]=.3,a[4]=0,a[6]=-.7,a[7]=.2,a[8]=-.9,a[9]=-.6-r*1.9,a[10]=-.1,a[11]=-.45-r*.7,a[12]=.12-r*.08,t>.7&&!e.hit)for(let t=0;t<5;t++)w(e.x+Q(e.h)*.95,.95+(e.y||0),e.z+s6(e.h)*.95);e.hit=t>.7}else if(t===`talk`){let t=e.chat?e.chat===2:((r+e.x*.3)/2.7|0)%2===e.side;a[13]=.06*Q(n*.7),a[4]=Q(n*.9)*.12,t?(a[6]=-.72+.28*Q(n*3.1),a[7]=.25,a[8]=-1.15+.35*Q(n*4.3),a[9]=-.6+.3*Q(n*2.7+2),a[10]=-.3,a[11]=-1.2+.3*Q(n*3.7+1),a[3]=.05*Q(n*5),a[1]=.1*Q(n*1.6)):(a[6]=-.5,a[7]=-.12,a[8]=-1.55,a[9]=-.42,a[10]=.12,a[11]=-1.6,a[3]=.1+.1*l6(0,Q(n*3.4))*(Q(n*.8)>0),a[5]=.1*Q(n*.6))}else if(t===`stretch`){let e=Q(n*1.9);a[0]=-.1,a[2]=e*.2,a[13]=-e*.07,a[6]=a[9]=-.12,a[7]=2.75,a[10]=-2.75,a[8]=a[11]=-.18,a[3]=-.25,a[12]=.01}else if(t===`think`)a[9]=-1,a[10]=.32,a[11]=-2,a[6]=-.45,a[7]=-.1,a[8]=-1.5,a[3]=.12,a[4]=.35*Q(n*.7),a[5]=.14,a[13]=.07;else if(t===`cheer`){let e=Q(n*3.2),t=Q(n*.5)>0;a[3]=-.25,a[13]=.07*e,a[12]=.05+.08*d6(e),a[6]=a[9]=-.2,a[7]=t?2.3+.3*e:.5,a[10]=-2.3+.3*e,a[8]=t?-.3:-1.6,a[11]=-.35,a[4]=.2*e}else if(t===`dance`){let e=r*1.9*c6,t=Q(e),n=(r*1.9/8|0)%3;if(a[1]=.32*t,a[2]=.07*t,a[5]=-.14*t,a[3]=.1*d6(s6(e)),a[4]=-.2*t,a[13]=.1*t,a[12]=.06+.17*d6(s6(e)),n===0)a[6]=a[9]=-.2,a[7]=2+.45*t,a[10]=-2+.45*t,a[8]=a[11]=-.45;else if(n===1)a[6]=-1.15+.55*t,a[9]=-1.15-.55*t,a[7]=.2,a[10]=-.2,a[8]=a[11]=-1.35;else{let n=Q(e+.9);a[6]=a[9]=-.1,a[7]=1.4+.4*t,a[10]=-1.4+.4*n,a[8]=-.2-.9*l6(0,t),a[11]=-.2-.9*l6(0,-n)}}}let he={groove:1,floss:1,disco:1,wave:1,cheer:1};function ge(e,t){let n=t*1.9*c6,r=Q(n),i=ot(),a=0,o=0;if(e===`groove`||e===`cheer`||e===`wave`){me({},e===`groove`?`dance`:e,t,t);for(let e=0;e<15;e++)i[e]=fe[e];e===`cheer`&&(o=l6(0,Q(t*6.4))*.35)}else if(e===`floss`){let e=(t*1.9|0)%4==3?-1:1;i[13]=.2*r,i[2]=-.1*r,i[6]=-.32*e,i[9]=-.32*e,i[7]=.1+.75*r,i[10]=-.1+.75*r,i[8]=i[11]=-.08,i[12]=.1+.06*d6(s6(n)),i[4]=.12*r}else if(e===`robot`){let e=t*1.6,n=e|0,r=u6(1,(e-n)*5),a=e=>[[.5,-1.5,-1.5,0,-.2],[-.5,0,-.2,-1.5,-1.5],[0,-1.5,0,-1.5,0],[.35,-.2,-1.5,-2.6,-.4]][(e%4+4)%4],o=a(n-1),s=a(n),c=o.map((e,t)=>r2(e,s[t],r));i[1]=c[0],i[4]=-c[0],i[6]=c[1],i[8]=c[2],i[9]=c[3],i[11]=c[4],i[7]=.15,i[10]=-.15,i[12]=.08*(1-r)}else if(e===`disco`){let e=(t*1.9|0)%2,r=_6(Z(t*1.9%1*3,0,1)),a=e?r:1-r;i[9]=r2(-.7,-.2,a),i[10]=r2(.6,-2.5,a),i[11]=r2(-.7,-.05,a),i[6]=.1,i[7]=.75,i[8]=-1.7,i[13]=r2(.12,-.12,a),i[2]=r2(-.1,.12,a),i[5]=r2(.15,-.2,a),i[12]=.1+.08*d6(s6(n))}else if(e===`twirl`){let e=t%2.4/2.4;a=_6(Z((e-.15)/.6,0,1))*c6*4;let n=Q(Z((e-.1)/.75,0,1)*c6);i[7]=.2+1.35*n,i[10]=-.2-1.35*n,i[6]=i[9]=0,i[8]=i[11]=-.2,i[12]=.22*(1-n),o=n*.22,i[3]=-.15*n}else if(e===`bow`){let e=_6(Z(Q(t%3/3*c6)*1.6,0,1));i[0]=.95*e,i[3]=.2*e,i[6]=-.9*e,i[7]=-.35*e,i[8]=-1.3*e,i[9]=.5*e,i[10]=-.3*e,i[12]=.05*e}return[i,a,o]}let _e=[0,0,0],ve=(e,t,n,r)=>{if(e<n){let r=e/n;_e[0]=t*(1-2*r),_e[2]=r<.16?-.32*(1-r/.16):r>.66?.75*_6((r-.66)/.34):0,_e[1]=l6(0,_e[2])*.2+l6(0,-_e[2])*.1}else{let i=(e-n)/(1-n);_e[0]=r2(-t,t,_6(i)),_e[1]=r2(.15,.032,i)+Q(c6*i)*(.13+r*.3),_e[2]=r2(.75,-.32,_6(i))}};function ye(e,t,n=0,r=0,i=0,o=9,s=0,l=0){let d=e[12],f=e[13]*-.9,p=s?1.45-1.36*(1-s6(d))-(.085+l*.06)*r+s6(2*n)*.025*r:1.47+d6(s6(n))*.05*r-1.36*(1-s6(d)),m=f6(O.elements[12]-Cy.x,O.elements[13]-Cy.y,O.elements[14]-Cy.z)<(a?14:24);if(L(k,O,f,p,s?l*.06:0,0,s?Q(n)*-.1*r:0,e[13]),c.pelvis.add(k,t),L(j,k,0,.13,0,e[0],e[1],e[2]-e[13]*.7),o>1&&c.torso.add(j,t),L(M,j,0,1.18,0,e[3],e[4],e[5]),o>3&&(c.head.add(M,t),m&&u.add(M,ie.copy(j)&&((e,t)=>(e.elements[12]=t.elements[12],e.elements[13]=t.elements[13],e.elements[14]=t.elements[14],e))(ie,M),.1,.26)),o>2)for(let[n,r]of[[1,6],[-1,9]])L(M,j,n*.6,.86,0,e[r],0,e[r+1]),c.uarm.add(M,t),ie.copy(M),L(M,M,0,-.56,0,e[r+2]),c.farm.add(M,t),m&&u.add(ie,M,.083,.3);if(s){let i=.5+l*.06,a=2*c6*s,o=Z(2*i/a,.22,.62),d=s6(e[13]),h=Q(e[13]);for(let e of[1,-1]){ve(((n-c6/2)/(2*c6)+(e>0?0:.5)+99)%1,i,o,l);let a=f+e*.17*d+.08*h,s=p+e*.17*h-.08*d,g=l*.06,_=e*.185,v=.197+_e[1]*r,y=_e[0]*r+(1-r)*e*.03,b=_e[2]*r,x=_-a,S=v-s,C=y-g,w=Z(f6(x,S,C),.3,1.197),T=Math.asin(Z(x/w,-.6,.6)),E=p6(C,-S),D=Math.acos(Z((.4096+w*w-.3136)/(1.28*w),-1,1)),k=c6-Math.acos(Z((.4096+.3136-w*w)/.7168,-1,1));L(M,O,a,s,g,-E-D,0,T),c.thigh.add(M,t),ie.copy(M),L(M,M,0,-.64,0,k),c.shin.add(M,t),m&&u.add(ie,M,.098,.3),ie.copy(M),L(M,M,0,-.56,0,b+E+D-k,0,-T),c.foot.add(M,t),m&&u.add(ie,M,.085,.2)}}else for(let a of[1,-1]){let o=n+(a>0?0:c6),s=Q(o)*.55*r,l=l6(0,s6(o))*.95*r+.05;L(M,k,a*.17,-.08,0,-s-.02-d-i*1.45,0,-e[13]*1.6),c.thigh.add(M,t),L(M,M,0,-.64,0,l+d*1.9+i*1.4),c.shin.add(M,t),L(M,M,0,-.56,0,0),c.foot.add(M,t)}}let be=null;function xe(e,t,n,r,i,a){e.ox||=0,e.oz||=0;let o=i+e.ox,s=a+e.oz,c=o-n.x,l=s-n.z,u=f6(c,l),d=Q(n.h),f=s6(n.h),p=d*n.v+f*n.s,m=d*n.s-f*n.v;if(u<n.R+r&&n.y<1.7&&!n.loop&&!(e.ko>0&&e.ko<.5)){let t=u>.01?c/u:1,i=u>.01?l/u:0,a=p*t+m*i;e.ox+=t*(n.R+r-u),e.oz+=i*(n.R+r-u),a>5&&(e.ko=.001,e.kv=[t*a*.75+p*.25,i*a*.75+m*.25],e.ka=p6(e.kv[0],e.kv[1]),e.kh=u6(1,a/15),n.v*=.8,be?.(a))}if(e.ko>0){if(e.ko+=t,e.ko<.8){let n=Math.exp(-2.2*t);e.ox+=e.kv[0]*t,e.oz+=e.kv[1]*t,e.kv[0]*=n,e.kv[1]*=n}e.ko>3&&(e.ko=0)}else{let i=f6(e.ox,e.oz);if(i>.02&&u>n.R+r+.6){let n=u6(1,1.5*t/i);e.ox-=e.ox*n,e.oz-=e.oz*n,e.back=u6(1,i)}else e.back=0}let h=e.ko||0;return e.tip=h?h<.45?_6(h/.45):h<1.9?1:1-_6(Z((h-1.9)/.9,0,1)):0,e.fly=h&&h<.6?Q(h/.6*c6)*1.1*e.kh:0,[i+e.ox,a+e.oz]}let Se=(e,t,n,r,i,a)=>{if(ae(t,n+e.fly,r,i,a),e.tip>.001){let o=e.tip*1.5;A.makeRotationAxis(ee.set(s6(e.ka),0,-Q(e.ka)),o),O.compose(ee.set(0,e.tip*.28,0),P.setFromEuler(N.set(0,i,0)),F.set(a,a,a)).premultiply(A),O.elements[12]+=t,O.elements[13]+=n+e.fly,O.elements[14]+=r}},Ce={type:1,solder:1,inspect:1,wave:1,rest:1};function we(e,t,n,r){if(e.R){let n=f6(r.x-e.x,r.z-e.z)<4.6;e.sp=i2(e.sp,n||e.chat||e.ch>0||e.ko>0?0:1.5,5,t),e.d+=e.sp*t;let[i,a,o]=ce(e.R,e.d);e.x=i,e.z=a,e.chat||(e.h+=v6(e.h,o)*(1-Math.exp(-7*t)))}let i=e.R?ce(e.R,e.d)[0]:e.bx??=e.x,o=e.R?ce(e.R,e.d)[1]:e.bz??=e.z;[e.x,e.z]=xe(e,t,r,.42,i,o);let s=py.uBeat.value;e.ch>0?e.ch-=t:s.w>.2&&d6(f6(e.x-s.x,e.z-s.y)-s.z)<2&&(e.ch=1.15);let l=r.x-e.x,u=r.z-e.z,d=f6(l,u),f=e.chat||e.act===`dance`||e.act===`talk`||e.act===`hammer`||e.act===`cheer`;if(e.chat?e.h+=v6(e.h,p6(l,u))*(1-Math.exp(-6*t)):e.R||(e.h+=v6(e.h,e.ry)*(1-Math.exp(-4*t))),e.att=i2(e.att,+(d<9&&!e.still&&!f),3.5,t),!oe(e.x,1.2,e.z,1.8)||f6(gt.x-e.x,gt.z-e.z)>(a?62:95))return;let p=n+e.ph,m=e.att,g=Z(e.sp/1.5,0,1),_=e.d*4.6,v=Q(_)*g,y=(+p+e.ph*5)%21;if(!e.chat&&r.bot&&r.emote&&he[r.emote]&&!e.R&&!(e.ko>0)&&f6(r.x-e.x,r.z-e.z)<13){let[e]=ge(r.emote,r.emoteT);for(let t=0;t<15;t++)fe[t]=e[t]}else me(e,e.chat&&e.act!==`carry`?`talk`:Ce[e.act]&&y<3.3&&m<.3?((p+e.ph*5)/21|0)%2&&e.act!==`rest`?`think`:`stretch`:e.act,p,n);let b=fe;if(g>.02&&(e.act!==`carry`&&(b[6]=r2(b[6],-v*.62,g),b[7]=.08,b[8]=r2(b[8],-.45,g),b[9]=r2(b[9],v*.62,g),b[10]=-.08,b[11]=r2(b[11],-.45,g)),b[0]+=g*.06,b[1]=r2(b[1],-v*.1,g),b[12]*=1-g,b[13]=r2(b[13],v*.03,g)),m>.01){e.act!==`carry`&&(b[9]=r2(b[9],-.2,m),b[10]=r2(b[10],-2.3+Q(p*7)*.3,m),b[11]=r2(b[11],-.3,m)),b[3]=r2(b[3],.1,m);let t=Z(v6(e.h,p6(l,u)),-1.25,1.25);b[4]=r2(b[4],t,m),b[1]=r2(b[1],t*.25,m)}if(e.ch>0){let t=1-e.ch/1.15;t<.22?b[12]=.3:(b[12]=t>.82?.24:.02,b[14]=Q(c6*Z((t-.22)/.6,0,1))*.55,e.act!==`carry`&&(b[6]=b[9]=-.15,b[7]=2.5,b[10]=-2.5,b[8]=b[11]=-.3),b[3]=-.2)}let x=e.P||=fe.slice(),S=1-Math.exp(-15*t);for(let e=0;e<15;e++)x[e]+=(b[e]-x[e])*S;e.tip>.05&&(x[7]=r2(x[7],1.5,.3),x[10]=r2(x[10],-1.5,.3)),Se(e,e.x,(e.y||0)+x[14],e.z,e.h,e.k),ye(x,e.tint,_+(e.back?n*7:0),l6(g,e.back||0),0,9,e.tip>.02||e.fly>.02?0:1/4.6/e.k),e.act===`carry`&&(L(M,j,0,.15,.82,0),c.crt.add(M)),h(e.x,e.z,1.5-x[14]*.6,1.2-x[14]*.5,e.h,(e.y||0)+.05),e.act===`solder`&&m<.4&&y>4&&Q(p*2.1)>.72&&Math.random()<t*14&&w(e.x+Q(e.h)*.95,1.12,e.z+s6(e.h)*.95)}let Te=n.dogs.map((e,t)=>({R:se(e.path),d:t*7,sp:0,h:0,x:e.path[0][0],z:e.path[0][1],ph:t*2}));function Ee(e,t,n,r){let i=(n+e.ph*6.5)%18<5||f6(r.x-e.x,r.z-e.z)<5;e.sp=i2(e.sp,i?0:3.1,4,t),e.d+=e.sp*t;let[a,o,s]=ce(e.R,e.d);if(e.h+=v6(e.h,s)*(1-Math.exp(-6*t)),[e.x,e.z]=xe(e,t,r,.75,a,o),!oe(e.x,.8,e.z,1.4))return;let l=Z(e.sp/3,0,1),u=e.d*3.3,d=1-l,f=d>.8?_6(Z(Q(n*1.25+e.ph)*2.2,0,1)):0,p=d*Q(n*11)*.045;Se(e,e.x,0,e.z,e.h,.82),L(k,O,0,1+Q(u*2)*.035*l-d*.12,0,-.24*d,p,Q(u)*.03*l+f*.05),c.dbody.add(k);let m=Z(v6(e.h,p6(r.x-a,r.z-o)),-1.2,1.2)*d;L(M,k,0,.16,.72,Q(u*2)*.06*l+d*.2,m+Q(n+e.ph)*.15,d*Q(n*3)*.12),c.dhead.add(M);for(let[e,t,r]of[[1,1,0],[-1,1,c6],[1,-1,c6],[-1,-1,0]]){let i=Q(u+r)*l,a=l6(0,s6(u+r))*l,o=t<0?d:0,s=e>0&&t>0?f:0;L(M,k,e*.42,0,t*.55,-.42-i*.42-o*.5+d*.24-s*(.95+Q(n*8)*.22)),c.dup.add(M),L(M,M,0,-.5,0,.84+a*.6+o*.75+s*.35),c.dlow.add(M)}h(e.x,e.z,1.5,2.1,e.h)}let et=n.arms.map((e,t)=>({...e,ph:t*2.1,cy:0,r:2.4,h:1}));et.push({x:n.big[0],z:n.big[1],y:.7,ry:0,k:2.3,act:`track`,cy:0,r:2.6,h:2,ph:0});function tt(e,t,n,r){let i=(n+e.ph)%6,a,o,s,l=!1;if(e.act===`track`){let t=r.x-e.x,i=r.z-e.z,c=f6(t,i)/e.k;c<15?(s=p6(t,i),a=Z(c-.7,1.5,3.3),o=c<5?.85:1.5+(c-5)*.1):(s=e.ry+Q(n*.3)*1.4,a=2.4+Q(n*.7)*.5,o=1.4+Q(n*.9)*.6)}else if(e.act===`pick`){let t=i<1.4?0:i<2.6?_6((i-1.4)/1.2):i<4.4?1:1-_6(Z((i-4.4)/1.4,0,1));s=e.ry+t*1.9,a=2.5,o=i<1.1||i>3&&i<4?.75:1.7}else if(e.act===`inspect`)s=e.ry+Q(n*.5)*.5,a=3+Q(n*.8)*.2,o=1.6+Q(n*.65)*.8;else{l=i>1.5&&i<3.9;let t=l?(i-1.5)/2.4-.5:0;s=e.ry+t*.5+(i>4.4&&i<5.4?.5:0),a=2.25,o=l?.72:1.5}if(e.vy=(e.vy||0)+(v6(e.cy,s)*34-(e.vy||0)*8.2)*t,e.cy+=e.vy*t,e.r=i2(e.r,a,5,t),e.h=i2(e.h,o,5,t),!oe(e.x,2*e.k,e.z,4*e.k))return;let[u,d]=n6(e.r,e.h-.86+1,1.9,1.72,-1),f=c6/2-u,p=-d;if(ae(e.x,e.y,e.z,e.cy,e.k),c.aturret.add(O),L(k,O,0,.86,0,f),c.aupper.add(k),L(j,k,0,1.9,0,p),c.afore.add(j),L(M,j,0,1.72,0,c6-f-p,l?0:Q(n)*.6),c.awrist.add(M),e.act===`pick`&&i>1.1&&i<3.9&&(L(A,M,0,1.3,0,c6),c.crt.add(A)),l){if(ee.set(0,.95,0).applyMatrix4(M),D<4&&Math.random()<.8){let e=E[D++];e.position.copy(ee),e.scale.setScalar(.9+Math.random()*1.3),e.visible=!0}Math.random()<t*40&&w(ee.x,ee.y,ee.z)}}let nt=[[[-44.2,30.2],[44.2,30.2],[44.2,-44.2],[-44.2,-44.2]],[[44.2,-21.8],[1.8,-21.8],[1.8,-2.4],[6.2,1.6],[11,4.2],[44.2,4.2]],[[-1.8,33.8],[-47.8,33.8],[-47.8,-18.2],[-1.8,-18.2]]].flatMap((e,t)=>[0,.5].map(n=>{let r=se(e);return{R:r,d:r.L*n+t*9,sp:0,h:0,x:999,z:999}}));function rt(e,t,n,r){let i=r.x-e.x,a=r.z-e.z,o=f6(i,a),s=i*Q(e.h)+a*s6(e.h);e.bump=i2(e.bump||0,0,5,t);let l=e.sp,u=nt.some(t=>t!==e&&f6(t.x-e.x,t.z-e.z)<5.4&&(t.x-e.x)*Q(e.h)+(t.z-e.z)*s6(e.h)>1.5),d=o<6&&s>-.5||u;e.wait=d&&r.auto&&o<9?((e.wait||0)+t)%4.6:0,e.sp=i2(e.sp,e.wait>2.4?-2.6:d?0:4.4,3,t),e.tip=i2(e.tip||0,Z((e.sp-l)/t*.011,-.09,.09),7,t),e.d+=e.sp*t;let[f,p,m]=ce(e.R,e.d);{let n=s6(m),i=-Q(m),a=e=>!x3(f+n*e*2.4,p+i*e*2.4)&&!b3.some(t=>d6(f+n*e*1.6-t.x)<t.hw+1.2&&d6(p+i*e*1.6-t.z)<t.hd+1.2),s=r.auto&&o<10?a(1)?1.6:a(-1)?-1.6:0:0;e.side=i2(e.side||0,s,2.6,t),f+=n*e.side,p+=i*e.side}e.x=f,e.z=p,e.h+=v6(e.h,m)*(1-Math.exp(-5*t)),oe(f,.8,p,1.7)&&(O.compose(ee.set(f,Q(e.d*1.9)*.012+.012,p),P.setFromEuler(N.set(-e.tip,e.h,Q(e.d*1.3)*.008+(e.bump||0)*.22*Q(n*24),`YXZ`)),F.set(.92,.92,.92)),c.agv.add(O),h(f,p,2.3,2.9,e.h))}let it=Array.from({length:a?6:10},(e,t)=>({a:t*2.4,R:16+t*7.3%34,y:9.6+t%4*2.6,v:(t%2?1:-1)*(.05+t%3*.018),cx:(t%3-1)*9,cz:-8+t%4*5}));function at(e,t,n){e.a+=e.v*t*2.2;let r=e.cx+s6(e.a)*e.R,i=e.cz+Q(e.a)*e.R*.8,a=e.y+Q(n*1.3+e.R)*.25+Q(n*.53+e.R*2)*.4;if(oe(r,a,i,1.5)){O.compose(ee.set(r,a,i),P.setFromEuler(N.set(.14+Q(n*1.7+e.R)*.05,p6(-Q(e.a)*e.v,s6(e.a)*e.v*.8),Q(n*.9+e.R)*.1+Q(n*2.3+e.R)*.05,`YXZ`)),F.set(1,1,1)),c.drone.add(O);for(let e of[-1,1])for(let t of[-1,1])k.makeTranslation(e*.7,.17,t*.7).premultiply(O),k.toArray(g.instanceMatrix.array,_++*16)}}let ot=(e={})=>{let t=[0,0,0,0,0,0,0,.1,-.12,0,-.1,-.12,.03,0,0];for(let n in e)t[n]=e[n];return t},R=new h6,st=new h6,ct=(e,t,n,r,i=0,a=0,o=0,s=1)=>e.compose(ee.set(t,n,r),P.setFromEuler(N.set(i,a,o,`YXZ`)),F.set(s,s,s)),lt={base:1,wheelL:2,wheelR:2,laser:3,shell:4,visor:5};function ut(e,t,n){for(let r of s){let i=lt[r.name]||3;i>t||(ct(st,r.cx,r.cz+(i===t?n:0),0),r.m.setMatrixAt(r.n++,st.premultiply(e)))}}function z(e,t,n){for(let r=1;r<=Math.min(4,t);r++)ct(st,0,r===t?n:0,0),c[`aw`+r].add(st.premultiply(e))}let dt={P:null,g:0,look:0},ft=new q(`#ffb547`),B=e4,pt=se(n.track),mt=0,ht=[],gt={x:0,z:0};return{sleeves:u,footM:[c.foot.hi.m,c.foot.lo?.m].filter(Boolean),casters:[...s.map(e=>e.m),...Object.values(c).flatMap(e=>[e.hi.m,e.lo?.m]).filter(Boolean)],blobM:f.material,set onHit(e){be=e},workers:de,agvs:nt,dogs:Te,extra:ht,blob:h,setCam(e){gt=e.position,ne.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),I.setFromProjectionMatrix(ne)},tick(e,t,r){p=_=D=0;for(let n of de)we(n,e,t,r);for(let n of ht)n.hide||we(n,e,t,r);for(let n of Te)Ee(n,e,t,r);for(let n of et)tt(n,e,t,r);for(let n of nt)rt(n,e,t,r);for(let n of it)at(n,e,t);if(function(e){mt+=e*10;for(let e=0;e<3;e++){let[t,n]=ce(pt,mt-e*5.45),[r,i]=ce(pt,mt-e*5.45+1.7),[a,o]=ce(pt,mt-e*5.45-1.7);oe(t,13.4,n,3.4)&&(ae((r+a)/2*.5+t*.5,12.75,(i+o)/2*.5+n*.5,p6(r-a,i-o),1),c.train.add(O))}}(e),function(e){n.belts.forEach(([t,n,r,,i],a)=>{if(!oe(t,1,n,r/2+1))return;let o=Math.round(r/1.7),s=a===1?c.pcb:c.crt;for(let c=0;c<o;c++){let l=(e*.055*(a===1?.7:1)+c/o)%1,u=u6(1,u6(l,1-l)*16);O.compose(ee.set(t-r/2+.3+l*(r-.6),i,n),P.identity(),F.set(u,u,u)),s.add(O)}})}(t),function(e,t){for(let e of s)e.n=0;let[r,i,a,o]=n.line;if(oe(r,2,i+2,a/2+4)){let e=[.14,.32,.5,.68,.8];for(let n=0;n<10;n++){let s=(t*.016+n/10)%1,c=u6(1,u6(s*14,(1-s)*20)),l=1;for(;l<5&&s>e[l-1];)l++;let u=l6(0,1-(l>1?(s-e[l-2])*60:9))**2*1.6;ct(R,r-a/2+1.6+s*(a-3),o+.02,i,0,c6/2,0,(n%2?.5:.52)*l6(.01,c)),n%2?z(R,l,u):ut(R,l,u)}ct(R,r+11,.56,i+4+0,0,t*.5,0,.82),ut(R,9,0),ct(R,r+15.6,.56,i+4,0,-t*.5,0,.95),z(R,9,0)}for(let e of s)e.m.count=e.n,e.m.visible=e.n>0,e.n&&(e.m.instanceMatrix.needsUpdate=!0)}(e,t),function(e,t,n){if(n.x>-30)return;let r=(e,t=6)=>oe(B[e][0],2,B[e][1],t);if(r(`swing`))for(let[e,n]of[-1,1].entries()){let r=Q(t*1.75+e*1.9)*.85,i=s6(t*1.75+e*1.9);ct(R,B.swing[0]+n*1.3,4.5,B.swing[1],r),c.swingseat.add(R),ct(st,0,-3.95,0,0,0,0,.56),O.multiplyMatrices(R,st),ye(ot({0:i*.28,3:-i*.2,6:-.7,7:.55,8:-1.1,9:-.7,10:-.55,11:-1.1}),g6[e],0,0,.75-i*.3),h(B.swing[0]+n*1.3,B.swing[1]-Q(r)*3,1.4,1.2,0,.13)}if(r(`tramp`)){let e=t*.62%1,n=t*.62|0,r=4*e*(1-e),i=n%3,a=_6(Z((e-.15)/.7,0,1))*c6*2,o=.68+r*3.6,s=Q(Z((e-.1)/.8,0,1)*c6);ct(R,B.tramp[0],o+.95,B.tramp[1],i===0?-a:i===1?a:0,.5+(i===2?a*2:0)),ct(st,0,-.95,0,0,0,0,.62),O.multiplyMatrices(R,st),ye(ot({0:s*(i<2?.5:0),6:-s*.8,7:.2+s*(i<2?.3:1.9),8:-.3-s*.5,9:-s*.8,10:-.2-s*(i<2?.3:1.9),11:-.3-s*.5,12:.04+(r<.1?.3:0)}),g6[2],0,0,i<2?s*.8:0),h(B.tramp[0],B.tramp[1],1.8-r*.8,1.8-r*.8,0,.66)}if(r(`merry`)){let e=t*.85;ct(R,B.merry[0],.28,B.merry[1],0,e),c.merrygo.add(R);for(let e=0;e<4;e++)ct(st,s6(-e*c6/2)*1.75,-.2,Q(-e*c6/2)*1.75,0,e*c6/2+c6,0,.56),O.multiplyMatrices(R,st),ye(ot({2:-.12,7:e%2?2.4:.3,6:e%2?0:-.6,10:e%2?-2.4+Q(t*6+e)*.2:-.3,9:e%2?0:-.6,8:-.5,11:-.5,4:Q(t+e)*.4}),g6[e],0,0,.95)}if(r(`seesaw`)){let e=Q(t*1.9)*.26,n=s6(t*1.9);ct(R,B.seesaw[0],1.12,B.seesaw[1],0,0,e),c.plank.add(R);for(let[e,t]of[-1,1].entries())ct(st,t*2.75,-.62,0,0,-t*c6/2,0,.58),O.multiplyMatrices(R,st),ye(ot({0:.08+t*n*.12,6:-.75,7:.1,8:-.7,9:-.75,10:-.1,11:-.7,3:-t*n*.2}),g6[e+1],0,0,.9);h(B.seesaw[0],B.seesaw[1],6.6,1.2,0,.13)}if(r(`slide`,7))for(let e=0;e<3;e++){let n=(t*.115+e/3)%1,[r,i]=B.slide,a,o,s=i,c=-c6/2,l=0,u=0,d=0,f;if(n<.3){let e=n/.3;a=r+3.95-e*.6,o=e*2.55;let t=Q(e*26);f=ot({0:.12,6:-1.6+t*.5,8:-.7+t*.3,9:-1.6-t*.5,11:-.7-t*.3,3:-.3}),u=e*26,d=.8}else if(n<.4){let e=(n-.3)/.1;a=r+3.35-e*2,o=2.68,u=e*9,d=Q(e*c6),l=_6(Z(e*3-2,0,1)),o-=l*.5,f=ot()}else if(n<.56){let e=_6((n-.4)/.16);e*4.9;let t=[[1.35,2.65],[0,2.2],[-1.2,1.3],[-2.4,.55],[-3.5,.42]],i=u6(3.999,e*4),s=i|0,c=i-s;a=r+r2(t[s][0],t[s+1][0],c),o=r2(t[s][1],t[s+1][1],c)-.55,l=1,f=ot({0:-.3,7:2.4,10:-2.4,6:0,9:0,8:-.2,11:-.2})}else{let e=(n-.56)/.44,t=e*c6*1.05-c6/2;a=r+Q(t)*4.3*.95+0,s=i+s6(t)*4.3*-.62,o=.1,c=p6(s6(t)*4.3*.95,Q(t)*4.3*.62),u=e*40,d=u6(1,e*10,(1-e)*10),f=ot({6:Q(u)*.5,9:-Q(u)*.5,8:-.4,11:-.4})}ct(O,a,o,s,0,c,0,.56),ye(f,g6[e],u,d,l),h(a,s,1.2,1,c,.13)}}(e,t,r),r.bot&&function(e,t,n){let r=f6(n.v,n.s),i=Z(r/3.2,0,1),a=Z((r-6)/5,0,1),o=r2(4.1,2.5,a),s=dt.g+=r*e*o,c=Q(s)*i,l=[Q(t*1.9)*.02+i*.06+a*.2,-c*.13,0,-a*.12,Q(t*.5)*.16*(1-i),0,-c*r2(.6,1.05,a),.09,r2(-.3,-1.45,a*i),c*r2(.6,1.05,a),-.09,r2(-.3,-1.45,a*i),.03+a*.1,.04*Q(t*.6)*(1-i),0];if(n.air){let e=n.vy>0;l[0]=.12,l[6]=e?-2.6:-1.1,l[9]=e?-2.6:-1.1,l[7]=.5,l[10]=-.5,l[8]=l[11]=-.5,l[12]=.22}n.bump>.3&&(l[12]=.3),dt.P||=l.slice();let u=1-Math.exp(-16*e);for(let e=0;e<15;e++)dt.P[e]+=(l[e]-dt.P[e])*u;let d=0,f=0;if(n.emote&&!n.air&&r<.5){let[e,t,r]=ge(n.emote,n.emoteT);for(let t=0;t<15;t++)dt.P[t]+=(e[t]-dt.P[t])*u*.8;d=t,f=r}n.stepN=s/c6,ct(R,n.x,n.y+.95+f,n.z,-n.pitch,c6-n.h-n.spin+d),ct(st,0,-.95,0,0,0,0,.66),O.multiplyMatrices(R,st),ye(dt.P,ft,s,n.air?.35:i,0,9,n.air||f>.02?0:1/o/.66,a)}(e,t,r),!r.loop){let e=(r.bot?1.6:3.3)/(1+(r.y-r.gy)*.22);h(r.x,r.z,e,e,0,r.gy+.045)}for(let e in c)c[e].flush();u.flush(),f.count=p,f.instanceMatrix.needsUpdate=!0,g.count=_,g.instanceMatrix.needsUpdate=!0;for(let e=D;e<4;e++)E[e].visible=!1;for(let t=0;t<160;t++)if(b[t]>0){b[t]-=e;let n=t*3;y[n+1]-=11*e;for(let t=0;t<3;t++)v[n+t]+=y[n+t]*e;(b[t]<=0||v[n+1]<.05)&&(b[t]=0,v[n+1]=-99)}x.attributes.position.needsUpdate=!0}}}(p,k.geo,k.meta,A.matS,A.matT,h8,j.parts);j.movers=M.agvs;let N=x4(p,{small:h8,sky:y.uniforms}),P=function(e,t,n,r){let i=r?120:240,a=new Float32Array(i*3).fill(-99),o=new Float32Array(i*4),s=new Float32Array(i),c=new Float32Array(i*3),l=new Float32Array(i),u=new Float32Array(i),d=new Float32Array(i),f=new Float32Array(i),p=0,m=new co;m.setAttribute(`position`,new ya(a,3)),m.setAttribute(`col`,new ya(o,4)),m.setAttribute(`size`,new ya(s,1));let h=new pl(m,new mf({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:`attribute vec4 col;attribute float size;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*h/max(.5,-p.z),220.);gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec4 c;void main(){vec2 p=gl_PointCoord*3.2+c.a*4.;float n=sin(p.x*2.1+sin(p.y*2.7))*sin(p.y*2.3+sin(p.x*1.9)),d=length(gl_PointCoord-.5)*2.+n*.2,a=smoothstep(1.,.1,d);gl_FragColor=vec4(c.rgb,c.a*a);
#include <colorspace_fragment>
}`}));h.frustumCulled=!1,h.renderOrder=3,e.add(h);let g=(e,t,n,r,m,h,g,_,v,y,b,x,S=0)=>{let C=p++%i;a.set([e,t,n],C*3),c.set([r,m,h],C*3),o.set([g,_,v,y],C*4),s[C]=b,f[C]=b,l[C]=u[C]=x,d[C]=S},_=r?90:180,v=new hc(new tf(1,1).rotateX(-Math.PI/2),new ms({color:`#090d1c`,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),_);v.frustumCulled=!1,v.count=0,e.add(v);let y=0,b=new ni,x=null,S=new ri,C=new mf({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0},k:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform float t,k;void main(){float f=pow(max(0.,1.-u.y),1.5)*(.75+.25*sin(u.y*24.-t*60.+u.x*12.));gl_FragColor=vec4(mix(vec3(.1,.75,1.4),vec3(1.4,1.5,1.7),pow(max(0.,1.-u.y),4.))*f*k,1.);}`});for(let e of[-.72,.72]){let t=new Y(new Cl(.26,2.4,14,1,!0).translate(0,1.2,0).rotateX(Math.PI/2),C);t.position.set(e,.62,1.55),S.add(t)}n.rig.add(S);let w=new Float32Array(276),T=Array.from({length:46},(e,t)=>({a:t*2.4,r:2.6+t*1.7%3.4,z:-4-t*3.1%22})),E=new co;E.setAttribute(`position`,new ya(w,3));let D=new Sc({color:`#eafff2`,transparent:!0,opacity:0,depthWrite:!1}),O=new sl(E,D);O.frustumCulled=!1,t.add(O),e.add(t);let k=0,A=0,j=Array.from({length:5},()=>{let t=new Y(new nf(.82,1,40).rotateX(-Math.PI/2),new ms({color:`#ffc65a`,transparent:!0,opacity:0,depthWrite:!1,side:2}));return t.visible=!1,t.renderOrder=2,e.add(t),{m:t,t:1,k:1}}),M=0;return{pts:h,puff:g,knock(e,t,n,r){let i=j[M++%5];i.t=0,i.k=r,i.m.position.set(e,t+.12,n),i.m.visible=!0,k=Math.max(k,r*.35);for(let i=0;i<7;i++){let a=i/7*6.283+e;g(e,t+.4,n,Math.cos(a)*4*r,2.4+2*r,Math.sin(a)*4*r,1.4,.8,.3,.95,.13,.45,12)}},get shake(){return k},land(e){k=Math.max(k,e);let t=Math.round(6+e*14);for(let r=0;r<t;r++){let i=r/t*6.283;g(n.x+Math.cos(i)*1.5,n.y+.15,n.z+Math.sin(i)*1.5,Math.cos(i)*4*e,.6,Math.sin(i)*4*e,.72,.74,.66,.5,.9,.7)}},burst(e,t,n){for(let r=0;r<26;r++){let r=Math.random()*6.28,i=Math.random()*2-1,a=5+Math.random()*5;g(e,t,n,Math.cos(r)*a,i*a,Math.sin(r)*a,1.5,.42+Math.random()*.3,.12,1,.24,.8,9)}},tick(e,t,r){let p=Math.sin(n.h),M=Math.cos(n.h),N=Math.hypot(n.v,n.s);if(A+=e,h.material.uniforms.h.value=r,k*=Math.exp(-7*e),!n.air&&!n.loop&&Math.abs(n.s)>2.6&&N>5){let e=n.x-p*.5,t=n.z+M*.5;if(A>.03){A=0;for(let r of[-1.1,1.1])g(e+M*r,n.y+.2,t+p*r,(Math.random()-.5)*1.4,.7,(Math.random()-.5)*1.4,.8,.82,.78,.42,.7,.9)}if(x&&Math.hypot(e-x[0],t-x[1])>.42){let r=Math.atan2(e-x[0],t-x[1]),i=Math.hypot(e-x[0],t-x[1]);if(i<3&&n.y<.1)for(let n of[-1.1,1.1])b.position.set((e+x[0])/2+M*n,.035,(t+x[1])/2+p*n),b.rotation.set(0,r,0),b.scale.set(.3,1,i+.12),b.updateMatrix(),v.setMatrixAt(y++%_,b.matrix);v.count=Math.min(_,y),v.instanceMatrix.needsUpdate=!0,x=[e,t]}else x||=[e,t]}else x=null;for(let t of j)if(t.m.visible){t.t+=e/.34,t.t>=1&&(t.m.visible=!1);let n=1-(1-Math.min(1,t.t))**3;t.m.scale.setScalar(.5+n*(1.4+t.k*1.6)),t.m.material.opacity=(1-Math.min(1,t.t))*.9}let P=C.uniforms.k;P.value=i2(P.value,n.boosting?1.25:0,10,e),C.uniforms.t.value=t,S.visible=P.value>.02,S.scale.set(1,1,.5+P.value*.7+Math.sin(t*50)*.06);let ee=Z((N-17)/14,0,1);D.opacity=i2(D.opacity,ee*.42,6,e),O.visible=D.opacity>.01,O.visible&&(T.forEach((t,n)=>{t.z+=e*(30+N*2),t.z>-2&&(t.z=-26);let r=Math.cos(t.a)*t.r,i=Math.sin(t.a)*t.r;w.set([r,i,t.z,r*1.01,i*1.01,t.z-1.2-ee*2.6],n*6)}),E.attributes.position.needsUpdate=!0);for(let t=0;t<i;t++)if(l[t]>0){l[t]-=e;let n=t*3,r=Math.max(0,l[t]/u[t]);c[n+1]-=d[t]*e;for(let t=0;t<3;t++)a[n+t]+=c[n+t]*e;s[t]=f[t]*(d[t]?1:1+(1-r)*2.2),l[t]<=0&&(a[n+1]=-99),o[t*4+3]*=d[t]?1:Math.exp(-2.6*e)}m.attributes.position.needsUpdate=m.attributes.col.needsUpdate=m.attributes.size.needsUpdate=!0}}}(p,m,j,h8),ee=function(e,t,n,r,i,a){let o={cone:new wy(e,t.cone,n,60),box:new wy(e,t.crt,n,90),barrel:new wy(e,t.barrel,r,60,!0),ball:new wy(e,t.ball,r,10,!0)},s=G,c=new s(0,1,0),l=new s,u=new an,d=new er,f=new s,p=new s(1,1,1),m=i.map(([e,t,n,r=0,i=0],a)=>{let o=E3[e],l=new an().setFromAxisAngle(c,i);return{k:e,K:o,p:new s(t,r+o.e[1],n),v:new s,q:l.clone(),w:new s,home:{p:new s(t,r+o.e[1],n),q:l},awake:!1,still:0,away:0,c:e6[a%4]}}),h=e=>{if(e.K.round)return e.K.r;let t=e.K.e,n=0;return[[1,0,0],[0,1,0],[0,0,1]].forEach((r,i)=>{n+=Math.abs(l.set(...r).applyQuaternion(e.q).y)*t[i]}),n},g=(e,t,n,r)=>{e.v.x+=t,e.v.y+=n,e.v.z+=r,e.awake=!0,e.still=0;let i=Math.hypot(t,r);i>.5&&e.w.add(l.set(r,0,-t).multiplyScalar((e.K.round?1:.8)/e.K.r*.55)).add(l.set(0,(Math.random()-.5)*i*.3,0))};function _(e,t){e.v.y-=22*t,e.p.addScaledVector(e.v,t);let n=e.w.length();n>.01&&e.q.premultiply(u.setFromAxisAngle(l.copy(e.w).divideScalar(n),n*t)).normalize();let r=r4(e.p.x,e.p.z)[0];for(let t of m)t!==e&&Math.abs(t.p.x-e.p.x)<e.K.e[0]+t.K.e[0]-.12&&Math.abs(t.p.z-e.p.z)<e.K.e[2]+t.K.e[2]-.12&&e.p.y>t.p.y+.2&&(r=Math.max(r,t.p.y+h(t)));let i=h(e);if(e.p.y<=r+i){e.p.y=r+i;let n=e.v.y;n<-2.5?(e.v.y=-n*(e.K.round?.55:.24),e.w.multiplyScalar(.7)):e.v.y=0;let a=Math.exp(-(e.K.round?.55:3.4)*t);if(e.v.x*=a,e.v.z*=a,e.K.round)e.w.set(e.v.z/e.K.r,0,-e.v.x/e.K.r);else{e.w.multiplyScalar(Math.exp(-4.5*t));let n=null,r=0;for(let t of[[1,0,0],[0,1,0],[0,0,1]])l.set(...t).applyQuaternion(e.q),Math.abs(l.y)>Math.abs(r)&&(r=l.y,n=l.clone());e.k===`cone`&&Math.abs(r)>.9&&n&&(r=l.set(0,1,0).applyQuaternion(e.q).y),n.multiplyScalar(Math.sign(r)||1);let i=n.clone().cross(c);e.w.addScaledVector(i,60*t)}}let a=e.K.r;for(let t of b3){let n=e.p.x-t.x,r=e.p.z-t.z;if(Math.abs(n)>t.hw+a||Math.abs(r)>t.hd+a||e.p.y>3)continue;let i=t.hw+a-Math.abs(n),o=t.hd+a-Math.abs(r);i<o?(e.p.x+=Math.sign(n)*i,e.v.x=Math.sign(n)*Math.abs(e.v.x)*.4):(e.p.z+=Math.sign(r)*o,e.v.z=Math.sign(r)*Math.abs(e.v.z)*.4)}t4(e.p.x,e.p.z,.3)||(e.v.x*=-.5,e.v.z*=-.5,e.p.addScaledVector(e.v,t*2)),e.v.lengthSq()<.03&&e.w.lengthSq()<.03?(e.still+=t)>.6&&(e.awake=!1,e.v.set(0,0,0),e.w.set(0,0,0)):e.still=0}return{casters:Object.values(o).flatMap(e=>[e.hi.m,e.lo?.m]).filter(Boolean),list:m,tick(e,t){let n=Math.sin(t.h),r=Math.cos(t.h),i=n*t.v+r*t.s,s=n*t.s-r*t.v,c=t.R,l=0;for(let n of m){let r=n.p.x-t.x,o=n.p.z-t.z,l=Math.hypot(r,o),u=l>60;if(l<c+n.K.r&&Math.abs(n.p.y-t.y-.6)<1.3&&!t.loop){let e=l>.01?r/l:1,u=l>.01?o/l:0,d=(i-n.v.x)*e+(s-n.v.z)*u;if(n.p.x=t.x+e*(c+n.K.r),n.p.z=t.z+u*(c+n.K.r),d>0){let r=d*1.45/(1+n.K.m*.12);g(n,e*r,d>3?d*.28/n.K.m**.4:0,u*r),t.v*=1-Math.min(.05,n.K.m*.02),d>5&&a(n,d)}else n.awake||=!0}if(n.awake){let t=Math.ceil(e/.017);for(let r=0;r<t;r++)_(n,e/t)}u&&n.p.distanceToSquared(n.home.p)>.1?(n.away+=e)>4&&(n.p.copy(n.home.p),n.q.copy(n.home.q),n.v.set(0,0,0),n.w.set(0,0,0),n.awake=!1,n.away=0):n.away=0}for(let e=0;e<m.length;e++){let t=m[e];if(t.awake)for(let n=0;n<m.length;n++){let r=m[n];if(e===n||r.awake&&n<e)continue;let i=r.p.x-t.p.x,a=r.p.y-t.p.y,o=r.p.z-t.p.z,s=t.K.r+r.K.r,c=i*i+o*o;if(c>s*s||Math.abs(a)>t.K.e[1]+r.K.e[1]-.08)continue;let l=Math.sqrt(c)||.01,u=i/l,d=o/l,f=s-l,p=(t.v.x-r.v.x)*u+(t.v.z-r.v.z)*d,h=t.K.m+r.K.m;if(t.p.x-=u*f*.5,t.p.z-=d*f*.5,p>.4){let e=p*1.35;g(r,u*e*t.K.m/h,p>3?p*.12:0,d*e*t.K.m/h),t.v.x-=u*e*r.K.m/h,t.v.z-=d*e*r.K.m/h}f>.02&&(r.p.x+=u*f*.5,r.p.z+=d*f*.5,r.awake=!0)}}if(this.n=(this.n||0)+1,this.n%6==0)for(let e of m)!e.awake&&e.p.y-h(e)>.1+r4(e.p.x,e.p.z)[0]&&!m.some(t=>t!==e&&Math.abs(t.p.x-e.p.x)<.7&&Math.abs(t.p.z-e.p.z)<.7&&t.p.y<e.p.y-.2&&t.p.y>e.p.y-1.3)&&(e.awake=!0);for(let e of m)f.set(0,-e.K.e[1],0).applyQuaternion(e.q).add(e.p),d.compose(f,e.q,p),o[e.k].add(d,e.c),e.awake&&l++;for(let e in o)o[e].flush();this.moving=l}}}(p,k.geo,A.matS,A.matT,k.meta.props,(e,t)=>{P.knock(e.p.x,.1,e.p.z,Math.min(.8,t/20)),P.puff(e.p.x,.4,e.p.z,0,1,0,.85,.82,.9,.4,.9,.5),_i(120+Math.random()*90,.08)});M.onHit=e=>{let t=Math.min(1,e/16);P.knock(j.x+Math.sin(j.h)*j.R,j.y,j.z-Math.cos(j.h)*j.R,t),j.recoil(t*.6),_i(260,.1)},E.shadow.needsUpdate=t.shadowMap.needsUpdate=!0;let te=function(e,t,n,r){if(r||n<1)return{on:!1,tick(){},mark(){},level(){}};let i=new im(`#ff0000`,1),a=i.shadow,o=new G,s=new G,c=new G;i.castShadow=!0,a.bias=-4e-4,a.normalBias=.03,a.radius=1.6,a.autoUpdate=!1;let l=26,u=!0,d=0;e.add(i,i.target);let f=e=>{u=e>1,l=e>2?32:u?26:20,i.color.setRGB(u?1:.5,0,0);let t=e>2?3072:u?2048:1024;a.mapSize.x!==t&&(a.mapSize.set(t,t),a.map?.dispose(),a.map=null),Object.assign(a.camera,{left:-l,right:l,top:l,bottom:-l,near:10,far:240}),a.camera.updateProjectionMatrix()};f(n);let p=(e,t)=>{e.castShadow=!0;let n=e=>t?e!==a.camera:e===a.camera&&!u;e.onBeforeShadow=(t,r,i,a,o)=>{n(a)&&(e.isInstancedMesh?(d=e.count,e.count=0):(d=o.drawRange.count,o.drawRange.count=0))},e.onAfterShadow=(t,r,i,a,o)=>{n(a)&&(e.isInstancedMesh?e.count=d:o.drawRange.count=d)}};return{on:!0,level:f,mark(t){let n=new Set(t);e.traverse(e=>{e.isMesh&&(e.castShadow||n.has(e))&&p(e,n.has(e))})},tick(e,t,n){o.set(0,1,0).cross(n).normalize(),s.crossVectors(n,o);let r=2*l/a.mapSize.x,u=Math.round((o.x*e+o.z*t)/r)*r,d=Math.round((s.x*e+s.z*t)/r)*r;c.copy(o).multiplyScalar(u).addScaledVector(s,d).addScaledVector(n,n.x*e+n.z*t),i.target.position.copy(c),i.position.copy(c).addScaledVector(n,120),i.target.updateMatrixWorld(),i.updateMatrixWorld(),a.needsUpdate=!0}}}(p,E,l.q,h8||r&&l.q<2),F=[...M.casters,...ee.casters];j.g.traverse(e=>{e.isMesh&&!e.material.transparent&&!e.material.isMeshBasicMaterial&&F.push(e)}),te.mark(F),j.paint(l.q),te.on&&(M.blobM.opacity=.5),function(){let e=[[-1.6,42,3.4],[1.8,24,2.6],[8.5,7,2.8],[-9,3,2.6],[-24,30,2.6],[28,30,3],[-1.5,-14,3],[22,3.6,2.4],[-46,6,3],[46,9,3],[88,7,2.6],[112,21,3],[-92,8,2.6]],t=1024,n=new Uint8Array(t*512),r=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},i=(e,t)=>{let n=Math.floor(e),i=Math.floor(t),a=e-n,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=r(n,i),c=r(n+1,i),l=r(n,i+1),u=r(n+1,i+1);return s+(c-s)*a+(l+(u-l)*a-s-(c-s)*a)*o};for(let r=0;r<512;r++)for(let a=0;a<t;a++){let o=((a+.5)/t-.5)*288,s=((r+.5)/512-.5)*144,c=i(o*.115+2,s*.115+2)*.62+i(o*.33+7,s*.33+7)*.26+i(o*1.1,s*1.1)*.12+e.reduce((e,[t,n,r])=>{let i=((o-t)**2+(s-n)**2)/r/r;return i<4?e+.3*Math.exp(-i*1.4):e},0);n[r*t+a]=Z((c-.59)/.19,0,1)*255}let a=new oc(n,t,512,D);a.minFilter=c,a.magFilter=o,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,py.uWet.value=a}();let I=function(){let e=()=>new wn(256,256,{type:g,depthBuffer:!1,minFilter:o,magFilter:o}),t=e(),n=e(),r=1e9,i=1e9,a=0,s=0,c=new mf({depthTest:!1,depthWrite:!1,uniforms:{p:{value:null},o:{value:new W},s:{value:Array.from({length:4},()=>new Sn)}},vertexShader:l2,fragmentShader:`varying vec2 u;uniform sampler2D p;uniform vec2 o;uniform vec4 s[4];void main(){const float e=1./256.;vec2 q=u+o;vec4 c=texture2D(p,q);float n=texture2D(p,q+vec2(e,0.)).r+texture2D(p,q-vec2(e,0.)).r+texture2D(p,q+vec2(0.,e)).r+texture2D(p,q-vec2(0.,e)).r;float h=(c.r*2.-c.g+(n-4.*c.r)*.24)*.988;for(int i=0;i<4;i++){float d=distance(u,s[i].xy)/s[i].z;h+=s[i].w*exp(-d*d)*(1.-d*d);}vec2 g=abs(u-.5)*2.;h*=smoothstep(1.,.88,max(g.x,g.y));if(any(greaterThan(abs(q-.5),vec2(.5))))h=c.r=0.;gl_FragColor=vec4(clamp(h,-1.,1.),c.r,0.,1.);}`}),l=c2(c);return{step(e,o,u,d){if((a=Math.abs(u.v)>.3&&!u.air?3:a-o)<0)return;s=Math.min(s+o,1/30);let f=26/256,p=Math.round((u.x-13)/f)*f,m=Math.round((u.z-13)/f)*f,h=e.getRenderTarget(),g=!0;for(;s>=1/60;){s-=1/60;let a=c.uniforms.s.value,o=Math.sin(u.h),f=Math.cos(u.h),h=u.air?0:Z(u.v/12,-1,1);c.uniforms.o.value.set(g?(p-r)/26:0,g?(m-i)/26:0),g&&(r=p,i=m),g=!1;let _=(e,t,n,o,s)=>a[e].set((t-r)/26,(n-i)/26,o/26,s),v=u.bot?0:.9;_(0,u.x+o*.9+f*v,u.z-f*.9+o*v,.3,.1*h),_(1,u.x+o*.9-f*v,u.z-f*.9-o*v,.3,.1*h),_(2,u.x-o*.7,u.z+f*.7,.45,-.07*h);let y=d.find(e=>Math.hypot(e.x-u.x,e.z-u.z)<11);_(3,y?y.x:-99,y?y.z:-99,.5,y?.04:0),c.uniforms.p.value=t.texture,e.setRenderTarget(n),l.render(e),[t,n]=[n,t]}e.setRenderTarget(h),py.uRip.value=t.texture,py.uRipO.value.set(r,i,1/26)}}}(),ne=function(e){let t=new wn(4,4,{type:g}),n=new Ep,r=new _o,i=new Sn,a=new Sn,o=new G,s=new er().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),c=new G(0,1,0),l=new G(0,.03,0);return{rt:t,size(e,n){t.setSize(Math.max(8,e|0),Math.max(8,n|0))},render(u,d,f){if(f.position.y<.3)return;n.position.copy(f.position),n.position.y*=-1,o.set(0,0,-1).applyQuaternion(f.quaternion).add(f.position),o.y*=-1,n.up.set(0,1,0).applyQuaternion(f.quaternion).reflect(c),n.lookAt(o),n.near=f.near,n.far=f.far,n.updateMatrixWorld(),n.projectionMatrix.copy(f.projectionMatrix),py.uMirM.value.copy(s).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),r.setFromNormalAndCoplanarPoint(c,l).applyMatrix4(n.matrixWorldInverse),i.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let p=n.projectionMatrix.elements;a.set((Math.sign(i.x)+p[8])/p[0],(Math.sign(i.y)+p[9])/p[5],-1,(1+p[10])/p[14]),i.multiplyScalar(2/i.dot(a)),p[2]=i.x,p[6]=i.y,p[10]=i.z+1,p[14]=i.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let m=fy.value.z,h=e.map(e=>e.visible),g=u.getRenderTarget();fy.value.z=1,e.forEach(e=>e.visible=!1);let _=py.uQ.value;py.uQ.value=1,py.uMir.value=null,u.setRenderTarget(t),u.clear(),u.render(d,n),u.setRenderTarget(g),e.forEach((e,t)=>e.visible=h[t]),fy.value.z=m,py.uQ.value=_,py.uMir.value=t.texture}}}([P.pts]),re=function(e){let t=new ah(128,{type:g,generateMipmaps:!0,minFilter:c}),n=new cm(.4,420,t),r=0,i=!1;return{step(a,o){let s=e.g.visible,c=fy.value.z,l=a.getRenderTarget();n.position.set(e.x,e.y+1.3,e.z),e.g.visible=!1,fy.value.z=1,u2.uCube.value=null;let u=py.uQ.value;py.uQ.value=0,i?(n.updateMatrixWorld(),t.texture.generateMipmaps=r===5,a.setRenderTarget(t,r),a.render(o,n.children[r]),t.texture.generateMipmaps=!0,r=(r+1)%6):(n.update(a,o),i=!0),a.setRenderTarget(l),e.g.visible=s,fy.value.z=c,py.uQ.value=u,u2.uCube.value=t.texture}}}(j),ie=function(e,t,n,r){let i=new mf({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,uniforms:{...t,no:{value:n}},vertexShader:`varying vec3 w,o,z;void main(){vec4 q=instanceMatrix*vec4(position,1.);w=q.xyz;o=instanceMatrix[3].xyz;z=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 w,o,z;uniform float uT,day;uniform vec3 hor,top,sun,sc;uniform sampler2D no;
float den(vec3 p){vec3 q=(p-o)/z;float y=q.y+.5;vec2 c=q.xz-vec2(.26,.12)*y*y*1.1+vec2(sin(y*5.-uT*.5),cos(y*4.-uT*.4))*.05*y;float r=length(c)/(.07+.24*pow(y,.7));if(r>1.6)return 0.;vec3 k=p*.16-vec3(uT*.05,uT*.32,0.);float n=texture2D(no,k.xy*.5+k.z*.13).r*.6+texture2D(no,k.zy*1.1+k.x*.21).g*.4;return 1.5*smoothstep(.36,.74,n+.36-r*.42)*smoothstep(0.,.06,y)*smoothstep(1.,.45,y);}
void main(){vec3 d=normalize(w-cameraPosition),a=(o-z*.5-w)/d,b=(o+z*.5-w)/d,t=max(a,b);float L=min(t.x,min(t.y,t.z)),n=18.,s=L/n,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))),T=1.;vec3 c=vec3(0.),lit=sc*(.35+1.5*max(sun.y,0.))*day,amb=mix(hor,top,.35)*mix(1.5,.95,day);for(float i=0.;i<18.;i++){vec3 p=w+d*(i+j)*s;float e=den(p);if(e<.01)continue;float sh=exp(-den(p+sun*1.1)*1.9),k=1.-exp(-e*s*1.1);c+=T*k*(amb*.72+lit*sh*.62);T*=1.-k;if(T<.04)break;}gl_FragColor=vec4(c,1.-T);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new hc(new bl(1,1,1),i,r.length),o=new er;return r.forEach(([e,t,n,r,i],s)=>a.setMatrixAt(s,o.makeScale(r,i,r).setPosition(e,t+i/2,n))),a.frustumCulled=!1,a.renderOrder=4,e.add(a),a}(p,N.U,N.rough,dx),L=null,ae=0,oe=null,se,ce=()=>{let e=new wn(4,4,{type:g,depthBuffer:!1});oe=new sy(t,e),L=new f2(p,m,p8),L.fine=l.q>2,oe.addPass(L),se=new ly(new W(256,256),.22,.55,1),oe.addPass(se),oe.addPass(new m2),oe.addPass(new iy({uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;void main(){vec2 px=1./vec2(textureSize(tDiffuse,0));vec3 c=texture2D(tDiffuse,u).rgb;float v=distance(u,vec2(.5));c+=(c*4.-texture2D(tDiffuse,u+vec2(px.x,0.)).rgb-texture2D(tDiffuse,u-vec2(px.x,0.)).rgb-texture2D(tDiffuse,u+vec2(0.,px.y)).rgb-texture2D(tDiffuse,u-vec2(0.,px.y)).rgb)*.11;c=clamp(c,0.,1.);c*=1.-smoothstep(.5,1.,v)*.14;gl_FragColor=vec4(c,1.);}`}))};y8(`city`).then(e=>{ux=e,ue(),A.showScores(ux.scores)}).catch(()=>{}),rx||(sx=y8(`visit`,{page:`city`,from:v8(),id:_8()}).catch(()=>{}));let le=[];function ue(){for(let e of le){let t=M.extra.indexOf(e);t>=0&&M.extra.splice(t,1)}le.length=0,ux.robots.slice(0,40).forEach((e,t)=>{let n={x:-28+t%8*2,z:51.8-(t/8|0)*2.4,y:.24,h:0,ry:0,act:`dance`,k:.6,tint:new q(E8[e.color]||E8[0]),att:0,d:0,sp:0,ph:t*1.3,i:t};le.push(n),M.extra.push(n)})}let de=[[-44,15],[44,-33],[30,8.2],[-33,-44],[1.8,-33],[44,18]].map(([e,t],n)=>{let r={x:e,z:t,y:0,h:n,ry:0,act:`wave`,k:.66,tint:new q(`#ffb52e`),att:0,d:0,sp:0,ph:n*2,hide:!1};return M.extra.push(r),{x:e,z:t,got:!1,g:{set visible(e){r.hide=!e},get visible(){return!r.hide}}}}),fe=C6({solids:b3,onRoad:x3,inWorld:t4,avoid:(e,t)=>[...S2,...C2].some(n=>e>n.x0-1.6&&e<n.x1+1.6&&t>n.z0-1.6&&t<n.z1+1.6)||Math.abs(e-w2.x)<8&&t<-6&&t>-15,pad:(e,t)=>o3.some(n=>{let r=Math.abs(e-n.pad[0]),i=Math.abs(t-n.pad[1]);return r<8.2&&i<2.1&&Math.abs(e)<20||r<2.1&&i<6.6})}),pe=new hc(new Sl(.3,.3,.06,18),new ms({color:`#ffd07a`}),220);pe.count=0,pe.frustumCulled=!1,p.add(pe);let me=new ni,he=null,ge=e=>Math.atan2(Math.sin(e),Math.cos(e)),_e=new ri,ve=new ms({color:`#ffd07a`,transparent:!0,opacity:.9,depthWrite:!1}),ye=new Y(new nf(.75,1,36).rotateX(-Math.PI/2),ve),be=new Y(new xl(.28,24).rotateX(-Math.PI/2),ve);_e.add(ye,be),_e.visible=!1,p.add(_e);let xe=e=>{let t=e.length>330?2:1.5;pe.count=0;let n=0;for(let r=1;r<e.length&&pe.count<220;r++)(n+=Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]))<t||(n=0,me.position.set(e[r][0],.08,e[r][1]),me.scale.setScalar(.6),me.updateMatrix(),pe.setMatrixAt(pe.count++,me.matrix));me.scale.setScalar(1),pe.instanceMatrix.needsUpdate=!0};function Se(e,t,n,r,i=0,a=[]){let o=fe.find(j.x,j.z,e,t,!!n,[...ee.list.filter(e=>Math.hypot(e.p.x-j.x,e.p.z-j.z)>1.6).map(e=>[e.p.x,e.p.z,2.1,5]),...M.workers.filter(e=>!e.R).map(e=>[e.x,e.z,2.4,6]),...a]);if(!o)return T8(`No route from here. Try a spot on the road.`);let{path:s,end:c}=o;he={id:n,path:s,limit:o.limit,k:0,gain:0,ax:j.x,az:j.z,look:0,tries:i,name:r,x:e,z:t,squeeze:o.squeeze,off:0,side:0},_e.position.set(c[0],.09,c[1]),_e.visible=!0,xe(s),i||(r?T8(`Driving to ${r}.`):o.moved&&T8(`The rover keeps to the road, so it stops at the nearest point.`)),at()}function Ce(e){let t=o3.find(t=>t.id===e);t&&Se(...t.pad,e,t.name)}let we=()=>{he&&(he=null,pe.count=0,_e.visible=!1)},Te=(e=13)=>{let t=[],n=j.R,r=(r,i)=>{!r.hide&&Math.abs(r.x-j.x)<e&&Math.abs(r.z-j.z)<e&&t.push({x:r.x,z:r.z,r:i+n})};for(let e of M.agvs)r(e,1.55);for(let e of M.dogs)r(e,1.05);for(let e of M.workers)r(e,.72);for(let e of M.extra)r(e,.72);return t};function Ee(e){if(j.air||j.loop)return[0,0];let t=he,n=t.path,r=Math.abs(j.v),i=1e9;for(let e=t.k;e<Math.min(n.length,t.k+9);e++){let r=Math.hypot(n[e][0]-j.x,n[e][1]-j.z);r<i&&(i=r,t.k=e)}let a=n.at(-1),o=Math.hypot(a[0]-j.x,a[1]-j.z);if(o<1.2){let e=t.id;return we(),e&&z(e),[0,0]}let s=()=>Te(12).map(e=>[e.x,e.z,e.r+1.1,24]),c=e=>{if(t.tries>6||t.squeeze){let e=n[Math.min(n.length-1,t.k+(t.squeeze?n.slice(t.k).findIndex((e,t,n)=>t>2&&fe.gap[fe.cell(...e)]>1.4&&!n.slice(t,t+8).some(e=>fe.gap[fe.cell(...e)]<.9)):4))];j.x=e[0],j.z=e[1],j.v=j.s=0,P.land(.4)}return Se(t.x,t.z,t.id,t.name,t.tries+1,e),[0,0]};if(t.off=i>3.4?t.off+e:0,t.off>.7)return c();if(Math.hypot(j.x-t.ax,j.z-t.az)>2.5)t.ax=j.x,t.az=j.z,t.gain=0;else if((t.gain+=e)>4)return c(s());let l=Te();if((t.look-=e)<0){t.look=.3;let e=l.length&&fe.detour(n,t.k,j.x,j.z,l,t.gain>2.5?1e9:14);if(e)return t.gain>2.5&&(t.look=5),t.path=e.path,t.limit=e.limit,t.k=0,xe(e.path),Ee(0)}let u=fe.gap[fe.cell(j.x,j.z)]<2.2,d=u?1.3+r*.16:1.7+r*.24,f=t.k;for(;f<n.length-1&&Math.hypot(n[f][0]-j.x,n[f][1]-j.z)<d;)f++;let p=Math.atan2(n[f][0]-j.x,-(n[f][1]-j.z)),m=fe.swerve(j.x,j.z,p,Math.min(o,2.4+r*.32),l,t.side,j.R);if(t.side=m.turn||(t.side*=Math.exp(-1.2*e),Math.abs(t.side)<.1?0:t.side),t.jam=m.blocked||t.gain>1.8&&r<1.7?(t.jam||0)+e:Math.max(0,(t.jam||0)-e*2),t.rev>0){t.rev-=e;let n=Math.sin(j.h),r=Math.cos(j.h),i=j.x-n*1.8,a=j.z+r*1.8;return(fe.gap[fe.cell(i,a)]<1.3||Te(6).some(e=>Math.hypot(e.x-i,e.z-a)<Math.min(e.r,Math.hypot(e.x-j.x,e.z-j.z))))&&(t.rev=0),t.rev<=0?c(s()):(t.e=0,[-.75,0])}t.jam>.6&&(t.jam=0,t.rev=1);let h=t.e=ge(p+m.turn-j.h),g=Math.abs(h),_=j.top*(x3(j.x,j.z)?1:.82),v=Math.min(_,t.limit[t.k],t.limit[Math.min(n.length-1,t.k+1)],m.turn?6:40,m.blocked?1.2:40,g>1.2?u?.3:1:g>.35?Math.max(1.6,_*(1.25-g)):40);return[r>v+1.6?-.25:Z(v/_,.02,1),Z(h*2.6-(j.yaw||0)*.12,-1,1)]}let et=Sb({life:M,rover:j,cam:m,api:y8,places:o3,driveTo:Ce,open:e=>z(e),touch:m8,did:lx,focusCity:()=>$(`#view`).focus({preventScroll:!0})}),tt=$(`#panel`),nt=$(`.in`,tt),rt=null,it=null,at=()=>{tt.hidden||(rt?.(),rt=null,tt.hidden=!0,(it?.isConnected&&it.offsetParent?it:$(`#view`)).focus({preventScroll:!0}))};$(`.x`,tt).onclick=at;let ot=e=>f8(e.replace(/^https:\/\/(www\.)?[^/]+\/(in\/|u\/)?/,``).replace(/\/$/,``)),R=(e,t)=>`<a class="btn repo" target="_blank" rel="noopener" href="${e}">${o8.github}${t}</a>`,st=e=>`<ul class="list">${e.map(([e,t,n,r])=>`<li><b>${r?`<a href="${r}" target="_blank" rel="noopener">${e}</a>`:e}</b>${t?`<span>${t}</span>`:``}${n?`<p>${n}</p>`:``}</li>`).join(``)}</ul>`,ct=()=>ux.scores.length?`<ol>${ux.scores.map(e=>`<li>${f8(e.tag)}, ${(e.ms/1e3).toFixed(1)} s</li>`).join(``)}</ol>`:`<p>No times yet. Yours could be first.</p>`,lt={experience:()=>`<h2>Experience tower</h2><img class="me" src="/img/me.webp" alt="Rishabh Gotawat" width="132" height="132"><p>${T4.about}</p><h3>Education</h3>${st(n3.map(e=>[e.t,e.w,e.d]))}<h3>Leadership</h3>${st(t3.map(e=>[e.t,e.w,e.d]))}<div class="row"><a class="btn hot" href="/resume">Read the resume</a></div>`,skills:()=>`<h2>Skills yard</h2><p>Every chip in the yard is a tool Rishabh works with.</p>${Object.entries(r3).map(([e,t])=>`<h3>${e}</h3><p>${t.join(`, `)}</p>`).join(``)}<h3>From the workshop</h3>${st(e3.map(e=>[e[0],``,e[1],e[2]]))}`,certs:()=>`<h2>Certificate hall</h2>${st(i3.map(e=>[e.t,`${e.by}, ${e.d}`,``,e.url]))}<p>Studying now: ${a3}.</p>`,contact:()=>`<div class="hello"><img class="me" src="/img/me.webp" alt="" width="84" height="84"><div><h2>Contact</h2><p>Say hello to Rishabh. He replies by email.</p></div></div><div class="cards"><a class="card" href="mailto:${T4.email}"><i class="ic mail">${o8.mail}</i><span><b>Email</b>${T4.email}</span></a><button class="card" id="phone"><i class="ic phone">${o8.phone}</i><span><b>Phone</b>Show the number</span></button></div><h3>Profiles</h3><div class="cards">${ux.links.filter(e=>/^https:\/\//.test(e.url)).map(e=>`<a class="card" target="_blank" rel="noopener" href="${f8(e.url)}"><i class="ic ${f8(e.id||``)}">${o8[e.id]||o8.link}</i><span><b>${f8(e.label)}</b>${ot(e.url)}</span></a>`).join(``)}</div><h3>Send a message</h3><form class="form"><label>Your name<input name="name" autocomplete="name" required maxlength="80"></label><label>Your email<input name="email" type="email" autocomplete="email" required maxlength="160"></label><label>Message<textarea name="message" required maxlength="4000"></textarea></label><label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="hot">Send message</button><p class="read" role="status"></p></form>`,plaza:()=>`<h2>Visitor plaza</h2><p>Park a robot here for others to find. ${ux.visits>1?`The city has had ${ux.visits} visits.`:``}</p><h3>Paint</h3><div class="sw">${E8.map((e,t)=>`<button data-c="${t}" aria-pressed="${!t}" aria-label="Colour ${t+1}" style="background:${e}"></button>`).join(``)}</div><h3>Greeting</h3><div class="row">${ex.map((e,t)=>`<button data-h="${t}" aria-pressed="${!t}">${e}</button>`).join(``)}</div><div class="row" style="margin-top:18px"><button class="hot" id="park">Park my robot</button></div><p class="read" role="status"></p><h3>Tell Rishabh what you think</h3><div class="row"><button data-open="feedback">Give feedback</button></div>`,feedback:()=>`<h2>Feedback corner</h2><p>How was the city? This goes straight to Rishabh's email. Other visitors never see it.</p><form class="form" id="fb"><fieldset class="stars"><legend>Your rating</legend>${[5,4,3,2,1].map(e=>`<input type="radio" name="rating" value="${e}" id="st${e}" required><label for="st${e}" title="${e} of 5"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1-6.4-3.6-6.4 3.6L7 14.3l-5.3-5 7.2-.9z"/></svg><span>${e} of 5</span></label>`).join(``)}</fieldset><fieldset class="picks"><legend>What did you like?</legend>${C8.map((e,t)=>`<label><input type="checkbox" name="liked" value="${t}"><span>${e}</span></label>`).join(``)}</fieldset><label>How can it be better?<textarea name="text" maxlength="1500" placeholder="Something that was slow, confusing or missing"></textarea></label><label>Your name, if you want to share it<input name="name" maxlength="60" autocomplete="name" placeholder="Anonymous" value="${f8(nx)}"></label><label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="hot">Send feedback</button><p class="read" role="status"></p></form>${c3.length?`<h3>Changed because visitors asked</h3>${st(c3.map(([e,t])=>[t,e]))}`:``}`,places:()=>`<h2>Places</h2><p>The rover can drive itself. It plans the route with A*, the method ARROW Lite uses to get home.</p><div class="row kinds" role="group" aria-label="Show projects about">${[`Everything`,`Robotics`,`AI and ML`,`Software`].map((e,t)=>`<button data-kind="${t?e:``}" aria-pressed="${!t}">${e}</button>`).join(``)}</div><ul class="list">${o3.map(e=>`<li data-kinds="${(S8[e.id]||[]).join()}"><b>${e.name}</b>${e.tag?`<span>${e.tag}${e.kind?`. ${e.kind}`:``}</span>`:``}<div class="row"><button data-go="${e.id}" class="hot" aria-label="Drive me to ${e.name}">Drive me there</button><button data-open="${e.id}" aria-label="Open ${e.name}">Open</button>${(e=>e?R(e,`Code`):``)(E4.find(t=>t.id===e.id)?.repo)}</div></li>`).join(``)}</ul>`,graphics:()=>`<h2>Graphics</h2><p>Pick what suits your device. Auto chose <b>${i[a].name}</b> for this one.</p><div class="pick" role="group" aria-label="Picture quality">${[[``,`Auto`,`Follows your device`],[`low`,`Low`,`Old laptops and phones`],[`medium`,`Medium`,`Built-in graphics`],[`high`,`High`,`Glow and full detail`],[`ultra`,`Ultra`,`Gaming cards`]].map(([e,t,n])=>`<button data-gfx="${e}" aria-pressed="${s===e}"><b>${t}</b><span>${n}</span></button>`).join(``)}</div><p class="fine">Drawn by: ${f8((/^ANGLE \([^,]+, ([^,(]+)/.exec(n)?.[1]||n).trim()||`unknown`)}</p>${/Intel/i.test(n)&&/Win/i.test(navigator.userAgent)?`<h3>Got a gaming card too?</h3><p>Windows is using the built-in graphics for this browser. To use the stronger card: Settings, System, Display, Graphics, pick your browser, Options, High performance. Then restart the browser.</p>`:``}<h3>Time of day</h3><div class="pick" role="group" aria-label="Time of day">${[[`auto`,`Moving`,`Day and night pass by`],[`day`,`Day`,`Bright sun`],[`sunset`,`Sunset`,`Long shadows`],[`night`,`Night`,`City lights`]].map(([e,t,n])=>`<button data-time="${e}" aria-pressed="${ai===e}"><b>${t}</b><span>${n}</span></button>`).join(``)}</div>`,explore:()=>`<h2>Explore the city</h2><p>Your progress is kept in this browser.</p><ul class="goals">${Cb.map(e=>{let t=Math.min(bi.got(e),e[2]);return`<li class="${t>=e[2]?`ok`:``}"><span>${e[1]}</span><b>${e[2]>1?`${t} / ${e[2]}`:t?`Done`:`To do`}</b><i style="--p:${t/e[2]}"></i></li>`}).join(``)}</ul><h3>Badges</h3><div class="pick" role="group" aria-label="Project challenges">${Object.entries(wb).map(([e,t])=>`<button data-open="${e}" aria-pressed="${bi.S.badges.includes(e)}"><b>${t}</b><span>${E4.find(t=>t.id===e).name}</span></button>`).join(``)}</div><h3>Trails</h3><div class="pick" role="group" aria-label="Trail">${Tb.map(([e,t,n],r)=>{let i=bi.S.cells.length>=e;return`<button data-trail="${r}" aria-pressed="${bi.S.trail===r}"${i?``:` disabled`}><b>${t}</b><span>${i?n?n.map(e=>`<em style="background:${e}"></em>`).join(``):`No trail`:`At ${e} cells`}</span></button>`}).join(``)}</div><div class="row">${bi.left?`<button class="hot" data-cell="1">Drive to the nearest cell</button>`:``}<button data-go="play">Stunt park</button></div>`,power:()=>`<h2>Power and industry</h2><p>A fusion ring feeds the city, with turbines and battery cells behind it. The factory line builds GESTRO and ARROW Lite, one part at a time.</p><p>This board is scenery I built for fun, not one of my projects.</p><div class="row"><button data-go="play" class="hot">Drive me to the playground</button></div>`,play:()=>`<h2>Playground and stunts</h2><p>Robots get the swings, the trampoline, the roundabout, the seesaw and the slide. You get the ramps.</p><ul class="list"><li><b>Boost</b><p>${m8?`Hold the Boost button.`:`Hold Shift.`} Tricks and drifts refill it.</p></li><li><b>Jump and flip</b><p>${m8?`Tap Jump, then pull the stick.`:`Press J, let go of the arrows, then press up or down to flip, left or right to spin.`}</p></li>${m8?``:`<li><b>Drift</b><p>Hold Space in a turn.</p></li>`}<li><b>Ring and loop</b><p>Cross a green pad first. The loop needs real speed: gravity slows you on the way up.</p></li></ul>`,help:()=>`<h2>How to drive</h2><h3>${m8?`Touch`:`Mouse and keys`}</h3><ul class="keys">${(m8?[[`Tap the road`,`The rover drives there by itself`],[`Tap a building or the map`,`Drive to that building`],[`Tap a robot`,`Ask it about Rishabh`],[`Stick`,`Drive yourself`],[`Drag the screen`,`Look around`],[`Boost, Jump`,`Buttons at the bottom right`]]:[[`Click the road`,`The rover drives there by itself`],[`Click a building or the map`,`Drive to that building`],[`Hold and drag`,`Look around. The wheel zooms`],[`W A S D or arrows`,`Drive yourself`],[`1, 2, 3`,`Speed: slow, normal, fast`],[`Shift`,`Boost. The bar refills by itself`],[`Space`,`Drift in a turn`],[`J`,`Jump, then arrows to flip`],[`E`,`Open the building you parked at`],[`T`,`Ask the robot next to you about Rishabh`],[`C`,`Switch between GESTRO and a humanoid robot`],[`1 to 8 as a robot`,`Dance, wave or bow`],[`R`,`Back to the start`],[`H`,`Show just the city, and back`],[`Esc`,`Close a panel or stop the autopilot`]]).map(([e,t])=>`<li><b>${e}</b><span>${t}</span></li>`).join(``)}</ul><h3>Your hand</h3><p>The camera picture stays on your device.</p><ul class="keys">${[[`Palm to the camera`,`Forward`],[`Back of the hand`,`Reverse`],[`1 to 5 fingers`,`Speed`],[`Tilt left or right`,`Steer`],[`Fist`,`Stop. Keep it to open the building`]].map(([e,t])=>`<li><b>${e}</b><span>${t}</span></li>`).join(``)}</ul><div class="row"><button class="hot" id="goHand">Drive with my hand</button></div><p class="fine">Visits and what people use are counted with a random ID kept in your browser. No names are linked to it.</p>`,run:()=>`<h2>Rescue run</h2><p>Six robots are stranded around the city. Find them all as fast as you can. The detector marks each one when you get close.</p><div class="row"><button class="hot" id="go">Start the clock</button></div><h3>Fastest rescues</h3>${ct()}`};function z(e){tt.hidden?it=document.activeElement:(rt?.(),rt=null);let t=E4.find(t=>t.id===e),n=s3[e];et.close(!1),nt.innerHTML=t?`<h2>${t.name}</h2><p class="sub">${t.tag}</p>${t.kind?`<p class="kind">${t.kind}</p>`:``}<p>${t.what}</p>${t.media?`<figure class="shots"><div class="stage"></div><figcaption></figcaption><div class="thumbs">${t.media.map(([e,t,n],r)=>`<button data-shot="${r}" aria-label="${n.replace(/"/g,``)}"${t===`v`?` class="vid"`:``}><img src="${e}.webp" alt="" loading="lazy"></button>`).join(``)}</div></figure>`:``}${t.img?`<img src="/img/${t.img[0]}.webp" alt="${t.img[1]}" loading="lazy">`:``}<ul class="facts">${t.facts.map(([e,t])=>`<li><b>${e}</b><span>${t}</span></li>`).join(``)}</ul>${t.note?`<p>${t.note}</p>`:``}${t.fixes?`<h3>What broke, and the fix</h3><dl class="fixes">${t.fixes.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>`:``}<p>${t.role}. Built with ${t.stack.join(`, `)}.</p><div class="row"><button data-go="${t.id}" class="hot">Drive me there</button>${t.repo?R(t.repo,`Code on GitHub`):``}</div>${t.demo?`<div class="demo"></div>`:``}`:n?`<h2>${o3.find(t=>t.id===e).name}</h2><p class="sub">${n.sub}</p><p>${n.what}</p><p>${n.why}</p><div class="row">${n.fit.map(e=>`<button data-open="${e}" class="hot">${E4.find(t=>t.id===e).name}</button>`).join(``)}</div><p class="fine">This building shows a career goal. Rishabh does not work for or represent ${o3.find(t=>t.id===e).name}.</p>`:lt[e](),bi.visit(e),o3.some(t=>t.id===e)&&lx(`open:`+e),hi.play(`click`),dt||T8(``,1),tt.hidden=!1,tt.scrollTop=0,tt.focus({preventScroll:!0}),t?.demo&&(rt=a8[t.demo]($(`.demo`,nt),{hand:ca,badge:wb[e],has:()=>bi.S.badges.includes(e),win:()=>bi.badge(e)})),t?.media&&function(e){let t=$(`.shots`,nt),n=$(`.stage`,t),r=[...t.querySelectorAll(`[data-shot]`)],i=i=>{let[a,o,s]=e[i];n.innerHTML=o===`v`?`<video src="${a}.mp4" poster="${a}.webp" muted loop playsinline controls${p8?``:` autoplay`} preload="metadata" aria-label="${s}"></video>`:`<a href="${a}.webp" target="_blank" rel="noopener" title="Open full size"><img src="${a}.webp" alt="${s}"></a>`;let c=$(`video`,n);c&&(c.muted=!0),$(`figcaption`,t).textContent=s,r.forEach((e,t)=>e.setAttribute(`aria-pressed`,i===t))};r.forEach((e,t)=>{e.onclick=e=>{e.stopPropagation(),i(t)}}),i(0)}(t.media),function(e){if(e===`contact`){let e=$(`form`,nt),t=$(`.read`,e);e.onsubmit=async n=>{n.preventDefault();let r=$(`button`,e);r.disabled=!0,t.textContent=`Sending`;try{let t=Object.fromEntries(new FormData(e)),n=await y8(`contact`,t);lx(`contact`),e.innerHTML=`<p class="done" role="status"><b>Message delivered</b>Thank you, ${f8(String(t.name).split(` `)[0])}. Rishabh has it and will reply to ${f8(t.email)}.</p>`,x8.send(n.key,{name:t.name,email:t.email,message:t.message,replyto:t.email},`Portfolio message from `+t.name);return}catch(e){t.textContent=e.message}r.disabled=!1},$(`#phone`,nt).onclick=async e=>{let t=e.currentTarget;try{let e=(await y8(`phone`,{})).phone,n=document.createElement(`a`);n.className=`card`,n.href=`tel:`+e.replace(/\s/g,``),n.innerHTML=t.innerHTML,$(`span`,n).innerHTML=`<b>Phone</b>${f8(e)}`,t.replaceWith(n),n.focus()}catch(e){T8(e.message)}}}if(e===`feedback`){let e=$(`#fb`,nt);e.onsubmit=async t=>{t.preventDefault();let n=$(`button`,e),r=$(`.read`,e),i=new FormData(e),a=i.getAll(`liked`).map(e=>C8[e]).join(`, `),o={rating:+i.get(`rating`),liked:a,text:i.get(`text`),name:i.get(`name`),website:i.get(`website`)};n.disabled=!0,r.textContent=`Sending`;try{let t=await y8(`feedback`,o);lx(`feedback`),e.innerHTML=`<p class="done" role="status"><b>Thank you</b>Rishabh reads every one of these.</p>`,tx.set(`reviewed`,`1`),x8.send(t.key,{name:o.name||`Anonymous visitor`,rating:o.rating+` of 5`,liked:a||`nothing picked`,message:o.text||`No comment`},`Portfolio feedback, ${o.rating} of 5`)}catch(e){r.textContent=e.message,n.disabled=!1}}}if(e===`plaza`){let e=0,t=0;nt.onclick=async n=>{let r=n.target.dataset;if(r.c||r.h){let i=r.c?`c`:`h`;r.c?e=+r.c:t=+r.h,nt.querySelectorAll(`[data-${i}]`).forEach(e=>e.setAttribute(`aria-pressed`,e===n.target))}if(r.open)return z(r.open);if(n.target.id===`park`){n.target.disabled=!0;try{await y8(`robots`,{color:e,hello:t}),lx(`park`),ux.robots.unshift({color:e,hello:t}),ue(),$(`.read`,nt).textContent=`Parked. Close this panel to see it in the front row.`}catch(e){$(`.read`,nt).textContent=e.message,n.target.disabled=!1}}}}else nt.onclick=e=>{let t=e.target.dataset;t.kind!==void 0&&(nt.querySelectorAll(`[data-kind]`).forEach(t=>t.setAttribute(`aria-pressed`,t===e.target)),nt.querySelectorAll(`[data-kinds]`).forEach(e=>e.hidden=!!t.kind&&!e.dataset.kinds.includes(t.kind))),t.go&&Ce(t.go),t.open&&z(t.open),e.target.id===`go`&&ft(),e.target.id===`goHand`&&ca(!0)}}(e)}document.querySelector(`#chat`).addEventListener(`submit`,()=>{lx(`chat`),bi.mark(`chat`)}),$(`#chat .ready`).addEventListener(`click`,e=>{e.target.closest(`button`)&&(lx(`chat`),bi.mark(`chat`))}),nt.addEventListener(`click`,e=>{let t=e.target.closest(`[data-gfx],[data-time],[data-trail],[data-cell]`);if(!t)return;let n=t.dataset;if(`cell`in n){let e=bi.near();e&&Se(e[0],e[1],null,`the nearest power cell`)}else{`gfx`in n?So(n.gfx):`time`in n?mi(n.time):bi.setTrail(+n.trail);for(let e of t.parentElement.children)e.setAttribute(`aria-pressed`,e===t)}});let dt=null;function ft(){at(),we(),de.forEach(e=>{e.got=!1,e.g.visible=!0}),j.reset(),dt={t:0,n:0},$(`#tRun`).textContent=`Stop the run`}let B=new Set,pt={x:0,y:0},mt={on:!1,mode:`find`,count:0,dir:1,steer:0,speed:0,fist:0},ht=!1,gt=0,_t=e=>/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);addEventListener(`keydown`,e=>{if(e.key===`Escape`)return et.close()?void 0:(at(),we());if(_t(e)||e.ctrlKey||e.metaKey||e.altKey||!pa)return;let t=e.key.toLowerCase();tt.hidden&&(/^(arrow|[wasd]$| $|shift)/.test(t)&&(e.target===document.body||e.target.id===`view`||t!==` `)&&(B.add(t),t!==`shift`&&!(t===` `&&j.bot)&&we(),t!==`shift`&&e.preventDefault()),t===`e`&&ma&&z(ma.id),t===`t`&&!e.repeat&&et.tagged&&(e.preventDefault(),et.start(et.tagged)),t===`q`&&!e.repeat&&rr(),(t===`j`||t===` `&&j.bot)&&!e.repeat&&j.jump(),/^[1-8]$/.test(t)&&!e.repeat&&(j.bot?yr(_r[t-1][0]):t<4&&gr(t-1)),t===`h`&&!e.repeat&&Cr(!Sr),t===`c`&&!e.repeat&&xr(!j.bot),t===`r`&&!e.repeat&&(we(),j.reset()))}),addEventListener(`keyup`,e=>B.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>B.clear());let vt=$(`#stick`),yt=$(`i`,vt),V={id:null,x:0,y:0,hx:0,hy:0,r:46,dir:1,thr:0,str:0},bt=()=>{vt.style.transform=`translate(${V.x-V.hx}px,${V.y-V.hy}px)`,yt.style.transform=`translate(${pt.x*V.r}px,${pt.y*V.r}px)`},xt=e=>{if(e.pointerId!==V.id)return;let t=e.clientX-V.x,n=e.clientY-V.y,r=Math.hypot(t,n),i=V.r;if(r>i*1.25){let e=(r-i*1.25)/r;V.x+=t*e,V.y+=n*e,t-=t*e,n-=n*e}let a=Math.max(i,Math.hypot(t,n));pt.x=t/a,pt.y=n/a,V.dirty=!0},St=e=>{e&&e.pointerId!==V.id||(V.id=null,pt.x=pt.y=0,V.x=V.hx,V.y=V.hy,V.dirty=!0,vt.classList.remove(`on`))};vt.onpointerdown=e=>{if(V.id!==null)return;e.preventDefault(),vt.style.transform=``;let t=vt.getBoundingClientRect();V.hx=t.left+t.width/2,V.hy=t.top+t.height/2,V.r=t.width*.37,V.x=e.clientX,V.y=e.clientY,V.id=e.pointerId;try{vt.setPointerCapture(e.pointerId)}catch{}vt.classList.add(`on`),we(),xt(e)},vt.onpointermove=xt,vt.onpointerup=vt.onpointercancel=vt.onlostpointercapture=St;let H={a:0,b:0,z:1,t:0,ta:0,tb:0},Ct=new Map,wt=null,Tt=0,U=$(`#view`),Et=()=>{let[e,t]=[...Ct.values()];return Math.hypot(e.x-t.x,e.y-t.y)};U.onpointerdown=e=>{if(e.button===0){Ct.set(e.pointerId,{x:e.clientX,y:e.clientY});try{U.setPointerCapture(e.pointerId)}catch{}wt?Ct.size===2&&(Tt=Et(),wt.m=99):wt={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,m:0,t:e.timeStamp,lim:e.pointerType===`mouse`?5:13}}},U.onpointermove=e=>{let t=Ct.get(e.pointerId);if(t&&(t.x=e.clientX,t.y=e.clientY),!wt)return;if(Tt&&Ct.size>1){let t=Et();t>10&&(H.z=Z(H.z*Tt/t,.6,2.4),Tt=t),e.pointerId===wt.id&&(wt.x=e.clientX,wt.y=e.clientY);return}if(e.pointerId!==wt.id)return;let n=e.clientX-wt.x,r=e.clientY-wt.y;wt.m=Math.max(wt.m,Math.hypot(e.clientX-wt.x0,e.clientY-wt.y0)),wt.m<wt.lim||(wt.x=e.clientX,wt.y=e.clientY,wt.go?(H.ta-=n*.0062,H.tb+=r*.0048,H.t=1.6):(wt.go=!0,U.classList.add(`grab`)))};let en=e=>{if(Ct.delete(e.pointerId),Ct.size<2&&(Tt=0),!wt||e.pointerId!==wt.id)return null;let t=wt;return wt=null,U.classList.remove(`grab`),t};if(U.onpointercancel=U.onlostpointercapture=en,m8){let e=null;addEventListener(`pointerdown`,t=>{e=!t.isPrimary&&t.target.closest?.(`button:not(#tJump,#tBoost)`)||null}),addEventListener(`pointerup`,t=>{!t.isPrimary&&e&&e===t.target.closest?.(`button`)&&e.click(),e=null});for(let e of[`gesturestart`,`contextmenu`])addEventListener(e,e=>{_t(e)||e.preventDefault()})}let tn=()=>{St(),Ct.clear(),wt=null,Tt=0,ar=!1,B.clear()};addEventListener(`blur`,tn),document.addEventListener(`visibilitychange`,tn);let nn=new Cm;U.onpointerup=e=>{let t=en(e);if(!t||t.m>=t.lim||!pa||e.pointerType!==`mouse`&&e.timeStamp-t.t>600)return;nn.setFromCamera(new W(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),m);let n=new G,r=le.find(e=>nn.ray.distanceToPoint(n.set(e.x,1.1,e.z))<.7);if(r)return T8(`A visitor's robot says: ${ex[ux.robots[r.i].hello]}`);let i=A.hit.map(e=>[nn.ray.intersectBox(e.box,n)?n.distanceTo(m.position):1e9,e.id]).sort((e,t)=>e[0]-t[0])[0],a=nn.ray.intersectPlane(new _o(new G(0,1,0),0),new G),o=a?a.distanceTo(m.position):1e9,s=!dt&&et.pick(nn.ray);if(s&&s[1]<i[0]+.5)return we(),hn&&_n(),et.start(s[0]);if(i[0]<o)return ma?.id===i[1]?z(i[1]):Ce(i[1]);a&&t4(a.x,a.z,.5)&&(dt&&T8(``,1),Se(a.x,a.z))},U.addEventListener(`wheel`,e=>{H.z=Z(H.z*(1+e.deltaY*.001),.6,2.4)},{passive:!0});let rn=$(`#map`),K=rn.getContext(`2d`),on=560/284,sn=document.createElement(`canvas`);sn.width=560,sn.height=280;{let e=sn.getContext(`2d`),t=e=>(e+70)*on,n=e=>(e+142)*on;e.fillStyle=`#0c1230`,e.fillRect(0,0,560,280),e.fillStyle=`#1a3a70`,e.fillRect(n(-70),t(-70),140*on,140*on);for(let r of[110,x2])e.fillRect(n(r-32),t(-26),64*on,64*on);e.strokeStyle=`#5a6fc4`,e.lineWidth=7*on,e.lineCap=`round`;for(let r of v3){e.beginPath();let i=r===6?94:46;e.moveTo(n(-i),t(r)),e.lineTo(n(i),t(r)),e.stroke()}for(let r of y3)e.beginPath(),e.moveTo(n(r),t(-46)),e.lineTo(n(r),t(r?32:54)),e.stroke();e.strokeRect(n(95),t(-6),30*on,26*on);for(let r of S2)e.fillStyle=`#ff6b4f`,e.fillRect(n(r.x0),t(r.z0),(r.x1-r.x0)*on,(r.z1-r.z0)*on);e.strokeStyle=`#ff6b4f`,e.lineWidth=4,e.beginPath(),e.arc(n(w2.x),t(-10.5),8,0,7),e.stroke();for(let[r,i]of Object.values(e4))e.fillStyle=`#ff8f6b`,e.beginPath(),e.arc(n(r),t(i),6,0,7),e.fill();for(let r of o3)r.id!==`play`&&(e.fillStyle=E4.some(e=>e.id===r.id)?`#ffb547`:`#f5f3ff`,e.fillRect(n(r.x)-9,t(r.z)-7,18,14));e.fillStyle=`#8df0ff`,e.beginPath(),e.arc(n(0),t(6),6,0,7),e.fill()}rn.onclick=e=>{let t=rn.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*284-142,r=(e.clientY-t.top)/t.height*70*2-70,i=o3.map(e=>[Math.hypot(e.x-n,e.z-r),e]).sort((e,t)=>e[0]-t[0])[0];i[0]<14&&Ce(i[1].id)};let cn=null;rn.onpointermove=e=>{let t=rn.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*284-142,r=(e.clientY-t.top)/t.height*70*2-70,i=o3.map(e=>[Math.hypot(e.x-n,e.z-r),e]).sort((e,t)=>e[0]-t[0])[0];cn=i[0]<14?i[1]:null,rn.style.cursor=cn?`pointer`:`default`},rn.onpointerleave=()=>cn=null;let ln=new hc(new ef(.36).scale(1,1.45,1),new gf({color:`#ffb547`,emissive:`#ff9a2e`,emissiveIntensity:.55,metalness:.5,roughness:.35}),o3.length),un=$(`#pin`);ln.frustumCulled=!1,ln.visible=!1,p.add(ln);let dn=null;un.onclick=()=>dn&&Ce(dn);let fn=e=>{ln.visible=pa;let t=null,n=1e9;if(o3.forEach((r,i)=>{let a=Math.hypot(r.pad[0]-j.x,r.pad[1]-j.z),o=3.3+(p8?0:Math.sin(e*2+i)*.18),s=Z((a-3)/3,.001,1);if(me.position.set(r.pad[0],o,r.pad[1]),me.rotation.set(0,p8?0:e*1.2+i,0),me.scale.setScalar(s),me.updateMatrix(),ln.setMatrixAt(i,me.matrix),me.rotation.set(0,0,0),me.scale.setScalar(1),ua.set(r.pad[0],4.6,r.pad[1]).project(m),ua.z>1||a<5||a>27||Math.abs(ua.x)>.62||ua.y>.62||ua.y<-.5)return;let c=a*(1+Math.abs(ua.x)*1.5)*(r.id===dn?.82:1);c<n&&(n=c,t=[r,ua.x,ua.y])}),ln.instanceMatrix.needsUpdate=!0,!t||!pa||!tt.hidden||dt||ma||hn||et.on||et.tagged||fa>0||document.body.classList.contains(`bare`)){un.hidden=!0,dn=null;return}let[r,i,a]=t;r.id!==dn&&(dn=r.id,un.textContent=r.name),un.hidden=!1,un.style.transform=`translate(-50%,-100%) translate(${((i+1)/2*innerWidth).toFixed(1)}px,${((1-a)/2*innerHeight).toFixed(1)}px)`},pn=[`arrow`,`net`,`orbit`,`city`,`gestro`],mn=$(`#tour`),hn=null,gn=e=>{let t=o3.find(t=>t.id===pn[e]),n=E4.find(t=>t.id===pn[e]);hn={i:e,p:t,there:0,t:0},$(`.n`,mn).textContent=`Stop ${e+1} of ${pn.length}`,$(`h2`,mn).textContent=n.name,$(`.t`,mn).textContent=n.short,$(`.m`,mn).innerHTML=n.facts.map(([e,t])=>`<li><b>${e}</b>${t}</li>`).join(``),$(`[data-t=next]`,mn).textContent=e<pn.length-1?`Next stop`:`Finish`,$(`[data-t=open]`,mn).hidden=!1,$(`.m`,mn).hidden=!1,H.t=0,Se(...t.pad,null,null,0)},_n=()=>{hn=null,mn.hidden=!0,document.body.classList.remove(`touring`)},vn=()=>{lx(`tour`),at(),j.bot&&xr(!1),dt=null,T8(``,1),Cr(!0,!0),document.body.classList.add(`touring`),gn(0)},yn=()=>{we(),hn={end:1},$(`.n`,mn).textContent=`That was the tour`,$(`h2`,mn).textContent=`Want the details?`,$(`.t`,mn).textContent=`The resume has everything on one page. Or stay and drive around.`,$(`.m`,mn).hidden=!0,$(`[data-t=open]`,mn).textContent=`Read the resume`,$(`[data-t=next]`,mn).textContent=`Contact Rishabh`,$(`[data-t=end]`,mn).textContent=`Drive around`};mn.onclick=e=>{let t=e.target.dataset.t;if(t&&hn){if(hn.end)t===`open`?location.href=`/resume`:(_n(),t===`next`?z(`contact`):U.focus({preventScroll:!0}));else if(t===`open`){let e=hn.p.id;we(),_n(),z(e)}else t===`next`?(we(),hn.i<pn.length-1?gn(hn.i+1):yn()):(we(),_n())}};let bn=e=>{if(!hn||(mn.hidden=!tt.hidden||document.body.classList.contains(`bare`),hn.end||he))return;let t=hn.p;if(!hn.there){if(Math.hypot(j.x-t.pad[0],j.z-t.pad[1])>5)return _n();hn.there=1}if(hn.t>1.5&&Math.abs(j.v)>2.5)return _n();let n=Math.atan2(t.x-j.x,-(t.z-j.z))-ga;H.a+=Math.atan2(Math.sin(n-H.a),Math.cos(n-H.a))*(1-Math.exp(-2.2*e)),H.t=2,(hn.t+=e)>8.5&&(hn.i<pn.length-1?gn(hn.i+1):yn())};$(`#tTour`).onclick=vn,$(`#goTour`).onclick=()=>{nx=$(`#who`).value.trim().slice(0,20),tx.set(`name`,nx),Co(),fa=0,vn()},$(`#tHelp`).onclick=()=>z(`help`),$(`#tAsk`).onclick=()=>{we(),hn&&_n(),dt&&$(`#tRun`).click(),at(),Cr(!0,!0),et.start(et.nearest())},$(`#tFb`).onclick=()=>z(`feedback`);let xn=!!tx.get(`reviewed`),Cn=0,tr=e=>{xn||!pa||!tt.hidden||dt||et.on||(Cn+=e)>150&&(xn=!0,T8(`Enjoying the city? Tell Rishabh in the menu, under Give feedback.`,8e3))};$(`#bPlaces`).onclick=()=>z(`places`),$(`#bContact`).onclick=()=>z(`contact`),$(`#tRun`).onclick=()=>dt?(dt=null,de.forEach(e=>e.g.visible=!1),$(`#tRun`).textContent=`Rescue run`,T8(`Rescue run stopped.`)):z(`run`),$(`#home`).onclick=()=>{we(),j.reset()};let nr=14,rr=(e=j.x,t=j.z)=>{py.uBeat.value.set(e,t,0,p8?.35:1),nr=32,_i(196,.5),setTimeout(()=>_i(392,.5),140)},ir=e=>{let t=py.uBeat.value;t.w>0?(t.z+=e*24,t.w=(p8?.35:1)*Z((104-t.z)/40,0,1)):pa&&(nr-=e)<0&&rr(-20,-7)};$(`#tPulse`).onclick=()=>{rr(),U.focus({preventScroll:!0})};let ar=!1,or=0,sr=0,cr=$(`#spd`),lr=$(`#fuel i`),dr=$(`#trick`),fr,pr=()=>{_a%4||(cr.textContent=Math.round(Math.hypot(j.v,j.s)*4),lr.style.transform=`scaleX(${j.fuel.toFixed(3)})`,$(`#hud`).classList.toggle(`on`,j.boosting),$(`#hud`).classList.toggle(`dry`,j.empty))},mr=()=>{for(;j.events.length;){let e=j.events.shift();e.type===`trick`?(lx(`trick`),bi.mark(`trick`),/loop/i.test(e.name)&&bi.mark(`loop`),sr+=e.pts,or=Math.max(or,e.pts),dr.innerHTML=`<b>${e.name}</b><span>${e.pts} points, ${sr} in total</span>`,dr.classList.remove(`go`),dr.offsetWidth,dr.classList.add(`go`),clearTimeout(fr),fr=setTimeout(()=>dr.classList.remove(`go`),2600),_i(660),setTimeout(()=>_i(990,.2),90),e.pts>=900&&rr()):e.type===`land`?(P.land(e.k),_i(90,.14)):e.type===`ring`?P.burst(j.x,j.y+1,j.z):e.type===`pad`?_i(520,.18):e.type===`crash`?(P.land(1),T8(`Rough landing. Let go of the keys in the air and the rover levels itself.`,2600)):e.type===`fall`?T8(`Too slow for the loop. Hit the green boost pad first.`,2600):e.type===`hit`&&(P.knock(e.x??j.x,j.y,e.z??j.z,e.k),_i(110,.12))}},hr=[7,11,15],gr=e=>{j.top=hr[e],document.querySelectorAll(`#gear button`).forEach((t,n)=>t.setAttribute(`aria-pressed`,n===e)),tx.set(`gear`,String(e))};document.querySelectorAll(`#gear button`).forEach((e,t)=>e.onclick=()=>{gr(m8?(t+1)%3:t),U.focus({preventScroll:!0})}),gr(/^[012]$/.test(tx.get(`gear`))?+tx.get(`gear`):1);let _r=[[`groove`,`Groove`],[`floss`,`Floss`],[`robot`,`Robot`],[`disco`,`Disco`],[`twirl`,`Twirl`],[`cheer`,`Cheer`],[`wave`,`Wave`],[`bow`,`Bow`]],vr=$(`#emotes`);vr.innerHTML=_r.map(([e,t],n)=>`<button data-e="${e}">${m8?``:`<i>${n+1}</i>`}${t}</button>`).join(``);let yr=e=>{e&&we(),e===j.emote&&(e=null),j.emote=e,j.emoteT=0,e&&(j.v=j.s=0),vr.querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-pressed`,t.dataset.e===e))};vr.onclick=e=>{let t=e.target.closest(`button`);t&&(yr(t.dataset.e),U.focus({preventScroll:!0}))};let br=(e,t)=>{if(vr.hidden=!j.bot||!pa||!tt.hidden||document.body.classList.contains(`bare`),document.body.classList.toggle(`dance`,!vr.hidden),!j.emote)return;if(!j.bot||Math.abs(t)>.1||j.air||he)return yr(null);let n=j.emoteT;if(j.emoteT+=e,gi?.on&&!/wave|bow/.test(j.emote)&&(n*3.8|0)!=(j.emoteT*3.8|0)){let e=(j.emoteT*3.8|0)%8;_i(e%2?420:74,.16),(e===2||e===5||e===7)&&_i([330,0,0,392,0,494][e-2]||330,.2)}},xr=e=>{yr(null),j.setBot(e);let t=$(`#tBot`);t.setAttribute(`aria-pressed`,e),t.textContent=e?`Drive GESTRO`:`Walk as a robot`,T8(e?`You are a robot now. Pick a dance below, or walk around.`:`Back in GESTRO.`,2600),we()};$(`#tBot`).onclick=()=>{xr(!j.bot),U.focus({preventScroll:!0})};let Sr=!1,Cr=(e,t)=>{Sr=e,document.body.classList.toggle(`fold`,e),document.body.classList.toggle(`bare`,e&&!t);let n=$(`#tHide`);n.setAttribute(`aria-expanded`,!e),n.setAttribute(`aria-label`,e?`Show the controls`:`Hide the controls`),$(`span`,n).textContent=e?`Menu`:`Hide`,e&&!t&&at()};Cr(!0,!0),$(`#tHide`).onclick=()=>Cr(!Sr,!0),$(`#tBare`).onclick=()=>{Cr(!0),U.focus({preventScroll:!0})},$(`#tJump`).onpointerdown=e=>{e.preventDefault(),j.jump()},$(`#tJump`).onclick=e=>{e.detail||j.jump()};let wr=$(`#tBoost`);wr.onpointerdown=e=>{wr.setPointerCapture(e.pointerId),we(),ar=!0},wr.onpointerup=wr.onpointercancel=wr.onlostpointercapture=()=>ar=!1;let Tr=$(`#keys`),Er=0;m8&&(Tr.innerHTML=`<span><b>Stick</b> drive</span><span><b>Tap the road</b> go there</span><span><b>Drag</b> look around</span>`);let ei=e=>{if(Er<0||!pa)return;Er+=e*(Math.abs(j.v)>2?2.2:1);let t=Er>(m8?12:26);Tr.hidden=t||fa>0||!tt.hidden||!!dt||!!ma||!!hn||!!et.on||mt.on||document.body.classList.contains(`bare`),document.body.classList.toggle(`guide`,!Tr.hidden),t&&(Er=-1)},ti={day:.3,sunset:.566,night:.8},ii=0,ai=ti[tx.get(`time`)]?tx.get(`time`):`auto`,oi=ti[ai]??.2,si=0,ci=new G,li=_.clone().normalize(),ui=new G;new q;let pi=(e,t,n)=>(n=Z((n-e)/(t-e),0,1))*n*(3-2*n),mi=e=>{ai=e,tx.set(`time`,e===`auto`?``:e);let t=$(`#tNight`);t.textContent=`Time: ${{auto:`Moving`,day:`Day`,sunset:`Sunset`,night:`Night`}[e]}`};$(`#tNight`).onclick=()=>{let e=[`auto`,`day`,`sunset`,`night`];mi(e[(e.indexOf(ai)+1)%4]),T8({auto:`Time moves by itself: a full day in eight minutes.`,day:`Day.`,sunset:`Sunset.`,night:`Night. The headlights are on.`}[ai])},mi(ai);let hi=function(){let e,t,n,r,i,a={},o=!1,s=0,c=3,l=1,u=0,d=2,f=0,p=()=>e.currentTime,m=(n,r=t)=>{let i=e.createGain();return i.gain.value=n,i.connect(r),i},h=(t,n,r,i)=>{let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,a.connect(i),a},g=(n,r=t)=>{if(!e.createStereoPanner)return r;let i=e.createStereoPanner();return i.pan.value=Z(n,-1,1),i.connect(r),i},_=(t,n,r)=>{let a=m(0),o=h(t,n,r,a),s=e.createBufferSource();return s.buffer=i,s.loop=!0,s.connect(o),s.start(0,Math.random()*2),{g:a,b:o}},v=(t,n,r)=>{let i=e.createOscillator();return i.type=t,i.frequency.value=n,i.connect(r),i.start(),i};function y(){e=new AudioContext,n=e.createDynamicsCompressor(),n.threshold.value=-16,n.ratio.value=5,n.connect(e.destination),t=e.createGain(),t.gain.value=0,t.connect(n),i=e.createBuffer(1,e.sampleRate*3,e.sampleRate);{let e=i.getChannelData(0),t=0;for(let n=0;n<e.length;n++){let r=Math.random()*2-1;t=t*.6+r*.4,e[n]=t}}let o=e.createBuffer(2,e.sampleRate*2.4,e.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}let s=e.createConvolver();s.buffer=o,s.connect(m(.55)),r=e.createGain(),r.connect(s),r.connect(t),a.sea=_(`lowpass`,420,.3),a.hiss=_(`bandpass`,2600,.4),a.wind=_(`bandpass`,700,.7),a.skid=_(`bandpass`,1500,2.2),a.jet=_(`bandpass`,900,.9),a.hum=_(`lowpass`,130,.8),a.mg=m(0),a.mf=h(`lowpass`,300,1.2,a.mg);let c=m(.5,a.mf),l=m(.34,a.mf),u=m(.12,a.mg);a.o1=v(`sawtooth`,48,c),a.o2=v(`sawtooth`,48.6,l),a.o3=v(`sine`,220,u)}let b=(e,t,n,r,i,a)=>{e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),t+n),e.gain.setValueAtTime(Math.max(2e-4,a),t+n+r),e.gain.exponentialRampToValueAtTime(1e-4,t+n+r+i)},x=(n,r,i=.08,a=`sine`,o=t,s=p(),c=0,l=.006)=>{let u=e.createGain(),d=e.createOscillator();u.connect(o),d.type=a,d.frequency.setValueAtTime(n,s),c&&d.frequency.exponentialRampToValueAtTime(c,s+r),b(u,s,l,0,r,i),d.connect(u),d.start(s),d.stop(s+r+l+.05)},S=(n,r,a,o,s,c=t,l=p(),u=0,d=.004)=>{let f=e.createGain(),m=h(n,r,a,f),g=e.createBufferSource();f.connect(c),g.buffer=i,u&&(m.frequency.setValueAtTime(r,l),m.frequency.exponentialRampToValueAtTime(u,l+o)),b(f,l,d,0,o,s),g.connect(m),g.start(l,Math.random()*2),g.stop(l+o+d+.05)},C={click:()=>{x(1900,.035,.03,`triangle`),S(`highpass`,3e3,.5,.02,.03)},jump:()=>{x(170,.22,.13,`triangle`,t,p(),520),S(`bandpass`,600,1,.2,.05,t,p(),2200)},land:e=>{x(120,.2,.1+.18*e,`sine`,t,p(),38),S(`lowpass`,420,.5,.16,.12+.2*e)},bump:e=>{x(190,.12,.14*e+.05,`triangle`,t,p(),70),S(`bandpass`,1300,.8,.09,.14*e+.04)},cell:e=>{let t=523.25*2**([0,2,4,7,9,12,14,16][e%8]/12),n=p();x(t,.5,.11,`sine`,r,n),x(t*2,.35,.05,`sine`,r,n+.05),x(t*1.5,.5,.07,`triangle`,r,n+.09)},win:()=>{let e=p();[0,4,7,12,16,19].forEach((t,n)=>x(523.25*2**(t/12),.7,.09,`triangle`,r,e+n*.085))},place:()=>{let e=p();x(392,.4,.07,`sine`,r,e),x(587.3,.6,.07,`sine`,r,e+.11)},spark:e=>{let n=p();for(let r=0;r<4;r++)S(`highpass`,3500+Math.random()*3e3,1,.02+Math.random()*.03,.1*e,t,n+r*.035+Math.random()*.02)},boom:(e,t)=>{let n=p(),i=g(t,r);S(`lowpass`,260,.4,.9,.34*e,i,n,60),x(80,.5,.2*e,`sine`,i,n,34);for(let t=0;t<14;t++)S(`highpass`,4200,1,.03,.03*e,i,n+.25+Math.random()*.7)},launch:(e,t)=>x(600,.9,.018*e,`sine`,g(t),p(),1900,.05),foot:(e,n)=>{x(e?150:132,.1,.07+Math.min(.05,n*.005),`sine`,t,p(),48),S(`bandpass`,e?1900:1650,3,.03,.02)},pad:()=>{x(300,.35,.08,`sawtooth`,r,p(),1400)}};return{get on(){return o},get end(){return n},set(n){if(n&&!e)try{y()}catch{return o=!1}if(o=n,e)return n&&e.resume(),t.gain.cancelScheduledValues(p()),t.gain.setTargetAtTime(n?.9:0,p(),n?.5:.08),n||setTimeout(()=>{o||e.suspend()},500),o},hush(t){e&&o&&(t?e.suspend():e.resume())},play(t,...n){o&&e.state===`running`&&C[t](...n)},beep(t,n=.12){o&&e.state===`running`&&x(t,n+.06,.075,`sine`,r)},tick(t,n){if(!o||e.state!==`running`)return;s+=t;let i=p(),m=(e,t,n=.12)=>e.setTargetAtTime(t,i,n),_=Math.abs(n.v),v=n.quiet?.35:1,y=Z(1-n.sea/34,0,1),b=.5+.5*Math.sin(s*.55)*Math.sin(s*.23+1);m(a.sea.g.gain,(.02+y*.1)*(.6+b*.6)*v,.4),m(a.hiss.g.gain,y*.022*b*v,.4),m(a.hum.g.gain,.05*v,.5),m(a.wind.g.gain,(Z(_/30,0,1)**1.6*.1+(n.air?.03:0))*v),m(a.wind.b.frequency,500+_*38);let S=n.bot?0:n.air?.5:1;m(a.mg.gain,n.bot?0:(.012+Z(_/12,0,1)*.05+(n.boost?.02:0))*v*(.4+.6*S),.07);let C=44+_*6.2+(n.air?26:0)+Math.abs(n.thr)*5;if(m(a.o1.frequency,C,.06),m(a.o2.frequency,C*1.013,.06),m(a.o3.frequency,C*4.02,.06),m(a.mf.frequency,240+_*62+(n.boost?700:0),.08),m(a.skid.g.gain,n.slide>2.6&&!n.air&&!n.bot?Z((n.slide-2.2)/8,0,1)*.1:0,.05),m(a.skid.b.frequency,1100+n.slide*60),m(a.jet.g.gain,n.boost?.1:0,.09),m(a.jet.b.frequency,700+_*26),(c-=t)<0&&(c=1.2+Math.random()*5,n.dark<.4)){let e=g(Math.random()*1.6-.8,r),t=2+(Math.random()*4|0),n=2300+Math.random()*1500,a=Math.random()<y*.7+.08;for(let r=0;r<t;r++)a?x(1150+Math.random()*120,.28,.012,`triangle`,e,i+r*.36,760,.04):x(n*(1+Math.random()*.2),.07+Math.random()*.06,.012,`sine`,e,i+r*(.11+Math.random()*.05),n*(1.2+Math.random()*.4),.01)}if((l-=t)<0&&(l=.55+Math.random()*.9,n.dark>.55)){let e=g(Math.random()*1.8-.9),t=4100+Math.random()*500;for(let r=0;r<4;r++)x(t,.028,.01*n.dark,`sine`,e,i+r*.052)}let w=[[0,4,7,11],[-3,0,4,7],[-7,-3,0,4],[-5,-1,2,7]];if((u-=t)<0){u=7.5,f=(f+1)%4;for(let t of w[f]){let a=e.createGain(),o=h(`lowpass`,r2(900,520,n.dark),.4,a),s=e.createOscillator(),c=e.createOscillator();a.connect(r),s.type=`triangle`,c.type=`sine`,s.frequency.value=130.81*2**(t/12),c.frequency.value=s.frequency.value*2.003,s.connect(o),c.connect(o),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.016*v,i+2.4),a.gain.linearRampToValueAtTime(1e-4,i+9),s.start(i),c.start(i),s.stop(i+9.1),c.stop(i+9.1)}}if((d-=t)<0&&(d=[.47,.47,.94,1.41][Math.random()*4|0]*r2(1,1.8,n.dark),Math.random()<.62)){let e=w[f][Math.random()*4|0]+12*(1+(Math.random()*2|0));x(130.81*2**(e/12)*2,.9,.017*v,`sine`,g(Math.random()-.5,r),i,0,.012)}}}}(),gi=hi,_i=(e,t)=>hi.beep(e,t),vi=()=>{for(let e of[`#tSound`,`#bSound`]){let t=$(e);t.setAttribute(`aria-pressed`,hi.on),e===`#bSound`&&(t.setAttribute(`aria-label`,hi.on?`Turn the sound off`:`Turn the sound on`),t.classList.toggle(`off`,!hi.on))}},yi=()=>{hi.set(!hi.on),tx.set(`sound`,hi.on?``:`off`),vi()};$(`#tSound`).onclick=$(`#bSound`).onclick=yi,vi(),document.addEventListener(`visibilitychange`,()=>hi.hush(document.hidden)),document.addEventListener(`click`,e=>{e.target.closest(`button`)&&!e.target.closest(`#tSound,#bSound`)&&hi.play(`click`)});let bi=Eb({did:lx,scene:p,nav:fe,rover:j,store:tx,fx:P,sound:hi,say:(e,t)=>{!dt&&!hn&&T8(e,t)},places:o3,calm:p8,changed:()=>{$(`#quest .c`).textContent=`${bi.S.cells.length}/${bi.spots.length}`,$(`#quest .p`).textContent=`${bi.S.places.length}/${o3.length}`}});$(`#quest .c`).textContent=`${bi.S.cells.length}/${bi.spots.length}`,$(`#quest .p`).textContent=`${bi.S.places.length}/${o3.length}`,$(`#quest`).onclick=()=>z(`explore`);let xi=function(e,t,n){let r=new ms({color:new q(1.6,2.4,3),transparent:!0,blending:2,depthWrite:!1,side:2}),i=Array.from({length:3},()=>{let t=new co,n=new Float32Array(84),i=[];t.setAttribute(`position`,new ya(n,3));for(let e=0;e<13;e++)i.push(e*2,e*2+1,e*2+2,e*2+2,e*2+1,e*2+3);t.setIndex(i);let a=new Y(t,r.clone());return a.frustumCulled=!1,a.visible=!1,e.add(a),{m:a,p:n,t:0,j:0,a:null,b:null}}),a=2,o=null;return{onArc:e=>o=e,tick(e,r){if((a-=e)<0){a=.5+Math.random()*1.6;let e=i.find(e=>!e.m.visible),r=t.filter(([e,t])=>{let r=Math.hypot(e-n.x,t-n.z);return r>3&&r<17});if(e&&r.length>3){let t=r[Math.random()*r.length|0],i=r.filter(e=>{let n=Math.hypot(e[0]-t[0],e[1]-t[1]);return n>1.2&&n<5});i.length&&(e.a=t,e.b=i[Math.random()*i.length|0],e.t=.22+Math.random()*.25,e.j=0,e.m.visible=!0,o?.(Math.hypot(t[0]-n.x,t[1]-n.z)))}}for(let t of i){if(!t.m.visible)continue;if(t.t-=e,t.t<=0){t.m.visible=!1;continue}if(t.m.material.opacity=Math.min(1,t.t*9),(t.j-=e)>0)continue;t.j=.045;let[n,r]=t.a,[i,a]=t.b,o=i-n,s=a-r,c=Math.hypot(o,s),l=.5+c*.3;for(let e=0;e<14;e++){let i=e/13,a=Math.sin(i*Math.PI),u=(Math.random()-.5)*.55*a,d=n+o*i-s/c*u,f=r+s*i+o/c*u,p=.12+a*l+(Math.random()-.5)*.45*a,m=.035+.05*a;t.p.set([d,p-m,f,d,p+m,f],e*6)}t.m.geometry.attributes.position.needsUpdate=!0}}}}(p,A.spots,j);xi.onArc(e=>hi.play(`spark`,Z(1.1-e/16,.15,1)));let Si=[`#ff5d5d`,`#ffc23a`,`#5fe06a`,`#45c8ff`,`#c07bff`,`#ff7bc0`,`#fff2c0`],Ci=14,wi=[],Ti=(e,t)=>{let n=Math.random()*6.283,r=26+Math.random()*34,i=e??j.x*.5+Math.sin(n)*r,a=t??j.z*.5-18+Math.cos(n)*r;wi.push({x:i,z:a,y:2,top:30+Math.random()*14,c:new q(Si[Math.random()*Si.length|0]),c2:new q(Si[Math.random()*Si.length|0])}),hi.play(`launch`,.8,(i-j.x)/60)},Ei=e=>{pa&&!p8&&(ii>.8&&!dt||bi.party>0)&&(Ci-=e)<0&&(Ci=bi.party>0?.45:Math.random()<.55?.7:9+Math.random()*14,Ti());for(let t=wi.length;t--;){let n=wi[t];if(n.y+=e*24,P.puff(n.x,n.y,n.z,0,-2,0,1.6,1.2,.7,.8,.5,.35),n.y<n.top)continue;wi.splice(t,1);let r=h8?34:64;for(let e=0;e<r;e++){let t=Math.random()*2-1,r=Math.random()*6.283,i=Math.sqrt(1-t*t),a=9+Math.random()*3.4,o=e%3?n.c:n.c2;P.puff(n.x,n.y,n.z,Math.cos(r)*i*a,t*a+2,Math.sin(r)*i*a,o.r*2.2,o.g*2.2,o.b*2.2,1,.85,1.5+Math.random()*.5,5.2)}let i=Math.hypot(n.x-j.x,n.z-j.z);setTimeout(()=>hi.play(`boom`,Z(1.1-i/110,.3,1),(n.x-j.x)/60),i*4)}};document.querySelectorAll(`[data-top]`).forEach(e=>{e.onclick=()=>z(e.dataset.top)});let ea=e8({scene:p,rover:j,life:M,nature:N,nav:fe,fx:P,sound:hi,say:(e,t)=>{!dt&&!hn&&T8(e,t)},pulse:([e,t])=>rr(e,t),salute:(e,t)=>Ti(e,t),kit:k.geo,mat:A.mat,calm:p8,isDark:()=>ii>.55}),ta=A.hand,na=null,ra=!1,ia=$(`#cam`),aa=$(`p`,ia),oa,sa=()=>oa||=((e,t,n)=>d8(e,t,n).then(e=>e?.()))(()=>import(`./hands-3lDD9Hfa.js`).then(e=>()=>e.warm().then(()=>e)),[]).catch(e=>{throw oa=null,Object.assign(e,{stale:/import|fetch|module/i.test(e.message)})});async function ca(e=!na){let t=$(`#tHand`);if(!ra&&!((!e||na)&&(na?.(),na=null,mt.on=!1,mt.count=0,mt.mode=`find`,j.hand=null,ta.fingers=null,ia.hidden=!0,t.setAttribute(`aria-pressed`,`false`),t.textContent=`Drive with my hand`,!e))){ra=!0,at(),ia.hidden=!1,aa.textContent=`Allow the camera. Video stays on your device and is never sent anywhere.`;try{let{startHands:e}=await sa();na=await e($(`video`,ia),$(`canvas`,ia),e=>{ta.fingers=e.fingers,e.mode===`drive`&&mt.mode===`find`&&(_i(720,.15),lx(`hand`)),e.count&&e.count!==mt.count&&we(),e.fist>1.2&&!(mt.fist>1.2)&&ma&&tt.hidden&&z(ma.id),!tt.hidden&&e.count===5&&mt.count!==5&&at(),Object.assign(mt,e,{on:!0}),aa.innerHTML=e.dark?`<b>It is too dark to see your hand</b> Turn on a light or face a window.`:e.mode===`find`?e.side<0?`<b>That is the back of your hand</b> Turn your palm to the camera.`:e.seen?`<b>Hold still</b> Open palm to the camera, fingers up.`:`<b>Show your palm</b> Fingers up, about 50 cm from the camera.`:!e.seen&&!e.count?`<b>Hand lost</b> Bring it back into view.`:e.count?`<b>${e.dir>0?`Palm: forward`:`Back of hand: reverse`} ${e.count}${e.steer?e.steer>0?`, right`:`, left`:``}</b> Fingers set the speed. Tilt to steer. Turn your hand over to ${e.dir>0?`reverse`:`go forward`}.`:`<b>Stop</b> ${ma?`Keep the fist to open `+ma.name+`.`:`Open your hand to go.`}`}),t.setAttribute(`aria-pressed`,`true`),t.textContent=`Stop hand driving`,Cr(!0,!0)}catch(e){console.warn(`hand tracking`,e),aa.textContent=e.stale?`This page is from before the last update. Refresh it and try again.`:/NotReadable|TrackStart/.test(e.name)?`Another app is using the camera. Close it and try again.`:e.name===`NotAllowedError`?`The camera is blocked. Allow it from the address bar, then press the button again.`:/NotFound|NoCamera/.test(e.name)?`No camera found on this device.`:`Hand tracking could not load. Check your connection and try again.`,setTimeout(()=>{!na&&!ra&&(ia.hidden=!0)},7e3)}ra=!1}}$(`#tHand`).onclick=()=>ca();let la=$(`#marks`),ua=new G,da=de.map(()=>{let e=document.createElementNS(`http://www.w3.org/2000/svg`,`g`);return e.innerHTML=`<rect fill="none" stroke="#ffb547" stroke-width="3"/><rect class="b" height="22" width="104" fill="#ffb547"/><text fill="#0b1026" font-size="14" font-weight="700" font-family="Instrument Sans Variable,sans-serif"/>`,e.style.display=`none`,la.append(e),e});de.forEach(e=>e.g.visible=!1);let fa=0,pa=!1,ma=null,ha=0,ga=0,_a=0;new G,new G;let va=new G(0,60,110),ba=new G(0,0,10),xa=new G,Ca=new G,wa=0,J={d:9,p:.4,s:0,y:0,l:0,x:0,z:0,u:0,k:0,on:0},Ea=()=>{t.setPixelRatio(d),t.setSize(innerWidth,innerHeight,!1),oe&&(oe.setPixelRatio(d),oe.setSize(innerWidth,innerHeight)),ne.size(innerWidth*d*(l.q>2?.5:.34),innerHeight*d*(l.q>2?.5:.34)),m.aspect=innerWidth/innerHeight,m.updateProjectionMatrix()};addEventListener(`resize`,Ea),Ea();let eo=0,to=e=>{let n=j.x>74?110:j.x<-74?x2:0;(n!==eo||e)&&(eo=n,E.position.copy(ci).multiplyScalar(128),E.position.x+=eo,E.target.position.set(eo,0,0),E.target.updateMatrixWorld(),E.shadow.needsUpdate=t.shadowMap.needsUpdate=!0)},no=0;function ro(e){ha+=e;{let t=pt.x||pt.y?w6(pt.x,pt.y,V.dir):{thr:0,str:0,dir:1};V.dir=t.dir,V.thr=i2(V.thr,t.thr,t.thr?14:30,e),V.str=i2(V.str,t.str,Math.abs(t.str)>Math.abs(V.str)?15:26,e),Math.abs(V.thr)<.01&&!t.thr&&(V.thr=0),Math.abs(V.str)<.01&&(V.str=0),V.dirty&&(V.dirty=!1,bt());let n=1-Math.exp(-(m8?24:60)*e),r=H.ta*n,i=H.tb*n;H.a+=r,H.ta-=r,H.b=Z(H.b+i,-.44,.82),H.tb-=i}let n=0,r=0,i=B.has(`shift`),a=!tt.hidden&&!he;if(pa&&!a){if(j.auto=!!he,he)[n,r]=Ee(e),j.bot&&he&&(j.turnTo=j.h+(he.e||0),he.rev>0?(j.turnTo=null,n=-.6):n=Math.max(.25,Math.min(1,n*1.5)));else{n=(B.has(`w`)||B.has(`arrowup`))-(B.has(`s`)||B.has(`arrowdown`)),r=(B.has(`d`)||B.has(`arrowright`))-(B.has(`a`)||B.has(`arrowleft`));let t=V.thr||V.str;if(j.bot?(n-=pt.y,r+=pt.x):(n+=V.thr,r+=V.str),ht=!1,mt.on&&mt.mode===`drive`&&!n&&!r&&!pt.x&&!pt.y?(mt.count?(n=mt.speed*mt.dir,r=mt.steer*(j.bot?.8:1)):j.v*=Math.exp(-7*e),j.hand={aim:mt.dir>0?mt.steer*.75:Math.PI-mt.steer*.75,m:mt.speed,boost:!1}):j.hand=null,n=Z(n,-1,1),r=Z(r,-1,1),j.turnTo=null,j.bot&&!mt.on){let e=Math.min(1,Math.hypot(n,r));e>.05&&(j.turnTo=ga+H.a+Math.atan2(r,n)),n=e,r=0}else t?gt=r:mt.on||(gt+=(r-gt)*(1-Math.exp(-(r?13:45)*e)),r=Math.abs(gt)<.02?0:gt)}}else gt=0;no<2&&pa&&!hn&&Math.abs(j.v)>2&&(no+=e)>=2&&lx(`drive`),br(e,n),bn(e);{let t=wt?et.stopAim():et.aim(e);t!=null&&(H.a+=ge(t-ga-H.a)*(1-Math.exp(-4*e)),H.t=4)}if(mt.on&&mt.mode===`drive`||hn&&he){let e=j.top;j.top=15,j.hg=e}j.step(e,n,r,i||ar||ht,B.has(` `)&&!j.bot),j.hg&&=(j.top=j.hg,0),mr(),pr();let o=p8?ha*.35:ha;for(let t of A.tick)t(e,o,j);dt&&(dt.t+=e,T8(`${dt.n} of 6 rescued, ${dt.t.toFixed(1)} s`,0),dt.n===6&&function(){let e=Math.round(dt.t*1e3);dt=null,lx(`rescue`),bi.mark(`rescue`),$(`#tRun`).textContent=`Rescue run`,T8(``,1),tt.hidden&&(it=$(`#tRun`)),tt.hidden=!1,nt.innerHTML=`<h2>All six rescued</h2><p class="big">${(e/1e3).toFixed(1)} s</p><form class="form"><label>Name for the leaderboard<input name="name" minlength="2" maxlength="20" required autocomplete="nickname" value="${f8(nx)}"></label><button class="hot">Save my time</button><p class="read" role="status"></p></form><h3>Fastest rescues</h3><div class="sc">${ct()}</div><div class="row"><button id="go">Run again</button></div>`;let t=$(`form`,nt),n=async()=>{let n=t.name.value.trim(),r=$(`button`,t);r.disabled=!0;try{ux.scores=(await y8(`scores`,{name:n,ms:e})).scores,nx=n,tx.set(`name`,n),$(`.sc`,nt).innerHTML=ct(),A.showScores(ux.scores),t.innerHTML=`<p class="read" role="status">Saved as ${f8(n)}.</p>`}catch(e){$(`.read`,t).textContent=e.message,r.disabled=!1}};t.onsubmit=e=>{e.preventDefault(),n()},nx&&n(),nt.onclick=e=>{e.target.id===`go`&&ft()},tt.focus()}());let s=o3.map(e=>[Math.hypot(e.pad[0]-j.x,e.pad[1]-j.z),e]).sort((e,t)=>e[0]-t[0])[0],c=pa&&tt.hidden&&!he&&!dt&&!hn&&s[0]<4.4?s[1]:null;c!==ma&&(ma=c,$(`#prompt`).hidden=!c,c&&($(`#prompt button`).textContent=`Open ${c.name}${m8?``:` (E)`}`,$(`#prompt button`).onclick=()=>z(c.id)));let u=m.aspect<.8;if(pa){ye.scale.setScalar(1+.16*Math.sin(ha*5)),fa>0&&(fa-=e,ga=j.h+2.75,n||r||he||wt)&&(fa=0);let t=fa>0,i=Math.abs(j.v)>1.2;!wt&&!t&&(H.t-=e,!j.bot||he?ga+=Math.atan2(Math.sin(j.h-ga),Math.cos(j.h-ga))*(1-Math.exp(-(mt.on?3:m8?3.6:4.4)*e)):i&&(ga+=Math.atan2(Math.sin(j.h-ga),Math.cos(j.h-ga))*(1-Math.exp(-.9*e))*Math.max(0,Math.cos(j.h-ga-H.a)+.4)),H.t<0&&i&&(H.a=i2(Math.atan2(Math.sin(H.a),Math.cos(H.a)),0,1.7,e),H.b=i2(H.b,0,1.7,e)));let a=Z((Math.abs(j.v)-14)/14,0,1),o=innerWidth>900?tt.hidden?et.on?2:0:4.5:et.on&&m.aspect>1.2?3.4:0,s=j.loop?3:j.y;J.d=i2(J.d,t?6:(et.on?u?11:8:j.bot?u?10:8:u?15:11.5)+a*2+(j.loop?6:0),4,e),J.p=i2(J.p,t?.3:j.bot?.36:.45,4,e),J.s=i2(J.s,o,6,e),J.y=i2(J.y,s*.8,9,e),J.l=i2(J.l,t?0:j.bot?1.4:3.4,4,e),J.on||(J.on=1,J.x=j.x,J.z=j.z,J.from=va.clone(),J.look=ba.clone(),J.k=0);let c=1-Math.exp(-(j.loop?9:22)*e);J.x+=(j.x-J.x)*c,J.z+=(j.z-J.z)*c;let l=ga+H.a,d=J.p+H.b,f=J.d*H.z,p=Math.sin(l),h=Math.cos(l);xa.set(J.x-p*f*Math.cos(d),1+J.y+f*Math.sin(d),J.z+h*f*Math.cos(d)),J.low=i2(J.low||0,et.on&&u?3.4:0,5,e),Ca.set(J.x+p*J.l+h*J.s,1.7+J.y-J.low,J.z-h*J.l+p*J.s),J.k=Math.min(1,J.k+e/(p8?.01:1.3));let g=J.k*J.k*(3-2*J.k);va.lerpVectors(J.from,xa,g),ba.lerpVectors(J.look,Ca,g),m.fov=i2(m.fov,(u?62:50)+Math.abs(j.v)*(m8?.17:.32)+(j.boosting?5:0),3.4,e),m.updateProjectionMatrix()}else{wa+=e;let t=p8?.5:.5+Math.sin(wa*.1)*.5;xa.set(Math.sin(t)*64,30,Math.cos(t)*64+14),Ca.set(u?0:-10,u?-4:2,2),va.lerp(xa,1-Math.exp(-(p8?99:1.6)*e)),ba.lerp(Ca,1-Math.exp(-2*e))}if(pa){let t=J.x,n=J.z,r=va.x-t,i=va.z-n,a=1;for(let e of b3){if(e.hw<1.55||e.hd<1.55)continue;let o=e.x-e.hw-.7,s=e.x+e.hw+.7,c=e.z-e.hd-.7,l=e.z+e.hd+.7;if(t>o&&t<s&&n>c&&n<l)continue;let u=1/(r||1e-6),d=1/(i||1e-6),f=(o-t)*u,p=(s-t)*u,m=(c-n)*d,h=(l-n)*d,g=Math.max(Math.min(f,p),Math.min(m,h));g<Math.min(Math.max(f,p),Math.max(m,h))&&g>0&&g<a&&(a=g)}J.arm=i2(J.arm??1,Math.max(.46,a),a<(J.arm??1)?12:2.2,e),J.arm<.995&&(va.x=t+r*J.arm,va.z=n+i*J.arm,va.y+=(1-J.arm)*4.2)}if(m.position.copy(va),m.lookAt(ba),!p8&&P.shake>.01&&(m.position.x+=Math.sin(ha*71)*P.shake*.16,m.position.y+=Math.sin(ha*83+1)*P.shake*.22),Cy.x=m.position.x,Cy.y=m.position.y,Cy.z=m.position.z,P.tick(e,o,t.domElement.height*.9),to(),b.position.copy(m.position),ai===`auto`)pa&&!document.hidden&&(oi=(oi+e/480)%1);else{let t=((ti[ai]-oi)%1+1)%1;oi=(oi+(t>.001?Math.min(t,e*(.05+Math.min(t,.3)*.55)):t))%1}let d=oi<.62,h=oi/.62,g=(oi-.62)/.38,_=d?Math.sin(Math.PI*h):0,v=d?1:Math.max(1-g/.16,1-(1-g)/.16,0),w=pi(.16,.62,_),D=d?pi(0,.2,_):0;ii=1-pi(.05,.34,_);{let t=d?.1+_*.92:.45+.35*Math.sin(Math.PI*g),n=-.99+(d?(h-.5)*1.9:(g-.5)*1.4);li.set(Math.cos(t)*Math.sin(n),Math.sin(t),Math.cos(t)*Math.cos(n)),d?ui.set(0,-1,0):ui.copy(li),(si-=e)<0&&ci.distanceToSquared(li)>3e-6&&(si=l.shade,ci.copy(li),to(!0))}let O=y.uniforms,k=(e,t,n,r)=>e.lerpColors(S[t],C[n],v).lerp(x[t],w);k(O.a.value,`sky`,`sky`),k(O.b.value,`hor`,`hor`),O.k.value=d?Math.max(.07,D):.07,O.t.value=ha,O.nt.value=d?1-pi(0,.2,_):1-v*.8,O.mo.value.copy(ui),d&&O.s.value.copy(li),O.sc.value.lerpColors(C.sc,x.sc,w),d||O.sc.value.lerp(S.sc,1-v),p.fog.color.copy(O.b.value),d?(E.color.lerpColors(C.sun3,x.sc,pi(.12,.6,_)),E.intensity=x.sun*(.22+.78*pi(.1,.5,_))*D):(E.color.copy(S.sc),E.intensity=S.sun*pi(0,.12,Math.min(g,1-g))),T.intensity=r2(S.hemi,x.hemi,r2(v*.72,1,w)),p.environmentIntensity=r2(S.env,x.env,r2(v*.55,1,w)),hy.value=r2(x.glow,S.glow,ii),py.uLit.value=r2(x.lit,S.lit,ii),py.uT.value=o,py.uDay.value=1-ii,N.tick(o,m),py.uRov.value.set(j.x,j.z),ir(e);for(let[e,t,n,r=`emissiveIntensity`]of A.night)e[r]=r2(t,n,ii);if(j.spot.intensity=ii*95,j.spot.visible=ii>.02,j.lampM.emissiveIntensity=.35+ii*1.6,j.glowM.opacity=(.2+ii*.36)*(j.boosting?1.6:1)/(1+(j.y-j.gy)*.8),se&&(se.strength=r2(.1,.5,ii)),m.updateMatrixWorld(),pa&&fy.value.set(j.x,.9+j.y,j.z).applyMatrix4(m.matrixWorldInverse),M.setCam(m),M.tick(e,o,j),ee.tick(Math.min(e,.05),j),ea.tick(e,ha,pa&&tt.hidden&&!dt&&!hn&&!et.on&&fa<=0&&!he),_a%12==0&&(document.body.classList.toggle(`moving`,Math.abs(j.v)>2),document.body.classList.toggle(`racing`,!!dt)),bi.tick(e,ha,pa&&tt.hidden&&!dt&&!hn),p8||!f&&h8||xi.tick(e,m),Ei(e),pa&&ii>.8&&Math.abs(j.v)>4&&ai!==`day`&&bi.mark(`night`),ma&&Math.abs(j.v)<1.5&&bi.visit(ma.id),j.air&&j.y>3&&bi.mark(`jump`),hi.tick(e,{v:j.v,thr:n,boost:j.boosting,air:j.air,slide:Math.abs(j.s),bot:j.bot,dark:ii,sea:Math.min(...[[0,0,70],[110,6,32],[x2,6,32]].map(([e,t,n])=>{let r=n-Math.max(Math.abs(j.x-e),Math.abs(j.z-t));return r<0?99:r})),quiet:!tt.hidden}),gi.on&&(j.air&&!gi.was&&hi.play(`jump`),!j.air&&gi.was&&hi.play(`land`,Z(j.bump,.1,1)),gi.was=j.air,j.boosting&&!gi.wb&&hi.play(`pad`),gi.wb=j.boosting),et.step(pa&&tt.hidden&&!he&&!dt&&!hn&&fa<=0&&!document.body.classList.contains(`bare`)),fn(ha),ei(e),tr(e),function(e){dt?de.forEach((t,n)=>{let r=da[n],i=Math.hypot(t.x-j.x,t.z-j.z);if(!t.got&&i<3.6&&pa&&(t.got=!0,_i(880),setTimeout(()=>_i(1320),90),dt.n++,t.g.visible=!1),ua.set(t.x,1,t.z).project(m),t.got||i>24||ua.z>1||!pa||Sr&&document.body.classList.contains(`bare`)||!tt.hidden){r.style.display=`none`;return}let a=(ua.x+1)/2*innerWidth,o=(1-ua.y)/2*innerHeight;ua.set(t.x,2.4,t.z).project(m);let s=Math.abs((1-ua.y)/2*innerHeight-o)*1.15,c=Z(1.02-i*.017+Math.sin(e*5+n)*.01,.5,.98);r.style.display=``;let[l,u]=r.children,d=r.children[2];l.setAttribute(`x`,a-s*.8),l.setAttribute(`y`,o-s),l.setAttribute(`width`,s*1.6),l.setAttribute(`height`,s*2),u.setAttribute(`x`,a-s*.8-1.5),u.setAttribute(`y`,o-s-22),d.setAttribute(`x`,a-s*.8+6),d.setAttribute(`y`,o-s-6),d.textContent=`robot `+c.toFixed(2)}):da.forEach(e=>e.style.display=`none`)}(ha),gi?.on&&j.bot){let e=Math.floor(j.stepN||0);e!==gi.step&&(gi.step=e,Math.abs(j.v)>.6&&!j.air&&((e,t)=>hi.play(`foot`,e,t))(e%2,Math.abs(j.v)))}if(pa&&_a%(m8?5:3)==0){if(K.drawImage(sn,0,0),ma||cn){let e=cn||ma;if(K.strokeStyle=`#fff`,K.lineWidth=3,K.strokeRect((e.x+142)*on-13,(e.z+70)*on-11,26,22),cn){K.font=`700 30px "Instrument Sans Variable",sans-serif`;let t=K.measureText(e.name).width+24,n=Z((e.x+142)*on-t/2,4,556-t),r=(e.z+70)*on<70?(e.z+70)*on+18:(e.z+70)*on-60;K.fillStyle=`#ffb547`,K.beginPath(),K.roundRect(n,r,t,42,8),K.fill(),K.fillStyle=`#0b1026`,K.fillText(e.name,n+12,r+31)}}let e=e=>(e+142)*on,t=e=>(e+70)*on;if(he&&(K.strokeStyle=`#ffd07a`,K.lineWidth=4,K.beginPath(),he.path.forEach(([n,r])=>K.lineTo(e(n),t(r))),K.stroke()),K.fillStyle=`#5fe6ff`,bi.spots.forEach(([n,r],i)=>{bi.S.cells.includes(i)||(K.beginPath(),K.arc(e(n),t(r),4.5,0,7),K.fill())}),dt)for(let n of de)n.got||(K.fillStyle=`#ffd07a`,K.beginPath(),K.arc(e(n.x),t(n.z),6,0,7),K.fill());K.save(),K.translate(e(j.x),t(j.z)),K.rotate(j.h+j.shown),K.fillStyle=`#ff7a4e`,K.strokeStyle=`#fff`,K.lineWidth=2,K.beginPath(),K.moveTo(0,-12),K.lineTo(8,9),K.lineTo(-8,9),K.closePath(),K.fill(),K.stroke(),K.restore()}_a++;let F=f?l.q:Math.min(1,l.q);if(py.uQ.value=F,ie.visible=F>1,te.on){let e=Z(Math.abs(j.v)/12,0,1)*5+7;te.tick(pa?j.x+Math.sin(j.h)*e:0,pa?j.z-Math.cos(j.h)*e:20,ci),t.shadowMap.needsUpdate=!0}if(py.uSunV.value.copy(ci),F>0&&I.step(t,e,j,M.agvs),u2.uCubeK.value=F>1&&!j.bot&&u2.uCube.value?1:0,F>1&&(ae++,(F>2||ae%2==0)&&ne.render(t,p,m),!j.bot&&(F>2||ae%2)&&re.step(t,p)),f){oe||(ce(),Ea()),L.blur=Z((Math.abs(j.v)-5)/12,0,1)*.55*Z(1/60/Math.max(e,.004),.5,1.6),L.time=ha,L.sun.copy(li),L.sunC.copy(O.sc.value),L.sunK=d?D*r2(.42,.16,w):0,L.objs=[{id:`r`,x:j.x,y:j.y+(j.bot?1.05:.7),z:j.z,h:j.h,r:j.bot?1.6:1.9},...M.agvs.filter(e=>Math.hypot(e.x-j.x,e.z-j.z)<40).slice(0,5).map((e,t)=>({id:M.agvs.indexOf(e),x:e.x,y:.8,z:e.z,h:-e.h,r:2}))],L.haze=[j.boosting?[j.x-Math.sin(j.h)*3.1,j.y+.9,j.z+Math.cos(j.h)*3.1,1.3,1]:null,[110,13,6,3.4,.55+.3*ii],[-20,14,-7,2.6,.5]];{let e=L.fog.material.uniforms,t=d?1-pi(.12,.7,_):0,n=Math.sin(j.h),r=Math.cos(j.h);L.fogSun=E,L.fogK=d?.0012+.017*t*D+.005*(1-D):.0055,e.sun.value.copy(ci),e.sc.value.copy(E.color).multiplyScalar(E.intensity*(d?.62:.5)),e.amb.value.copy(O.b.value).multiplyScalar(d?.34+.2*w:.8);let i=e.lp.value,a=e.lc.value;i[0].set(0,5.5,0,ii*.014),a[0].set(.25,.85,1),i[1].set(110,7,6,ii*.04),a[1].set(.3,.8,1),i[2].set(117,3,31,ii*.025),a[2].set(1,.6,.25),e.hp.value.set(j.x+n*1.1,j.y+1,j.z-r*1.1,j.bot?0:ii*.022),e.hd.value.set(n*.985,-.17,-r*.985)}oe.render(e)}else t.render(p,m)}let io=m8?.85:Math.min(1.25,devicePixelRatio),ao=0,oo=1/60,so=0,lo=1/60,uo=null,fo=!1,po=!1,mo=e=>{let t=(e-ao)/1e3;if(ao=e,!window.__hold&&!document.hidden){let e=Z(t,.002,.066);oo+=(e-oo)*(Math.abs(e-oo)>.02?.5:.12),po&&(po=!1,Ea()),ro(oo),t<.25&&(lo+=(t-lo)*.03),t>.0215&&t<.25?so++:so=Math.max(0,so-.7),uo?++uo.n>(m8?70:110)&&(lo>uo.avg*.92&&(d=uo.ratio,fo=!0,po=!0),uo=null,so=0):so>40&&!fo&&!s&&(so=0,f&&bo?(f=!1,xo(),po=!0):d>io?(uo={ratio:d,avg:lo,n:0},d=Math.max(io,d*.8),po=!0):fo=!0)}requestAnimationFrame(mo)};document.body.classList.toggle(`touch`,m8);let ho=$(`#turn`),go=matchMedia(`(orientation:portrait)`),vo=!1,yo=()=>{ho.hidden=!(m8&&pa&&go.matches&&!vo&&innerWidth<700)};go.addEventListener(`change`,yo),$(`#turnGo`).onclick=async()=>{try{await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock(`landscape`),vo=!0}catch{$(`#turn p`).textContent=`Your browser leaves this to you: turn the phone sideways, with rotation lock off.`,$(`#turnGo`).hidden=!0}yo()},$(`#turnNo`).onclick=()=>{vo=!0,yo()};let bo=!0,xo=()=>{$(`#tGfx`).textContent=`Graphics: ${s?l.name:`Auto`}`},So=e=>{s=i[e]?e:``,tx.set(`gfx`,s),l=i[s||a],f=!!l.rich,d=u(),Cy.near=l.near,Cy.far=l.far,fo=!1,uo=null,so=0,xo(),Ea(),te.level(l.q),j.paint(l.q),E.shadow.needsUpdate=t.shadowMap.needsUpdate=!0};$(`#tGfx`).onclick=()=>z(`graphics`),xo(),$(`#load`).textContent=m8?`Tap the road to drive there, or use the stick.`:`Click the road to drive there, or use W A S D. Shift boosts, Space drifts, J jumps.`;let Co=()=>{if(pa)return;pa=!0,lx(`enter`),tx.get(`sound`)!==`off`&&(hi.set(!0),vi()),$(`#quest`).hidden=$(`#tops`).hidden=!1,setTimeout(()=>sa().catch(()=>{}),4e3),p8||(fa=2.4),$(`#intro`).classList.add(`out`),setTimeout(()=>$(`#intro`).hidden=!0,p8?0:520);for(let e of[`#bar`,`#map`,`#side`,`#hud`])$(e).hidden=!1;yo(),$(`#stick`).hidden=!m8,$(`#act`).hidden=!m8,U.focus({preventScroll:!0}),T8(`Gold pins mark places to open.`,6e3);let e=location.hash.slice(1);o3.some(t=>t.id===e)&&Ce(e)},wo=$(`#who`);wo.value||=nx,$(`#start`).disabled=$(`#goTour`).disabled=!1,$(`#start`).textContent=`Enter the city`,$(`#enter`).onsubmit=e=>{e.preventDefault(),nx=wo.value.trim().slice(0,20),tx.set(`name`,nx),Co(),nx&&T8(`Welcome, ${nx}. Gold pins mark places to open.`,6e3)},location.hash===`#contact`&&(Co(),we(),z(`contact`));let To=[...document.scripts].map(e=>/assets\/(index-[\w-]+)\.js/.exec(e.src)?.[1]).find(Boolean),Eo=0,es=!1,ts=async()=>{if(!(!To||location.pathname.startsWith(`/next`)||es||Date.now()-Eo<3e5||!navigator.onLine)){Eo=Date.now();try{let e=await fetch(`/?now=`+Eo,{cache:`no-store`}),t=e.ok&&/assets\/(index-[\w-]+)\.js/.exec(await e.text())?.[1],n;if(!t||t===To)return;es=!0;try{n=sessionStorage.getItem(`build`),sessionStorage.setItem(`build`,t)}catch{n=t}let r=()=>location.replace(`/?v=`+t.slice(6)+location.hash);if(!pa&&!wo.value&&n!==t)return r();if(n===t&&!pa)return;let i=$(`#fresh`);i.hidden=!1,i.onclick=r}catch{}}};/[?&]v=/.test(location.search)&&history.replaceState(null,``,`/`+location.hash),ts(),setInterval(ts,6e5),document.addEventListener(`visibilitychange`,()=>{document.hidden||ts()}),x8.flush(),window.__city={events:ea,nature:N,talk:et,quest:bi,sound:hi,setTime:mi,setLevel:So,get tod(){return oi},set tod(e){oi=e,ai=`auto`},get dark(){return ii},open:z,get tour(){return hn},tourStart:vn,nav:fe,stick:pt,orbit:H,setEmote:yr,setGear:gr,route:Se,onRoad:x3,props:ee,pose:mt,get camH(){return ga},sendPulse:rr,live:py,life:M,scene:p,get stats(){return{rich:f,ratio:d,gpu:n,late:so,avg:lo,settled:fo}},set rich(e){f=e,bo=!1,Ea()},rover:j,open:z,driveTo:Ce,frame:ro,start:Co,world:A,cam:m,renderer:t,hand:ca,startRun:ft,lost:de,solids:b3,get auto(){return he},get near(){return ma}},requestAnimationFrame(mo)})();export{o6 as n,a6 as r,d8 as t};