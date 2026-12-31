window.__motor=async()=>{var Co={n:121,x:-7.4,y:532.9,mpx:.022335,egim:.11204,en:{dik:22.782,genis:60.752},fov:{dik:84,genis:64},yer:[-5.7,1.6,-4],bak:[-14.5,1.32,-4.3],z0:0};var Yr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wd=0,c0=1,Td=2;var ua=1,Rd=2,ro=3,cs=0,Di=1,On=2,ha=0,ao=1,hl=2,u0=3,h0=4,Cd=5;var fa=100,Pd=101,Id=102,Ld=103,Dd=104,Nd=200,Ud=201,kd=202,Fd=203,f0=204,d0=205,Od=206,Bd=207,zd=208,Hd=209,Vd=210,Gd=211,Wd=212,Xd=213,qd=214,wc=0,Tc=1,Rc=2,Xa=3,Cc=4,Pc=5,Ic=6,Lc=7,p0=0,Yd=1,Zd=2,ir=0,m0=1,g0=2,x0=3,y0=4,fl=5,v0=6,A0=7;var _0=300,wr=301,Kr=302,da=303,dl=304,Es=1e3,tr=1001,Dc=1002,Fn=1003,iu=1004;var M0=1005;var Un=1006,Kd=1007;var us=1008;var Ji=1009,b0=1010,S0=1011,oo=1012,su=1013,zs=1014,hs=1015,fs=1016,ru=1017,au=1018,pa=1020,E0=35902,w0=35899,T0=1021,R0=1022,ds=1023,er=1026,sr=1027,lo=1028,ou=1029,jr=1030,lu=1031;var cu=1033,pl=33776,ml=33777,gl=33778,xl=33779,uu=35840,hu=35841,fu=35842,du=35843,pu=36196,mu=37492,gu=37496,xu=37488,yu=37489,yl=37490,vu=37491,Au=37808,_u=37809,Mu=37810,bu=37811,Su=37812,Eu=37813,wu=37814,Tu=37815,Ru=37816,Cu=37817,Pu=37818,Iu=37819,Lu=37820,Du=37821,Nu=36492,Uu=36494,ku=36495,Fu=36283,Ou=36284,vl=36285,Bu=36286;var Bo=2300,Nc=2301,Sc=2302,Qh=2303,$h=2400,t0=2401,e0=2402;var jd=3200;var zu=0,Jd=1,Hs="",Pi="srgb",zo="srgb-linear",Ho="linear",Tn="srgb";var Ec=7680;var Qd=519,$d=512,t4=513,e4=514,C0=515,n4=516,i4=517,P0=518,I0=519,s4=35044;var L0="300 es",bs=2e3,qa=2001;function m1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var g1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(g1.Float16Array=Float16Array);function x1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r4(){let n=Vo("canvas");return n.style.display="block",n}var Vf={},Ya=null;function D0(...n){let t="THREE."+n.shift();Ya?Ya("log",t,...n):console.log(t,...n)}function a4(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=a4(n);let t="THREE."+n.shift();if(Ya)Ya("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ze(...n){n=a4(n);let t="THREE."+n.shift();if(Ya)Ya("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ss(...n){let t=n.join(" ");t in Vf||(Vf[t]=!0,ke(...n))}function o4(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var l4={[wc]:wc,[Rc]:Ic,[Cc]:Cc,[Xa]:Pc,[Tc]:Tc,[Ic]:Rc,[Lc]:Lc,[Pc]:Xa},Os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,Ga=Math.PI/180,Za=180/Math.PI;function co(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oi[n&255]+Oi[n>>8&255]+Oi[n>>16&255]+Oi[n>>24&255]+"-"+Oi[t&255]+Oi[t>>8&255]+"-"+Oi[t>>16&15|64]+Oi[t>>24&255]+"-"+Oi[e&63|128]+Oi[e>>8&255]+"-"+Oi[e>>16&255]+Oi[e>>24&255]+Oi[i&255]+Oi[i>>8&255]+Oi[i>>16&255]+Oi[i>>24&255]).toLowerCase()}function $e(n,t,e){return Math.max(t,Math.min(e,n))}function N0(n,t){return(n%t+t)%t}function y1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function v1(n,t,e){return n!==t?(e-n)/(t-n):0}function Oo(n,t,e){return(1-e)*n+e*t}function A1(n,t,e,i){return Oo(n,t,1-Math.exp(-e*i))}function _1(n,t=1){return t-Math.abs(N0(n,t*2)-t)}function M1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function b1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function S1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function E1(n,t){return n+Math.random()*(t-n)}function w1(n){return n*(.5-Math.random())}function T1(n){n!==void 0&&(Gf=n);let t=Gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function R1(n){return n*Ga}function C1(n){return n*Za}function P1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function I1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Al(n){return Math.pow(2,Math.floor(Math.log2(n)))}function L1(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function U0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function c4(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=U0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function u4(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=U0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var rr={DEG2RAD:Ga,RAD2DEG:Za,generateUUID:co,clamp:$e,euclideanModulo:N0,mapLinear:y1,inverseLerp:v1,lerp:Oo,damp:A1,pingpong:_1,smoothstep:M1,smootherstep:b1,randInt:S1,randFloat:E1,randFloatSpread:w1,seededRandom:T1,degToRad:R1,radToDeg:C1,isPowerOfTwo:P1,ceilPowerOfTwo:I1,floorPowerOfTwo:Al,setQuaternionFromProperEuler:L1,normalize:u4,denormalize:c4},ye=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Li=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==f||c!==p||h!==g){let x=l*f+c*p+h*g+d*v;x<0&&(f=-f,p=-p,g=-g,v=-v,x=-x);let u=1-o;if(x<.9995){let S=Math.acos(x),T=Math.sin(S);u=Math.sin(u*S)/T,o=Math.sin(o*S)/T,l=l*u+f*o,c=c*u+p*o,h=h*u+g*o,d=d*u+v*o}else{l=l*u+f*o,c=c*u+p*o,h=h*u+g*o,d=d*u+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*p-c*f,t[e+1]=l*g+h*f+c*d-o*p,t[e+2]=c*g+h*p+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this.z=$e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this.z=$e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new it,Wf=new Li,Ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],g=i[8],v=s[0],x=s[3],u=s[6],S=s[1],T=s[4],b=s[7],w=s[2],M=s[5],m=s[8];return r[0]=a*v+o*S+l*w,r[3]=a*x+o*T+l*M,r[6]=a*u+o*b+l*m,r[1]=c*v+h*S+d*w,r[4]=c*x+h*T+d*M,r[7]=c*u+h*b+d*m,r[2]=f*v+p*S+g*w,r[5]=f*x+p*T+g*M,r[8]=f*u+p*b+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*d+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return Ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return Ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new Ye,Xf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D1(){let n={enabled:!0,workingColorSpace:zo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tn&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tn&&(s.r=Wa(s.r),s.g=Wa(s.g),s.b=Wa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zo]:{primaries:t,whitePoint:i,transfer:Ho,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:t,whitePoint:i,transfer:Tn,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),n}var pn=D1();function vr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ca,Uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ca===void 0&&(Ca=Vo("canvas")),Ca.width=t.width,Ca.height=t.height;let s=Ca.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ca}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vr(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vr(e[i]/255)*255):e[i]=vr(e[i]);return{data:e,width:t.width,height:t.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},N1=0,oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ph(s[a].image)):r.push(Ph(s[a]))}else r=Ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var U1=0,Ih=new it,Si=class n extends Os{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=tr,s=tr,r=Un,a=us,o=ds,l=Ji,c=n.DEFAULT_ANISOTROPY,h=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=co(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case tr:t.x=t.x<0?0:1;break;case Dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case tr:t.y=t.y<0?0:1;break;case Dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=_0;Si.DEFAULT_ANISOTROPY=1;var bn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$e(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],x=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(p+1)/2,w=(u+1)/2,M=(h+f)/4,m=(d+v)/4,A=(g+x)/4;return T>b&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=m/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=A/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=m/r,s=A/r),this.set(i,s,r,e),this}let S=Math.sqrt((x-g)*(x-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(d-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this.z=$e(this.z,t.z,e.z),this.w=$e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this.z=$e(this.z,t,e),this.w=$e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Os{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new bn(0,0,t,e),this.scissorTest=!1,this.viewport=new bn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Si({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends kc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Go=class extends Si{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Si{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rn=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,f,p,g,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,p,g,v,x)}set(t,e,i,s,r,a,o,l,c,h,d,f,p,g,v,x){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Pa.setFromMatrixColumn(t,0).length(),r=1/Pa.setFromMatrixColumn(t,1).length(),a=1/Pa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,g=c*h,v=c*d;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,g=c*h,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k1,t,F1)}lookAt(t,e,i){let s=this.elements;return rs.subVectors(t,e),rs.lengthSq()===0&&(rs.z=1),rs.normalize(),Fr.crossVectors(i,rs),Fr.lengthSq()===0&&(Math.abs(i.z)===1?rs.x+=1e-4:rs.z+=1e-4,rs.normalize(),Fr.crossVectors(i,rs)),Fr.normalize(),Xl.crossVectors(rs,Fr),s[0]=Fr.x,s[4]=Xl.x,s[8]=rs.x,s[1]=Fr.y,s[5]=Xl.y,s[9]=rs.y,s[2]=Fr.z,s[6]=Xl.z,s[10]=rs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],g=i[2],v=i[6],x=i[10],u=i[14],S=i[3],T=i[7],b=i[11],w=i[15],M=s[0],m=s[4],A=s[8],F=s[12],C=s[1],q=s[5],X=s[9],z=s[13],W=s[2],st=s[6],Q=s[10],$=s[14],ut=s[3],mt=s[7],yt=s[11],Rt=s[15];return r[0]=a*M+o*C+l*W+c*ut,r[4]=a*m+o*q+l*st+c*mt,r[8]=a*A+o*X+l*Q+c*yt,r[12]=a*F+o*z+l*$+c*Rt,r[1]=h*M+d*C+f*W+p*ut,r[5]=h*m+d*q+f*st+p*mt,r[9]=h*A+d*X+f*Q+p*yt,r[13]=h*F+d*z+f*$+p*Rt,r[2]=g*M+v*C+x*W+u*ut,r[6]=g*m+v*q+x*st+u*mt,r[10]=g*A+v*X+x*Q+u*yt,r[14]=g*F+v*z+x*$+u*Rt,r[3]=S*M+T*C+b*W+w*ut,r[7]=S*m+T*q+b*st+w*mt,r[11]=S*A+T*X+b*Q+w*yt,r[15]=S*F+T*z+b*$+w*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],v=t[7],x=t[11],u=t[15],S=l*p-c*f,T=o*p-c*d,b=o*f-l*d,w=a*p-c*h,M=a*f-l*h,m=a*d-o*h;return e*(v*S-x*T+u*b)-i*(g*S-x*w+u*M)+s*(g*T-v*w+u*m)-r*(g*b-v*M+x*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],v=t[13],x=t[14],u=t[15],S=e*o-i*a,T=e*l-s*a,b=e*c-r*a,w=i*l-s*o,M=i*c-r*o,m=s*c-r*l,A=h*v-d*g,F=h*x-f*g,C=h*u-p*g,q=d*x-f*v,X=d*u-p*v,z=f*u-p*x,W=S*z-T*X+b*q+w*C-M*F+m*A;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let st=1/W;return t[0]=(o*z-l*X+c*q)*st,t[1]=(s*X-i*z-r*q)*st,t[2]=(v*m-x*M+u*w)*st,t[3]=(f*M-d*m-p*w)*st,t[4]=(l*C-a*z-c*F)*st,t[5]=(e*z-s*C+r*F)*st,t[6]=(x*b-g*m-u*T)*st,t[7]=(h*m-f*b+p*T)*st,t[8]=(a*X-o*C+c*A)*st,t[9]=(i*C-e*X-r*A)*st,t[10]=(g*M-v*b+u*S)*st,t[11]=(d*b-h*M-p*S)*st,t[12]=(o*F-a*q-l*A)*st,t[13]=(e*q-i*F+s*A)*st,t[14]=(v*T-g*w-x*S)*st,t[15]=(h*w-d*T+f*S)*st,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,v=a*h,x=a*d,u=o*d,S=l*c,T=l*h,b=l*d,w=i.x,M=i.y,m=i.z;return s[0]=(1-(v+u))*w,s[1]=(p+b)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(f+u))*M,s[6]=(x+S)*M,s[7]=0,s[8]=(g+T)*m,s[9]=(x-S)*m,s[10]=(1-(f+v))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Pa.set(s[0],s[1],s[2]).length(),o=Pa.set(s[4],s[5],s[6]).length(),l=Pa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ns.copy(this);let c=1/a,h=1/o,d=1/l;return Ns.elements[0]*=c,Ns.elements[1]*=c,Ns.elements[2]*=c,Ns.elements[4]*=h,Ns.elements[5]*=h,Ns.elements[6]*=h,Ns.elements[8]*=d,Ns.elements[9]*=d,Ns.elements[10]*=d,e.setFromRotationMatrix(Ns),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=bs,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===bs)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===qa)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=bs,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===bs)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===qa)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Pa=new it,Ns=new rn,k1=new it(0,0,0),F1=new it(1,1,1),Fr=new it,Xl=new it,rs=new it,Yf=new rn,Zf=new Li,Ar=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ar.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O1=0,Kf=new it,Ia=new Li,dr=new rn,ql=new it,Po=new it,B1=new it,z1=new Li,jf=new it(1,0,0),Jf=new it(0,1,0),Qf=new it(0,0,1),$f={type:"added"},H1={type:"removed"},La={type:"childadded",child:null},Lh={type:"childremoved",child:null},Dh=!0,Nh=!0,Zi=class n extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new it,e=new Ar,i=new Li,s=new it(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rn},normalMatrix:{value:new Ye}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=Dh,this.matrixWorldAutoUpdate=Nh,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ia.setFromAxisAngle(t,e),this.quaternion.multiply(Ia),this}rotateOnWorldAxis(t,e){return Ia.setFromAxisAngle(t,e),this.quaternion.premultiply(Ia),this}rotateX(t){return this.rotateOnAxis(jf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return Kf.copy(t).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ql.copy(t):ql.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(Po,ql,this.up):dr.lookAt(ql,Po,this.up),this.quaternion.setFromRotationMatrix(dr),s&&(dr.extractRotation(s.matrixWorld),Ia.setFromRotationMatrix(dr),this.quaternion.premultiply(Ia.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($f),La.child=t,this.dispatchEvent(La),La.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(H1),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dr.multiply(t.parent.matrixWorld)),t.applyMatrix4(dr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($f),La.child=t,this.dispatchEvent(La),La.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,B1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,z1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh=t}};Zi.DEFAULT_UP=new it(0,1,0);var bi=class extends Zi{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},Ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,i),u=this._getHandJoint(c,v);x!==null&&(u.matrix.fromArray(x.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=x.radius),u.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},h4={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},na={h:0,s:0,l:0};function Uh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pn.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pn.workingColorSpace){return this.r=t,this.g=e,this.b=i,pn.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pn.workingColorSpace){if(t=N0(t,1),e=$e(e,0,1),i=$e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Uh(a,r,t+1/3),this.g=Uh(a,r,t),this.b=Uh(a,r,t-1/3)}return pn.colorSpaceToWorking(this,s),this}setStyle(t,e=Pi){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pi){let i=h4[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}copyLinearToSRGB(t){return this.r=Wa(t.r),this.g=Wa(t.g),this.b=Wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pi){return pn.workingToColorSpace(Bi.copy(this),t),Math.round($e(Bi.r*255,0,255))*65536+Math.round($e(Bi.g*255,0,255))*256+Math.round($e(Bi.b*255,0,255))}getHexString(t=Pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pn.workingColorSpace){pn.workingToColorSpace(Bi.copy(this),e);let i=Bi.r,s=Bi.g,r=Bi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pn.workingColorSpace){return pn.workingToColorSpace(Bi.copy(this),e),t.r=Bi.r,t.g=Bi.g,t.b=Bi.b,t}getStyle(t=Pi){pn.workingToColorSpace(Bi.copy(this),t);let e=Bi.r,i=Bi.g,s=Bi.b;return t!==Pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(na),Us.s===0&&(Us.h=na.h),na.s===0&&(na.h=Us.h);let i=Oo(Us.h,na.h,e),s=Oo(Us.s,na.s,e),r=Oo(Us.l,na.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new Pe;Pe.NAMES=h4;var Wo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hr=class extends Zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ar,this.environmentIntensity=1,this.environmentRotation=new Ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ks=new it,pr=new it,kh=new it,mr=new it,Da=new it,Na=new it,td=new it,Fh=new it,Oh=new it,Bh=new it,zh=new bn,Hh=new bn,Vh=new bn,Qa=class n{constructor(t=new it,e=new it,i=new it){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ks.subVectors(t,e),s.cross(ks);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ks.subVectors(s,e),pr.subVectors(i,e),kh.subVectors(t,e);let a=ks.dot(ks),o=ks.dot(pr),l=ks.dot(kh),c=pr.dot(pr),h=pr.dot(kh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mr.x),l.addScaledVector(a,mr.y),l.addScaledVector(o,mr.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return zh.setScalar(0),Hh.setScalar(0),Vh.setScalar(0),zh.fromBufferAttribute(t,e),Hh.fromBufferAttribute(t,i),Vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zh,r.x),a.addScaledVector(Hh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(t,e,i,s){return ks.subVectors(i,e),pr.subVectors(t,e),ks.cross(pr).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ks.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),ks.cross(pr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Da.subVectors(s,i),Na.subVectors(r,i),Fh.subVectors(t,i);let l=Da.dot(Fh),c=Na.dot(Fh);if(l<=0&&c<=0)return e.copy(i);Oh.subVectors(t,s);let h=Da.dot(Oh),d=Na.dot(Oh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Da,a);Bh.subVectors(t,r);let p=Da.dot(Bh),g=Na.dot(Bh);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Na,o);let x=h*g-p*d;if(x<=0&&d-h>=0&&p-g>=0)return td.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(td,o);let u=1/(x+v+f);return a=v*u,o=f*u,e.copy(i).addScaledVector(Da,a).addScaledVector(Na,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ki=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fs):Fs.fromBufferAttribute(r,a),Fs.applyMatrix4(t.matrixWorld),this.expandByPoint(Fs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(t.matrixWorld),this.union(Yl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fs),Fs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Io),Zl.subVectors(this.max,Io),Ua.subVectors(t.a,Io),ka.subVectors(t.b,Io),Fa.subVectors(t.c,Io),!Gh(G1,Ua,ka,Fa,Zl)))return!1;Or.subVectors(ka,Ua),Br.subVectors(Fa,ka),ia.subVectors(Ua,Fa);let e=[0,-Or.z,Or.y,0,-Br.z,Br.y,0,-ia.z,ia.y,Or.z,0,-Or.x,Br.z,0,-Br.x,ia.z,0,-ia.x,-Or.y,Or.x,0,-Br.y,Br.x,0,-ia.y,ia.x,0];return Gh(e,Ua,ka,Fa,Zl)?(Kl.crossVectors(Or,Br),e=[Kl.x,Kl.y,Kl.z],Gh(e,Ua,ka,Fa,Zl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gr=[new it,new it,new it,new it,new it,new it,new it,new it],Fs=new it,Yl=new Ki,Ua=new it,ka=new it,Fa=new it,Or=new it,Br=new it,ia=new it,Io=new it,Zl=new it,Kl=new it,sa=new it,G1=[1,0,0,0,1,0,0,0,1];function Gh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){sa.fromArray(n,r);let o=s.x*Math.abs(sa.x)+s.y*Math.abs(sa.y)+s.z*Math.abs(sa.z),l=t.dot(sa),c=e.dot(sa),h=i.dot(sa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var li=new it,jl=new ye,W1=0,ci=class extends Os{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=s4,this.updateRanges=[],this.gpuType=hs,this.version=0,this._normalizationScale=t!==void 0?U0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jl.fromBufferAttribute(this,e),jl.applyMatrix3(t),this.setXY(e,jl.x,jl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyMatrix3(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):c4(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):u4(t,this.array)}};var Xo=class extends ci{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qo=class extends ci{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pn=class extends ci{constructor(t,e,i){super(new Float32Array(t),e,i)}},X1=new Ki,Lo=new it,Wh=new it,_r=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Wh)),this.expandByPoint(Lo.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},q1=0,Ms=new rn,Xh=new Zi,Oa=new it,as=new Ki,Do=new Ki,Qs=new it,Jl=new it,Ql=new it,si=class n extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(m1(t)?qo:Xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ms.makeRotationFromQuaternion(t),this.applyMatrix4(Ms),this}rotateX(t){return Ms.makeRotationX(t),this.applyMatrix4(Ms),this}rotateY(t){return Ms.makeRotationY(t),this.applyMatrix4(Ms),this}rotateZ(t){return Ms.makeRotationZ(t),this.applyMatrix4(Ms),this}translate(t,e,i){return Ms.makeTranslation(t,e,i),this.applyMatrix4(Ms),this}scale(t,e,i){return Ms.makeScale(t,e,i),this.applyMatrix4(Ms),this}lookAt(t){return Xh.lookAt(t),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];as.setFromBufferAttribute(r),this.morphTargetsRelative?(Jl.addVectors(this.boundingBox.min,as.min),Ql.addVectors(this.boundingBox.max,as.max),this.boundingBox.expandByPoint(Jl),this.boundingBox.expandByPoint(Ql)):(this.boundingBox.expandByPoint(as.min),this.boundingBox.expandByPoint(as.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let i=this.boundingSphere.center;if(as.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Do.setFromBufferAttribute(o),this.morphTargetsRelative?(Jl.addVectors(as.min,Do.min),Ql.addVectors(as.max,Do.max),as.expandByPoint(Jl),as.expandByPoint(Ql)):(as.expandByPoint(Do.min),as.expandByPoint(Do.max))}as.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Qs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qs));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qs.fromBufferAttribute(o,c),l&&(Oa.fromBufferAttribute(t,c),Qs.add(Oa)),s=Math.max(s,i.distanceToSquared(Qs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ci(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new it,l[F]=new it;let h=new it,d=new it,f=new it,p=new ye,g=new ye,v=new ye,x=new it,u=new it;function S(F,C,q){c[F]=c[C]=c[q]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,C),f.fromBufferAttribute(i,q),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,q),d.sub(h),f.sub(h),g.sub(p),v.sub(p);let X=1/(g.x*v.y-v.x*g.y);isFinite(X)&&(x.copy(d).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(X),u.copy(f).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(X),o[F].add(x),o[C].add(x),o[q].add(x),l[F].add(u),l[C].add(u),l[q].add(u))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,C=T.length;F<C;++F){let q=T[F],X=q.start,z=q.count;for(let W=X,st=Math.min(t.count,X+z);W<st;W+=3)S(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let b=new it,w=new it,M=new it,m=new it;function A(F){M.fromBufferAttribute(s,F),m.copy(M);let C=o[F];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),w.crossVectors(m,C);let X=w.dot(l[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,X)}for(let F=0,C=i.count;F<C;++F)c[F]&&A(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new it,r=new it,a=new it,o=new it,l=new it,c=new it,h=new it,d=new it;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qs.fromBufferAttribute(t,e),Qs.normalize(),t.setXYZ(e,Qs.x,Qs.y,Qs.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new ci(f,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qh=new it,Y1=new it,Z1=new Ye,Ii=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=qh.subVectors(i,e).cross(Y1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Z1.getNormalMatrix(t),s=this.coplanarPoint(qh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},K1=0,Mr=class extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=co(),this.name="",this.type="Material",this.blending=ao,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=f0,this.blendDst=d0,this.blendEquation=fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ec,this.stencilZFail=Ec,this.stencilZPass=Ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xr=new it,Yh=new it,$l=new it,tc=new it,nr=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xr.copy(this.origin).addScaledVector(this.direction,e),xr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yh.copy(t).add(e).multiplyScalar(.5),$l.copy(e).sub(t).normalize(),tc.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,a=-this.direction.dot($l),o=tc.dot(this.direction),l=-tc.dot($l),c=tc.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yh).addScaledVector($l,f),p}intersectSphere(t,e){if(t.radius<0)return null;xr.subVectors(t.center,this.origin);let i=xr.dot(this.direction),s=xr.dot(xr)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xr)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,g=e.x-a.x,v=e.y-a.y,x=e.z-a.z,u=i.x-a.x,S=i.y-a.y,T=i.z-a.z,b=Math.abs(l),w=Math.abs(c),M=Math.abs(h),m,A,F,C,q,X,z,W,st,Q,$,ut;if(b>=w&&b>=M?(F=l,X=d,st=g,ut=u,l>=0?(m=c,A=h,C=f,q=p,z=v,W=x,Q=S,$=T):(m=h,A=c,C=p,q=f,z=x,W=v,Q=T,$=S)):w>=M?(F=c,X=f,st=v,ut=S,c>=0?(m=h,A=l,C=p,q=d,z=x,W=g,Q=T,$=u):(m=l,A=h,C=d,q=p,z=g,W=x,Q=u,$=T)):(F=h,X=p,st=x,ut=T,h>=0?(m=l,A=c,C=d,q=f,z=g,W=v,Q=u,$=S):(m=c,A=l,C=f,q=d,z=v,W=g,Q=S,$=u)),F===0)return null;let mt=m/F,yt=A/F,Rt=1/F,Gt=C-mt*X,Se=q-yt*X,_t=z-mt*st,Ht=W-yt*st,Yt=Q-mt*ut,de=$-yt*ut,Kt=Yt*Ht-de*_t,Te=Gt*de-Se*Yt,Ie=_t*Se-Ht*Gt;if(s){if(Kt<0||Te<0||Ie<0)return null}else if((Kt<0||Te<0||Ie<0)&&(Kt>0||Te>0||Ie>0))return null;let Jt=Kt+Te+Ie;if(Jt===0)return null;let ee=Rt*(Kt*X+Te*st+Ie*ut);return(Jt>0?ee<0:ee>0)?null:this.at(ee/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vr=class extends Mr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.combine=p0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ed=new rn,ra=new nr,ec=new _r,nd=new it,nc=new it,ic=new it,sc=new it,id=new it,sd=new it,rd=new it,rc=new ye,ac=new ye,oc=new ye,Zh=new bn,lc=new bn,ad=new it,cc=new it,Mn=class extends Zi{constructor(t=new si,e=new Vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){lc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Zh.fromBufferAttribute(a[c],e),o?lc.addScaledVector(Zh,d):lc.addScaledVector(Zh.sub(i),d))}i.add(lc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(r),ra.copy(t.ray).recast(t.near),!(ec.containsPoint(ra.origin)===!1&&(ra.intersectSphere(ec,nd)===null||ra.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(ed.copy(r).invert(),ra.copy(t.ray).applyMatrix4(ed),!(i.boundingBox!==null&&ra.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ra)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let x=f[g],u=a[x.materialIndex],S=Math.max(x.start,p.start),T=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let b=S,w=T;b<w;b+=3){let M=o.getX(b),m=o.getX(b+1),A=o.getX(b+2);s=uc(this,u,t,i,c,h,d,M,m,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let x=g,u=v;x<u;x+=3){let S=o.getX(x),T=o.getX(x+1),b=o.getX(x+2);s=uc(this,a,t,i,c,h,d,S,T,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let x=f[g],u=a[x.materialIndex],S=Math.max(x.start,p.start),T=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let b=S,w=T;b<w;b+=3){let M=b,m=b+1,A=b+2;s=uc(this,u,t,i,c,h,d,M,m,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let x=g,u=v;x<u;x+=3){let S=x,T=x+1,b=x+2;s=uc(this,a,t,i,c,h,d,S,T,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function j1(n,t,e,i,s,r,a,o){let l;if(t.side===Di?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===cs,o),l===null)return null;cc.copy(o),cc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(cc);return c<e.near||c>e.far?null:{distance:c,point:cc.clone(),object:n}}function uc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,nc),n.getVertexAttribute("position",l,ic),n.getVertexAttribute("position",c,sc);let h=j1(n,t,e,i,nc,ic,sc,ad);if(h){let d=new it;Qa.getBarycoord(ad,nc,ic,sc,d),s&&(n.getVertexAttribute("uv",o,rc),n.getVertexAttribute("uv",l,ac),n.getVertexAttribute("uv",c,oc),h.uv=new ye().addScaledVector(rc,d.x).addScaledVector(ac,d.y).addScaledVector(oc,d.z)),r&&(n.getVertexAttribute("uv1",o,rc),n.getVertexAttribute("uv1",l,ac),n.getVertexAttribute("uv1",c,oc),h.uv1=new ye().addScaledVector(rc,d.x).addScaledVector(ac,d.y).addScaledVector(oc,d.z)),a&&(n.getVertexAttribute("normal",o,id),n.getVertexAttribute("normal",l,sd),n.getVertexAttribute("normal",c,rd),h.normal=new it().addScaledVector(id,d.x).addScaledVector(sd,d.y).addScaledVector(rd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new it,materialIndex:0};Qa.getNormal(nc,ic,sc,f.normal),h.face=f,h.barycoord=d}return h}var Wi=class extends Si{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Fn,h=Fn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yo=class extends ci{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ba=new rn,od=new rn,hc=[],ld=new Ki,J1=new rn,No=new Mn,Uo=new _r,Zo=class extends Mn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,J1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ba),ld.copy(t.boundingBox).applyMatrix4(Ba),this.boundingBox.union(ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ba),Uo.copy(t.boundingSphere).applyMatrix4(Ba),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ba),od.multiplyMatrices(i,Ba),No.matrixWorld=od,No.raycast(t,hc);for(let a=0,o=hc.length;a<o;a++){let l=hc[a];l.instanceId=r,l.object=this,e.push(l)}hc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,lo,hs));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},aa=new _r,Q1=new ye(.5,.5),fc=new it,Gr=class{constructor(t=new Ii,e=new Ii,i=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bs,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],g=r[8],v=r[9],x=r[10],u=r[11],S=r[12],T=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,u-g,w-S).normalize(),s[1].setComponents(c+a,p+h,u+g,w+S).normalize(),s[2].setComponents(c+o,p+d,u+v,w+T).normalize(),s[3].setComponents(c-o,p-d,u-v,w-T).normalize(),i)s[4].setComponents(l,f,x,b).normalize(),s[5].setComponents(c-l,p-f,u-x,w-b).normalize();else if(s[4].setComponents(c-l,p-f,u-x,w-b).normalize(),e===bs)s[5].setComponents(c+l,p+f,u+x,w+b).normalize();else if(e===qa)s[5].setComponents(l,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),aa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),aa.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(aa)}intersectsSprite(t){aa.center.set(0,0,0);let e=Q1.distanceTo(t.center);return aa.radius=.7071067811865476+e,aa.applyMatrix4(t.matrixWorld),this.intersectsSphere(aa)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fc.x=s.normal.x>0?t.max.x:t.min.x,fc.y=s.normal.y>0?t.max.y:t.min.y,fc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cd=new rn,Fc=class n{constructor(){this.coordinateSystem=bs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gr),i[s].setFromProjectionMatrix(cd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var $a=class extends Mr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oc=new it,Bc=new it,ud=new rn,ko=new nr,dc=new _r,Kh=new it,hd=new it,zc=class extends Zi{constructor(t=new si,e=new $a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Oc.fromBufferAttribute(e,s-1),Bc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Oc.distanceTo(Bc);t.setAttribute("lineDistance",new Pn(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dc.copy(i.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;ud.copy(s).invert(),ko.copy(t.ray).applyMatrix4(ud);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,x=g-1;v<x;v+=c){let u=h.getX(v),S=h.getX(v+1),T=pc(this,t,ko,l,u,S,v);T&&e.push(T)}if(this.isLineLoop){let v=h.getX(g-1),x=h.getX(p),u=pc(this,t,ko,l,v,x,g-1);u&&e.push(u)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,x=g-1;v<x;v+=c){let u=pc(this,t,ko,l,v,v+1,v);u&&e.push(u)}if(this.isLineLoop){let v=pc(this,t,ko,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Oc.fromBufferAttribute(o,s),Bc.fromBufferAttribute(o,r),e.distanceSqToSegment(Oc,Bc,Kh,hd)>i)return;Kh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kh);if(!(c<t.near||c>t.far))return{distance:c,point:hd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var fd=new it,dd=new it,Ko=class extends zc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)fd.fromBufferAttribute(e,s),dd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+fd.distanceTo(dd);t.setAttribute("lineDistance",new Pn(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var to=class extends Si{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Fn,this.minFilter=Fn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new oa(Object.assign({},t.image)),this}};var jo=class extends Si{constructor(t=[],e=wr,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends Si{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var br=class extends Si{constructor(t,e,i=zs,s,r,a,o=Fn,l=Fn,c,h=er,d=1){if(h!==er&&h!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jo=class extends br{constructor(t,e=zs,i=wr,s,r,a=Fn,o=Fn,l,c=er){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qo=class extends Si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bs=class n extends si{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pn(c,3)),this.setAttribute("normal",new Pn(h,3)),this.setAttribute("uv",new Pn(d,2));function g(v,x,u,S,T,b,w,M,m,A,F){let C=b/m,q=w/A,X=b/2,z=w/2,W=M/2,st=m+1,Q=A+1,$=0,ut=0,mt=new it;for(let yt=0;yt<Q;yt++){let Rt=yt*q-z;for(let Gt=0;Gt<st;Gt++){let Se=Gt*C-X;mt[v]=Se*S,mt[x]=Rt*T,mt[u]=W,c.push(mt.x,mt.y,mt.z),mt[v]=0,mt[x]=0,mt[u]=M>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(Gt/m),d.push(1-yt/A),$+=1}}for(let yt=0;yt<A;yt++)for(let Rt=0;Rt<m;Rt++){let Gt=f+Rt+st*yt,Se=f+Rt+st*(yt+1),_t=f+(Rt+1)+st*(yt+1),Ht=f+(Rt+1)+st*yt;l.push(Gt,Se,Ht),l.push(Se,_t,Ht),ut+=6}o.addGroup(p,ut,F),p+=ut,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mc=new it,gc=new it,jh=new it,xc=new Qa,$o=class extends si{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ga*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f=new Map,p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:x,c:u}=xc;if(v.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),u.fromBufferAttribute(o,c[2]),xc.getNormal(jh),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let S=0;S<3;S++){let T=(S+1)%3,b=d[S],w=d[T],M=xc[h[S]],m=xc[h[T]],A=`${b}_${w}`,F=`${w}_${b}`,C=f.get(F);C?(jh.dot(C.normal)<=r&&(p.push(M.x,M.y,M.z),p.push(m.x,m.y,m.z)),f.set(F,null)):f.has(A)||f.set(A,{index0:c[S],index1:c[T],normal:jh.clone()})}}for(let g of f.values())if(g){let{index0:v,index1:x}=g;mc.fromBufferAttribute(o,v),gc.fromBufferAttribute(o,x),p.push(mc.x,mc.y,mc.z),p.push(gc.x,gc.y,gc.z)}this.setAttribute("position",new Pn(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function $1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=f4(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=s2(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<s;f+=e){let p=n[f],g=n[f+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return tl(r,a,e,o,l,c,0),a}function f4(n,t,e,i,s){let r;if(s===m2(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=pd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=pd(a/i|0,n[a],n[a+1],r);return r&&eo(r,r.next)&&(nl(r),r=r.next),r}function ca(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(eo(e,e.next)||Xn(e.prev,e,e.next)===0)){if(nl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function tl(n,t,e,i,s,r,a){if(!n)return;!a&&r&&c2(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?e2(n,i,s,r):t2(n)){t.push(l.i,n.i,c.i),nl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=n2(ca(n),t),tl(n,t,e,i,s,r,2)):a===2&&i2(n,t,e,i,s,r):tl(ca(n),t,e,i,s,r,1);break}}}function t2(n){let t=n.prev,e=n,i=n.next;if(Xn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&Fo(s,o,r,l,a,c,g.x,g.y)&&Xn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function e2(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Xn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(h,d,f),v=Math.max(o,l,c),x=Math.max(h,d,f),u=n0(p,g,t,e,i),S=n0(v,x,t,e,i),T=n.prevZ,b=n.nextZ;for(;T&&T.z>=u&&b&&b.z<=S;){if(T.x>=p&&T.x<=v&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Fo(o,h,l,d,c,f,T.x,T.y)&&Xn(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=p&&b.x<=v&&b.y>=g&&b.y<=x&&b!==s&&b!==a&&Fo(o,h,l,d,c,f,b.x,b.y)&&Xn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=u;){if(T.x>=p&&T.x<=v&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Fo(o,h,l,d,c,f,T.x,T.y)&&Xn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=S;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=x&&b!==s&&b!==a&&Fo(o,h,l,d,c,f,b.x,b.y)&&Xn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function n2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!eo(i,s)&&p4(i,e,e.next,s)&&el(i,s)&&el(s,i)&&(t.push(i.i,e.i,s.i),nl(e),nl(e.next),e=n=s),e=e.next}while(e!==n);return ca(e)}function i2(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f2(a,o)){let l=m4(a,o);a=ca(a,a.next),l=ca(l,l.next),tl(a,t,e,i,s,r,0),tl(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function s2(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=f4(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(h2(c))}s.sort(r2);for(let r=0;r<s.length;r++)e=a2(s[r],e);return e}function r2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function a2(n,t){let e=o2(n,t);if(!e)return t;let i=m4(e,n);return ca(i,i.next),ca(e,e.next)}function o2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(eo(n,e))return e;do{if(eo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&d4(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);el(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&l2(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function l2(n,t){return Xn(n.prev,n,t.prev)<0&&Xn(t.next,n,n.next)<0}function c2(n,t,e,i){let s=n;do s.z===0&&(s.z=n0(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,u2(s)}function u2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function n0(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function h2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function d4(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Fo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&d4(n,t,e,i,s,r,a,o)}function f2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!d2(n,t)&&(el(n,t)&&el(t,n)&&p2(n,t)&&(Xn(n.prev,n,t.prev)||Xn(n,t.prev,t))||eo(n,t)&&Xn(n.prev,n,n.next)>0&&Xn(t.prev,t,t.next)>0)}function Xn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function eo(n,t){return n.x===t.x&&n.y===t.y}function p4(n,t,e,i){let s=vc(Xn(n,t,e)),r=vc(Xn(n,t,i)),a=vc(Xn(e,i,n)),o=vc(Xn(e,i,t));return!!(s!==r&&a!==o||s===0&&yc(n,e,t)||r===0&&yc(n,i,t)||a===0&&yc(e,n,i)||o===0&&yc(e,t,i))}function yc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vc(n){return n>0?1:n<0?-1:0}function d2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&p4(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function el(n,t){return Xn(n.prev,n,n.next)<0?Xn(n,t,n.next)>=0&&Xn(n,n.prev,t)>=0:Xn(n,t,n.prev)<0||Xn(n,n.next,t)<0}function p2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function m4(n,t){let e=i0(n.i,n.x,n.y),i=i0(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function pd(n,t,e,i){let s=i0(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function i0(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m2(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var s0=class{static triangulate(t,e,i=2){return $1(t,e,i)}},il=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];md(t),gd(i,t);let a=t.length;e.forEach(md);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,gd(i,e[l]);let o=s0.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function md(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function gd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Sr=class n extends si{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,p=[],g=[],v=[],x=[];for(let u=0;u<h;u++){let S=u*f-a;for(let T=0;T<c;T++){let b=T*d-r;g.push(b,-S,0),v.push(0,0,1),x.push(T/o),x.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<o;S++){let T=S+c*u,b=S+c*(u+1),w=S+1+c*(u+1),M=S+1+c*u;p.push(T,b,M),p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new Pn(g,3)),this.setAttribute("normal",new Pn(v,3)),this.setAttribute("uv",new Pn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var sl=class n extends si{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new it,f=new it,p=[],g=[],v=[],x=[];for(let u=0;u<=i;u++){let S=[],T=u/i,b=a+T*o,w=t*Math.cos(b),M=Math.sqrt(t*t-w*w),m=0;u===0&&a===0?m=.5/e:u===i&&l===Math.PI&&(m=-.5/e);for(let A=0;A<=e;A++){let F=A/e,C=s+F*r;d.x=-M*Math.cos(C),d.y=w,d.z=M*Math.sin(C),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),x.push(F+m,1-T),S.push(c++)}h.push(S)}for(let u=0;u<i;u++)for(let S=0;S<e;S++){let T=h[u][S+1],b=h[u][S],w=h[u+1][S],M=h[u+1][S+1];(u!==0||a>0)&&p.push(T,b,M),(u!==i-1||l<Math.PI)&&p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new Pn(g,3)),this.setAttribute("normal",new Pn(v,3)),this.setAttribute("uv",new Pn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ma(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(xd(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(xd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function zi(n){let t={};for(let e=0;e<n.length;e++){let i=ma(n[e]);for(let s in i)t[s]=i[s]}return t}function xd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function k0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pn.workingColorSpace}var g4={clone:ma,merge:zi},x2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends Mr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x2,this.fragmentShader=y2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ma(t.uniforms),this.uniformsGroups=g2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new it().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new rn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hc=class extends Ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ji=class extends Mr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zu,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rl=class extends ji{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Vc=class extends Mr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends Mr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function za(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ac(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Wr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wc=class extends Wr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case t0:r=t,o=2*e-i;break;case e0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case t0:a=t,l=2*i-e;break;case e0:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),v=g*g,x=v*g,u=-f*x+2*f*v-f*g,S=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*g+1,T=(-1-p)*x+(1.5+p)*v+.5*g,b=p*x-p*v;for(let w=0;w!==o;++w)r[w]=u*a[h+w]+S*a[c+w]+T*a[l+w]+b*a[d+w];return r}},Xc=class extends Wr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},qc=class extends Wr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yc=class extends Wr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),v=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*v+a[l+x]*g;return r}let f=o*2,p=t-1;for(let g=0;g!==o;++g){let v=a[c+g],x=a[l+g],u=p*f+g*2,S=d[u],T=d[u+1],b=t*f+g*2,w=h[b],M=h[b+1],m=A2(i,e,S,w,s);r[g]=x4(m,v,T,M,x)}return r}};function x4(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function v2(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function A2(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=x4(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=v2(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ls=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ac(t.settings)&&(i.settings={inTangents:za(t.settings.inTangents,Array),outTangents:za(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case Nc:e=this.InterpolantFactoryMethodLinear;break;case Sc:e=this.InterpolantFactoryMethodSmooth;break;case Qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return Nc;case this.InterpolantFactoryMethodSmooth:return Sc;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ac(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ac(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&x1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ac(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function vd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ls.prototype.ValueTypeName="";ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=Nc;var Xr=class extends ls{constructor(t,e,i){super(t,e,i)}};Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=Bo;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}};Zc.prototype.ValueTypeName="color";var Kc=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}};Kc.prototype.ValueTypeName="number";var jc=class extends Wr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Li.slerpFlat(r,0,a,c-o,a,c,l);return r}},al=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends ls{constructor(t,e,i){super(t,e,i)}};qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=Bo;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}};Jc.prototype.ValueTypeName="vector";var Qc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y4=new Qc,$c=class{constructor(t){this.manager=t!==void 0?t:y4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var tu=class extends Zi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Jh=new rn,Ad=new it,_d=new it,eu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_c=new it,Mc=new Li,$s=new it,ol=class extends Zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=bs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_c,Mc,$s),$s.x===1&&$s.y===1&&$s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Mc,$s.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(_c,Mc,$s),$s.x===1&&$s.y===1&&$s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Mc,$s.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zr=new it,Md=new ye,bd=new ye,hi=class extends ol{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zr.x,zr.y).multiplyScalar(-t/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-t/zr.z)}getViewSize(t,e){return this.getViewBounds(t,Md,bd),e.subVectors(bd,Md)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ga*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Er=class extends ol{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},r0=class extends eu{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ll=class extends tu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zi.DEFAULT_UP),this.updateMatrix(),this.target=new Zi,this.shadow=new r0}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ha=-90,Va=1,no=class extends Zi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(Ha,Va,t,e);s.layers=this.layers,this.add(s);let r=new hi(Ha,Va,t,e);r.layers=this.layers,this.add(r);let a=new hi(Ha,Va,t,e);a.layers=this.layers,this.add(a);let o=new hi(Ha,Va,t,e);o.layers=this.layers,this.add(o);let l=new hi(Ha,Va,t,e);l.layers=this.layers,this.add(l);let c=new hi(Ha,Va,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},nu=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var F0="\\[\\]\\.:\\/",_2=new RegExp("["+F0+"]","g"),O0="[^"+F0+"]",M2="[^"+F0.replace("\\.","")+"]",b2=/((?:WC+[\/:])*)/.source.replace("WC",O0),S2=/(WCOD+)?/.source.replace("WCOD",M2),E2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",O0),w2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",O0),T2=new RegExp("^"+b2+S2+E2+w2+"$"),R2=["material","materials","bones","map"],bc=["__proto__","constructor","prototype"],a0=class{constructor(t,e,i){let s=i||kn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},kn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_2,"")}static parseTrackName(t){let e=T2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);R2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(bc.includes(i)||bc.includes(e.objectIndex)||bc.includes(s)||bc.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kn.Composite=a0;kn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kn.prototype.GetterByBindingType=[kn.prototype._getValue_direct,kn.prototype._getValue_array,kn.prototype._getValue_arrayElement,kn.prototype._getValue_toArray];kn.prototype.SetterByBindingTypeAndVersioning=[[kn.prototype._setValue_direct,kn.prototype._setValue_direct_setNeedsUpdate,kn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_array,kn.prototype._setValue_array_setNeedsUpdate,kn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_arrayElement,kn.prototype._setValue_arrayElement_setNeedsUpdate,kn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_fromArray,kn.prototype._setValue_fromArray_setNeedsUpdate,kn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var Sd=new rn,io=class{constructor(t,e,i=0,s=1/0){this.ray=new nr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ze("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(t,e=!0,i=[]){return o0(t,this,i,e),i.sort(Ed),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)o0(t[s],this,i,e);return i.sort(Ed),i}};function Ed(n,t){return n.distance-t.distance}function o0(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)o0(r[a],t,e,!0)}}var so=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos($e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var l0=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var cl=class extends Os{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},yr=C2();function C2(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function P2(n){Math.abs(n)>65504&&ke("DataUtils.toHalfFloat(): Value out of range."),n=$e(n,-65504,65504),yr.floatView[0]=n;let t=yr.uint32View[0],e=t>>23&511;return yr.baseTable[e]+((t&8388607)>>yr.shiftTable[e])}function I2(n){let t=n>>10;return yr.uint32View[0]=yr.mantissaTable[yr.offsetTable[t]+(n&1023)]+yr.exponentTable[t],yr.floatView[0]}var ul=class{static toHalfFloat(t){return P2(t)}static fromHalfFloat(t){return I2(t)}};function B0(n,t,e,i){let s=L2(i);switch(e){case T0:return n*t;case lo:return n*t/s.components*s.byteLength;case ou:return n*t/s.components*s.byteLength;case jr:return n*t*2/s.components*s.byteLength;case lu:return n*t*2/s.components*s.byteLength;case R0:return n*t*3/s.components*s.byteLength;case ds:return n*t*4/s.components*s.byteLength;case cu:return n*t*4/s.components*s.byteLength;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gl:case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hu:case du:return Math.max(n,16)*Math.max(t,8)/4;case uu:case fu:return Math.max(n,8)*Math.max(t,8)/2;case pu:case mu:case xu:case yu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gu:case yl:case vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _u:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Nu:case Uu:case ku:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fu:case Ou:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vl:case Bu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L2(n){switch(n){case Ji:case b0:return{byteLength:1,components:1};case oo:case S0:case fs:return{byteLength:2,components:1};case ru:case au:return{byteLength:2,components:4};case zs:case su:case hs:return{byteLength:4,components:1};case E0:case w0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function z4(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function N2(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){let v=f[p],x=f[g];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++p,f[p]=x)}f.length=p+1;for(let g=0,v=f.length;g<v;g++){let x=f[g];n.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var U2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k2=`#ifdef USE_ALPHAHASH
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
#endif`,F2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H2=`#ifdef USE_AOMAP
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
#endif`,V2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G2=`#ifdef USE_BATCHING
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
#endif`,W2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z2=`#ifdef USE_IRIDESCENCE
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
#endif`,K2=`#ifdef USE_BUMPMAP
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
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wm=`#ifdef USE_ANISOTROPY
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Lm=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n6=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i6=`#ifdef USE_NORMALMAP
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
#endif`,s6=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r6=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a6=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o6=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l6=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c6=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u6=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h6=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f6=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d6=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p6=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m6=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y6=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v6=`float getShadowMask() {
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
}`,A6=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_6=`#ifdef USE_SKINNING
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
#endif`,M6=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b6=`#ifdef USE_SKINNING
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
#endif`,S6=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E6=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w6=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T6=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R6=`#ifdef USE_TRANSMISSION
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
#endif`,C6=`#ifdef USE_TRANSMISSION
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
#endif`,P6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D6=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N6=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U6=`uniform sampler2D t2D;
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
}`,k6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F6=`uniform float backgroundBlurriness;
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
}`,O6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B6=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z6=`#include <common>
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
}`,H6=`#if DEPTH_PACKING == 3200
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
}`,V6=`#define DISTANCE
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
}`,G6=`#define DISTANCE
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
}`,W6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X6=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q6=`uniform float scale;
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
}`,Y6=`uniform vec3 diffuse;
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
}`,Z6=`#include <common>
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
}`,K6=`uniform vec3 diffuse;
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
}`,j6=`#define LAMBERT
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
}`,J6=`#define LAMBERT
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
}`,Q6=`#define MATCAP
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
}`,$6=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,og=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:U2,alphahash_pars_fragment:k2,alphamap_fragment:F2,alphamap_pars_fragment:O2,alphatest_fragment:B2,alphatest_pars_fragment:z2,aomap_fragment:H2,aomap_pars_fragment:V2,batching_pars_vertex:G2,batching_vertex:W2,begin_vertex:X2,beginnormal_vertex:q2,bsdfs:Y2,iridescence_fragment:Z2,bumpmap_pars_fragment:K2,clipping_planes_fragment:j2,clipping_planes_pars_fragment:J2,clipping_planes_pars_vertex:Q2,clipping_planes_vertex:$2,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:um,colorspace_pars_fragment:hm,envmap_fragment:fm,envmap_common_pars_fragment:dm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:wm,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:ym,fog_fragment:vm,fog_pars_fragment:Am,gradientmap_pars_fragment:_m,lightmap_pars_fragment:Mm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Sm,lights_pars_begin:Em,lights_toon_fragment:Tm,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Im,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Um,lightprobes_pars_fragment:km,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:zm,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:Zm,morphnormal_vertex:Km,morphtarget_pars_vertex:jm,morphtarget_vertex:Jm,normal_fragment_begin:Qm,normal_fragment_maps:$m,normal_pars_fragment:t6,normal_pars_vertex:e6,normal_vertex:n6,normalmap_pars_fragment:i6,clearcoat_normal_fragment_begin:s6,clearcoat_normal_fragment_maps:r6,clearcoat_pars_fragment:a6,iridescence_pars_fragment:o6,opaque_fragment:l6,packing:c6,premultiplied_alpha_fragment:u6,project_vertex:h6,dithering_fragment:f6,dithering_pars_fragment:d6,roughnessmap_fragment:p6,roughnessmap_pars_fragment:m6,shadowmap_pars_fragment:g6,shadowmap_pars_vertex:x6,shadowmap_vertex:y6,shadowmask_pars_fragment:v6,skinbase_vertex:A6,skinning_pars_vertex:_6,skinning_vertex:M6,skinnormal_vertex:b6,specularmap_fragment:S6,specularmap_pars_fragment:E6,tonemapping_fragment:w6,tonemapping_pars_fragment:T6,transmission_fragment:R6,transmission_pars_fragment:C6,uv_pars_fragment:P6,uv_pars_vertex:I6,uv_vertex:L6,worldpos_vertex:D6,background_vert:N6,background_frag:U6,backgroundCube_vert:k6,backgroundCube_frag:F6,cube_vert:O6,cube_frag:B6,depth_vert:z6,depth_frag:H6,distance_vert:V6,distance_frag:G6,equirect_vert:W6,equirect_frag:X6,linedashed_vert:q6,linedashed_frag:Y6,meshbasic_vert:Z6,meshbasic_frag:K6,meshlambert_vert:j6,meshlambert_frag:J6,meshmatcap_vert:Q6,meshmatcap_frag:$6,meshnormal_vert:tg,meshnormal_frag:eg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:lg,points_frag:cg,shadow_vert:ug,shadow_frag:hg,sprite_vert:fg,sprite_frag:dg},bl=class extends os{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:ma(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Di,blending:ha});r.uniforms.tEquirect.value=e;let a=new Mn(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=Un),new no(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Gu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new no(1,10,null),this._boxMesh=new Mn(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===wr||t.mapping===Kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=A4(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v4(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A4(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v4(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wu(n,t,e){return new bl(n,{minFilter:us,generateMipmaps:t,type:fs,colorSpace:zo,depthBuffer:e})}function ho(n,t,e){return new Ei({name:n,uniforms:t,vertexShader:Xe.cube_vert,fragmentShader:e,side:Di,blending:ha,depthTest:!1,depthWrite:!1})}function v4(n){return ho(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function A4(n){return ho(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pg=256,_4=256,mg=512,V0=class{constructor(t){this._cubeMapGenerator=new Gu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),pg),o=Math.min(2*a,_4),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Wu(a,!1,!1),i.texture.minFilter=Un);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=gg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wr||t.mapping===Kr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),_4),mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function gg(){return ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var oe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},or={basic:{uniforms:zi([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:zi([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:zi([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:zi([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:zi([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:zi([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:zi([oe.points,oe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:zi([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:zi([oe.common,oe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:zi([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:zi([oe.sprite,oe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:zi([oe.common,oe.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:zi([oe.lights,oe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};or.physical={uniforms:zi([or.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Hu={r:0,b:0,g:0},xg=new rn,H4=new Ye;H4.set(-1,0,0,0,1,0,0,0,1);function yg(n,t,e,i,s,r){let a=new Pe(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,p=new WeakMap,g=null;function v(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let m=M.mapping;(m===wr||m===Kr||m===da||m===dl)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(w):M=t.get(M)}return M}function x(w){let M=w.background,m=p.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(w,m));let A=w.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==A){let F=M.image;if(!(F&&(M.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;g===null&&(g=new V0(n)),m.renderTarget=g.fromTexture(M,A,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=A}return m.renderTarget.texture}function u(w){let M=!1,m=v(w);m===null?T(a,o):m&&m.isColor&&(T(m,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(w,M){let m=v(M);m&&m.isCubeTexture?(c===void 0&&(c=new Mn(new Bs(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:ma(or.backgroundCube.uniforms),vertexShader:or.backgroundCube.vertexShader,fragmentShader:or.backgroundCube.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(H4),c.material.toneMapped=pn.getTransfer(m.colorSpace)!==Tn,(h!==m||d!==m.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Mn(new Sr(2,2),new Ei({name:"BackgroundMaterial",uniforms:ma(or.background.uniforms),vertexShader:or.background.vertexShader,fragmentShader:or.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pn.getTransfer(m.colorSpace)!==Tn,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,M){w.getRGB(Hu,k0(n)),e.buffers.color.setClear(Hu.r,Hu.g,Hu.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:u,addToRenderList:S,dispose:b}}function vg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(q,X,z,W,st){let Q=!1,$=d(q,W,z,X);r!==$&&(r=$,c(r.object)),Q=p(q,W,z,st),Q&&g(q,W,z,st),st!==null&&t.update(st,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(q,X,z,W),st!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function l(){return n.createVertexArray()}function c(q){return n.bindVertexArray(q)}function h(q){return n.deleteVertexArray(q)}function d(q,X,z,W){let st=W.wireframe===!0,Q=i[X.id];Q===void 0&&(Q={},i[X.id]=Q);let $=q.isInstancedMesh===!0?q.id:0,ut=Q[$];ut===void 0&&(ut={},Q[$]=ut);let mt=ut[z.id];mt===void 0&&(mt={},ut[z.id]=mt);let yt=mt[st];return yt===void 0&&(yt=f(l()),mt[st]=yt),yt}function f(q){let X=[],z=[],W=[];for(let st=0;st<e;st++)X[st]=0,z[st]=0,W[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:z,attributeDivisors:W,object:q,attributes:{},index:null}}function p(q,X,z,W){let st=r.attributes,Q=X.attributes,$=0,ut=z.getAttributes();for(let mt in ut)if(ut[mt].location>=0){let Rt=st[mt],Gt=Q[mt];if(Gt===void 0&&(mt==="instanceMatrix"&&q.instanceMatrix&&(Gt=q.instanceMatrix),mt==="instanceColor"&&q.instanceColor&&(Gt=q.instanceColor)),Rt===void 0||Rt.attribute!==Gt||Gt&&Rt.data!==Gt.data)return!0;$++}return r.attributesNum!==$||r.index!==W}function g(q,X,z,W){let st={},Q=X.attributes,$=0,ut=z.getAttributes();for(let mt in ut)if(ut[mt].location>=0){let Rt=Q[mt];Rt===void 0&&(mt==="instanceMatrix"&&q.instanceMatrix&&(Rt=q.instanceMatrix),mt==="instanceColor"&&q.instanceColor&&(Rt=q.instanceColor));let Gt={};Gt.attribute=Rt,Rt&&Rt.data&&(Gt.data=Rt.data),st[mt]=Gt,$++}r.attributes=st,r.attributesNum=$,r.index=W}function v(){let q=r.newAttributes;for(let X=0,z=q.length;X<z;X++)q[X]=0}function x(q){u(q,0)}function u(q,X){let z=r.newAttributes,W=r.enabledAttributes,st=r.attributeDivisors;z[q]=1,W[q]===0&&(n.enableVertexAttribArray(q),W[q]=1),st[q]!==X&&(n.vertexAttribDivisor(q,X),st[q]=X)}function S(){let q=r.newAttributes,X=r.enabledAttributes;for(let z=0,W=X.length;z<W;z++)X[z]!==q[z]&&(n.disableVertexAttribArray(z),X[z]=0)}function T(q,X,z,W,st,Q,$){$===!0?n.vertexAttribIPointer(q,X,z,st,Q):n.vertexAttribPointer(q,X,z,W,st,Q)}function b(q,X,z,W){v();let st=W.attributes,Q=z.getAttributes(),$=X.defaultAttributeValues;for(let ut in Q){let mt=Q[ut];if(mt.location>=0){let yt=st[ut];if(yt===void 0&&(ut==="instanceMatrix"&&q.instanceMatrix&&(yt=q.instanceMatrix),ut==="instanceColor"&&q.instanceColor&&(yt=q.instanceColor)),yt!==void 0){let Rt=yt.normalized,Gt=yt.itemSize,Se=t.get(yt);if(Se===void 0)continue;let _t=Se.buffer,Ht=Se.type,Yt=Se.bytesPerElement,de=Ht===n.INT||Ht===n.UNSIGNED_INT||yt.gpuType===su;if(yt.isInterleavedBufferAttribute){let Kt=yt.data,Te=Kt.isInterleavedBuffer===!0?Kt.stride:Kt.itemSize,Ie=yt.offset;if(Kt.isInstancedInterleavedBuffer||Kt.isInstancedBufferAttribute){for(let Jt=0;Jt<mt.locationSize;Jt++)u(mt.location+Jt,Kt.meshPerAttribute);q.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Kt.meshPerAttribute*Kt.count)}else for(let Jt=0;Jt<mt.locationSize;Jt++)x(mt.location+Jt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Jt=0;Jt<mt.locationSize;Jt++)T(mt.location+Jt,Gt/mt.locationSize,Ht,Rt,Te*Yt,(Ie+Gt/mt.locationSize*Jt)*Yt,de)}else{if(yt.isInstancedBufferAttribute){for(let Kt=0;Kt<mt.locationSize;Kt++)u(mt.location+Kt,yt.meshPerAttribute);q.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Kt=0;Kt<mt.locationSize;Kt++)x(mt.location+Kt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Kt=0;Kt<mt.locationSize;Kt++)T(mt.location+Kt,Gt/mt.locationSize,Ht,Rt,Gt*Yt,Gt/mt.locationSize*Kt*Yt,de)}}else if($!==void 0){let Rt=$[ut];if(Rt!==void 0)switch(Rt.length){case 2:n.vertexAttrib2fv(mt.location,Rt);break;case 3:n.vertexAttrib3fv(mt.location,Rt);break;case 4:n.vertexAttrib4fv(mt.location,Rt);break;default:n.vertexAttrib1fv(mt.location,Rt)}}}}S()}function w(){F();for(let q in i){let X=i[q];for(let z in X){let W=X[z];for(let st in W){let Q=W[st];for(let $ in Q)h(Q[$].object),delete Q[$];delete W[st]}}delete i[q]}}function M(q){if(i[q.id]===void 0)return;let X=i[q.id];for(let z in X){let W=X[z];for(let st in W){let Q=W[st];for(let $ in Q)h(Q[$].object),delete Q[$];delete W[st]}}delete i[q.id]}function m(q){for(let X in i){let z=i[X];for(let W in z){let st=z[W];if(st[q.id]===void 0)continue;let Q=st[q.id];for(let $ in Q)h(Q[$].object),delete Q[$];delete st[q.id]}}}function A(q){for(let X in i){let z=i[X],W=q.isInstancedMesh===!0?q.id:0,st=z[W];if(st!==void 0){for(let Q in st){let $=st[Q];for(let ut in $)h($[ut].object),delete $[ut];delete st[Q]}delete z[W],Object.keys(z).length===0&&delete i[X]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function Ag(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _g(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ds&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let A=m===fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Ji&&m!==hs&&!A&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:u,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:b,maxSamples:w,samples:M}}function Mg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ii,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,u=n.get(d);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let S=r?0:i,T=S*4,b=u.clippingState||null;l.value=b,b=h(g,f,T,p);for(let w=0;w!==T;++w)b[w]=e[w];u.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,g){let v=d!==null?d.length:0,x=null;if(v!==0){if(x=l.value,g!==!0||x===null){let u=p+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<u)&&(x=new Float32Array(u));for(let T=0,b=p;T!==v;++T,b+=4)a.copy(d[T]).applyMatrix4(S,o),a.normal.toArray(x,b),x[b+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}var M4=256,bg=3,Sg=20,V4=256,G4=16,Eg=3,wg=new it,Tg=new Pe,Jr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=wg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Tg));let x=new no(i,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(M4,Al(t))}_fromTexture(t,e){t.mapping===wr||t.mapping===Kr?this._setSize(t.image.length===0?M4:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wu(t,!1,!1),i=Math.log2(t)-bg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rg(),this._integrationMaterial=Cg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/G4);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Eg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(V4*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Pg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Rg(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${V4}u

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
	`)}function Cg(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G4}},`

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
	`)}function Pg(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function Ig(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===da||p===dl)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new bl(g.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===da||p===dl,v=p===wr||p===Kr;if(g||v){let x=e.get(f),u=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return i===null&&(i=new Jr(n)),x=g?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let S=f.image;return g&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new Jr(n)),x=g?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,p){return p===da?f.mapping=wr:p===dl&&(f.mapping=Kr),f}function l(f){let p=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Lg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ss("WebGLRenderer: "+i+" extension not supported."),s}}}function Dg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let x in v)t.update(v[x],n.ARRAY_BUFFER)}function d(g){let v=g.index,x=g.attributes.position,u=0;if(x===void 0)return;let S=v!==null?v.count:x.count-1,T=x.count>=65535?qo:Xo,b=new T(Math.ceil(S/3)*6,1),w=b.array;if(v!==null){let m=v.array;u=v.version;for(let A=0,F=0;A<S;A+=3){let C=m[A+0],q=m[A+1],X=m[A+2];w[F++]=C,w[F++]=q,w[F++]=q,w[F++]=X,w[F++]=X,w[F++]=C}}else{u=x.version;for(let m=0,A=0;m<S;m+=3){let F=m+0,C=m+1,q=m+2;w[A++]=F,w[A++]=C,w[A++]=C,w[A++]=q,w[A++]=q,w[A++]=F}}b.version=u;let M=r.get(g);M&&t.remove(M),r.set(g,b)}function f(g){let v=r.get(g);if(v){let x=g.index;x!==null&&v.version<x.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Ng(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let v=0;for(let x=0;x<p;x++)v+=f[x];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ug(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function kg(n,t,e){let i=new WeakMap,s=new bn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let F=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let b=o.attributes.position.count*T,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*w*4*d),m=new Go(M,b,w,d);m.type=hs,m.needsUpdate=!0;let A=T*4;for(let C=0;C<d;C++){let q=x[C],X=u[C],z=S[C],W=b*w*4*C;for(let st=0;st<q.count;st++){let Q=st*A;p===!0&&(s.fromBufferAttribute(q,st),M[W+Q+0]=s.x,M[W+Q+1]=s.y,M[W+Q+2]=s.z,M[W+Q+3]=0),g===!0&&(s.fromBufferAttribute(X,st),M[W+Q+4]=s.x,M[W+Q+5]=s.y,M[W+Q+6]=s.z,M[W+Q+7]=0),v===!0&&(s.fromBufferAttribute(z,st),M[W+Q+8]=s.x,M[W+Q+9]=s.y,M[W+Q+10]=s.z,M[W+Q+11]=z.itemSize===4?s.w:1)}}f={count:d,texture:m,size:new ye(b,w)},i.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Fg(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Og={[m0]:"LINEAR_TONE_MAPPING",[g0]:"REINHARD_TONE_MAPPING",[x0]:"CINEON_TONE_MAPPING",[y0]:"ACES_FILMIC_TONE_MAPPING",[v0]:"AGX_TONE_MAPPING",[A0]:"NEUTRAL_TONE_MAPPING",[fl]:"CUSTOM_TONE_MAPPING"};function Bg(n,t,e,i,s,r){let a=new os(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new si;h.setAttribute("position",new Pn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pn([0,2,0,0,2,0],2));let d=new Hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Mn(h,d),p=new Er(-1,1,1,-1,0,1),g=null,v=null,x=!1,u,S=null,T=[],b=!1,w=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let A=0;A<T.length;A++){let F=T[A];F.setSize&&F.setSize(M,m)}},this.setEffects=function(M){T=M,b=T.length>0&&T[0].isRenderPass===!0;let m=a.width,A=a.height;T.length>0&&o===null&&(o=new os(m,A,{type:fs,depthBuffer:!1,stencilBuffer:!1}),l=new os(m,A,{type:fs,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&T.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new br(m,A),r===!0&&(c.format=sr,c.type=pa)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<T.length;C++){let q=T[C];q.setSize&&q.setSize(m,A),F&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(M,m){if(x||M.toneMapping===ir&&T.length===0)return!1;if(S=m,m!==null){let A=m.width,F=m.height;(a.width!==A||a.height!==F)&&this.setSize(A,F)}return b===!1&&M.setRenderTarget(a),u=M.toneMapping,M.toneMapping=ir,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=u,x=!0;let m=performance.now(),A=(m-w)/1e3;w=m;let F=a,C=o;for(let q=0;q<T.length;q++){let X=T[q];X.enabled!==!1&&(X.render(M,C,F,A),X.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,d.defines={},pn.getTransfer(g)===Tn&&(d.defines.SRGB_TRANSFER="");let q=Og[v];q&&(d.defines[q]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,M.setRenderTarget(S),M.render(f,p),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var W4=new Si,X4=new br(1,1),q4=new Jo(1),Y4=new Go,Z4=new Ka,K4=new jo,b4=[],S4=[],E4=new Float32Array(16),w4=new Float32Array(9),T4=new Float32Array(4);function fo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=b4[s];if(r===void 0&&(r=new Float32Array(s),b4[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function fi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function di(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function qu(n,t){let e=S4[t];e===void 0&&(e=new Int32Array(t),S4[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;n.uniform2fv(this.addr,t),di(e,t)}}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;n.uniform3fv(this.addr,t),di(e,t)}}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;n.uniform4fv(this.addr,t),di(e,t)}}function Wg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;T4.set(i),n.uniformMatrix2fv(this.addr,!1,T4),di(e,i)}}function Xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;w4.set(i),n.uniformMatrix3fv(this.addr,!1,w4),di(e,i)}}function qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;E4.set(i),n.uniformMatrix4fv(this.addr,!1,E4),di(e,i)}}function Yg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;n.uniform2iv(this.addr,t),di(e,t)}}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;n.uniform3iv(this.addr,t),di(e,t)}}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;n.uniform4iv(this.addr,t),di(e,t)}}function Jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;n.uniform2uiv(this.addr,t),di(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;n.uniform3uiv(this.addr,t),di(e,t)}}function t3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;n.uniform4uiv(this.addr,t),di(e,t)}}function Yu(n){return n.version===0&&(n.compareFunction=I0,n.needsUpdate=!0),n}function e3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Yu(X4):r=W4,e.setTexture2D(t||r,s)}function n3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Z4,s)}function i3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Yu(q4):r=K4,e.setTextureCube(t||r,s)}function s3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Y4,s)}function r3(n){switch(n){case 5126:return zg;case 35664:return Hg;case 35665:return Vg;case 35666:return Gg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Jg;case 36294:return Qg;case 36295:return $g;case 36296:return t3;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return n3;case 35680:case 36300:case 36308:case 36293:return i3;case 36289:case 36303:case 36311:case 36292:return s3}}function a3(n,t){n.uniform1fv(this.addr,t)}function o3(n,t){let e=fo(t,this.size,2);n.uniform2fv(this.addr,e)}function l3(n,t){let e=fo(t,this.size,3);n.uniform3fv(this.addr,e)}function c3(n,t){let e=fo(t,this.size,4);n.uniform4fv(this.addr,e)}function u3(n,t){let e=fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function h3(n,t){let e=fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f3(n,t){let e=fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function d3(n,t){n.uniform1iv(this.addr,t)}function p3(n,t){n.uniform2iv(this.addr,t)}function m3(n,t){n.uniform3iv(this.addr,t)}function g3(n,t){n.uniform4iv(this.addr,t)}function x3(n,t){n.uniform1uiv(this.addr,t)}function y3(n,t){n.uniform2uiv(this.addr,t)}function v3(n,t){n.uniform3uiv(this.addr,t)}function A3(n,t){n.uniform4uiv(this.addr,t)}function _3(n,t,e){let i=this.cache,s=t.length,r=qu(e,s);fi(i,r)||(n.uniform1iv(this.addr,r),di(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Yu(X4):a=W4;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function M3(n,t,e){let i=this.cache,s=t.length,r=qu(e,s);fi(i,r)||(n.uniform1iv(this.addr,r),di(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Z4,r[a])}function b3(n,t,e){let i=this.cache,s=t.length,r=qu(e,s);fi(i,r)||(n.uniform1iv(this.addr,r),di(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Yu(q4):a=K4;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function S3(n,t,e){let i=this.cache,s=t.length,r=qu(e,s);fi(i,r)||(n.uniform1iv(this.addr,r),di(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Y4,r[a])}function E3(n){switch(n){case 5126:return a3;case 35664:return o3;case 35665:return l3;case 35666:return c3;case 35674:return u3;case 35675:return h3;case 35676:return f3;case 5124:case 35670:return d3;case 35667:case 35671:return p3;case 35668:case 35672:return m3;case 35669:case 35673:return g3;case 5125:return x3;case 36294:return y3;case 36295:return v3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return _3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return S3}}var G0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=r3(e.type)}},W0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E3(e.type)}},X0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},z0=/(\w+)(\])?(\[|\.)?/g;function R4(n,t){n.seq.push(t),n.map[t.id]=t}function w3(n,t,e){let i=n.name,s=i.length;for(z0.lastIndex=0;;){let r=z0.exec(i),a=z0.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){R4(e,c===void 0?new G0(o,n,t):new W0(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new X0(o),R4(e,d)),e=d}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);w3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function C4(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var T3=37297,R3=0;function C3(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var P4=new Ye;function P3(n){pn._getMatrix(P4,pn.workingColorSpace,n);let t=`mat3( ${P4.elements.map(e=>e.toFixed(4))} )`;switch(pn.getTransfer(n)){case Ho:return[t,"LinearTransferOETF"];case Tn:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function I4(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C3(n.getShaderSource(t),o)}else return r}function I3(n,t){let e=P3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L3={[m0]:"Linear",[g0]:"Reinhard",[x0]:"Cineon",[y0]:"ACESFilmic",[v0]:"AgX",[A0]:"Neutral",[fl]:"Custom"};function D3(n,t){let e=L3[t];return e===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vu=new it;function N3(){pn.getLuminanceCoefficients(Vu);let n=Vu.x.toFixed(4),t=Vu.y.toFixed(4),e=Vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function k3(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function F3(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ml(n){return n!==""}function L4(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function D4(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O3=/^[ \t]*#include +<([\w\d./]+)>/gm;function q0(n){return n.replace(O3,B3)}function B3(n,t){let e=Xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return q0(e)}var z3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N4(n){return n.replace(z3,H3)}function H3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U4(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var V3={[ua]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function G3(n){return V3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W3={[Kr]:"ENVMAP_MODE_REFRACTION"};function X3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q3={[p0]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function Y3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":q3[n.combine]||"ENVMAP_BLENDING_NONE"}function Z3(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=G3(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X3(e),d=Y3(e),f=U3(e),p=k3(r),g=s.createProgram(),v,x,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ml).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ml).join(`
`),x.length>0&&(x+=`
`)):(v=[U4(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),x=[U4(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ir?"#define TONE_MAPPING":"",e.toneMapping!==ir?Xe.tonemapping_pars_fragment:"",e.toneMapping!==ir?D3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,I3("linearToOutputTexel",e.outputColorSpace),N3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ml).join(`
`)),a=q0(a),a=L4(a,e),a=D4(a,e),o=q0(o),o=L4(o,e),o=D4(o,e),a=N4(a),o=N4(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===L0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===L0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=u+v+a,T=u+x+o,b=C4(s,s.VERTEX_SHADER,S),w=C4(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(C){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(b)||"",z=s.getShaderInfoLog(w)||"",W=q.trim(),st=X.trim(),Q=z.trim(),$=!0,ut=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,w);else{let mt=I4(s,b,"vertex"),yt=I4(s,w,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+mt+`
`+yt)}else W!==""?ke("WebGLProgram: Program Info Log:",W):(st===""||Q==="")&&(ut=!1);ut&&(C.diagnostics={runnable:$,programLog:W,vertexShader:{log:st,prefix:v},fragmentShader:{log:Q,prefix:x}})}s.deleteShader(b),s.deleteShader(w),m=new uo(s,g),A=F3(s,g)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,T3)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var K3=0,Y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Z0(t),e.set(t,i)),i}},Z0=class{constructor(t){this.id=K3++,this.code=t,this.usedTimes=0}};function j3(n){return n===jr||n===yl||n===vl}function J3(n,t,e,i,s,r){let a=new ja,o=new Y0,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,A,F,C,q,X){let z=C.fog,W=q.geometry,st=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,$=t.get(m.envMap||st,Q),ut=f[m.type],mt=i.precision;m.precision!==null&&(mt=i.getMaxPrecision(m.precision),mt!==m.precision&&ke("WebGLProgram.getParameters:",m.precision,"not supported, using",mt,"instead."));let yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Rt=yt!==void 0?yt.length:0,Gt=0;W.morphAttributes.position!==void 0&&(Gt=1),W.morphAttributes.normal!==void 0&&(Gt=2),W.morphAttributes.color!==void 0&&(Gt=3);let Se,_t,Ht,Yt;if(ut){let At=or[ut];Se=At.vertexShader,_t=At.fragmentShader}else{Se=m.vertexShader,_t=m.fragmentShader;let At=o.getVertexShaderStage(m),Vt=o.getFragmentShaderStage(m);o.update(m,At,Vt),Ht=At.id,Yt=Vt.id}let de=n.getRenderTarget(),Kt=n.state.buffers.depth.getReversed(),Te=q.isInstancedMesh===!0,Ie=q.isBatchedMesh===!0,Jt=!!m.map,ee=!!m.matcap,Bt=!!$,re=Bt&&$.isPMREMTexture===!0,we=!!m.aoMap,pe=!!m.lightMap,Ge=!!m.bumpMap&&m.wireframe===!1,ue=!!m.normalMap,Rn=!!m.displacementMap,Zt=!!m.emissiveMap,un=!!m.metalnessMap,Le=!!m.roughnessMap,Dn=m.anisotropy>0,rt=m.clearcoat>0,gn=m.diffuseRoughness>0,hn=m.dispersion>0,_e=m.retroreflectivity>0,Ft=m.iridescence>0,xn=m.sheen>0,ne=m.transmission>0,xe=Dn&&!!m.anisotropyMap,B=rt&&!!m.clearcoatMap,I=rt&&!!m.clearcoatNormalMap,gt=rt&&!!m.clearcoatRoughnessMap,Dt=gn&&!!m.diffuseRoughnessMap,Lt=Ft&&!!m.iridescenceMap,zt=Ft&&!!m.iridescenceThicknessMap,Xt=xn&&!!m.sheenColorMap,Et=xn&&!!m.sheenRoughnessMap,bt=!!m.specularMap,V=!!m.specularColorMap,K=!!m.specularIntensityMap,P=ne&&!!m.transmissionMap,Y=ne&&!!m.thicknessMap,J=!!m.gradientMap,ft=!!m.alphaMap,tt=m.alphaTest>0,lt=!!m.alphaHash,wt=!!m.extensions,at=ir;m.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(at=n.toneMapping);let Z=re?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,St={shaderID:ut,shaderType:m.type,shaderName:m.name,vertexShader:Se,fragmentShader:_t,defines:m.defines,customVertexShaderID:Ht,customFragmentShaderID:Yt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:mt,batching:Ie,batchingColor:Ie&&q._colorsTexture!==null,instancing:Te,instancingColor:Te&&q.instanceColor!==null,instancingMorph:Te&&q.morphTexture!==null,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:pn.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Jt,matcap:ee,envMap:Bt,envMapMode:Bt&&$.mapping,envMapPMREM:re,envMapMaxLod:re?Z.length-1:null,envMapSize:re?Z[0].width:null,aoMap:we,lightMap:pe,bumpMap:Ge,normalMap:ue,displacementMap:Rn,emissiveMap:Zt,normalMapObjectSpace:ue&&m.normalMapType===Jd,normalMapTangentSpace:ue&&m.normalMapType===zu,packedNormalMap:ue&&m.normalMapType===zu&&j3(m.normalMap.format),metalnessMap:un,roughnessMap:Le,anisotropy:Dn,anisotropyMap:xe,clearcoat:rt,clearcoatMap:B,clearcoatNormalMap:I,clearcoatRoughnessMap:gt,diffuseRoughness:gn,diffuseRoughnessMap:Dt,dispersion:hn,retroreflection:_e,iridescence:Ft,iridescenceMap:Lt,iridescenceThicknessMap:zt,sheen:xn,sheenColorMap:Xt,sheenRoughnessMap:Et,specularMap:bt,specularColorMap:V,specularIntensityMap:K,transmission:ne,transmissionMap:P,thicknessMap:Y,gradientMap:J,opaque:m.transparent===!1&&m.blending===ao&&m.alphaToCoverage===!1,alphaMap:ft,alphaTest:tt,alphaHash:lt,combine:m.combine,mapUv:Jt&&p(m.map.channel),aoMapUv:we&&p(m.aoMap.channel),lightMapUv:pe&&p(m.lightMap.channel),bumpMapUv:Ge&&p(m.bumpMap.channel),normalMapUv:ue&&p(m.normalMap.channel),displacementMapUv:Rn&&p(m.displacementMap.channel),emissiveMapUv:Zt&&p(m.emissiveMap.channel),metalnessMapUv:un&&p(m.metalnessMap.channel),roughnessMapUv:Le&&p(m.roughnessMap.channel),anisotropyMapUv:xe&&p(m.anisotropyMap.channel),clearcoatMapUv:B&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Dt&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:Lt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Et&&p(m.sheenRoughnessMap.channel),specularMapUv:bt&&p(m.specularMap.channel),specularColorMapUv:V&&p(m.specularColorMap.channel),specularIntensityMapUv:K&&p(m.specularIntensityMap.channel),transmissionMapUv:P&&p(m.transmissionMap.channel),thicknessMapUv:Y&&p(m.thicknessMap.channel),alphaMapUv:ft&&p(m.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ue||Dn),vertexNormals:!!W.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!W.attributes.uv&&(Jt||ft),fog:!!z,useFog:m.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||W.attributes.normal===void 0&&ue===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Kt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Gt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Jt&&m.map.isVideoTexture===!0&&pn.getTransfer(m.map.colorSpace)===Tn,decodeVideoTextureEmissive:Zt&&m.emissiveMap.isVideoTexture===!0&&pn.getTransfer(m.emissiveMap.colorSpace)===Tn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===On,flipSided:m.side===Di,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:wt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&m.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function v(m){let A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(let F in m.defines)A.push(F),A.push(m.defines[F]);return m.isRawShaderMaterial===!1&&(x(A,m),u(A,m)),A.push(m.customProgramCacheKey),A.join()}function x(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapPMREM),m.push(A.envMapMaxLod),m.push(A.envMapSize),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.diffuseRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.numSunLights),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numSunLightShadows),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbeGrids),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function u(m,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let A=f[m.type],F;if(A){let C=or[A];F=g4.clone(C.uniforms)}else F=m.uniforms;return F}function T(m,A){let F=h.get(A);return F!==void 0?++F.usedTimes:(F=new Z3(n,A,m,s),c.push(F),h.set(A,F)),F}function b(m){if(--m.usedTimes===0){let A=c.indexOf(m);c[A]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:T,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:M}}function Q3(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function k4(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function F4(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,v,x,u){let S=n[t];return S===void 0?(S={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:x,group:u},n[t]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=g,S.materialVariant=a(f),S.groupOrder=v,S.renderOrder=f.renderOrder,S.z=x,S.group=u),t++,S}function l(f,p,g,v,x,u,S){S.reversedDepth===!0&&(x=-x);let T=o(f,p,g,v,x,u);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(f,p,g,v,x,u){let S=o(f,p,g,v,x,u);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):e.unshift(S)}function h(f,p){e.length>1&&e.sort(f||$3),i.length>1&&i.sort(p||k4),s.length>1&&s.sort(p||k4)}function d(){for(let f=t,p=n.length;f<p;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function tx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new F4,n.set(i,[a])):s>=r.length?(a=new F4,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ex(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new Pe};break;case"SpotLight":e={position:new it,direction:new it,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new it,halfWidth:new it,halfHeight:new it};break}return n[t.id]=e,e}}}function nx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ix=0;function sx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function rx(n){let t=new ex,e=nx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new it,r=new rn,a=new rn;function o(c){let h=0,d=0,f=0,p=0,g=0,v=0,x=0,u=0,S=0,T=0,b=0,w=0,M=0,m=0,A=0,F=0;c.sort(sx);for(let q=0,X=c.length;q<X;q++){let z=c[q],W=z.color,st=z.intensity,Q=z.distance,$=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===jr?$=z.shadow.map.texture:$=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=W.r*st,d+=W.g*st,f+=W.b*st;else if(z.isSunLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let mt=z.shadow,yt=e.get(z);yt.shadowIntensity=mt.intensity,yt.shadowBias=mt.bias,yt.shadowNormalBias=mt.normalBias,yt.shadowRadius=mt.radius,yt.shadowMapSize.copy(mt.mapSize).multiply(mt.getFrameExtents()),i.sunShadow[g]=yt,i.sunShadowMap[g]=$;let Rt=mt.getViewportCount();for(let Gt=0;Gt<Rt;Gt++)i.sunShadowMatrix[v+Gt]=mt.getMatrix(Gt),i.sunShadowCascade[v+Gt]=mt._cascadeData[Gt];v+=Rt,g++}i.sun[p]=ut,p++}else if(z.isDirectionalLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let mt=z.shadow,yt=e.get(z);yt.shadowIntensity=mt.intensity,yt.shadowBias=mt.bias,yt.shadowNormalBias=mt.normalBias,yt.shadowRadius=mt.radius,yt.shadowMapSize=mt.mapSize,i.directionalShadow[x]=yt,i.directionalShadowMap[x]=$,i.directionalShadowMatrix[x]=z.shadow.matrix,w++}i.directional[x]=ut,x++}else if(z.isSpotLight){let ut=t.get(z);ut.position.setFromMatrixPosition(z.matrixWorld),ut.color.copy(W).multiplyScalar(st),ut.distance=Q,ut.coneCos=Math.cos(z.angle),ut.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ut.decay=z.decay,i.spot[S]=ut;let mt=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,mt.updateMatrices(z),z.castShadow&&F++),i.spotLightMatrix[S]=mt.matrix,z.castShadow){let yt=e.get(z);yt.shadowIntensity=mt.intensity,yt.shadowBias=mt.bias,yt.shadowNormalBias=mt.normalBias,yt.shadowRadius=mt.radius,yt.shadowMapSize=mt.mapSize,i.spotShadow[S]=yt,i.spotShadowMap[S]=$,m++}S++}else if(z.isRectAreaLight){let ut=t.get(z);ut.color.copy(W).multiplyScalar(st),ut.halfWidth.set(z.width*.5,0,0),ut.halfHeight.set(0,z.height*.5,0),i.rectArea[T]=ut,T++}else if(z.isPointLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),ut.distance=z.distance,ut.decay=z.decay,z.castShadow){let mt=z.shadow,yt=e.get(z);yt.shadowIntensity=mt.intensity,yt.shadowBias=mt.bias,yt.shadowNormalBias=mt.normalBias,yt.shadowRadius=mt.radius,yt.shadowMapSize=mt.mapSize,yt.shadowCameraNear=mt.camera.near,yt.shadowCameraFar=mt.camera.far,i.pointShadow[u]=yt,i.pointShadowMap[u]=$,i.pointShadowMatrix[u]=z.shadow.matrix,M++}i.point[u]=ut,u++}else if(z.isHemisphereLight){let ut=t.get(z);ut.skyColor.copy(z.color).multiplyScalar(st),ut.groundColor.copy(z.groundColor).multiplyScalar(st),i.hemi[b]=ut,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.sunLength!==p||C.directionalLength!==x||C.pointLength!==u||C.spotLength!==S||C.rectAreaLength!==T||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==m||C.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=x,i.spot.length=S,i.rectArea.length=T,i.point.length=u,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+A-F,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=F,C.sunLength=p,C.directionalLength=x,C.pointLength=u,C.spotLength=S,C.rectAreaLength=T,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=m,C.numSpotMaps=A,i.version=ix++)}function l(c,h){let d=0,f=0,p=0,g=0,v=0,x=0,u=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let b=c[S];if(b.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(u),d++}else if(b.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),f++}else if(b.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(u),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),g++}else if(b.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(u),a.identity(),r.copy(b.matrixWorld),r.premultiply(u),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(u),p++}else if(b.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(u),x++}}}return{setup:o,setupView:l,state:i}}function O4(n){let t=new rx(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ax(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new O4(n),t.set(s,[o])):r>=a.length?(o=new O4(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`,cx=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],ux=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],B4=new rn,_l=new it,H0=new it;function hx(n,t,e){let i=new Gr,s=new ye,r=new ye,a=new bn,o=new Vc,l=new Gc,c={},h=e.maxTextureSize,d={[cs]:Di,[Di]:cs,[On]:On},f=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:ox,fragmentShader:lx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new si;g.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Mn(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let u=this.type;this.render=function(M,m,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===Rd&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);let F=n.getRenderTarget(),C=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),X=n.state;X.setBlending(ha),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=u!==this.type;z&&m.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(st=>st.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,st=M.length;W<st;W++){let Q=M[W],$=Q.shadow;if($===void 0){ke("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ut=$.getFrameExtents();s.multiply(ut),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,$.mapSize.y=r.y));let mt=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=mt,$.map===null||z===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ro){if(Q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new os(s.x,s.y,{format:jr,type:fs,minFilter:Un,magFilter:Un,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new br(s.x,s.y,hs),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=er,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Fn,$.map.depthTexture.magFilter=Fn}else Q.isPointLight?($.map=new bl(s.x),$.map.depthTexture=new Jo(s.x,zs)):($.map=new os(s.x,s.y),$.map.depthTexture=new br(s.x,s.y,zs)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=er,this.type===ua?($.map.depthTexture.compareFunction=mt?P0:C0,$.map.depthTexture.minFilter=Un,$.map.depthTexture.magFilter=Un):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Fn,$.map.depthTexture.magFilter=Fn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let yt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,A);let Rt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:A.layers;for(let Gt=0;Gt<yt;Gt++){let Se=$.getCamera(Gt);if(Q.isPointLight){let _t=$.camera,Ht=$.matrix,Yt=Q.distance||_t.far;Yt!==_t.far&&(_t.far=Yt,_t.updateProjectionMatrix()),_l.setFromMatrixPosition(Q.matrixWorld),_t.position.copy(_l),H0.copy(_t.position),H0.add(cx[Gt]),_t.up.copy(ux[Gt]),_t.lookAt(H0),_t.updateMatrixWorld(),Ht.makeTranslation(-_l.x,-_l.y,-_l.z),B4.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),$._frustum.setFromProjectionMatrix(B4,_t.coordinateSystem,_t.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Gt),n.clear();else{Gt===0&&(n.setRenderTarget($.map),n.clear());let _t=$.getViewport(Gt);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),X.viewport(a)}i=$.getFrustum(Gt),b(m,A,Se,Q,Rt,this.type)}$.isPointLightShadow!==!0&&this.type===ro&&S($,A),$.needsUpdate=!1}u=this.type,x.needsUpdate=!1,n.setRenderTarget(F,C,q)};function S(M,m){let A=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new os(s.x,s.y,{format:jr,type:fs}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,A,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,A,p,v,null)}function T(M,m,A,F){let C=null,q=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(q!==void 0)C=q;else if(C=A.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let X=C.uuid,z=m.uuid,W=c[X];W===void 0&&(W={},c[X]=W);let st=W[z];st===void 0&&(st=C.clone(),W[z]=st,m.addEventListener("dispose",w)),C=st}if(C.visible=m.visible,C.wireframe=m.wireframe,F===ro?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,A.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let X=n.properties.get(C);X.light=A}return C}function b(M,m,A,F,C,q){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&q===ro)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let W=t.update(M),st=M.material;if(Array.isArray(st)){let Q=W.groups;for(let $=0,ut=Q.length;$<ut;$++){let mt=Q[$],yt=st[mt.materialIndex];if(yt&&yt.visible){let Rt=T(M,yt,F,q);M.onBeforeShadow(n,M,m,A,W,Rt,mt),n.renderBufferDirect(A,null,W,Rt,M,mt),M.onAfterShadow(n,M,m,A,W,Rt,mt)}}}else if(st.visible){let Q=T(M,st,F,q);M.onBeforeShadow(n,M,m,A,W,Q,null),n.renderBufferDirect(A,null,W,Q,M,null),M.onAfterShadow(n,M,m,A,W,Q,null)}}let z=M.children;for(let W=0,st=z.length;W<st;W++)b(z[W],m,A,F,C,q)}function w(M){M.target.removeEventListener("dispose",w);for(let A in c){let F=c[A],C=M.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function fx(n,t){function e(){let P=!1,Y=new bn,J=null,ft=new bn(0,0,0,0);return{setMask:function(tt){J!==tt&&!P&&(n.colorMask(tt,tt,tt,tt),J=tt)},setLocked:function(tt){P=tt},setClear:function(tt,lt,wt,at,Z){Z===!0&&(tt*=at,lt*=at,wt*=at),Y.set(tt,lt,wt,at),ft.equals(Y)===!1&&(n.clearColor(tt,lt,wt,at),ft.copy(Y))},reset:function(){P=!1,J=null,ft.set(-1,0,0,0)}}}function i(){let P=!1,Y=!1,J=null,ft=null,tt=null;return{setReversed:function(lt){if(Y!==lt){let wt=t.get("EXT_clip_control");lt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),Y=lt;let at=tt;tt=null,this.setClear(at)}},getReversed:function(){return Y},setTest:function(lt){lt?Kt(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(lt){J!==lt&&!P&&(n.depthMask(lt),J=lt)},setFunc:function(lt){if(Y&&(lt=l4[lt]),ft!==lt){switch(lt){case wc:n.depthFunc(n.NEVER);break;case Tc:n.depthFunc(n.ALWAYS);break;case Rc:n.depthFunc(n.LESS);break;case Xa:n.depthFunc(n.LEQUAL);break;case Cc:n.depthFunc(n.EQUAL);break;case Pc:n.depthFunc(n.GEQUAL);break;case Ic:n.depthFunc(n.GREATER);break;case Lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=lt}},setLocked:function(lt){P=lt},setClear:function(lt){tt!==lt&&(tt=lt,Y&&(lt=1-lt),n.clearDepth(lt))},reset:function(){P=!1,J=null,ft=null,tt=null,Y=!1}}}function s(){let P=!1,Y=null,J=null,ft=null,tt=null,lt=null,wt=null,at=null,Z=null;return{setTest:function(St){P||(St?Kt(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(St){Y!==St&&!P&&(n.stencilMask(St),Y=St)},setFunc:function(St,At,Vt){(J!==St||ft!==At||tt!==Vt)&&(n.stencilFunc(St,At,Vt),J=St,ft=At,tt=Vt)},setOp:function(St,At,Vt){(lt!==St||wt!==At||at!==Vt)&&(n.stencilOp(St,At,Vt),lt=St,wt=At,at=Vt)},setLocked:function(St){P=St},setClear:function(St){Z!==St&&(n.clearStencil(St),Z=St)},reset:function(){P=!1,Y=null,J=null,ft=null,tt=null,lt=null,wt=null,at=null,Z=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},p=new WeakMap,g=[],v=null,x=!1,u=null,S=null,T=null,b=null,w=null,M=null,m=null,A=new Pe(0,0,0),F=0,C=!1,q=null,X=null,z=null,W=null,st=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ut=0,mt=n.getParameter(n.VERSION);mt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(mt)[1]),$=ut>=1):mt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),$=ut>=2);let yt=null,Rt={},Gt=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),_t=new bn().fromArray(Gt),Ht=new bn().fromArray(Se);function Yt(P,Y,J,ft){let tt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(P,lt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let wt=0;wt<J;wt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(Y+wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return lt}let de={};de[n.TEXTURE_2D]=Yt(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=Yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=Yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=Yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Kt(n.DEPTH_TEST),a.setFunc(Xa),ue(!1),Rn(c0),Kt(n.CULL_FACE),pe(ha);function Kt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Te(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ie(P,Y){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===Y&&f[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),f[n.DRAW_FRAMEBUFFER]=Y,f[n.READ_FRAMEBUFFER]=Y,!0):f[P]===Y?!1:(n.bindFramebuffer(P,Y),f[P]=Y,!0)}function Jt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function ee(P,Y){let J=g,ft=!1;if(P){J=p.get(Y),J===void 0&&(J=[],p.set(Y,J));let tt=P.textures;if(J.length!==tt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,wt=tt.length;lt<wt;lt++)J[lt]=n.COLOR_ATTACHMENT0+lt;J.length=tt.length,ft=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ft=!0);ft&&n.drawBuffers(J)}function Bt(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let re={[fa]:n.FUNC_ADD,[Pd]:n.FUNC_SUBTRACT,[Id]:n.FUNC_REVERSE_SUBTRACT};re[Ld]=n.MIN,re[Dd]=n.MAX;let we={[Nd]:n.ZERO,[Ud]:n.ONE,[kd]:n.SRC_COLOR,[f0]:n.SRC_ALPHA,[Vd]:n.SRC_ALPHA_SATURATE,[zd]:n.DST_COLOR,[Od]:n.DST_ALPHA,[Fd]:n.ONE_MINUS_SRC_COLOR,[d0]:n.ONE_MINUS_SRC_ALPHA,[Hd]:n.ONE_MINUS_DST_COLOR,[Bd]:n.ONE_MINUS_DST_ALPHA,[Gd]:n.CONSTANT_COLOR,[Wd]:n.ONE_MINUS_CONSTANT_COLOR,[Xd]:n.CONSTANT_ALPHA,[qd]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(P,Y,J,ft,tt,lt,wt,at,Z,St){if(P===ha){x===!0&&(Te(n.BLEND),x=!1);return}if(x===!1&&(Kt(n.BLEND),x=!0),P!==Cd){if(P!==u||St!==C){if((S!==fa||w!==fa)&&(n.blendEquation(n.FUNC_ADD),S=fa,w=fa),St)switch(P){case ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hl:n.blendFunc(n.ONE,n.ONE);break;case u0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case h0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case u0:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case h0:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}T=null,b=null,M=null,m=null,A.set(0,0,0),F=0,u=P,C=St}return}tt=tt||Y,lt=lt||J,wt=wt||ft,(Y!==S||tt!==w)&&(n.blendEquationSeparate(re[Y],re[tt]),S=Y,w=tt),(J!==T||ft!==b||lt!==M||wt!==m)&&(n.blendFuncSeparate(we[J],we[ft],we[lt],we[wt]),T=J,b=ft,M=lt,m=wt),(at.equals(A)===!1||Z!==F)&&(n.blendColor(at.r,at.g,at.b,Z),A.copy(at),F=Z),u=P,C=!1}function Ge(P,Y){P.side===On?Te(n.CULL_FACE):Kt(n.CULL_FACE);let J=P.side===Di;Y&&(J=!J),ue(J),P.blending===ao&&P.transparent===!1?pe(ha):pe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ft=P.stencilWrite;o.setTest(ft),ft&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),un(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Kt(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(P){q!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),q=P)}function Rn(P){P!==wd?(Kt(n.CULL_FACE),P!==X&&(P===c0?n.cullFace(n.BACK):P===Td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),X=P}function Zt(P){P!==z&&($&&n.lineWidth(P),z=P)}function un(P,Y,J){P?(Kt(n.POLYGON_OFFSET_FILL),(W!==Y||st!==J)&&(W=Y,st=J,a.getReversed()&&(Y=-Y,J=-J),n.polygonOffset(Y,J))):Te(n.POLYGON_OFFSET_FILL)}function Le(P){P?Kt(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function Dn(P){P===void 0&&(P=n.TEXTURE0+Q-1),yt!==P&&(n.activeTexture(P),yt=P)}function rt(P,Y,J){J===void 0&&(yt===null?J=n.TEXTURE0+Q-1:J=yt);let ft=Rt[J];ft===void 0&&(ft={type:void 0,texture:void 0},Rt[J]=ft),(ft.type!==P||ft.texture!==Y)&&(yt!==J&&(n.activeTexture(J),yt=J),n.bindTexture(P,Y||de[P]),ft.type=P,ft.texture=Y)}function gn(){let P=Rt[yt];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function hn(){try{n.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function _e(){try{n.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ft(){try{n.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function xn(){try{n.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function B(){try{n.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function I(){try{n.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function gt(){try{n.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Dt(){try{n.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Lt(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function zt(P,Y){d[P]!==Y&&(n.pixelStorei(P,Y),d[P]=Y)}function Xt(P){_t.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),_t.copy(P))}function Et(P){Ht.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Ht.copy(P))}function bt(P,Y){let J=c.get(Y);J===void 0&&(J=new WeakMap,c.set(Y,J));let ft=J.get(P);ft===void 0&&(ft=n.getUniformBlockIndex(Y,P.name),n.uniformBlockBinding(Y,ft,ft),J.set(P,ft))}function V(P,Y,J){let tt=c.get(Y).get(P);l[tt]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,tt,J),l[tt]=J)}function K(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},yt=null,Rt={},f={},l={},p=new WeakMap,g=[],v=null,x=!1,u=null,S=null,T=null,b=null,w=null,M=null,m=null,A=new Pe(0,0,0),F=0,C=!1,q=null,X=null,z=null,W=null,st=null,_t.set(0,0,n.canvas.width,n.canvas.height),Ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Kt,disable:Te,bindFramebuffer:Ie,getBoundFramebuffer:Jt,drawBuffers:ee,useProgram:Bt,setBlending:pe,setMaterial:Ge,setFlipSided:ue,setCullFace:Rn,setLineWidth:Zt,setPolygonOffset:un,setScissorTest:Le,activeTexture:Dn,bindTexture:rt,unbindTexture:gn,compressedTexImage2D:hn,compressedTexImage3D:_e,texImage2D:gt,texImage3D:Dt,pixelStorei:zt,getParameter:Lt,updateUBOMapping:bt,uniformBlockBinding:V,texStorage2D:B,texStorage3D:I,texSubImage2D:Ft,texSubImage3D:xn,compressedTexSubImage2D:ne,compressedTexSubImage3D:xe,scissor:Xt,viewport:Et,reset:K}}function dx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,d=new Set,f,p=new WeakMap,g=new Set,v=new FinalizationRegistry(B=>g.delete(B)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(B,I){return x?new OffscreenCanvas(B,I):Vo("canvas")}function S(B,I,gt){let Dt=1,Lt=xe(B);if((Lt.width>gt||Lt.height>gt)&&(Dt=gt/Math.max(Lt.width,Lt.height)),Dt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let zt=Math.floor(Dt*Lt.width),Xt=Math.floor(Dt*Lt.height);f===void 0&&(f=u(zt,Xt));let Et=I?u(zt,Xt):f;return Et.width=zt,Et.height=Xt,Et.getContext("2d").drawImage(B,0,0,zt,Xt),ke("WebGLRenderer: Texture has been resized from ("+Lt.width+"x"+Lt.height+") to ("+zt+"x"+Xt+")."),Et}else return"data"in B&&ke("WebGLRenderer: Image in DataTexture is too big ("+Lt.width+"x"+Lt.height+")."),B;return B}function T(B){return B.type===hs&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function b(B){n.generateMipmap(B)}function w(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(B,I,gt,Dt,Lt,zt=!1){if(B!==null){if(n[B]!==void 0)return n[B];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Xt;Dt&&(Xt=t.get("EXT_texture_norm16"),Xt||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=I;if(I===n.RED&&(gt===n.FLOAT&&(Et=n.R32F),gt===n.HALF_FLOAT&&(Et=n.R16F),gt===n.UNSIGNED_BYTE&&(Et=n.R8),gt===n.UNSIGNED_SHORT&&Xt&&(Et=Xt.R16_EXT),gt===n.SHORT&&Xt&&(Et=Xt.R16_SNORM_EXT)),I===n.RED_INTEGER&&(gt===n.UNSIGNED_BYTE&&(Et=n.R8UI),gt===n.UNSIGNED_SHORT&&(Et=n.R16UI),gt===n.UNSIGNED_INT&&(Et=n.R32UI),gt===n.BYTE&&(Et=n.R8I),gt===n.SHORT&&(Et=n.R16I),gt===n.INT&&(Et=n.R32I)),I===n.RG&&(gt===n.FLOAT&&(Et=n.RG32F),gt===n.HALF_FLOAT&&(Et=n.RG16F),gt===n.UNSIGNED_BYTE&&(Et=n.RG8),gt===n.UNSIGNED_SHORT&&Xt&&(Et=Xt.RG16_EXT),gt===n.SHORT&&Xt&&(Et=Xt.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(gt===n.UNSIGNED_BYTE&&(Et=n.RG8UI),gt===n.UNSIGNED_SHORT&&(Et=n.RG16UI),gt===n.UNSIGNED_INT&&(Et=n.RG32UI),gt===n.BYTE&&(Et=n.RG8I),gt===n.SHORT&&(Et=n.RG16I),gt===n.INT&&(Et=n.RG32I)),I===n.RGB_INTEGER&&(gt===n.UNSIGNED_BYTE&&(Et=n.RGB8UI),gt===n.UNSIGNED_SHORT&&(Et=n.RGB16UI),gt===n.UNSIGNED_INT&&(Et=n.RGB32UI),gt===n.BYTE&&(Et=n.RGB8I),gt===n.SHORT&&(Et=n.RGB16I),gt===n.INT&&(Et=n.RGB32I)),I===n.RGBA_INTEGER&&(gt===n.UNSIGNED_BYTE&&(Et=n.RGBA8UI),gt===n.UNSIGNED_SHORT&&(Et=n.RGBA16UI),gt===n.UNSIGNED_INT&&(Et=n.RGBA32UI),gt===n.BYTE&&(Et=n.RGBA8I),gt===n.SHORT&&(Et=n.RGBA16I),gt===n.INT&&(Et=n.RGBA32I)),I===n.RGB&&(gt===n.UNSIGNED_SHORT&&Xt&&(Et=Xt.RGB16_EXT),gt===n.SHORT&&Xt&&(Et=Xt.RGB16_SNORM_EXT),gt===n.UNSIGNED_INT_5_9_9_9_REV&&(Et=n.RGB9_E5),gt===n.UNSIGNED_INT_10F_11F_11F_REV&&(Et=n.R11F_G11F_B10F)),I===n.RGBA){let bt=zt?Ho:pn.getTransfer(Lt);gt===n.FLOAT&&(Et=n.RGBA32F),gt===n.HALF_FLOAT&&(Et=n.RGBA16F),gt===n.UNSIGNED_BYTE&&(Et=bt===Tn?n.SRGB8_ALPHA8:n.RGBA8),gt===n.UNSIGNED_SHORT&&Xt&&(Et=Xt.RGBA16_EXT),gt===n.SHORT&&Xt&&(Et=Xt.RGBA16_SNORM_EXT),gt===n.UNSIGNED_SHORT_4_4_4_4&&(Et=n.RGBA4),gt===n.UNSIGNED_SHORT_5_5_5_1&&(Et=n.RGB5_A1)}return(Et===n.R16F||Et===n.R32F||Et===n.RG16F||Et===n.RG32F||Et===n.RGBA16F||Et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function m(B,I){let gt;return B?I===null||I===zs||I===pa?gt=n.DEPTH24_STENCIL8:I===hs?gt=n.DEPTH32F_STENCIL8:I===oo&&(gt=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===zs||I===pa?gt=n.DEPTH_COMPONENT24:I===hs?gt=n.DEPTH_COMPONENT32F:I===oo&&(gt=n.DEPTH_COMPONENT16),gt}function A(B,I){return T(B)===!0||B.isFramebufferTexture&&B.minFilter!==Fn&&B.minFilter!==Un?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function F(B){let I=new WeakRef(B);i.get(B).__ref=I,g.add(I),v.register(B,I,I)}function C(B){let I=i.get(B).__ref;I!==void 0&&(g.delete(I),v.unregister(I))}function q(B){z(B.target)}function X(B){W(B.target)}function z(B){B.removeEventListener("dispose",q),C(B),Q(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&d.delete(B)}function W(B){B.removeEventListener("dispose",X),C(B),ut(B)}function st(){for(let B of g){let I=B.deref();I!==void 0&&(I.isRenderTarget===!0?W(I):z(I))}g.clear(),d.clear()}function Q(B){let I=i.get(B);if(I.__webglInit===void 0)return;let gt=B.source,Dt=p.get(gt);if(Dt){let Lt=Dt[I.__cacheKey];Lt.usedTimes--,Lt.usedTimes===0&&$(B),Object.keys(Dt).length===0&&p.delete(gt)}i.remove(B)}function $(B){let I=i.get(B);n.deleteTexture(I.__webglTexture);let gt=B.source,Dt=p.get(gt);delete Dt[I.__cacheKey],a.memory.textures--}function ut(B){let I=i.get(B);I.__depthDisposeCallback&&I.__depthDisposeCallback();let gt=B.depthTexture;if(gt&&gt.renderTarget===B&&z(gt),B.isWebGLCubeRenderTarget)for(let Lt=0;Lt<6;Lt++){if(Array.isArray(I.__webglFramebuffer[Lt]))for(let zt=0;zt<I.__webglFramebuffer[Lt].length;zt++)n.deleteFramebuffer(I.__webglFramebuffer[Lt][zt]);else n.deleteFramebuffer(I.__webglFramebuffer[Lt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Lt])}else{if(Array.isArray(I.__webglFramebuffer))for(let Lt=0;Lt<I.__webglFramebuffer.length;Lt++)n.deleteFramebuffer(I.__webglFramebuffer[Lt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Lt=0;Lt<I.__webglColorRenderbuffer.length;Lt++)I.__webglColorRenderbuffer[Lt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Lt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Dt=B.textures;for(let Lt=0,zt=Dt.length;Lt<zt;Lt++){let Xt=i.get(Dt[Lt]);Xt.__webglTexture&&(n.deleteTexture(Xt.__webglTexture),a.memory.textures--),i.remove(Dt[Lt])}i.remove(B)}let mt=0;function yt(){mt=0}function Rt(){return mt}function Gt(B){mt=B}function Se(){let B=mt;return B>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),mt+=1,B}function _t(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.mipmapsAutoUpdate),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function Ht(B,I){let gt=i.get(B);if(B.isVideoTexture&&xn(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&gt.__version!==B.version){let Dt=B.image;if(Dt===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Dt.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(gt,B,I);return}}else B.isExternalTexture&&(gt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,gt.__webglTexture,n.TEXTURE0+I)}function Yt(B,I){let gt=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&gt.__version!==B.version){pe(gt,B,I);return}else B.isExternalTexture&&(gt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,gt.__webglTexture,n.TEXTURE0+I)}function de(B,I){let gt=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&gt.__version!==B.version){pe(gt,B,I);return}e.bindTexture(n.TEXTURE_3D,gt.__webglTexture,n.TEXTURE0+I)}function Kt(B,I){let gt=i.get(B);if(B.version>0&&gt.__version!==B.version){Ge(gt,B,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture,n.TEXTURE0+I)}let Te={[Es]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[Dc]:n.MIRRORED_REPEAT},Ie={[Fn]:n.NEAREST,[iu]:n.NEAREST_MIPMAP_NEAREST,[M0]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Kd]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},Jt={[$d]:n.NEVER,[I0]:n.ALWAYS,[t4]:n.LESS,[C0]:n.LEQUAL,[e4]:n.EQUAL,[P0]:n.GEQUAL,[n4]:n.GREATER,[i4]:n.NOTEQUAL};function ee(B,I){let gt=I.magFilter,Dt=I.minFilter;if(I.type===hs&&I.format!==er&&I.format!==sr&&t.has("OES_texture_float_linear")===!1&&((gt!==Fn||Dt!==Fn&&Dt!==iu)&&Ss("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),gt=Fn,Dt=Dt!==Fn&&Dt!==Un&&I.mipmaps.length>0?iu:Fn),n.texParameteri(B,n.TEXTURE_WRAP_S,Te[I.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,Te[I.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,Te[I.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,Ie[gt]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,Ie[Dt]),I.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Jt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Fn||I.minFilter!==M0&&I.minFilter!==us||I.type===hs&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let Lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,Lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Bt(B,I){let gt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",q),F(I));let Dt=I.source,Lt=p.get(Dt);Lt===void 0&&(Lt={},p.set(Dt,Lt));let zt=_t(I);if(zt!==B.__cacheKey){Lt[zt]===void 0&&(Lt[zt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,gt=!0),Lt[zt].usedTimes++;let Xt=Lt[B.__cacheKey];Xt!==void 0&&(Lt[B.__cacheKey].usedTimes--,Xt.usedTimes===0&&$(I)),B.__cacheKey=zt,B.__webglTexture=Lt[zt].texture}return gt}function re(B,I,gt){return Math.floor(Math.floor(B/gt)/I)}function we(B,I,gt,Dt){let zt=B.updateRanges;if(zt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,gt,Dt,I.data);else{zt.sort((K,P)=>K.start-P.start);let Xt=0;for(let K=1;K<zt.length;K++){let P=zt[Xt],Y=zt[K],J=P.start+P.count,ft=re(Y.start,I.width,4),tt=re(P.start,I.width,4);Y.start<=J+1&&ft===tt&&re(Y.start+Y.count-1,I.width,4)===ft?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++Xt,zt[Xt]=Y)}zt.length=Xt+1;let Et=e.getParameter(n.UNPACK_ROW_LENGTH),bt=e.getParameter(n.UNPACK_SKIP_PIXELS),V=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let K=0,P=zt.length;K<P;K++){let Y=zt[K],J=Math.floor(Y.start/4),ft=Math.ceil(Y.count/4),tt=J%I.width,lt=Math.floor(J/I.width),wt=ft,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt),e.texSubImage2D(n.TEXTURE_2D,0,tt,lt,wt,at,gt,Dt,I.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,V)}}function pe(B,I,gt){let Dt=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Dt=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Dt=n.TEXTURE_3D);let Lt=Bt(B,I),zt=I.source;e.bindTexture(Dt,B.__webglTexture,n.TEXTURE0+gt);let Xt=i.get(zt);if(zt.version!==Xt.__version||Lt===!0){if(e.activeTexture(n.TEXTURE0+gt),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let at=pn.getPrimaries(pn.workingColorSpace),Z=I.colorSpace===Hs?null:pn.getPrimaries(I.colorSpace),St=I.colorSpace===Hs||at===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let bt=S(I.image,!1,s.maxTextureSize);bt=ne(I,bt);let V=r.convert(I.format,I.colorSpace),K=r.convert(I.type),P=M(I.internalFormat,V,K,I.normalized,I.colorSpace,I.isVideoTexture);ee(Dt,I);let Y,J=I.mipmaps,ft=I.isVideoTexture!==!0,tt=Xt.__version===void 0||Lt===!0,lt=zt.dataReady,wt=A(I,bt);if(I.isDepthTexture)P=m(I.format===sr,I.type),tt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,P,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,P,bt.width,bt.height,0,V,K,null));else if(I.isDataTexture)if(J.length>0){ft&&tt&&e.texStorage2D(n.TEXTURE_2D,wt,P,J[0].width,J[0].height);for(let at=0,Z=J.length;at<Z;at++)Y=J[at],ft?lt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,V,K,Y.data):e.texImage2D(n.TEXTURE_2D,at,P,Y.width,Y.height,0,V,K,Y.data);I.generateMipmaps=!1}else ft?(tt&&e.texStorage2D(n.TEXTURE_2D,wt,P,bt.width,bt.height),lt&&we(I,bt,V,K)):e.texImage2D(n.TEXTURE_2D,0,P,bt.width,bt.height,0,V,K,bt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){ft&&tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,P,J[0].width,J[0].height,bt.depth);for(let at=0,Z=J.length;at<Z;at++)if(Y=J[at],I.format!==ds)if(V!==null)if(ft){if(lt)if(I.layerUpdates.size>0){let St=B0(Y.width,Y.height,I.format,I.type);for(let At of I.layerUpdates){let Vt=Y.data.subarray(At*St/Y.data.BYTES_PER_ELEMENT,(At+1)*St/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,At,Y.width,Y.height,1,V,Vt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,bt.depth,V,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,P,Y.width,Y.height,bt.depth,0,Y.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,bt.depth,V,K,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,P,Y.width,Y.height,bt.depth,0,V,K,Y.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{ft&&tt&&e.texStorage2D(n.TEXTURE_2D,wt,P,J[0].width,J[0].height);for(let at=0,Z=J.length;at<Z;at++)Y=J[at],I.format!==ds?V!==null?ft?lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,V,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,at,P,Y.width,Y.height,0,Y.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?lt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,V,K,Y.data):e.texImage2D(n.TEXTURE_2D,at,P,Y.width,Y.height,0,V,K,Y.data)}else if(I.isDataArrayTexture)if(ft){if(tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,P,bt.width,bt.height,bt.depth),lt)if(I.layerUpdates.size>0){let at=B0(bt.width,bt.height,I.format,I.type);for(let Z of I.layerUpdates){let St=bt.data.subarray(Z*at/bt.data.BYTES_PER_ELEMENT,(Z+1)*at/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,bt.width,bt.height,1,V,K,St)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,V,K,bt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,bt.width,bt.height,bt.depth,0,V,K,bt.data);else if(I.isData3DTexture)ft?(tt&&e.texStorage3D(n.TEXTURE_3D,wt,P,bt.width,bt.height,bt.depth),lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,V,K,bt.data)):e.texImage3D(n.TEXTURE_3D,0,P,bt.width,bt.height,bt.depth,0,V,K,bt.data);else if(I.isFramebufferTexture){if(tt)if(ft)e.texStorage2D(n.TEXTURE_2D,wt,P,bt.width,bt.height);else{let at=bt.width,Z=bt.height;for(let St=0;St<wt;St++)e.texImage2D(n.TEXTURE_2D,St,P,at,Z,0,V,K,null),at>>=1,Z>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),bt.hasAttribute("drawable")||bt.setAttribute("drawable",""),bt.parentNode!==at){at.appendChild(bt),d.add(I),at.onpaint=Vt=>{let jt=Vt.changedElements;for(let De of d)jt.includes(De.image)&&(De.needsUpdate=!0)},at.requestPaint();return}let Z;try{Z=at.getElementImageDefaultSize(bt)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;at.requestPaint();return}let St=Math.ceil(Z.width),At=Math.ceil(Z.height);if(St===0||At===0)return;(tt||B.__width!==St||B.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,St,At,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=St,B.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,bt,{width:St,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(J.length>0){if(ft&&tt){let at=xe(J[0]);e.texStorage2D(n.TEXTURE_2D,wt,P,at.width,at.height)}for(let at=0,Z=J.length;at<Z;at++)Y=J[at],ft?lt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,V,K,Y):e.texImage2D(n.TEXTURE_2D,at,P,V,K,Y);I.generateMipmaps=!1}else if(ft){if(tt){let at=xe(bt);e.texStorage2D(n.TEXTURE_2D,wt,P,at.width,at.height)}lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,V,K,bt)}else e.texImage2D(n.TEXTURE_2D,0,P,V,K,bt);T(I)&&I.mipmapsAutoUpdate===!0&&b(Dt),Xt.__version=zt.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function Ge(B,I,gt){if(I.image.length!==6)return;let Dt=Bt(B,I),Lt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+gt);let zt=i.get(Lt);if(Lt.version!==zt.__version||Dt===!0){e.activeTexture(n.TEXTURE0+gt);let Xt=pn.getPrimaries(pn.workingColorSpace),Et=I.colorSpace===Hs?null:pn.getPrimaries(I.colorSpace),bt=I.colorSpace===Hs||Xt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let V=I.isCompressedTexture||I.image[0].isCompressedTexture,K=I.image[0]&&I.image[0].isDataTexture,P=[];for(let At=0;At<6;At++)!V&&!K?P[At]=S(I.image[At],!0,s.maxCubemapSize):P[At]=K?I.image[At].image:I.image[At],P[At]=ne(I,P[At]);let Y=P[0],J=r.convert(I.format,I.colorSpace),ft=r.convert(I.type),tt=M(I.internalFormat,J,ft,I.normalized,I.colorSpace),lt=I.isVideoTexture!==!0,wt=zt.__version===void 0||Dt===!0,at=Lt.dataReady,Z=A(I,Y);ee(n.TEXTURE_CUBE_MAP,I);let St;if(I.isDepthTexture){if(tt=m(I.format===sr,I.type),wt)if(lt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,tt,Y.width,Y.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,tt,Y.width,Y.height,0,J,ft,null)}else if(V){lt&&wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Z,tt,Y.width,Y.height);for(let At=0;At<6;At++){St=P[At].mipmaps;for(let Vt=0;Vt<St.length;Vt++){let jt=St[Vt];I.format!==ds?J!==null?lt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt,0,0,jt.width,jt.height,J,jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt,tt,jt.width,jt.height,0,jt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt,0,0,jt.width,jt.height,J,ft,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt,tt,jt.width,jt.height,0,J,ft,jt.data)}}}else{if(St=I.mipmaps,lt&&wt){St.length>0&&Z++;let At=xe(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Z,tt,At.width,At.height)}for(let At=0;At<6;At++)if(K){lt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,P[At].width,P[At].height,J,ft,P[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,tt,P[At].width,P[At].height,0,J,ft,P[At].data);for(let Vt=0;Vt<St.length;Vt++){let De=St[Vt].image[At].image;lt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt+1,0,0,De.width,De.height,J,ft,De.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt+1,tt,De.width,De.height,0,J,ft,De.data)}}else{lt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,J,ft,P[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,tt,J,ft,P[At]);for(let Vt=0;Vt<St.length;Vt++){let jt=St[Vt];lt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt+1,0,0,J,ft,jt.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt+1,tt,J,ft,jt.image[At])}}}T(I)&&I.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),zt.__version=Lt.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function ue(B,I,gt,Dt,Lt,zt){let Xt=r.convert(gt.format,gt.colorSpace),Et=r.convert(gt.type),bt=M(gt.internalFormat,Xt,Et,gt.normalized,gt.colorSpace),V=i.get(I),K=i.get(gt);if(K.__renderTarget=I,!V.__hasExternalTextures){let P=Math.max(1,I.width>>zt),Y=Math.max(1,I.height>>zt);Lt===n.TEXTURE_3D||Lt===n.TEXTURE_2D_ARRAY?e.texImage3D(Lt,zt,bt,P,Y,I.depth,0,Xt,Et,null):e.texImage2D(Lt,zt,bt,P,Y,0,Xt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Ft(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,Lt,K.__webglTexture,0,_e(I)):(Lt===n.TEXTURE_2D||Lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Dt,Lt,K.__webglTexture,zt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rn(B,I,gt){if(n.bindRenderbuffer(n.RENDERBUFFER,B),I.depthBuffer){let Dt=I.depthTexture,Lt=Dt&&Dt.isDepthTexture?Dt.type:null,zt=m(I.stencilBuffer,Lt),Xt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ft(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(I),zt,I.width,I.height):gt?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(I),zt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,zt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Xt,n.RENDERBUFFER,B)}else{let Dt=I.textures;for(let Lt=0;Lt<Dt.length;Lt++){let zt=Dt[Lt],Xt=r.convert(zt.format,zt.colorSpace),Et=r.convert(zt.type),bt=M(zt.internalFormat,Xt,Et,zt.normalized,zt.colorSpace);Ft(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(I),bt,I.width,I.height):gt?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(I),bt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,bt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(B,I,gt){let Dt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Lt=i.get(I.depthTexture);Lt.__renderTarget=I;let zt=Dt?I.depthTexture.image[0]:I.depthTexture.image;(!Lt.__webglTexture||zt.width!==I.width||zt.height!==I.height)&&(zt.width=I.width,zt.height=I.height,I.depthTexture.needsUpdate=!0),Dt?Kt(I.depthTexture,0):Ht(I.depthTexture,0);let Xt=Lt.__webglTexture,Et=_e(I),bt=Dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+gt:n.TEXTURE_2D,V=I.depthTexture.format===sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===er)Ft(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,bt,Xt,0,Et):n.framebufferTexture2D(n.FRAMEBUFFER,V,bt,Xt,0);else if(I.depthTexture.format===sr)Ft(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,bt,Xt,0,Et):n.framebufferTexture2D(n.FRAMEBUFFER,V,bt,Xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(B){let I=i.get(B),gt=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let Dt=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Dt){let Lt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Dt.removeEventListener("dispose",Lt)};Dt.addEventListener("dispose",Lt),I.__depthDisposeCallback=Lt}I.__boundDepthTexture=Dt}if(B.depthTexture&&!I.__autoAllocateDepthBuffer)if(gt)for(let Dt=0;Dt<6;Dt++)Zt(I.__webglFramebuffer[Dt],B,Dt);else B.texture.mipmaps.length>0?Zt(I.__webglFramebuffer[0],B,0):Zt(I.__webglFramebuffer,B,0);else if(gt){I.__webglDepthbuffer=[];for(let Dt=0;Dt<6;Dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Dt]),I.__webglDepthbuffer[Dt]===void 0)I.__webglDepthbuffer[Dt]=n.createRenderbuffer(),Rn(I.__webglDepthbuffer[Dt],B,!1);else{let Lt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=I.__webglDepthbuffer[Dt];n.bindRenderbuffer(n.RENDERBUFFER,zt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,zt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Rn(I.__webglDepthbuffer,B,!1);else{let Lt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,zt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,zt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(B,I,gt){let Dt=i.get(B);I!==void 0&&ue(Dt.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),gt!==void 0&&un(B)}function Dn(B){let I=B.texture,gt=i.get(B),Dt=i.get(I);B.addEventListener("dispose",X),F(B);let Lt=B.textures,zt=B.isWebGLCubeRenderTarget===!0,Xt=Lt.length>1;if(Xt||(Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture()),Dt.__version=I.version,a.memory.textures++),zt){gt.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(I.mipmaps.length>0){gt.__webglFramebuffer[Et]=[];for(let bt=0;bt<I.mipmaps.length;bt++)gt.__webglFramebuffer[Et][bt]=n.createFramebuffer()}else gt.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(I.mipmaps.length>0){gt.__webglFramebuffer=[];for(let Et=0;Et<I.mipmaps.length;Et++)gt.__webglFramebuffer[Et]=n.createFramebuffer()}else gt.__webglFramebuffer=n.createFramebuffer();if(Xt)for(let Et=0,bt=Lt.length;Et<bt;Et++){let V=i.get(Lt[Et]);V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&Ft(B)===!1){gt.__webglMultisampledFramebuffer=n.createFramebuffer(),gt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer);for(let Et=0;Et<Lt.length;Et++){let bt=Lt[Et];gt.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,gt.__webglColorRenderbuffer[Et]);let V=r.convert(bt.format,bt.colorSpace),K=r.convert(bt.type),P=M(bt.internalFormat,V,K,bt.normalized,bt.colorSpace,B.isXRRenderTarget===!0),Y=_e(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,P,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,gt.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(gt.__webglDepthRenderbuffer=n.createRenderbuffer(),Rn(gt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(zt){e.bindTexture(n.TEXTURE_CUBE_MAP,Dt.__webglTexture),ee(n.TEXTURE_CUBE_MAP,I);for(let Et=0;Et<6;Et++)if(I.mipmaps.length>0)for(let bt=0;bt<I.mipmaps.length;bt++)ue(gt.__webglFramebuffer[Et][bt],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,bt);else ue(gt.__webglFramebuffer[Et],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);T(I)?b(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Xt){for(let Et=0,bt=Lt.length;Et<bt;Et++){let V=Lt[Et],K=i.get(V),P=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(P=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,K.__webglTexture),ee(P,V),ue(gt.__webglFramebuffer,B,V,n.COLOR_ATTACHMENT0+Et,P,0),T(V)&&b(P)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Et=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,Dt.__webglTexture),ee(Et,I),I.mipmaps.length>0)for(let bt=0;bt<I.mipmaps.length;bt++)ue(gt.__webglFramebuffer[bt],B,I,n.COLOR_ATTACHMENT0,Et,bt);else ue(gt.__webglFramebuffer,B,I,n.COLOR_ATTACHMENT0,Et,0);T(I)?b(Et):I.mipmaps.length>0&&n.texParameteri(Et,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&un(B)}function rt(B){let I=B.textures;for(let gt=0,Dt=I.length;gt<Dt;gt++){let Lt=I[gt];if(T(Lt)&&Lt.mipmapsAutoUpdate===!0){let zt=w(B),Xt=i.get(Lt).__webglTexture;e.bindTexture(zt,Xt),b(zt),e.unbindTexture()}}}let gn=[];function hn(B){if(B.samples>0){if(Ft(B)===!1){let I=B.textures,gt=B.width,Dt=B.height,Lt=n.COLOR_BUFFER_BIT,zt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xt=i.get(B),Et=I.length>1;if(Et)for(let V=0;V<I.length;V++)e.bindFramebuffer(n.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let V=0;V<I.length;V++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Lt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Lt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Xt.__webglColorRenderbuffer[V]);let K=i.get(I[V]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,gt,Dt,0,0,gt,Dt,Lt,n.NEAREST),l===!0&&(gn.length=0,gn.push(n.COLOR_ATTACHMENT0+V),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&gn.push(zt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let V=0;V<I.length;V++){e.bindFramebuffer(n.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,Xt.__webglColorRenderbuffer[V]);let K=i.get(I[V]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,K,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let I=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function _e(B){return Math.min(s.maxSamples,B.samples)}function Ft(B){let I=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function xn(B){let I=a.render.frame;h.get(B)!==I&&(h.set(B,I),B.update())}function ne(B,I){let gt=B.colorSpace,Dt=B.format,Lt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||gt!==zo&&gt!==Hs&&(pn.getTransfer(gt)===Tn?(Dt!==ds||Lt!==Ji)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",gt)),I}function xe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=yt,this.getTextureUnits=Rt,this.setTextureUnits=Gt,this.setTexture2D=Ht,this.setTexture2DArray=Yt,this.setTexture3D=de,this.setTextureCube=Kt,this.rebindTextures=Le,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ft,this.dispose=st}function px(n,t){function e(i,s=Hs){let r,a=pn.getTransfer(s);if(i===Ji)return n.UNSIGNED_BYTE;if(i===ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===au)return n.UNSIGNED_SHORT_5_5_5_1;if(i===E0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===w0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===b0)return n.BYTE;if(i===S0)return n.SHORT;if(i===oo)return n.UNSIGNED_SHORT;if(i===su)return n.INT;if(i===zs)return n.UNSIGNED_INT;if(i===hs)return n.FLOAT;if(i===fs)return n.HALF_FLOAT;if(i===T0)return n.ALPHA;if(i===R0)return n.RGB;if(i===ds)return n.RGBA;if(i===er)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===lo)return n.RED;if(i===ou)return n.RED_INTEGER;if(i===jr)return n.RG;if(i===lu)return n.RG_INTEGER;if(i===cu)return n.RGBA_INTEGER;if(i===pl||i===ml||i===gl||i===xl)if(a===Tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uu||i===hu||i===fu||i===du)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===du)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pu||i===mu||i===gu||i===xu||i===yu||i===yl||i===vu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pu||i===mu)return a===Tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xu)return r.COMPRESSED_R11_EAC;if(i===yu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===yl)return r.COMPRESSED_RG11_EAC;if(i===vu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Au||i===_u||i===Mu||i===bu||i===Su||i===Eu||i===wu||i===Tu||i===Ru||i===Cu||i===Pu||i===Iu||i===Lu||i===Du)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Au)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_u)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Su)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ru)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Iu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nu||i===Uu||i===ku)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Nu)return a===Tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ku)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fu||i===Ou||i===vl||i===Bu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,K0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ei({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mn(new Sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},j0=class extends Os{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",x=new K0,u={},S=e.getContextAttributes(),T=null,b=null,w=[],M=[],m=new ye,A=null,F=null,C=new hi;C.viewport=new bn;let q=new hi;q.viewport=new bn;let X=[C,q],z=new nu,W=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_t){let Ht=w[_t];return Ht===void 0&&(Ht=new Ja,w[_t]=Ht),Ht.getTargetRaySpace()},this.getControllerGrip=function(_t){let Ht=w[_t];return Ht===void 0&&(Ht=new Ja,w[_t]=Ht),Ht.getGripSpace()},this.getHand=function(_t){let Ht=w[_t];return Ht===void 0&&(Ht=new Ja,w[_t]=Ht),Ht.getHandSpace()};function Q(_t){let Ht=M.indexOf(_t.inputSource);if(Ht===-1)return;let Yt=w[Ht];Yt!==void 0&&(Yt.update(_t.inputSource,_t.frame,c||a),Yt.dispatchEvent({type:_t.type,data:_t.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ut);for(let _t=0;_t<w.length;_t++){let Ht=M[_t];Ht!==null&&(M[_t]=null,w[_t].disconnect(Ht))}W=null,st=null,x.reset();for(let _t in u)delete u[_t];if(t.setRenderTarget(T),p=null,f=null,d=null,s=null,b=null,Se.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(m.width,m.height,!1),F!==null){let _t=F.camera;_t.fov=F.fov,_t.zoom=F.zoom,_t.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_t){r=_t,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_t){o=_t,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(_t){c=_t},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(_t){if(s=_t,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Yt=null,de=null,Kt=null;S.depth&&(Kt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Yt=S.stencil?sr:er,de=S.stencil?pa:zs);let Te={colorFormat:e.RGBA8,depthFormat:Kt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new os(f.textureWidth,f.textureHeight,{format:ds,type:Ji,depthTexture:new br(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Yt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Yt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Yt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new os(p.framebufferWidth,p.framebufferHeight,{format:ds,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ut(_t){for(let Ht=0;Ht<_t.removed.length;Ht++){let Yt=_t.removed[Ht],de=M.indexOf(Yt);de>=0&&(M[de]=null,w[de].disconnect(Yt))}for(let Ht=0;Ht<_t.added.length;Ht++){let Yt=_t.added[Ht],de=M.indexOf(Yt);if(de===-1){for(let Te=0;Te<w.length;Te++)if(Te>=M.length){M.push(Yt),de=Te;break}else if(M[Te]===null){M[Te]=Yt,de=Te;break}if(de===-1)break}let Kt=w[de];Kt&&Kt.connect(Yt)}}function mt(_t,Ht){Ht===null?_t.matrixWorld.copy(_t.matrix):_t.matrixWorld.multiplyMatrices(Ht.matrixWorld,_t.matrix),_t.matrixWorldInverse.copy(_t.matrixWorld).invert()}this.updateCamera=function(_t){if(s===null)return;let Ht=_t.near,Yt=_t.far;x.texture!==null&&(x.depthNear>0&&(Ht=x.depthNear),x.depthFar>0&&(Yt=x.depthFar)),z.near=q.near=C.near=Ht,z.far=q.far=C.far=Yt,(W!==z.near||st!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,st=z.far),z.layers.mask=_t.layers.mask|6,C.layers.mask=z.layers.mask&-5,q.layers.mask=z.layers.mask&-3;let de=_t.parent,Kt=z.cameras;mt(z,de);for(let Te=0;Te<Kt.length;Te++)mt(Kt[Te],de);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&_t.isPerspectiveCamera&&(F={camera:_t,fov:_t.fov,zoom:_t.zoom}),yt(_t,z,de)};function yt(_t,Ht,Yt){Yt===null?_t.matrix.copy(Ht.matrixWorld):(_t.matrix.copy(Yt.matrixWorld),_t.matrix.invert(),_t.matrix.multiply(Ht.matrixWorld)),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.updateMatrixWorld(!0),_t.projectionMatrix.copy(Ht.projectionMatrix),_t.projectionMatrixInverse.copy(Ht.projectionMatrixInverse),_t.isPerspectiveCamera&&(_t.fov=Za*2*Math.atan(1/_t.projectionMatrix.elements[5]),_t.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(_t){l=_t,f!==null&&(f.fixedFoveation=_t),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=_t)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(_t){return u[_t]};let Rt=null;function Gt(_t,Ht){if(h=Ht.getViewerPose(c||a),g=Ht,h!==null){let Yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let de=!1;Yt.length!==z.cameras.length&&(z.cameras.length=0,de=!0);for(let Jt=0;Jt<Yt.length;Jt++){let ee=Yt[Jt],Bt=null;if(p!==null)Bt=p.getViewport(ee);else{let we=d.getViewSubImage(f,ee);Bt=we.viewport,Jt===0&&(t.setRenderTargetTextures(b,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(b))}let re=X[Jt];re===void 0&&(re=new hi,re.layers.enable(Jt),re.viewport=new bn,X[Jt]=re),re.matrix.fromArray(ee.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ee.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Jt===0&&(z.matrix.copy(re.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),de===!0&&z.cameras.push(re)}let Kt=s.enabledFeatures;if(Kt&&Kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Jt=d.getDepthInformation(Yt[0]);Jt&&Jt.isValid&&Jt.texture&&x.init(Jt,s.renderState)}if(Kt&&Kt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Jt=0;Jt<Yt.length;Jt++){let ee=Yt[Jt].camera;if(ee){let Bt=u[ee];Bt||(Bt=new Qo,u[ee]=Bt);let re=d.getCameraImage(ee);Bt.sourceTexture=re}}}}for(let Yt=0;Yt<w.length;Yt++){let de=M[Yt],Kt=w[Yt];de!==null&&Kt!==void 0&&Kt.update(de,Ht,c||a)}Rt&&Rt(_t,Ht),Ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ht}),g=null}let Se=new z4;Se.setAnimationLoop(Gt),this.setAnimationLoop=function(_t){Rt=_t},this.dispose=function(){}}},xx=new rn,j4=new Ye;j4.set(-1,0,0,0,1,0,0,0,1);function yx(n,t){function e(x,u){x.matrixAutoUpdate===!0&&x.updateMatrix(),u.value.copy(x.matrix)}function i(x,u){u.color.getRGB(x.fogColor.value,k0(n)),u.isFog?(x.fogNear.value=u.near,x.fogFar.value=u.far):u.isFogExp2&&(x.fogDensity.value=u.density)}function s(x,u,S,T,b){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(x,u):u.isMeshLambertMaterial?(r(x,u),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(x,u),d(x,u)):u.isMeshPhongMaterial?(r(x,u),h(x,u),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(x,u),f(x,u),u.isMeshPhysicalMaterial&&p(x,u,b)):u.isMeshMatcapMaterial?(r(x,u),g(x,u)):u.isMeshDepthMaterial?r(x,u):u.isMeshDistanceMaterial?(r(x,u),v(x,u)):u.isMeshNormalMaterial?r(x,u):u.isLineBasicMaterial?(a(x,u),u.isLineDashedMaterial&&o(x,u)):u.isPointsMaterial?l(x,u,S,T):u.isSpriteMaterial?c(x,u):u.isShadowMaterial?(x.color.value.copy(u.color),x.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(x,u){x.opacity.value=u.opacity,u.color&&x.diffuse.value.copy(u.color),u.emissive&&x.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(x.map.value=u.map,e(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.bumpMap&&(x.bumpMap.value=u.bumpMap,e(u.bumpMap,x.bumpMapTransform),x.bumpScale.value=u.bumpScale,u.side===Di&&(x.bumpScale.value*=-1)),u.normalMap&&(x.normalMap.value=u.normalMap,e(u.normalMap,x.normalMapTransform),x.normalScale.value.copy(u.normalScale),u.side===Di&&x.normalScale.value.negate()),u.displacementMap&&(x.displacementMap.value=u.displacementMap,e(u.displacementMap,x.displacementMapTransform),x.displacementScale.value=u.displacementScale,x.displacementBias.value=u.displacementBias),u.emissiveMap&&(x.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,x.emissiveMapTransform)),u.specularMap&&(x.specularMap.value=u.specularMap,e(u.specularMap,x.specularMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest);let S=t.get(u),T=S.envMap,b=S.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(j4),x.reflectivity.value=u.reflectivity,x.ior.value=u.ior,x.refractionRatio.value=u.refractionRatio),u.lightMap&&(x.lightMap.value=u.lightMap,x.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,x.lightMapTransform)),u.aoMap&&(x.aoMap.value=u.aoMap,x.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,x.aoMapTransform))}function a(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,u.map&&(x.map.value=u.map,e(u.map,x.mapTransform))}function o(x,u){x.dashSize.value=u.dashSize,x.totalSize.value=u.dashSize+u.gapSize,x.scale.value=u.scale}function l(x,u,S,T){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.size.value=u.size*S,x.scale.value=T*.5,u.map&&(x.map.value=u.map,e(u.map,x.uvTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function c(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.rotation.value=u.rotation,u.map&&(x.map.value=u.map,e(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function h(x,u){x.specular.value.copy(u.specular),x.shininess.value=Math.max(u.shininess,1e-4)}function d(x,u){u.gradientMap&&(x.gradientMap.value=u.gradientMap)}function f(x,u){x.metalness.value=u.metalness,u.metalnessMap&&(x.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,x.metalnessMapTransform)),x.roughness.value=u.roughness,u.roughnessMap&&(x.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,x.roughnessMapTransform)),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)}function p(x,u,S){x.ior.value=u.ior,u.diffuseRoughness>0&&(x.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),u.sheen>0&&(x.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),x.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(x.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,x.sheenColorMapTransform)),u.sheenRoughnessMap&&(x.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,x.sheenRoughnessMapTransform))),u.clearcoat>0&&(x.clearcoat.value=u.clearcoat,x.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(x.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,x.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(x.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Di&&x.clearcoatNormalScale.value.negate())),u.dispersion>0&&(x.dispersion.value=u.dispersion),u.retroreflectivity>0&&(x.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(x.iridescence.value=u.iridescence,x.iridescenceIOR.value=u.iridescenceIOR,x.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(x.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,x.iridescenceMapTransform)),u.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),u.transmission>0&&(x.transmission.value=u.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(x.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,x.transmissionMapTransform)),x.thickness.value=u.thickness,u.thicknessMap&&(x.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=u.attenuationDistance,x.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(x.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(x.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=u.specularIntensity,x.specularColor.value.copy(u.specularColor),u.specularColorMap&&(x.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,x.specularColorMapTransform)),u.specularIntensityMap&&(x.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,u){u.matcap&&(x.matcap.value=u.matcap)}function v(x,u){let S=t.get(u).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vx(n,t,e,i){let s={},r={};function a(S,T){let b=T.program;i.uniformBlockBinding(S,b,s[S.id])}function o(S,T){let b=s[S.id];b===void 0&&(g(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",x));let w=T.program;i.updateUBOMapping(S,w);let M=t.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let T=n.createBuffer(),b=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],b=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,m=b.length;M<m;M++){let A=b[M];if(Array.isArray(A))for(let F=0,C=A.length;F<C;F++)h(A[F],M,F,w);else h(A,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,T,b,w){if(f(S,T,b,w)===!0){let M=S.__offset,m=S.value;if(Array.isArray(m)){let A=0;for(let F=0;F<m.length;F++){let C=m[F],q=v(C,!0);d(C,S.__data,A),A+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,S.__data)}}function d(S,T,b){typeof S=="number"||typeof S=="boolean"?T[b]=S:S.isMatrix3?(T[b]=S.elements[0],T[b+1]=S.elements[1],T[b+2]=S.elements[2],T[b+3]=0,T[b+4]=S.elements[3],T[b+5]=S.elements[4],T[b+6]=S.elements[5],T[b+7]=0,T[b+8]=S.elements[6],T[b+9]=S.elements[7],T[b+10]=S.elements[8],T[b+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-b),b):S.toArray(T,b)}function f(S,T,b,w){let M=S.value,m=T+"_"+b;if(Array.isArray(M)){w[m]===void 0&&(w[m]=[]);let A=w[m],F=!1;for(let C=0;C<M.length;C++)p(M[C],A,C)===!0&&(F=!0);return F}return p(M,w,m)}function p(S,T,b){if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:ArrayBuffer.isView(S)?T[b]=S.slice():T[b]=S.clone(),!0;{let w=T[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return T[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function g(S){let T=S.uniforms,b=0,w=16;for(let m=0,A=T.length;m<A;m++){let F=Array.isArray(T[m])?T[m]:[T[m]];for(let C=0,q=F.length;C<q;C++){let X=F[C],z=Array.isArray(X.value)?X.value:[X.value],W=Array.isArray(T[m])||Array.isArray(X.value),st=b;for(let $=0,ut=z.length;$<ut;$++){let mt=z[$],yt=v(mt,W),Rt=b%w,Gt=Rt%yt.boundary,Se=Rt+Gt;b+=Gt,Se!==0&&w-Se<yt.storage&&(b+=w-Se),$===0&&(st=b),b+=yt.storage}let Q=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Q((b-st)/Float32Array.BYTES_PER_ELEMENT),X.__offset=st}}let M=b%w;return M>0&&(b+=w-M),S.__size=b,S.__cache={},this}function v(S,T){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(S){let T=S.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function u(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:u}}var Ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ar=null;function _x(){return ar===null&&(ar=new Wi(Ax,16,16,jr,fs),ar.name="DFG_LUT",ar.minFilter=Un,ar.magFilter=Un,ar.wrapS=tr,ar.wrapT=tr,ar.generateMipmaps=!1,ar.needsUpdate=!0),ar}var Xu=class{constructor(t={}){let{canvas:e=r4(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Ji}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=p,x=new Set([cu,lu,ou]),u=new Set([Ji,zs,oo,pa,ru,au]),S=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,m=[],A=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,q=!1,X=null,z=null,W=null,st=null;this._outputColorSpace=Pi;let Q=0,$=0,ut=null,mt=-1,yt=null,Rt=new bn,Gt=new bn,Se=null,_t=new Pe(0),Ht=0,Yt=e.width,de=e.height,Kt=1,Te=null,Ie=null,Jt=new bn(0,0,Yt,de),ee=new bn(0,0,Yt,de),Bt=!1,re=new Gr,we=new Fc,pe=!1,Ge=!1,ue=new rn,Rn=new it,Zt=new bn,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Dn(){return ut===null?Kt:1}let rt=i;function gn(L,et){return e.getContext(L,et)}let hn,_e,Ft,xn,ne,xe,B,I,gt,Dt,Lt,zt,Xt,Et,bt,V,K,P,Y,J,ft,tt,lt;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",At,!1),rt===null){let et="webgl2";if(rt=gn(et,L),rt===null)throw gn(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}wt()}catch(L){throw e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ze("WebGLRenderer: "+L.message),L}function wt(){hn=new Lg(rt),hn.init(),ft=new px(rt,hn),_e=new _g(rt,hn,t,ft),Ft=new fx(rt,hn),_e.reversedDepthBuffer&&f&&Ft.buffers.depth.setReversed(!0),z=rt.createFramebuffer(),W=rt.createFramebuffer(),st=rt.createFramebuffer(),xn=new Ug(rt),ne=new Q3,xe=new dx(rt,hn,Ft,ne,_e,ft,xn),B=new Ig(C),I=new N2(rt),tt=new vg(rt,I),gt=new Dg(rt,I,xn,tt),Dt=new Fg(rt,gt,I,tt,xn),P=new kg(rt,_e,xe),bt=new Mg(ne),Lt=new J3(C,B,hn,_e,tt,bt),zt=new yx(C,ne),Xt=new tx,Et=new ax(hn),K=new yg(C,B,Ft,Dt,g,l),V=new hx(C,Dt,_e),lt=new vx(rt,xn,_e,Ft),Y=new Ag(rt,hn,xn),J=new Ng(rt,hn,xn),xn.programs=Lt.programs,C.capabilities=_e,C.extensions=hn,C.properties=ne,C.renderLists=Xt,C.shadowMap=V,C.state=Ft,C.info=xn}v!==Ji&&(F=new Bg(v,e.width,e.height,o,s,r));let at=new j0(C,rt);this.xr=at,this.getContext=function(){return rt},this.getContextAttributes=function(){return rt.getContextAttributes()},this.forceContextLoss=function(){let L=hn.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=hn.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Kt},this.setPixelRatio=function(L){L===void 0||L===Kt||(Kt=L,this.setSize(Yt,de,!1))},this.getSize=function(L){return L.set(Yt,de)},this.setSize=function(L,et,Mt=!0){if(at.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Yt=L,de=et,e.width=Math.floor(L*Kt),e.height=Math.floor(et*Kt),Mt===!0&&(e.style.width=L+"px",e.style.height=et+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(Yt*Kt,de*Kt).floor()},this.setDrawingBufferSize=function(L,et,Mt){Yt=L,de=et,Kt=Mt,e.width=Math.floor(L*Mt),e.height=Math.floor(et*Mt),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,L,et)},this.setEffects=function(L){if(v===Ji){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let et=0;et<L.length;et++)if(L[et].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Rt)},this.getViewport=function(L){return L.copy(Jt)},this.setViewport=function(L,et,Mt,dt){L.isVector4?Jt.set(L.x,L.y,L.z,L.w):Jt.set(L,et,Mt,dt),Ft.viewport(Rt.copy(Jt).multiplyScalar(Dn()).round())},this.getScissor=function(L){return L.copy(ee)},this.setScissor=function(L,et,Mt,dt){L.isVector4?ee.set(L.x,L.y,L.z,L.w):ee.set(L,et,Mt,dt),Ft.scissor(Gt.copy(ee).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(L){Ft.setScissorTest(Bt=L)},this.setOpaqueSort=function(L){Te=L},this.setTransparentSort=function(L){Ie=L},this.getClearColor=function(L){return L.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(L=!0,et=!0,Mt=!0){let dt=0;if(L){let pt=!1;if(ut!==null){let Qt=ut.texture.format;pt=x.has(Qt)}if(pt){let Qt=ut.texture.type,ie=u.has(Qt),Wt=K.getClearColor(),$t=K.getClearAlpha(),Ae=Wt.r,Ce=Wt.g,Fe=Wt.b;ie?(S[0]=Ae,S[1]=Ce,S[2]=Fe,S[3]=$t,rt.clearBufferuiv(rt.COLOR,0,S)):(T[0]=Ae,T[1]=Ce,T[2]=Fe,T[3]=$t,rt.clearBufferiv(rt.COLOR,0,T))}else dt|=rt.COLOR_BUFFER_BIT}et&&(dt|=rt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Mt&&(dt|=rt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&rt.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),X=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",At,!1),F!==null&&F.dispose(),K.dispose(),Xt.dispose(),Et.dispose(),xe.dispose(),ne.dispose(),B.dispose(),Dt.dispose(),gt.dispose(),tt.dispose(),lt.dispose(),Lt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Je),at.removeEventListener("sessionend",Me),mn.stop()};function Z(L){L.preventDefault(),D0("WebGLRenderer: Context Lost."),q=!0}function St(){D0("WebGLRenderer: Context Restored."),q=!1;let L=xn.autoReset,et=V.enabled,Mt=V.autoUpdate,dt=V.needsUpdate,pt=V.type;wt(),xn.autoReset=L,V.enabled=et,V.autoUpdate=Mt,V.needsUpdate=dt,V.type=pt}function At(L){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Vt(L){let et=L.target;et.removeEventListener("dispose",Vt),jt(et)}function jt(L){De(L),ne.remove(L)}function De(L){let et=ne.get(L).programs;et!==void 0&&(et.forEach(function(Mt){Lt.releaseProgram(Mt)}),(L.isShaderMaterial||L.isNodeMaterial)&&Lt.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,Mt,dt,pt,Qt){et===null&&(et=un);let ie=pt.isMesh&&pt.matrixWorld.determinantAffine()<0,Wt=Vn(L,et,Mt,dt,pt);Ft.setMaterial(dt,ie);let $t=Mt.index,Ae=1;if(dt.wireframe===!0){if($t=gt.getWireframeAttribute(Mt),$t===void 0)return;Ae=2}let Ce=Mt.drawRange,Fe=Mt.attributes.position,he=Ce.start*Ae,Oe=(Ce.start+Ce.count)*Ae;Qt!==null&&(he=Math.max(he,Qt.start*Ae),Oe=Math.min(Oe,(Qt.start+Qt.count)*Ae)),$t!==null?(he=Math.max(he,0),Oe=Math.min(Oe,$t.count)):Fe!=null&&(he=Math.max(he,0),Oe=Math.min(Oe,Fe.count));let Ee=Oe-he;if(Ee<0||Ee===1/0)return;tt.setup(pt,dt,Wt,Mt,$t);let An,fn=Y;if($t!==null&&(An=I.get($t),fn=J,fn.setIndex(An)),pt.isMesh)dt.wireframe===!0?(Ft.setLineWidth(dt.wireframeLinewidth*Dn()),fn.setMode(rt.LINES)):fn.setMode(rt.TRIANGLES);else if(pt.isLine){let _=dt.linewidth;_===void 0&&(_=1),Ft.setLineWidth(_*Dn()),pt.isLineSegments?fn.setMode(rt.LINES):pt.isLineLoop?fn.setMode(rt.LINE_LOOP):fn.setMode(rt.LINE_STRIP)}else pt.isPoints?fn.setMode(rt.POINTS):pt.isSprite&&fn.setMode(rt.TRIANGLES);if(pt.isBatchedMesh)if(hn.get("WEBGL_multi_draw"))fn.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{let _=pt._multiDrawStarts,E=pt._multiDrawCounts,k=pt._multiDrawCount,O=$t?I.get($t).bytesPerElement:1,nt=ne.get(dt).currentProgram.getUniforms();for(let ct=0;ct<k;ct++)nt.setValue(rt,"_gl_DrawID",ct),fn.render(_[ct]/O,E[ct])}else if(pt.isInstancedMesh)fn.renderInstances(he,Ee,pt.count);else if(Mt.isInstancedBufferGeometry){let _=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,E=Math.min(Mt.instanceCount,_);fn.renderInstances(he,Ee,E)}else fn.render(he,Ee)};function yn(L,et,Mt,dt){X!==null&&L.isNodeMaterial&&X.setObject(dt,L),pe===!0&&bt.setState(L,Mt,!1),L.transparent===!0&&L.side===On&&L.forceSinglePass===!1?(L.side=Di,L.needsUpdate=!0,Ri(L,et,dt),L.side=cs,L.needsUpdate=!0,Ri(L,et,dt),L.side=On):Ri(L,et,dt)}this.compile=function(L,et,Mt=null){Mt===null&&(Mt=L),X!==null&&X.renderStart(L,et,Mt),M=Et.get(Mt),M.init(et),A.push(M),Mt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(et.layers)&&(M.pushLight(pt),pt.castShadow&&M.pushShadow(pt))}),L!==Mt&&L.traverseVisible(function(pt){pt.isLight&&pt.layers.test(et.layers)&&(M.pushLight(pt),pt.castShadow&&M.pushShadow(pt))}),M.setupLights(),X!==null&&X.updateLights(M.state.lightsArray),Ge=this.localClippingEnabled,pe=bt.init(this.clippingPlanes,Ge),pe===!0&&bt.setGlobalState(this.clippingPlanes,et),X!==null&&V.render(M.state.shadowsArray,Mt,et);let dt=new Set;return L.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let Qt=pt.material;if(Qt)if(Array.isArray(Qt))for(let ie=0;ie<Qt.length;ie++){let Wt=Qt[ie];yn(Wt,Mt,et,pt),dt.add(Wt)}else yn(Qt,Mt,et,pt),dt.add(Qt)}),M=A.pop(),X!==null&&X.renderEnd(),dt},this.compileAsync=function(L,et,Mt=null){let dt=this.compile(L,et,Mt);return new Promise(pt=>{function Qt(){if(dt.forEach(function(ie){let $t=ne.get(ie).currentProgram;($t===void 0||$t.isReady())&&dt.delete(ie)}),dt.size===0){pt(L);return}setTimeout(Qt,10)}hn.get("KHR_parallel_shader_compile")!==null?Qt():setTimeout(Qt,10)})};let nn=null;function Ze(L){nn&&nn(L)}function Je(){mn.stop()}function Me(){mn.start()}let mn=new z4;mn.setAnimationLoop(Ze),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(L){nn=L,at.setAnimationLoop(L),L===null?mn.stop():mn.start()},at.addEventListener("sessionstart",Je),at.addEventListener("sessionend",Me),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;X!==null&&X.renderStart(L,et);let Mt=at.enabled===!0&&at.isPresenting===!0,dt=F!==null&&(ut===null||Mt)&&F.begin(C,ut);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(et),et=at.getCamera()),L.isScene===!0&&L.onBeforeRender(C,L,et,ut),M=Et.get(L,A.length),M.init(et),M.state.textureUnits=xe.getTextureUnits(),A.push(M),ue.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?we.setFromArrayCamera(et):re.setFromProjectionMatrix(ue,bs,et.reversedDepth),Ge=this.localClippingEnabled,pe=bt.init(this.clippingPlanes,Ge),w=Xt.get(L,m.length),w.init(),m.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let ie=C.xr.getDepthSensingMesh();ie!==null&&Cn(ie,et,-1/0,C.sortObjects)}Cn(L,et,0,C.sortObjects),w.finish(),X!==null&&X.updateLights(M.state.lightsArray),C.sortObjects===!0&&w.sort(Te,Ie),Le=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Le&&K.addToRenderList(w,L),this.info.autoReset===!0&&this.info.reset(),pe===!0&&bt.beginShadows();let pt=M.state.shadowsArray;if(V.render(pt,L,et),pe===!0&&bt.endShadows(),(dt&&F.hasRenderPass())===!1){let ie=w.opaque,Wt=w.transmissive;if(M.setupLights(),et.isArrayCamera){let $t=et.cameras;if(Wt.length>0)for(let Ae=0,Ce=$t.length;Ae<Ce;Ae++){let Fe=$t[Ae];Xi(ie,Wt,L,Fe)}Le&&K.render(L);for(let Ae=0,Ce=$t.length;Ae<Ce;Ae++){let Fe=$t[Ae];ui(w,L,Fe,Fe.viewport)}}else Wt.length>0&&Xi(ie,Wt,L,et),Le&&K.render(L),ui(w,L,et)}ut!==null&&$===0&&(xe.updateMultisampleRenderTarget(ut),xe.updateRenderTargetMipmap(ut)),dt&&F.end(C),L.isScene===!0&&L.onAfterRender(C,L,et),tt.resetDefaultState(),mt=-1,yt=null,A.pop(),A.length>0?(M=A[A.length-1],xe.setTextureUnits(M.state.textureUnits),pe===!0&&bt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,X!==null&&X.renderEnd()};function Cn(L,et,Mt,dt){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)Mt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let ie=et.isArrayCamera?we:re;if(!L.frustumCulled||L.intersectsFrustum(ie)){dt&&Zt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ue);let Wt=Dt.update(L),$t=L.material;$t.visible&&w.push(L,Wt,$t,Mt,Zt.z,null,et)}}else if(L.isMesh||L.isLine||L.isPoints){let ie=et.isArrayCamera?we:re;if(!L.frustumCulled||L.intersectsFrustum(ie)){let Wt=Dt.update(L),$t=L.material;if(dt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Zt.copy(L.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Zt.copy(Wt.boundingSphere.center)),Zt.applyMatrix4(L.matrixWorld).applyMatrix4(ue)),Array.isArray($t)){let Ae=Wt.groups;for(let Ce=0,Fe=Ae.length;Ce<Fe;Ce++){let he=Ae[Ce],Oe=$t[he.materialIndex];Oe&&Oe.visible&&w.push(L,Wt,Oe,Mt,Zt.z,he,et)}}else $t.visible&&w.push(L,Wt,$t,Mt,Zt.z,null,et)}}}let Qt=L.children;for(let ie=0,Wt=Qt.length;ie<Wt;ie++)Cn(Qt[ie],et,Mt,dt)}function ui(L,et,Mt,dt){let{opaque:pt,transmissive:Qt,transparent:ie}=L;M.setupLightsView(Mt),pe===!0&&bt.setGlobalState(C.clippingPlanes,Mt),dt&&Ft.viewport(Rt.copy(dt)),pt.length>0&&$n(pt,et,Mt),Qt.length>0&&$n(Qt,et,Mt),ie.length>0&&$n(ie,et,Mt),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Xi(L,et,Mt,dt){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[dt.id]===void 0){let he=hn.has("EXT_color_buffer_half_float")||hn.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[dt.id]=new os(1,1,{generateMipmaps:!0,type:he?fs:Ji,minFilter:us,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pn.workingColorSpace})}let Qt=M.state.transmissionRenderTarget[dt.id],ie=dt.viewport||Rt;Qt.setSize(ie.z*C.transmissionResolutionScale,ie.w*C.transmissionResolutionScale);let Wt=C.getRenderTarget(),$t=C.getActiveCubeFace(),Ae=C.getActiveMipmapLevel();C.setRenderTarget(Qt),C.getClearColor(_t),Ht=C.getClearAlpha(),Ht<1&&C.setClearColor(16777215,.5),C.clear(),Le&&K.render(Mt);let Ce=C.toneMapping;C.toneMapping=ir;let Fe=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),M.setupLightsView(dt),pe===!0&&bt.setGlobalState(C.clippingPlanes,dt),$n(L,Mt,dt),xe.updateMultisampleRenderTarget(Qt),xe.updateRenderTargetMipmap(Qt),hn.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Oe=0,Ee=et.length;Oe<Ee;Oe++){let An=et[Oe],{object:fn,geometry:_,material:E,group:k}=An;if(E.side===On&&fn.layers.test(dt.layers)){let O=E.side;E.side=Di,E.needsUpdate=!0,Is(fn,Mt,dt,_,E,k),E.side=O,E.needsUpdate=!0,he=!0}}he===!0&&(xe.updateMultisampleRenderTarget(Qt),xe.updateRenderTargetMipmap(Qt))}C.setRenderTarget(Wt,$t,Ae),C.setClearColor(_t,Ht),Fe!==void 0&&(dt.viewport=Fe),C.toneMapping=Ce}function $n(L,et,Mt){let dt=et.isScene===!0?et.overrideMaterial:null;for(let pt=0,Qt=L.length;pt<Qt;pt++){let ie=L[pt],{object:Wt,geometry:$t,group:Ae}=ie,Ce=ie.material;Ce.allowOverride===!0&&dt!==null&&(Ce=dt),Wt.layers.test(Mt.layers)&&Is(Wt,et,Mt,$t,Ce,Ae)}}function Is(L,et,Mt,dt,pt,Qt){X!==null&&pt.isNodeMaterial&&X.setObject(L,pt),L.onBeforeRender(C,et,Mt,dt,pt,Qt),L.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),pt.onBeforeRender(C,et,Mt,dt,L,Qt),pt.transparent===!0&&pt.side===On&&pt.forceSinglePass===!1?(pt.side=Di,pt.needsUpdate=!0,C.renderBufferDirect(Mt,et,dt,pt,L,Qt),pt.side=cs,pt.needsUpdate=!0,C.renderBufferDirect(Mt,et,dt,pt,L,Qt),pt.side=On):C.renderBufferDirect(Mt,et,dt,pt,L,Qt),L.onAfterRender(C,et,Mt,dt,pt,Qt)}function xs(L){let et=0;for(let Mt of L)Mt.texture!==null&&et++;return et}function Ri(L,et,Mt){et.isScene!==!0&&(et=un);let dt=ne.get(L),pt=M.state.lights,Qt=M.state.shadowsArray,ie=pt.state.version,Wt=Lt.getParameters(L,pt.state,Qt,et,Mt,M.state.lightProbeGridArray),$t=Lt.getProgramCacheKey(Wt),Ae=dt.programs;dt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?et.environment:null,dt.fog=et.fog;let Ce=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;dt.envMap=B.get(L.envMap||dt.environment,Ce),dt.envMapRotation=dt.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,Ae===void 0&&(L.addEventListener("dispose",Vt),Ae=new Map,dt.programs=Ae,dt.programVariants=new Map);let Fe=Ae.get($t);if(Fe!==void 0){if(dt.currentProgram===Fe&&dt.lightsStateVersion===ie)return Ai(L,Wt),Fe}else Wt.uniforms=Lt.getUniforms(L),X!==null&&L.isNodeMaterial&&X.build(L,Mt,Wt),L.onBeforeCompile(Wt,C),Fe=Lt.acquireProgram(Wt,$t),Ae.set($t,Fe),dt.uniforms=Wt.uniforms;let he=dt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(he.clippingPlanes=bt.uniform),Ai(L,Wt),dt.needsLights=ys(L),dt.lightsStateVersion=ie,dt.needsLights&&(he.ambientLightColor.value=pt.state.ambient,he.sunLights.value=pt.state.sun,he.sunLightShadows.value=pt.state.sunShadow,he.directionalLights.value=pt.state.directional,he.directionalLightShadows.value=pt.state.directionalShadow,he.spotLights.value=pt.state.spot,he.spotLightShadows.value=pt.state.spotShadow,he.rectAreaLights.value=pt.state.rectArea,he.ltc_1.value=pt.state.rectAreaLTC1,he.ltc_2.value=pt.state.rectAreaLTC2,he.pointLights.value=pt.state.point,he.pointLightShadows.value=pt.state.pointShadow,he.hemisphereLights.value=pt.state.hemi,he.sunShadowMatrix.value=pt.state.sunShadowMatrix,he.sunShadowCascade.value=pt.state.sunShadowCascade,he.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,he.spotLightMatrix.value=pt.state.spotLightMatrix,he.spotLightMap.value=pt.state.spotLightMap,he.pointShadowMatrix.value=pt.state.pointShadowMatrix),dt.numLightProbeGrids=xs(M.state.lightProbeGridArray),dt.currentProgram=Fe,dt.uniformsList=null,Fe}function Vi(L,et,Mt,dt,pt){let Qt=ne.get(L),ie=Qt.currentProgram.id+","+dt+","+pt,Wt=Qt.programVariants.get(ie);return Wt===void 0?(Wt=Ri(L,et,Mt),Qt.programVariants.set(ie,Wt)):(Qt.currentProgram=Wt,Qt.uniformsList=null,Qt.outputColorSpace=dt,Qt.toneMapping=pt),Wt}function Hn(L){if(L.uniformsList===null){let et=L.currentProgram.getUniforms();L.uniformsList=uo.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function Ai(L,et){let Mt=ne.get(L);Mt.outputColorSpace=et.outputColorSpace,Mt.batching=et.batching,Mt.batchingColor=et.batchingColor,Mt.instancing=et.instancing,Mt.instancingColor=et.instancingColor,Mt.instancingMorph=et.instancingMorph,Mt.skinning=et.skinning,Mt.morphTargets=et.morphTargets,Mt.morphNormals=et.morphNormals,Mt.morphColors=et.morphColors,Mt.morphTargetsCount=et.morphTargetsCount,Mt.numClippingPlanes=et.numClippingPlanes,Mt.numIntersection=et.numClipIntersection,Mt.vertexAlphas=et.vertexAlphas,Mt.vertexTangents=et.vertexTangents,Mt.toneMapping=et.toneMapping}function Vn(L,et,Mt,dt,pt){et.isScene!==!0&&(et=un),xe.resetTextureUnits();let Qt=et.fog,ie=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?et.environment:null,Wt=ut===null?C.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:pn.workingColorSpace,$t=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,Ae=B.get(dt.envMap||ie,$t),Ce=dt.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,Fe=!!Mt.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),he=!!Mt.morphAttributes.position,Oe=!!Mt.morphAttributes.normal,Ee=!!Mt.morphAttributes.color,An=ir;dt.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(An=C.toneMapping);let fn=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,_=fn!==void 0?fn.length:0,E=ne.get(dt),k=M.state.lights;if(pe===!0&&(Ge===!0||L!==yt)){let qt=L===yt&&dt.id===mt;bt.setState(dt,L,qt)}let O=!1,nt=!1;dt.version===E.__version?E.needsLights&&E.lightsStateVersion!==k.state.version||pt.isBatchedMesh&&E.batching===!1||!pt.isBatchedMesh&&E.batching===!0||pt.isBatchedMesh&&E.batchingColor===!0&&pt._colorsTexture===null||pt.isBatchedMesh&&E.batchingColor===!1&&pt._colorsTexture!==null||pt.isInstancedMesh&&E.instancing===!1||!pt.isInstancedMesh&&E.instancing===!0||pt.isSkinnedMesh&&E.skinning===!1||!pt.isSkinnedMesh&&E.skinning===!0||pt.isInstancedMesh&&E.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&E.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&E.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&E.instancingMorph===!1&&pt.morphTexture!==null||E.envMap!==Ae||dt.fog===!0&&E.fog!==Qt||E.numClippingPlanes!==void 0&&(E.numClippingPlanes!==bt.numPlanes||E.numIntersection!==bt.numIntersection)||E.vertexAlphas!==Ce||E.vertexTangents!==Fe||E.morphTargets!==he||E.morphNormals!==Oe||E.morphColors!==Ee||E.morphTargetsCount!==_||E.numLightProbeGrids!==xs(M.state.lightProbeGridArray)?O=!0:(E.outputColorSpace!==Wt||E.toneMapping!==An)&&(nt=!0):(O=!0,E.__version=dt.version);let ct=E.currentProgram;(O===!0||nt===!0)&&(ct=nt===!0?Vi(dt,et,pt,Wt,An):Ri(dt,et,pt),X&&dt.isNodeMaterial&&X.onUpdateProgram(dt,ct,E));let Ct=!1,It=!1,Pt=!1,Tt=ct.getUniforms(),Ut=E.uniforms;if(Ft.useProgram(ct.program)&&(Ct=!0,It=!0,Pt=!0),dt.id!==mt&&(mt=dt.id,It=!0),Ct||yt!==L){Ft.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Tt.setValue(rt,"projectionMatrix",L.projectionMatrix),Tt.setValue(rt,"viewMatrix",L.matrixWorldInverse);let ve=Tt.map.cameraPosition;ve!==void 0&&ve.setValue(rt,Rn.setFromMatrixPosition(L.matrixWorld)),_e.logarithmicDepthBuffer&&Tt.setValue(rt,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Tt.setValue(rt,"isOrthographic",L.isOrthographicCamera===!0),yt!==L&&(yt=L,It=!0,Pt=!0)}if(E.needsLights&&(k.state.sunShadowMap.length>0&&Tt.setValue(rt,"sunShadowMap",k.state.sunShadowMap,xe),k.state.directionalShadowMap.length>0&&Tt.setValue(rt,"directionalShadowMap",k.state.directionalShadowMap,xe),k.state.spotShadowMap.length>0&&Tt.setValue(rt,"spotShadowMap",k.state.spotShadowMap,xe),k.state.pointShadowMap.length>0&&Tt.setValue(rt,"pointShadowMap",k.state.pointShadowMap,xe)),pt.isSkinnedMesh){Tt.setOptional(rt,pt,"bindMatrix"),Tt.setOptional(rt,pt,"bindMatrixInverse");let qt=pt.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Tt.setValue(rt,"boneTexture",qt.boneTexture,xe))}pt.isBatchedMesh&&(Tt.setOptional(rt,pt,"batchingTexture"),Tt.setValue(rt,"batchingTexture",pt._matricesTexture,xe),Tt.setOptional(rt,pt,"batchingIdTexture"),Tt.setValue(rt,"batchingIdTexture",pt._indirectTexture,xe),Tt.setOptional(rt,pt,"batchingColorTexture"),pt._colorsTexture!==null&&Tt.setValue(rt,"batchingColorTexture",pt._colorsTexture,xe));let Nt=Mt.morphAttributes;if((Nt.position!==void 0||Nt.normal!==void 0||Nt.color!==void 0)&&P.update(pt,Mt,ct),(It||E.receiveShadow!==pt.receiveShadow)&&(E.receiveShadow=pt.receiveShadow,Tt.setValue(rt,"receiveShadow",pt.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&et.environment!==null&&(Ut.envMapIntensity.value=et.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=_x()),It){if(Tt.setValue(rt,"toneMappingExposure",C.toneMappingExposure),E.needsLights&&Ci(Ut,Pt),Qt&&dt.fog===!0&&zt.refreshFogUniforms(Ut,Qt),zt.refreshMaterialUniforms(Ut,dt,Kt,de,M.state.transmissionRenderTarget[L.id]),E.needsLights&&E.numLightProbeGrids>0){let qt=b,ve=0;for(let fe of M.state.lightProbeGridArray)fe.texture!==null&&(qt.textures[ve]=fe.texture,qt.min[ve]=fe.boundingBox.min,qt.max[ve]=fe.boundingBox.max,qt.resolution[ve]=fe.resolution,qt.intensity[ve]=fe.intensity,ve++);for(let fe in qt)qt[fe].length=ve;Ut.probesSH.value=qt.textures,Ut.probesMin.value=qt.min,Ut.probesMax.value=qt.max,Ut.probesResolution.value=qt.resolution,Ut.probesIntensity.value=qt.intensity}uo.upload(rt,Hn(E),Ut,xe)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(uo.upload(rt,Hn(E),Ut,xe),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Tt.setValue(rt,"center",pt.center),Tt.setValue(rt,"modelViewMatrix",pt.modelViewMatrix),Tt.setValue(rt,"normalMatrix",pt.normalMatrix),Tt.setValue(rt,"modelMatrix",pt.matrixWorld),dt.uniformsGroups!==void 0){let qt=dt.uniformsGroups;for(let ve=0,fe=qt.length;ve<fe;ve++){let qe=qt[ve];lt.update(qe,ct),lt.bind(qe,ct)}}return ct}function Ci(L,et){L.ambientLightColor.needsUpdate=et,L.sunLights.needsUpdate=et,L.sunLightShadows.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function ys(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(L,et,Mt){let dt=ne.get(L);dt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),ne.get(L.texture).__webglTexture=et,ne.get(L.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:Mt,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,et){let Mt=ne.get(L);Mt.__webglFramebuffer=et,Mt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(L,et=0,Mt=0){ut=L,Q=et,$=Mt;let dt=null,pt=!1,Qt=!1;if(L){let Wt=ne.get(L);if(Wt.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(rt.FRAMEBUFFER,Wt.__webglFramebuffer),Rt.copy(L.viewport),Gt.copy(L.scissor),Se=L.scissorTest,Ft.viewport(Rt),Ft.scissor(Gt),Ft.setScissorTest(Se),mt=-1;return}else if(Wt.__webglFramebuffer===void 0)xe.setupRenderTarget(L);else if(Wt.__hasExternalTextures)xe.rebindTextures(L,ne.get(L.texture).__webglTexture,ne.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ce=L.depthTexture;if(Wt.__boundDepthTexture!==Ce){if(Ce!==null&&ne.has(Ce)&&(L.width!==Ce.image.width||L.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(L)}}let $t=L.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Qt=!0);let Ae=ne.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ae[et])?dt=Ae[et][Mt]:dt=Ae[et],pt=!0):L.samples>0&&xe.useMultisampledRTT(L)===!1?dt=ne.get(L).__webglMultisampledFramebuffer:Array.isArray(Ae)?dt=Ae[Mt]:dt=Ae,Rt.copy(L.viewport),Gt.copy(L.scissor),Se=L.scissorTest}else Rt.copy(Jt).multiplyScalar(Kt).round(),Gt.copy(ee).multiplyScalar(Kt).round(),Se=Bt;if(Mt!==0&&(dt=z),Ft.bindFramebuffer(rt.FRAMEBUFFER,dt)&&Ft.drawBuffers(L,dt),Ft.viewport(Rt),Ft.scissor(Gt),Ft.setScissorTest(Se),pt){let Wt=ne.get(L.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_CUBE_MAP_POSITIVE_X+et,Wt.__webglTexture,Mt)}else if(Qt){let Wt=et;for(let $t=0;$t<L.textures.length;$t++){let Ae=ne.get(L.textures[$t]);rt.framebufferTextureLayer(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0+$t,Ae.__webglTexture,Mt,Wt)}}else if(L!==null&&Mt!==0){let Wt=ne.get(L.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,Wt.__webglTexture,Mt)}mt=-1};function qi(L){let et=ne.get(L);return(et.__readFormat!==L.format||et.__readType!==L.type)&&(et.__readFormat=L.format,et.__readType=L.type,et.__formatReadable=_e.textureFormatReadable(L.format),et.__typeReadable=_e.textureTypeReadable(L.type)),et}this.readRenderTargetPixels=function(L,et,Mt,dt,pt,Qt,ie,Wt=0){if(!(L&&L.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ie!==void 0&&($t=$t[ie]),Array.isArray($t)&&($t=$t[0]),$t){let Ae=Ft.getBoundFramebuffer(rt.READ_FRAMEBUFFER);Ft.bindFramebuffer(rt.READ_FRAMEBUFFER,$t);try{let Ce=L.textures[Wt],Fe=Ce.format,he=Ce.type;L.textures.length>1&&rt.readBuffer(rt.COLOR_ATTACHMENT0+Wt);let Oe=qi(Ce);if(Oe.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-dt&&Mt>=0&&Mt<=L.height-pt&&rt.readPixels(et,Mt,dt,pt,ft.convert(Fe),ft.convert(he),Qt)}finally{Ft.bindFramebuffer(rt.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(L,et,Mt,dt,pt,Qt,ie,Wt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ie!==void 0&&($t=$t[ie]),Array.isArray($t)&&($t=$t[0]),$t)if(et>=0&&et<=L.width-dt&&Mt>=0&&Mt<=L.height-pt){let Ae=Ft.getBoundFramebuffer(rt.READ_FRAMEBUFFER);Ft.bindFramebuffer(rt.READ_FRAMEBUFFER,$t);let Ce=L.textures[Wt],Fe=Ce.format,he=Ce.type;L.textures.length>1&&rt.readBuffer(rt.COLOR_ATTACHMENT0+Wt);let Oe=qi(Ce);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=rt.createBuffer();rt.bindBuffer(rt.PIXEL_PACK_BUFFER,Ee),rt.bufferData(rt.PIXEL_PACK_BUFFER,Qt.byteLength,rt.STREAM_READ),rt.readPixels(et,Mt,dt,pt,ft.convert(Fe),ft.convert(he),0),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,null),Ft.bindFramebuffer(rt.READ_FRAMEBUFFER,Ae);let An=rt.fenceSync(rt.SYNC_GPU_COMMANDS_COMPLETE,0);return rt.flush(),await o4(rt,An,4),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,Ee),rt.getBufferSubData(rt.PIXEL_PACK_BUFFER,0,Qt),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,null),rt.deleteBuffer(Ee),rt.deleteSync(An),Qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,et=null,Mt=0){let dt=Math.pow(2,-Mt),pt=Math.floor(L.image.width*dt),Qt=Math.floor(L.image.height*dt),ie=et!==null?et.x:0,Wt=et!==null?et.y:0;xe.setTexture2D(L,0),Ft.activeTexture(rt.TEXTURE0),rt.copyTexSubImage2D(rt.TEXTURE_2D,Mt,0,0,ie,Wt,pt,Qt),Ft.unbindTexture()},this.copyTextureToTexture=function(L,et,Mt=null,dt=null,pt=0,Qt=0){let ie,Wt,$t,Ae,Ce,Fe,he,Oe,Ee,An=L.isCompressedTexture?L.mipmaps[Qt]:L.image;if(Mt!==null)ie=Mt.max.x-Mt.min.x,Wt=Mt.max.y-Mt.min.y,$t=Mt.isBox3?Mt.max.z-Mt.min.z:1,Ae=Mt.min.x,Ce=Mt.min.y,Fe=Mt.isBox3?Mt.min.z:0;else{let Tt=Math.pow(2,-pt);ie=Math.floor(L.width*Tt),Wt=Math.floor(L.height*Tt),L.isDataArrayTexture?$t=An.depth:L.isData3DTexture?$t=Math.floor(An.depth*Tt):$t=1,Ae=0,Ce=0,Fe=0}dt!==null?(he=dt.x,Oe=dt.y,Ee=dt.z):(he=0,Oe=0,Ee=0);let fn=ft.convert(et.format),_=ft.convert(et.type),E;et.isData3DTexture?(xe.setTexture3D(et,0),E=rt.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(xe.setTexture2DArray(et,0),E=rt.TEXTURE_2D_ARRAY):(xe.setTexture2D(et,0),E=rt.TEXTURE_2D),Ft.activeTexture(rt.TEXTURE0),Ft.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,et.flipY),Ft.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Ft.pixelStorei(rt.UNPACK_ALIGNMENT,et.unpackAlignment);let k=Ft.getParameter(rt.UNPACK_ROW_LENGTH),O=Ft.getParameter(rt.UNPACK_IMAGE_HEIGHT),nt=Ft.getParameter(rt.UNPACK_SKIP_PIXELS),ct=Ft.getParameter(rt.UNPACK_SKIP_ROWS),Ct=Ft.getParameter(rt.UNPACK_SKIP_IMAGES);Ft.pixelStorei(rt.UNPACK_ROW_LENGTH,An.width),Ft.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,An.height),Ft.pixelStorei(rt.UNPACK_SKIP_PIXELS,Ae),Ft.pixelStorei(rt.UNPACK_SKIP_ROWS,Ce),Ft.pixelStorei(rt.UNPACK_SKIP_IMAGES,Fe);let It=L.isDataArrayTexture||L.isData3DTexture,Pt=et.isDataArrayTexture||et.isData3DTexture;if(L.isDepthTexture){let Tt=ne.get(L),Ut=ne.get(et),Nt=ne.get(Tt.__renderTarget),qt=ne.get(Ut.__renderTarget);Ft.bindFramebuffer(rt.READ_FRAMEBUFFER,Nt.__webglFramebuffer),Ft.bindFramebuffer(rt.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let ve=0;ve<$t;ve++)It&&(rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,ne.get(L).__webglTexture,pt,Fe+ve),rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,ne.get(et).__webglTexture,Qt,Ee+ve)),rt.blitFramebuffer(Ae,Ce,Ae+ie,Ce+Wt,he,Oe,he+ie,Oe+Wt,rt.DEPTH_BUFFER_BIT,rt.NEAREST);Ft.bindFramebuffer(rt.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else if(pt!==0||L.isRenderTargetTexture||ne.has(L)){let Tt=ne.get(L),Ut=ne.get(et);Ft.bindFramebuffer(rt.READ_FRAMEBUFFER,W),Ft.bindFramebuffer(rt.DRAW_FRAMEBUFFER,st);for(let Nt=0;Nt<$t;Nt++)It?rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,Tt.__webglTexture,pt,Fe+Nt):rt.framebufferTexture2D(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,Tt.__webglTexture,pt),Pt?rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,Ut.__webglTexture,Qt,Ee+Nt):rt.framebufferTexture2D(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,Ut.__webglTexture,Qt),pt!==0?rt.blitFramebuffer(Ae,Ce,Ae+ie,Ce+Wt,he,Oe,he+ie,Oe+Wt,rt.COLOR_BUFFER_BIT,rt.NEAREST):Pt?rt.copyTexSubImage3D(E,Qt,he,Oe,Ee+Nt,Ae,Ce,ie,Wt):rt.copyTexSubImage2D(E,Qt,he,Oe,Ae,Ce,ie,Wt);Ft.bindFramebuffer(rt.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else Pt?L.isDataTexture||L.isData3DTexture?rt.texSubImage3D(E,Qt,he,Oe,Ee,ie,Wt,$t,fn,_,An.data):et.isCompressedArrayTexture?rt.compressedTexSubImage3D(E,Qt,he,Oe,Ee,An.width,An.height,$t,fn,An.data):rt.texSubImage3D(E,Qt,he,Oe,Ee,ie,Wt,$t,fn,_,An):L.isDataTexture?rt.texSubImage2D(rt.TEXTURE_2D,Qt,he,Oe,ie,Wt,fn,_,An.data):L.isCompressedTexture?rt.compressedTexSubImage2D(rt.TEXTURE_2D,Qt,he,Oe,An.width,An.height,fn,An.data):rt.texSubImage2D(rt.TEXTURE_2D,Qt,he,Oe,ie,Wt,fn,_,An);Ft.pixelStorei(rt.UNPACK_ROW_LENGTH,k),Ft.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,O),Ft.pixelStorei(rt.UNPACK_SKIP_PIXELS,nt),Ft.pixelStorei(rt.UNPACK_SKIP_ROWS,ct),Ft.pixelStorei(rt.UNPACK_SKIP_IMAGES,Ct),Qt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&rt.generateMipmap(E),Ft.unbindTexture()},this.initRenderTarget=function(L){ne.get(L).__webglFramebuffer===void 0&&xe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?xe.setTextureCube(L,0):L.isData3DTexture?xe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?xe.setTexture2DArray(L,0):xe.setTexture2D(L,0),Ft.unbindTexture()},this.resetState=function(){Q=0,$=0,ut=null,Ft.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pn._getDrawingBufferColorSpace(t),e.unpackColorSpace=pn._getUnpackColorSpace()}};var J4={type:"change"},Q0={type:"start"},$4={type:"end"},Zu=new nr,Q4=new Ii,Mx=Math.cos(70*rr.DEG2RAD),pi=new it,Qi=2*Math.PI,Sn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},J0=1e-6,Ku=class extends cl{constructor(t,e=null){super(t,e),this.state=Sn.NONE,this.target=new it,this.cursor=new it,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yr.ROTATE,MIDDLE:Yr.DOLLY,RIGHT:Yr.PAN},this.touches={ONE:Zr.ROTATE,TWO:Zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new it,this._lastQuaternion=new Li,this._lastTargetPosition=new it,this._quat=new Li().setFromUnitVectors(t.up,new it(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new it,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new it,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sx.bind(this),this._onPointerDown=bx.bind(this),this._onPointerUp=Ex.bind(this),this._onContextMenu=Lx.bind(this),this._onMouseWheel=Rx.bind(this),this._onKeyDown=Cx.bind(this),this._onTouchStart=Px.bind(this),this._onTouchMove=Ix.bind(this),this._onMouseDown=wx.bind(this),this._onMouseMove=Tx.bind(this),this._interceptControlDown=Dx.bind(this),this._interceptControlUp=Nx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Sn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(J4),this.update(),this.state=Sn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;pi.copy(e).sub(this.target),pi.applyQuaternion(this._quat),this._spherical.setFromVector3(pi),this.autoRotate&&this.state===Sn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Qi:i>Math.PI&&(i-=Qi),s<-Math.PI?s+=Qi:s>Math.PI&&(s-=Qi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(pi.setFromSpherical(this._spherical),pi.applyQuaternion(this._quatInverse),e.copy(this.target).add(pi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=pi.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new it(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new it(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=pi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zu.origin.copy(this.object.position),Zu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zu.direction))<Mx?this.object.lookAt(this.target):(Q4.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zu.intersectPlane(Q4,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>J0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>J0||this._lastTargetPosition.distanceToSquared(this.target)>J0?(this.dispatchEvent(J4),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qi/60*this.autoRotateSpeed*t:Qi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pi.setFromMatrixColumn(e,0),pi.multiplyScalar(-t),this._panOffset.add(pi)}_panUp(t,e){this.screenSpacePanning===!0?pi.setFromMatrixColumn(e,1):(pi.setFromMatrixColumn(e,0),pi.crossVectors(this.object.up,pi)),pi.multiplyScalar(t),this._panOffset.add(pi)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;pi.copy(s).sub(this.target);let r=pi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Qi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Qi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Qi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Qi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ye,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function bx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Sx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ex(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($4),this.state=Sn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function wx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Sn.DOLLY;break;case Yr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Sn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Sn.ROTATE}break;case Yr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Sn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Sn.PAN}break;default:this.state=Sn.NONE}this.state!==Sn.NONE&&this.dispatchEvent(Q0)}function Tx(n){switch(this.state){case Sn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Sn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Sn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Rx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Sn.NONE||(n.preventDefault(),this.dispatchEvent(Q0),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent($4))}function Cx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Px(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zr.ROTATE:if(this.enableRotate===!1){this.state=Sn.NONE;break}this._handleTouchStartRotate(n),this.state=Sn.TOUCH_ROTATE;break;case Zr.PAN:if(this.enablePan===!1){this.state=Sn.NONE;break}this._handleTouchStartPan(n),this.state=Sn.TOUCH_PAN;break;default:this.state=Sn.NONE}break;case 2:switch(this.touches.TWO){case Zr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Sn.TOUCH_DOLLY_PAN;break;case Zr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Sn.TOUCH_DOLLY_ROTATE;break;default:this.state=Sn.NONE}break;default:this.state=Sn.NONE}this.state!==Sn.NONE&&this.dispatchEvent(Q0)}function Ix(n){switch(this._trackPointer(n),this.state){case Sn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Sn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Sn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Sn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Sn.NONE}}function Lx(n){this.enabled!==!1&&n.preventDefault()}function Dx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Nx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $i={ad:"Crystal Palace",altbaslik:"Hacıazizler, Kütahya. Havuzlu 12 villa.",villa:!0,durumsuz:!0,whatsapp:"",not:"Örnek villa drone çekiminden ve kat planından ölçüldü. Yollar ve çevre düzeni temsilidir. 12 villanın içi aynı kabul edildi, eşyalar temsilidir. Bilgiler 29 Aralık 2026 tarihlidir.",olanaklar:["Her villaya özel ısıtmalı havuz","Yaklaşık 310 m² bahçe","Yerden ısıtma","Her odada klima","Akıllı ev","Güneş enerjisi"],dizinleme:!1},Bn=3.15,tp=15.8,mi=Array.from({length:12},(n,t)=>({ad:"V"+(t+1),x:0,z:-tp*t-(t>5?9:0),don:0,zemin:0,katlar:[["villa"]]})),$0={},ep={villa:{tip:"5 oda, 2 salon",ek:{Kat:"İki katlı","Kapalı alan":"Yaklaşık 320 m²","Arsa payı":"515 m²",Bahçe:"Yaklaşık 310 m²",Havuz:"Özel, ısıtmalı"}}},po="V1-1",tf=[["Isıtma ve soğutma",["Yerden ısıtma","Her odada klima"]],["Akıllı ev",["Perdeler dahil uzaktan kontrol"]],["Enerji",["Güneş enerjisi sistemi"]],["Dışarıda",["Isıtmalı özel havuz","Bağımsız bahçe"]]],np=[["bahce","Havuz ve bahçe"],["hol","Giriş holü"],["merdiven","Merdiven"],["mutfak-oturma","Mutfak ve oturma alanı"],["salon","Salon"],["misafir-tuvaleti","Misafir tuvaleti"],["yatak-odasi","Yatak odası"],["giyinme-odasi","Giyinme odası"],["ebeveyn-banyosu","Ebeveyn banyosu"],["camasir-odasi","Çamaşır odası"]].map(([n,t])=>({grup:"Villa",dosya:n,baslik:t,kucuk:!0})),ip={Villa:"Örnek villadan fotoğraflar"},ef=[-10,2,-78],mo={genel:{ad:"Tümü",yer:[27,19,27],bak:[-9,1,-38]},havuz:{ad:"Havuz",yer:[38,11,-30],bak:[-5,2,-53]},sokak:{ad:"Sokak",yer:[-43,11,6],bak:[-13,2,-28]},tepe:{ad:"Tepeden",yer:[22,205,-78]}},ju={yer:[9.5,14],yon:.35,sinir:[-34,-200,14,20]},sp=[{p:[1.5,.4,-3.4],t:"Özel havuz",s:"Isıtmalı",uzak:40},{p:[-12.7,2.4,.6],t:"Ana kapı",uzak:40}],go={enlem:39.37,egim:7,ogle:13,kuzey:75,saat:16},Vs={merkez:[-10,0,-92],yari:118},ri={villa:{sinir:[1.6,-8.45,19.7,-.95],sinirUst:[.95,-9.4,18.7,-.31],ustOda:"Üst hol",orta:[10,-4.9],yarim:[10.4,5.2],yatik:!0,tur:["Antre","Hol","Oturma alanı","Mutfak","Veranda","Salon","Yemek alanı","Misafir tuvaleti","Üst hol","Yatak odası","Yatak balkonu","Giyinme odası","Ebeveyn banyosu","Çocuk odası 1","Çocuk odası 2","Çocuk odası 3","Çamaşır odası"],etiket:{Antre:[8.8,-1.7],Hol:[9.3,-5],Salon:[4.5,-6.6],"Yemek alanı":[4.8,-2.4],Mutfak:[14.9,-6.9],"Oturma alanı":[14.8,-2.9],Veranda:[18.7,-4.8],"Misafir tuvaleti":[9.3,-7.6],Kiler:[11.3,-7],"Üst hol":[7,-4.9],"Yatak odası":[14.8,-6.9],"Giyinme odası":[16.4,-2.7],"Ebeveyn banyosu":[13.2,-2.4],"Yatak balkonu":[18.2,-6.4],"Çocuk odası 1":[2.7,-6.2],"Çocuk odası 1 banyosu":[2.9,-8.8],"Çocuk odası 2":[6.2,-7.5],"Ortak banyo":[8.7,-7.9],"Çocuk odası 3":[4.3,-2.2],"Çocuk odası 3 banyosu":[7,-2.2],"Çocuk balkonu":[1.4,-2.3],"Çamaşır odası":[10.8,-7.9]},kart:[{p:[9.2,0,-2.4],t:"Yerden ısıtma"},{p:[17.45,2,-4.5],t:"Havuza açılan veranda",uzak:7}],temsili:["Kiler","Çocuk odası 2","Ortak banyo"],boru:!0}},gi={aralik:tp,orta:-3.6,sayi:12,bosluk:[-93,9],cam:"Isıcam",oda:"Mineral sıva",perde:"Tül",havuz:"Kostik",su:"Su",haric:["Yamaç ve ova","Sıradağlar","Yerleşim","Kırma çatı","Dere ormanı","Dallar"],icHacim:"float a,b,c,d;if(p.y<.02||p.y>6.)return false;if(p.y<3.1){a=p.z<-2.8?-20.65:-19.8;b=-2.45;c=-7.3;d=.3;}else{a=p.z<-3.06?-21.3:-19.8;b=p.z<-3.45?-4.95:-3.5;c=p.x<-10.2?-8.25:-7.82;d=(p.x>-14.8&&p.x<-10.4||p.x>-4.95)?.24:.94;}return p.x>a+e&&p.x<b-e&&p.z>c+e&&p.z<d-e;",lamba:[{yer:[-2.6,2.2,-4.2],renk:[2.1,1.15,.5],uzak:9},{yer:[1.4,-.5,-3.4],renk:[.12,.75,1.05],uzak:9.5,su:!0},{yer:[-12.7,2.5,2],renk:[1.7,.95,.42],uzak:6},{yer:[-1,5.1,-3.4],renk:[.8,.44,.2],uzak:4.6}]};var Gs={boy:12.6,durak:[0,1.15,2.45,4.35,5.6,6.9,9.15,10.15,12.6],kare:{dik:[390,750,900,1242,560],genis:[1280,800,1760,2560,900],ust:.35},sure:[1.05,1.1,1.5,1,1,1.75,1.35,1.6],sahne:[{t:[0,.62],y:"Hacıazizler, Kütahya<br>Havuzlu 12 villa",yer:"kunye"},{t:[.86,1.5],b:"Her villanın kendi havuzu var",y:"Isıtmalı. Verandanın hemen önünde.",yer:"ust"},{t:[1.98,2.98],b:"Yan yana 12 villa",y:"Her birinin yaklaşık 310 m² bahçesi var.",d:[["Villalara bakın","villalar"]]},{t:[3.75,4.82],b:"Üst kat",y:"Yatak odaları, giyinme odası ve çamaşır odası burada.",d:[["Kendiniz inceleyin","ust"]]},{t:[5.2,5.92],b:"Alt kat",y:"Salon, yemek alanı, mutfak, oturma alanı ve veranda."},{t:[6.22,7.5],b:"Isı zeminden gelir",y:"Evde yerden ısıtma var.",not:"Boru yerleşimi temsilidir.",d:[["Isıtmayı inceleyin","isi"]]},{t:[8.8,9.5],b:"Giriş holü",y:"Döner merdiven üst kata buradan çıkar.",d:[["Buradan gezin","hol"]]},{t:[9.75,10.6],b:"Mutfak, oturma alanı, veranda",y:"Üçü arka arkaya, havuza kadar.",d:[["İçini gezin","gez"]]},{t:[11.75,12.6],b:"Akşam",y:"Işıklar yandı. İçerisi de açık.",d:[["İçini gezin","gez"],["Otomatik gezdir","tur"]],yer:"ust"}],an:{kapak:3.3,kat:4.9,isi:[5.9,6.5,7.3,7.8],dal:8.62,cik:11},baslik:{satir:["Crystal Palace"],taban:[.74],en:10,boy:1.7,gen:.8,y:.54,uzak:46,renk:"#fff3dd"},baslikDik:{satir:["Crystal","Palace"],taban:[.4,.88],en:10,boy:4.7,gen:.86,y:.52,uzak:46,renk:"#fff3dd"},genis:[{t:0,p:[11.6,4.1,5.6],h:[-7,5.5,-6.2],f:46},{t:.72,p:[5,2.7,2],h:[-6.5,3.6,-7.2],f:52},{t:1,p:[3.5,.8,.6],h:[-6,3,-8.2],f:56},{t:1.3,p:[3.8,2.1,.9],h:[-6.2,3,-9.6],f:55},{t:1.6,p:[6.5,4.2,6],h:[-7,3,-14],f:52},{t:2.2,p:[22,14,19],h:[-9,2,-32],f:45},{t:2.9,p:[17,17,12],h:[-10,1.5,-30],f:43},{t:3.6,p:[-1,19,15],h:[-12,3.4,-4.4],f:40,k:[.06,0]},{t:4.2,p:[-10,24,7.5],h:[-12.2,3.5,-3.7],f:37,k:[.13,.05]},{t:4.9,p:[-14,24,6.4],h:[-12.2,3.5,-3.7],f:37,k:[.13,.05]},{t:5.5,p:[-12.6,24,6.2],h:[-12.2,.5,-3.7],f:37,k:[.11,.06]},{t:5.9,p:[-11.8,23,7.2],h:[-12.2,.5,-3.7],f:37,k:[.11,.06]},{t:6.6,p:[-9,16.5,10.5],h:[-12.2,.2,-3.7],f:38,k:[.13,.05]},{t:7.3,p:[-14.5,16,10.6],h:[-12.2,.2,-3.7],f:38,k:[.13,.05]},{t:7.8,p:[-13.4,12,1.5],h:[-12.6,.5,-3.2],f:44},{t:8.35,p:[-13.1,4.6,-3.7],h:[-12.3,0,-2.7],f:56},{t:8.62,p:[-13.1,2.05,-4],h:[-12.2,.2,-2.3],f:62},{t:9.15,p:[-13.35,1.55,-4.05],h:[-11.6,2.35,-1.4],f:64},{t:9.7,p:[-11.4,1.5,-3.98],h:[-6,1.4,-3.3],f:64},{t:10.35,p:[-6.2,1.48,-3.98],h:[0,1.15,-4.5],f:62},{t:10.75,p:[-4.5,1.45,-4.42],h:[2.5,.75,-4.5],f:62},{t:11,p:[-2.2,1.42,-4.56],h:[5,.9,-4.2],f:60},{t:11.5,p:[2.7,1.25,-6],h:[4.4,1.5,1],f:58},{t:12,p:[3.6,.85,-7.6],h:[-6,2.9,.5],f:57},{t:12.6,p:[3.7,1.15,-8.1],h:[-6,2.9,0],f:55}],dik:[{t:0,p:[13.8,4.6,8.6],h:[-8,7.4,-5.6],f:62},{t:.72,p:[5.6,2.9,2.6],h:[-6.5,4,-6],f:70},{t:1,p:[3.5,.9,.6],h:[-6,3.1,-6.9],f:76},{t:1.3,p:[3.9,2.2,.9],h:[-6.2,3.1,-8.6],f:74},{t:1.6,p:[7,4.6,8],h:[-7,3,-12],f:68},{t:2.2,p:[20,17,22],h:[-8,2,-28],f:58},{t:2.9,p:[17,21,14],h:[-9,1.5,-26],f:56},{t:3.6,p:[10,28,4],h:[-11,3.4,-4],f:50,k:[0,.06]},{t:4.2,p:[0,42,-3.6],h:[-12,3.5,-3.7],f:38,k:[0,.13]},{t:4.9,p:[-2,42.5,-4.2],h:[-12,3.5,-3.7],f:38,k:[0,.13]},{t:5.5,p:[-1,39.5,-3.7],h:[-12,.5,-3.7],f:38,k:[0,.13]},{t:5.9,p:[0,39,-3.4],h:[-12,.5,-3.7],f:38,k:[0,.13]},{t:6.6,p:[4,38,-2.6],h:[-12,.2,-3.7],f:39,k:[0,.13]},{t:7.3,p:[3,36.5,-4.6],h:[-12,.2,-3.7],f:39,k:[0,.13]},{t:7.8,p:[-8,17,-3.8],h:[-12.6,.5,-3.4],f:50},{t:8.35,p:[-12.8,5,-3.8],h:[-12.3,0,-2.7],f:66},{t:8.62,p:[-13.1,2.05,-4],h:[-12.2,.2,-2.3],f:76},{t:9.15,p:[-13.35,1.55,-4.05],h:[-11.6,2.35,-1.4],f:82},{t:9.7,p:[-11.4,1.5,-3.98],h:[-6,1.4,-3.3],f:82},{t:10.35,p:[-6.2,1.48,-3.98],h:[0,1.15,-4.5],f:80},{t:10.75,p:[-4.5,1.45,-4.42],h:[2.5,.75,-4.5],f:78},{t:11,p:[-2.2,1.42,-4.56],h:[5,.9,-4.2],f:76},{t:11.5,p:[2.8,1.25,-6.2],h:[4.4,1.5,1],f:74},{t:12,p:[3.8,.85,-8],h:[-5.5,2.9,-.5],f:74},{t:12.6,p:[3.9,1.1,-8.6],h:[-5.5,2.7,-1],f:72}],isik:[{t:0,saat:7,a:.74,g:0,ak:.85,ic:0},{t:.9,saat:7.15,a:.6,g:0,ak:.7,ic:0},{t:2,saat:8.6,a:0,g:0,ak:0,ic:0},{t:3.3,saat:10.5,a:0,g:0,ak:0,ic:0},{t:5.5,saat:14,a:0,g:0,ak:0,ic:0},{t:7.8,saat:16.2,a:0,g:0,ak:0,ic:0},{t:9.2,saat:17.4,a:0,g:0,ak:0,ic:0},{t:10,saat:18.2,a:.3,g:0,ak:.3,ic:.5},{t:10.6,saat:18.6,a:.85,g:.1,ak:1,ic:1},{t:11.6,saat:19.2,a:1,g:.35,ak:1,ic:1},{t:12.6,saat:20.4,a:1,g:.8,ak:1,ic:1}]};var Ux=`varying vec3 d;uniform vec3 g;uniform vec3 ust;uniform vec3 alt;uniform vec3 gr;uniform float kuv;uniform float bul;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(alt,ust,1.-exp(-y*3.6));float s=max(dot(v,g),0.);c+=gr*(pow(s,6.)*.16+pow(s,60.)*.35+pow(s,2500.)*18.*kuv);
if(v.y>.02){vec2 p=v.xz/(v.y+.18)*1.4;float b=n(p*vec2(1.,2.6))*.5+n(p*vec2(2.3,5.))*.3+n(p*vec2(5.,11.))*.2;c=mix(c,vec3(bul)*(.75+.3*s),smoothstep(.56,.86,b)*.42*smoothstep(.02,.2,v.y));}
if(v.y<0.)c=mix(alt,vec3(.27,.24,.2),smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,ps={ic:.82,dis:1.12};Xe.tonemapping_pars_fragment=Xe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
  color = ACESFilmicToneMapping( color ); float k = clamp( ( toneMappingExposure - .82 ) / .3, 0., 1. ); if ( k > 0. ) color = pow( color, vec3( 1. + .16 * k ) ); float y = dot( color, vec3( .2126, .7152, .0722 ) );
  float ye = clamp( ( color.g - max( color.r, color.b ) ) / ( y + .02 ) * 6., 0., 1. ), ma = clamp( ( color.b - color.r ) / ( y + .02 ) * 5., 0., 1. ) * smoothstep( .12, .5, y );
  return saturate( mix( vec3( y ), color, 1. + k * ( .08 + .55 * ye + .85 * ma ) ) );
}`);var Ju=Math.PI/180,tn=(...n)=>new Pe(...n),ga=(n,t,e)=>n.clone().lerp(t,e),Qu=go.saat,kx=go.enlem,Fx=go.egim,Ox=go.ogle,Bx=new it(0,1,0),zx=n=>{let t=kx*Ju,e=Fx*Ju,i=(n-Ox)*15*Ju,s=Math.sin(t)*Math.sin(e)+Math.cos(t)*Math.cos(e)*Math.cos(i),r=Math.sqrt(1-s*s),a=Math.cos(e)*Math.sin(i)/r;return new it(-a*r,s,(Math.sin(t)*s-Math.sin(e))/(Math.cos(t)*r)*r).applyAxisAngle(Bx,go.kuzey*Ju)};function rp(n,{mobil:t=!1,net:e=!1}={}){let i=new Hr,s=new it;Object.assign(n,{toneMapping:fl,toneMappingExposure:ps.dis}),n.shadowMap.enabled=!0,n.shadowMap.type=ua;let r=()=>new Mn(new sl(1900,48,32),new Ei({side:Di,depthWrite:!1,uniforms:{g:{value:s},ust:{value:tn()},alt:{value:tn()},gr:{value:tn()},kuv:{value:1},bul:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ux})),a=r(),o=r(),l=new Hr,c=new Jr(n),h=null;a.frustumCulled=!1,a.renderOrder=-5,o.scale.setScalar(.01),o.material.uniforms.kuv.value=0,l.add(o),i.add(a),i.fog=new Wo(tn(),34e-5);let d=new ll(tn(),1);d.castShadow=!0,Object.assign(d.shadow.camera,{left:-Vs.yari,right:Vs.yari,top:Vs.yari,bottom:-Vs.yari,near:40,far:480}),d.shadow.mapSize.setScalar(e?8192:t?2048:4096),d.shadow.bias=-2e-4,d.shadow.normalBias=.06,i.add(d,d.target);let f=(M,m=!0)=>{s.copy(zx(M)).normalize();let A=rr.smoothstep(s.y,.03,.42),F=a.material.uniforms,C=o.material.uniforms;if(d.position.copy(s).multiplyScalar(260),d.color.copy(ga(tn(1,.5,.22),tn(1,.87,.68),A)),d.intensity=1.6+3*A,F.ust.value=ga(tn(.15,.23,.42),tn(.13,.31,.66),A),F.alt.value=ga(tn(.93,.6,.4),tn(.63,.76,.9),A),F.gr.value=ga(tn(1,.55,.25),tn(1,.86,.66),A),C.ust.value=ga(tn(.2,.25,.36),tn(.3,.37,.47),A),C.alt.value=ga(tn(.66,.5,.4),tn(.78,.76,.7),A),C.gr.value=F.gr.value,i.fog.color.copy(ga(tn(.72,.55,.44),tn(.64,.67,.68),A)),m){let q=c.fromScene(l,0,.1,100);i.environment=q.texture,h?.dispose(),h=q}i.environmentIntensity=.85,d.shadow.needsUpdate=!0},p=null,g=Qu,v=!1,x=M=>{p=M,M?.traverse(m=>{if(m.material?.isMeshStandardMaterial&&!m.material.userData.isik){m.material.envMap||(m.material.needsUpdate=!0),m.material.envMap=i.environment;let A=m.material.userData.ek??=m.material.envMapIntensity;m.material.envMapIntensity=A*(v?.22:1)}})},u=(M,m)=>{g=M,v=!1,a.material.uniforms.bul.value=1,f(M,m),p&&x(p)},S=M=>{if(v=M,M){p&&x(p),d.intensity=0;let m=a.material.uniforms;m.ust.value=tn(.004,.007,.016),m.alt.value=tn(.03,.028,.03),m.gr.value=tn(0,0,0),m.bul.value=.035,i.environmentIntensity=.035,i.fog.color.copy(tn(.012,.012,.016)),d.shadow.needsUpdate=!0}else u(g,!0)},T=(M,m,A=0,F=!0)=>{if(f(M,!1),m>0){let q=a.material.uniforms,X=o.material.uniforms,z=(st,Q,$)=>st.lerp(Q,m).lerp($,A);d.intensity*=(1-m)**1.6;let W=M<12;z(q.ust.value,W?tn(.075,.165,.36):tn(.018,.062,.17),tn(.005,.013,.04)),z(q.alt.value,W?tn(.86,.6,.48):tn(.6,.33,.21),tn(.05,.085,.16)),z(q.gr.value,W?tn(1.5,.8,.42):tn(1.7,.56,.14),tn(.3,.13,.08)),q.bul.value=1-m*((W?.2:.5)+.4*A),z(X.ust.value,W?tn(.13,.19,.31):tn(.05,.1,.21),tn(.012,.022,.05)),z(X.alt.value,W?tn(.52,.42,.39):tn(.34,.25,.22),tn(.03,.045,.08)),z(i.fog.color,W?tn(.5,.43,.42):tn(.29,.22,.22),tn(.03,.045,.085)),s.y=Math.max(s.y,.02)*(1-m)+.015*m,q.kuv.value=1-m}else a.material.uniforms.kuv.value=1,a.material.uniforms.bul.value=1;if(g=M,v=!1,i.environmentIntensity=.85,!F)return;let C=c.fromScene(l,0,.1,100);i.environment=C.texture,h?.dispose(),h=C,p&&x(p)},b=M=>{let m=g;T(M?19.05:17.5,M?.97:0,M?.1:0),g=m},w=M=>{T(M,0,0,!1),u(M)};return f(Qu),{icSaat:b,disSaat:w,alaca:T,sahne:i,gunes:d,gok:a,gunesYon:s,saat:u,icOrtam:x,gece:S}}function nf(n,[t,e,i,s],r=.19){let o=t-.6,l=e-.55,c=Math.ceil((i-o+.6)/.1),h=Math.ceil((s-l+.6)/.1),d=new Uint8Array(c*h),f=w=>Math.round((w-o)/.1),p=w=>Math.round((w-l)/.1);for(let w=0;w<h;w++)for(let M=0;M<c;M++){let m=o+M*.1,A=l+w*.1;if(m<t||m>i||A<e||A>s)d[w*c+M]=1;else for(let F of n)if(m>F[0]-r&&m<F[2]+r&&A>F[1]-r&&A<F[3]+r){d[w*c+M]=1;break}}let g=(w,M)=>{let m=f(w),A=p(M);return m<0||A<0||m>=c||A>=h?-1:A*c+m},v=(w,M)=>{let m=g(w,M);return m<0||d[m]===1},x=w=>[o+w%c*.1,l+(w/c|0)*.1],u=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[1,-1,14],[-1,1,14],[-1,-1,14]],S=(w,M)=>{let m=g(w,M);if(m<0)return null;if(d[m]){let q=1e9,X=-1;for(let z=0;z<c*h;z++)if(!d[z]){let[W,st]=x(z),Q=(W-w)**2+(st-M)**2;Q<q&&(q=Q,X=z)}m=X}let A=new Int32Array(c*h).fill(1e9),F=new Int32Array(c*h).fill(-1),C=[[m]];A[m]=0;for(let q=0;q<C.length;q++)for(let X of C[q]||[]){if(A[X]<q)continue;let z=X%c,W=X/c|0;for(let[st,Q,$]of u){let ut=z+st,mt=W+Q,yt=mt*c+ut;if(ut<0||mt<0||ut>=c||mt>=h||d[yt]||$>10&&(d[W*c+ut]||d[mt*c+z]))continue;let Rt=q+$;Rt<A[yt]&&(A[yt]=Rt,F[yt]=X,(C[Rt]??=[]).push(yt))}}return{u:A,o:F}},T=(w,M)=>{let m=Math.hypot(M[0]-w[0],M[1]-w[1]),A=Math.ceil(m/.05);for(let F=1;F<A;F++)if(v(w[0]+(M[0]-w[0])*F/A,w[1]+(M[1]-w[1])*F/A))return!1;return!0};return{kapali:v,yol:(w,M,m,A)=>{let F=S(w,M);if(!F)return null;let C=1e9,q=-1;for(let W=0;W<c*h;W++)if(F.u[W]<1e9){let[st,Q]=x(W),$=(st-m)**2+(Q-A)**2+F.u[W]*1e-5;$<C&&(C=$,q=W)}if(q<0)return null;let X=[];for(let W=q;W>=0;W=F.o[W])X.push(x(W));X.push([w,M]),X.reverse();let z=[X[0]];for(let W=0;W<X.length-1;){let st=Math.min(X.length-1,W+90);for(;st>W+1&&!T(X[W],X[st]);)st--;z.push(X[st]),W=st}return z}}}var ap="http://www.w3.org/2000/svg",xo=new it,sf=(n,t,e)=>Math.max(n,Math.min(t,e));function op(n,t,{mobil:e,gorunur:i}){let s=[],r=!1,a=()=>{for(let u of s)u.el.remove();s=[]},o=u=>{a(),r=!1,s=u.map(({p:S,t:T,s:b,uzak:w=4.6,manzara:M,yer:m,blok:A})=>{let F=document.createElement("div"),C=document.createElementNS(ap,"svg"),q=document.createElement("div"),X=document.createElement("b"),z=document.createElement("span"),W=[0,1].map(()=>{let Q=document.createElementNS(ap,"polyline");return Q.setAttribute("pathLength",1),C.append(Q),Q}),st=document.createElement("i");return F.className="dirsek",q.className="kart",X.textContent=T,z.textContent=b||"",q.append(X),b&&q.append(z),F.append(C,st,q),n.append(F),{p:S,uzak:w,manzara:M,yer:m,blok:A,el:F,kart:q,n:st,c:W,w:q.offsetWidth,h:q.offsetHeight,gor:null,on:!1}})},l=()=>{if(r){r=!1;for(let u of s)u.on=!1,u.gor=null,u.el.classList.remove("acik")}},c=()=>{r=!0;for(let u of s)u.gor=null},h=(u,S,T,b,w,M,m)=>{let A=Math.min(64,b*.09),F=Math.min(96,w*.13),C=u.sag?S+A+34:S-A-34-u.w,q=(u.yuk?T-F:T+F)-u.h/2;C=sf(12,C,b-12-u.w),q=sf(M,q,w-m-u.h);let X=q+u.h/2,z=u.sag?C-S:S-C-u.w,W;if(z>14){let st=Math.min(z-10,Math.abs(X-T))*(u.sag?1:-1);W=[[S,T],[S+st,X],[u.sag?C:C+u.w,X]]}else{let st=sf(C+18,S+(u.sag?26:-26),C+u.w-18),Q=X<T?q+u.h:q,$=Math.min(Math.abs(st-S),Math.abs(Q-T)*.7);W=[[S,T],[st,T+Math.sign(Q-T)*$],[st,Q]]}return{kx:C,ky:q,q:W,ic:S>C-8&&S<C+u.w+8&&T>q-8&&T<q+u.h+8}},d=(u,S,T,b)=>u.kx<S.kx+b.w+10&&S.kx<u.kx+T.w+10&&u.ky<S.ky+b.h+10&&S.ky<u.ky+T.h+10,f=(u,S,[T,b],w=9)=>T>u.kx-w&&T<u.kx+S.w+w&&b>u.ky-w&&b<u.ky+S.h+w,p=(u,S,T)=>{for(let b=0;b<2;b++)for(let w=0;w<=8;w++)if(f(u,S,[T[b][0]+(T[b+1][0]-T[b][0])*w/8,T[b][1]+(T[b+1][1]-T[b][1])*w/8],4))return!0;return!1},g=(u,S,T)=>Math.sign((S[0]-u[0])*(T[1]-u[1])-(S[1]-u[1])*(T[0]-u[0])),v=(u,S)=>{for(let T=0;T<2;T++)for(let b=0;b<2;b++)if(g(u[T],u[T+1],S[b])!==g(u[T],u[T+1],S[b+1])&&g(S[b],S[b+1],u[T])!==g(S[b],S[b+1],u[T+1]))return!0;return!1};return{koy:o,sil:a,ac:c,kapat:l,yaz:(u,S,T,b)=>{if(!r||!s.length)return!1;let w=!1,M=!1,m=[];for(let A of s.sort((F,C)=>C.on-F.on)){let F=A.uz=A.p.distanceTo(t.position),C=null;(A.manzara?Math.hypot(A.yer.x-t.position.x,A.yer.z-t.position.z)<1.3:F<A.uzak&&F>.55)&&(xo.copy(A.p).project(t),xo.z<1&&Math.abs(xo.x)<.9&&Math.abs(xo.y)<.84&&(C=[(xo.x+1)/2*u,(1-xo.y)/2*S])),C&&(C[1]<T-30||C[1]>S-b+20)&&(C=null),A.y=C}for(let A of s){let F=A.y,C=A.uz;F&&A.gor===null&&(w?(M=!0,F=null):(A.gor=A.manzara||i(A.p,C,A.blok),w=!0)),F&&(!A.gor||m.length>1)&&(F=null);let q=null;if(F){let X=!1,z=()=>(q=h(A,...F,u,S,T,b),!q.ic&&!m.some(W=>d(q,W.r,A,W.k)||p(q,A,W.r.q)||p(W.r,W.k,q.q)||v(q.q,W.r.q))&&!(X&&s.some(W=>W!==A&&W.y&&W.gor!==!1&&f(q,A,W.y))));if(A.on)z()||(q=null);else{let W=[[F[0]<u/2,F[1]>S*.34],[F[0]<u/2,F[1]<=S*.34],[F[0]>=u/2,F[1]>S*.34],[F[0]>=u/2,F[1]<=S*.34]];q=null;for(X of[!0,!1]){for(let[st,Q]of W){if(A.sag=st,A.yuk=Q,z())break;q=null}if(q)break}}}if(q){m.push({k:A,r:q});let X=q.q.map(z=>z.map(W=>W.toFixed(1)).join()).join(" ");for(let z of A.c)z.setAttribute("points",X);A.n.style.transform=`translate(${q.q[0][0]}px,${q.q[0][1]}px)`,A.kart.style.translate=`${q.kx.toFixed(1)}px ${q.ky.toFixed(1)}px`,A.kart.style.setProperty("--k",(q.q[1][0]<q.kx+A.w/2?-1:1)*8+"px")}!!q!==A.on&&(A.on=!!q,A.el.style.setProperty("--g",(m.length-1)*110+"ms"),q&&A.el.offsetWidth,A.el.classList.toggle("acik",A.on))}return M},acikMi:()=>r,liste:()=>s}}function lp(){let n={k:{value:0}},t=new Hr,e=new Er(-1,1,1,-1,0,1),i=new Mn(new Sr(2,2),new Ei({uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float k;varying vec2 v;void main(){float d=dot(v,v);gl_FragColor=vec4(mix(vec3(.030,.018,.060),vec3(.008,.006,.020),smoothstep(0.,1.6,d)),k*mix(.86,.97,smoothstep(.1,1.7,d)));}"}));return i.frustumCulled=!1,t.add(i),(s,r)=>{if(r<=.002)return;n.k.value=r;let a=s.autoClear,o=s.shadowMap.needsUpdate;s.autoClear=!1,s.render(t,e),s.autoClear=a,s.shadowMap.needsUpdate=o}}var yo=(...n)=>new it(...n),Hx=n=>n<.5?4*n**3:1-(2-2*n)**3/2,cp=2.16,Vx=5.5;function up(n){n.traverse(t=>{let e=t.material;if(e&&!e.transparent&&(e.shadowSide=On),!e?.isMeshStandardMaterial||e.transparent||e.side!==cs||e.userData.kesit)return;let i=e.onBeforeCompile,s=e.customProgramCacheKey();e.userData.kesit=!0,e.onBeforeCompile=function(r,a){i.call(e,r,a),r.vertexShader=r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
#ifdef DOUBLE_SIDED
if(dot(transformedNormal,mvPosition.xyz)>0.)gl_Position=projectionMatrix*vec4(mvPosition.xyz-normalize(transformedNormal)*.0013,1.);
#endif`),r.fragmentShader=r.fragmentShader.replace(/\bplane\b/g,"duzlem").replace("#include <dithering_fragment>",`#include <dithering_fragment>
#ifdef DOUBLE_SIDED
if(!gl_FrontFacing)gl_FragColor=vec4(.13,.14,.17,1.);
#endif`)},e.customProgramCacheKey=()=>s+"|kesit"})}function hp({ren:n,sahne:t,blok:e,kam:i}){let s=null,r=lp(),a=new Ii(yo(0,1,0),0),o=new Ii(yo(0,-1,0),0),l=new Ii(yo(0,-1,0),0),c=new Mn(new Bs(1,1,1),new ji({color:13223355,roughness:.93}));c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.visible=!1,t.add(c);let h=new Mn(new Bs(1,1,1),c.material);h.matrixAutoUpdate=!1,h.receiveShadow=!0,h.visible=!1,t.add(h),n.localClippingEnabled=!0;let d=(w,M)=>w.traverse(m=>{let A=m.material;A&&(A.clippingPlanes=M?[l]:null,A.clipShadows=M,A.userData.kesit&&(A.side=M?On:cs),A.needsUpdate=!0)}),f=({Y:w,ic:M,kat:m})=>{x();let A=e.getObjectByName(w.blok),F=w.o.y-.2;return s={Y:w,ic:M,B:A,f:F,k:0,b:0,s:0,e:0,t:M.kat2?1:0,a:{},y0:A.position.y},o.constant=F,d(M.g,!0),c.matrix.copy(A.matrixWorld).multiply(new rn().compose(yo((m.min.x+m.max.x)/2,F-.13,(m.min.z+m.max.z)/2),new Li,yo(m.max.x-m.min.x-.06,.26,m.max.z-m.min.z-.06))),c.updateMatrixWorld(!0),c.matrixWorld.copy(c.matrix),p(),s},p=()=>{let{Y:w,ic:M,b:m}=s,A=Vx*m;M.g.matrix.copy(w.m),M.g.matrix.elements[13]+=A,M.g.updateMatrixWorld(!0),l.constant=w.o.y+cp+Bn*s.t-(cp+.35)*s.e+A;let F=ri[M.tip].yama;F&&(h.matrixWorld.copy(M.g.matrix).multiply(new rn().makeTranslation(F[3],F[4],F[5])).scale(yo(F[0],F[1],F[2])),h.matrix.copy(h.matrixWorld)),s.boru&&(s.boru.matrix.copy(w.m),s.boru.matrix.elements[13]+=s.boru.userData.y||0,s.boru.updateMatrixWorld(!0))},g=(w,M,m,A=0)=>{s&&(m<=0?(s[w]=M,delete s.a[w],p()):s.a[w]={bas:s[w],son:M,t0:performance.now()+A,sure:m})},v=()=>{if(!s)return!1;let w=performance.now(),M=!1;for(let m in s.a){let A=s.a[m],F=Math.max(0,Math.min(1,(w-A.t0)/A.sure));s[m]=A.bas+(A.son-A.bas)*Hx(F),F>=1?delete s.a[m]:M=!0}return p(),M&&s.b!==s.bg&&(n.shadowMap.needsUpdate=!0),s.bg=s.b,M},x=()=>{if(!s)return;let{ic:w,B:M}=s;d(w.g,!1),w.g.matrix.copy(s.Y.m),w.g.updateMatrixWorld(!0),w.g.visible=!1,M.visible=!0,c.visible=h.visible=!1,s.boru&&(s.boru.visible=!1),s=null},u=()=>{let{B:w,ic:M,k:m,f:A}=s;if(m<=0){M.g.visible=c.visible=h.visible=!1,s.golge=!1,s.boru&&(s.boru.visible=!1),w.visible=!0,n.render(t,i);return}w.visible=!1,M.g.visible=c.visible=!0,M.g.visible=s.e<1,h.visible=!!ri[M.tip].yama&&s.b<.002,s.golge||(s.golge=!0,n.shadowMap.needsUpdate=!0),s.boru&&(s.boru.visible=!1),n.render(t,i);let F=[...t.children,...e.children].filter(C=>C.visible&&!C.isLight&&C!==e);for(let C of F)C.visible=!1;if(w.visible=!0,n.autoClear=!1,n.clippingPlanes=[o],n.render(t,i),m<1){let C=46*m;w.position.y=s.y0+C,w.updateMatrixWorld(!0),a.constant=-(A+C),n.clippingPlanes=[a];let q=n.getContext();q.depthRange(0,1-1e-5),n.render(t,i),q.depthRange(0,1),w.position.y=s.y0,w.updateMatrixWorld(!0)}n.clippingPlanes=[],w.visible=!1,r(n,s.s),s.boru&&s.b>.002&&(n.autoClear=!1,s.boru.visible=!0,n.render(t,i)),n.autoClear=!0;for(let C of F)C.visible=!0;s.boru&&(s.boru.visible=!1)};return{basla:f,bitir:x,adim:v,ciz:u,git:g,hazirla:async()=>{let{ic:w,B:M}=s,m=X=>new Promise(z=>setTimeout(z,X)),A=performance.now()+15e3;for(n.compile(w.g,i,t),n.compile(c,i,t),n.clippingPlanes=[o],n.compile(M,i,t),n.clippingPlanes=[];performance.now()<A&&n.info.programs.some(X=>!X.isReady());)await m(16);if(!s)return;let F=s.k;s.k=.5,p(),u(),s.k=F,n.shadowMap.needsUpdate=!0,u();let C=n.getContext(),q=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);for(C.flush();q&&performance.now()<A&&C.getSyncParameter(q,C.SYNC_STATUS)!==C.SIGNALED&&!C.isContextLost();)await m(16);q&&C.deleteSync(q)},isitHazirla:async w=>{let M=performance.now()+15e3;for(n.compile(w,i,t);performance.now()<M&&n.info.programs.some(C=>!C.isReady());)await new Promise(C=>setTimeout(C,16));if(!s)return;let{s:m,b:A,boru:F}=s;s.boru=w,s.s=.02,s.b=.02,p(),u(),Object.assign(s,{s:m,b:A,boru:F}),p(),u()},kaydir:w=>{if(s)for(let M in s.a)s.a[M].t0+=w},al:()=>s}}var fp=JSON.parse('{"cevre":[[3,40,[[300,0,0,4,4,16,4],[-300,0,0,32,4]]],[24,20,[[-300,0,0,12,4]]],[25,363,[[300,0,0,24,4],[-300,0,0,32,4]]],[22,69270,[[0,300,0,50,4,96,4,2370,4,96,4,2370,4,96,4,2370,4,96,4,2370,4,96,4,2370,4,96,4]]],[1,17285,[[-600,0,0,588,4]]]],"blok":[[0,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[8,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[16,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[24,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[32,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[40,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[48,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[56,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[64,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[72,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[80,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[88,12004,[[0,-300,0,24,4,68,4,932,4,128,4,7908,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,7956,4,524,4,2316,4],[-300,0,0,172,8,20,4,852,8,8028,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,7972,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,7500,8,464,4,52,4],[0,0,600,9592,4]]],[1,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[9,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[17,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[25,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[33,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[41,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[49,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[-270,0,-130,20542,4,828,4,508,4],[-293,-51,42,23270,4]]],[57,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[-260,-142,-50,22688,1,1,2,568,3],[268,-51,-126,22738,3,469,1,1,2]]],[65,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[-187,0,235,20572,4,768,4,568,4],[-260,-142,-50,23260,3]]],[73,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[-187,0,235,20572,4,768,4,568,4],[-260,-142,-50,23260,3]]],[81,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[293,51,-42,22608,1,1,2],[-175,-205,-132,23250,1,1,2]]],[89,30572,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1348,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,827,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,12904,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,247,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,1180,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3980,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3308,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1396,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[293,51,-42,22608,1,1,2],[-175,-205,-132,22698,3]]],[4,1016,[[0,0,-300,444,4,116,4,116,4]]],[12,1016,[[0,0,-300,444,4,116,4,116,4]]],[20,1016,[[0,0,-300,444,4,116,4,116,4]]],[28,1016,[[0,0,-300,444,4,116,4,116,4]]],[36,1016,[[0,0,-300,444,4,116,4,116,4]]],[44,1016,[[0,0,-300,444,4,116,4,116,4]]],[52,1016,[[0,0,-300,444,4,116,4,116,4]]],[60,1016,[[0,0,-300,444,4,116,4,116,4]]],[68,1016,[[0,0,-300,444,4,116,4,116,4]]],[76,1016,[[0,0,-300,444,4,116,4,116,4]]],[84,1016,[[0,0,-300,444,4,116,4,116,4]]],[92,1016,[[0,0,-300,444,4,116,4,116,4]]],[5,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[13,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[21,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[29,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[37,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[45,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[53,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[61,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[69,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[77,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[85,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]],[93,6400,[[0,300,0,20,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,442,6,4282,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,12,20,6],[0,-300,0,1812,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,1946,6,26,6,26,6,26,6,26,12,20,12,20,12,20,12,20,12,20,12,1268,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,600,0,3188,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6],[0,-600,0,5780,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6,26,6]]]],"ic-villa":[[1,49461,[[0,0,-240,6071,51],[0,0,120,10206,51],[0,0,-120,10991,51,3879,34,1205,51],[0,120,0,11678,32,7080,9,820,15,13629,6,5758,44,6566,4],[0,240,0,27765,15,18757,54],[120,0,0,33053,34,12518,4,864,10],[-120,0,0,34795,34,10796,4],[0,-120,0,45633,4]]],[2,57816,[[-120,0,0,24,4,1124,4,164,4,208,4,92,4,1484,4,48,4,332,4,44,4,136,4,48,4,116,4,784,4,668,4,421,2,2,2,437,4,20,4,880,4,668,4,932,4,421,2,2,2,437,4,112,4,44,4,1604,4,133,2,2,2,6827,4,1222,4,6360,4,10442,4,20,4,20,4,20,4,20,4,20,4,270,4,20,4,20,4,20,4,20,4,20,4,6238,4,284,4,570,4,20,4,20,4,20,4,20,4,20,4],[0,0,120,40,4,188,4,932,4,620,4,44,4,620,4,44,4,580,4,84,4,92,4,188,4,92,4,188,4,860,4,1652,4,932,4,2396,4,44,4,23460,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,308,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,308,4,20,4,20,4,20,4,20,4,20,4,270,4,20,4,20,4,20,4,20,4,20,4,434,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,308,4,20,4,20,4,20,4,20,4,20,4,240,4,20,4,20,4,20,4,20,4,20,4],[0,-120,0,224,4,73,2,2,2,234,2,2,2,90,2,2,2,349,4,116,4,44,4,116,4,212,4,20,4,20,4,116,4,20,4,20,4,20,4,169,2,2,2,234,2,2,2,229,4,20,4,169,2,2,2,234,2,2,2,229,4,44,4,20,4,140,4,20,4,20,4,68,4,20,4,44,4,212,4,68,4,20,4,68,4,116,4,92,4,188,4,92,4,20,4,44,4,44,4,92,4,68,4,20,4,68,4,20,4,548,4,20,4,361,2,2,2,90,2,2,2,421,4,44,4,860,4,20,4,361,2,2,2,253,4,44,4,20,4,20,4,73,2,2,2,733,4,20,4,20,4,433,2,2,2,493,4,20,4,20,4,20,4,692,4,97,2,2,2,90,2,2,2,234,2,2,2,397,4,20,4,29368,4,20,4],[0,120,0,228,4,764,4,116,4,44,4,116,4,212,4,20,4,20,4,116,4,20,4,20,4,20,4,644,4,20,4,644,4,20,4,20,4,20,4,140,4,20,4,20,4,68,4,20,4,44,4,212,4,68,4,20,4,68,4,116,4,92,4,92,4,92,4,92,4,20,4,44,4,44,4,92,4,68,4,20,4,68,4,20,4,548,4,20,4,884,4,44,4,860,4,20,4,44,4,620,4,20,4,20,4,812,4,20,4,20,4,836,4,92,4,20,4,740,4,836,4,21142,4,20,4,20,4,20,4,8174,4,20,4],[0,-240,0,397,2,2,2,1381,4,44,4,620,4,620,4,1076,4,1297,2,2,2,90,2,2,2,1645,4,73,2,2,2,90,2,2,2,666,2,2,2,138,2,2,2,90,2,2,2,546,2,2,2,90,2,2,2,138,2,2,2,738,2,2,2,90,2,2,2,138,2,2,2,90,2,2,2,1165,4,20,4,73,2,2,2,90,2,2,2,20895,4],[120,0,0,964,4,164,4,284,4,104,4,212,4,752,4,956,4,44,4,44,4,164,4,572,4,272,4,32,4,116,4,20,4,584,4,481,2,2,2,2893,4,44,4,932,4,44,4,680,4,920,4,193,2,2,2,6751,4,1222,4,6360,4,10434,4,20,4,20,4,20,4,20,4,20,4,270,4,20,4,20,4,20,4,20,4,20,4,7100,4,20,4,20,4,20,4,20,4,20,4],[0,0,240,984,4,188,4,452,4,68,4,668,4,20,4,668,4,500,4,188,4,572,4,20,4,92,4,2636,4,668,4,908,4,20,4,956,4,620,4,68,4,908,4,20,4],[0,0,-240,1108,4,164,4,428,4,1388,4,20,4,548,4,164,4,572,4,932,4,1724,4,20,4,644,4,20,4,1940,4,20,4,548,4,68,4,956,4,20,4],[0,0,-120,1148,4,188,4,196,4,188,4,36,4,44,4,556,4,60,4,44,4,556,4,684,4,140,4,92,4,92,4,92,4,140,4,244,4,68,4,4956,4,860,4,7874,4,1222,4,13556,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,308,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,308,4,20,4,20,4,20,4,20,4,20,4,270,4,20,4,20,4,20,4,20,4,20,4,442,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,308,4,20,4,20,4,20,4,20,4,20,4,240,4,20,4,20,4,20,4,20,4,20,4],[-240,0,0,1560,4,92,4,20,4,92,4,2804,4,92,4,2444,4,20,4,668,4],[0,240,0,1788,4,44,4,620,4,44,4,7220,4,20,4,1580,4,20,4],[0,-360,0,2005,2,2,2,234,2,2,2,253,4,169,2,2,2,4938,2,2,2,3162,2,2,2,882,2,2,2,90,2,2,2,20679,4,20,4,20,4],[0,-480,0,2917,2,2,2],[240,0,0,7852,4,20,4,1333,2,2,2,409,4]]],[3,12313,[[0,120,0,456,4],[0,0,-120,1003,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,3045,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,5,30,1548,28],[-120,0,0,4337,30,1449,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,830,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2],[120,0,0,4367,30,1435,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,798,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2],[0,-120,0,4397,20],[-240,0,0,4742,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2],[240,0,0,4758,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2],[0,0,120,4806,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,51,30,1490,28],[0,0,-240,5752,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,830,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2],[0,0,240,5768,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,798,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2]]],[8,3590,[[120,0,0,2004,4,20,4,20,4,20,4,24,4,20,4,20,4,20,4],[-120,0,0,2008,4,20,4,20,4,20,4,16,4,20,4,20,4,20,4],[0,0,120,2196,4,20,4,20,4,20,4,500,22,256,4,20,4],[0,0,-120,2200,4,20,4,20,4,20,4,778,4,20,4]]],[0,63147,[[-120,0,0,13164,4,20,6,146,6,672,6],[0,0,-240,13468,6],[120,0,0,13690,6],[0,-120,0,14030,18],[0,120,0,14048,18]]],[9,37062,[[-240,0,0,0,4,188,4,860,4,2300,4,188,4,284,4,572,4,188,4,236,4,188,4],[240,0,0,4,4,188,4,860,4,2300,4,188,4,284,4,572,4,188,4,236,4,188,4],[0,0,240,480,4,284,4,3260,4],[0,0,-240,484,4,284,4,3260,4],[-120,0,0,3072,4,20736,4,20,4,20,4,20,4,20,4,20,4,372,4,20,4,112,4,20,4,20,4,20,4,244,4,20,4],[0,0,120,4272,4,1052,4,332,4,188,4,19052,4,20,4,116,4,20,4,2966,4,20,4],[0,0,-120,4276,4,1052,4,332,4,188,4,19052,4,20,4,116,4,20,4,2966,4,20,4],[0,120,0,4332,4,4884,4,15628,4],[0,-120,0,9216,4],[0,-240,0,22582,4],[120,0,0,23808,4,20,4,20,4,20,4,20,4,20,4,372,4,20,4,120,4,20,4,20,4,20,4,244,4,20,4]]],[5,8806,[[-120,0,0,5,2,2,2,90,2,2,2,282,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,186,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,181,14,524,14],[120,0,0,21,2,2,2,90,2,2,2,282,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,186,2,2,2,90,2,2,2,90,2,2,2,90,2,2,2,179,14,524,14],[0,0,120,261,2,2,2,90,2,2,2,474,2,2,2],[0,0,-120,277,2,2,2,90,2,2,2,474,2,2,2]]],[7,85688,[[0,-120,0,26855,4,44,4,17058,4,44,4,17301,4,44,4],[0,120,0,26859,4,44,4,17058,4,44,4,17301,4,44,4]]],[14,7312,[[0,120,0,96,4,20,4,20,4,20,4,20,4,20,4]]]],"cevre-m":[[3,40,[[300,0,0,4,4,16,4],[-300,0,0,32,4]]],[24,20,[[-300,0,0,12,4]]],[25,363,[[300,0,0,24,4],[-300,0,0,32,4]]],[22,29438,[[0,300,0,50,4,96,4,2370,4,96,4,2370,4,96,4,2370,4,96,4,2370,4,96,4,2370,4,96,4]]],[1,7677,[[-600,0,0,588,4]]]],"blok-m":[[0,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[8,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[16,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[24,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[32,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[40,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[48,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[56,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[64,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[72,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4],[44,39,-294,5548,3],[287,-39,-79,5708,1,1,2]]],[80,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[88,6788,[[0,-300,0,24,4,68,4,932,4,128,4,3172,4,44,4,524,4],[0,300,0,64,4,968,4,128,4,3220,4,524,4,1836,4],[-300,0,0,172,8,20,4,852,8,3292,8,564,4],[300,0,0,584,8],[0,0,-300,1024,8,124,8,3236,4,468,4],[0,-600,0,1064,4],[0,600,0,1068,4],[0,0,300,1612,4,2764,8,464,4,52,4],[0,0,600,4856,4]]],[1,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[9,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[17,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[25,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[33,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[41,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[49,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4]]],[57,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[287,87,-8,16296,4,234,4],[-244,87,151,16326,1,1,2],[-287,-87,8,16574,4]]],[65,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[287,87,-8,16296,4],[-244,87,151,16326,1,1,2]]],[73,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[244,-87,-151,16366,3,175,1,1,2],[-244,87,151,16504,3]]],[81,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[244,-87,-151,16366,3,175,1,1,2],[-244,87,151,16504,4]]],[89,19832,[[-300,0,0,8,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,904,4,208,4,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,3180,4,44,4,20,4,24,4,20,4,20,4,1060,4,20,4],[0,-300,0,64,4,92,4,44,4,1164,4,44,4,20,4,68,4,92,4,92,4,92,4,116,4,92,4,140,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,92,4,92,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,68,4,92,4,664,4,68,4,116,4,20,4,20,4,68,4,68,4,68,4,68,4,44,4,20,4,20,4,68,4,68,4,44,4,20,4,20,4,8,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,47,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,539,4,20,4,44,4,44,4,20,4,20,4,44,4,44,4,8776,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,107,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3,7,3],[0,600,0,92,4,92,4],[0,-900,0,232,4,20,4],[-600,0,0,252,4,20,4,1016,4,3616,4,20,4,20,4],[0,-600,0,1304,4,908,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,260,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,904,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4,44,4,20,4,44,4,20,4,140,4,20,4,44,4,20,4],[0,300,0,1404,4,20,4,20,4,92,4,92,4,92,4,92,4,116,4,92,4,140,4,68,4,92,4,140,4,92,4,188,4,68,4,92,4,140,4,92,4,164,4,92,4,640,4,68,4,236,4,68,4,68,4,92,4,140,4,92,4,892,4,20,4,116,4,20,4],[300,0,0,1656,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,40,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,64,4,24,4,16,8,16,8,3692,4,20,4],[0,0,-300,2280,4,24,4,16,8,16,8,160,4,24,4,16,8,16,8,112,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,3020,4,20,4],[0,0,-600,2376,8,16,8,16,8,184,8,16,8,16,8,304,8,16,8,16,8],[0,0,300,3120,4,24,4,16,8,16,8,88,4,24,4,16,8,16,8,16,4,24,4,16,8,16,8,828,8,16,8,16,8,232,4,68,4,24,4,20,4,20,4,1108,4,20,4],[0,0,600,3216,8,16,8,16,8,1404,4,20,4,20,4],[0,0,900,4628,4],[-244,87,151,16504,4]]],[4,888,[[0,0,-300,316,4,116,4,116,4]]],[12,888,[[0,0,-300,316,4,116,4,116,4]]],[20,888,[[0,0,-300,316,4,116,4,116,4]]],[28,888,[[0,0,-300,316,4,116,4,116,4]]],[36,888,[[0,0,-300,316,4,116,4,116,4]]],[44,888,[[0,0,-300,316,4,116,4,116,4]]],[52,888,[[0,0,-300,316,4,116,4,116,4]]],[60,888,[[0,0,-300,316,4,116,4,116,4]]],[68,888,[[0,0,-300,316,4,116,4,116,4]]],[76,888,[[0,0,-300,316,4,116,4,116,4]]],[84,888,[[0,0,-300,316,4,116,4,116,4]]],[92,888,[[0,0,-300,316,4,116,4,116,4]]],[5,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[13,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[21,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[29,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[37,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[45,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[53,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[61,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[69,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[77,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[85,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]],[93,4000,[[0,300,0,12,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,276,4,2676,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,8,12,4],[0,-300,0,1132,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,1216,4,16,4,16,4,16,4,16,8,12,8,12,8,12,8,12,8,12,8,792,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,600,0,1992,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4],[0,-600,0,3612,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4,16,4]]]],"ic-villa-m":[[1,20895,[[0,0,-240,2222,20],[0,0,120,3576,20],[0,0,-120,3896,20,1433,20,482,20],[0,120,0,4146,18,2617,4,322,6,5168,4,2282,24,2480,4],[0,240,0,10155,6,7810,54],[120,0,0,12177,20,4842,4,864,10],[-120,0,0,12823,20,4216,4],[0,-120,0,17067,4]]],[2,36204,[[-120,0,0,24,4,692,4,164,4,208,4,92,4,908,4,48,4,332,4,44,4,136,4,48,4,116,4,784,4,380,4,212,4,144,4,20,4,376,4,380,4,428,4,212,4,144,4,112,4,44,4,812,4,68,4,6030,4,434,4,3852,4,5958,4,20,4,20,4,20,4,20,4,20,4,270,4,20,4,20,4,20,4,20,4,20,4,3790,4,140,4,354,4,20,4,20,4,20,4,20,4,20,4],[0,0,120,40,4,188,4,500,4,620,4,44,4,332,4,44,4,292,4,84,4,92,4,188,4,92,4,188,4,860,4,860,4,428,4,1100,4,44,4,14672,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,92,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,92,4,20,4,20,4,20,4,20,4,20,4,270,4,20,4,20,4,20,4,20,4,20,4,434,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,92,4,20,4,20,4,20,4,20,4,20,4,240,4,20,4,20,4,20,4,20,4,20,4],[0,-120,0,224,4,44,4,92,4,20,4,164,4,116,4,44,4,116,4,212,4,20,4,20,4,116,4,20,4,20,4,20,4,140,4,92,4,116,4,20,4,140,4,92,4,116,4,44,4,20,4,140,4,20,4,20,4,68,4,20,4,44,4,212,4,68,4,20,4,68,4,116,4,92,4,188,4,92,4,20,4,44,4,44,4,92,4,68,4,20,4,68,4,20,4,68,4,92,4,92,4,20,4,188,4,20,4,164,4,44,4,44,4,92,4,332,4,20,4,68,4,140,4,44,4,20,4,20,4,44,4,260,4,20,4,20,4,188,4,236,4,20,4,20,4,20,4,404,4,68,4,20,4,92,4,140,4,20,4,19436,4,20,4],[0,120,0,228,4,44,4,20,4,260,4,116,4,44,4,116,4,212,4,20,4,20,4,116,4,20,4,20,4,20,4,140,4,20,4,92,4,92,4,20,4,140,4,20,4,92,4,92,4,20,4,20,4,20,4,140,4,20,4,20,4,68,4,20,4,44,4,212,4,68,4,20,4,68,4,116,4,92,4,92,4,92,4,92,4,20,4,44,4,44,4,92,4,68,4,20,4,68,4,20,4,44,4,20,4,188,4,20,4,92,4,20,4,92,4,164,4,44,4,44,4,20,4,92,4,188,4,20,4,44,4,44,4,92,4,188,4,20,4,20,4,44,4,20,4,92,4,140,4,20,4,20,4,68,4,20,4,68,4,20,4,140,4,92,4,20,4,116,4,92,4,236,4,68,4,20,4,68,4,20,4,140,4,116,4,20,4,92,4,12906,4,20,4,20,4,20,4,6238,4,20,4],[0,-240,0,296,4,1052,4,44,4,332,4,332,4,1076,4,980,4,20,4,380,4,92,4,188,4,20,4,44,4,452,4,68,4,20,4,260,4,20,4,68,4,380,4,20,4,68,4,20,4,620,4,20,4,44,4,20,4,13002,4],[120,0,0,532,4,164,4,284,4,104,4,212,4,464,4,668,4,44,4,44,4,164,4,572,4,272,4,32,4,116,4,20,4,296,4,212,4,1364,4,44,4,428,4,44,4,392,4,416,4,68,4,6014,4,434,4,3852,4,5950,4,20,4,20,4,20,4,20,4,20,4,270,4,20,4,20,4,20,4,20,4,20,4,4292,4,20,4,20,4,20,4,20,4,20,4],[0,0,240,552,4,188,4,452,4,68,4,380,4,20,4,380,4,500,4,188,4,572,4,20,4,92,4,1340,4,380,4,404,4,20,4,452,4,332,4,68,4,404,4,20,4],[0,0,-240,676,4,164,4,428,4,812,4,20,4,548,4,164,4,572,4,644,4,716,4,20,4,356,4,20,4,932,4,20,4,260,4,68,4,452,4,20,4],[0,0,-120,716,4,188,4,196,4,188,4,36,4,44,4,268,4,60,4,44,4,268,4,684,4,140,4,92,4,92,4,92,4,140,4,244,4,68,4,2364,4,572,4,6506,4,434,4,7212,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,92,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,92,4,20,4,20,4,20,4,20,4,20,4,270,4,20,4,20,4,20,4,20,4,20,4,442,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,92,4,20,4,20,4,20,4,20,4,20,4,240,4,20,4,20,4,20,4,20,4,20,4],[-240,0,0,1128,4,92,4,20,4,92,4,2228,4,92,4,1148,4,20,4,380,4],[0,240,0,1356,4,44,4,332,4,44,4,4340,4,20,4,788,4,20,4],[0,-360,0,1472,4,92,4,212,4,68,4,3212,4,1652,4,380,4,20,4,12930,4,20,4,20,4],[0,-480,0,1952,4],[240,0,0,5260,4,20,4,560,4,176,4]]],[3,6417,[[0,120,0,456,4],[0,0,-120,938,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,20,4,1843,4,20,4,20,4,20,4,20,4,20,34,900,28],[-120,0,0,2557,30,964,4,20,4,20,4,20,4,20,4,20,4,532,4,20,4,20,4,20,4,20,4,20,4],[120,0,0,2587,30,938,4,20,4,20,4,20,4,20,4,20,4,524,4,20,4,20,4,20,4,20,4,20,4],[0,-120,0,2617,20],[-240,0,0,2957,4,20,4,20,4,20,4,20,4,20,4],[240,0,0,2961,4,20,4,20,4,20,4,20,4,20,4],[0,0,120,2973,4,20,4,20,4,20,4,20,4,20,4,34,30,842,28],[0,0,-240,3535,4,20,4,20,4,20,4,20,4,20,4,532,4,20,4,20,4,20,4,20,4,20,4],[0,0,240,3539,4,20,4,20,4,20,4,20,4,20,4,524,4,20,4,20,4,20,4,20,4,20,4]]],[8,3014,[[120,0,0,1932,4,20,4,20,4,20,4,24,4,20,4,20,4,20,4],[-120,0,0,1936,4,20,4,20,4,20,4,16,4,20,4,20,4,20,4],[0,0,120,2124,4,20,4,20,4,20,4,140,22,256,4,20,4],[0,0,-120,2128,4,20,4,20,4,20,4,418,4,20,4]]],[0,23419,[[-120,0,0,4704,4,20,6,146,6,672,6],[0,0,-240,5008,6],[120,0,0,5230,6],[0,-120,0,5570,18],[0,120,0,5588,18]]],[9,24470,[[-240,0,0,0,4,116,4,644,4,1292,4,116,4,212,4,428,4,116,4,164,4,116,4],[240,0,0,4,4,116,4,644,4,1292,4,116,4,212,4,428,4,116,4,164,4,116,4],[0,0,240,336,4,212,4,1964,4],[0,0,-240,340,4,212,4,1964,4],[-120,0,0,1848,4,15384,4,20,4,20,4,20,4,20,4,20,4,308,4,20,4,112,4,20,4,20,4,20,4,212,4,20,4],[0,0,120,2688,4,764,4,188,4,116,4,14468,4,20,4,116,4,20,4,1478,4,20,4],[0,0,-120,2692,4,764,4,188,4,116,4,14468,4,20,4,116,4,20,4,1478,4,20,4],[0,120,0,2748,4,3860,4,11564,4],[0,-120,0,6608,4],[0,-240,0,16622,4],[120,0,0,17232,4,20,4,20,4,20,4,20,4,20,4,308,4,20,4,120,4,20,4,20,4,20,4,212,4,20,4]]],[5,5278,[[-120,0,0,0,4,20,4,68,4,20,4,20,4,20,4,44,4,20,4,20,4,20,4,44,14,452,14,1416,8],[120,0,0,4,4,20,4,68,4,20,4,20,4,20,4,44,4,20,4,20,4,20,4,54,14,452,14,1394,8],[0,0,120,64,4,20,4,116,4],[0,0,-120,68,4,20,4,116,4]]],[7,22232,[[0,-120,0,7371,4,44,4,4222,4,44,4,4549,4,44,4],[0,120,0,7375,4,44,4,4222,4,44,4,4549,4,44,4]]],[14,6352,[[0,120,0,96,4,20,4,20,4,20,4,20,4,20,4]]]]}');function $u(n,t,e){let i=fp[t+(e?"-m":"")];if(!i)return;let s=0,r=0,a=[];n.traverse(o=>{o.isMesh&&o.geometry?.attributes.position&&a.push(o)});for(let[o,l,c]of i){let h=a[o]?.geometry.attributes.position;if(!a[o]?.geometry.attributes.isikYer){if(!h||h.count!==l){r++;continue}for(let[d,f,p,...g]of c){let v=0;for(let x=0;x<g.length;x+=2){v+=g[x];for(let u=0;u<g[x+1];u++,v++)h.setXYZ(v,h.getX(v)+d/1e5,h.getY(v)+f/1e5,h.getZ(v)+p/1e5),s++}}h.needsUpdate=!0}}(window.__yama??={})[t]=[s,r],r&&console.warn("yama uymadı",t,r)}var th={value:0},xa={value:0},vo={value:0},Qr=n=>Number(n).toFixed(3),dp=n=>`vec3(${n.map(Qr)})`,Gx=gi?`
uniform float uAk,uAkT;varying vec3 vAkW;
vec3 akYer(vec3 p,out float no){float z=p.z<${Qr(gi.bosluk[0])}?p.z+${Qr(gi.bosluk[1])}:p.z;no=clamp(floor((-z+${Qr(gi.orta)})/${Qr(gi.aralik)}+.5),0.,${Qr(gi.sayi-1)});return vec3(p.x,p.y,z+no*${Qr(gi.aralik)});}
float akN(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);vec4 h=fract(sin(vec4(dot(i,vec2(41.3,289.1)),dot(i+vec2(1,0),vec2(41.3,289.1)),dot(i+vec2(0,1),vec2(41.3,289.1)),dot(i+1.,vec2(41.3,289.1))))*43758.5453);return mix(mix(h.x,h.y,q.x),mix(h.z,h.w,q.x),q.y);}
vec3 akLamba(vec3 p,vec3 n,vec3 l,vec3 c,float r){vec3 d=l-p;float u=length(d);return c*(max(dot(n,d/u),0.)*.82+.18)*pow(clamp(1.-u/r,0.,1.),2.)*2.2/(1.+u*u*.22);}
bool akEv(vec3 p,float e){${gi.icHacim}}
vec3 akIsik(vec3 w,vec3 n){float no;vec3 p=akYer(w,no),e=vec3(0.);
${gi.lamba.map(n=>`e+=akLamba(p,n,${dp(n.yer)},${dp(n.renk)},${Qr(n.uzak)})${n.su?"*(.62+.9*akN(p.zy*2.3+vec2(uAkT*.35,uAkT*.22))*akN(p.zy*4.1-vec2(uAkT*.5,0.)))":""};`).join(`
`)}
return e*(1.-smoothstep(6.45,6.8,p.y));}`:"";function rf(n){gi&&n.traverse(t=>{for(let e of[t.material].flat()){if(!e?.isMeshStandardMaterial||e.userData.aksam||gi.haric.includes(e.name))continue;e.userData.aksam=!0;let i=e.onBeforeCompile,s=e.customProgramCacheKey(),r=e.name===gi.cam?1:e.name===gi.oda?2:e.name===gi.perde?3:e.name===gi.havuz?4:e.name===gi.su?5:0;e.onBeforeCompile=function(a,o){i.call(e,a,o),a.uniforms.uAk=xa,a.uniforms.uAkT=vo,a.uniforms.uIcZ=th,a.vertexShader=`varying vec3 vAkW;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vAkW=(modelMatrix*q).xyz;}`);let l=["outgoingLight+=diffuseColor.rgb*akIsik(vAkW,nW)*uAk;","float no;vec3 q=akYer(vAkW,no);float ev=akN(vec2(no*7.3,floor(q.y/3.15)*3.1+floor(q.z/2.6)*1.7));float yan=step(.22,ev)*uAk;outgoingLight=mix(outgoingLight,outgoingLight*.5+vec3(1.,.56,.24)*.16*(.6+.5*ev),yan);diffuseColor.a=mix(diffuseColor.a,diffuseColor.a*.62,yan);","outgoingLight+=diffuseColor.rgb*akIsik(vAkW,nW)*uAk;float ic=1.-smoothstep(.13,.24,max(vColor.r,vColor.g));if(ic>0.&&uAk>0.){float no;vec3 q=akYer(vAkW,no);ic*=float(akEv(q,-.3));float k=fract(q.y/3.15-.02),ev=akN(vec2(no*7.3,floor(q.y/3.15)*3.1+floor(q.z/2.6)*1.7));outgoingLight+=vec3(1.,.6,.27)*ic*uAk*step(.22,ev)*(.5+.6*ev)*(.42+.75*smoothstep(.1,.85,k))*(.86+.28*akN(q.zy*1.7));}","outgoingLight+=vec3(1.,.62,.3)*uAk*.42*(.55+.45*vColor.r);","float nh;vec2 akH=akYer(vAkW,nh).xz;outgoingLight+=vec3(.012,.23,.35)*uAk*(.34+.5*smoothstep(4.6,.4,distance(akH,vec2(1.45,-3.4)))+1.7*pow(akN(vAkW.xz*3.1+uAkT*.4)*akN(vAkW.zx*2.3-uAkT*.3),1.4));","outgoingLight=mix(outgoingLight,outgoingLight*.45+vec3(.01,.2,.3),uAk);"][r];a.fragmentShader=a.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
#ifdef IC_KUTU
if(${r===2||r===3?"icHacim(vAkW,0.)":"vAkW.y<3.&&icHacim(vAkW,.3)"})discard;
#endif`),a.fragmentShader=Gx+`
#ifdef IC_KUTU
`+pp()+`#endif
`+a.fragmentShader.replace("#include <opaque_fragment>",`if(uAk>.002){vec3 nW=inverseTransformDirection(normalize(normal),viewMatrix);${l}}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>s+"|aksam"+r,e.needsUpdate=!0}})}var pp=()=>`uniform float uIcZ;
bool icHacim(vec3 p,float e){p.z-=uIcZ;${gi.icHacim}}
`;function mp(n){n.traverse(t=>{for(let e of[t.material].flat()){if(!e||e.userData.icy||e.isShaderMaterial)continue;e.userData.icy=!0;let i=e.onBeforeCompile,s=e.customProgramCacheKey();e.onBeforeCompile=function(r,a){i.call(e,r,a),r.uniforms.uAk=xa,r.uniforms.uIcZ=th,r.vertexShader=`#ifdef IC_KUTU
varying vec3 vIcW;
#endif
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
#ifdef IC_KUTU
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vIcW=(modelMatrix*q).xyz;}
#endif`),r.fragmentShader=`#ifdef IC_KUTU
varying vec3 vIcW;uniform float uAk;
`+pp()+`#endif
`+r.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
#ifdef IC_KUTU
if(!icHacim(vIcW,0.))discard;
#endif`).replace("#include <opaque_fragment>",`#ifdef IC_KUTU
outgoingLight*=mix(vec3(1.),vec3(1.62,1.16,.7),uAk);
#endif
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>s+"|icy"}})}function eh(n,t,e){let i=s=>{!s||s.isShaderMaterial||!!s.defines?.IC_KUTU===e||(e?(s.defines??={}).IC_KUTU=1:delete s.defines.IC_KUTU,s.needsUpdate=!0)};n.traverse(s=>[s.material].flat().forEach(r=>r?.userData.icy&&i(r))),t.traverse(s=>[s.material].flat().forEach(r=>r?.userData.aksam&&!r.transparent|r?.name===gi.perde&&i(r)))}function af(n,t){let e=n.length,i=n.map(o=>o.t),s=n.map(t),r=s[0].length,a=s.map(()=>new Array(r).fill(0));for(let o=0;o<r;o++){let l=[];for(let c=0;c<e-1;c++)l.push((s[c+1][o]-s[c][o])/(i[c+1]-i[c]));for(let c=1;c<e-1;c++){let h=l[c-1],d=l[c],f=i[c]-i[c-1],p=i[c+1]-i[c];a[c][o]=h*d<=0?0:3*(f+p)/((2*p+f)/h+(p+2*f)/d)}}return o=>{if(o<=i[0])return s[0];if(o>=i[e-1])return s[e-1];let l=0;for(;i[l+1]<o;)l++;let c=i[l+1]-i[l],h=(o-i[l])/c,d=h*h,f=d*h;return s[l].map((p,g)=>(2*f-3*d+1)*p+(f-2*d+h)*c*a[l][g]+(3*d-2*f)*s[l+1][g]+(f-d)*c*a[l+1][g])}}var gp=n=>af(n,t=>[...t.p,...t.h,t.f,...t.k||[0,0]]);var Wx=(...n)=>new it(...n),of=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Xx=n=>n*n*(3-2*n),ws=(n,t,e)=>Xx(of((n-t)/(e-t)));function xp(n){let{ren:t,sahne:e,S:i,kam:s,ust:r,mobil:a,sakin:o}=n,l=Gs.an,c=0,h=0,d=!1,f=!1,p=0,g=0,v="",x={},u=null,S=null,T=[0,0],b=[0,0],w=0,M=null,m=af(Gs.isik,Q=>[Q.saat,Q.a,Q.g,Q.ak,Q.ic]),A=()=>{let Q=s.aspect<.85;if(Q===S&&Math.abs(s.aspect-(x.or||0))<.04)return;S=Q,x.or=s.aspect;let $=Q?Gs.dik:Gs.genis;u=gp($),F()},F=async()=>{try{await document.fonts.load("350 expanded 200px Archivo")}catch{}let Q=S?Gs.baslikDik:Gs.baslik,$=document.createElement("canvas"),ut=$.width=a?1536:2560,mt=$.height=Math.round(ut*Q.boy/Q.en),yt=$.getContext("2d"),Rt=Q.satir;yt.fillStyle=Q.renk,yt.textAlign="center",yt.textBaseline="alphabetic";let Gt=400,Se=()=>{yt.font=`350 expanded ${Gt}px Archivo,sans-serif`;try{yt.letterSpacing=-.045*Gt+"px"}catch{}return Math.max(...Rt.map(Te=>yt.measureText(Te).width))};Gt*=ut*.97/Se(),Se(),Rt.forEach((Te,Ie)=>yt.fillText(Te,ut/2,mt*Q.taban[Ie]));let _t=new la($);_t.colorSpace=Pi,_t.anisotropy=4,M||(M=new Mn(new Sr(1,1),new Vr({transparent:!0,toneMapped:!1,fog:!1,depthWrite:!1})),M.renderOrder=-1,e.add(M)),M.material.map?.dispose(),M.material.map=_t,M.material.needsUpdate=!0;let Ht=(S?Gs.dik:Gs.genis)[0],Yt=new hi(Ht.f,s.aspect);Yt.position.set(...Ht.p),Yt.lookAt(...Ht.h);let de=2*Math.tan(Ht.f*Math.PI/360)*Q.uzak,Kt=de*s.aspect*Q.gen;M.scale.set(Kt,Kt*Q.boy/Q.en,1),M.quaternion.copy(Yt.quaternion),M.position.set(0,de/2*Q.y,-Q.uzak).applyQuaternion(Yt.quaternion).add(Yt.position),W(!0),n.ciz()};function C(Q){let[$,ut,mt,yt,Rt]=m(c),Gt=performance.now(),Se=Math.abs($-(x.saat??-9))/.22+Math.abs(ut-(x.a??-9))/.05+Math.abs(mt-(x.g??-9))/.06,_t=Q||Se>1&&Gt-w>(a?170:60);return xa.value=yt,_t?(w=Gt,i.alaca($,ut,mt,!0),Object.assign(x,{saat:$,a:ut,g:mt}),q()):Se>.02&&(i.alaca($,ut,mt,!1),clearTimeout(C.s),C.s=setTimeout(()=>n.mod()==="film"&&(C(!0),n.ciz()),220)),n.ic()?.g.userData.isik?.(Rt),$}let q=()=>v==="ust"?n.golge(32):v==="ic"?n.golge(14):n.golge(0);function X(Q){if(Q===v)return;let $=v;v=Q,$==="ust"&&r.bitir(),n.icDis(!1),f=!1,Q==="ust"?(n.icGoster(!1),n.ustBasla()):n.icGoster(Q==="ic"),q()}let z=()=>n.hazir()?h:Math.min(h,l.kapak-.02);function W(Q){A(),X(c<l.kapak?"dis":c<l.dal?"ust":c<l.cik?"ic":"son");let[$,ut,mt,yt,Rt,Gt,Se,_t,Ht]=u(c),Yt=innerWidth,de=innerHeight;_t||Ht?s.setViewOffset(Yt,de,-_t*Yt,Ht*de,Yt,de):s.view?.enabled&&s.clearViewOffset(),s.position.set($,ut,mt),s.fov=Se,s.aspect=n.oranti(),s.updateProjectionMatrix(),s.lookAt(yt,Rt,Gt);let Kt=(v==="ic"?.012:.03)*(v==="ust"?0:1);s.rotateY(-b[0]*Kt),s.rotateX(-b[1]*Kt*.6);let Te=C(Q),Ie=v==="dis"||v==="son"?ps.dis:ps.ic;if(t.toneMappingExposure=v==="dis"?ps.dis+(ps.ic-ps.dis)*ws(c,l.kapak-.5,l.kapak):v==="son"?ps.ic+(ps.dis-ps.ic)*ws(c,l.cik,l.cik+.4):Ie,v==="ust"){let[ee,Bt,re,we]=l.isi,pe=ws(c,ee,ee+.3)*(1-ws(c,we-.3,we));r.git("k",ws(c,l.kapak,l.kapak+.75),0),r.git("t",1-ws(c,l.kat,l.kat+.5),0),r.git("b",pe,0),r.git("s",ws(c,ee+.05,ee+.3)*(1-ws(c,we-.25,we-.02)),0),r.git("e",ws(c,ee+.22,Bt)*(1-ws(c,re,we-.2)),0);let Ge=c<l.kat+.25?1:0;Ge!==p&&(p=Ge,n.kat(Ge)),c<we&&c>ee-.5&&n.isi(of((c-ee-.15)/(re-ee-.45)),3+c*2.4,ws(c,ee+.05,ee+.3)),t.shadowMap.needsUpdate=!0}let Jt=(v==="dis"&&c<1.95||v==="son")&&n.hazir();Jt!==f&&(f=Jt,n.icDis(Jt)),M&&(M.visible=c<1.2,M.material.opacity=1-ws(c,.5,1)),n.bildir(c,Te,v)}addEventListener("pointermove",Q=>{Q.pointerType==="mouse"&&(T=[Q.clientX/innerWidth*2-1,Q.clientY/innerHeight*2-1],n.mod()==="film"&&n.ciz())},{passive:!0});let st=0;return{kaydet(Q,$){h=c=Q,vo.value=Q*4,W(!0)},al:()=>c,faz:()=>v,kat:()=>p,bakis:()=>{let Q=u(c);return Wx(Q[3],Q[4],Q[5])},git:Q=>{h=Q,g=performance.now(),n.ciz()},koy:Q=>{h=Q,c=z()},duraklat:Q=>d=Q,kare(Q){if(d)return;let $=z(),ut=$-c;c=o||Math.abs(ut)<6e-4?$:c+of(ut*(1-Math.exp(-Q*7)),-Q*3.4,Q*3.4);let mt=c!==$;b=b.map((Gt,Se)=>Gt+(T[Se]-Gt)*(1-Math.exp(-Q*3.2)));let yt=Math.abs(b[0]-T[0])+Math.abs(b[1]-T[1])>.004;o||(vo.value=performance.now()/1e3%1e3),W();let Rt=!o&&(c<1.5||c>l.cik||c>l.isi[0]&&c<l.isi[3]);yt||mt?n.ciz():Rt&&performance.now()-g<25e3&&(clearTimeout(st),st=setTimeout(()=>n.mod()==="film"&&!document.hidden&&n.gorunur()&&n.ciz(),a?30:12))},basla(){p=-1,g=performance.now(),v="",x={or:x.or},W(!0)},birak(){s.view?.enabled&&s.clearViewOffset(),clearTimeout(st),clearTimeout(C.s),v==="ust"&&r.bitir(),n.icGoster(!1),n.icDis(!1),f=!1,v="",M&&(M.visible=!1),xa.value=0,n.ic()?.g.userData.isik?.(0),n.geriAl()}}}var Hi=/[?&]kayit\b/.test(globalThis.location?.search||""),In=globalThis.__O??={sayfa:null,oynat:null,motor:null,acele:!0,sonHar:0,bekle:1500,dal:!1};In.on??=new Map;In.hat??={gir:!1,ilk:0,acil:0,filmde:!0,gecti:!1,yakin:!1,bitti:!1,resim:!1,ev:!1,dinle:new Set,degis(){for(let n of this.dinle)n()}};var qx=()=>new Promise(n=>requestAnimationFrame(()=>setTimeout(n)));async function Yx(){let n=In.gl;if(!n||In.acele||n.isContextLost())return;let t=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),e=performance.now()+1500;for(n.flush();t&&performance.now()<e&&n.getSyncParameter(t,n.SYNC_STATUS)!==n.SIGNALED&&!n.isContextLost();)await new Promise(i=>setTimeout(i,12));t&&n.deleteSync(t)}async function zn(){for(await qx(),await Yx();!In.acele&&!In.dal&&(performance.now()-In.sonHar<In.bekle||document.hidden);)await new Promise(n=>setTimeout(n,90))}var lf=n=>In.dal?Math.min(n,5):In.acele?n:Math.min(n,20);var yp={bahce:"data:image/avif;base64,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","camasir-odasi":"data:image/avif;base64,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",deneme:"AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAANZtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAACJpbG9jAAAAAERAAAEAAQAAAAAA+gABAAAAAAAAAB0AAAAjaWluZgAAAAAAAQAAABVpbmZlAgAAAAABAABhdjAxAAAAAA5waXRtAAAAAAABAAAAVmlwcnAAAAA4aXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAABAAAAAQAAAAEHBpeGkAAAAAAwgICAAAABZpcG1hAAAAAAAAAAEAAQOBAgMAAAAlbWRhdBIACgg4DP/bQENBpDIPGoJi5OAAFAAAAHV9Wb1o","ebeveyn-banyosu":"data:image/avif;base64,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","giyinme-odasi":"data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAANZtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAACJpbG9jAAAAAERAAAEAAQAAAAAA+gABAAAAAAAADF4AAAAjaWluZgAAAAAAAQAAABVpbmZlAgAAAAABAABhdjAxAAAAAA5waXRtAAAAAAABAAAAVmlwcnAAAAA4aXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAQQAAAFbAAAAEHBpeGkAAAAAAwgICAAAABZpcG1hAAAAAAAAAAEAAQOBAgMAAAxmbWRhdBIACgk4IiB1ptAQ0GkyzhgaGoJi5ORRQSFDogEAAIYE5NzHP43bddmRfRsNAqJZeY4hymmuWlhtgfF1BIolWM9fVjBV0mDuS6W2Q8e6ezDBQ4t9fnNn3/kEOfwfM0vdK2fXXYrpnpoKQLduEaj/1c35IYK6oF7owh4bmCEvuNCrjzm8ibP+VglYUaPDCVqXcjrRT7jHEwQsXzgOSvxVErIUB8tHPYl3QruWIpKLXVkNg9qRwyNTY/YIjTxCw/qRRir81BaV1e2Cd3SRgnSjtnHeHbjfUXxx5VIOUl4iHObRVNgDk02hkSAMZjwqBWFeoqEoCShHz3FlSGfRQ+IONEnyH+Tc23NQvOtPixrIzywSxjv/mtLSQVxE17aSz/wTsHob+rzPUoqD9cLLgu/ir5xySXAvGAKZMDjt+FH3Gwn1VMae3yejnJUSul2Y4njQlj55txSjSIon/eDa3wWsRKDq+FOXw7Z8M4PUVoTz5ls4VAtuJbcduukNK9t97OIi1B9XEBYUptofJfd192saQa5xHFChdxq8R/hfrGB7RDNvFMVA4lz1QSho7Le5ZdEic75TGxrc++ruvWw/Pn7R5oIjjxDFGU9/hWbsKVgEzYxVwlQSGc3vZkilvNexAXDN55Vm6cg/ESwZ2UwFsJPo8T4JO+D8xitABVjVD4A3NSgVRZMOnMN6M+uu86gco0hG3vKhS7SXpsvx0eLogZJaynIw1s5vAeEMhtRyMyd6UgKTyLNSrtpDhO5X0U9c9TTB/u95tovTWLttJiktlEu3iOml64LC+SM/trTLOe+x9FAuWrw636njZjsjeuTqwo4b3BTDUIy2GWCcBSCqe+tkFVDkLmQrsF/cwNoAhyvTUEqHj7ug7fdpk8fyCh4l2cSxlcIBtVFRsCuzDY2V3UMPHG2UrmqILHAAxng7LmxS1F/7C3vgiIHTR3q8gl+9z6dUf5nhQxs9/9uZ1JY7saUg/iAbmYv5TZao0RiDYwhKLxPDI/cNr2AIOctLh9Wl0+klvmbnjpvZIUhDnN13ekMgte56EGgwSBS0oo3DHlkcYv/TI4PuY7ASPySo+jQgg8c2ZDbUseSTPwU9n2IGWzTci5rlZdc71TmnxSpYeSf2MfsEdmp5J2kFkEib9T0IyJpyCmV4P2xZbvgp5HxjhjL0c13+x2uV4Zdx6CGxWvY9lwtuAooRtUKQBoXx4+WOCG7/W4tyRdvjb5a9HtBfhfyZQhUTb/3HUrXrP14lkK3vjgoXLVfOcqjkgP908ntVFZbgNQCEZAsK5QdilI47FtallWxphI+TzFRXghUh6kaJ0x09EkuSQId60w2KLseqI3s1NrO25q3wLexdE5mzoUGtFwwtNiookKM001yoNZqUWD8r3JHzrXt5+JNOgh8wm/mHLlL7cyZTUX4AEsfDlF7uku3BeFfKt7SOosM4cMPVtUpmFdgj3ASZMo8kEWbwjs7AKdXjFK2UGjfS0PfbeDxk2HbHgJC6nERnUMqdWxJ+alJ5IGooP4+IcScl/RRlSPKBErjiJPl6Nlkzqfx5isxeUtdaiS9pEVWvf11dRNJBLv7e5/PmUFopuE0C5Ny1hPUGVLzrxh95nyP/EsesYm83OgwgCztMiBeG49YKalRewrRRBKJRmZTfQ4wiHbCECt5TBGCmdjuLAfNHz4BRhYXT0vR0cs1dQVP/bKXIFkv0ZXusbbp6jHqWd9bgXOSTQ+9GM3/4qqywyCOiwY2G/QfLBG9hsud7lyOMZkF7yZGzblBvbP18s0NAbQmJkbGQ9g+B+w1+Zw0ai+TQ4+MbCl1tK0Q3wz3GVyKVbhHG/eNo9wlCWmDhRjqWDX0ng9MoJODrBWV3PnjOEu5fm0LxSXpvw4NMAKtHd2G0d0ZBcCJBbql5ykDz9jQt4VrBL9R+okgpMlpohCalFnPjuYBiibKcXhZSe0dICDSJDDh2tojZqGJt+V01dVraLwdGb5EkVtU+viP7RsYeZDeahtxs4NRh32+JipZFyyIK+ptT9RsMFKwvFx8+Ql093/wGiP8l7c7AqkFlHk+QnxyWlpEsBKmxykwBM9VbMHcThfKTA5abUCqfzE5GoX9NxrvRdItRoVmUEeEzHbEjB6aPN0w+7fpuMWz/1W8AY5drF6mD7upRaNQem7cHZmZ1Vl0t74FJUypI1qqQDkWcO4EY2OK2tP1+yxKkft3UyQX3owRAo5NEDMuUKyjBwAaBr295qVNGyxI2o5Mc0dQkxweKa3CsbcbPp6WJ+GiOz3MRDLovzx3SgyPnk9qBaRVJkEyDKf0v3XqM0jFuTTeP+wNmDTT4hkWxF5Ict/zv51Mnr/hKQhqEUBhXGuAzJpNg0Xhswq+d0HV1t1QBAmuQosDuA9sit6i3yO2QJf5n7wFV8v3dkatmsXNURsemfoJVL2fBqpP1BQk8s/c+b4syKhzakZPP16MqNy/cU2yYzdp1QLKEjRZ3/Esy6HYdhR1NOb+sPz590QzcjOBB8Ijd8WHhp2n7jiyJIIf1YXrN9Z/mowkeHSmmeuF2m7BfCoxu76V/akpYBCemWKLK//x6vCKe27xx3aWjt32aajl7Ax749log3jBetAXfc1BYWBzsE6BWXFL4V0UDw8wkzic3bsC/gbtcEkLWqqGW103tz7s+JYZNA720lM+WHeQhUwHL54aH+erMNFQrIvCEnhHRudXmQG5p4wbA0UQa+UTtNCYA4vDfIUIFbgNfyMmZGt/LFLAsAHU7WVjs+4Xh5wDpNNb6IwiO7px3a/tb15I31uUUCMauBZoK7dh/eT64/INJziQAX+VbPPEB92HhHw9rFBWNDMIVVXcgHZlC7HBWsVzkH7N774VtjgeJuD95AkZmq7fmI/mSZwmdfaXH4gt3OZ9F0X4XklcyRGC5QoPfJ8wI4bkQ1txGlwm+XtObBNj8EVy44okjfZXVL9YSEWI1sVmNGMgWvntgw6K1X/+kH2Nn1V/YdgeLmswSWH2IXvjGWQAYqLFKxQEJttGwZEDrJUvsdEpf6hm2gKVAdYzkp/UeOu7aaLqh58Fu/nYT2KdubPFKBInFk6CrJunTGHFCmn0Co9BQ8XIX9CYrY1KSey23/mNtYnhl6OJQzyTD1HwxjD+9tp04Oabndq8ooMCyAIVJXyff2bmh61mxsKL3ehcergEfHNABQDjdBts1umMAzXfGicSPy7Yj6Q3U/lzZBwjTZt9Mz4800d+te4b7oR1p+SMLgvEx8+/savx37qKluhO8Bi+f4mkyTOXur2RuPG5AyH38c6Gy8T+3uqS/jZUFwfH5+vvq0Q8Ro+3K+QOBlThtIlVKF+h6e/wcuJ20iuFn/hktxTz9xF58D6yp3dWaozk0I9Q97Uvz4epDiuOY3Z0AlqQHBniRh4AiRHrU3g0FjnS0o77V/q0sEYsGzN8po6eMlzGCNgx2kC/Uo6LMGoqv4upQE27Y5Rt3DpuVoMPB7LbM07KCoKZKQm1ZNLGdTH04M+ulK2KRhlkXYGIY8P3qDL+ndODf5Hy86KbVmNA3Ju0aa4O/s0IsYUkJXn2pBXCIHzfCz9q42Oog+6Dv6hbqshK5uPYqFqDCe0+SLGDVfqbk+r4TPRA0C7LMdOwhtpfFwC1g8QQGs5ixjLihYzHqxrhDWl/I+gwtWf9eXx9Z0BI6EIWlshbgkoRjEboKKl5iHloYjkfRYmLkhQ8kbYG12XQhJwQl19qQ41Y0s6V43W1Wnt1PMRCp4rSX2yYsVk4/LsADcmV0QPpZyV8UqqJFIqQvbTen176eQmDyJ6TSZvaGF6BGHVxdoNkOLKtjaRvTAaqzBiMj4UyP6HoqJrlWjXyZw9fb5VSwfgcXcWXwUEek3I0Rv2/tvg8klE5YdKSKa6xNgTx2u0jYP5kHrSSv0a9rq8RM+BrzLq7QDRjDKAlmVB43k7Vu8z6MHNCUC/9q+3Pmd25FMawnL26qsyA6d9+88TVD1ccgPi5IniaziowPM7pvAw1xgzcFyezWWGGNY9k53YIebqIQmPVYupMRb7r9Q3TnjqPxcmQYMBbx6+A9zHldORO4AiuoHYPzdl8DxJvC8kdNZb5SiuIq6rHBTWM6uK5mdI7b62hIsgcc3uFAqXklOPeahio1yelBf6si3g9Jwemd+M6YsPTMbVwGWDTw4Q3/LsOJMXdf4oxjDcztYXIMr2IWqa8/vFDi5IBEYaBKxmE9mnv3povKd4lzbKeMUpA=",hol:"data:image/avif;base64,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",merdiven:"data:image/avif;base64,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","misafir-tuvaleti":"data:image/avif;base64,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","mutfak-oturma":"data:image/avif;base64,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",salon:"data:image/avif;base64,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",sira:"data:image/avif;base64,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","yatak-odasi":"data:image/avif;base64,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"};var Zx=globalThis.document?.documentElement.dataset.kare==="paket",Sl=new Map,Kx=n=>{if(!Sl.has(n)){let t=new Promise((e,i)=>{let s=document.createElement("script");s.onload=()=>{let r=window.__PK?.[n];r&&(window.__PK[n]=void 0),s.remove(),r?e(r):i(Error(n))},s.onerror=()=>{s.remove(),i(Error(n))},s.src=n,document.head.append(s)});Sl.set(n,t),t.catch(()=>Sl.delete(n))}return Sl.get(n)};var cf=n=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(n);let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e},uf=n=>jx(n);async function jx(n){if(Zx){let e=await Kx(n+".js");return Sl.delete(n+".js"),cf(e)}if(location.protocol==="file:")throw Error("dosyadan açıldı");let t=await fetch(n+".bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}var vp=(async()=>{try{return(await createImageBitmap(new Blob([cf(yp.deneme)],{type:"image/avif"}))).close(),!0}catch{return!1}})();var Jx=n=>document.querySelector(n),Ap=n=>window.__FOTO?.[n]||n,Ws={};for(let n of np)(Ws[n.grup]??=[]).push({dosya:n.dosya,ad:n.baslik,src:Ap(`foto/${n.grup}/${n.dosya}.webp`),kucuk:Ap(`foto/${n.grup}/${n.dosya}${n.kucuk?"-k":""}.webp`)});vp.then(n=>{if(n)for(let t of Object.values(Ws))for(let e of t)e.src=e.src.replace(/\.webp$/,".avif")});var _p=(...n)=>In.buyut(...n);if(!In.buyut){let n=null,t=Jx("#buyuk");In.buyut=function(i,s){let r=Ws[i];n=[i,(+s+r.length)%r.length];let a=r[n[1]];Object.assign(t.querySelector("img"),{src:a.src,alt:a.ad}),t.querySelector("p").textContent=`${a.ad} (${n[1]+1}/${r.length})`,t.open||t.showModal()},t.onclick=e=>{let i=e.target.dataset?.y;i?In.buyut(n[0],n[1]+ +i):(e.target===t||"kapat"in(e.target.dataset||{}))&&t.close()}}var Qx=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Mp=n=>createImageBitmap(new Blob([n],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),$x=null,hf=n=>$x??=(async()=>{In.isikIstendi=!0;let t=l=>{let c=`isik/${n}${l}`,h=In.on.get(c);return In.on.delete(c),h?h.catch(()=>uf(c)):uf(c)},[e,i]=await Promise.all(["","-aksam"].map(t)),s=null,r=!1,a=()=>s??=t("-gun").then(l=>(r=!0,l)).catch(l=>{throw s=null,l}),o=()=>In.hat.gir?setTimeout(o,1e3):a().catch(()=>{});return setTimeout(o,5e3),{v:await Qx(e),gunVar:()=>r,harita:{gun:a,aksam:()=>i}}})().catch(t=>(console.warn("ışık haritası gelmedi, eski ışıkla açılıyor",t),null)),ty=`
uniform highp sampler3D icLut; uniform float icPoz;
vec3 icTon(vec3 c){ vec3 t=clamp((log2(max(c*exp2(icPoz),vec3(1e-6)))+11.)/17.,0.,1.); c=texture(icLut,t*(32./33.)+.5/33.).rgb; return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }
`;async function bp(n,t,e){let i=await hf(t?"tel":"masa");if(!i)return!1;let s=i.v,r=new DataView(s.buffer).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(s.subarray(4,4+r))),o=([X,z])=>s.subarray(4+r+X,4+r+X+z),l=new Map;if(n.traverse(X=>{X.isMesh&&l.set(X.name,X)}),a.parca.some(X=>!l.has(X.ad)))return!1;let c=(X,z,W,st,Q,$=new Float32Array(z*W))=>{for(let ut=0;ut<W;ut++){let mt=0;for(let yt=0,Rt=ut*z,Gt=(W+ut)*z;yt<z;yt++)mt=mt+(X[Rt+yt]|X[Gt+yt]<<8)&65535,$[yt*W+ut]=Q?st[ut]+mt*Q[ut]:mt}return $};for(let X of a.parca){let z=X.v,W=new si,st=o(X.m),Q=o(X.c),$=new Int8Array(z*4),ut=new Float32Array(z*3),mt=o(X.i),yt=X.n,Rt=z>65535?new Uint32Array(yt):new Uint16Array(yt);for(let _t=0;_t<3;_t++)for(let Ht=0;Ht<z;Ht++){$[Ht*4+_t]=st[_t*z+Ht]<<24>>24;let Yt=Q[_t*z+Ht]/255;ut[Ht*3+_t]=Yt*Yt*X.cs}let Gt=0;for(let _t=0;_t<yt;_t++){let Ht=mt[_t]|mt[yt+_t]<<8|mt[2*yt+_t]<<16;Gt+=Ht&1?-(Ht+1>>1):Ht>>1,Rt[_t]=Gt}W.setAttribute("position",new ci(c(o(X.p),z,3,X.ps,X.ps.slice(3)),3)),W.setAttribute("uv",new ci(c(o(X.u),z,2,X.us,X.us.slice(2)),2)),W.setAttribute("normal",new ci($,4,!0)),W.setAttribute("color",new ci(ut,3)),W.setAttribute("isikYer",new ci(c(o(X.l),z,2,0,0,new Uint16Array(z*2)),2,!0)),W.setIndex(new ci(Rt,1));let Se=l.get(X.ad);Se.geometry.dispose(),Se.geometry=W,await zn()}let h=o(a.lut),d=new Uint8Array(33**3*4);for(let X=0;X<33**3;X++)d[X*4]=h[X*3],d[X*4+1]=h[X*3+1],d[X*4+2]=h[X*3+2],d[X*4+3]=255;let f=new Ka(d,33,33,33);f.minFilter=f.magFilter=Un,f.unpackAlignment=1,f.needsUpdate=!0;let p=new Jr(e),g={},v=null;for(let X of["gun","aksam"]){g[X]={};for(let[z,W]of Object.entries(a.kure[X]||{})){let st=await Mp(o(W.y));v??=new OffscreenCanvas(W.en,W.boy).getContext("2d",{willReadFrequently:!0}),v.drawImage(st,0,0),st.close();let Q=v.getImageData(0,0,W.en,W.boy).data,$=new Uint16Array(256),ut=new Uint16Array(W.en*W.boy*4),mt=Math.log2(1+W.K*W.M);for(let Rt=0;Rt<256;Rt++)$[Rt]=ul.toHalfFloat((2**(Rt/255*mt)-1)/W.K);for(let Rt=0;Rt<Q.length;Rt+=4)ut[Rt]=$[Q[Rt]],ut[Rt+1]=$[Q[Rt+1]],ut[Rt+2]=$[Q[Rt+2]],ut[Rt+3]=15360;let yt=new Wi(ut,W.en,W.boy,ds,fs);yt.mapping=da,yt.minFilter=yt.magFilter=Un,yt.needsUpdate=!0,g[X][z]={doku:p.fromEquirectangular(yt).texture,ort:W.ort},yt.dispose(),await zn()}}p.dispose();let x=new Wi(new Uint8Array([0,0,0,255]),1,1);x.needsUpdate=!0;let u=X=>new ye(X.K,Math.log2(1+X.K*X.M)),S={icLut:{value:f},icPoz:{value:a.aksam.poz},lmGun:{value:x},lmAksam:{value:x},lmE:{value:1},lmG:{value:u(a.gun)},lmA:{value:u(a.aksam)},icOrt:{value:1}},T=new Set(a.parca.map(X=>l.get(X.ad).material));n.traverse(X=>{let z=X.material;if(!X.isMesh||!z.isMeshStandardMaterial||z.userData.isik)return;let W=T.has(z),st=z.onBeforeCompile,Q=z.customProgramCacheKey();z.userData.isik=!0,z.envMapIntensity=W?1:.2,z.onBeforeCompile=function($,ut){W||st.call(z,$,ut),Object.assign($.uniforms,S),$.fragmentShader=ty+$.fragmentShader.replace("#include <tonemapping_fragment>",`#if defined( TONE_MAPPING )
gl_FragColor.rgb=icTon(gl_FragColor.rgb);
#endif`),W&&($.vertexShader=`attribute vec2 isikYer; varying vec2 vIsik;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vIsik=isikYer;`),$.fragmentShader=`varying vec2 vIsik; uniform sampler2D lmGun, lmAksam; uniform float lmE, icOrt; uniform vec2 lmG, lmA;
vec3 icOku(sampler2D t, vec2 k){ return (exp2(texture2D(t,vIsik).rgb*k.y)-1.)/k.x; }
`+$.fragmentShader.replace("#include <lights_fragment_begin>",Xe.lights_fragment_begin.replaceAll("&& defined( RE_Direct )","&& defined( ICTE_YOK )")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          vec3 lm=lmE<=0.?icOku(lmGun,lmG):lmE>=1.?icOku(lmAksam,lmA):mix(icOku(lmGun,lmG),icOku(lmAksam,lmA),lmE);
          reflectedLight.directDiffuse=reflectedLight.directSpecular=vec3(0.); reflectedLight.indirectDiffuse=material.diffuseContribution*lm;
          reflectedLight.indirectSpecular*=clamp(.12+.88*dot(lm,vec3(.3,.5,.2))/icOrt,0.,1.);   // yansıma, yüzeyin aldığı ışıkla orantılı kısılır: karanlık köşe parlamaz`))},z.customProgramCacheKey=()=>Q+"|isik"+(W?1:0),z.needsUpdate=!0});let b={},w={},M=n.userData.isik,m=X=>w[X]??=Promise.resolve(i.harita[X]()).then(Mp).catch(z=>{throw delete w[X],z}).then(z=>{let W=new Si(z);return W.flipY=!1,W.generateMipmaps=!1,W.minFilter=W.magFilter=Un,W.needsUpdate=!0,e.initTexture(W),z.close?.(),b[X]=W}),A="aksam",F=0,C=()=>{let X=g[A],z=X[F?10:4]||Object.values(X)[0];z&&(S.icOrt.value=z.ort,n.traverse(W=>{W.material?.userData.isik&&(W.material.envMap||(W.material.needsUpdate=!0),W.material.envMap=z.doku)}))},q={gunVar:i.gunVar,hazir:async X=>{await m(X)},kat(X){X!==F&&(F=X,C())},U:S};return n.userData.isik=X=>{M?.(X);let z=X>.5?"aksam":"gun";A=z;let W=st=>{if(A===z&&(S[z==="gun"?"lmGun":"lmAksam"].value=st,S.lmE.value=z==="gun"?0:1,S.icPoz.value=a[z].poz,C(),t)){let Q=z==="gun"?"aksam":"gun";b[Q]&&(b[Q].dispose(),delete b[Q],delete w[Q],S[Q==="gun"?"lmGun":"lmAksam"].value=x)}};if(b[z])W(b[z]);else return m(z).then(W)},n.userData.isikli=q,await n.userData.isik(1),!0}var ya={arkaAlt:[[-12.83,.68,1.61,2.35,1]],arkaUst:[[-18.86,.68,1.43,2.08,1],[-16,1.5,.32,2.08,2],[-13.79,.64,1.36,2.08,1],[-11.65,2.1,.2,2.08,3]],arkaYatak:[],solOturma:[[-5.3,1.5,.5,2.42,2]],solYemek:[[-1,1.5,.3,2.42,2]],solUst:[[-5.5,1.3,.2,2.06,2]],solBalkon:[[-1.2,1.3,.03,2.06,2]]};function*Sp({mobil:n,renderer:t}){let e=Bn+.1,i=6.12,s=new bi,r=s.userData.daireler=[],a=(V,K,P={})=>({mat:new ji({name:V,roughness:K,side:On,vertexColors:!0,...P}),p:[],c:[],uv:[],ix:[]}),o=a("Mineral sıva",.88),l=a("Elektrostatik boya",.42,{metalness:.24}),c=a("Kiremit",.29),h=a("Dere sacı",.25,{metalness:.54}),d=a("Isıcam",.052,{metalness:.94,transparent:!0,opacity:.36,depthWrite:!1,forceSinglePass:!0}),f=a("Tül",.97,{transparent:!0,opacity:.73,depthWrite:!1,forceSinglePass:!0}),p=a("Seramik ve membran",.86),g=a("Çıtalı sıva",.86),v=8550767,x=15986402,u=3749172,S=1447706,T=new Pe;function b(V,K,P,Y=1,J){let ft=V.p.length/3;T.setHex(K);let tt=P[0],lt=P[1],wt=P[P.length-1],at=lt[0]-tt[0],Z=lt[1]-tt[1],St=lt[2]-tt[2],At=wt[0]-tt[0],Vt=wt[1]-tt[1],jt=wt[2]-tt[2],De=Math.abs(Z*jt-St*Vt),yn=Math.abs(St*At-at*jt),nn=Math.abs(at*Vt-Z*At);for(let Ze=0;Ze<P.length;Ze++){let Je=P[Ze],Me=(Y[Ze]??Y)*(K===x?1.87:1);V.p.push(...Je),V.c.push(T.r*Me,T.g*Me,T.b*Me),J?V.uv.push(...J(Je)):V.uv.push(De>nn?Je[2]:Je[0],yn>Math.max(De,nn)?Je[2]:Je[1]),Ze>=2&&V.ix.push(ft,ft+Ze-1,ft+Ze)}}let w=0,M=0;function m(V,K){w=V,M=K}function A(V,K,P=0){let Y=M+(w<2?P:-P);return w%2?[Y,K,V]:[V,K,Y]}function F(V,K,P,Y,J,ft,tt=0,lt=1,wt=lt){let at=[A(P,J,tt),A(Y,J,tt),A(Y,ft,tt),A(P,ft,tt)];(w===1||w===2)&&at.reverse(),b(V,K,at,at[0][1]===J?[lt,lt,wt,wt]:[wt,wt,lt,lt])}function C(V,K,P,Y,J,ft,tt,lt,wt=1,at=wt){F(V,K,P,Y,J,ft,lt,wt,at),F(V,K,Y,P,J,ft,tt,wt,at);for(let Z of[P,Y])b(V,K,[A(Z,J,tt),A(Z,J,lt),A(Z,ft,lt),A(Z,ft,tt)],[wt,wt,at,at]);for(let Z of[J,ft]){let St=[A(P,Z,tt),A(Y,Z,tt),A(Y,Z,lt),A(P,Z,lt)];(w===1||w===2)==(Z===J)&&St.reverse(),b(V,K,St,Z===J?wt:at)}}function q(V,K,P,Y,J,ft,tt){m(0,0),C(o,tt,V,K,P,Y,J,ft,.72,1)}function X(V,K,P,Y=1,J=!1){if(!J){V.forEach((tt,lt)=>{let wt=(lt+1)%V.length;b(o,P,[tt,V[wt],K[wt],K[lt]],Y)});return}let ft=o.p.length/3;T.setHex(P);for(let tt=0;tt<V.length;tt++){for(let at of[V[tt],K[tt]])o.p.push(...at),o.uv.push(at[0]+at[2],at[1]),o.c.push(T.r*Y,T.g*Y,T.b*Y);let lt=ft+2*tt,wt=ft+2*((tt+1)%V.length);o.ix.push(lt,lt+1,wt+1,lt,wt+1,wt)}}function z(V,K,P,Y,J,ft,tt,lt=!1){let wt=n?8:24;function at(At,Vt){let jt=[];for(let De=0;De<4;De++){let yn=De===0||De===3?K-J:V+J,nn=De<2?Y-J:P+J;for(let Ze=0;Ze<=wt;Ze++){let Je=(De+Ze/wt)*Math.PI/2;jt.push([yn+(J-Vt)*Math.cos(Je),At,nn+(J-Vt)*Math.sin(Je)])}}return jt}let Z=[[ft,.03],[ft+.009,.009],[ft+.03,0],[tt-.03,0],[tt-.009,.009],[tt,.03]];lt&&Z.push([tt+.006,-.007],[tt+.06,-.007],[tt+.06,.085],[tt-.044,.085]);let St;for(let[At,[Vt,jt]]of Z.entries()){let De=at(Vt,jt);At?X(St,De,At>5?16248802:v,At===1?.78:1,!0):b(o,lt?16775921:x,De,lt?.9:.78),St=De}b(lt?p:o,lt?4802113:v,St.reverse())}function W(V){let K=V.length,P=V.map(([tt,,lt],wt)=>{let[at,,Z]=V[(wt+1)%K];return[Math.sign(Z-lt),-Math.sign(at-tt)]}),Y=(tt,lt)=>V.map(([wt,,at],Z)=>{let[St,At]=P[Z],[Vt,jt]=P[(Z+K-1)%K];return[wt+lt*(St+Vt),tt,at+lt*(At+jt)]}),J=Y(5.22,.335),ft=tt=>{for(let lt of il.triangulateShape(tt.map(([wt,,at])=>new ye(wt,at)),[]))b(o,v,lt.map(wt=>tt[wt]),.68)};ft(J);for(let[tt,lt,wt=v,at=1]of[[5.24,.31],[5.43,.31],[5.45,.34,u,.7],[5.51,.325,v,.66],[5.58,.285,v,.76],[5.64,.2,v,.85],[5.67,.035],[5.695,.018],[6.12,.018],[6.14,.002],[6.34,.002,6709848],[6.36,0,u]]){let Z=Y(tt,lt);X(J,Z,wt,at),J=Z}ft(J)}function st(V,K,P,Y){if(K-V>1){let lt=(V+K)/2;st(V,lt-.03,P,Y),st(lt+.03,K,P,Y);return}let J=rr.clamp(Math.round((K-V)/.135),4,6),ft=rr.clamp((K-V-.06)/(J-1),.13,.14),tt=n?[[-.025,-.004],[-.025,.03],[.025,.03],[.025,-.004]]:[[-.025,-.004],[-.025,.025],[-.02,.03],[.02,.03],[.025,.025],[.025,-.004]];for(let lt=0;lt<J;lt++){let wt=(V+K)/2+(lt-(J-1)/2)*ft,at=At=>tt.map(([Vt,jt])=>A(wt+Vt,At,jt)),Z=at(P),St=at(Y);for(let At=0;At<tt.length-1;At++){let jt=At===0||At===tt.length-2?.45:tt[At][1]===tt[At+1][1]?.8:.66;b(g,x,[Z[At],Z[At+1],St[At+1],St[At]],[jt*.84,jt*.84,jt*.86,jt*.86])}b(g,x,Z,.73),b(g,x,St)}}function Q(V,K,P=[],Y=[]){let J=V?e:.25,ft=V?5.225:2.72;for(let[tt,lt]of K)st(tt,lt,J,ft);for(let tt of P)F(o,7432542,tt-.0075,tt+.0075,J,ft,.007);for(let[tt,lt]of Y)C(o,v,tt,lt,J,ft,-.01,.04,.76,.94)}function $(V,K,P,Y,J,ft,tt=!1,lt=u){let at=St=>ft===3&&K-V>3&&w===0?[V,V+.68,K-.68,K][St]:V+(K-V)*St/ft;for(let St=0;St<ft;St++){let At=at(St),Vt=at(St+1),jt=J-(tt&&St%2?.064:0),De=At+(St===0?.054:0),yn=Vt-(St===ft-1?.054:0);if(F(d,8558248,De,yn,P+.054,Y-.054,jt,.74,1),St>0&&(C(l,u,At-.029,At+.029,P+.054,Y-.054,jt-.024,jt+.025),tt)){let nn=J+(St%2?0:-.064);C(l,u,At-.014,At+.042,P+.054,Y-.054,nn-.024,nn+.025),C(l,1513241,At+.022,At+.03,P+.054,Y-.054,nn+.024,nn+.032)}}let Z=tt?.096:.04;for(let St of[V,K-.054])C(l,lt,St,St+.054,P+.054,Y-.054,J-Z,J+.041);for(let St of[P,Y-.054])C(l,lt,V,K,St,St+.054,J-Z,J+.047);if(tt)for(let St of[-.079,-.017,.043])C(l,9209729,V,K,P+.054,P+.054+.012,J+St-.008,J+St)}function ut(V,K,P,Y,J){let ft=Math.ceil((K-V)/.103)*(n?4:8),tt,lt,wt;for(let at=0;at<=ft;at++){let Z=at/ft,St=V+(K-V)*Z,At=at*2*Math.PI/(n?4:8),Vt=J+.034*Math.sin(At)+.012*Math.sin(15*Z),jt=A(St,P+.008*Math.cos(At),Vt),De=A(St,Y,Vt*.97),yn=.58+.17*Math.sin(At)+.08*Math.cos(At);at&&b(f,16775923,[tt,jt,De,lt],[wt*.69,yn*.69,yn,wt]),tt=jt,lt=De,wt=yn}}function mt(V,K,P,Y){let J=P>=e?e+.018:.09,ft=Y+.1,tt=V-.27,lt=K+.27,wt=-1.63;F(o,15195344,tt,lt,J,ft,wt,.048,.145);for(let at of[tt,lt])b(o,14667456,[A(at,J,-.2),A(at,J,wt),A(at,ft,wt),A(at,ft,-.2)],[.2,.05,.08,.14]);for(let at of[J,ft])b(o,at===J?13283993:x,[A(tt,at,-.2),A(lt,at,-.2),A(lt,at,wt),A(tt,at,wt)],[.34,.34,.11,.11]);Y-P>1.02&&ut(V-.08,V+(K-V)*.27,J+.035,ft-.03,-.41)}function yt(V,K,P,Y,J){for(let lt of[V,K])b(o,x,[A(lt,P),A(lt,P,-.19),A(lt,Y,-.19),A(lt,Y)],[.74,.4,.32,.71]);for(let lt of[P,Y])b(o,x,[A(V,lt),A(V,lt,-.19),A(K,lt,-.19),A(K,lt)],[.83,.45,.45,.83]);let tt=w===0&&P>=e?J===3?12895423:9077880:null;C(o,tt??13813172,V-.04,K+.04,P-.045,P+.009,-.19-.03,.055),$(V,K,P,Y,-.19,J,J>1&&Y-P>1.83,tt??u),mt(V,K,P,Y)}function Rt(V,K,P,Y,J,ft=[],tt=x){m(V,K);let lt=J?e-.042:-.22,wt=J?5.225:2.78,at=P;for(let[Z,St,At,Vt,jt]of ft){let De=Z-St/2,yn=Z+St/2,nn=At+(J?e:0),Ze=J?Math.min(Vt+e,5.2):Vt;F(o,tt,at,De,lt,wt,0,.85,.84),F(o,tt,De,yn,lt,nn,0,.84,1),F(o,tt,De,yn,Ze,wt,0,1,.62),jt?yt(De,yn,nn,Ze,jt):Gt(De,yn,nn,Ze),at=yn}F(o,tt,at,Y,lt,wt,0,.85,.84),J||(!V&&K===.5?(C(o,12299934,P,-14.5,-.18,.25,-.024,.016,.64,.93),C(o,12299934,-12.38,Y,-.18,.25,-.024,.016,.64,.93)):C(o,12299934,P,Y,-.18,.25,-.024,.016,.64,.93))}function Gt(V,K,P,Y){C(l,u,V,K-.297,P,Y,-.135-.1,.028),C(l,u,K-.068,K,P,Y,-.135-.1,.028);for(let lt of[P,Y-.077])C(l,u,K-.297,K-.068,lt,lt+.077,-.135-.1,.028);F(o,9406075,K-.32,K,P,Y,-.6,.38,.21),C(l,2170399,V+.092,K-.365,P+.035,Y-.087,-.135,.047);for(let lt=0;lt<31;lt++){let wt=V+.106+lt*.03;C(l,1381398,wt,wt+.023,P+.048,Y-.1,.042,.057)}F(d,11254466,K-.297,K-.068,P+.085,Y-.075,.043);for(let lt of[K-.327,K-.043])C(l,2170399,lt-.025,lt+.025,P+.045,Y-.045,.024,.063);let tt=K-.49;for(let lt of[.77,1.85])ee(l,7827818,A(tt,lt,.052),A(tt,lt,.14),.017);ee(l,9012350,A(tt,.61,.14),A(tt,2.01,.14),.021,12,.021,!0),C(l,11906209,V,K,P,P+.022,-.1,.09)}Rt(0,.5,-20,-4.75,0,[[-18.725,.65,.54,2.7,1],[-15.975,.65,.54,2.7,1],[-13.8,1.4,.14,2.52,0]]),Q(0,[[-19.6,-19.15],[-15.6,-14.5],[-9.05,-8.4],[-5.9,-5.05]],[-18.3,-17.35,-7.55,-6.6]),Rt(0,1.14,-20,-14.6,1,[[-15.425,.35,.75,1.95,1]]),Q(1,[[-18.9,-18.3],[-17,-16.2],[-15.2,-14.6]],[-17.25],[[-19.4,-18.9]]),st(-15.65,-15.2,e,3.95),Rt(0,.44,-14.6,-10.6,1,[[-12.6,3.24,.16,1.96,3]]),Rt(0,1.14,-10.6,-4.75,1,[[-9.05,.6,.75,1.95,1]]),Q(1,[[-8.4,-7.75],[-6.5,-5.5]],[-7.25]),st(-9.35,-8.75,e,3.95);for(let V of[-14.6,-10.6,-4.75])Rt(V===-10.6?3:1,V,.44,1.14,1);yield;for(let V of[0,1])Rt(2,V?-8.45:-7.5,V?-21.5:-20.85,V?-10:-4.75,V,V?ya.arkaUst:ya.arkaAlt),V?Q(1,[[-21.35,-20.57],[-17.86,-17],[-13.29,-12.84]],[-17.27,-14.46],[[-19.86,-19.41]]):Q(0,[[-20.7,-19.9],[-17.6,-16.9],[-13.9,-13.23],[-10.4,-9.66],[-6.3,-5.45]],[-18.7,-15.3,-8.5,-7.48]);Rt(3,-20.85,-7.5,-2.6,0,ya.solOturma),Q(0,[[-7.18,-6.42],[-4.38,-3.72]],[-3.12]),Rt(0,-2.6,-20.85,-20,0),Rt(3,-20,-2.6,.5,0,ya.solYemek),Q(0,[[-2.48,-1.84]]),Rt(3,-21.5,-8.45,-2.86,1,ya.solUst),Q(1,[[-7.44,-6.58],[-4.68,-3.88]],[-3.52],[[-8.38,-7.92]]),Rt(0,-2.86,-21.5,-20,1),Rt(3,-20,-2.86,1.14,1,ya.solBalkon),Rt(1,-10,-8.45,-8.02,1),Rt(2,-8.02,-10,-4.75,1,ya.arkaYatak),Q(1,[[-9.7,-9.04],[-6.15,-5.36]],[-8.18,-7.12]),Rt(1,-4.75,-8.02,-3.65,1,[[-5.25,2.44,.05,1.98,2]]),Q(1,[[-7.91,-7.24],[-7.09,-6.5]]),Rt(2,-3.65,-4.75,-3.3,1),st(-4.54,-3.73,e,5.22),Rt(1,-3.3,-3.65,.44,1,[[-2.265,.73,.065,1.975,1],[-.91,.72,.065,1.975,1]]),Q(1,[[-1.9,-1.27],[-.55,.3]],[],[[-3.1,-2.63]]),Rt(0,.44,-4.75,-3.3,1),Q(1,[[-4.32,-3.49]]),yield,z(-21.57,-4.68,-8.52,.57,.18,2.7,e-.034),z(-20.07,-14.53,.15,1.21,.18,2.69,e-.007),z(-10.67,-4.67,.14,1.21,.18,2.68,e-.014),z(-14.7,-10.4,.16,2.33,.45,2.55,3.19,!0),z(-4.96,-1.77,-7.33,.52,.3,2.64,3.165,!0),q(-4.742,-3.23,3.17,e-.033,-7.2,.46,8682354);function Se(V,K,P,Y,J,ft){m(0,0);for(let tt=0;tt<J;tt++)for(let lt=0;lt<ft;lt++){let wt=V+(K-V)*tt/J,at=P+(Y-P)*lt/ft,Z=wt+(K-V)/J-.005,St=at+(Y-P)/ft-.005,At=.9+.018*((3*tt+5*lt)%6);C(p,11904665,wt,Z,e-.036,e,at,St,.62,At)}b(o,x,[[V,5.21,P],[K,5.21,P],[K,5.21,Y],[V,5.21,Y]],[.62,.83,.78,.58])}Se(-4.749,-3.26,-7.15,-3.65,2,5),Se(-21.53,-20,-2.86,.49,3,5),q(-12.4,-10.35,-.17,2.565,.48,2.08,x),m(0,2.08),st(-11.7,-10.4,.23,2.55),C(o,12168094,-12.4,-10.35,-.16,.23,-.02,.012),C(l,u,-11.39,-11.21,1.95,2.05,.021,.103),F(l,11576725,-11.372,-11.228,1.955,1.968,.11),m(1,-10.35),st(.5,2.08,.23,2.55),C(o,12168094,.5,2.08,-.16,.23,-.02,.012),m(0,.5);for(let V of[.24,1.005])C(l,6841183,-13.008,-12.472,V,V+.754,-.013,.016),C(l,10591126,-12.994,-12.486,V+.017,V+.737,.01,.027),C(l,u,-12.58,-12.556,V+.32,V+.394,.024,.044);q(-14.76,-12.37,-.17,.101,.48,2.92,8681840),m(0,0);for(let V=0;V<3;V++)for(let K=0;K<3;K++){let P=-14.755+V*.793,Y=.51+K*.803;C(p,8485746,P,P+.788,.097,.14,Y,Y+.798,.8,.94+.024*((V+2*K)%4))}for(let V of[-13.68,-12.77])ee(l,S,[V,2.525,1.42],[V,2.555,1.42],.108,20,.108,!0),ee(o,16774623,[V,2.518,1.42],[V,2.53,1.42],.09,20,.09,!0);q(-4.75,-2.25,-.22,2.68,-7.5,-6.25,x),m(1,-2.25),st(-7.3,-6.25,.25,2.65),C(o,12168094,-7.5,-6.25,-.16,.25,-.014,.014),q(-4.75,-2.25,-.22,.155,-6.25,.42,7037530),m(0,-6.24),F(o,9537664,-4.75,-2.25,.155,2.64,0,.17,.32),m(1,-4.75),F(o,10063752,-6.25,.5,.155,2.72,0,.18,.33),C(o,6708050,-6.24,.48,.16,.25,-.015,.022),C(o,9602685,-5.65,-1.67,.16,2.61,0,.145,.36,.5),F(o,6578010,-5.51,-1.81,.25,2.49,.155,.13,.22),$(-5.49,-1.83,.25,2.47,.21,3,!0),ut(-5.61,-4.81,.19,2.61,.355),m(1,-2.25),$(-6.25,.42,.155,2.64,0,4,!0),m(0,.42),$(-4.75,-2.25,.155,2.64,0,2,!0);function _t(){let K=n?20:36,P=-3.46,Y=-2,J=(at,Z)=>Array.from({length:K},(St,At)=>{let Vt=At*2*Math.PI/K;return[P+.45*Z*Math.cos(Vt),at,Y+.79*Z*Math.sin(Vt)]}),ft=J(.863,.98),tt=J(.894,1),lt=J(.906,.978);b(o,16447988,ft,.49),X(ft,tt,16447988,.72,!0),X(tt,lt,16447988,.98,!0),b(o,16447988,lt.reverse());for(let at of[Y-.38,Y+.38])ee(l,15592680,[P,.155,at],[P,.18,at],.232,12,.21,!0),ee(l,16447988,[P,.175,at],[P,.87,at],.062,10,.047);function wt(at,Z,St){let At=Math.cos(St),Vt=Math.sin(St),jt=(Me,mn,Cn)=>[at+At*Me+Vt*Cn,.155+mn,Z-Vt*Me+At*Cn];for(let Me of[-1,1])for(let mn of[-1,1])ee(l,15855851,jt(.206*Me,0,.195*mn),jt(.171*Me,.43,.151*mn),.014,n?5:8,.021);let De=Me=>[[-.17,-.21],[.17,-.21],[.212,-.17],[.212,.16],[.16,.205],[-.16,.205],[-.212,.16],[-.212,-.17]].map(([mn,Cn])=>jt(mn,Me,Cn)),yn=De(.413),nn=De(.46);X(yn,nn,16447988,.8,!0),b(o,16447988,yn,.44),b(o,16447988,nn.reverse(),.78);let Ze=n?6:10,Je;for(let Me=0;Me<=Ze;Me++){let mn=Me/Ze*2-1,Cn=.219*mn,ui=.194-.106*mn*mn,Xi=.84-.049*mn*mn,$n=[jt(Cn,.44,ui),jt(Cn,Xi,ui+.053),jt(Cn,Xi,ui+.083),jt(Cn,.44,ui+.03)];Me&&X(Je,$n,16447988,.94),(Me===0||Me===Ze)&&b(o,16447988,$n),Je=$n}}for(let at of[-1,1]){wt(P,Y+.72*at,at===1?0:Math.PI);for(let Z of[-1,1])wt(P+.6*at,Y+.36*Z,at*Math.PI/2-.12*at*Z)}}_t();for(let[V,K,P,Y]of[[1,-3.32,-7.1,-3.65],[2,-7.1,-4.75,-3.32],[3,-21.5,-2.86,.44],[0,.44,-21.5,-20]]){m(V,K),F(d,1451831,P,Y,e,4.28);for(let J=1;J<Math.round((Y-P)/1.08);J++){let ft=P+(Y-P)*J/Math.round((Y-P)/1.08);C(l,4802121,ft-.007,ft+.007,e+.08,4.25,-.009,.009)}C(l,u,P,Y,4.25,4.29,-.025,.025),C(l,10066329,P,Y,e,e+.08,-.04,.04)}yield;let Ht=3102,Yt=()=>(Ht=Math.imul(1664525,Ht)+1013904223>>>0)/4294967296;function*de(V,K,P){let Y=new Uint8Array(V*V*4);for(let ft=0;ft<V;ft++){for(let tt=0;tt<V;tt++){let lt=Math.max(0,Math.min(255,P(tt/V,ft/V))),wt=(V*ft+tt)*4;Y[wt]=Y[wt+1]=Y[wt+2]=lt,Y[wt+3]=255}ft%64===63&&(yield)}let J=new Wi(Y,V,V);return J.wrapS=J.wrapT=Es,J.repeat.set(1/K,1/K),J.anisotropy=Math.min(8,t?.capabilities?.getMaxAnisotropy()||4),J.generateMipmaps=!0,J.magFilter=Un,J.minFilter=us,J.needsUpdate=!0,J}let Kt=yield*de(256,1.63,(V,K)=>213+26*Yt()+5*Math.sin(38*V+4*Math.sin(K*25))+4*Math.sin(69*K+Math.cos(67*V)));Object.assign(p.mat,{map:Kt,bumpMap:Kt,bumpScale:.0018});let Te=yield*de(128,.58,()=>231+24*Yt());Object.assign(o.mat,{map:Te,bumpMap:Te,bumpScale:.0011});let Ie=yield*de(256,1,(V,K)=>{let P=K*2%1,Y=V*4%1,J=(.5+.5*Math.cos(2*Math.PI*Y))**1.42,ft=P<.105?.18+5.2*P:P<.18?.73+(P-.105)*3.6:P>.94?1.19:1;return(61+189*J+Yt()*10)*ft});Object.assign(c.mat,{map:Ie,bumpMap:Ie,bumpScale:.029});function Jt(V){let K=Xe.lights_physical_pars_fragment.replace("reflectedLight.directSpecular += irradiance",`
      vec3 enine = normalize(cross(normalize(vNormal),mat3(viewMatrix)[1]));
      float yanal = abs(dot(enine,directLight.direction));
      float bakis = abs(dot(enine,geometryViewDir));
      float sirt = smoothstep(0.016,0.094,material.diffuseColor.g);
      float parilti = smoothstep(.74,.97,yanal)*(1.0-smoothstep(.10,.62,bakis))
        + smoothstep(.52,.83,bakis)*(1.0-smoothstep(.12,.45,yanal));
      reflectedLight.directSpecular += directLight.color*vec3(.82,.99,1.32)
        * parilti * (.004+.074*sirt*sirt) * saturate(dot(geometryNormal,directLight.direction)*3.0);
      reflectedLight.directSpecular += irradiance`);V.fragmentShader=V.fragmentShader.replace("#include <lights_physical_pars_fragment>",K)}c.mat.onBeforeCompile=h.mat.onBeforeCompile=Jt;function ee(V,K,P,Y,J,ft=8,tt=J,lt=!1){let wt=new it(...Y).sub(new it(...P)).normalize(),at=new it(Math.abs(wt.y)>.9?1:0,Math.abs(wt.y)>.9?0:1,0).cross(wt).normalize(),Z=wt.clone().cross(at);function St(At,Vt,jt){let De=Vt*2*Math.PI/ft;return new it(...At).addScaledVector(at,jt*Math.cos(De)).addScaledVector(Z,jt*Math.sin(De)).toArray()}for(let At=0;At<ft;At++){let Vt=St(P,At,J),jt=St(P,At+1,J),De=St(Y,At+1,tt),yn=St(Y,At,tt);b(V,K,[Vt,jt,De,yn]),lt&&(b(V,K,[P,jt,Vt]),b(V,K,[Y,yn,De]))}}function Bt(V,K){let P=Math.ceil(Math.hypot(...V.map((J,ft)=>J-K[ft]))/.36),Y=J=>V.map((ft,tt)=>ft+(K[tt]-ft)*J+(tt===1?.04:0));for(let J=0;J<P;J++)ee(l,4212302,Y(J/P),Y((J+1.06)/P),.123,n?8:12,.098,J===0||J===P-1)}let re=6.39,we=(V,K)=>[V,re,K],pe=[-18.1,8.05,-3.6],Ge=[-7.3,8.05,-3.6],ue=we(-22.55,.9),Rn=we(-2.76,.9),Zt=we(-2.76,-7.68),un=we(-22.55,-8.94),Le=we(-20.65,.9),Dn=we(-14.17,.9),rt=we(-11.2,.9),gn=we(-4.33,.9),hn=[-17.24,7.69,-2.62],_e=[-7.7,7.74,-2.76];function Ft(V,...K){let P=K[0],Y=K[1],J=K[2];(Y[2]-P[2])*(J[0]-P[0])<(Y[0]-P[0])*(J[2]-P[2])&&K.reverse(),b(c,5856352,K,1,ft=>[(V?ft[2]:ft[0])/.86,(V?ft[0]:ft[2])/.658])}Ft(1,ue,un,pe),Ft(1,Rn,Zt,Ge),Ft(0,ue,Le,hn,pe),Ft(0,hn,Dn,rt,_e),Ft(0,hn,_e,Ge,pe),Ft(0,gn,Rn,Ge,_e);let xn=we(-10,-8.94),ne=we(-10,-8.5),xe=we(-4.35,-8.5),B=we(-4.35,-7.68),I=[-14.35,8.05,-3.6];Ft(0,un,xn,I,pe),Ft(0,xn,ne,I),Ft(0,ne,xe,Ge,I);for(let[V,K]of[[ue,pe],[un,pe],[pe,Ge],[Rn,Ge],[Zt,Ge],[I,xn],[Ge,xe],[pe,hn],[Ge,_e]])Bt(V,K);yield,Ft(0,xe,B,Ge),Ft(0,B,Zt,Ge);for(let[V,K,P,Y]of[[Le,Dn,[-17.24,7.69,-1.65],hn],[rt,gn,[-7.7,7.74,-2.09],_e]]){let J=we(V[0],1.58),ft=we(K[0],1.58);Bt(J,P),Bt(ft,P),Bt(P,Y);for(let[tt,lt]of[[V,Y],[K,Y]]){let wt=tt===V?1:-1,at=(Z,St)=>[Z[0]+St*wt,Z[1]+.018+Math.max(St,0)*(Y[1]-re)/Math.abs(Y[0]-tt[0]),Z[2]];for(let[Z,St]of[[-.138,0],[0,.138]])b(h,8751507,[at(tt,Z),at(tt,St),at(lt,St),at(lt,Z)])}Ft(0,J,ft,P),Ft(1,V,J,P,Y),Ft(1,ft,K,Y,P)}let gt=[ue,Le,we(-20.65,1.58),we(-14.17,1.58),Dn,rt,we(-11.2,1.58),we(-4.33,1.58),gn,Rn,Zt,B,xe,ne,xn,un];W(gt);for(let V=0;V<gt.length;V++)ee(l,2434602,gt[V],gt[(V+1)%gt.length],.071,8);q(-5.67,-5.08,6.62,7.42,-.54,.05,2237480),q(-5.7,-5.05,7.42,7.47,-.57,.08,5264989);let Dt=(V,K,P,Y)=>ee(l,2566442,[-5.375,V,-.245],[-5.375,K,-.245],P,n?10:24,Y,!0);Dt(7.47,8.18,.123,.123),Dt(8.18,8.26,.236,.068),Dt(7.47,7.55,.185,.14);for(let V of[-5.03,-4.94])ee(l,10314817,[V,7.18,-.41],[V,7.37,-1.22],.026);let Lt=(V,K,P)=>[[-V,-K],[-V,K],[V,K],[V,-K]].map(([Y,J])=>[-11.82+Y,7.7-.369*J+P,-2.65+J]),zt=Lt(.43,.31,.08),Xt=Lt(.43,.31,-.04);for(let V=0;V<4;V++){let K=(V+1)%4;b(l,u,[Xt[V],Xt[K],zt[K],zt[V]])}b(l,u,zt),b(l,6449004,Lt(.36,.24,.098)),yield;function Et(V,K,P){let Y=P.map(([wt,at,Z=0])=>[V+Z,wt,K+at]),J=14209994,ft=n?8:14,tt=Y[0],lt=(wt,at)=>ee(l,J,wt,at,.047,ft);for(let wt=1;wt<Y.length-1;wt++){let at=Y[wt-1],Z=Y[wt],St=Y[wt+1],At=Ze=>{let Je=new it(...Ze).sub(new it(...Z)),Me=Math.min(.09,Je.length()*.32)/Je.length();return Z.map((mn,Cn)=>mn+Me*(Ze[Cn]-mn))},Vt=At(at),jt=At(St);lt(tt,Vt);let De=n?3:6,yn=Ze=>{let Je=1-Ze,Me=Vt.map((Xi,$n)=>Je*Je*Xi+2*Ze*Je*Z[$n]+Ze*Ze*jt[$n]),mn=new it(...Vt.map((Xi,$n)=>Je*(Z[$n]-Xi)+Ze*(jt[$n]-Z[$n]))).normalize(),Cn=new it(...Vt).sub(new it(...Z)).cross(new it(...jt).sub(new it(...Z))).normalize(),ui=Cn.clone().cross(mn);return Array.from({length:ft},(Xi,$n)=>{let Is=$n*Math.PI*2/ft;return new it(...Me).addScaledVector(Cn,.049*Math.sin(Is)).addScaledVector(ui,.049*Math.cos(Is)).toArray()})},nn=yn(0);for(let Ze=1;Ze<=De;Ze++){let Je=yn(Ze/De);nn.forEach((Me,mn)=>b(l,J,[Me,nn[(mn+1)%ft],Je[(mn+1)%ft],Je[mn]])),nn=Je}for(let Ze of[Vt,jt]){let Je=Ze.map((Me,mn)=>Me+(Me-Z[mn])*.25);ee(l,12434614,Ze,Je,.052,ft,.052,!0)}tt=jt}lt(tt,Y[Y.length-1]);for(let wt of[.38,2.25]){let[at,,Z]=Y[Y.length-2];ee(l,11973548,[at,wt,Z],[at,wt+.028,Z],.052,ft),ee(l,10262931,[at,wt+.014,Z],[at,wt+.014,.485],.012,6)}}Et(-10.9,.5,[[6.39,.4],[5.17,.4],[4.91,.035],[3.68,.035],[3.34,.36,.61],[3.25,.46,.64],[2.55,.46,.64],[2.4,.11,.64],[.19,.11,.64],[.1,.23,.64]]),Et(-4.75,.5,[[6.39,1.08],[5.11,1.08],[4.89,.717],[3.52,.717],[3.33,.792],[2.56,.792],[2.27,.09],[.19,.09],[.1,.22]]),yield;let bt=[];for(let V of[o,l,c,h,p,g,f,d]){let K=new si;K.setAttribute("position",new Pn(V.p,3)),K.setAttribute("color",new Pn(V.c,3)),K.setAttribute("uv",new Pn(V.uv,2)),K.setIndex(V.ix),K.computeVertexNormals(),bt.push([K,V.mat]),yield}for(let V of mi){let K=new bi;K.name=V.ad,K.position.set(V.x,V.zemin||0,V.z);for(let[P,Y]of bt){let J=new Mn(P,Y);J.renderOrder=Y===d.mat?2:Y===f.mat?1:0,J.castShadow=!Y.transparent&&Y!==g.mat,J.receiveShadow=!0,K.add(J)}s.add(K),r.push({blok:V.ad,kat:1,no:1,plan:"villa",kutu:[-22.1,0,-8.5,-2.2,i,1.15],ic:{yer:[-22.2,.02,1.2],don:0,ayna:!1},balkon:K.localToWorld(new it(-4,e+1.6,-5.2)).toArray(),bak:[1,-.12,.1]})}return s}function*Ep({mobil:n=!1,renderer:t}={}){let e=new bi,{sin:i,cos:s,PI:r,max:a,min:o,abs:l,sqrt:c,hypot:h,exp:d,floor:f}=Math,p=r*2,g=rr.smoothstep,v=it,x=9451,u=(_=0,E=1)=>_+(E-_)*((x=Math.imul(1664525,x)+1013904223>>>0)/4294967296),S=(_,E)=>.42*i(_+.7*i(E*1.7))+.33*s(1.31*E-_*.61)+.25*i(_*2.1+E*.71),T=[],b=new Pe,w=new v,M=new v;function m(_,E={},k=mi,O=!0){let nt=E.clearcoat?rl:ji,Ct={m:new nt({name:_,vertexColors:!0,roughness:.91,side:On,...E}),list:k,cast:O,p:[],n:[],uv:[],c:[],id:[]};return T.push(Ct),Ct}function A(_,E,k,O,nt,ct){let{p:Ct,n:It,c:Pt,id:Tt}=_,Ut=Ct.length/3;ct||(w.fromArray(E[1]).sub(M.fromArray(E[0])),w.cross(M.fromArray(E[2]).sub(new v(...E[0]))).normalize()),b.set(k);for(let Nt=0;Nt<E.length;Nt++){let[qt,ve,fe]=E[Nt],qe=nt?.[Nt]??1;Ct.push(qt,ve,fe),ct?It.push(...Array.isArray(ct[0])?ct[Nt]:ct):It.push(w.x,w.y,w.z),Pt.push(b.r*qe,b.g*qe,b.b*qe),O?_.uv.push(...O[Nt]):_.uv.push(l(w.x)>.8?fe:qt,l(w.y)>.8?fe:ve),Nt>1&&Tt.push(Ut,Ut+Nt-1,Ut+Nt)}}function F(_,E,k,O,nt,ct,Ct,It,Pt){A(_,[[E,ct,nt],[O,ct,nt],[O,ct,k],[E,ct,k]],Ct,It,Pt)}function C(_,E,k,O,nt,ct,Ct,It,Pt=0,Tt=0,Ut=.72){let Nt=(Ue,We,ti)=>[E+s(Pt)*Ue-i(Pt)*We,ti,O+i(Pt)*Ue+s(Pt)*We],qt=(Ue,We)=>[Nt(-nt/2+Ue,Ct/2-Ue,We),Nt(nt/2-Ue,Ct/2-Ue,We),Nt(nt/2-Ue,-Ct/2+Ue,We),Nt(-nt/2+Ue,-Ct/2+Ue,We)],ve=qt(0,k),fe=qt(0,k+ct-Tt),qe=Tt?qt(Tt,k+ct):fe;for(let Ue=0;Ue<4;Ue++){let We=(Ue+1)%4;A(_,[ve[Ue],ve[We],fe[We],fe[Ue]],It,0,[Ut,Ut,.96,.96]),Tt&&A(_,[fe[Ue],fe[We],qe[We],qe[Ue]],It)}A(_,qe,It)}let q=(_,E,k,O,nt,ct,Ct)=>C(_,(E+O)/2,-.32,(k+nt)/2,O-E,ct+.32,nt-k,Ct),X=m("Yamaç ve ova",{},null,!1),z=m("Bahçe taşı"),W=m("Uç parseller",{},null),st=m("Yollar",{},null),Q=m("Duvar"),$=m("Çim",{},mi,!1),ut=m("Deck"),mt=m("Mozaik"),yt=m("Su",{roughness:.12,transparent:!0,opacity:.53,side:cs},mi,!1),Rt=mi.at(-1).z-10.51;function Gt(_,E){let k=a(-_-51,_-18,E-25,Rt-12-E),O=-10*d(-(((_+85)/25)**2))+3*g(-_,95,155);return _<-184&&_>-222&&E>-104&&E<=10||_<-130&&_>-222&&E>10&&E<178?3.7:-.26-44*g(h(_,E),660,930)+g(k,0,26)*(O+g(k,50,200)*(9*S(_/87,E/105)+3*S(_/24,E/31))+g(k,165,370)*(-22+17*S(_/242,E/269)))}let Se=[];for(let _=0;_<16;_++){let E=-19.8+.526*_,k=_%2?.73:1.13;C(z,E,-.093,3.51-k/2,.36,.074,k,15193793,0,.007),Se.push([E,k])}e.userData.yukseklik=(_,E)=>{for(let k of mi){let O=E-k.z;if(!(_<-23||_>4.3||O<-10.51||O>5.29||k===mi[0]&&O>5.29-.956*_))return _>=0&&_<=2.94&&O>=-6.8&&O<=0?-.06:_>=-2.04&&_<=3.45&&O>=-7.34&&O<=.53?0:_<=-6.7&&O<-8.6?-.01:_>=-22&&_<=-2.2&&O>=-8.49&&O<.5?_>=-6.7&&O<-7.34?-.048:-.135:Se.some(([nt,ct])=>l(_-nt)<.18&&O>3.51-ct&&O<3.51)?-.019:-.048}if(E>=Rt-10&&E<=25){if(_>=-30&&_<-23)return _>=-24.4?-.05:-.12;if(_>=4.3&&_<=13)return _<=6.5?-.06:-.12;if(E>o(5.29,5.29-.956*_)&&_>=-23&&_<4.3)return-.14;if(E<-89.51&&E>-98.51&&_>=-23&&_<=4.3)return-.12}return Gt(_,E)};let _t=n?72:118,Ht=_=>{let E=_/_t*2-1;return 160*E+1330*E**5};for(let _=0;_<_t;_++){for(let E=0;E<_t;E++){let k=Ht(_),O=Ht(_+1),nt=Ht(E)-70,ct=Ht(E+1)-70;if(O>0&&k<2.94&&nt<0&&ct>Rt&&mi.some(It=>nt<It.z&&ct>It.z-6.8))continue;let Ct=[[k,ct],[O,ct],[O,nt],[k,nt]].map(([It,Pt])=>[It,Gt(It,Pt),Pt]);A(X,Ct,14796945,0,Ct.map(([It,,Pt])=>.75+.24*S(It/30,Pt/41)+.13*S(It/9,Pt/8)));for(let[It,[Pt,,Tt]]of Ct.entries()){let Ut=g(-Pt+7*S(Pt/12,Tt/13),51,63)*(1-g(-Pt,215,322))*(1-g(Tt,8,25)*g(-Pt,117,144)),Nt=X.c.length-12+It*3;X.c[Nt]*=1-.915*Ut,X.c[Nt+1]*=1-.87*Ut,X.c[Nt+2]*=1-.84*Ut}}_%12===0&&(yield)}let Yt=m("Sıradağlar",{},null,!1);function de(_,E,k){_.m.customProgramCacheKey=()=>String(E)+k,_.m.onBeforeCompile=O=>{O.fragmentShader=O.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          float haze=1.-exp(-pow(vFogDepth*.00034,2.));
          gl_FragColor.rgb=mix(gl_FragColor.rgb,${k},haze*${E});
        #endif`)}}Yt.m.customProgramCacheKey=()=>"dag-ova",Yt.m.onBeforeCompile=_=>{_.vertexShader=`varying vec3 vArazi;
`+_.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vArazi=position;
    `),_.fragmentShader=`
      varying vec3 vArazi;
      float parsel(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float ortu(vec2 p){
        vec2 i=floor(p),f=smoothstep(0.,1.,fract(p));
        return mix(mix(parsel(i),parsel(i+vec2(1,0)),f.x),
                   mix(parsel(i+vec2(0,1)),parsel(i+1.),f.x),f.y);
      }
    `+_.fragmentShader.replace("#include <fog_fragment>",`
      float r=length(vArazi.xz), y=vArazi.y;
      float uzak=smoothstep(1000.,4000.,distance(cameraPosition,vArazi));
      float yatay=atan(vArazi.x,-vArazi.z)*3560.;
      // Yamaçta yatay uzanan küçük açıklıklar, ovada daha geniş tarla sınırları.
      vec2 q=vec2(yatay*.035,y*.127+min(0.,r-3300.)*.006);
      q.y+=1.31*ortu(q*vec2(.34,.39))+.35*ortu(q*vec2(1.21,.72));
      float koru=ortu(q*vec2(.42,1.7));
      float tane=ortu(q*vec2(5.3,3.6));
      float ekin=parsel(floor(q+vec2(.4*floor(q.y),0.)));
      float acik=smoothstep(.68,.91,.5*ekin+.5*tane);
      float pus=1.-smoothstep(-12.,58.,y);
      vec3 dag=mix(vec3(.337,.396,.478),vec3(.49,.53,.58),pus);
      dag+=(koru-.5)*.076+(tane-.5)*.049+acik*vec3(.145,.136,.112);
      vec3 ova=mix(vec3(.41,.413,.386),vec3(.79,.745,.671),ekin*.71+.29*tane);
      float agac=1.-smoothstep(.062,.21,abs(fract(q.y+.22*tane)-.5));
      ova=mix(ova,vec3(.18,.214,.195),agac*smoothstep(.27,.61,koru));
      ova+=(tane-.5)*.16+acik*.105+.05*(vColor.rgb-vec3(.47,.35,.19));
      // Yakın ovada sınırlar kotu değil, yatay tarla sıralarını izler.
      float sira=(r-985.)/105.+.18*(ortu(vArazi.xz/230.)-.5);
      float piksel=fwidth(sira);
      if(r<2200.){
        vec2 p=vec2(yatay/510.+.24*sira,sira+.5);
        float ton=ortu(floor(p)+smoothstep(.40,.60,fract(p)));
        vec3 tarla=mix(vec3(.655,.607,.464),vec3(.72,.667,.51),smoothstep(.12,.88,ton));
        // İki sırada bir kesintili çit. Uzakta pikselden dar çizgiyi yumuşat.
        float sinir=abs(mod(sira+1.,2.)-1.);
        float kalinlik=.06+.09*ortu(vArazi.xz/17.);
        float en=kalinlik+.5*piksel;
        float cit=(1.-smoothstep(.02,en,sinir))*kalinlik/en;
        cit*=smoothstep(.23,.50,ortu(vArazi.xz/105.));
        tarla=mix(tarla,vec3(.17,.25,.13),cit);
        ova=mix(tarla,ova,smoothstep(1450.,2200.,r));
      }
      vec3 arazi=mix(ova,dag,smoothstep(-13.,14.,y));
      gl_FragColor.rgb=mix(arazi,vec3(.69,.75,.8),.052*uzak);
    `)};let Kt=n?320:576;for(let _=0;_<Kt;_++){let E=p*_/Kt,k=i(E),O=s(E),nt=11+8*S(6*k,5*O)+3*S(25*k,22*O)+23*g(k,-.65,-.405)*g(O,.52,.82)+32*g(k,-.394,-.3)*g(O,.76,.93)+4.8*S(47*k,33*O)+2.4*S(87*k,77*O)+35*d(-(((k+.035)/.187)**2))*g(O,.8,.94);for(let It of[-80,nt])Yt.p.push(3560*k,It,-3560*O),Yt.n.push(-k,0,O),Yt.c.push(1,1,1),Yt.uv.push(_/Kt,It);let ct=_*2,Ct=(ct+2)%(Kt*2);Yt.id.push(ct,Ct,Ct+1,ct,Ct+1,ct+1)}yield;let Te=15657693;function Ie(_,E,k,O=0){C(_,E,-.2,k,.426,1.82,.427,Te,O,.007,.48),C(_,E,1.62,k,.49,.059,.49,11775914,O,.008),C(_,E+i(O)*.214,.79,k-s(O)*.214,.055,.65,.016,4867905,O)}function Jt(_,E,k,O,nt,ct){let Ct=Math.atan2(nt-k,O-E),It=h(O-E,nt-k)-.32;C(_,(E+O)/2,-.2,(k+nt)/2,It,ct+.2,.19,Te,Ct,.008,.42)}for(let _=0;_<=6;_++){let E=-19.82+_*3.956;Ie(Q,_===6?4.3:E,-10.51),_&&Jt(Q,E-3.956,-10.51,_===6?4.3:E,-10.51,1.2)}for(let _=0;_<4;_++){let E=1.18-_*3.897;_<3&&Ie(Q,4.3,E,-r/2),_<3&&Jt(Q,4.3,E-3.897,4.3,E,[1.12,.91,1.26,1.18][_])}for(let[_,{z:E}]of mi.entries()){if(_===0||_===6){for(let k=0;k<6;k++){let O=-19.82+k*3.956;Ie(W,O,E+5.29),k&&Jt(W,O-3.956,E+5.29,O,E+5.29,1.14)}_===0?Jt(W,-.04,5.29,4.3,1.18,1.26):(Jt(W,-.04,E+5.29,4.3,E+5.29,1.14),Ie(W,4.3,E+5.29))}_&&Jt(W,4.3,E+1.18,4.3,E+5.29,1.14)}function ee(_,E,k){let O=document.createElement("canvas"),nt=O.getContext("2d");_.save(),_.globalCompositeOperation="overlay";for(let[ct,Ct]of k){O.width=O.height=ct+1;let It=nt.createImageData(ct+1,ct+1),Pt=It.data;for(let Tt=0;Tt<=ct;Tt++)for(let Ut=0;Ut<=ct;Ut++){let Nt=(Tt*(ct+1)+Ut)*4,qt=Ut===ct||Tt===ct?Pt[(Tt%ct*(ct+1)+Ut%ct)*4]:u(0,256);Pt[Nt]=Pt[Nt+1]=Pt[Nt+2]=qt,Pt[Nt+3]=255}nt.putImageData(It,0,0),_.globalAlpha=Ct,_.drawImage(O,.5,.5,ct,ct,0,0,E,E)}_.restore()}let Bt=(_,E,k,O,nt,ct)=>{_.fillStyle=E,_.fillRect(k,O,nt,ct)};function re(_,E,k=0){_.m.map=E,k&&(_.m.bumpMap=E,_.m.bumpScale=k)}let we=[[0,0],[1,0],[1,1],[0,1]],pe=Hn(1024,(_,E)=>{Bt(_,"#555b49",0,0,E,E),ee(_,E,[[3,.19],[8,.09],[47,.12],[264,.29],[1024,.51]])},5.6);yield;let Ge=pe.image.getContext("2d");for(let _=0;_<12;_++){Ge.strokeStyle=["#303e2888","#949e7377","#73785f66","#283421aa"][_%4],Ge.lineWidth=1.3,Ge.beginPath();for(let E=0;E<6500;E++){let k=u(0,1024),O=u(0,1024);Ge.moveTo(k,O),Ge.lineTo(k+u(-6,6),O+u(-7,7))}Ge.stroke(),_%3===2&&(yield)}re($,pe,.0018),$.m.onBeforeCompile=_=>{_.vertexShader=`varying vec2 bahce;
`+_.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bahce=position.xz;
      #ifdef USE_INSTANCING
        bahce+=instanceMatrix[3].xz;
      #endif
    `),_.fragmentShader=`varying vec2 bahce;
`+_.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 p=bahce;
      float lekeler=sin(p.x*2.1+sin(p.y*2.7))+cos(p.y*3.3+p.x*1.42);
      diffuseColor.rgb*=1.+.09*lekeler;
      float d=length((p-vec2(-1.86,1.56))*vec2(.92,1.35));
      d+=.09*sin(9.*p.x)*cos(7.*p.y)+.07*lekeler+.45*(diffuseColor.g-.1);
      diffuseColor.rgb*=mix(vec3(2.84,1.68,1.48),vec3(1.),smoothstep(.26,1.13,d));`)};let ue=16777215;F($,-23,1.15,-.04,5.29,-.048,ue),F($,-23,-8.6,-22,1.15,-.048,ue),F($,-22,.5,-2.04,1.15,-.048,ue),F($,-22,-8.6,-6.7,-8.49,-.048,ue),F($,-22,-8.49,-6.7,.5,-.135,ue),F($,-6.7,-7.34,-2.2,.5,-.135,ue),F($,-6.7,-10.51,4.3,-7.34,-.048,ue),F($,-2.2,-7.34,-2.04,.5,-.048,ue),F($,-2.04,.53,-.04,1.15,-.048,ue);let Rn=m("Köşe çimi",{map:pe},null,!1);Rn.m.onBeforeCompile=$.m.onBeforeCompile;for(let[_,{z:E}]of mi.entries())A(Rn,[[-.04,-.048,E+5.29],[4.3,-.048,E+(_?5.29:1.18)],[4.3,-.048,E+.53],[-.04,-.048,E+.53]],ue);q(z,-23,-10.51,-6.7,-8.6,-.01,8815745);let Zt=Hn(512,(_,E)=>{Bt(_,"#f8f7f5",0,0,E,E);for(let k=0;k<6500;k++)Bt(_,"#7049320b",u(0,E),u(0,E),u(1,4),u(1,9));Bt(_,"#64564822",0,0,2,E),ee(_,E,[[10,.24],[64,.2],[512,.85]])},1.85);re(Q,Zt,.012),re(W,Zt,.012),yield,re(ut,Hn(1024,(_,E)=>{for(let k=0;k<8;k++){let O=k*128;Bt(_,["#b17d68","#ae7968","#b9816d","#b6826c","#b07e6b"][k%5],0,O,E,128);for(let nt=0;nt<19;nt++){let ct=O+3+nt*6.5;Bt(_,"#612f25a6",0,ct,E,1.7),Bt(_,"#f6ceac99",0,ct+2,E,1)}Bt(_,"#553327",0,O,E,4),Bt(_,"#dca28a",0,O+4,E,1.7);for(let nt=0;nt<600;nt++)Bt(_,"#431a1312",u(0,E),O+u(5,127),u(5,160),.7)}ee(_,E,[[512,.08]])},1.168),.0022);let un=(_,E,k,O,nt=!1,ct=0)=>{let Ct=nt?O-E:k-_,It=ct||(nt?k-_:O-E);F(ut,_,E,k,O,0,16777215,nt?[[Ct,0],[Ct,It],[0,It],[0,0]]:[[0,It],[Ct,It],[Ct,0],[0,0]])};un(-2.04,-7.34,-.18,.53),un(-.18,-7.34,-.034,.53,!0),un(2.974,-7.34,3.45,.53,!0,.438);for(let[_,E]of[[-7.34,-6.834],[.034,.53]])un(-.034,_,2.974,E,!1,.438);for(let[_,E,k,O]of[[-.034,-6.834,0,.034],[2.94,-6.834,2.974,.034],[0,-6.834,2.94,-6.8],[0,0,2.94,.034]])F(ut,_,E,k,O,0,4537913);for(let[_,E,k,O]of[[-2.04,.53,3.45,.53],[3.45,.53,3.45,-7.34],[3.45,-7.34,-2.04,-7.34]]){let nt=h(k-_,O-E);A(ut,[[_,-.13,E],[k,-.13,O],[k,0,O],[_,0,E]],14468537,[[0,0],[nt,0],[nt,.13],[0,.13]])}yield;let Le=512,Dn=Hn(Le,()=>{},5.9),rt=Hn(Le,()=>{},5.1);Dn.colorSpace=Hs;let gn=Dn.image.getContext("2d"),hn=rt.image.getContext("2d"),_e=gn.createImageData(Le,Le),Ft=hn.createImageData(Le,Le),xn=321,ne=()=>(xn=Math.imul(xn,1664525)+1013904223>>>0)/4294967296;function xe(_,E){let k=Float32Array.from({length:_*E},ne);return(O,nt)=>{O=(O+2)*_,nt=(nt+2)*E;let ct=f(O),Ct=f(nt),It=ct%_,Pt=(ct+1)%_,Tt=Ct%E*_,Ut=(Ct+1)%E*_,Nt=g(O-ct,0,1),qt=g(nt-Ct,0,1);return(k[Tt+It]*(1-Nt)+k[Tt+Pt]*Nt)*(1-qt)+(k[Ut+It]*(1-Nt)+k[Ut+Pt]*Nt)*qt}}let B=xe(19,45),I=xe(86,39),gt=xe(13,14),Dt=xe(16,13),Lt=new Float32Array(Le*Le);for(let _=0;_<Le;_++){for(let E=0;E<Le;E++){let k=E/Le,O=_/Le,nt=k+.033*gt(k,O),ct=O+.027*Dt(k,O);Lt[_*Le+E]=B(nt,ct+nt)+.39*I(nt-ct,ct)}_%96===0&&(yield)}let zt=24,Xt=Float32Array.from({length:zt*zt*2},ne);for(let _=0;_<Le;_++){for(let E=0;E<Le;E++){let k=E/Le,O=_/Le,nt=(_*Le+E)*4,ct=Lt[_*Le+(E+1)%Le]-Lt[_*Le+(E+511)%Le],Ct=Lt[(_+1)%Le*Le+E]-Lt[(_+511)%Le*Le+E];_e.data[nt]=128+205*ct,_e.data[nt+1]=128+205*Ct,_e.data[nt+2]=248,_e.data[nt+3]=255;let It=zt*(k+.04*gt(k,O)+.008*I(k,O)),Pt=zt*(O+.044*Dt(k,O)+.009*B(k,O)),Tt=5,Ut=5;for(let ve=f(Pt)-1;ve<=f(Pt)+1;ve++)for(let fe=f(It)-1;fe<=f(It)+1;fe++){let qe=2*((ve+zt)%zt*zt+(fe+zt)%zt),Ue=(It-fe-Xt[qe])**2+(Pt-ve-Xt[qe+1])**2;Ue<Tt?(Ut=Tt,Tt=Ue):Ue<Ut&&(Ut=Ue)}let Nt=c(Ut)-c(Tt),qt=d(-Nt*Nt*285)*(.38+.78*Dt(k,O));Ft.data[nt]=72+156*qt,Ft.data[nt+1]=194+75*qt,Ft.data[nt+2]=237+31*qt,Ft.data[nt+3]=255}_%48===47&&(yield)}gn.putImageData(_e,0,0),hn.putImageData(Ft,0,0),Object.assign(yt.m,{normalMap:Dn,normalScale:new ye(.224,.235),roughness:.127,opacity:.49}),yt.m.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
      float sky = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      float sheet = smoothstep(.23,.55,vColor.r);
      outgoingLight = mix(outgoingLight,vec3(.48,.73,1.),.012+.51*sky);
      diffuseColor.a = mix(diffuseColor.a+.37*sky,.24+.45*sky,sheet);
      outgoingLight = mix(outgoingLight,vec3(.62,.84,.92),sheet*.27);
      #include <opaque_fragment>`)},re(mt,Hn(512,(_,E)=>{Bt(_,"#94c9db",0,0,E,E);for(let k=0;k<16;k++)for(let O=0;O<16;O++)Bt(_,["#19659a","#297cb2","#175285","#3089b9","#23589a"][f(u(0,5))],32*k,32*O,30,30)},.4),.001);let Et=m("Kostik",{map:rt,emissive:2381186,emissiveIntensity:.6},mi,!1);F(Et,0,-6.8,2.94,0,-1.53,16777215,0,[.62,.67,.84,.7]);let bt=[[0,0],[2.94,0],[2.94,-6.8],[0,-6.8]];bt.forEach(([_,E],k)=>{let[O,nt]=bt[(k+1)%4],ct=h(O-_,nt-E);for(let[Ct,It,Pt,Tt]of[[Et,-1.53,-.15,4756672],[mt,-.15,0,16777215]])A(Ct,[[O,It,nt],[_,It,E],[_,Pt,E],[O,Pt,nt]],Tt,[[0,It],[ct,It],[ct,Pt],[0,Pt]],It<-1?[.52,.52,.96,.96]:null)}),F(yt,0,-6.8,2.94,0,-.06,4824253);let V=m("Paslanmaz",{metalness:.64,roughness:.22});function K(_,E,k,O=!0,nt=!1){for(let ct=1;ct<E.length;ct++){let Ct=E[ct-1],It=E[ct];for(let Pt=0;Pt<Ct.length-(O?0:1);Pt++){let Tt=(Pt+1)%Ct.length,Ut=[Ct[Pt],Ct[Tt],It[Tt],It[Pt]];A(_,Ut,k,we,null,nt?Ut.map(Nt=>Nt.slice(3)):null)}}}let P=(_,E)=>Array.from({length:_},(k,O)=>E(O));function Y(_,E,k,O,nt,ct,Ct,It,Pt=8,Tt=5){K(_,P(Tt+1,Ut=>{let Nt=(Ut/Tt-.5)*3.139;return P(Pt,qt=>{let ve=p*qt/Pt,fe=s(Nt)*s(ve),qe=i(Nt),Ue=-s(Nt)*i(ve);return[E+nt*fe,k+ct*qe,O+Ct*Ue,...new v(fe/nt,qe/ct,Ue/Ct).normalize().toArray()]})}),It,!0,!0)}function J(_,E,k,O,nt=5){let ct=new v(0,0,1);K(_,E.map((Ct,It)=>{let Pt=new v(...E[It+1]||Ct).sub(new v(...E[It-1]||Ct)).normalize();l(Pt.dot(ct))>.99&&ct.set(1,0,0);let Tt=new v().crossVectors(Pt,ct).normalize();return ct.crossVectors(Tt,Pt).normalize(),P(nt,Ut=>{let Nt=p*Ut/nt,qt=ct.clone().multiplyScalar(s(Nt)).addScaledVector(Tt,i(Nt));return[...new v(...Ct).addScaledVector(qt,k).toArray(),...qt.toArray()]})}),O,!0,!0)}for(let _ of[-1.2,-3.4,-5.45])Y(V,.014,-.43,_,.035,.115,.115,12634060,12,4),Y(Et,.044,-.43,_,.021,.091,.091,16777215,12,4);C(V,3.17,0,-3.5,.23,.026,.43,11185844,0,.007),K(V,[[3.17,.012,0],[3.16,.25,.08],[3.13,.4,.32],[3.075,.5,.69],[2.99,.553,1.23],[2.89,.56,1.62],[2.78,.53,1.87],[2.73,.5,2.01]].map(([_,E,k])=>[[1,-1],[1,1],[-1,1],[-1,-1]].map(([O,nt])=>[_-O*.037*s(k),E-O*.037*i(k),-3.5+nt*(.127+E*.115)])),14804712);let ft=n?13:23,tt=(_,E)=>{let k=_/ft-.5;return[2.74-.29*E-.006*i(48*k+6*E)-.005*s(19*k-9*E),.515-.574*E*E,-3.5+k*(.359-.05*E*E)]};for(let _=0;_<ft;_++)for(let E=0;E<7;E++){let k=E/7,O=(E+1)/7;A(yt,[tt(_,O),tt(_+1,O),tt(_+1,k),tt(_,k)],12905210,[[_/ft,O],[(_+1)/ft,O],[(_+1)/ft,k],[_/ft,k]])}for(let _=0;_<(n?39:95);_++){let E=u(2.35,2.54),k=u(-.054,-.017),O=u(-3.67,-3.33),nt=u(.008,.032);A(z,[[E-nt,k,O-nt],[E+.006,k+nt,O],[E+nt,k,O+nt]],15137791,we,null,[0,1,0])}yield;function lt(_,E,k,O){return Hn(_,(nt,ct)=>{Bt(nt,"#706c67",0,0,ct,ct);for(let Ct=0;Ct<k;Ct++){let It=u(0,ct),Pt=u(0,ct),Tt=u(.35,1.5)*ct/c(k);nt.beginPath();for(let Ut=0;Ut<6;Ut++){let Nt=p*Ut/6,qt=Tt*u(.65,1.25);nt.lineTo(It+s(Nt)*qt,Pt+i(Nt)*qt)}nt.closePath(),nt.strokeStyle="#484345aa",nt.lineWidth=Tt*.26,nt.stroke(),nt.fillStyle=O[f(u(0,O.length))],nt.fill()}ee(nt,ct,E>2?[[85,.13],[256,.16]]:[[8,.26],[256,.2]])},E)}let wt=m("Çakıl",{map:lt(512,1.2,950,["#e4e2d8","#67656a","#abaaa5","#fffdfa"])});F(wt,3.45,-7.34,4.3,.53,-.058,16777215);for(let _=0;_<(n?86:310);_++){let E=u(3.5,4.14),k=u(-7.29,.48),O=u(.035,.079);Y(z,E,-.048,k,O,O*u(.4,.85),O*u(.67,1.3),u()<.45?5328722:15657696,5,2)}yield;let at=Hn(256,(_,E)=>{for(let k=0;k<245;k++){let O=u(0,p),nt=c(u())*107,ct=126+s(O)*nt,Ct=137+i(O)*nt*.86,It=(ct-128)*.17+u(-9,9),Pt=u(-19,-9);_.strokeStyle=["#c3c8ac","#ffffff","#939c86","#eae9db"][k%4],_.lineWidth=2,_.beginPath(),_.moveTo(ct-It,Ct-Pt),_.lineTo(ct+It,Ct+Pt);for(let Tt=-3;Tt<4;Tt++){let Ut=ct+It*Tt/4,Nt=Ct+Pt*Tt/4;_.moveTo(Ut,Nt),_.lineTo(Ut+It*.51+(Tt%2?7:-7),Nt+Pt*.57)}_.stroke()}});function Z(_){return _.m.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        normal *= faceDirection;`)},_}let St=Z(m("Mazı ve servi",{map:at,alphaTest:.39}));function At(_,E,k,O,nt,ct,Ct,It,Pt=0,Tt=.48){let Ut=s(It),Nt=i(It),qt=we.map(([fe,qe])=>[E+(fe-.5)*nt*Ut+Nt*qe*Pt,k+(qe-.5)*ct,O-(fe-.5)*nt*Nt+Ut*qe*Pt]),ve=we.map(([fe,qe])=>new v(Nt*.68+(fe-.5)*Ut,qe-.12,Ut*.68-(fe-.5)*Nt).normalize().toArray());A(_,qt,Ct,we,[Tt,Tt,1.35,1.26],ve)}function Vt(_,E,k,O,nt){Y(z,_,O*.46,E,k*.64,O*.39,k*.64,nt,6,3);for(let ct=0;ct<(n?17:33);ct++){let Ct=ct*2.4,It=u(.08,.92),Pt=k*.7*c(1-(2*It-1)**2);At(St,_+Pt*i(Ct),It*O,E+Pt*s(Ct),k*1.3,O*.54,nt,Ct)}}function jt(_,E,k,O){let nt=[5730371,5400635,6321489,4743731][f(u(0,4))];J(z,[[_,-.05,E],[_,k*.86,E]],.019,7888192,4);let ct=n?29:49;for(let Ct=0;Ct<ct;Ct++){let It=Ct*2.4,Pt=Ct/ct,Tt=O*(.91-Pt*.67)*u(.67,1.27),Ut=Tt*u(.16,.74);At(St,_+i(It)*Ut,Pt*k*.89+.11,E+s(It)*Ut,Tt*1.62,k*u(.18,.32),nt,It,Tt*.48,.43+Pt*.42)}}for(let _=0;_<16;_++)jt(-5.64+_*.613,-10.05+u(-.09,.09),u(1.57,2.06),u(.29,.43));for(let _=0;_<10;_++){let E=-19.32+1.95*_;jt(E,4.81,u(1.46,1.95),u(.21,.3)),Vt(E+.94,4.79,.245,.49,_%3?7705389:4154910)}jt(-20.1,1.97,2.14,.33),Vt(-19.42,1.91,.32,.62,6851878);for(let _=0;_<7;_++){let E=[-7.25,-6.14,-5.17,-4.28,-2.44,-1.26,.03][_];Vt(3.82,E,.2,u(.42,.67),[5468963,8288045,5400357,11235884,11763253,6717482,6455589][_]),_!==3&&Vt(3.75,E+.48,.132,.225,7439457)}J(z,[[-11.96,-.05,1.38],[-11.96,1.49,1.38]],.026,6900018);for(let _=0;_<68;_++){let E=_*.29,k=.163-_*.00165;At(St,-11.96+k*i(E),.18+_*.021,1.38+k*s(E),.39-_*.002,.32,6653483,E)}yield;let De=Hn(128,_=>{for(let E=-128;E<256;E+=32)for(let k of[-1,1]){_.beginPath(),_.moveTo(E,0),_.lineTo(E+k*128,128);for(let[O,nt]of[[9,"#999996"],[6,"#d5d2cf"],[2,"#ffffff"]])_.lineWidth=O,_.strokeStyle=nt,_.stroke()}},.205),yn=m("Örgü",{map:De,alphaTest:.45}),nn=2499880,Ze=(_,E,k,O,nt,ct)=>P(ct+1,Ct=>[_+O*s(p*Ct/ct),E,k+nt*i(p*Ct/ct)]),Je=-1.55,Me=.05,mn=7827312;J(V,Ze(Je,.035,Me,.494,.49,20),.029,nn),J(V,P(16,_=>{let E=a(0,_-4)*r/22;return[Je-.528*s(E),.035+o(_,4)*.313+.63*i(E),Me]}),.031,nn,7),J(V,[[Je,1.92,Me],[Je,1.825,Me]],.011,nn);for(let _=0;_<2;_++)J(V,P(7,E=>[Je+.016*s(E*r/3)*(_%2),1.848+.045*_+.029*i(E*r/3),Me+.016*s(E*r/3)*(1-_%2)]),.004,nn,3);let Cn=n?12:24;function ui(_,E){for(let k=1;k<_.length;k++)for(let O=0;O<Cn;O++){let nt=(O+1)%Cn;A(yn,[_[k-1][O],_[k-1][nt],_[k][nt],_[k][O]],mn,we.map(([ct,Ct])=>[(O+ct)*p*E/Cn,(k+Ct)*.126]))}return J(z,_.at(-1).concat([_.at(-1)[0]]),.018,mn),_.at(-1)}let Xi=ui(P(5,_=>P(Cn,E=>{let k=p*E/Cn,O=_/4,nt=.21+.79*i(1.57*O);return[Je+.45*nt*s(k),.255+O*(.395-.17*s(k)+.115*s(k)**4),Me+.503*nt*i(k)]})),.44),$n=ui(P(4,_=>P(Cn,E=>{let k=p*E/Cn,O=.025+.088*_;return[Je+O*s(k),1.829-.028*_-.006*_*_,Me+O*i(k)]})),.236);for(let _ of[1,4,8,11]){let E=_*Cn/12;J(V,[Xi[E],$n[_===1||_===11?0:E]],.008,nn)}Y(z,Je+.026,.559,Me,.439,.164,.458,10787737,12,6),Y(z,Je-.237,.819,Me,.173,.308,.397,9735309,12,6);for(let _ of[-1,1])Y(z,Je+.036,.68,Me+.323*_,.31,.126,.123,9209221,9,4);let Is=(_,E,k,O,nt,ct,Ct)=>{let It=n?10:18,Pt=4,Tt=P(Pt+1,Ut=>{let Nt=Ut/Pt,qt=.92+.12*Nt;return P(It+1,ve=>{let fe=(ve/It-.5)*3.87;return[E-s(fe)*ct*qt,k+Nt*nt,O+i(fe)*ct*qt]})});for(let Ut=0;Ut<Pt;Ut++)for(let Nt=0;Nt<It;Nt++)A(_,[Tt[Ut][Nt],Tt[Ut][Nt+1],Tt[Ut+1][Nt+1],Tt[Ut+1][Nt]],Ct,we.map(([qt,ve])=>[(Nt+qt)*ct*4.3/It,(Ut+ve)*nt/Pt]));for(let Ut of[0,It])J(xs,Tt.map(Nt=>Nt[Ut]),.021,Ct);J(xs,Tt[Pt],.022,Ct)},xs=m("Arka bahçe örgüsü",{map:De,alphaTest:.45},mi.slice(0,1));for(let _ of[-3.39,-.61]){let E=xs.p.length;if(Is(xs,_,.34,-8.95,.55,.46,16776953),_>-2)for(let k=E;k<xs.p.length;k+=3)xs.p[k]=2*_-xs.p[k];Y(W,_,.4,-8.95,.43,.099,.449,15064529,14,6);for(let k of[-1,1])for(let O of[-1,1])J(W,[[_+k*.33,-.05,-8.95+O*.32],[_+k*.23,.37,-8.95+O*.24]],.029,16777215)}Y(W,-2,.562,-8.95,.552,.035,.552,2568249,24,4),J(W,Ze(-2,.55,-8.95,.549,.549,24),.024,16777215);for(let _ of[-1,1])for(let E of[-1,1])J(W,[[-2+_*.32,-.05,-8.95+E*.32],[-2+_*.19,.54,-8.95+E*.19]],.025,16448250);yield;let Ri=Z(m("Pah fidanları",{map:at,alphaTest:.39},mi.slice(0,1)));for(let _=0;_<3;_++){let E=.39+1.39*_,k=4.28-1.32*_;J(W,[[E,-.05,k],[E,1.35,k]],.016,5784629);for(let O=0;O<48;O++){let nt=O*2.4,ct=.18-.0028*O;At(Ri,E+ct*i(nt),.16+O*.03,k+ct*s(nt),ct*2.51,.45,5795138,nt,.07)}}let Vi=m("Çim yaprakları",{},[mi[0]],!1);for(let _=0;_<(n?4400:15400);_++){let E=u(-22.95,4.2),k=u(.54,5.18);if(_%4===0&&(E=u(-6.62,4.16),k=u(-10.4,-7.4)),k>5.24-.956*E||E<-12.4&&E>-14.7&&k>.5&&k<2.3||k<0&&E<-2.2&&k>-8.52||k>2.32&&k<3.57&&Se.some(([nt,ct])=>l(E-nt)<.219&&k>3.46-ct))continue;let O=u()<.08?8750183:u()<.4?6713178:4740418;for(let nt=0;nt<4;nt++){let ct=u(0,p),Ct=.007*i(ct),It=.007*s(ct),Pt=E+u(-.035,.035),Tt=k+u(-.035,.035);A(Vi,[[Pt-Ct,-.05,Tt-It],[Pt+Ct,-.05,Tt+It],[Pt+It*4,u(-.023,.021),Tt-Ct*4]],O,we,[.43,.43,1.64],[0,1,0])}_%1300===0&&(yield)}Z(Vi),yield;function Hn(_,E,k=1){let O=document.createElement("canvas");O.width=O.height=_,E(O.getContext("2d"),_);let nt=new la(O);return nt.wrapS=nt.wrapT=Es,nt.repeat.set(1/k,1/k),nt.anisotropy=o(8,t?.capabilities?.getMaxAnisotropy?.()||4),nt.colorSpace=Pi,nt}let Ai=Hn(512,()=>{}),Vn=Ai.image.getContext("2d");for(let _=0;_<312;_++){let E=u(0,p),k=c(u())*u(167,232),O=256+s(E)*k,nt=256+i(E)*k,ct=u(128,232);for(let Ct=0;Ct<19;Ct++){let It=u(-22,22),Pt=u(-21,21),Tt=f(ct+u(-33,49)-Pt*.7);Vn.fillStyle="rgb("+Tt+","+Tt+","+f(Tt*.96)+")",Vn.beginPath(),Vn.ellipse(O+It,nt+Pt,u(3,8),u(2,4.7),E+u(-1.5,1.5),0,p),Vn.fill()}_%70===69&&(yield)}let Ci=Z(m("Dere ormanı",{map:Ai,alphaTest:.47,roughness:1,emissive:2500899},null,!0)),ys=m("Dallar",{},null);function qi(_,E,k,O,nt,ct,Ct){let It=u(0,p);for(let Pt=0;Pt<Ct;Pt++){let Tt=Pt*2.4+It,Ut=(Pt+.5)/Ct*1.56-.66,Nt=s(Tt),qt=i(Tt),ve=c(1-Ut*Ut)*u(.36,.74),qe=(Ct<7?.83:Ct<12?.77:.62)*u(.84,1.22),Ue=Ut*.96,We=[],ti=[],Be=we.map(([_n,Zn])=>{let wn=(_n*2-1)*qe,ei=(Zn*2-1)*qe,ln=ve-ei*Ue,ni=Nt*ln-qt*wn,Kn=Ut*.82+ei*c(1-Ue*Ue),vs=qt*ln+Nt*wn;return We.push(new v(ni*.48,Kn*.37+.73,vs*.48).normalize().toArray()),ti.push(.99+.38*Kn),[_+O*ni,E+nt*Kn,k+O*vs]});A(Ci,Be,ct,we,ti,We)}}let L=[5330755,5265736,5988422,4278590,5396548];function et(_,E,k,O,nt){let ct=Gt(_,E),Ct=L[f(u(0,5))],It=k*u(.38,.53),Pt=[_+u(-.2,.2),ct+k*.27,E+u(-.2,.2)];if(J(ys,[[_,ct-1.3,E],Pt],k*.016,5261116,n?3:5),nt){let Nt=u()<.5?4607049:3751486,qt=n?4:7,ve=u(0,p);for(let fe=0;fe<qt;fe++){let qe=fe/qt,Ue=ve+fe*2.4,We=k*(.164-.115*qe)*u(.79,1.21);qi(_+.41*We*s(Ue),ct+k*(.34+.62*qe),E+.41*We*i(Ue),We,k*(.17-.05*qe),Nt,n?4:8)}qi(_,ct+k*.9,E,.049*k,.14*k,Nt,n?4:7);return}let Tt=O?4:f(u(4,7)),Ut=u(0,p);qi(_,ct+.58*k,E,It*.94,k*.31,Ct,n?6:16);for(let Nt=0;Nt<Tt;Nt++,Ut+=p/Tt){let qt=Nt===0?.77:u(.4,.69),ve=It*u(.53,.92),fe=_+ve*s(Ut),qe=E+ve*i(Ut),Ue=ct+k*qt;if(qi(fe,Ue,qe,It*u(.58,.86),k*u(.18,.275),Ct,n?O?4:3:10),Nt===0||Nt===f(Tt/2)){let We=.011*k*i(Ut),ti=-.011*k*s(Ut);A(ys,[[Pt[0]-We,Pt[1],Pt[2]-ti],[Pt[0]+We,Pt[1],Pt[2]+ti],[fe+We*.3,Ue,qe+ti*.3],[fe-We*.3,Ue,qe-ti*.3]],5719351)}}}for(let _=0;_<8;_++)for(let E=0;E<62;E++){let k=-58-_*6.6+u(-1.85,1.85),O=-249+E*6.55+_%2*3.26+u(-1.8,1.8);et(k,O,u(5.3,9),!0,!1),E%25===0&&(yield)}for(let _=0;_<(n?603:1540);_++){let E,k;switch(_%5){case 0:E=u(-361,-241),k=u(-305,214);break;case 1:E=u(-320,237),k=u(-413,-246);break;case 2:E=u(-133,263),k=u(78,288);break;case 3:E=u(50,249),k=u(-291,120);break;default:E=u(-245,-117),k=u(-255,12)}k>-102&&k<131&&l(E-(-207+.89*(k+93)/16.5))<11&&(E-=23);let O=E<-114&&S(E/14,k/16)>.05;et(E,k,O?u(10,14):u(5,10),!1,O),_%68===0&&(yield)}for(let _=0;_<150;_++){let E=u(-59,-53),k=u(-253,127),O=u(.91,2.7);qi(E,Gt(E,k)+O*.57,k,O,O*.85,L[_%5],n?6:15),_%40===0&&(yield)}for(let _=0;_<(n?5:9);_++){for(let E=0;E<64;E++){let k=-116-_*(n?29:16)+u(-6,6),O=-303+E*6+u(-3,3);k<-124&&O>10||k<-165&&O>-103||qi(k,Gt(k,O)+2,O,u(6,10),u(3,5),L[E%5],n?4:8)}yield}for(let _=0;_<5;_++){let E=n?172:405;for(let k=0;k<E;k++){let O=(k+u(-.4,.4))*p/E,nt=360+234*_+58*i(5*O+_)+26*s(11*O);if(_!==4&&i(O*12+_*3)<-.72)continue;let ct=nt*i(O),Ct=-nt*s(O);qi(ct,_===4?-23:Gt(ct,Ct)+3,Ct,nt*5.7/E,_===4?u(7,12):u(6,13),L[k%5],n?4:6),k%85===0&&(yield)}}let Mt=Hn(128,_=>{_.fillStyle="#e9e6df",_.fillRect(0,0,128,128),_.fillStyle="#43454b",_.fillRect(25,22,78,71),_.fillStyle="#989392",_.fillRect(60,22,4,71),_.fillRect(0,111,128,6)},3.1),dt=m("Yerleşim",{map:Mt},null,!1),pt=m("Kırma çatı",{},null,!1);de(pt,.45,"vec3(.81,.84,.89)"),de(dt,.52,"vec3(.81,.84,.89)");function Qt(_,E,k,O,nt,ct,Ct,It,Pt=!1){C(Pt?pt:dt,_,nt-4,E,k,4+ct,O,Ct);let Tt=nt+ct+.05,Ut=k/2+.45,Nt=O/2+.45,qt=[_-Ut*.36,Tt+2.5,E],ve=[_+Ut*.36,Tt+2.5,E],fe=[_-Ut,Tt,E+Nt],qe=[_+Ut,Tt,E+Nt],Ue=[_+Ut,Tt,E-Nt],We=[_-Ut,Tt,E-Nt];A(pt,[fe,qe,ve,qt],It),A(pt,[qe,Ue,ve],It),A(pt,[Ue,We,qt,ve],It),A(pt,[We,fe,qt],It)}for(let _=0;_<6;_++){let E=-164+3.4*_,k=39.3+22*_;Qt(E,k,20,18,3.8,4*Bn,16382197,3750210,!0);for(let O of[-1,1]){C(pt,E+O*10.24,3.8,k,1,4*Bn,3.24,4737873),C(pt,E+O*10.84,3.87,k,.36,4*Bn-.12,1.87,2240058);for(let nt of[-1,1])C(pt,E+O*11.42,3.8,k+nt*1.52,.32,4*Bn,.35,16118764);C(pt,E,3.8,k+O*9.82,2.65,4*Bn,.36,2503486)}for(let O=0;O<4;O++){let nt=3.8+O*Bn;for(let ct of[-1,1]){let Ct=E+ct*10.05;C(pt,Ct,nt+.26,k,.18,2.54,16.4,5595243),C(pt,Ct+ct*.61,nt+.03,k,1.75,.38,17.3,15987695),C(pt,Ct+ct*1.39,nt+.41,k,.082,.81,16.83,7699333),C(pt,Ct+ct*1.39,nt+1.22,k,.13,.078,16.85,15197924);for(let It of[-8.25,-4.8,4.8,8.25])C(pt,Ct+ct*.53,nt+.42,k+It,1.76,2.72,.44,16053227);C(pt,E,nt+.4,k+ct*9.05,16,2.25,.18,4671830),C(pt,E,nt+.02,k+ct*9.35,17,.49,1,15263974);for(let It of[-6,-2,2,6])C(pt,E+It,nt+.49,k+ct*9.24,.61,2.65,.6,15527145)}}yield}for(let _=0;_<14;_++){let E=-207+.89*_,k=-93+_*16.5;Qt(E,k,12.8,11,Gt(E,k),7.8,15984346,_%3?11291448:9717046)}let ie=[11836528,13742969,11505758,13285009,9537621,11508071];for(let _=0;_<14;_++){let k=(O,nt)=>{let ct=p*O/154,Ct=868+155*nt+25*i(ct*6)+40*s(ct*4+nt);return[i(ct)*Ct,-25+2*i(ct*8+nt)+g(nt,7,14)*(17+2*S(17*i(ct),13*s(ct))),-s(ct)*Ct]};for(let O=0;O<154;O++)A(Yt,[k(O,_),k(O+1,_),k(O+1,_+1),k(O,_+1)],ie[f(u(0,ie.length))],null,null,[0,1,0]);_%4===0&&(yield)}let Wt,$t;for(let _=0;_<(n?1030:3270);_++){_%14===0&&(Wt=u(-2.5,1.13),$t=u(1510,1960));let E=Wt+u(-.049,.049),k=$t+u(-81,88),O=k*i(E),nt=-k*s(E),ct=u(12,24),Ct=u(10,21),It=u(7,19),Tt=[[O-ct/2,nt+Ct/2],[O+ct/2,nt+Ct/2],[O+ct/2,nt-Ct/2],[O-ct/2,nt-Ct/2]].map(([We,ti])=>[We,It-24,ti]);for(let We=0;We<4;We++){let ti=(We+1)%4;((Tt[We][0]-O)*(Tt[ti][0]-O)>0?(Tt[We][0]-O)*O>0:(Tt[We][2]-nt)*nt>0)||A(dt,[[Tt[We][0],-28,Tt[We][2]],[Tt[ti][0],-28,Tt[ti][2]],Tt[ti],Tt[We]],_%3?16776698:13287608)}let[Ut,Nt,qt,ve]=Tt,fe=[O-ct*.33,It-21,nt],qe=[O+ct*.33,It-21,nt],Ue=_%4?10312011:7565943;A(pt,nt<0?[Ut,Nt,qe,fe]:[qt,ve,fe,qe],Ue),A(pt,O<0?[Nt,qt,qe]:[ve,Ut,fe],Ue),_%320===0&&(yield)}function Ae(_){return Hn(1024,(E,k)=>{Bt(E,"#5e5a56",0,0,k,k);let O=_?64:128,nt=_?128:256;for(let ct=0;ct<k/O;ct++)for(let Ct=-1;Ct<=k/nt;Ct++){let It=Ct*nt+ct%2*nt/2,Pt=O*ct,Tt=Nt=>[[0,Nt],[.21,Nt],[.28,Nt-.13],[.72,Nt-.13],[.79,Nt],[1,Nt]],Ut=_?[...Tt(0),...Tt(1).reverse()]:[[0,0],[1,0],[1,1],[0,1]];for(let Nt of[0,k]){E.beginPath();for(let[ve,fe]of Ut)E.lineTo(It+ve*nt,Pt+fe*O+Nt);E.closePath();let qt=f(u(136,161)+(_?0:22));E.fillStyle="rgb("+qt+","+(qt-1)+","+(qt-3)+")",E.fill();for(let[ve,fe]of[[7,"#bdbab4"],[4,"#73706c"],[2,"#514e48"]])E.lineWidth=ve,E.strokeStyle=fe,E.stroke()}}ee(E,k,[[9,.09],[150,.09],[1024,.23]])},_?1.76:2.4)}re(st,Ae(!0),.009);let Ce=m("Kaldırım",{map:Ae(!1)},null);yield;let Fe=m("Asfalt",{},null);re(Fe,Hn(512,(_,E)=>{Bt(_,"#56565a",0,0,E,E),ee(_,E,[[8,.07],[95,.1],[512,.43]]);for(let k=0;k<11e3;k++)Bt(_,k%2?"#b9b6aa55":"#12121255",u(0,E),u(0,E),1.5,1)},2.4),.003);let he=m("Sıkışmış mıcır",{},null),Oe=lt(512,2.62,13900,["#d9d4ca","#c6c2bc","#c4bfb6","#e4e0d8","#ddd9d1","#939295"]);re(he,Oe,.006),he.m.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <map_fragment>",`
      vec2 p=vMapUv*2.62;
      vec2 q=mat2(.78,.61,-.61,.78)*vMapUv;
      float broad=sin(.29*p.x+.8*cos(.32*p.y))+cos(.37*p.y+.09*p.x);
      vec3 chips=mix(texture2D(map,vMapUv).rgb,texture2D(map,q*.81).rgb,.49);
      float lane=p.y-15.2-.007*(p.x+7.)*(p.x+7.)-.18*sin(.43*p.x);
      float wheel=abs(abs(lane)-.795);
      float bend=abs(abs(length(p-vec2(-13.,10.25))-5.1)-.78);
      float tracks=exp(-wheel*wheel*13.)+.76*exp(-bend*bend*18.)*smoothstep(9.,14.,p.y);
      float press=clamp(tracks*(.34+.14*sin(p.x*1.8)+.25*chips.r),0.,.78);
      diffuseColor.rgb*=mix(chips*(1.24+.095*broad),vec3(.91,.88,.81),press);
    `)};for(let _=0;_<(n?64:165);_++){let E=u(.08,.81)**2,k=_%3?u(-22.9,4.1):4.16-E,O=_%3===1?24.92-E:_%3===2?5.4+E:u(5.4,24.9),nt=u(.022,.072);Y(pt,k,-.144,O,nt,nt*.51,nt*.78,_%3?12039087:14341837,5,2)}yield,q(he,-50.5,-305,-43.5,105,-.13,14141869),q(st,-30,Rt-10,-24.4,25,-.12,16316664),q(Ce,-24.4,Rt-10,-23,25,-.05,16777215),q(Ce,4.3,Rt-10,6.5,25,-.06,16777215),q(Fe,6.5,Rt-10,13,25,-.12,16777215),q(st,-23,-98.5,4.3,-89.5,-.12,15658734),q(he,-23,5.29,4.3,25,-.14,16777215),A(he,[[-.04,-.14,5.29],[4.3,-.14,5.29],[4.3,-.14,1.18]],16777215);for(let _ of[6.78,12.66])F(pt,_,Rt-10,_+.105,25,-.114,15197401);for(let _ of[-29.91,-24.47,6.57]){let E=25-(Rt-10),k=Math.ceil(E/(n?3:1));for(let O=0;O<k;O++)C(pt,_,-.155,25-E*(O+.5)/k,.143,.116,E/k-.009,O%3?11973804:12631480,0,n?0:.008);yield}let Ee=m("Otomobiller",{metalness:.36,roughness:.25,clearcoat:.82,clearcoatRoughness:.16},null);Ee.m.customProgramCacheKey=()=>"oto-kabin",Ee.m.onBeforeCompile=_=>{_.vertexShader=`varying vec3 vCar;
`+_.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vCar=vec3(uv.x,position.y+.14,uv.y);
    `),_.fragmentShader=`
      varying vec3 vCar;
      float joinCar(float a,float b,float k){
        float v=max(k-abs(a-b),0.);
        return min(a,b)-v*v*.25/k;
      }
      float stripCar(float d,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(d));}
    `+_.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float part=floor((vCar.x-8.)*.25);
      float u=abs(vCar.x-10.-part*4.), h=vCar.y,t=vCar.z;
      float aa=clamp(.57*length(fwidth(vCar)),.001,.035);
      float specCar=0.,glassCar=0.,trimCar=0.,windowCar=0.,lightCar=0.;
      vec3 ink=vec3(.006,.008,.012),chrome=vec3(.6,.64,.67);
      if(part==1.){
        
        if(u>.74 && t>-.969 && t<1.48){
          float delta=max(.77-h,0.);
          float seam=min(abs(t+.813-.10*delta),min(abs(t-.228+.12*delta),abs(t-1.219+.64*delta)));
          seam=min(seam,abs(h-.236));
          float edge=stripCar(seam,.0045,aa)*smoothstep(.19,.24,h);
          diffuseColor.rgb*=1.-edge*.92;
          float cup=length(vec2(min(abs(t-.043),abs(t-1.024))*.52,h-.756-.043*t));
          diffuseColor.rgb*=1.-.62*stripCar(cup,.047,.018);
          if(h<.202) diffuseColor.rgb=ink;
        }
        if(t< -1.06 && h>.71){
          float line=abs(u-(.646+.115*(t+1.9)));
          diffuseColor.rgb*=1.-.78*stripCar(line,.004,aa);
        }
        if(abs(t)>1.73){
          bool tail=t>0.;
          float nose=abs(t);
          float corner=smoothstep(.60,.89,u);
          float sweep=corner*.048+.23*max(0.,2.08-nose);
          float lensY=h-(tail?.73:.551)-sweep;
          float lensX=u+(tail?.36:.42)*max(0.,2.10-nose);
          float end=tail?1.85:1.89;
          float thick=(tail?.079:.061)*(1.-.77*(1.-smoothstep(end,2.12,nose)));
          float lens=max(max((tail?.292:.365)-u+.52*lensY,end-nose),abs(lensY)-thick);
          if(lens<.009){
            vec3 lensCol=tail?vec3(.18,.003,.006):vec3(.024,.036,.049);
            float projector=length(vec2(min(abs(lensX-.535),abs(lensX-.693)),lensY));
            if(!tail){
              lensCol+=vec3(.19,.225,.26)*stripCar(projector,.046,aa);
              lensCol+=vec3(.69,.76,.84)*stripCar(projector-.038,.006,aa);
              lensCol+=vec3(.72,.75,.77)*stripCar(lensY-.012,.009,aa)*stripCar(projector,.023,aa);
            }else{
              lensCol.r+=.12+.09*cos(lensX*220.)+.24*stripCar(lensY+.017,.009,aa);
            }
            float led=max(stripCar(lensY-thick+.016,.009,aa),stripCar(lensY+thick-.012,.005,aa));
            lensCol+=led*(tail?vec3(1.1,.018,.007):vec3(.94,1.08,1.3));
            diffuseColor.rgb=mix(lensCol,ink,smoothstep(-.005,.003,lens));
            specCar=1.;
            lightCar=1.;
            if(!tail){
              float ring=stripCar(projector-.046,.007,aa);
              float glint=.12+.68*pow(abs(sin(22.*lensY+1.2)),6.);
              diffuseColor.rgb*=.28+.49*smoothstep(-.042,.03,lensY)+.29*led;
              diffuseColor.rgb+=chrome*(glint*ring+.32*stripCar(lensY+.03,.009,aa));
              diffuseColor.rgb+=vec3(.42,.17,.025)*stripCar(lensX-.864,.011,aa)*stripCar(lensY+.019,.019,aa);
            }
          }else if(!tail){
            float grill=max(abs(h-.536)-.079,u-.347-.65*(h-.54));
            float intake=max(abs(h-.312)-.077,u-.49+.44*(h-.312));
            float vent=max(abs(h-.338)-.087,abs(u-.684+.19*(h-.34))-.102);
            float dist=min(grill,min(intake,vent));
            if(dist<.012){
              float slat=stripCar(mod(h,.032)-.016,.004,aa);
              diffuseColor.rgb=dist>.0 ? (grill<.012?chrome:ink) : ink+vec3(slat*.15);
              if(vent<0.) diffuseColor.rgb=mix(ink+vec3(.06*slat),chrome,.65*stripCar(h-.336,.012,aa));
              trimCar=.8;
            }
            if(h<.205 || (h<.221 && u<.545))diffuseColor.rgb=ink;
            diffuseColor.rgb*=1.-.82*stripCar(h-.643-.052*u,.004,aa);
          }else{
            float recess=max(abs(h-.544)-.072,u-.307-.42*(h-.54));
            diffuseColor.rgb*=1.-.49*stripCar(recess+.07,.063,.024);
            diffuseColor.rgb*=1.-.84*stripCar(min(abs(h-.409),abs(u-.573+.12*(h-.5))),.005,aa)*smoothstep(.36,.41,h);
            if(h<.31-.075*u)diffuseColor.rgb=ink;
            if(abs(u-.666)<.105 && abs(h-.341)<.019)diffuseColor.rgb=vec3(.6,.009,.004);
          }
        }
      }else if(part==2. || part==3.){
        bool lift=part==3.;
        float base=.909+.048*t+.035*smoothstep(.64,1.45,t);
        float front=lift?-.79:-1.02;
        float top=lift?-.18:-.385;
        float back=lift?.901:.834;
        float roofLine=1.377-(lift?.146:.107)*(t-.216)*(t-.216);
        float width=.776-.32*(h-.81-.043*t);
        bool side=u>width+.015;
        float pane;
        if(side){
          float frontPost=t-front-.064-(h-base)*(lift?1.22:1.27);
          float rearPost=(lift?1.178:1.385)-t-(h-base)*(lift?1.14:1.24);
          pane=joinCar(joinCar(h-base,roofLine-h,.036),joinCar(frontPost,rearPost,.07),.073);
        }else{
          float along=t<0.?min(t-front,top-t):min(t-back,(lift?1.158:1.52)-t);
          pane=joinCar(width-u,along,.052);
        }
        if(pane>-.02){
          float border=stripCar(pane+.012,.005,aa);
          float pillar=side?max(stripCar(t-.195+.12*(h-1.),.054,aa),
                               stripCar(t-(lift?.885:1.043)+.30*(h-1.),.014,aa)):0.;
          glassCar=smoothstep(.003,.016,pane)*(1.-pillar);
          diffuseColor.rgb=mix(ink,vec3(.014,.023,.033),glassCar);
          if(side)diffuseColor.rgb=mix(diffuseColor.rgb,chrome,border*.62);
          specCar=1.;windowCar=1.;
        }
      }else if(part==5.){
        float r=length(vec2(abs(t)-1.34,h-.325));
        if(r<.055){
          float a=atan(abs(t)-1.34,h-.325);
          diffuseColor.rgb*=1.-.87*stripCar(r-.043,.009,aa)*stripCar(cos(a*2.5),.45,.2);
        }else if(r<.165 && u<.87){
          diffuseColor.rgb*=.45+.17*cos(r*640.);
        }else if(r>.23){
          diffuseColor.rgb*=.8+.32*stripCar(r-.295,.002,aa)+.32*stripCar(r-.243,.003,aa);
          trimCar=1.;
        }
      }
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(mix(roughnessFactor,.104,specCar),.79,trimCar);
    `).replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      // Kaput ile yan panelin ortak normalini kesit aralıklarından bağımsız hesapla.
      if(part==1. && lightCar<.5){
        float nose=smoothstep(1.32,2.29,-t);
        float tail=smoothstep(1.40,2.29,t);
        float top=.871+.043*t-.058*nose-.048*tail;
        float slope=.043+.087*sin(3.14159*nose)-.079*sin(3.14159*tail);
        float belt=h-top+.084;
        // Yuvarlak köşede iki eksenin kenara uzaklığı tek bir yay verir.
        vec2 q=vec2(u-.57,abs(t)-(t<0.?1.941:2.001));
        float inset=.324-length(max(q,vec2(0.)))-min(0.,max(q.x,q.y));
        float crest=smoothstep(-.04,.115,inset);
        float roll=mix(smoothstep(-.026,.108,belt),crest,.56*smoothstep(-.012,.082,belt));
        float arch=.08*u+.058*exp(-pow(abs(u-.73)*10.,2.));
        float flank=-.064-.19*exp(-pow(abs(h-.34)*11.9,2.))+.031*sin(14.*h);
        float angle=mix(flank,1.571-arch,roll);
        float endBend=atan(max(q.y+.025,0.),max(.001,q.x+.025));
        float across=cos(angle)*sign(vCar.x-14.);
        float along=sign(t)*cos(angle)*sin(endBend)-slope*sin(angle);
        vec3 bodyN=vec3(across*cos(endBend),sin(angle),along);
        float weight=max(smoothstep(-.065,-.015,belt),smoothstep(.74,.839,u)*(1.-smoothstep(1.67,1.95,abs(t))));
        normal=normalize(mix(normal,mat3(viewMatrix)*bodyN,weight));
        nonPerturbedNormal=normal;
      }
    `).replace("#include <opaque_fragment>",`
      vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float horizon=refl.y+.047*sin(17.*refl.x+8.*refl.z)+.012*sin(58.*refl.z);
      float lightBand=smoothstep(.025,.11,horizon)*(1.-smoothstep(.11,.62,horizon));
      vec3 skyCar=vec3(.42,.58,.8)*(.22+.78*smoothstep(.035,.23,horizon));
      outgoingLight+=skyCar*(.23*glassCar+.052*specCar)
        +vec3(.84,.9,1.)*lightBand*(.072+.12*glassCar)*(1.-trimCar);
      if(part==1. && lightCar<.5 && trimCar<.1){
        float strip=smoothstep(.16,.19,horizon)*(1.-smoothstep(.25,.42,horizon));
        outgoingLight+=vec3(.081,.097,.121)*strip;
      }
      if(windowCar>.5){
        float shade=smoothstep(.87,1.46,h);
        float tree=.036*sin(23.*refl.z)+.016*sin(63.*refl.x)+.008*sin(refl.x*165.);
        float sky=smoothstep(.39+tree,.43+tree,refl.y);
        vec3 pane=mix(vec3(.008,.012,.016),vec3(.041,.061,.082),sky)*(.48+1.08*shade);
        pane+=vec3(.022,.025,.028)*smoothstep(.73,.98,refl.y);
        pane+=vec3(.009,.013,.016)*smoothstep(-.25,.54,refl.x);
        // Karartılmış camın gerisindeki başlıklar, görüş yönüne göre kayar.
        vec3 view=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        float sx=vCar.x-10.-part*4.-.22*view.x, sz=t-.29*view.z;
        float seat=mix(abs(abs(sx)-.372),min(abs(sz-.026),abs(sz-.733)),step(.66,u));
        float sy=h-.2*view.y;
        float head=length(max(vec2(seat-.057,abs(sy-1.091)-.038),0.));
        float silhouette=max(1.-smoothstep(.027,.071,head),
                             (1.-smoothstep(.114,.211,seat))*(1.-smoothstep(1.0,1.054,sy)));
        pane*=1.-.227*silhouette;
        pane+=vec3(.032,.037,.044)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        outgoingLight=mix(outgoingLight*.23,pane+.095*outgoingLight,glassCar);
      }else if(part==5.){
        float r=length(vec2(abs(t)-1.34,h-.325));
        if(r>.23)outgoingLight=diffuseColor.rgb*(.45+.46*h)+outgoingLight*.16;
        else outgoingLight*=.71+.33*refl.y;
      }else if(lightCar>.5){
        outgoingLight+=vec3(.12,.15,.18)*smoothstep(.33,.56,horizon);
      }
      #include <opaque_fragment>
    `)};let An=[{x:-18.1,z:11,hatch:!1,paint:16053230}];for(let{x:_,z:E,hatch:k,paint:O}of An){let Pt=function(Be,_n,Zn=0,wn=!1){let ei=Ee.p.length/3,ln=Be[0].length;b.set(_n);for(let ni=0;ni<Be.length;ni++){let Kn=Be[ni],vs=Be[a(0,ni-1)],Ys=Be[o(Be.length-1,ni+1)];for(let jn=0;jn<ln;jn++){let[Ls,Ta,Zs,_i=1]=Kn[jn],ss=Kn[jn-1]||(wn?Kn.at(-1):Kn[0]),Ks=Kn[jn+1]||(wn?Kn[0]:Kn[jn]);if(w.set(Ks[0]-ss[0],Ks[1]-ss[1],Ks[2]-ss[2]),w.cross(M.set(Ys[jn][0]-vs[jn][0],Ys[jn][1]-vs[jn][1],Ys[jn][2]-vs[jn][2])).normalize(),Ee.p.push(_+Ls,Ta-.14,E+Zs),Ee.n.push(w.x,w.y,w.z),Ee.c.push(b.r*_i,b.g*_i,b.b*_i),Ee.uv.push(10+4*Zn+Ls,Zs),ni&&(jn<ln-1||wn)){let As=ei+(ni-1)*ln+jn,be=jn===ln-1?As-jn:As+1;Ee.id.push(As,be,be+ln,As,be+ln,As+ln)}}}},Nt=function(Be,_n){let Zn=(1-g(l(Be),.51,1.28))*(1-g(l(_n),1.7,2.52)),wn=d(-32*((l(Be)-.81)**2+(l(_n)-1.34)**2));return(1-.87*Zn)*(1-.9*wn)},ti=function([Be,_n]){let Zn=.81+.043*Be,wn=.831-.32*(_n-Zn),ei=[0,.24,.49,.72,.87].map(ln=>{let ni=Zn+(_n-Zn)*ln;return[.831-.32*(ni-Zn)+.018*i(r*ln),ni,Be]});ei.push([wn+.021,_n-.044,Be],[wn+.003,_n-.014,Be],[wn-.047,_n,Be]);for(let ln of[.8,.6,.4,.2,0])ei.push([(wn-.047)*ln,_n+.038*(1-ln*ln),Be]);return[...ei.slice(0,-1).map(([ln,ni,Kn])=>[-ln,ni,Kn]),...ei.slice().reverse()]},ct=k?2.207:2.265,Ct=k?2.087:2.325,It=(Be,_n,Zn)=>[_+Be,_n-.14,E+Zn],Tt=[-1.28,-.96,-.81,-.6,0,.6,.81,.96,1.28],Ut=[-2.52,-2.14,-1.6,-1.34,-1.1,0,1.1,1.34,1.6,2.14,2.52];for(let Be=1;Be<Ut.length;Be++)for(let _n=1;_n<Tt.length;_n++){let Zn=Tt[_n-1],wn=Tt[_n],ei=Ut[Be-1],ln=Ut[Be];F(he,_+Zn,E+ei,_+wn,E+ln,-.108,16777215,null,[Nt(Zn,ln),Nt(wn,ln),Nt(wn,ei),Nt(Zn,ei)])}let qt=n?16:20,ve=n?27:36;for(let Be of[-1,1]){let ei=function(be,Ne,Re,vn,y){let R=be*((be<0?ct:Ct)-Re),D=wn(R);_n.push({u:Ne,t:R,nx:vn,nz:y*be,top:D,low:.16})},Kn=function(be){for(let Ne=be;Ne<Ee.p.length;Ne+=3){let Re=Ee.p[Ne]-_,vn=Ee.p[Ne+2]-E,y=.08*Re+.058*d(-(((l(Re)-.73)/.1)**2))*Math.sign(Re),R=(wn(vn+.01)-wn(vn-.01))*50,D=w.set(y,1,-R).normalize();Ee.n[Ne]=D.x,Ee.n[Ne+1]=D.y,Ee.n[Ne+2]=D.z}},_i=function(be,Ne,Re){return P(16,vn=>{let y=p*vn/16,R=s(y),D=i(y),N=Ne*Math.sign(R)*c(l(R));return[Be*(.977+N),1+Re*Math.sign(D)*c(l(D))+.105*N,Zs+be+.28*N]})},_n=[],Zn=[],wn=be=>.871+.043*be-.058*g(-be,1.32,2.29)-.048*g(be,1.4,2.29);for(let be of[-1,1]){let Ne=[[0,0,0,1],[.205,.003,.034,.999],[.39,.013,.075,.997],[.535,.028,.14,.99],[.645,.05,.24,.97],[.719,.074,.405,.914],[.783,.11,.61,.79],[.828,.154,.79,.61],[.855,.209,.92,.4],[.87,.272,.969,.246],[.878,.338,.99,.14]];for(let Re of be<0?Ne:Ne.reverse())ei(be,...Re);if(be===1)break;for(let Re of[-1.34,1.34]){let vn=[];for(let y=0;y<=qt;y++){let R=r*y/qt,D=Re-.358*s(R),N=y===0||y===qt?.172:.325+.357*i(R),U={t:D,u:.894+.014*i(R),top:wn(D),low:N,nx:1,nz:0};_n.push(U),vn.push(U)}if(Zn.push(vn),Re<0)for(let y of[-.84,-.46,.12,.57,.91])_n.push({t:y,u:.894,top:wn(y),low:.16,nx:1,nz:0})}}let ln=_n.map(({u:be,t:Ne,nx:Re,nz:vn,top:y,low:R})=>{let D=(U,H,G=1)=>{let j=1-g(l(Ne),1.7,1.93),ot=y-.084,ht=U<.85?R+(ot-R)*U/.85:ot+(U-.85)*.56,xt=H*(1-j)+j*(-.034*(1-g(ht,.16,.39))-.013*d(-(((ht-.31)/.065)**2))-.007*d(-(((ht-.63)/.09)**2))+(U>=.85?H*.86:0));return[Be*(be+xt*Re),ht,Ne+vn*H,G]},N=g(R,.18,.45);return[D(0,-.045+.045*N,.42+.48*N),D(.09,-.011,.74),D(.17,-.031+.017*N,.68),D(.392,-.002),D(.482,.003),D(.55,-.013,.987),D(.67,-.024,.992),D(.79,-.018),D(.85,0),D(.894,-.005),D(.935,-.016),D(.969,-.036),D(.991,-.061),D(1,-.092)]}),ni=Ee.n.length;Pt(ln,O,1);for(let be=0;be<_n.length;be++){let{t:Ne,nx:Re,nz:vn}=_n[be],y=ln[be].length,R=(wn(Ne+.01)-wn(Ne-.01))*50;for(let D=0;D<y;D++){let N=ni+3*(be*y+D),U=ln[be][D][1],H=D>=8?[.065,.32,.83,1.73,4.1,11][D-8]:-.064-.19*d(-(((U-.34)/.084)**2))+.031*i(U*14),G=vn-R*H+.031*i((l(Ne)-1.34)*7)*Math.sign(Ne)*Re,j=w.set(Re,Be*H,Be*G).normalize();Ee.n[N]=j.x,Ee.n[N+1]=j.y,Ee.n[N+2]=j.z}}let vs=ln.map(be=>be.at(-1)),Ys=_n.findIndex(be=>be.nx===1),Ls=vs.slice(Ys-1,1-Ys).map(([be,Ne,Re])=>[[be,Ne,Re],[be*.84,Ne+.014,Re],[be*.67,Ne+.018,Re],[0,Ne+.03,Re]]),Ta=Ee.p.length;Pt(Be<0?Ls.slice().reverse():Ls,O,1);for(let be of[-1,1]){let Ne=be<0?vs.slice(0,Ys):vs.slice(-Ys).reverse(),Re=be<0?Ls[0]:Ls.at(-1),vn=[...Ne,...Re.slice(1)],y=[Be*.46,Re[0][1]+.004,Re[0][2]+be*.146];for(let R=0;R<vn.length;R++){let D=[y,vn[R],vn[(R+1)%vn.length]];Be*be<0&&D.reverse(),A(Ee,D.map(N=>It(...N)),O,D.map(([N,,U])=>[14+N,U]),null,[0,1,0])}}Kn(Ta);for(let be of[-1,1]){let Ne=be>0,vn=[[.378,.003],[.512,.015],[.638,.032],[.722,.068],[.78,.099],[.825,.147],[.851,.205]].map(([y,R])=>{let D=(Ne?.73:.551)+.048*g(y,.6,.89),N=Ne?.078:.059;return[-1,0,1].map(U=>[y*Be,D+U*N,be*((Ne?Ct:ct)-R-.004+.014*(1-U*U))])});Pt(vn,O,1)}for(let be of Zn){let Ne=be.map(({t:Re,low:vn},y)=>{let R=y*r/qt,D=-s(R),N=i(R),U=.856+.056*g(vn,.17,.47);return[[Be*.65,vn-.016,Re,.012],[Be*(U-.016),vn-.016,Re,.018],[Be*U,vn+.002,Re,.72],[Be*U,vn+N*.016,Re+D*.016],[Be*(U-.024),vn+N*.049,Re+D*.049,.84]]});Pt(Ne,O)}for(let be of[-1.34,1.34]){let Ne=(y,R,D,N=1)=>[Be*y,.325+R*s(D),be+R*i(D),N],Re=(y,R,D)=>P(ve,N=>Ne(y,R,p*N/ve,D));Pt([Re(.684,.315,.35),Re(.844,.325),Re(.878,.318),Re(.892,.303),Re(.9,.273),Re(.897,.228,.62)],2302758,5,!0),Pt([Re(.897,.229),Re(.908,.219),Re(.903,.208,.62),Re(.852,.198,.12)],12897233,5,!0),A(Ee,Re(.855,.202).map(y=>It(...y)),1052949,Re(.855,.202).map(()=>[0,0]));let vn=Re(.863,.163);A(Ee,vn.map(y=>It(...y)),7303282,vn.map(([y,,R])=>[30+y,R]));for(let y=0;y<5;y++)for(let R of[-1,1]){let D=y*p/5;Pt([[.049,.272,.91],[.089,.142,.912],[.144,.088,.913],[.212,.094,.9]].map(([N,U,H])=>{let G=D+R*(.107+.72*N);return[Ne(H-.031,N,G-U,.12),Ne(H,N,G-U*.8),Ne(H+.005,N,G,.91),Ne(H,N,G+U*.84,.56),Ne(H-.032,N,G+U,.15)]}),12699342,5)}Pt([Re(.904,.066,.53),Re(.916,.05),Re(.918,.032,.62)],11909564,5,!0),A(Ee,P(14,y=>It(...Ne(.919,.033,y*p/14))),3553602,P(14,()=>[0,0]))}for(let be of[.043,1.024]){let Ne=.756+.043*be;Y(Ee,...It(.904*Be,Ne,be),.022,.019,.094,O,7,3)}let Zs=k?-.547:-.727;J(Ee,[It(Be*.797,.912,Zs),It(Be*.947,.975,Zs+.052)],.024,1316121,6);let ss=_i(.083,.108,.057),Ks=_i(-.051,.035,.016);A(Ee,Ks.map(be=>It(...be)),O,Ks.map(()=>[0,0])),Pt([Ks,_i(-.036,.072,.034),_i(.001,.101,.054),_i(.047,.112,.061),ss],O,0,!0);let As=_i(.092,.095,.046);Pt([ss,_i(.096,.106,.055),As],1316121,0,!0),A(Ee,As.map(be=>It(...be)),5793653,As.map(()=>[0,0])),yield}F(Ee,_-.76,E-1.98,_+.76,E+1.98,.035,1316121);let fe=-1.34+.55,qe=.901,Ue=Math.tan(50*r/180),We=k?[[fe-.192,.801],[fe,.894],[-.58,1.071],[-.37,1.245],[-.18,1.372],[-.08,1.403],[.046,1.418],[.167,1.423],[.36,1.417],[.552,1.4],[.731,1.373],[.839,1.345],...[0,.08,.17,.257].map(Be=>[qe+Be,1.318-Ue*Be+.009*i(r*Be/.257)]),[1.23,.953],[1.36,.893]]:[[-1.16,.811],[-1.02,.895],[-.812,1.068],[-.591,1.239],[-.385,1.369],[-.303,1.398],[-.132,1.414],[.173,1.425],[.417,1.417],[.669,1.394],[.834,1.345],[1.04,1.236],[1.29,1.096],[1.52,.959],[1.673,.886]];Pt(We.map(ti),O,k?3:2),yield}re(X,Hn(1024,(_,E)=>{Bt(_,"#d9cdb2",0,0,E,E),ee(_,E,[[6,.47],[21,.36],[83,.27],[255,.34],[1024,.49]])},16)),yield;let fn=m("Kuru otlar",{alphaTest:.4,map:Hn(256,_=>{for(let E=0;E<195;E++){let k=u(62,194),O=u(25,229)+l(k-128)*.97;_.strokeStyle=["#baa576","#f6d99c","#e5d8bb","#d9bf89"][E%4],_.lineWidth=u(1,3),_.beginPath(),_.moveTo(128+(k-128)*.65,256),_.quadraticCurveTo(k,O+26,k+(k-128)*.76+u(-26,26),O),_.stroke()}})},null,!1);Z(fn);for(let _=0;_<(n?2200:8900);_++){let E,k;_%3===0?(E=u(-43.34,-30.25),k=u(-218,58)):_%3===1?(E=u(13.18,57),k=u(-229,55)):(E=u(-53,28),k=u(26,73));let O=Gt(E,k);if(!(E<-43.35&&E>-50.68)){if(_%36===0){let nt=u(.18,.84);qi(E,O+nt*.54,k,nt,nt*.69,_%72?7763001:8159295,n?5:11)}else{let nt=u(.1,.51),ct=u(0,p);for(let Ct=0;Ct<2;Ct++)At(fn,E,O+nt*.4,k,nt*2.28,nt,14073493,ct+Ct*1.57)}_%480===0&&(yield)}}yield;for(let{p:_,n:E,c:k,uv:O,id:nt,m:ct,list:Ct,cast:It}of T){if(!_.length)continue;let Pt=new si;for(let[Ut,Nt,qt]of[["position",_,3],["normal",E,3],["uv",O,2],["color",k,3]])Pt.setAttribute(Ut,new Pn(Nt,qt));Pt.setIndex(nt);let Tt=Ct?new Zo(Pt,ct,Ct.length):new Mn(Pt,ct);if(Ct&&Ct.forEach(({x:Ut,z:Nt},qt)=>Tt.setMatrixAt(qt,new rn().makeTranslation(Ut,0,Nt))),ct===Vi.m){Tt.frustumCulled=!1;let Ut=new v,Nt=new rn;Tt.onBeforeRender=(qt,ve,fe)=>{e.worldToLocal(Ut.setFromMatrixPosition(fe.matrixWorld));let qe=mi.reduce((Ue,We)=>l(Ut.z-We.z+2.6)<l(Ut.z-Ue.z+2.6)?We:Ue).z;Tt.matrixWorld.multiplyMatrices(e.matrixWorld,Nt.makeTranslation(0,0,qe))}}Tt.name=ct.name,Tt.castShadow=It,Tt.receiveShadow=!0,e.add(Tt),yield}return e}function*wp({mobil:n=!1,renderer:t,tip:e="villa",isikli:i=!1}={}){if(e!=="villa")throw new Error("Villa bekleniyor");let s=new bi,r=[],a=[],o=[],l=[];s.name="ic · villa";let c=3.15,h=0,{sin:d,cos:f,abs:p,min:g,max:v,floor:x,sqrt:u,hypot:S,pow:T,PI:b}=Math,w=b/2,M=b*2,m=(y,R=0,D=1)=>v(R,g(D,y)),A=y=>y-x(y),F=1769;function C(){return F=Math.imul(1664525,F)+1013904223>>>0,F/4294967296}let q=g(8,t?.capabilities?.getMaxAnisotropy?.()||4),X={value:0},z=[],W=new Map;function st(y){return W.has(y)||W.set(y,new Pe(y)),W.get(y)}function*Q(y,R,D){let N=new Uint8Array(y*y*4);for(let H=0,G=0;H<y;H++){H%16===15&&(yield);for(let j=0;j<y;j++){let ot=D(j/y,H/y);if(typeof ot=="number")N[G++]=N[G++]=N[G++]=m(ot,0,255);else for(let ht=0;ht<3;ht++)N[G++]=m(ot[ht],0,255);N[G++]=255}}let U=new Wi(N,y,y);return U.wrapS=U.wrapT=Es,U.repeat.set(1/R,1/R),U.magFilter=Un,U.minFilter=us,U.generateMipmaps=U.needsUpdate=!0,U.anisotropy=q,U}let $=Float32Array.from({length:65536},()=>C()-.5);function ut(y,R,D=256,N=D){let U=x(y),H=x(R),G=U&D-1,j=U+1&D-1,ot=(H&N-1)*256,ht=(H+1&N-1)*256,xt=y-U,vt=R-H;return xt*=xt*(3-2*xt),vt*=vt*(3-2*vt),($[G+ot]*(1-xt)+$[j+ot]*xt)*(1-vt)+($[G+ht]*(1-xt)+$[j+ht]*xt)*vt}let mt=n?512:1024;function yt(y,R){let D=A(y*3+x(R*6)*.381),N=A(R*6),U=x(R*6)*7+x(y*3+x(R*6)*.381),H=(D-.5)*2.25,G=N-.5-$[U+30]*.27,j=$[U+45]>-.05?0:v(0,1-6*H*H-2.9*G*G),ot=H*H*1.4+G*G,ht=ut(y*4,R*16,4,16),xt=R+.009*ht+.002*ut(16*y,64*R,16,64)+.13*G*j*j,vt=A(151*xt+1.3*ut(4*y,xt*32,4,32)),kt=ut(y*128,xt*256,128,256);return 203+ht*48+ut(y*8,xt*64,8,64)*52+ut(y*32,xt*256,32,256)*60+kt*41-31*T(1-p(2*vt-1),5)+C()*28-j*j*(19+15*f(123*u(ot))+78*v(0,1-ot*93))}let Rt=yield*Q(mt,1.65,(y,R)=>yt(R,y)),Gt=Rt.image?.data;function Se(y,R,D){let N=A(y+$[D+191]),U=A(R+$[D+329]);return(Gt?Gt[4*(x(U*mt)*mt+x(N*mt))]:yt(U,N))+$[D]*55}let _t=yield*Q(1024,Math.SQRT2*1.152,(y,R)=>{let D=(y+R)*12,N=(R-y)*12,U=x(D),H=x(N),G=((U-H)%12+12)%12,j=G<6?G+A(D):11-G+A(N),ot=G<6?A(N):A(D),ht=((G<6?H:U)%12+12)%12+(G<6?0:12);return Se(ot*.066,j*.063,ht)*(g(ot,1-ot,j,6-j)<.009?.62:1)}),Ht=yield*Q(mt,2.4,(y,R)=>{let D=2*y,N=4*R,U=x(D)+2*x(N);y+=$[71+U],R+=$[31+U];let H=ut(y*4,R*4)+.48*ut(y*8,R*8)+.27*ut(y*16,R*16),G=H+.16*ut(y*32,R*32)+.084*ut(y*64,R*64)+.028*ut(y*128,R*128),j=p(d((y-R*.77+G*.73)*M));return g(A(D),1-A(D),A(N)*.5,(1-A(N))*.5)<.0014?113:207+H*38+$[112+U]*13-25*v(0,1-j*2)-35*v(0,1-j*14)+C()*16}),Yt=yield*Q(mt,3.6,(y,R)=>{let D=A(y*3),N=A(R*3),U=x(y*3)+3*x(R*3),H=D+$[U+27]*5,G=N+$[U+48]*5,j=ut(2*H,2*G)*79+ut(6*H,6*G)*39+ut(18*H,18*G)*25+ut(52*H,52*G)*15;return g(D,1-D,N,1-N)<.0023?255:179+j+$[U]*21+C()*17}),de=yield*Q(256,.35,(y,R)=>208+C()*43+16*d(y*M*82)*d(R*M*76)+ut(y*64,R*64,64)*39),Kt=yield*Q(256,.26,(y,R)=>234-84*T(.5+.5*f(y*M*16),5)+C()*11),Te=yield*Q(256,.42,(y,R)=>209+C()*39+ut(y*128,R*8,128,8)*49+ut(y*8,R*128,8,128)*31);function Ie(y,R=.65,D=null,N=0,U=.17,H={}){let G=new ji({vertexColors:!0,roughness:R,envMapIntensity:U,...H});D&&(G.map=D),N&&(G.bumpMap=D,G.bumpScale=N),G.name=y,G.onBeforeCompile=ot=>{ot.uniforms.evening=X,ot.vertexShader=`attribute vec3 daylight, electric; varying vec3 vDay, vLamp;
`+ot.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vDay=daylight; vLamp=electric;`),ot.fragmentShader=`uniform float evening; varying vec3 vDay, vLamp;
`+ot.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse += diffuseColor.rgb * (vDay*(1.0-evening) + vLamp*(0.56+0.60*evening));`)};let j={m:G,p:[],n:[],c:[],uv:[],idx:[]};return z.push(j),j}yield;let Jt=Ie("Saten",.66),ee=Ie("Keten duvar",.8,Te,6e-4);yield;let Bt=Ie("Lake",.35),re=Ie("Meşe",.42,Rt,.0015),we=Ie("Balıksırtı meşe",.43,_t,.0022,.22);yield;let pe=Ie("Mermer",.235,Ht,75e-5,.31),Ge=Ie("Porselen",.34,Yt,9e-4,.27);yield;let ue=Ie("Bukle",.88,de,.0024),Rn=Ie("Fitilli lake",.55,Kt,.004);yield;let Zt=Ie("Metal",.26,null,0,.54,{metalness:.65});yield;let un=Ie("Ayna",.08,null,0,.13,{metalness:.84});yield;let Le=Ie("Cam",.12,null,0,.56,{transparent:!0,opacity:.16,depthWrite:!1,side:On});yield;let Dn=Ie("Füme",.108,null,0,.45,{transparent:!0,opacity:.68,depthWrite:!1,side:On});yield;let rt=Ie("Tül",.95,de,6e-4,.12,{transparent:!0,opacity:.65,depthWrite:!1,side:On});yield;let gn=Ie("LED",.28,null,0,.05),hn=15394528,_e=16447731,Ft=15063492,xn=11773843,ne=2170656,xe=1053205,B=10986652,I=13938034,gt=10781016,Dt=13215352,Lt=16768417,zt=15858431,Xt=0,Et=0,bt=1,V=0;function K(y,R,D,N){let U=Xt,H=Et,G=bt,j=V,ot=f(D),ht=d(D);Xt+=G*y-j*R,Et+=j*y+G*R,bt=G*ot-j*ht,V=j*ot+G*ht,N(),Xt=U,Et=H,bt=G,V=j}let P=[],Y=[],J=[],ft=r;function tt(y,R,D,N,U=2.8,H=0,G=!0,j=1){let ot=Xt+bt*y-V*R,ht=Et+V*y+bt*R,xt=(p(bt)*D+p(V)*N)/2,vt=(p(V)*D+p(bt)*N)/2;G&&ft.push([+(ot-xt).toFixed(4),+(-ht-vt).toFixed(4),+(ot+xt).toFixed(4),+(-ht+vt).toFixed(4)]),j&&P.push([ot-xt,ht-vt,ot+xt,ht+vt,H+h,U+H+h,j])}function lt(y,R,D,N,U,H=1,G=0){Y.push([Xt+bt*y-V*D,R+h,Et+V*y+bt*D,N,U,H,G])}function wt(y,R,D,N,U,H,G,j,ot,ht){y.p.push(Xt+bt*D-V*U,N+h,-Et-V*D-bt*U),y.n.push(bt*H-V*j,G,-V*H-bt*j),y.uv.push(ot,ht);let xt=y===rt?.59+.48*p(j)+.09*d(85*ot+2*ht):1;y.c.push(R.r*xt,R.g*xt,R.b*xt)}function at(y,R,D,N,U=!1){for(let H=0;H<N;H++)for(let G=0;G<D;G++){let j=R+G+H*(D+1),ot=j+D+1;U?y.idx.push(j,ot,j+1,ot,ot+1,j+1):y.idx.push(j,j+1,ot,ot,j+1,ot+1)}}function Z(y,R,D,N,U,H,G,j,ot=0,ht=0){let xt=y===re?A(3.72*D+.39*N+.71*U):0,vt=st(R),kt=[H*.5,G*.5,j*.5];ot=n&&ot<.016?0:g(ot,...kt)*.999;let ae=ot>.033?n?1:3:1,le=kt.map(He=>{let dn=ht?v(1,Math.ceil((2*He-2*ot)/ht)):1,Qe=[];if(ot)for(let Ke=0;Ke<ae;Ke++)Qe.push(-He+ot*Ke/ae);for(let Ke=0;Ke<=dn;Ke++)Qe.push((He-ot)*(Ke/dn*2-1));if(ot)for(let Ke=1;Ke<=ae;Ke++)Qe.push(He-ot+ot*Ke/ae);return Qe}),te=[0,0,0],ge=[0,0,0];for(let He=0;He<3;He++)for(let dn=-1;dn<=1;dn+=2){let Qe=(He+1)%3,Ke=(He+2)%3,Ds=y.p.length/3;for(let Mi of le[Ke])for(let ii of le[Qe]){if(te[Qe]=ii,te[Ke]=Mi,te[He]=kt[He]*dn,ot){for(let me=0;me<3;me++)ge[me]=te[me]-m(te[me],ot-kt[me],kt[me]-ot);let js=u(ge[0]*ge[0]+ge[1]*ge[1]+ge[2]*ge[2]);for(let me=0;me<3;me++)ge[me]/=js,te[me]+=ge[me]*(ot-js)}else ge[Qe]=ge[Ke]=0,ge[He]=dn;let _s=D+te[0],Fi=N+te[1],Gi=U+te[2];wt(y,vt,_s,Fi,Gi,...ge,xt+(He===0?Gi:_s),(He===1?Gi:Fi)+(y===re?xt*3.083:0))}at(y,Ds,le[Qe].length-1,le[Ke].length-1,dn>0)}}function St(y,R,D,N,U,H=1,G=1,j=!1){let ot=st(R),ht=y.p.length/3;for(let xt=0;xt<=N;xt++)for(let vt=0;vt<=D;vt++){let kt=vt/D,ae=xt/N,le=U(kt,ae),te=m(kt,12e-5,.99988),ge=m(ae,12e-5,.99988),He=U(te+1e-4,ge),dn=U(te-1e-4,ge),Qe=U(te,ge+1e-4),Ke=U(te,ge-1e-4),Ds=He[0]-dn[0],Mi=He[1]-dn[1],ii=He[2]-dn[2],_s=Qe[0]-Ke[0],Fi=Qe[1]-Ke[1],Gi=Qe[2]-Ke[2],js=Fi*ii-Gi*Mi,me=Gi*Ds-_s*ii,oi=_s*Mi-Fi*Ds,Jn=(j?-1:1)/(S(js,me,oi)||1);wt(y,ot,...le,js*Jn,me*Jn,oi*Jn,kt*H,ae*G)}at(y,ht,D,N,j)}function At(y,R,D,N,U,H,G=1,j=n?8:18){for(let ot=1;ot<H.length;ot++){let[ht,xt]=H[ot-1],[vt,kt]=H[ot];St(y,R,j,1,(ae,le)=>{let te=ht+(vt-ht)*le;return[D+f(M*ae)*te,N+xt+(kt-xt)*le,U+d(M*ae)*te*G]},M*v(ht,vt),p(kt-xt))}}function Vt(y,R,D,N,U,H,G,j=1,ot){At(y,R,D,N-G/2,U,[[0,0],[H,0],[H,G],[0,G]],j,ot)}function jt(y,R,D,N,U,H,G,j,ot,ht=n?5:9){let xt=H-D,vt=G-N,kt=j-U,ae=S(xt,vt,kt),le=S(xt,kt),te=le?kt/le:1,ge=le?-xt/le:0;St(y,R,ht,1,(He,dn)=>{let Qe=ot*f(He*M),Ke=ot*d(He*M)/ae;return[D+dn*xt+te*Qe+vt*ge*Ke,N+dn*vt+(kt*te-xt*ge)*Ke,U+dn*kt+ge*Qe-vt*te*Ke]},M*ot,ae,!0)}let De=n?.34:.175,yn=y=>v(1,Math.ceil(y/De));function nn(y,R,D,N,U,H,G,j=!1){St(y,R,yn(H),yn(G),(ot,ht)=>[D+(ot-.5)*H,N+ht*G,U],H,G,j)}function Ze(y,R,D,N,U,H,G=0,j=!1){let ot=U-D,ht=H-N;St(y,R,yn(ot),yn(ht),(xt,vt)=>[D+xt*ot,G,N+vt*ht],ot,ht,j)}function Je(y,R,D,N,U,H){Ze(y,R,D,N,U,H)}let Me=16775663,mn=11974324;function Cn(y,R,D,N,U=.11,H=0,G=2.8,j=Jt,ot=hn){let ht=S(D-y,N-R);K((y+D)/2,(R+N)/2,Math.atan2(N-R,D-y),()=>{for(let xt of[-1,1])nn(j,ot,0,H,xt*U/2,ht,G,xt>0),!H&&G>.1&&j!==Ge&&Z(Bt,11840155,0,.046,xt*(U/2+.007),ht,.092,.014);for(let xt of[-1,1])K(xt*ht/2,0,xt*w,()=>nn(j,ot,0,H,0,U,G));H>0&&Ze(j,ot,-ht/2,-U/2,ht/2,U/2,H,!0),Ze(j,ot,-ht/2,-U/2,ht/2,U/2,H+G),tt(0,0,ht,U,G,H,H<1.8&&G>.08)})}let ui=Cn;function Xi(y,R,D,N,U=[],H=.11,G=Jt,j=hn){let ot=N?R:y;for(let[ht,xt,vt=2.22]of[...U,[D,D]])ht>ot&&(N?ui(y,ot,y,ht,H,0,2.8,G,j):ui(ot,R,ht,R,H,0,2.8,G,j)),xt>ht&&(N?ui(y,ht,y,xt,H,vt,2.8-vt,G,j):ui(ht,R,xt,R,H,vt,2.8-vt,G,j)),ot=xt}let $n=(y,R=.98)=>[y-R/2,y+R/2];function Is(y,R,D,N,U){let H=st(R),G=(ht,xt,vt,kt,ae)=>{let le=y.p.length/3;for(let[Ke,Ds,Mi]of ht){let[ii,_s]=ae(Ke,Ds,Mi);wt(y,H,Ke,Ds,Mi,xt,vt,kt,ii,_s)}let te=y.p,ge=le*3,He=[te[ge+3]-te[ge],te[ge+4]-te[ge+1],te[ge+5]-te[ge+2]],dn=[te[ge+6]-te[ge],te[ge+7]-te[ge+1],te[ge+8]-te[ge+2]],Qe=(He[1]*dn[2]-He[2]*dn[1])*y.n[ge]+(He[2]*dn[0]-He[0]*dn[2])*y.n[ge+1]+(He[0]*dn[1]-He[1]*dn[0])*y.n[ge+2];for(let Ke=1;Ke<ht.length-1;Ke++)Qe>0?y.idx.push(le,le+Ke,le+Ke+1):y.idx.push(le,le+Ke+1,le+Ke)};G(D.map(([ht,xt])=>[ht,U,xt]),0,1,0,(ht,xt,vt)=>[vt,ht]),G(D.map(([ht,xt])=>[ht,N,xt]),0,-1,0,(ht,xt,vt)=>[vt,ht]);let j=D.reduce((ht,xt)=>ht+xt[0],0)/D.length,ot=D.reduce((ht,xt)=>ht+xt[1],0)/D.length;for(let ht=0;ht<D.length;ht++){let[xt,vt]=D[ht],[kt,ae]=D[(ht+1)%D.length],le=S(kt-xt,ae-vt);if(le<.004)continue;let te=(ae-vt)/le,ge=(xt-kt)/le;te*((xt+kt)/2-j)+ge*((vt+ae)/2-ot)<0&&(te=-te,ge=-ge),G([[xt,N,vt],[kt,N,ae],[kt,U,ae],[xt,U,vt]],te,0,ge,(He,dn,Qe)=>[S(He-xt,Qe-vt),dn])}}let xs=(y,R)=>new Pn(y,R),Ri=7688510,Vi=11970978,Hn=14735823,Ai=4077879,Vn=14341835;function Ci(y){h=y*c,ft=y?a:r}function ys(y,R,D,N,U,H,G=0,j=!1){let ot=y.uv.length;Ze(y,R,D,N,U,H,G,j);for(let ht=ot;ht<y.uv.length;ht+=2)y.uv[ht]+=D,y.uv[ht+1]+=N}function qi(y,R,D,N,U){St(Jt,_e,Math.ceil((D-y)/.7),Math.ceil((N-R)/.7),(H,G)=>[y+H*(D-y),U,R+G*(N-R)],D-y,N-R,!0)}function L(y,R,D,N,U=Ge,H=11048838){ys(U,H,y,R,D,N),h&&(ys(Jt,_e,y,R,D,N,-.35,!0),qi(y,R,D,N,-.345))}L(2.23,.73,19.92,3.84),L(1.38,3.84,19.92,8.5),L(1.38,8.5,17.42,8.67),yield,Ci(1);let et=(...y)=>L(...y,we,12883561);et(.73,4.09,4.48,8.15),L(.73,8.15,4.48,9.62,Ge,14011582),et(4.48,5.68,8,9.62),L(4.48,4.15,7.75,5.68),et(2.23,.09,4.48,4.09),et(4.48,.09,6.28,4.15),L(6.28,.09,7.75,4.15,Ge,13747381),L(7.75,3.75,10.05,5.68),L(10.05,4.95,11.81,5.68),L(8,5.68,11.81,9.62,Ge,11050386),L(11.81,.09,14.48,4.55,Ge,14209479),L(11.81,4.55,12.12,9.62),et(12.12,4.55,17.42,9.19),et(14.48,.09,17.42,4.55),et(17.42,.79,18.52,4.55),yield,L(.73,.62,2.23,4.09),L(17.42,4.55,18.82,8.18);for(let y of[[2.23,.09,7.75,4.09],[.73,4.09,12.12,9.62],[7.75,.79,11.81,4.09],[11.81,.09,12.12,4.09],[12.12,.09,17.42,9.19],[17.42,.79,18.52,4.55]])ys(Jt,_e,...y,2.8,!0),qi(...y,2.805);ys(Jt,_e,18.82,.92,19.93,8.5,-.35,!0),ys(Jt,_e,18.52,.92,18.82,4.55,-.35,!0),ys(Jt,_e,17.42,8.18,18.82,8.5,-.35,!0);for(let y of[[18.82,.92,19.95,8.52],[18.52,.92,18.82,4.55],[17.42,8.18,18.82,8.52]])ys(Jt,9866625,...y,-.09);Z(Jt,Hn,19.89,.03,4.72,.11,.26,7.59),Z(Jt,Hn,19.2,.029,.972,1.26,.26,.1),Z(Jt,Hn,18.63,.029,8.462,2.4,.26,.1),yield;function Mt(y,R,D,N,U,H,G=1,j=0){K(y,R,D,()=>{for(let ht of[U+.015,H-.025])Z(Zt,Ai,0,ht,0,N,.05,.115);for(let ht=0;ht<G;ht++){if(j&&G===1){K(-N/2,0,w,()=>{for(let ae of[-1,1])Z(Zt,Ai,ae*(N/2-.024)+N/2,(U+H)/2,0,.046,H-U,.061),Z(Zt,Ai,N/2,ae<0?U+.031:H-.033,0,N-.061,.048,.064);nn(Le,zt,N/2,U+.048,0,N-.078,H-U-.097),tt(N/2,0,N,.06,H,0,!0,0)});break}let xt=N/G,vt=(ht+.5)*xt-N/2+(ht===j-1?ht===G-1?-xt:xt:0),kt=(ht===j-1?.056:0)-.025;for(let ae of[-1,1])Z(Zt,Ai,vt+ae*(xt-.041)/2,(H+U)/2,kt,.04,H-U-.074,.046);nn(Le,zt,vt,U+.035,kt,xt-.07,H-U-.08),!h&&N===1.5&&Z(Zt,Ai,vt,.94,kt,xt-.07,.053,.067),(!ht||j)&&Z(Zt,ne,vt-xt/2+.054,v(U+.15,1.08),kt-.04,.018,.18,.027,.004)}if(j)for(let[ht,xt]of[[0,(j-1)*N/G],[j*N/G,N]])xt>ht&&tt((ht+xt-N)/2,0,xt-ht,.09,H,0,!0,0);else tt(0,0,N,.09,H,0,!0,0);J.push([Xt,Et,p(bt)*N/2,p(V)*N/2,-V,bt,h,U,H])})}function dt(y,R,D,N,U=[],H=h?Hn:Vi){let G=(j,ot,ht,xt)=>{ot>j&&xt>0&&(y?ui(R,j,R,ot,.23,ht,xt,ee,H):ui(j,R,ot,R,.23,ht,xt,ee,H))};for(let[j,ot,ht,xt,vt,kt]of U)G(D,j-ot/2,0,2.8),G(j-ot/2,j+ot/2,0,ht),G(j-ot/2,j+ot/2,xt,2.8-xt),kt===-1?pt(j,R,0,ot,-1,!0):Mt(!h&&y&&ot===5.6?17.45:y?R:j,y?j:R,y?w:0,ot,ht,xt,vt,kt),ht>.14&&Z(pe,_e,y?R:j,ht-.005,y?j:R,y?.32:ot,.037,y?ot:.32,.005),D=j+ot/2;G(D,N,0,2.8)}function pt(y,R,D,N,U=1,H=!1){K(y,R,D,()=>{let G=H?2.52:2.22,j=H?Ai:6840670,ot=H?.235:.16;for(let xt of[-1,1]){Z(Bt,j,xt*(N/2-.02),G/2,0,.04,G,ot);for(let vt of[-1,1])Z(Bt,j,xt*(N/2+.019),G/2,vt*(ot/2+.008),.078,G,.026,.005);Z(Bt,j,0,G+.002,xt*(ot/2+.01),N+.12,.076,.029)}if(Z(Bt,j,0,G-.038,0,N-.08,.07,ot),y===14.475||y===6.275||R===8.15||R===5.875||R===6.23){let xt=U*(N/2-.063);Z(Bt,j,xt,1.072,0,.045,2.137,.047),Z(Zt,ne,xt,1.039,0,.022,.189,.056),tt(xt,0,.045,.047,2.137,0,!0,0);return}let ht=N-(H?.24:.092);K(U*ht/2+(H?.161:0),0,(y===12.125||R===4.18?1:-1)*U*w,()=>{let xt=-U*ht/2;tt(xt,0,ht,.052,G-.07),Z(H?Rn:Bt,j,xt,G/2-.032,0,ht,G-.084,.052,.006);for(let vt of[-1,1])Z(Bt,H?Ai:7498599,xt,G/2,vt*.027,ht-.16,G-.31,.01,.004),Z(Zt,xe,xt-U*(ht/2-.078),1.02,vt*.044,.052,.123,.026),Z(Zt,ne,xt-U*(ht/2-.141),1.063,vt*.069,.145,.024,.027)})})}function Qt(y,R,D,N,U,H=1,G=.14,j=1){Xi(y?R:D,y?D:R,N,y,U?[$n(U,j)]:[],G,ee,h?Hn:Vi),U&&H&&pt(y?R:U,y?U:R,y?w:0,j,H)}let ie=(...y)=>Qt(!1,...y),Wt=(...y)=>Qt(!0,...y);Ci(0),dt(!1,.835,2.22,17.43,[[3.475,.65,.54,2.7],[6.225,.65,.54,2.7],[8.4,1.4,0,2.52,1,-1]]),dt(!0,2.335,.95,3.82,[[2.2,1.5,.3,2.42,2]]),dt(!1,3.935,1.37,2.45),dt(!0,1.485,4.05,8.45,[[6.5,1.5,.5,2.42,2]]),dt(!1,8.565,1.37,17.43,[[9.37,.68,1.61,2.35]]),dt(!0,17.315,.95,8.45,[[4.5,5.6,0,2.64,5,4]]),yield,Mt(19.88,4.7,w,7.5,0,2.8,7,5),Mt(18.625,.99,0,2.39,0,2.8,2),ie(8.43,17.43,19.94),Wt(7.675,.95,4.3,0,1,.25),ie(4.1,7.8,8.6,0,1,.3),Wt(8.08,5.95,8.45,0,1,.44),ie(5.875,7.86,10.425,9.43,1,.15),Wt(10.425,5.95,8.45,0,1,.15),ie(5.875,10.425,12.4,11.34,-1,.15),Wt(12.3,5.95,8.45,0,1,.2),Wt(7.705,5.8,8.45,0,1,.31),yield,Ci(1),dt(!1,.195,2.22,7.73,[[6.775,.35,.75,1.95]]),dt(!1,.895,7.73,11.82,[[9.6,3.24,.16,1.96,3]],Vi),dt(!1,.195,11.82,17.43,[[13.15,.6,.75,1.95]]),dt(!0,.835,4.31,9.4,[[6.7,1.3,.2,2.06,2]]),dt(!1,4.195,.72,2.45),dt(!0,2.335,.31,4.08,[[2.4,1.3,.03,2.06,1,1]]),dt(!1,9.515,.72,12.18,[[3.34,.68,1.43,2.08],[6.2,1.5,.32,2.08,2],[8.41,.64,1.36,2.08],[10.55,2.1,.2,2.08,3]]),dt(!1,9.085,12.18,17.43),dt(!0,17.315,4.61,8.97,[[6.45,2.44,.05,1.98,2,1]]),dt(!0,18.415,1.01,4.61,[[2.11,.72,.065,1.975],[3.465,.73,.065,1.975]]),dt(!1,.895,17.43,18.53),dt(!0,17.315,.31,1.01),yield,ie(8.15,.95,4.4,3.62,-1,.1),Wt(4.475,4.22,9.4,4.9,-1,.15),ie(5.685,4.55,8,7.15,1,.13),Wt(8,5.75,9.4,0,1,.1),ie(6.23,8.05,9.4,8.69,1),Wt(9.4,6.3,9.4,0,1,.1),ie(6.28,9.45,12.05,11.38,1),Wt(12.125,4.61,9.51,5.45,-1,.15),ie(4.55,11.8,18.3,15.8,0,.12,1.2),Wt(14.475,.31,4.49,2.44,-1,.15),Wt(11.875,.31,4.49,0,1,.15),Wt(7.675,.31,4.1,0,1,.15),ie(4.18,2.45,7.75,5.65,1,.16),Wt(6.275,.31,4.1,2.85,1,.15),yield;function $t(y,R,D,N,U=!0){let H=S(D-y,N-R);K((y+D)/2,(R+N)/2,Math.atan2(N-R,D-y),()=>{U&&Z(Jt,_e,0,-.175,0,H,.359,.075,0,.18);let G=Math.ceil(H/1.24);for(let j=0;j<G;j++)nn(Le,zt,(j+.5)*H/G-H/2,-.21,0,H/G-.006,1.23);Z(Zt,B,0,1.024,0,H,.015,.018);for(let j=.12;j<H;j+=.46)he(j-H/2,0,0,1,-.121);tt(0,0,H,.06,1,0,!0,0)})}$t(7.75,3.75,10.05,3.75),$t(10.05,4.95,11.81,4.95),$t(.76,.65,.76,4.08),$t(.76,.65,2.22,.65),$t(18.78,4.59,18.78,8.14),$t(17.43,8.14,18.78,8.14);for(let[y,R,D,N]of[[7.75,1,11.81,3.75],[10.05,3.75,11.8,4.95]])tt((y+D)/2,(R+N)/2,D-y,N-R,1,0,!0,0);for(let[y,R,D,N]of[[7.69,2.38,.12,2.75],[9.78,.93,4.1,.14],[11.89,2.97,.16,3.96]])Z(ee,Vi,y,-.175,R,D,.358,N);Ci(0);let Ae=c/20,Ce=Ie("Rıht",.51,null,0,.1,{side:On});function Fe(y,R){let D=y*b/20;return[10.05+d(D)*R-v(0,R-1.735)*d(D)**5,2.95-f(D)*R]}o.push([9.75,0,-1.52]);for(let y=0;y<20;y++){let R=(y+1)*Ae,D=(H,G,j=.95,ot=2)=>[Fe(H,j),Fe(H,ot),Fe(G,ot),Fe(G,j)];Is(Jt,15986922,D(y,y+1),v(.003,R-.303),R-.036),Is(re,Ri,D(y-.048,y+1,.943,2.005),R-.036,R),Is(gn,16759904,D(y-.04,y-.009,1.04,1.89),R-.047,R-.036),St(Ce,16770241,10,4,(H,G)=>{let[j,ot]=Fe(y,.95),[ht,xt]=Fe(y,2),vt=.06+.88*H,kt=j+vt*(ht-j)-.005*f(y*b/20),ae=ot+vt*(xt-ot)-.005*d(y*b/20);return[kt,R-.154+.111*G,ae]},1,.11,!0);let[N,U]=Fe(y+.5,1.43);o.push([N,R,-U]);for(let H of[.95,2]){let G=H===2?2.018:.912,j=(ot,ht)=>{let[xt,vt]=Fe(y+ot,G);return[xt,R+(ot-1)*Ae-.15+1.17*ht,vt]};St(Le,zt,2,1,j),jt(Zt,B,...j(0,1),...j(1,1),.009);for(let ot of[.27,.76]){let[ht,xt]=Fe(y+ot,H),vt=d((y+ot)*b/20),kt=-f((y+ot)*b/20),ae=R-(ot<.5?.173:.088);ae<.04||he(ht,xt,vt,kt,ae)}}y%6===0&&(yield)}o.push([9.55,c,-4.38]);function he(y,R,D,N,U){for(let[H,G,j]of[[.034,.061,ne],[.014,.064,B]])jt(Zt,j,y-G*D,U,R-G*N,y+G*D,U,R+G*N,H);for(let H of[-1,1])K(y+H*.062*D,R+H*.062*N,Math.atan2(-D,N),()=>Z(Zt,ne,0,U,0,.044,.044,.005))}function Oe(y,R,D,N,U,H=0){l.push({ad:y,yer:[R,-D],bak:[N,-U],kat:H})}Oe("Antre",8.48,1.45,10.5,4.4),Oe("Hol",8.9,5.23,11.2,2.4),Oe("Salon",7.08,4.98,4.15,7.6),Oe("Yemek alanı",6.68,3.82,4.2,2),Oe("Mutfak",12.87,5.12,15.25,7.9),Oe("Oturma alanı",15.983,4.77,14.7,2),Oe("Veranda",18.5,7.28,18.6,3),Oe("Misafir tuvaleti",9.38,6.24,8.44,7.78),Oe("Kiler",11.37,6.21,11.45,8.1);for(let y of[["Üst hol",9.39,4.56,6,5],["Yatak odası",12.84,5.43,15.1,8.6],["Giyinme odası",15.84,3.56,17.8,2.4],["Ebeveyn banyosu",14,2.45,12.7,.8],["Yatak balkonu",18.14,5.23,19,8],["Çocuk odası 1",3.91,4.97,1.3,6.9],["Çocuk odası 1 banyosu",3.69,8.55,1.4,8.91],["Çocuk odası 2",7.05,6.24,5,8.5],["Ortak banyo",8.46,6.705,8.85,9],["Çocuk odası 3",5.65,3.77,3,1.7],["Çocuk odası 3 banyosu",6.81,2.929,7.1,.6],["Çocuk balkonu",1.62,2.47,1,4],["Çamaşır odası",11.365,6.79,9.6,8.8]])Oe(...y,1);yield;function Ee(y,R,D,N,U,H=_e,G=0,j=Bt){if(At(j,H,y,R,D,[[.56*N,0],[.86*N,.16*U],[N,.58*U],[.89*N,.77*U],[.51*N,.89*U],[.57*N,U],[.39*N,U],[.39*N,.8*U]]),!!G)for(let ot=0;ot<(n?8:14);ot++){let ht=ot*2.4,xt=N*(.6+C()*1.42),vt=y+f(ht)*xt,kt=D+d(ht)*xt,ae=R+U*(1.22+C()*.96);jt(Jt,5198642,y,R+U*.88,D,vt,ae,kt,.003,4);for(let le=0;le<2;le++)K((y+vt)/2,(D+kt)/2,ht+le*b,()=>{St(Jt,le?5663802:3491628,4,2,(te,ge)=>[te*N*1.5,(R+U+ae)/2+N*(te*.4+.32*d(te*b)+le*.44),N*.59*(ge-.5)*d(te*b)],.2,.08,!!le)});ot%2===0&&At(ue,G,vt,ae,kt,[[0,-N*.19],[N*.33,0],[N*.28,N*.2],[0,N*.18]],1,7)}}function An(y,R,D,N,U=!1,H=!1){K(y,R,D,()=>{Z(Zt,B,0,2.61,0,N,.031,.053);for(let G of[-1,1]){let j=Math.ceil(N*(U?5:4.4)),ot=.406*N;if(St(rt,15131870,j*(n?6:10),U?n?12:24:6,(ht,xt)=>{let vt=T(v(0,(xt-.375)/.625),1.53),kt=T(v(0,1-xt/.375),.73),ae=U?.192+(.502*N-.192)*vt+.224*kt:N*.499,le=U?ot+.096+(N*.5-ot-.096)*vt+.093*kt:N*.5,te=M*(j*ht+.076*d(8*xt+ht*7)+.082*d(xt*3+5*ht));return[G*(le-ht*ae),.019+xt*2.59+.013*f(te)*(1-xt),-.081+(.033*f(te)+.007*d(2*te))*(U?.33+.67*vt+.48*kt:1)-.035*d(b*ht)]},N/2,2.6,G<0),U){let ht=G*ot;for(let xt=0;xt<3;xt++)St(Zt,13814978,n?10:18,1,(vt,kt)=>[ht+.113*f(M*vt),1.017+.011*xt+.01*kt+.014*d(M*vt),-.094+.082*d(M*vt)],.46,.01);for(let xt of[-1,1]){let vt=ht+xt*.026,kt=.797+xt*.041;jt(Zt,B,ht,1.021,-.175,vt,kt+.076,-.192,.005),At(Zt,14472647,vt,kt,-.192,[[.028,0],[.018,.063],[.024,.078],[.013,.09],[0,.093]],1,10),At(ue,8814194,vt,kt,-.192,[[.033,-.088],[.023,.002]],1,10)}}H&&St(ue,9471093,n?36:56,7,(ht,xt)=>[G*(N*.5-ht*.51-.02*xt),.014+2.612*xt+.012*f(M*5*ht)*(1-xt),-.185+.062*d(M*5*ht+.24*d(xt*5))],.59,2.64,G>0)}})}function fn(y,R,D,N,U,H,G,j,ot=0,ht=.009){let xt=(vt,kt,ae)=>{let le=vt*2-1,te=kt*2-1,ge=(1-le*le)*(1-te*te),He=H*.5*le*(.942+.046*te*te),dn=G*.5*te*(.91+.08*le*le),Qe=ht*(d(le*23+3*te)+.65*f(31*te-3*le)+.53*d(35*le+7*te))*T(1-ge,4),Ke=ae*(j*.51*T(ge,.46)+Qe*g(1,ge*13));return[D+He+.011*te,N+dn-ot*Ke+.007*d(8*le+te),U+Ke+dn*ot+.028*le*le]};for(let vt of[-1,1])if(St(y,R,n?9:18,n?8:16,(kt,ae)=>xt(kt,ae,vt),H,G,vt>0),!n&&vt===1)for(let kt of[0,1])St(ue,12170670,18,5,(ae,le)=>{let te=xt(ae,kt,vt);return te[1]+=.003*f(le*M),te[2]+=.003*d(le*M),te},H,.02),St(ue,12170670,5,16,(ae,le)=>{let te=xt(kt,le,vt);return te[0]+=.003*f(ae*M),te[2]+=.003*d(ae*M),te},.02,G)}function _(y,R,D,N,U,H=Zt,G=ne,j=.02){for(let ot of[-1,1])for(let ht of[-1,1]){let xt=y+ot*D/2,vt=R+ht*N/2;jt(H,G,xt,.009,vt,xt,U,vt,j),tt(xt,vt,j*2,j*2,U,0,!1,.76)}}function E(y,R,D,N,U,H,G,j){let ot=vt=>Math.sign(vt)*T(p(vt),.72),ht=(vt,kt,ae)=>[D+kt*H*.5*ot(f(M*vt)),N+ae,U+kt*G*.5*ot(d(M*vt))],xt=n?32:64;St(y,R,xt,3,(vt,kt)=>ht(vt,1-.015*T(2*kt-1,2),j*(kt-.5)),H*2,j);for(let vt of[-1,1]){let kt=y.p.length/3;for(let ae=0;ae<=4;ae++)for(let le=0;le<=xt;le++){let[te,ge,He]=ht(le/xt,.985*(1-ae*.249999),vt*j/2);wt(y,st(R),te,ge,He,0,vt,0,He,te)}at(y,kt,xt,4,vt<0)}}function k(y,R,D,N=!1){let U=N?13016938:Dt;K(y,R,D,()=>{tt(0,0,.45,.49,.48,.039),Z(ue,15722455,0,.442,0,.465,.103,.46,.051);for(let j of[-1,1])for(let ot of[-1,1])jt(re,U,j*.208,.006,ot*.209,j*.181,ot>0?.663:.435,ot*.178,.019);let H=(j,ot,ht)=>[.255*j,.721+.137*ot+.025*j*j,.271-.114*j*j+.015*ot+.049*ht],G=j=>Math.sign(j)*T(p(j),.58);St(ue,N?14671833:15591647,n?12:24,n?6:12,(j,ot)=>{let ht=M*j,xt=b*(ot-.5);return H(G(f(ht))*G(f(xt)),G(d(xt)),G(d(ht))*G(f(xt)))},1.36,.33),N&&St(re,U,n?12:24,8,(j,ot)=>{let ht=2.26*(j-.5),xt=.289+.021*f(M*ot);return[xt*d(ht),.643+.022*d(M*ot)+.03*j*(1-j),.044+xt*f(ht)]},.74,.11,!0)})}function O(y,R,D,N,U=!0,H=ne){Z(Zt,H,y,R,D,U?N:.016,U?.016:N,.029,.005)}function nt(y,R,D,N,U=1,H=Lt){Z(gn,H,y,R,D,N,.012,.014);let G=Math.ceil(N/.39);for(let j=0;j<G;j++)lt(y+((j+.5)/G-.5)*N,R-.046,D,.82,U*1.34,1)}function ct(y,R,D,N=!1){let U=N?.335:.18;Vt(Zt,B,y,R+U/2,D,.022,U),Z(Zt,13552064,y,R+U,D-.081,.035,.033,.189,.009),Vt(Zt,B,y,R+U-.019,D-.161,.017,.04),O(y+.036,R+U*.72,D,.099)}function Ct(y,R,D=!1){K(y,R,0,()=>{let N=D?.575:.706;Z(Ge,10987425,0,.523,-.049,N+.086,1.046,.096),Z(Zt,4408387,0,.971,-.107,.245,.171,.019,.009),Z(Zt,6183765,0,.972,-.118,.154,.089,.015,.007),Z(Zt,13026751,0,.966,-.129,.13,.062,.016,.006),Z(Zt,ne,0,1.465,-.059,N,.337,.112,.009),Z(re,4734512,0,1.461,-.119,N-.071,.249,.009,0,.06),nt(0,1.58,-.162,N-.105,.64,16762742);for(let U of[-1,1])Ee(U*.125,1.342,-.147,.036,.074,U>0?Ft:I);At(Bt,_e,0,0,-.376,[[0,.108],[.102,.117],[.141,.17],[.174,.318],[.18,.391],[.142,.391],[.098,.221]],1.393,24),Z(Bt,_e,0,.291,-.176,.327,.212,.216,.042),E(Bt,Me,0,.412,-.368,.364,.515,.048),tt(0,-.34,.381,.646,.426,.061)})}function It(y,R,D,N=0){function U(H,G,j,ot){K(H,G,j,()=>{Z(Zt,xe,0,2.789,0,ot,.018,.035);let ht=Math.max(1,Math.round(ot/1.54));for(let xt=0;xt<ht;xt++){let vt=ot*((xt+.5)/ht-.5),kt=m(ot/ht*.51,.6,.9);Z(gn,16772040,vt,2.774,0,kt,.017,.036);for(let ae of[-1,0,1])lt(vt+ae*kt*.32,2.71,0,3.45,.38,.62,2)}})}if(!N)return U(y,R,0,D);for(let H of[-1,1])U(y,R+H*N/2,0,D),U(y+H*D/2,R,w,N-.035)}function Pt(y,R,D,N,U,H,G,j,ot){Z(Bt,5787977,D,N,U+.017,H,G-.016,j-.025);for(let ht=0;ht<ot;ht++)Z(y,R,D+H*((ht+.5)/ot-.5),N,U,H/ot-.005,G,j,.005)}Z(Rn,14932682,7.821,2.968,2.46,.04,5.93,2.99,0,.22),Z(ee,Vi,11.786,4.382,2.378,.036,3.124,2.735,0,.18),Z(ee,Vi,9.78,2.839,.97,4.04,.63,.092,0,.16),Z(Bt,_e,8.192,.824,4.075,.72,1.64,.48,.012),It(9.47,5.37,4.4),Ci(1),It(9.43,2.44,2.61,1.93),An(9.61,1.055,b,3.45,!0),Ci(0);let Tt=Ie("Kehribar",.18,null,0,.84,{side:On,metalness:.36});Vt(Zt,B,10.15,5.913,2.88,.423,.063,1,40);for(let y=0;y<26;y++){let R=2.4*y,D=.18+.216*C(),N=10.15+D*f(R),U=2.88+D*d(R),H=1.96+3.46*y/26;jt(Zt,B,N,5.9,U,N,H+.16,U,.0027,4),K(N,U,R,()=>{let G=(j,ot,ht)=>{let xt=(ot-.5)*2.85,vt=d(ot*b),kt=(j-.5)*.128*vt;return[kt*f(xt)+.033*vt,H+.336*(ot-.5),kt*d(xt)+ht*vt*.018]};for(let j of[-1,1])St(Tt,16764265,n?2:5,10,(ot,ht)=>G(ot,ht,j));for(let j=0;j<8;j++)jt(gn,16768133,...G(.5,j/8,1),...G(.5,(j+1)/8,1),.007,4)}),y%4===0&&lt(N,H,U,1.42,.65,1.25)}yield;function*Ut(){Vt(Bt,Vn,0,.14,0,1.014,.28,1,64),Vt(Ge,15196109,0,.299,0,.96,.052,1,64),At(re,Ri,0,.27,0,[[1.035,0],[1.035,.085],[.955,.085],[.955,.01]],1,72),tt(0,0,1.79,1.79,.38),yield;for(let y=0;y<(n?380:1350);y++){y%340===0&&(yield);let R=C()*M,D=u(C())*.934,N=f(R)*D,U=d(R)*D,H=(n?.041:.022)*(1+C()*.6),G=[15064528,16776436,14538702,16052459][y%4];At(Jt,G,N,.319+C()*.016,U,[[H,0],[H*.71,.018],[0,.02+C()*.013]],.83,n?4:5)}for(let[y,R,D,N]of[[-.43,-.22,.092,1.24],[-.29,-.24,.067,.69],[.36,.24,.109,1.51],[.55,.14,.073,.94],[-.5,.46,.116,.28],[.13,-.54,.13,.26],[.24,-.26,.09,.17]]){St(Jt,5201992,n?36:72,18,(U,H)=>{let G=U*M,j=D*(.821+.179*f(G*12))*(N>.5?u(1-m((H-.842)/.158)**2):u(1-(H-.28)**2/.5184));return[y+j*f(G),.33+(1-(1-H)**1.38)*N,R+j*d(G)]});for(let U=0;U<12;U++)for(let H=0;H<N*10;H++){let G=U*b/6;jt(Bt,12432264,y+.96*D*f(G),.36+H*.089,R+.96*D*d(G),y+(D+.013)*f(G),.39+H*.089,R+(D+.013)*d(G),.002,3)}}for(let[y,R]of[[.51,-.41],[-.27,.23],[-.17,-.65],[.16,.63]])for(let D=0;D<28;D++)K(y,R,D*2.4,()=>{let N=.13+C()*.21;St(Jt,D%2?5924940:4345656,2,4,(U,H)=>[H*H*.17,N*H,.027*(U-.5)*d(H*b)])})}Xt=10.05,Et=2.95,yield*Ut(),Xt=Et=0,yield;function Nt(y,R,D,N){K(y,R,0,()=>{let U=D-(N?1.25:0),H=N?5:4;if(tt(0,-.32,D,.64,.92),N)for(let j of[-1,1])Pt(Bt,Vn,j*(D-.625)/2,1.39,-.315,.624,2.74,.617,1);Pt(Bt,Vn,0,.476,-.321,U,.77,.612,H),Z(Bt,Ai,0,.053,-.25,U,.105,.47),Z(pe,Me,0,.893,-.347,U,.054,.68,.009),Z(pe,_e,0,1.35,-.055,U,.856,.085,0,.16),Pt(re,6310979,0,1.994,-.207,U,.72,.389,H),Pt(Bt,13222838,0,2.557,-.302,U,.396,.59,H),nt(0,1.623,-.319,U-.05,.46);let G=N?.59:0;Z(Zt,B,G,.923,-.391,.64,.018,.39,.008),Z(Zt,Ai,G,.934,-.391,.57,.013,.322,.006),ct(G,.923,-.164,!0);for(let j of[-1,1])Z(Zt,xe,j*(U/2-.3),1.154,-.112,.146,.085,.022);N&&(Ee(-1.26,.92,-.29,.082,.185,ne,14932937),O(-1.64,1.26,-.64,.91,!1))})}Nt(14.8,8.43,4.77,!0),Nt(18.64,8.35,2.36,!1),It(14.87,6.56,3.51,2.08),It(18.67,4.54,1.52,5.91),K(14.71,6.13,0,()=>{tt(0,0,3.24,1,.91),Pt(re,Ri,0,.433,.072,3.16,.855,.79,5),Z(pe,_e,0,.866,0,3.26,.1,1.04,.008,.19);for(let y of[-1,1])Z(pe,_e,y*1.599,.406,0,.064,.818,1.035,.006,.23);Z(un,xe,-.46,.926,0,.82,.018,.53,.008);for(let y of[-1,1])for(let R of[-1,1])Vt(Zt,3552567,-.46+y*.208,.938,R*.125,.094,.004,1,24);Ee(1.19,.916,.16,.105,.214,11313545,16775387);for(let y=0;y<3;y++)k(-.16+y*.625,-.654,b,!0)}),yield,yield;function qt(y,R,D,N,U,H=2){K(y,R,D,()=>{tt(0,0,N,.88,.81),_(0,0,N-.2,.65,.18,re,gt,.034),Z(ue,U,0,.243,0,N,.241,.92,.098),Z(ue,U,0,.57,.365,N,.58,.19,.076);let G=(N-.27)/H;for(let j=0;j<H;j++){let ot=(j-(H-1)/2)*G;Z(ue,U,ot,.407,-.09,G-.008,.184,.697,.062),Z(ue,U,ot,.681,.227,G-.013,.427,.213,.083)}for(let j of[-1,1])Z(ue,U,j*(N/2-.087),.502,.016,.17,.31,.862,.076),(N>1.4||j===1)&&fn(ue,U===8683386?Ft:11574667,j*(N/2-.36),.68,.04,.411,.385,.181,.27)})}qt(12.69,2.729,w,2.54,15655630,3),qt(16.682,2.737,-w,2.042,8683386);for(let y of[13.92,15.068])K(y,4.39,(y-14.5)*.26,()=>{tt(0,0,.846,.88,.81);for(let U of[-1,1])for(let H of[-1,1])jt(re,Dt,U*.302,.008,H*.299,U*.251,.262,H*.251,.024);let R=15194566,D=U=>Math.sign(U)*T(p(U),.56),N=[[0,0],[.31,0],[.35,.014],[.376,.047],[.38,.104],[.365,.14],[.32,.16],[0,.16]];At(ue,R,0,.192,-.018,N,1.042,n?20:36),At(ue,R,0,.335,-.072,N.map(([U,H])=>[U*.879,H]),1.09,n?20:36),St(ue,R,n?26:52,n?12:24,(U,H)=>{let G=(2*U-1)*2.36,j=M*H,ot=u(1-m((p(G)-2.17)/.19)**2),ht=.626+.254*(.5+.5*f(G*1.31)),xt=.364-.065*D(f(j))*ot;return[xt*d(G),.5*(ht+.223)+.5*(ht-.223)*D(d(j))*ot,xt*f(G)]},1.82,1.13),fn(ue,7563873,0,.657,.123,.352,.371,.155,.22)});let ve=pe.uv.length;Z(pe,Me,14.56,.412,2.78,1.07,.047,.825,.021);for(let y=ve;y<pe.uv.length;y+=2){let R=pe.uv[y],D=pe.uv[y+1];pe.uv[y]=.6+(R-(R>10?14.56:2.78))*.91,pe.uv[y+1]=.9+(D-(D>1?2.78:.412))*.68}Z(re,Dt,14.56,.139,2.78,1.036,.046,.81,.019),_(14.56,2.78,.827,.583,.399,re,Dt,.03),tt(14.56,2.78,1.05,.8,.412),It(14.61,2.92,3.66,2.79);let fe=Ie("Kelebek mermer",.22,yield*Q(mt,3.02,(y,R)=>{let D=p(y-.5)*2,N=R,U=0;for(let ht=3;ht<=192;ht*=2)U+=ut(D*ht,N*ht*1.57)*2.54/ht**.83;let H=p(p(N-.515+U*.046)-D*.345+U*.126),G=p(d((D*.75+N+U*.31)*15)),j=p(d((D*.41-N+U*.58)*39)),ot=214+C()*23-p(U)*57-122*v(0,1-H*6)-87*v(0,1-G*4)-55*v(0,1-j*6)-66*v(0,1-p(H-.06)*55);return[v(9,ot-6),v(10,ot-4),v(12,ot)]}),7e-4,.36);function qe(y,R,D){let N=D*.586,U=(D-N)/2,H=fe.uv.length;Z(fe,_e,y,1.541,R-.114,N,2.447,.172,0,.134);for(let G=H;G<fe.uv.length;G+=2)fe.uv[G]=(fe.uv[G]-y)*3.02/N+1.51;Z(Zt,Ai,y,1.133,R-.218,.243,.082,.024),Z(Zt,6511185,y,1.63,R-.203,.004,2.258,.004),Pt(Bt,Vn,y,.337,R-.229,N,.315,.439,3);for(let G of[-1,1]){let j=y+G*(N+U)/2;Z(Rn,12957598,j,1.394,R-.05,U,2.75,.083,0,.2);for(let ot=0;ot<6;ot++){let ht=.196+ot*.466;Z(Bt,Ft,j,ht,R-.168,U-.016,.031,.325,.005),Z(gn,16756048,j,ht-.007,R-.333,U-.032,.009,.009),lt(j,ht-.057,R-.192,.53,.88,1.6)}for(let ot of[-1,1]){Z(Bt,Ft,j+ot*(U/2-.013),1.391,R-.186,.023,2.754,.267,.004),Z(gn,16756305,j+ot*(U/2-.046),1.39,R-.12,.014,2.71,.016);for(let ht=0;ht<5;ht++)lt(j+ot*(U/2-.082),.31+ht*.52,R-.175,.59,.57,1.55)}}tt(y,R-.19,D,.38,.69)}K(14.07,.968,b,()=>{Z(Jt,4538168,0,1.39,-.025,3.75,2.77,.037);for(let D=-2;D<=2;D++)Z(Bt,10062712,D*.75,1.398,-.064,.744,2.785,.046,.003,.102);let R=pe.uv.length;Z(pe,_e,0,1.52,-.18,2.65,1.292,.067,.009,.165);for(let D=R;D<pe.uv.length;D+=2)pe.uv[D]=.6+.44*pe.uv[D],pe.uv[D+1]=.3+.44*(pe.uv[D+1]-1.52);Z(Zt,ne,0,1.516,-.221,.289,.081,.022),Z(pe,Me,0,.505,-.255,3.75,.104,.429,.007,.187),Pt(Bt,9010539,0,.264,-.247,3.75-.016,.369,.398,5),tt(0,-.19,3.75,.38,.69)}),Z(Jt,7695201,16.63,1.92,1.295,1.122,1.752,.664,0,.112),Z(Zt,xe,16.63,.772,1.266,1.113,.55,.601,.008),Z(un,xe,16.631,.769,1.572,1.064,.485,.018),Z(un,xe,16.068,.769,1.275,.016,.485,.557),Z(pe,Me,16.63,.439,1.36,1.13,.124,.793,.008),Z(Bt,Ai,16.63,.195,1.26,.89,.381,.55),tt(16.63,1.32,1.14,.72,.97);let Ue=[];function We(y,R,D,N,U,H,G,j,ot=0){let ht=un.p.length;Z(un,R,D,N,U,H,G,j,0,ot);let xt=-Et-V*D-bt*U,vt=(p(V)*H+p(bt)*j)/2;for(let kt=ht;kt<un.p.length;kt+=3)un.n[kt]*(y<=2?1:-1)>.99&&Ue.push([kt/3,y,(un.p[kt+2]-xt)/vt,(un.p[kt+1]-h-N)*2/G])}qe(4.59,8.43,5.15),It(4.61,6.43,4.42,2.75),It(4.988,2.59,3.72,2.08),Z(ee,Vi,4.994,2.645,4.172,5.094,.29,.281,0,.2);for(let[y,R]of[[2.615,3.295],[7.119,2.61]]){for(let D of[-1,1])We(5,3423559,7.5,1.39,y+D*R*.344,.076,2.77,R*.306,.25);Z(we,8876901,7.505,1.393,y,.093,2.775,R*.375,0,.23)}An(1.667,6.5,w,2.19),An(2.496,2.2,w,2.03),yield;function ti(y,R,D,N,U=!1){E(U?Bt:pe,U?Me:4800570,y,.756,R,D,N,.051);for(let H of[-1,1]){Vt(Rn,U?Vn:Ri,y+H*D*.248,.367,R,D*.079,.727,1.52,24),Vt(Zt,I,y+H*D*.248,.028,R,D*.092,.044,1.52,24);for(let G of[-1,1])k(y+G*.424,R+H*(N/2+.139),H>0?0:b);k(y+H*(D/2+.138),R,-H*w)}Ee(y,.786,R,.084,.127,10976336,14931902),tt(y,R,D,N,.102,.69)}K(18.7,3.62,w,()=>ti(0,0,2.08,.87,!0)),yield;let Be=yield*Q(512,.84,(y,R)=>{let D=A(y*12),N=A(R*4),U=x(y*12)+12*x(R*4);return 165+36*m(g(D,1-D,N*3.43,(1-N)*3.43)*19)+$[U]*20+ut(y*32,R*32,32)*11+ut(y*64,R*64,64)*5});Be.repeat.set(1/.84,1/.96);let _n=Ie("Sırlı seramik",.205,Be,.004,.18),Zn=Ie("Gri yaprak",.8,yield*Q(512,.64,(y,R)=>{let D=A(2*y+.137*d(M*R))-.5,N=A(4*R+.5*x(2*y+.137*d(M*R))),U=p(D)/.433,H=A(N+(D<0?.5:0)+.58-.49*U)-.5,G=d(b*U)*.19,j=p(H)<G?42+15*d(47*(U-p(H)))+17*U:0;return 211+ut(y*32,R*32,32)*22-(p(D)<.007?66:p(H)<.009?0:j)}),4e-4);function wn(y,R,D,N=!1){tt(0,-.276,y,.55,.855),Z(pe,Me,0,.789,-.286,y,.121,.54,.008,.17),Pt(Bt,N?5069651:7891037,0,.506,-.27,y-.038,.39,.492,R*2);for(let U=0;U<R;U++){let H=(U+.5-R/2)*y/R,G=g(.73,y/R-.109);Z(Bt,_e,H,.88,-.309,G*.92,.082,.362,.028);for(let j of[-1,1])Z(Bt,Me,H+j*(G*.46-.015),.934,-.309,.029,.098,.35,.012),Z(Bt,Me,H,.934,-.31+j*.177,G*.91,.099,.024,.009);Vt(Zt,B,H,.923,-.32,.029,.006),Z(Zt,I,H,1.142,-.169,.033,.031,.279,.009),Vt(Zt,I,H,1.122,-.295,.019,.061),Vt(Zt,I,H+.125,1.147,-.069,.029,.058),Z(gn,Lt,H,1.859,-.043,G+.031,1.267,.012),Z(Zt,11302474,H,1.86,-.064,G,1.249,.042,.008),We(D,11384247,H,1.86,-.089,G-.066,1.178,.014);for(let j of[-1,1])lt(H+j*G/2,1.83,-.117,.6,.48,1.45)}}function ei(y,R,D){for(let N of[-1,1])Z(Zt,ne,N*y*.499,1.125,-R,.026,2.25,.032);for(let N of[.033,2.244])Z(Zt,ne,0,N,-R,y,.027,.035);nn(Le,zt,0,.046,-R,y,2.18),Z(Zt,ne,y*.22,1.16,-R-.038,.021,.265,.058),Z(D?_n:pe,D||Vn,0,1.39,-.023,y,2.77,.041,0,.16),jt(Zt,ne,0,1.06,-.085,0,2.189,-.085,.014),jt(Zt,ne,0,2.18,-.085,0,2.18,-.412,.015),Vt(Zt,ne,0,2.133,-.407,.149,.035,1,26),Z(Zt,I,0,1.115,-.081,.26,.094,.078,.013),tt(0,-R,y,.03,2,0,!0,0)}function ln(y,R,D=2){for(let N=0;N<D;N++){let U=y+(N-(D-1)/2)*.15;Vt(Zt,B,U,2.784,R,.069,.023),Vt(gn,Me,U,2.766,R,.051,.016)}lt(y,2.697,R,3.54,2,.56)}K(8.31,7.2,w,()=>{Z(_n,4737834,0,1.394,-.012,2.49,2.78,.033,0,.18),wn(2.36,2,1,!0)}),K(9.939,8.44,0,()=>{ei(.8,.892,4278314),K(-.402,-.45,w,()=>nn(Le,zt,0,.029,0,.892,2.21))}),K(10.34,6.989,-w,()=>Ct(0,0,!0)),ln(9.28,7.39),ln(11.36,7.16);function ni(y,R,D,N,U,H=2.68){K(y,R,D,()=>{Z(re,Ri,0,H/2,-.019,N,H,.031,0,.2);for(let G=0;G<6;G++)Z(re,Dt,0,.16+G*H*.166,-U/2,N,.026,U,.004);for(let G of[-1,1])Z(Bt,Vn,G*(N/2-.014),H/2,-U/2,.028,H,U);tt(0,-U/2,N,U,H)})}ni(11.36,8.44,0,1.66,.462),ni(12.193,6.97,-w,1.95,.34),yield,Ci(1);function Kn(y,R=.57){let D=v(1,Math.round(y/.59)),N=y/D;Z(Bt,5325113,0,1.363,-.031,y,2.714,.048,0,.24);for(let U=0;U<=D;U++){let H=-y/2+N*U;if(Z(Bt,10721924,H,1.35,-R/2,.026,2.691,R),Z(Zt,ne,H,1.31,-R-.018,.026,2.54,.039),U<D){Z(gn,16755272,H+.074,1.324,-R-.005,.014,2.442,.006);for(let G=0;G<3;G++)lt(H+.066,.46+G*.716,-R+.127,.55,.842,1.16)}}for(let U=0;U<D;U++){let H=(U+.5)*N-y/2;for(let G of U%2===0?[.081,.537,.931,1.335,1.752,2.246]:[.081,1.85,2.246])Z(Bt,11840406,H,G,-R/2,N-.011,.029,R);if(U%2){jt(Zt,B,H-N/2,1.769,-.266,H+N/2,1.769,-.266,.015);for(let G=0;G<3;G++)Z(Bt,Vn,H,.204+G*.229,-R/2,N-.031,.217,R-.023,.004);for(let G of[-.09,0,.09]){let j=H+G;for(let ot of[-1,1])jt(re,Dt,j,1.675,-.266,j,1.582,-.266+ot*.198,.014);jt(re,Dt,j,1.582,-.464,j,1.582,-.068,.01),jt(Zt,B,j,1.675,-.266,j,1.791,-.266,.006)}}nn(Dn,2368810,H,.063,-R-.012,N-.018,2.483),Z(Zt,ne,H+N*.428,1.23,-R-.049,.017,.62,.028)}for(let U of[.064,2.103,2.561])Z(Zt,xe,0,U,-R-.03,y,.029,.028);for(let U of[.042,2.676])Z(Rn,Vn,0,U,-R/2,y,U<1?.073:.205,R+.017);tt(0,-R/2,y,R)}K(15.82,.329,b,()=>Kn(2.67)),K(17.531,1.023,b,()=>Kn(.726,.48)),K(17.347,4.472,0,()=>Kn(1.769)),K(14.898,4.472,0,()=>Kn(.631));for(let y of[1.426,3.446])K(14.563,y,w,()=>Kn(.883,.49));It(16.392,2.532,2.36),It(14.67,6.78,3.01,2.899),It(7.81,5.231,5.36),It(2.616,6.198,2.5),It(6.231,7.613,2.57),It(4.36,2.068,2.62),Z(ee,9534316,14.847,1.39,8.912,3.21,2.775,.086,0,.172);for(let y of[6.53,8.34]){Z(Zt,ne,12.27,1.754,y,.112,.131,.106,.014);for(let R of[-1,1])Z(gn,Lt,12.264,1.754+R*.069,y,.076,.014,.084),lt(12.36,1.754+R*.158,y,.691,.66,1.3)}for(let[y,R]of[[16.799,6.46],[2.918,2.33],[16.816,4.53]]){R===4.53&&Ci(0),Z(Bt,_e,y,2.765,R,.551,.054,1.502,.01),Z(Bt,10460055,y,2.731,R,.329,.029,1.326);for(let D=0;D<19;D++)Z(Bt,Me,y,2.707,R+(D-9)*.065,.336,.024,.032)}Ci(1),yield,At(Bt,_e,13.144,0,.954,[[0,.015],[.561,.022],[.637,.096],[.798,.379],[.849,.592],[.84,.621],[.804,.619],[.727,.364],[.598,.162],[.451,.122],[0,.122]],.507,n?36:68),tt(13.144,.954,1.68,.864,.621),Vt(Zt,I,13.55,.463,.453,.024,.924),jt(Zt,I,13.55,.896,.453,13.55,.896,.741,.022),K(12.016,2.4,w,()=>{Z(Zn,11118243,0,1.39,.022,1.72,2.778,.073,0,.139),wn(1.71,1,2)}),ni(11.978,1.296,w,.43,.286,2.463),K(12.635,4.479,0,()=>{ei(1.32,1.188,3675673),Z(pe,Me,-.421,.44,-.558,.436,.117,1.011,.009),K(.65,-.592,w,()=>nn(Le,zt,0,.043,0,1.163,2.199)),Z(_n,3675673,-.64,1.39,-.6,.038,2.775,1.098,0,.175)}),Ct(13.866,4.477,!0),ln(13.247,1.56),ln(13.195,3.458),K(9.465,7.872,w,()=>{tt(0,-.29,2.974,.58,2.74);for(let y of[-1.165,-.549])Pt(Bt,Vn,y,.258,-.32,.611,.471,.615,1),Pt(Bt,Vn,y,1.926,-.32,.614,.953,.612,1),Z(Bt,Vn,y-.301,1,-.31,.023,1.017,.601),Z(Bt,xn,y,1,-.043,.594,1.051,.069);Pt(Rn,Vn,-.257,2.594,-.316,2.447,.367,.613,5),Z(Rn,Ft,.401,1.641,-.057,1.262,1.517,.093,0,.16),Pt(Bt,Vn,.41,.469,-.321,1.285,.857,.608,3),Z(pe,Me,.41,.926,-.349,1.309,.055,.652,.007),Z(Zt,B,.405,.958,-.398,.493,.017,.305,.008),ct(.406,.96,-.18,!0);for(let y of[1.512,1.834,2.369])Z(re,Ri,y>2?.42:.021,y,-.211,y>2?1.271:.492,.039,.35,.004);nt(.413,2.343,-.382,1.22,.526),K(1.274,0,0,()=>Kn(.404))}),ln(11.12,7.913),yield,Ct(2.431,9.38,!0),K(1.006,8.794,w,()=>ei(1.091,.756)),K(3.72,9.377,0,()=>{Pt(Bt,xn,0,.537,-.197,.769,.379,.359,2),Z(pe,Me,0,.791,-.201,.783,.118,.38,.011),ct(0,.842,-.082)}),ln(2.873,8.713),K(8.7,9.38,0,()=>ei(1.23,.826)),K(9.338,7.98,-w,()=>Ct(0,0,!0)),K(9.332,7.109,-w,()=>wn(.742,1,3)),ln(8.71,7.724),K(6.965,4.078,0,()=>ei(1.176,.842)),K(7.58,1.127,-w,()=>Ct(0,0,!0)),K(7.568,2.093,-w,()=>wn(.781,1,4)),ln(6.977,2.32),yield;function vs(y,R,D,N,U,H,G,j=_e){St(y,j,n?34:68,n?20:36,(ht,xt)=>{let vt=(ht-.5)*(U+G*2),kt=v(0,p(vt)-U*.5),ae=xt*(H+.294)-.294,le=v(0,-ae),te=S(kt,le),ge=g(kt,le),He=.006*f(vt*39+d(ae*6))+.004*d(25*ae+vt*8)+.004*f(55*ae-7*vt),dn=v(0,.085-p(ae-H+.107));return[R+m(vt,-U/2,U/2)+Math.sign(vt)*(g(kt,.028)+kt*.036+ge*.12+He*kt*5),D+He-.975*te+.22*dn-.014*v(0,1-p(te-.025)/.035),N+v(ae,0)-g(.026,le)-le*.057-ge*.09+.009*f(vt*10)+le*.034*d(vt*34)]},U+2*G,H+.294)}function Ys(y,R,D,N,U,H=2){_(y,R,D-.08,U-.074,.155+.031,Zt,B,.014),Z(Bt,13813684,y,.155+N/2,R,D,N,U,.014),Z(pe,15195853,y,.155+N+.009,R,D+.008,.019,U+.015,.005);for(let j=0;j<H;j++){let ot=.155+(j+.5)*N/H;Z(j===H-1?Rn:Bt,14207924,y,ot,R-U/2-.01,D-.024,N/H-.012,.027,.004),O(y,ot+.024,R-U/2-.037,D*.42,!0,11838602)}tt(y,R,D,U+.04,N,.155)}function jn(y,R,D,N,U){_(y,R,D-.16,N-.15,.2,Zt,ne,.027),Z(U?re:ue,U?gt:Ft,y,.28,R,D,.313,N,.063),Z(ue,U?_e:15655890,y,.473,R,D-.035,.18,N-.034,.082),tt(y,R,D,N,.478,.099);let H=U?1:2;for(let G=0;G<H;G++){let j=y+(G-(H-1)*.5)*D/H;Z(U?re:ue,U?gt:15656139,j,.616,R+N/2-.017,D/H-.01,1.155,.152,.074),fn(ue,U?14147543:xn,j,.759,R+N*.36,D/H*.88,.45,.203,.43),fn(ue,U?_e:16050648,j,.719,R+N*.29,D/H*.85,.362,.173,.44),U||fn(ue,Me,j+.023,.699,R+N*.216,.319,.32,.153,.36)}vs(ue,y,.591,R-N*.5,D,U?.73:.957,.353,U?8886677:8480345)}function Ls(y,R,D,N,U){Z(ue,U,y,.011,R,D,.022,N,.009,n?.32:.166);for(let H of[-1,1])Z(ue,xn,y,.024,R+H*(N/2-.073),D-.121,.003,.015),Z(ue,xn,y+H*(D/2-.071),.024,R,.015,.003,N-.151)}function Ta(y,R,D){At(ue,D,y,0,R,[[0,.035],[.285,.035],[.321,.064],[.341,.264],[.324,.381],[.283,.414],[0,.426]],1,24),tt(y,R,.6,.6,.42)}function Zs(y,R,D,N){K(y,R,D,()=>{Pt(Bt,Vn,0,1.361,-.292,N,2.688,.552,4);for(let U of[-1,1])for(let H of[-1,1])O(U*N/4+H*.038,1.256,-.58,.686,!1,I);tt(0,-.28,N,.56)})}Ls(14.827,7.009,2.89,3.089,12103845),jn(14.827,7.731,1.862,2.109,!1);for(let y of[-1,1]){let R=14.827+y*1.268;Ys(R,8.566,.542,.384,.46),Vt(Zt,I,R,.732,8.561,.024,.353),At(ue,Ft,R,.857,8.561,[[.167,0],[.121,.214],[0,.214]],1,22),lt(R,.91,8.52,.904,.809,1.1)}Ta(14.862,6.124,8875353),An(17.126,6.45,-w,2.798,!0),yield,K(2.067,5.904,w,()=>jn(0,0,1.058,1.908,!0)),Ls(2.61,5.884,2.08,2.092,14076594),Ta(3.438,6.351,12029540),Zs(1.959,8.085,0,1.922),jn(5.205,8.256,1.032,2.064,!0),Zs(5.513,5.771,b,1.781),K(7.932,8.362,-w,()=>{Z(re,Dt,0,.751,-.321,1.554,.058,.622,.01),_(0,-.318,1.379,.489,.738),tt(0,-.31,1.536,.621,.77),k(0,-.823,b),Ee(.502,.781,-.284,.086,.145,_e,13939610);for(let y=0;y<5;y++)Z(ue,[xn,Ri,Me,6322802,Ft][y],-.55+y*.05,.922,-.171,.045,.281,.177)}),yield,jn(3.817,3.021,1.083,1.958,!0),Zs(3.443,.331,b,1.796),qt(5.668,1.562,-w,1.349,6783091),Vt(re,gt,4.876,.226,1.061,.081,.418),Vt(Bt,Me,4.876,.449,1.061,.248,.039,1,30),tt(4.876,1.061,.49,.49,.45),Ci(0),yield,Ls(4.336,6.417,3.996,2.679,14274236),qt(2.282,6.751,w,2.396,14536887,3),qt(3.934,4.967,b,2.88,10056800,3);for(let y of[-1,1])qt(6.368,6.576+y*.665,-w+y*.192,.953,14865857,1);At(Zt,I,4.326,0,6.535,[[.44,.033],[.369,.091],[.29,.286],[.51,.382],[.512,.414],[0,.414]],1,36),Vt(pe,Me,4.326,.423,6.535,.491,.022,1,36),Ee(4.339,.436,6.51,.089,.164,4936769,15394250),tt(4.326,6.535,.674,.661,.43),ti(4.82,2.415,2.375,1.034),yield;function _i(y,R,D){let N=y.m,U=N.onBeforeCompile;N.customProgramCacheKey=()=>R+e,N.onBeforeCompile=H=>{U(H);let G=`varying vec3 localPos, localEye;
`+(y===Dn?`varying float panelU;
`:"");H.vertexShader=G+H.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
localPos=position; localEye=-mvPosition.xyz*mat3(modelViewMatrix);`+(y===Dn?"panelU=uv.x;":"")),H.fragmentShader=G+H.fragmentShader.replace("#include <opaque_fragment>",D+`
#include <opaque_fragment>`)}}let ss=`
    vec3 p=localPos*vec3(1.,1.,-1.);
    vec3 v=normalize(-localEye*vec3(1.,1.,-1.));
    float h=p.y>2.98?3.15:0.;
    p.y-=h;
  `,Ks=`
    if((h<1.&&p.x<8.36)||(h>1.&&p.x>12.01&&p.x<12.05)){
      vec2 q=vec2(h<1.?abs(p.z-7.2)-.59:p.z-2.4,p.y-1.86);
      float gap=length(max(abs(q)-vec2(.365,.624),0.));
      outgoingLight+=vec3(1.06,.53,.156)*exp(-gap*14.);
    }`;_i(Zn,"yaprak",ss+Ks),_i(_n,"sir",ss+`
    vec2 gridUV=vMapUv*vec2(12.,4.);
    vec2 edge=abs(fract(gridUV+.5)-.5)*vec2(.07,.24);
    vec2 aa=max(vec2(.0001),fwidth(gridUV)*vec2(.07,.24)*.55);
    vec2 grout=1.-smoothstep(vec2(.001)-aa,vec2(.001)+aa,edge);
    float seam=max(grout.x,grout.y);
    vec3 glint=reflect(v,normal*mat3(viewMatrix)*vec3(1.,1.,-1.));
    float shine=pow(max(0.,1.-abs(glint.z-.24)),34.)*.085;
    vec3 body=outgoingLight*(h>1.?vec3(.74,.49,.46):vec3(.84,.88,.78));
    outgoingLight=mix(body+shine,vec3(.54,.49,.42),seam);
  `+Ks),_i(Bt,"oturma",ss+`
    if(h<1.&&p.z>1.01&&p.z<1.06&&abs(p.x-14.07)<1.88){
      vec2 q=abs(p.xy-vec2(14.07,1.52))-vec2(1.325,.646);
      outgoingLight+=vec3(.99,.478,.118)*exp(-length(max(q,0.))*16.);
    }`),_i(Rn,"lambri",ss+`
    if(h<1.&&p.z>8.32&&p.z<8.44&&abs(p.x-4.59)<2.59){
      float dx=abs(abs(abs(p.x-4.59)-2.042)-.487);
      float dy=abs(mod(p.y-.196+.233,.466)-.233);
      outgoingLight+=vec3(.69,.31,.063)*(exp(-dx*22.)+.51*exp(-dy*19.));
    }`);for(let y of[Ge,we])_i(y,"yer"+y.m.name,ss+`
    if(p.y<.036 && v.y<-.013){
      
      float t=((p.x<7.6?(p.z<4.?2.32:1.48):17.35)-p.x)/(abs(v.x)<.001?.001:v.x);
      float y=-v.y*t;
      float z=p.z+v.z*t;
      float win=1.-smoothstep(.51,1.35,min(abs(z-2.2),abs(z-6.5)));
      if(p.x>7.6)win=p.x>11.9?1.-smoothstep(2.,3.3,abs(z-4.6)):0.;
      if(h>0.)win*=.58;
      float f=pow(1.+v.y,2.);
      outgoingLight+=vec3(.39,.416,.47)*win*smoothstep(.08,.86,y)*(1.-smoothstep(1.81,3.25,y))*(.32+f)*(1.-evening);
    }`);for(let y of[un,Dn])_i(y,"yansima"+y.m.name,ss+`
    vec3 r=reflect(v,normalize(vNormal*mat3(viewMatrix))*vec3(1.,1.,-1.));
    vec3 q=p+r*(p.x>14.?2.15:1.82);
    float ceiling=smoothstep(2.61,2.82,q.y);
    float pane=smoothstep(.08,.26,q.y)*(1.-smoothstep(1.99,2.22,q.y));
    float f=fract((q.x+q.z)*.69);
    vec3 tint=mix(vec3(.046,.04,.038),vec3(.29,.273,.246),ceiling);
    tint+=vec3(.21,.247,.28)*pane*smoothstep(.15,.47,abs(f-.5))*(1.-evening);
    tint+=vec3(.94,.81,.62)*ceiling*exp(-abs(f-.37)*112.);
    if(h<1.&&p.x>16.&&p.z<1.6&&p.y<1.06)tint*=.088;
    outgoingLight=outgoingLight*.46+tint*`+(y===Dn?`.69;
    float distLed=abs(panelU-.065);
    outgoingLight+=vec3(2.3,1.02,.23)*(exp(-distLed*145.)+.17*exp(-distLed*27.));`:"1.;"));Ci(0),Pt(re,Ri,8.17,.827,3.858,.706,.195,.373,2),Ee(8.143,.929,3.752,.094,.227,6508867,14861484);for(let[y,R,D,N]of[[18.67,3.124,.216,8549483],[4.795,2.087,.191,Me]]){At(Bt,N,y,.786,R,[[0,0],[.105,.009],[D,.069],[D-.012,.081],[.084,.024],[0,.024]],1,24);for(let U=0;U<6;U++)At(Bt,[10968631,14136951,8884559][U%3],y+.095*d(U*1.047),.867,R+.095*f(U*1.047),[[0,-.053],[.045,-.037],[.051,0],[.035,.041],[0,.048]],1,10)}for(let y=0;y<3;y++)Z(ue,[Vn,Ri,9016714][y],14.386,.448+y*.019,2.889,.337,.018,.228,.002);for(let[y,R,D,N]of[[7.862,2.822,w,2.036],[11.74,2.736,-w,3.728],[12.284,6.541,w,4.891],[12.284,8.337,w,4.891]])K(y,R,D,()=>{Z(Zt,ne,0,N,-.021,.113,.087,.117,.009);for(let U of[-1,1])Z(gn,Lt,0,N+U*.05,-.046,.081,.012,.074),lt(0,N+U*.14,-.082,.724,.78,1.21)});Z(ee,Vi,17.306,1.392,1.646,.271,2.77,.098),Z(ee,Vi,17.308,1.392,7.347,.272,2.77,.087),Z(Bt,Ai,17.36,2.68,4.5,.253,.083,5.595);function As(y,R,D,N,U){let H=Math.floor(N/.034);for(let G=0;G<H;G++)Z(Bt,12630185,y,U+G*.034,R,D,.023,.026);for(let G of[-1,1])Z(Bt,Vn,y+G*D*.36,U+N/2,R-.008,.008,N,.009)}As(9.37,8.48,.589,.636,1.661),Ci(1),Z(ee,9273728,13.918,1.397,.332,.936,2.786,.038,0,.169),Z(ee,9273728,12.402,1.397,.332,.896,2.786,.038,0,.169),Z(ee,9273728,13.15,2.366,.332,.6,.848,.038,0,.159),Z(ee,9273728,13.15,.383,.332,.6,.758,.038,0,.154),Z(ee,8484469,13.848,1.391,4.454,1.091,2.773,.052,0,.16),As(6.775,.275,.258,1.062,.824),yield,Ci(0);function be(y,R,D){return D?y<4.48&&R>4.17?R>8.15?6:7:R<4.16&&y<7.75?y<6.27?8:9:R>5.68&&y<8?10:R>6.24&&y<12.12?y<9.4?11:12:y>11.86&&R<4.55?y<14.475?13:14:y>12.12?15:5:y>17.4?1:R>5.82&&y>7.8&&y<12.36?y<10.425?2:3:y<7.69?4:5}for(let y=0;y<20;y++){let[R,D]=Fe(y-.235,1.425);lt(R,Ae*(y+1)-.089,D,.528,1.45,1.35);let[N,U]=Fe(y+.5,1.418);tt(N,U,.365,.368,.27,Ae*(y+1)-.27,!1,.356)}for(let[y,R]of[[9.02,2.85],[11.48,5.35],[12.914,4.11],[15.973,2.584],[6.389,4.62],[3.728,6.148],[4.576,2.747],[18.407,5.79]])lt(y,2.442,R,3.66,1.35,.56);for(let y of Y)y.push(be(y[0],y[2],y[1]>2.95));for(let y of J)y.push(be(y[0]+y[4]*.22,y[1]+y[5]*.22,y[6]),be(y[0]-y[4]*.22,y[1]-y[5]*.22,y[6]));let Ne=21,Re=11,vn=Array.from({length:Ne*Re*2},()=>({boxes:[],lamps:[],sky:[]}));yield;for(let y=0;y<vn.length;y++){let R=y%Ne+.5,D=x(y/Ne)%Re+.5,N=vn[y],U=y>=Ne*Re?1:0,H=(G,j)=>U?j>2.64:G<3.11;for(let G of P)H(G[4],G[5])&&R>G[0]-1.16&&R<G[2]+1.16&&D>G[1]-1.16&&D<G[3]+1.16&&N.boxes.push(G);for(let G of Y)H(G[1],G[1]+.31)&&p(R-G[0])<G[3]+.6&&p(D-G[2])<G[3]+.6&&N.lamps.push(G);for(let G of J)p(R-G[0])<G[2]+5&&p(D-G[1])<G[3]+5&&N.sky.push(G);y%85===0&&(yield)}for(let y of z){if(!y.p.length)continue;let R=new Float32Array(y.p.length),D=new Float32Array(y.p.length);if(!i||y===Le||y===Dn||y===un||y===gn||y===Tt)for(let vt=0;vt<y.p.length;vt+=3){vt%12288===0&&(yield);let kt=y.p[vt],ae=y.p[vt+1],le=ae>2.94?1:0,te=le*c,ge=ae-te,He=-y.p[vt+2],dn=y.n[vt],Qe=y.n[vt+1],Ke=-y.n[vt+2],Ds=vn[le*Ne*Re+m(x(He),0,Re-1)*Ne+m(x(kt),0,Ne-1)],Mi=be(kt+dn*.046,He+Ke*.046,le),ii=1,_s=(Mi===1?.461:Mi===5||Mi===4?.26:.181)+.04*Qe,Fi=.218+.038*Qe,Gi=.077;Qe>-.9&&(ii*=1-.36*m(1-ge*4)*(1-p(Qe))),Qe<.9&&(ii*=1-.24*m(1-(2.8-ge)*3)*(1-p(Qe)));for(let me of Ds.boxes){let oi=m(kt,me[0],me[2])-kt,Jn=m(He,me[1],me[3])-He,Yi=m(ae,me[4],me[5])-ae;if(Qe>.9&&ge<.042&&me[4]-te<.8&&me[5]-te<2.71&&me[4]>te-.3){let Th=.025+.15*v(0,me[4]-te),Wl=oi*oi+Jn*Jn;ii*=1-(me[5]-me[4]>.6?.51:.415)*me[6]/((1+Wl/Th)*(1+1.45*v(0,me[4]-te)))}let Js=oi*oi+Yi*Yi+Jn*Jn;if(Js>.36||Js<1e-6||Qe>.9&&ge<.04&&Yi<=.01&&me[5]-te<2.71)continue;let ea=oi*dn+Yi*Qe+Jn*Ke;if(ea<-.001)continue;let Ra=u(Js);ii*=1-me[6]*g(.88,(.58+.29*ea/Ra)*(1-Ra/.6)/(1+Ra*4.7))}ii=m(ii,.142,1);let js=0;for(let me of Ds.sky){if(me[9]!==Mi&&me[10]!==Mi)continue;let oi=m(kt,me[0]-me[2],me[0]+me[2])-kt,Jn=m(He,me[1]-me[3],me[1]+me[3])-He,Yi=me[6]+(me[7]+me[8])*.5-ae,Js=u(.27+oi*oi+Jn*Jn+Yi*Yi);js=v(js,m(1-u(oi*oi+Jn*Jn)/5.4)),_s+=v(0,1-Js/4.73)*(.267+.658*v(0,(oi*dn+Yi*Qe+Jn*Ke)/Js))}for(let me of Ds.lamps){let oi=me[0]-kt,Jn=me[1]-ae,Yi=me[2]-He,Js=me[3],ea=oi*oi+Jn*Jn+Yi*Yi;if(Mi!==me[7]||ea>=Js*Js)continue;if(Qe<-.94&&ge>2.35&&Jn<0&&Jn>-.31&&ea<1.25){let zf=v(0,u(oi*oi+Yi*Yi)-(me[6]===2?.05:.153)),Hf=(me[6]===2?.42:1.19)*m((1.25-ea)*1.34)/(1+zf*zf*39);Fi+=Hf,Gi+=Hf*.5}let Ra=u(ea+.006),Th=v(0,(oi*dn+Jn*Qe+Yi*Ke)/Ra),Wl=me[4]*v(0,1-Ra/Js)**2*(.39+Th*1.21)*(me[3]>3&&Jn<0?.24:1);Fi+=Wl,Gi+=me[5]*Wl}if(y===Jt&&Qe<-.99&&p(ge-2.8)<.01?(ii*=(.41+.34*js)*(Mi===5&&!le&&kt>12?.76:Mi===13?.72:Mi===14?.65:1),Fi*=.75):p(Qe)<.05&&(y===Jt||y===ee||y===Ge)&&(ii*=.69+.31*js),y===Jt&&!le&&kt>16.06&&kt<17.2&&He<1.64&&ge>1.04&&ge<2.799&&(ii*=.89+.19*ut(7*(kt+He),4*ge)+.14*ut(15*(kt+He),11*ge)),y===Ge&&Qe>.99&&p(ge)<.01&&Mi===4&&(ii*=1.19),y===ue&&(ii*=.62+.38*m(.5+Qe*.82),Qe<0&&(Fi*=1+Qe*.42)),y===Ce){let me=y.uv[vt/3*2+1]/.11;Fi+=me*me*1.26,Gi+=me*me*2.33}if(y===gn&&(Fi=11,Gi=2.2,ii=1),y===Tt&&(Fi=1.66+.847*p(dn),Gi=.75,ii=1),!globalThis.__HAM)for(let me=0;me<3;me++)y.c[vt+me]*=ii;R[vt]=_s*.98,R[vt+1]=_s*.992,R[vt+2]=_s*1.035,D[vt]=Fi+.224*Gi,D[vt+1]=Fi-.053*Gi,D[vt+2]=Fi-.367*Gi}yield;let U=new si,H=new Float32Array(y.p);for(let[vt,kt]of[["position",H],["normal",y.n],["uv",y.uv],["color",y.c],["daylight",R],["electric",D]])U.setAttribute(vt,xs(kt,vt==="uv"?2:3));let G=H,j=y.idx,ot=(vt,kt)=>G[vt]===G[kt]&&G[vt+1]===G[kt+1]&&G[vt+2]===G[kt+2],ht=0;for(let vt=0;vt<j.length;vt+=3){let kt=j[vt],ae=j[vt+1],le=j[vt+2];ot(kt*3,ae*3)||ot(ae*3,le*3)||ot(kt*3,le*3)||(j[ht++]=kt,j[ht++]=ae,j[ht++]=le)}j.length=ht,ht>9e4&&(yield),U.setIndex(j);let xt=new Mn(U,y.m);if(y===un){let vt=new Float32Array(H.length);for(let[kt,ae,le,te]of Ue)vt.set([ae,le,te],3*kt);U.setAttribute("mirrorFace",new ci(vt,3))}xt.name=y.m.name,xt.castShadow=!y.m.transparent&&y!==gn,xt.receiveShadow=!0,y.m.transparent&&(y.m.forceSinglePass=!0,xt.renderOrder=y===rt?3:y===Le?1:2),s.add(xt),yield,y.p=y.n=y.c=y.uv=y.idx=null}return s.userData={engel:r,engelUst:a,merdiven:o,odalar:l,isik(y=0){X.value=m(Number(y)||0)}},s.userData.ayna=ey(s,s.getObjectByName("Ayna"),n,c),s}function ey(n,t,e,i){let s=[[8.3,10.35,5.95,8.45,0,9.17,7.17],[11.95,14.4,.31,4.49,i,13.15,2.4],[8.05,9.35,6.3,9.4,i,8.67,7.58],[6.35,7.6,.31,4.1,i,6.92,2.09],[1.6,7.55,.95,8.45,0,4.96,4.48]],r=s.map(([,,,,M,m,A])=>new it(m,M+1.57,-A)),a={value:null},o={value:null},l={value:0},c={value:1},h=t.material,d=h.onBeforeCompile;h.customProgramCacheKey=()=>"ic-oda-aynalari",h.onBeforeCompile=M=>{d(M),Object.assign(M.uniforms,{mirrorPlus:a,mirrorMinus:o,mirrorReady:l,mirrorZoom:c,probe:{value:r},roomLo:{value:s.map(([m,,,A,F])=>new it(m,F,-A))},roomHi:{value:s.map(([,m,A,,F])=>new it(m,F+2.8,-A))}}),M.vertexShader=`attribute vec3 mirrorFace; varying vec3 vMirror;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMirror=mirrorFace;`),M.fragmentShader=`
      varying vec3 vMirror;
      uniform sampler2D mirrorPlus, mirrorMinus;
      uniform float mirrorReady, mirrorZoom;
      uniform vec3 probe[5], roomLo[5], roomHi[5];

      // Kamera sağ/yukarı eksenleri. Bir piksellik taşma komşu hücreden renk almayı önler.
      vec3 readRoom(int i, vec3 d){
        vec3 a=abs(d);
        vec2 xy;
        float axis, side;
        if(a.x>=max(a.y,a.z)){
          axis=0.; side=d.x; xy=vec2(sign(side)*d.z,d.y);
        }else if(a.y>=a.z){
          axis=1.; side=d.y; xy=vec2(-d.x,-sign(side)*d.z);
        }else{
          axis=2.; side=d.z; xy=vec2(-sign(side)*d.x,d.y);
        }
        vec2 st=(vec2(float(i),axis)+.5+.5*mirrorZoom*xy/abs(side))/vec2(5.,3.);
        return side>0.?texture2D(mirrorPlus,st).rgb:texture2D(mirrorMinus,st).rgb;
      }
    `+M.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      int room=int(vMirror.x+.5)-1;
      if(room>=0 && float(room)<mirrorReady){
        // Bütün ayna önleri yerel ±X'e bakıyor. Işını kutunun çıkışına kadar uzat.
        vec3 ray=reflect(-localEye,vec3(1.,0.,0.));
        vec3 wall=mix(roomLo[room],roomHi[room],step(vec3(0.),ray));
        vec3 t=abs(wall-localPos)/max(abs(ray),vec3(1e-6));
        vec3 hit=localPos+ray*min(t.x,min(t.y,t.z));
        vec3 rgb=readRoom(room,hit-probe[room]);
        vec2 edge=1.-abs(vMirror.yz);
        float bevel=1.-smoothstep(0.,.012,min(edge.x,edge.y*1.8));
        rgb*=room==4?vec3(.48,.52,.56):vec3(.90);
        // Ekrandaki ton eşlenmiş renk doğrudan yazılır.
        gl_FragColor=vec4(mix(rgb,vec3(.81,.84,.85),.32*bevel),1.);
        return;
      }
    `)};let f=new hi(90,1,.025,50),p=new bn,g=new bn,v=new ye,x=new ye,u=new it,S,T=0;function b(){S?.dispose(),a.value?.dispose(),o.value?.dispose(),T=0,l.value=0}h.addEventListener("dispose",b);function w(M){let m=new to(s.length*T,3*T);return m.magFilter=m.minFilter=Un,M.initTexture(m),m}return(M,m,A)=>{if(A<0||A>=s.length*6||M.getRenderTarget())return!1;M.getDrawingBufferSize(v);let F=Math.min(e?192:384,v.x,v.y);if(F<4||(A===0&&(l.value=0,T!==F&&(b(),T=F,S=new to(T,T),a.value=w(M),o.value=w(M),f.zoom=c.value=(T-2)/T,f.updateProjectionMatrix())),!T||F<T))return!1;let C=Math.floor(A/6),q=Math.floor(A%6/2),X=A%2?-1:1;n.updateWorldMatrix(!0,!1),f.position.copy(r[C]).applyMatrix4(n.matrixWorld),u.set(0,0,0).setComponent(q,X).transformDirection(n.matrixWorld),f.up.set(0,q===1?0:1,q===1?-X:0).transformDirection(n.matrixWorld),f.lookAt(u.add(f.position));let z=T/M.getPixelRatio(),W=t.visible,st=M.getScissorTest(),{autoClear:Q,clippingPlanes:$,shadowMap:ut}=M,{autoUpdate:mt,needsUpdate:yt}=ut;M.getViewport(p),M.getScissor(g);try{t.visible=!1,M.autoClear=!0,M.clippingPlanes=[],ut.autoUpdate=ut.needsUpdate=!1,M.setViewport(0,0,z,z),M.setScissor(0,0,z,z),M.setScissorTest(!0),M.render(m,f),M.copyFramebufferToTexture(S),M.copyTextureToTexture(S,X>0?a.value:o.value,null,x.set(C*T,q*T)),A%6===5&&(l.value=C+1)}finally{t.visible=W,M.setViewport(p),M.setScissor(g),M.setScissorTest(st),M.autoClear=Q,M.clippingPlanes=$,ut.autoUpdate=mt,ut.needsUpdate=yt}return A+1<s.length*6}}function ai(n,t,e,i,s,r=!1){let a=Math.abs(r?e:i),o=Math.abs(r?i:e),l=(g,v,x)=>[n+Math.sign(e)*(r?g:v),t+Math.sign(i)*(r?v:g),x],c=s===2?a:(a-.17)/(s-2),h=[0],d=s/2,f=d%2?d:d+1;for(let g=1;g<s;g++)h.push(h[g-1]+(g===f?.17:c));let p=[[],[]];for(let g=0;g<2;g++){let v=0,x=s-1;for(let u=0;u<d;u++){let S=u%2===0,T=S?v+g:x-g,b=(S?u:u-1)+g,w=.17,M=b*w,m=S?o-M:M;u===d-1?p[g].push(l(h[T],S?o-u*w:(u-1)*w,.085)):(p[g].push(l(h[T],m)),S?v+=2:x-=2,p[g].push(l(h[S?x-g:v+g],m)))}}return{legs:p,ports:[l(0,0),l(h[1],0)]}}var df=.04025,El=n=>6.751+n*df,ny={dx:8.96,mid:7.6,start:6,x:10.94},sh={dx:8,mid:8.46,start:4,x:10.93-2*df};function iy(n){let t=[];function e(h,d,f,p=!1){let g=([S,T],b)=>{let w=2*t.length+b,M=El(n.start+w)+n.mid-El(16.5),m=n.x+w*df;return[[n.dx+1.79,M],...f(m,b,S,T,M,w)]},v=+p,x=1-v,u=[...g(d.ports[v],0),...d.legs[v],...d.legs[x].slice().reverse(),...g(d.ports[x],1).reverse()];t.push({name:h,points:u.map(([S,T,b])=>[+S.toFixed(6),+T.toFixed(6),b??.085])})}function i(h,d,f){return[h,d,.085+f*.028]}function s(h,d,f=.05){return(p,g,v,x,u,S)=>[i(p,u,S),[p,h-g*f],...d(g,v,x,h-g*f)]}function r(h,d,f=.05){return(p,g,v,x,u,S)=>[i(p,u,S),[p,h+g*f],...d(g,v,x,h+g*f)]}if(n===sh)return e("Çamaşır",ai(10.53,7.48,-.94,-.9,6),(h,d,f,p,g,v)=>[i(10.64+d*.17,g,v),[10.64+d*.17,p]]),e("Ortak banyo",ai(8.2,6.79,.97,2.46,6,!0),s(6.01,(h,d,f,p)=>[[9.1-h*.17,p],[9.1-h*.17,6.68-h*.17],[d,6.68-h*.17]],.18),!0),e("Çocuk 2",ai(4.71,6.23,3.06,3.03,18,!0),s(5.51,(h,d,f,p)=>[[7.51-h*.17,p],[7.51-h*.17,6.12-h*.17],[d,6.12-h*.17]]),!0),e("Çocuk 1 banyo",ai(3.72,8.33,-2.21,.91,6),s(5.36,(h,d,f,p)=>[[4.04-h*.17,p],[4.04-h*.17,f]]),!0),e("Çocuk 1",ai(1.11,4.73,2.56,3.21,16,!0),s(5.26,(h,d,f,p)=>[[4.13+h*.17,p],[4.13+h*.17,4.62-h*.17],[d,4.62-h*.17]]),!0),e("Çocuk 3",ai(2.6,3.68,3.04,-3.21,18,!0),s(5.16,(h,d,f,p)=>[[5.26+h*.17,p],[5.26+h*.17,3.97-h*.17],[d,3.97-h*.17]])),e("Çocuk 3 banyo",ai(7.45,.74,-.54,3.2,4,!0),s(5.06,(h,d,f,p)=>[[5.81+h*.17,p],[5.81+h*.17,2.54+h*.17],[6.46+h*.17,2.54+h*.17],[6.46+h*.17,.46+h*.17],[d,.46+h*.17]])),e("Üst hol",ai(10.65,4.95,-4.42,-.54,4),(h,d,f,p,g,v)=>[i(h,g,v),[h,p]]),e("Ebeveyn banyo",ai(12.11,.77,1.71,3.55,10,!0),r(5.05,(h,d,f,p)=>[[15.33+h*.17,p],[15.33+h*.17,2.28-h*.17],[14.11+h*.17,2.28-h*.17],[14.11+h*.17,.63-h*.17],[d,.63-h*.17]]),!0),e("Giyinme",ai(15.66,4.3,2.49,-3.14,14,!0),r(5.17,(h,d,f,p)=>[[d,p]])),e("Yatak 1",ai(12.79,5.41,4.25,1.37,8),(h,d,f,p,g,v)=>[i(h,g,v),[h,p]]),e("Yatak 2",ai(12.78,6.94,4.26,1.88,12),r(5.7,(h,d,f,p)=>[[12.55-h*.17,p],[12.55-h*.17,f]],.17)),t;e("WC",ai(8.44,6.41,1.7,1.9,10,!0),s(5.69,(h,d,f,p)=>[[9.74-h*.18,p],[9.74-h*.18,6.3-h*.18],[d,6.3-h*.18]],.18),!0);let a=(h,d,f,p)=>[[h-d*.18,p],[h-d*.18,f]];e("Salon 1",ai(7.06,6.59,-5.3,1.73,10),s(5.44,(h,d,f,p)=>a(7.41,h,f,p)),!0),e("Salon 2",ai(6.69,6.27,-4.93,-1.77,10),s(5.34,(h,d,f,p)=>a(7.04,h,f,p))),e("Yemek",ai(7.05,4.05,-4.45,-2.94,18),s(5.24,(h,d,f,p)=>a(7.39,1-h,f,p)));let o=[[8.04,5.12],[8.04,4.36],[8.22,4.36],[8.22,4.92],[8.4,4.92],[8.4,4.36],[8.58,4.36],[8.58,4.92],[11.1,4.92],[11.1,4.72],[8.76,4.72],[8.76,4.52],[11.1,4.52],[11.1,4.32],[8.76,4.32],[8.76,3.8],[8,3.8],[8,1.07],[9.9,1.07],[9.9,1.25],[8.175,1.25],[8.175,3.62],[8.35,3.62],[8.35,1.43],[9.9,1.43],[9.9,1.61],[8.525,1.61],[8.525,3.62],[8.7,3.62],[8.7,1.79,.44],[9.46,1.79],[9.46,1.96],[8.875,1.96,.4],[8.875,4.13,.96]],l=[[12.08,4.58],[12.08,1.08],[11.91,1.08],[11.91,4.4],[11.74,4.4],[11.74,1.95],[11.57,1.95],[11.57,4.4],[11.4,4.4],[11.4,2.27],[11.23,2.27],[11.23,4.13,.96]];e("Antre",{ports:[o[0],l[0]],legs:[o,l]},(h,d,f,p,g,v)=>[i(h,g,v),[h,p]]);let c=(h,d,f,p)=>[[h+d*.055,p],[h+d*.055,f]];return e("Oturma",ai(12.55,4.12,4.49,-3.01,18),r(4.77,(h,d,f,p)=>c(12.15,h,f,p),.18),!0),e("Veranda 1",ai(17.74,4.28,1.89,-3.09,12,!0),r(5.01,(h,d,f,p)=>[...c(12.32,h,4.31+h*.05,p),[d,4.31+h*.05]])),e("Veranda 2",ai(17.74,4.55,1.89,3.71,12,!0),r(5.11,(h,d,f,p)=>[...c(12.47,h,4.41+h*.05,p),[d,4.41+h*.05]]),!0),e("Mutfak",ai(12.84,4.51,4.2,3.17,18),r(5.21,(h,d,f,p)=>c(12.63,h,f,p))),e("Kiler",ai(11.72,7.7,.17,-1.58,2,!0),(h,d,f,p,g,v)=>[i(f,g,v)]),t}function sy(n){let t=[];function e(r,a,o,l,c,h,d=1){for(let[f,p]of h?[[o,h-d/2],[h+d/2,l]]:[[o,l]])t.push(r?[a-c/2,f,a+c/2,p]:[f,a-c/2,p,a+c/2])}let i=(...r)=>e(!1,...r),s=(...r)=>e(!0,...r);return n===sh?(i(.195,2.22,7.73,.23),i(.895,7.73,11.82,.23),i(.195,11.82,17.43,.23),s(.835,4.31,9.4,.23),i(4.195,.72,2.45,.23),s(2.335,.31,4.08,.23),i(9.515,.72,12.18,.23),i(9.085,12.18,17.43,.23),s(17.315,4.61,8.97,.23),s(18.415,1.01,4.61,.23),i(.895,17.43,18.53,.23),s(17.315,.31,1.01,.23),i(8.15,.95,4.4,.1,3.62),s(4.475,4.22,9.4,.15,4.9),i(5.685,4.55,8,.13,7.15),s(8,5.75,9.4,.1),i(6.23,8.05,9.4,.14,8.69),s(9.4,6.3,9.4,.1),i(6.28,9.45,12.05,.14,11.38),s(12.125,4.61,9.51,.15,5.45),i(4.55,11.8,18.3,.12,15.8,1.2),s(14.475,.31,4.49,.15,2.44),s(11.875,.31,4.49,.15),s(7.675,.31,4.1,.15),i(4.18,2.45,7.75,.16,5.65),s(6.275,.31,4.1,.15,2.85),t):(i(.835,2.22,17.43,.23,8.4,1.4),s(2.335,.95,3.82,.23),i(3.935,1.37,2.45,.23),s(1.485,4.05,8.45,.23),i(8.565,1.37,17.43,.23),s(17.315,.95,8.45,.23,4.5,5.6),i(8.43,17.43,19.94,.14),s(7.675,.95,4.3,.25),i(4.1,7.8,8.6,.3),s(8.08,5.95,8.45,.44),i(5.875,7.86,10.425,.15,9.43),s(10.425,5.95,8.45,.15),i(5.875,10.425,12.4,.15,11.34),s(12.3,5.95,8.45,.2),s(7.705,5.8,8.45,.31),t)}function ry(n){return n===sh?[[.72,4.08,2.22,9.63],[2.22,.08,7.75,9.63],[7.75,.78,11.8,1],[7.75,3.75,11.8,9.63],[11.8,.08,12.18,9.63],[12.18,.08,17.43,9.2],[17.43,.78,18.53,4.61]]:[[2.22,.72,17.43,8.68],[1.37,3.82,2.22,8.68],[17.43,.94,19.95,8.5]]}function ay(n,t){let e=n.points,i=[],s=0;function r(a,o,l){let c=i.at(-1);if(c){let h=Math.hypot(a-c.x,o-c.v);if(h<1e-6)return;s+=h}i.push({x:a,v:o,L:s,i:l})}r(...e[0],0);for(let a=1;a<e.length-1;a++){let[o,l,c=.08]=e[a],h=e[a-1],d=e[a+1],f=Math.sign(h[0]-o),p=Math.sign(h[1]-l),g=Math.sign(d[0]-o),v=Math.sign(d[1]-l),x=a===1||a===e.length-2?10:t;for(let u=0;u<=x;u++){let S=u*Math.PI/(2*x),T=c*(1-Math.sin(S)),b=c*(1-Math.cos(S));r(o+f*T+g*b,l+p*T+v*b,a)}}return r(...e.at(-1),e.length-1),i}var Tp=`
uniform vec3 water;
vec3 heat(vec3 route,float lag) {
  float u=route.x/max(.01,route.y);
  float behind=(water.x-u)*route.y-lag*(1.-smoothstep(.94,1.,water.x));
  float wet=smoothstep(-.32,.10,behind)*smoothstep(0.,.009,water.x);
  float front=exp(-abs(behind)*1.37)*(1.-smoothstep(.98,1.,water.x));
  float d=mod(water.y*1.27-route.x+route.z+2.,12.)-2.;
  float wave=exp(-max(-d*2.65,d*.63));
  // On the floor a crisp crest is cut into rectangles where neighbouring runs meet: use a broad, weak swell there.
  float s=mod(water.y*1.27-route.x+route.z+6.,12.)-6.;
  wave=lag>.3?.2*exp(-s*s*.12):wave;
  float crest=max(front,wave*.96*wet)*smoothstep(0.,.015,water.x);
  vec3 cold=vec3(.002,.018,.205);
  vec3 hot=mix(vec3(1.65,.009,.003),vec3(1.19,.003,.14),smoothstep(.04,.39,u));
  hot=mix(hot,vec3(.275,.002,.99),smoothstep(.31,.59,u));
  hot=mix(hot,vec3(.008,.070,1.14),smoothstep(.52,.87,u));
  hot+=vec3(.58,.069,0.)*(1.-smoothstep(0.,.073,u));
  vec3 tone=mix(cold,hot*.52,wet);
  vec3 peak=mix(vec3(1.79,.21,.009),vec3(.46,.034,.98),smoothstep(.38,.77,u));
  return tone*(1.+crest*2.)+peak*crest*crest+front*vec3(2.1,.224,.008)*wet;
}
`,oy=`
uniform sampler2D field;
uniform vec2 scaleMap;
vec3 sampleHeat(vec2 p) {
  vec4 rec=texture2D(field,p*scaleMap);
  float r=rec.a;
  return heat(rec.rgb*vec3(100.,100.,12.),.85+2.6*r)*exp(-r*r*2.7)*(1.-smoothstep(.73,1.,r));
}
float seam(vec2 p, float width) {
  vec2 fw=max(fwidth(p),vec2(.00001));
  vec2 f=abs(fract(p+.5)-.5);
  vec2 s=(1.-smoothstep(vec2(0.),fw*.65+width,f))*min(vec2(1.),width*2./fw);
  return max(s.x,s.y);
}
// Quadratic B-spline reconstruction on a fixed lattice. Mixing the
// illuminated samples keeps neighbouring hot/cold lengths independent.
vec3 spread(vec2 p) {
  const float cell=.067;
  vec2 index=floor(p/cell+.5), t=p/cell-index;
  vec2 a=.5*(.5-t)*(.5-t), b=.75-t*t, c=.5*(.5+t)*(.5+t);
  vec2 q=index*cell, x=vec2(cell,0.), y=x.yx;
  return a.y*(a.x*sampleHeat(q-x-y)+b.x*sampleHeat(q-y)+c.x*sampleHeat(q+x-y))
        +b.y*(a.x*sampleHeat(q-x)+b.x*sampleHeat(q)+c.x*sampleHeat(q+x))
        +c.y*(a.x*sampleHeat(q-x+y)+b.x*sampleHeat(q+y)+c.x*sampleHeat(q+x+y));
}
`;function ly(n){let e=new Float32Array(65536),i=328;for(let r=4;r<=256;r*=2){let a=new Float32Array(r*r);for(let o=0;o<a.length;o++)i=1664525*i+1013904223>>>0,a[o]=(i/4294967296-.5)*(.14+r/1550);for(let o=0;o<256;o++){let l=o*r/256,c=Math.floor(l),h=c*r,d=(c+1)%r*r,f=l-c;for(let p=0;p<256;p++){let g=p*r/256,v=Math.floor(g),x=(v+1)%r,u=g-v;e[o*256+p]+=(1-f)*((1-u)*a[h+v]+u*a[h+x])+f*((1-u)*a[d+v]+u*a[d+x])}}}let s=new Wi(Uint8Array.from(e,r=>Math.min(255,Math.max(0,128+r*255))),256,256,lo);return s.generateMipmaps=!0,s.wrapS=s.wrapT=Es,s.minFilter=us,s.magFilter=Un,s.anisotropy=Math.min(4,n?.capabilities?.getMaxAnisotropy?.()||1),s.needsUpdate=!0,s}function ff(n,t){let e=n==="pex",i=n==="mat",s=new ji({color:e?14041892:i?6053225:16777215,vertexColors:!e&&!i,roughness:e?.34:i?.57:.74,metalness:i?.41:0});return e||(s.bumpMap=t.relief.value,s.bumpScale=i?.0017:.0012),s.customProgramCacheKey=()=>"boru-v1-"+n,s.onBeforeCompile=r=>{Object.assign(r.uniforms,t);let a=`varying vec3 localP; varying vec3 info;
`;r.vertexShader=`attribute vec3 data;
`+a+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localP=position; info=data;`),n==="base"&&(r.vertexShader=r.vertexShader.replace("info=data;",`
      info=data;
      if(data.y<0.){
        float d=length((modelViewMatrix*vec4(position,1.)).xyz);
        vec3 anchor=vec3(data.x,-.053,data.z);
        transformed=mix(transformed,anchor,.75*smoothstep(5.,16.,d));
        info=vec3(.08,.5,.89);
      }`)),r.fragmentShader=`uniform sampler2D relief;
`+a+Tp+(i?oy:"")+r.fragmentShader,!e&&!i&&(r.fragmentShader=r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=info.y;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=info.x;`));let o=e?`
      float facing=abs(dot(normal,normalize(vViewPosition)));
      outgoingLight=mix(outgoingLight,heat(info,0.)*(.34+1.04*facing*facing)+outgoingLight*.045,water.z);
    `:i?`
      vec2 p=vec2(localP.x,-localP.z);
      vec2 tile=p/vec2(.6,1.2);
      float joint=seam(tile,.004);
      float line=seam(p*10.,.012);
      float ao=texture2D(field,p*scaleMap).a;
      float shade=.49+.51*smoothstep(.015,.22,ao);
      vec2 f=abs(fract(p*10.+.5)-.5);
      float tick=(1.-smoothstep(.08,.16,max(f.x,f.y)))*seam(p*10.,.025);
      float grain=texture2D(relief,p*.8).r-.5;
      float panel=fract(dot(floor(tile),vec2(.371,.59)));
      outgoingLight*=shade*(.94+.14*panel+.48*line+.64*tick+.52*grain-.69*joint)*(1.-.88*water.z);
      outgoingLight+=spread(p)*water.z*(.197-.043*joint);
    `:`
      outgoingLight*=info.z*(1.-.88*water.z);
      if(localP.y<-.004 && info.y>.64) {
        float grain=texture2D(relief,localP.xz*1.55).r-.5;
        outgoingLight*=(1.+.68*grain);
      }
      // Reflected light inside the shallow enamel cabinet.
      if (localP.x<1.88 && localP.x>1.54 && localP.y>-.003) {
        float f=smoothstep(.0,.09,water.x);
        float nearFeed=exp(-5.5*abs(localP.y-.43));
        vec3 tint=mix(vec3(.004,.018,.15),vec3(.29,.011,.009),f);
        outgoingLight+=water.z*(tint*nearFeed+vec3(.012,.004,.077)*exp(-6.*abs(localP.y-.16)))
                      *(.19+diffuseColor.rgb+.65*info.x);
      }
    `;r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",o+`
#include <opaque_fragment>`)},s}function cy(n){return new Ei({uniforms:n,transparent:!0,depthWrite:!1,blending:hl,side:On,forceSinglePass:!0,vertexShader:`
      uniform vec3 water;
      attribute vec3 data; attribute float across;
      varying vec3 info; varying float edge;
      void main() {
        info=data; edge=across;
        vec3 p=position;
        if(across>1.5) p.y+=.007*sin(1.25*water.y-data.x+data.z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:Tp+`
      varying vec3 info; varying float edge;
      void main() {
        bool haze=edge>1.5;
        float a=haze?edge-3.:edge;
        float h=exp(-a*a*(haze?2.2:4.8))*(1.-smoothstep(.74,1.,abs(a)));
        vec3 glow=heat(info,haze?.35:0.);
        float alpha=haze?.052*smoothstep(.16,.92,glow.r):.25;
        gl_FragColor=vec4(pow(glow,vec3(.63)),alpha*h*water.z);
      }`})}function uy(n,t,e){let i=t?46:68,s=Math.ceil(i*19.95),r=Math.ceil(i*9.7),a=new Uint8Array(s*r*4),o=new Float32Array(s*r);o.fill(.24*.24);for(let c=3;c<a.length;c+=4)a[c]=255;for(let{path:c,length:h,phase:d}of n)for(let f=1;f<c.length;f++){let p=c[f-1],g=c[f];if(p.y>-.04||g.y>-.04)continue;let v=g.x-p.x,x=g.v-p.v,u=1/(v*v+x*x),S=Math.max(0,Math.floor((Math.min(p.x,g.x)-.24)*i)),T=Math.min(s,Math.ceil((Math.max(p.x,g.x)+.24)*i)),b=Math.max(0,Math.floor((Math.min(p.v,g.v)-.24)*i)),w=Math.min(r,Math.ceil((Math.max(p.v,g.v)+.24)*i));for(let M=b;M<w;M++){let m=(M+.5)/i-p.v;for(let A=S;A<T;A++){let F=(A+.5)/i-p.x,C=Math.max(0,Math.min(1,(F*v+m*x)*u)),q=(F-C*v)**2+(m-C*x)**2,X=M*s+A;q>=o[X]||(o[X]=q,a[4*X]=Math.round((p.L+C*(g.L-p.L))*2.55),a[4*X+1]=Math.round(h*2.55),a[4*X+2]=Math.round(d*21.25),a[4*X+3]=Math.round(Math.sqrt(q)*1062.5))}}}for(let[c,h,d,f]of e)for(let p=Math.max(0,Math.floor((h-.018)*i));p<Math.min(r,(f+.018)*i);p++)for(let g=Math.max(0,Math.floor((c-.018)*i));g<Math.min(s,(d+.018)*i);g++)a[4*(p*s+g)+3]=255;let l=new Wi(a,s,r);return l.needsUpdate=!0,l}function nh(n,t,e=!0){let i=[],s=[],r=[],a=[],o=[],l=[],c=[];function h(v,x,u,S,T,b,w,M,m){i.push(v,x,u),s.push(S,T,b),a.push(w,M,m)}function d(v,x,u,S){l.push(v,x,S,x,u,S)}function f(v,x,u,S,T,b,w=0,M=.74){let m=i.length/3;for(let A of[v,x,u,S])h(...A,...T,w,M,A[1]<-.06?.72:1),b&&r.push(b.r,b.g,b.b);d(m,m+1,m+2,m+3)}function p(v,x,u,S,T,b,w,M=0,m=.68){let A=v-S/2,F=v+S/2,C=x-T/2,q=x+T/2,X=-u-b/2,z=-u+b/2,W=new Pe(w),st=[A,C,X],Q=[F,C,X],$=[F,C,z],ut=[A,C,z],mt=[A,q,X],yt=[F,q,X],Rt=[F,q,z],Gt=[A,q,z];f(st,Q,$,ut,[0,-1,0],W,M,m),f(Gt,Rt,yt,mt,[0,1,0],W,M,m),f(Q,st,mt,yt,[0,0,-1],W,M,m),f(ut,$,Rt,Gt,[0,0,1],W,M,m),f(st,ut,Gt,mt,[-1,0,0],W,M,m),f($,Q,yt,Rt,[1,0,0],W,M,m)}function g(){let v=new si;for(let[u,S]of Object.entries({position:i,normal:s,color:r,data:a,across:o}))S.length&&v.setAttribute(u,new Pn(S,u==="across"?1:3));if(t.bumpMap){for(let u=0;u<i.length;u+=3){let S=r.length?1.55:.8;c.push(S*(i[u]+i[u+1]*.61),S*(i[u+2]-i[u+1]*.86))}v.setAttribute("uv",new Pn(c,2))}v.setIndex(l);let x=new Mn(v,t);x.castShadow=e,x.receiveShadow=!0,n.add(x)}return{pos:i,col:r,data:a,vertex:h,face:f,box:p,quad:d,indices:l,finish:g,across:o}}function ih(n,t,e,i,s,r=n){let a=d=>Array.from(new Set(t.flatMap(f=>[f[d],f[d+2]]))).sort((f,p)=>f-p),o=a(0),l=a(1),c=new Pe(s),h=l.slice(1).map((d,f)=>o.slice(1).map((p,g)=>t.some(([v,x,u,S])=>o[g]>=v&&l[f]>=x&&p<=u&&d<=S)));for(let d=0;d<h.length;d++){let f=h[d],p=-l[d],g=-l[d+1];for(let v=0;v<f.length;v++)if(f[v]){let x=o[v],u=o[v+1],S=[x,e,g],T=[u,e,g],b=[u,e,p],w=[x,e,p],M=[x,i,g],m=[u,i,g],A=[u,i,p],F=[x,i,p];if(h[d+1]?.[v]||n.face(T,S,M,m,[0,0,-1],c),h[d-1]?.[v]||n.face(w,b,A,F,[0,0,1],c),f[v-1]||n.face(S,w,F,M,[-1,0,0],c),f[v+1]||n.face(b,T,m,A,[1,0,0],c),!f[v+1]){let C=v;for(;f[C-1];)C--;r.face([o[C],i,p],A,m,[o[C],i,g],[0,1,0],c),n.face([o[C],e,g],T,b,[o[C],e,p],[0,-1,0],c)}}}}var Ao=-.053;function hy(n,t,e,i){let s=ay(n,e?3:6);for(let o of s)o.y=Ao;function r(o,l,c){let h=[{x:l,v:o,y:c}];for(let d=0;d<=6;d++){let f=d*Math.PI/12;h.push({x:l+.085*(1-Math.cos(f)),v:o,y:Ao+.085*(1-Math.sin(f))})}return h}s[0].x=i+1.84,s[s.length-1].x=i+1.885,s.unshift(...r(s[0].v,i+1.69,.466)),s.push(...r(s.at(-1).v,i+1.766,.253).reverse());let a=0;for(let o=0;o<s.length;o++){let l=s[o],c=s[o-1];o&&(a+=Math.hypot(l.x-c.x,l.y-c.y,l.v-c.v)),l.L=a}return{path:s,phase:t*7.416%12,length:a}}function fy(n,t,{path:e,length:i,phase:s},r){let a=-1;for(let o=0;o<e.length;o++){let l=e[o],c=e[o-1]||l,h=e[o+1]||l,d=(u,S)=>new it(S.x-u.x,S.y-u.y,u.v-S.v).normalize(),f=d(c,l).add(d(l,h)).normalize(),p=Math.abs(f.y)>.9999?new it(0,0,o<e.length/2?1:-1):new it(-f.z,0,f.x).normalize(),g=p.clone().cross(f),v=n.pos.length/3;for(let u=0;u<r;u++){let S=u*2*Math.PI/r,T=Math.cos(S),b=Math.sin(S),w=T*g.x+b*p.x,M=T*g.y+b*p.y,m=T*g.z+b*p.z;n.vertex(l.x+.015*w,l.y+.015*M,-l.v+.015*m,w,M,m,l.L,i,s);let A=v+u,F=v+(u+1)%r;o&&n.quad(A-r,F-r,F,A)}if(l.y>Ao+1e-4)continue;let x=t.pos.length/3;for(let u of[-1,1])t.vertex(l.x+p.x*.079*u,l.y+.004,-l.v+p.z*.079*u,0,1,0,l.L,i,s),t.across.push(u);if(a!==-1&&t.quad(a,a+1,x+1,x),r>5){for(let u of[-1,1])t.vertex(l.x+p.x*.079*u,-.022,-l.v+p.z*.079*u,0,1,0,l.L,i,s),t.across.push(3+u);a!==-1&&t.quad(a+2,a+3,x+3,x+2)}a=x}}function dy(n,t,e){let i=new Pe(2368298),s=e?4:7;for(let r=1;r<t.length;r++){let a=t[r-1],o=t[r],l=o.L-a.L;if(l<.45||a.y!==Ao||o.y!==Ao)continue;let c=Math.ceil(l/(e?1.12:.85)),h=(o.x-a.x)/l,d=(a.v-o.v)/l;for(let f=0;f<c;f++){let p=(f+.5)/c,g=a.x+p*(o.x-a.x),v=-a.v+p*(a.v-o.v),x=n.data.length,u=(T,b,w)=>[g+h*T-d*b,Ao+w,v+d*T+h*b],S=(T,b,w)=>{let M=Math.PI*Math.max(0,Math.min(s,T))/s;return u(w*.0075,-b*Math.cos(M),T<0||T>s?-.016:b*Math.sin(M))};for(let T=-1;T<=s;T++){let b=Math.PI*Math.max(0,Math.min(s,T+.5))/s,w=S(T,.02,-1),M=S(T+1,.02,-1),m=S(T+1,.02,1),A=S(T,.02,1);n.face(w,M,m,A,[d*Math.cos(b),Math.sin(b),-h*Math.cos(b)],i,.12,.46);for(let F of[-1,1]){let C=S(T,.014,F),q=S(T+1,.014,F);F===1?n.face(A,m,q,C,[h,0,d],i):n.face(M,w,C,q,[-h,0,-d],i)}}for(let T=x;T<n.data.length;T+=3)n.data[T]=g,n.data[T+1]=-1,n.data[T+2]=v}}}function py(n,t){let{box:e,vertex:i,col:s,quad:r,pos:a,indices:o}=n,l=14605267,c=14394966,h=11776686,d=2631219,f=El(16.5);function p(g,v,x,u,S,T,b=.63,w=t?8:16,M="y"){let m=new Pe(T),A=a.length/3;function F(C,q,X){return M==="y"?[C,X,-q]:M==="z"?[C,q,X]:[X,C,q]}for(let C=0;C<w;C++){let q=2*Math.PI*C/w,X=Math.cos(q),z=Math.sin(q);for(let Q of[-1,1]){let $=F(u*X,u*z,Q*S*.5);for(let ut of[F(X,z,0),F(0,0,Q)])i(g+$[0],v+$[1],-x+$[2],...ut,b,.29,1),s.push(m.r,m.g,m.b)}let W=A+C*4,st=A+(C+1)%w*4;r(W,st,st+2,W+2),C>0&&C<w-1&&o.push(A+1,st+1,W+1,A+3,W+3,st+3)}}e(1.56,.34,f,.025,.804,1.588,9671319);for(let g of[-1,1]){e(1.714,.327,f+g*.783,.29,.78,.022,l),e(1.85,.327,f+g*.77,.025,.78,.038,l),e(1.607,.358,f+g*.484,.078,.455,.044,h,.62);for(let v of[.044,.703])p(1.866,v,f+g*.764,.008,.009,h,.71,8,"x"),e(1.8706,v,f+g*.764,7e-4,.0016,.009,d);if(!t)for(let v=0;v<7;v++)e(1.605+v*.033,.7444,f+g*.68,.016,.001,.119,4538952)}e(1.713,.731,f,.294,.026,1.59,l),e(1.852,.703,f,.022,.043,1.56,l),e(1.85,.043,f,.022,.075,1.56,l);for(let g of[!0,!1]){let v=g?1.69:1.766,x=g?.49:.28,u=g?12526103:2314132;p(v,x,f,.031,1.46,c,.75,16,"z");for(let S of[-1,1]){let T=f+S*.484;p(v,x,T,.036,.021,h,.61,12,"z"),e((1.62+v)/2,x,T,v-1.62,.039,.019,h,.63)}for(let S of[-1,1])p(v,x,f+S*.716,.043,.035,c,.71,6,"z"),p(v,x+.048,f+S*.711,.018,.068,h),p(v,x+.084,f+S*.711,.019,.017,u,.1);for(let S=0;S<17;S++){let T=El(2*S+(g?0:1));if(p(v,x-.04,T,.023,.034,c,.63,6),p(v,x-.061,T,.018,.011,h),p(v,x+.04,T,.024,.028,h,.69,6),t||p(v,x-.025,T,.024,.005,12421960,.77),g){if(p(v,x+.063,T,.021,.023,u,.12),p(v,x+.099,T,.014,.052,13484727,.35),p(v,x+.099+.006*Math.sin(S*1.71),T,.0146,.008,14955798,.12),!t)for(let b=0;b<6;b++)e(v+.0142,x+.08+b*.007,T,.0016,.0013,b%2?.007:.011,d);p(v,x+.13,T,.017,.012,d,.1)}else p(v,x+.061,T,.03,.018,d,.3),p(v,x+.097,T,.027,.061,l,.09),p(v,x+.131,T,.021,.008,u,.15),t||(p(v,x+.117,T,.028,.003,10526882,.24),p(v,x+.136,T,.01,.004,15328216,.13))}}}function pf({mobil:n=!1,renderer:t,tip:e="villa"}={}){let i=new bi,s=e==="villa-ust"?sh:ny,r=iy(s).map((g,v)=>hy(g,v,n,s.dx)),a=sy(s),o={relief:{value:ly(t)},water:{value:new it(0,0,0)},field:{value:uy(r,n,a)},scaleMap:{value:new ye(1/19.95,1/9.7)}},l=nh(i,ff("base",o)),c=nh(i,ff("mat",o),!1),h=nh(i,ff("pex",o)),d=nh(i,cy(o),!1),f=ry(s);ih(l,f,-.14,-.096,8683648),ih(l,f,-.0959,-.068,3420736,c),ih(l,a.map(([g,v,x,u])=>[g-.017,v-.017,x+.017,u+.017]),-.089,-.024,16183526),ih(l,a,-.091,-.005,10196630);let p=l.pos.length;py(l,n);for(let g=p;g<l.pos.length;g+=3)l.pos[g]+=s.dx,l.pos[g+2]-=s.mid-El(16.5);for(let g of r)fy(h,d,g,n?5:10),dy(l,g.path,n);for(let g of[l,c,h,d])g.finish();return i.userData.kollektor=[s.dx+1.73,.385,-s.mid],i.userData.devre=r.length,i.userData.uzunluk=r.reduce((g,v)=>g+v.length,0),i.userData.isi=(g,v,x)=>{o.water.value.set(g,v,x)},i}var Ve=n=>document.querySelector(n),en=(...n)=>new it(...n),Eo=Ve("#uyg"),vi=Ve("#tuval"),Vp=Ve("#etiketler"),lh=Ve("#panel"),dh=Ve("#geri"),Pl=Ve("#ipucu"),ph=Ve("#odaad"),bo=Ve("#tur"),Yn=!Hi&&(matchMedia("(pointer:coarse)").matches||innerWidth<700),Gn=matchMedia("(prefers-reduced-motion:reduce)").matches,Fl=mi.map(n=>n.ad),Rp=n=>n.toLocaleString("tr-TR",{maximumFractionDigits:2})+" m²",Gp=n=>({...ep[Ti.get(n)?.plan],...$0[n]}),mh=n=>$0[n]?.durum||"satista",Wp={satista:"Satışta",satildi:"Satıldı",kapora:"Kaporası alındı"},Ni=!!$i.villa;var vh=n=>Ni?"Villa "+n.replace(/\D/g,""):n+" blok",my=n=>Ni?vh(n.split("-")[0]):n.replace("-"," blok, daire "),ns=n=>Ve("#yukle b").style.transform=`scaleX(${n})`,an=new Xu({canvas:vi,antialias:!0,powerPreference:"high-performance"});In.gl=an.getContext();var gh=Math.min(devicePixelRatio,Yn?2.2:2),Cp=Math.min(gh,Yn?1:.9),Tr=Math.min(devicePixelRatio,Yn?1.6:2),Ts={n:0,t:0,once:0,bitti:!1},Pp=0;an.debug.checkShaderErrors=/denetle/.test(location.search);an.setPixelRatio(Tr);var Ip=n=>{an.getPixelRatio()!==n&&an.setPixelRatio(n)};function gy(n){if(Ts.bitti||n>120||(Ts.t+=n,++Ts.n<30))return;let t=Ts.t/Ts.n;Ts.n=Ts.t=0,Ts.once&&t>Ts.once*.92?(Tr=Math.min(gh,Tr/.8),Ts.bitti=!0):t>23&&Tr>Cp?(Ts.once=t,Tr=Math.max(Cp,Tr*.8)):Ts.once=0}async function Xp(n,t,e){if(!n?.next)return n;let i,s=performance.now(),r=0;for(;!(i=n.next()).done;)performance.now()-s>lf(24)&&(ns(e-(e-t)/(1+ ++r/8)),await zn(),s=performance.now());return i.value}await zn();var cn=rp(an,{mobil:Yn,net:Hi}),{sahne:is}=cn;an.shadowMap.autoUpdate=!1;var ce=new hi(42,1,.25,4200),Qn=new Ku(ce,vi);Object.assign(Qn,{enableDamping:!Gn,dampingFactor:.08,minDistance:22,maxDistance:330,maxPolarAngle:1.5,zoomSpeed:.8,rotateSpeed:.55});Qn.addEventListener("change",()=>sn());Qn.addEventListener("start",()=>{yi=null});ns(.2);await zn();var Ah=await Xp(Ep({mobil:Yn,renderer:an}),.2,.55);$u(Ah,"cevre",Yn);Hi&&rf(Ah);is.add(Ah);ns(.55);await zn();var ki=await Xp(Sp({mobil:Yn,renderer:an}),.55,.8);$u(ki,"blok",Yn);Hi&&rf(ki);is.add(ki);is.updateMatrixWorld(!0);ns(.8);await zn();var Mf=Ah.userData.yukseklik||(()=>0),qp=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim(),xy=new Vr({color:qp("--secim"),transparent:!0,opacity:Ni?.1:.34,depthWrite:!1,toneMapped:!1}),yy=new $a({color:qp("--secim-kenar"),toneMapped:!1}),Ti=new Map,wo={},bf={};for(let n of ki.userData.daireler){let t=ki.getObjectByName(n.blok),[e,i,s,r,a,o]=n.kutu,l=`${n.blok}-${n.no}`,c=new Mn(new Bs(r-e+.24,a-i,o-s+.24));c.position.set((e+r)/2,(i+a)/2,(s+o)/2),c.visible=!1,c.userData.id=l,t.add(c),c.updateMatrixWorld(!0),Ti.set(l,{...n,id:l,k:c}),(wo[n.blok]??=new Ki).union(new Ki(en(e,i,s),en(r,a,o)))}for(let n of Fl)bf[n]=new Ki().setFromObject(ki.getObjectByName(n));var vy=[...Ti.values()].map(n=>n.k),_o=new bi;_o.visible=!1;is.add(_o);function Ps(n){_o.clear();for(let t of n){let e=Ti.get(t);if(e)for(let i of[new Mn(e.k.geometry,xy),new Ko(new $o(e.k.geometry),yy)])i.matrixAutoUpdate=!1,i.matrix.copy(e.k.matrixWorld),_o.add(i)}_o.visible=n.length>0,sn()}var Yp=n=>bf[n].getCenter(en()),Tl=-1,Ay=()=>{if(Tl<0||se!=="ic"||on.al()||!Ot?.g.visible)return;let n=Ot.g.userData.ayna;(!n?.(an,is,Tl++)||Tl>90)&&(Tl=-1),sn()},on=hp({ren:an,sahne:is,blok:ki,kam:ce}),Sa=()=>{Ay(),_y(),on.al()?on.ciz():an.render(is,ce)},_y=()=>{let n=yi||se==="film"?0:ce.position.distanceTo(Qn.target),t=(se==="ic"||se==="film"&&es.faz()==="ic"?.08:se==="film"&&es.faz()==="ust"?.6:se==="dis"?Math.min(3,Math.max(.25,n*.012)):se==="ust"?Math.min(1,Math.max(.25,n*.04)):.25)*(window.__yakin||1);Math.abs(ce.near/t-1)>1e-6&&(ce.near=t,ce.updateProjectionMatrix())},se=Eo.dataset.mod==="film"&&!Hi?"film":"dis",yi=null,Mo=!1,Ln={y:0,p:0},gs=null,Wn=null,va=0,rh=!0,Rs=null,Ui=new Set,sn=()=>{Mo||(Mo=!0,requestAnimationFrame(by))};function ta(n,t,e=42,i=1500,s=0){let r={p:ce.position.clone(),h:Qn.target.clone(),f:ce.fov};Gn&&(i=1),yi={t0:performance.now(),sure:i,f:a=>{let o=a<.5?4*a**3:1-(2-2*a)**3/2;ce.position.lerpVectors(r.p,n,o),ce.position.y+=Math.sin(Math.PI*o)*s,Qn.target.lerpVectors(r.h,t,o),ce.fov=r.f+(e-r.f)*o,ce.updateProjectionMatrix(),ce.lookAt(Qn.target)}},sn()}var Lp=(n,t)=>{let[e,i,s,r]=ju.sinir;return n<e||n>s||t<i||t>r||Fl.some(a=>{let o=wo[a],l=ki.getObjectByName(a).worldToLocal(en(n,0,t));return l.x>o.min.x-.5&&l.x<o.max.x+.5&&l.z>o.min.z-.5&&l.z<o.max.z+.5})};function My(n){if(!Ui.size&&!Rs)return;let t=en(-Math.sin(Ln.y),0,-Math.cos(Ln.y)),e=en(-t.z,0,t.x),i=en(),s=ce.position;if(Ui.has("w")&&i.add(t),Ui.has("s")&&i.sub(t),Ui.has("d")&&i.add(e),Ui.has("a")&&i.sub(e),i.lengthSq()?Rs=null:Rs&&(i.subVectors(Rs,s).setY(0),i.length()<.15&&(Rs=null,i.set(0,0,0))),i.lengthSq()){i.normalize().multiplyScalar(n*(Rs?4.2:3.2));let{x:r,z:a}=s;Lp(r+i.x,a)||(s.x+=i.x),Lp(s.x,a+i.z)||(s.z+=i.z),s.x===r&&s.z===a&&(Rs=null),s.y=Mf(s.x,s.z)+1.68}(Ui.size||Rs)&&sn()}function by(n){if(Mo=!1,se==="film"&&!Hi){va=n,rh=!0;return}let t=Math.min(.05,(n-va)/1e3||.016);if(rh||(gy(n-va),n-va>250&&(yi&&(yi.t0+=n-va-34),on.kaydir(n-va-34))),va=n,rh=!1,Ip(window.__oran||Tr),clearTimeout(Pp),se==="film")es.kare(t);else if(yi){let e=Math.min(1,(performance.now()-yi.t0)/yi.sure);yi.f(e),e>=1?(yi=null,Qn.enabled=se==="dis"||se==="ust"):sn()}else se==="dis"||se==="ust"?Qn.update()&&sn():(se==="ic"?Gy(t*(window.__hiz||1)):se==="yuru"&&My(t),ce.rotation.set(Ln.p,Ln.y,0,"YXZ"));Xy(),on.al()&&se!=="film"&&(on.adim()?sn():se!=="ust"&&Gl()),cn.gok.position.copy(ce.position),Sa(),Sf(),wy(),c1(),Mo||(rh=!0,Tr<gh&&(Pp=setTimeout(()=>{Mo||(Ip(gh),Sa())},220)))}var Cs=en(),Sy=Yn?44:50,Dp=Yn?36:40;for(let n of Fl){let t=document.createElement("button");t.type="button",t.dataset.b=n,t.textContent=Ni?n.replace(/\D/g,""):n,t.setAttribute("aria-label",vh(n)),t.onclick=()=>wf(n),Vp.append(t)}function Sf(){let n=vi.clientWidth,t=vi.clientHeight,e=[];for(let i of Vp.children){let s=bf[i.dataset.b];s.getCenter(Cs).setY(s.max.y+2.2);let r=Cs.distanceTo(ce.position);Cs.project(ce);let a=Cs.z<1&&Math.abs(Cs.x)<.97&&Math.abs(Cs.y)<.97;i.style.visibility=a?"":"hidden",i.setAttribute("aria-pressed",i.dataset.b===gs),a&&e.push({e:i,uz:r,x:(Cs.x+1)/2*n,y:(1-Cs.y)/2*t})}e.sort((i,s)=>i.uz-s.uz),e.forEach((i,s)=>{for(let r=0;r<7;r++){let a=e.slice(0,s).find(o=>Math.abs(o.x-i.x)<Sy&&Math.abs(o.y-i.y)<Dp);if(!a)break;if(i.y=a.y-Dp,gs&&i.e.dataset.b!==gs){i.e.style.visibility="hidden",i.y=-999;break}}i.e.style.transform=`translate(${i.x}px,${i.y}px) translate(-50%,-50%)`})}var mf=new io,Ey=en(),fr=op(Ve("#kartlar"),ce,{mobil:Yn,gorunur:(n,t,e)=>se==="yuru"?!Tf(ce.position,n,e):(mf.set(ce.position,Ey.subVectors(n,ce.position).normalize()),mf.far=t-.12,!mf.intersectObjects(Ot.kati)[0])}),Cr=0,ch=!1,Ol=n=>{clearTimeout(Cr),Cr=setTimeout(()=>{Cr=0,(se==="ic"||se==="yuru")&&!En&&!Rs&&!Ui.size&&(fr.ac(),sn())},n)};function wy(){if(!(se!=="ic"&&se!=="yuru")){if(En||Rs||Ui.size){fr.kapat(),clearTimeout(Cr),Cr=0,ch=!0;return}ch&&(ch=!1,Ol(Nn?120:260)),fr.yaz(vi.clientWidth,vi.clientHeight,78,84)&&sn()}}var Ty=()=>(ri[Ot.tip].kart||[]).map(n=>{let[t,e]=Xs([n.p[0],n.p[2]]);return{...n,p:en(t,je.y+n.p[1],e)}}),xf=()=>ce.aspect<.8?84:ce.aspect<1?76:66,_h=()=>{let n=Ve("#sahne").clientWidth,t=Ve("#sahne").clientHeight;an.setSize(n,t,!1),ce.aspect=n/t,se!=="dis"&&se!=="ust"&&se!=="film"&&(ce.fov=xf()),ce.updateProjectionMatrix(),window.__K&&(se!=="film"||Hi)&&(Sa(),Sf()),sn()};new ResizeObserver(_h).observe(Ve("#sahne"));var Mh=()=>Math.max(1,1.25/ce.aspect),Zp=en(...ef),So=Object.keys(mo)[0],Ea=n=>document.querySelectorAll("#gorunum button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.g===n)),Ef=n=>{let t=en(...mo[n].bak||ef);return[en(...mo[n].yer).sub(t).multiplyScalar(Mh()).add(t),t]},To=(n,t)=>{qs("dis"),ta(...Ef(n),42,t),Ea(n)};Ve("#gorunum").innerHTML=Object.entries(mo).map(([n,t])=>`<button type="button" data-g="${n}">${t.ad}</button>`).join("")+'<button type="button" data-g="yuru">Yürüyün</button>';var ba=Ve("#perde"),Ry=ba.getContext("2d"),qn=!1,uh=0;function Ur(){if(Gn)return;let n=se==="film"&&!Hi&&es.tuval;n||Sa(),ba.width=(n||vi).width,ba.height=(n||vi).height,Ry.drawImage(n||vi,0,0),ba.className="tut"}function kr(){ba.className==="tut"&&requestAnimationFrame(()=>requestAnimationFrame(()=>ba.className=""))}async function Cy(n){if(Gn||se!=="dis")return!0;let t=Ti.get(n),e=++uh,i=en(...t.balkon),s=i.clone().addScaledVector(en(...t.bak).setY(0).normalize(),6.5).setY(i.y+.9),r=ce.position.distanceTo(s);return ta(s,i,46,Math.min(1900,700+r*9),Math.max(0,r-60)*.22),await new Promise(a=>{let o=()=>yi&&e===uh?setTimeout(o,30):a();o()}),e===uh&&se==="dis"}var Np=0;function Py(n,t){let e=++Np,i=an.toneMappingExposure,s=performance.now();if(i===n)return;if(Gn||!t){an.toneMappingExposure=n;return}let r=()=>{if(e!==Np)return;let a=Math.min(1,(performance.now()-s)/t);an.toneMappingExposure=a<1?i+(n-i)*a*a*(3-2*a):n,sn(),a<1&&requestAnimationFrame(r)};r()}var Iy={ic:Ni?"← Villadan çıkın":"← Daireden çıkın",ust:"← Kapağı kapatın"},wl="sürükleyin",ah=Yn?"dokunun":"tıklayın",Ly={dis:`Döndürmek için ${wl}, seçmek için ${Ni?"villaya":"daireye"} ${ah}`,balkon:`Çevrenize bakmak için ${wl}`,ust:`Döndürmek için ${wl}, içine girmek için odaya ${ah}`,ic:`Bakmak için ${wl}, yürümek için ${ah}`+(Yn?"":" ya da W A S D"),yuru:`Bakmak için ${wl}, yürümek için yere ${ah}`+(Yn?"":" ya da W A S D")},yf=0,Ll=!1;function qs(n){Py(n==="ic"||n==="ust"?ps.ic:ps.dis,n==="ust"&&se==="dis"?700:n==="dis"&&se==="ust"?900:0),uh++,se==="film"&&n!=="film"&&jy(),se==="ic"&&n!=="ic"&&a1(),se==="yuru"&&n!=="yuru"&&(fr.sil(),clearTimeout(Cr)),se=Eo.dataset.mod=n,Qn.enabled=n==="dis"||n==="ust",Object.assign(Qn,n==="ust"?{minDistance:7,maxDistance:75,maxPolarAngle:1.3}:{minDistance:22,maxDistance:330,maxPolarAngle:1.5}),n==="dis"&&(Ll=!1),Ve("#ust").hidden=n!=="ust",Ve("#ustgec").hidden=Ve("#odalar").hidden=bo.hidden=n!=="ic",dh.hidden=n==="dis"||n==="film",dh.textContent=Ll?"← Geri dönün":Iy[n]||"← Dıştan görün",Ve("#temsil").hidden=!(n==="ic"||n==="ust")||!ri[Ti.get(Wn)?.plan]?.hepsiTemsili,Rs=null,Ui.clear(),Pl.textContent=Ly[n],Pl.classList.remove("sil"),clearTimeout(yf),n!=="dis"&&(yf=setTimeout(()=>Pl.classList.add("sil"),4500)),_h()}function wf(n){if(Ni)return Lr(n+"-1");gs=n,Wn=null,qs("dis"),Ps([]),Ea("");let t=Yp(n),e=58*Mh(),i=null;for(let s=0;s<16;s++){let r=s*Math.PI/8,a=t.clone().add(en(Math.sin(r)*e,0,Math.cos(r)*e)).setY(25),o=(Tf(a,t.clone().setY(9),n)?1e4:0)+a.distanceTo(ce.position);(!i||o<i.k)&&(i={k:o,y:a})}ta(i.y,t.setY(9)),Yy(n)}var Tf=(n,t,e)=>Fl.some(i=>{if(i===e)return!1;let s=ki.getObjectByName(i),r=s.worldToLocal(n.clone()),a=s.worldToLocal(t.clone()),o=a.distanceTo(r),l=wo[i].clone().expandByVector(en(2.2,0,2.2));l.min.y=0,l.max.y+=4.5;let c=new nr(r,a.sub(r).normalize()).intersectBox(l,en());return l.containsPoint(r)||c&&c.distanceTo(r)<o});function Kp(n){let t=n.k.getWorldPosition(en()),e=en(...n.bak).setY(0).normalize(),i=t.clone().sub(Yp(n.blok)).setY(0),s=i.clone().addScaledVector(e,-i.dot(e)).normalize(),r=36*Mh(),a=Math.min(n.kutu[3]-n.kutu[0],n.kutu[5]-n.kutu[2])/2+.5,o=en(...n.balkon).setY(t.y);for(let l of[8,15,24,34,46])for(let[c,h]of[[1.4,1],[.3,1],[1,.15]]){let d=e.clone().multiplyScalar(c).addScaledVector(s,h).normalize(),f=t.clone().addScaledVector(d,r*(l>20?.8:1)).setY(t.y+l);if(!Tf(f,h>.5?t.clone().addScaledVector(s,a):o,n.blok))return[f,t]}return[t.clone().addScaledVector(s,12).setY(t.y+50),t]}var Rl=null;function Lr(n){let t=Ti.get(n);if(Wn=n,gs=t.blok,qs("dis"),Ea(""),Ps([n]),Rl){let e=en(...Rl.balkon);ce.position.copy(e).addScaledVector(en(...Rl.bak).setY(0).normalize(),6.5).setY(e.y+.9),Qn.target.copy(e),ce.fov=46,ce.lookAt(e),Rl=null}ta(...Kp(t)),Bf(n)}function jp(n,t=""){Ur();let e=Ti.get(n),i=e["balkon"+t],s=e["bak"+t];Ps([]),qs("balkon"),yi=null,ce.position.set(...i),Ln={y:Math.atan2(-s[0],-s[2]),p:-.07},sn(),kr()}function Jp(){Ur(),Ps([]),Ea("yuru"),gs=Wn=null,qs("yuru"),yi=null;let[n,t]=ju.yer;ce.position.set(n,Mf(n,t)+1.68,t),Ln={y:ju.yon,p:.05},Ro(),fr.koy(sp.map(e=>({...e,p:en(...e.p)}))),Ol(900),kr(),sn()}dh.onclick=()=>{if(qn)return;if(Ll)return wh();if(se==="ust"){Eo.classList.remove("termal"),on.git("s",0,Gn?0:400),on.git("e",0,Gn?0:450),on.git("b",0,Gn?0:500),on.git("k",0,Gn?0:1500,250),Lr(Wn),_o.visible=!1;return}let n=(se==="ic"||se==="balkon")&&!Gn&&Ti.get(Wn);Ur(),Rl=n||null,se!=="yuru"&&Wn?Lr(Wn):(gs=null,Ro(),To(So)),kr()};var Rf=1.6,Up=n=>n.setY(0).normalize(),Bl=n=>Ti.get(n)?.plan,Cf=n=>!!ri[Bl(n)];function hr(n){let t=Ti.get(n),{yer:e,don:i=0,ayna:s}=t.ic,a=ki.getObjectByName(t.blok).matrixWorld.clone().multiply(new rn().compose(en(...e),new Li().setFromAxisAngle(en(0,1,0),i),en(s?-1:1,1,1)));return{id:n,blok:t.blok,m:a,ters:a.clone().invert(),y:a.elements[13],s:Up(en().setFromMatrixColumn(a,0)),n:Up(en().setFromMatrixColumn(a,2).negate())}}var Xs=n=>{let t=en(n[0],0,n[1]).applyMatrix4(je.m);return[t.x,t.z]},Dl=(n,t)=>{let e=en(n,je.y,t).applyMatrix4(je.ters);return[e.x,e.z]},Qp=!Hi&&!/[?&]ham\b/.test(location.search),je=null,Ot=null,En=null,Nn=null,Pr=!1,Rr=cn.gunes.shadow.camera,Nl=[Rr.left,Rr.right,Rr.top,Rr.bottom];function $r(n,t){[Rr.left,Rr.right,Rr.top,Rr.bottom]=n,Rr.updateProjectionMatrix(),cn.gunes.target.position.copy(t),cn.gunes.target.updateMatrixWorld(),cn.gunes.position.copy(cn.gunesYon).multiplyScalar(260).add(t),cn.gunes.shadow.normalBias=t.lengthSq()?.02:.06,an.shadowMap.needsUpdate=!0}var Pf=()=>en(ri[Ot.tip].orta[0],1,ri[Ot.tip].orta[1]).applyMatrix4(je.m),$p=()=>ri[Ot.tip].yarim[0]+3.5,zl=n=>{Pr=n,Ve("#isik").setAttribute("aria-pressed",n);let t=Ot.g,e=()=>{if(Pr!==n||Ot?.g!==t||se!=="ic"&&se!=="ust")return;t.userData.isikli?cn.icSaat(n):cn.gece(n),Tl=0;let s=se==="ust"?32:$p();$r([-s,s,s,-s],Pf()),sn()},i=t.userData.isik?.(n?1:0);return i?.then?i.then(e):e()};function Dy(){Ot.g.removeFromParent(),Ot.g.traverse(n=>{n.geometry?.dispose();for(let t of[n.material].flat())if(t){for(let e in t)t[e]?.isTexture&&e!=="envMap"&&t[e].dispose();t.dispose()}}),Ot=null}var _a=null,kp={};function If(n){if(_a?.tip===n)return _a;_a&&(_a.iptal=!0);let t=_a={tip:n,acele:!1,g:null,n:0,top:0};return t.soz=(async()=>{let e=wp({mobil:Yn,renderer:an,tip:n,isikli:Qp&&!!await hf(Yn?"tel":"masa")});if(!e?.next)return t.g=await e,t;for(let i;;){let s=performance.now();do{let r=performance.now();i=e.next(),t.n++,t.top+=performance.now()-r}while(!i.done&&performance.now()-s<(t.acele?110:yi?4:lf(28)));if(i.done)return t.g=i.value,kp[n]=t.n,t;if(t.acele)ns(.05+.75*Math.min(1,t.n/(kp[n]||620))),await zn();else do await new Promise(r=>setTimeout(r,5));while(!t.acele&&!t.iptal&&((yi||ms||Mo)&&t.top/t.n>2.2||document.hidden));if(t.iptal)return t}})(),t.soz.catch(()=>{}),t}var bh=(n="")=>{let t=Ve("#yukle");t.querySelector("p").textContent=n,t.classList.toggle("ince",!n),t.classList.add("saydam"),t.classList.remove("bitti")},Sh=()=>{ns(1),Ve("#yukle").classList.add("bitti")};async function Ny(n){let t=new Set;n.traverse(i=>{for(let s of[i.material].flat())if(s)for(let r in s)s[r]?.isTexture&&r!=="envMap"&&!s[r].isRenderTargetTexture&&t.add(s[r])});let e=performance.now();for(let i of t)an.initTexture(i),performance.now()-e>12&&(await zn(),e=performance.now())}function Lf(n,t){console.error(t),_a=null;try{on.bitir()}catch{}an.clippingPlanes=[],an.autoClear=!0,Sh(),ba.className="",Lr(n)}async function t1(n,t,e){let i=Bl(n);if(Ot&&Ot.tip!==i&&(Gl(),Dy()),Ot)return;let s=If(i);e||bh(),s.g?ns(.8):(ns(.05),s.acele=!0,await zn(),await s.soz),await e1(s.g,i),t||Sh()}var gf=null,e1=(n,t)=>(gf?.g===n?gf:gf={g:n,s:Uy(n,t)}).s;async function Uy(n,t){let e=n.userData,i=ri[t];_a=null,Qp&&await bp(n,Yn,an),$u(n,"ic-"+t,Yn),up(n),Hi&&mp(n),n.matrixAutoUpdate=!1,n.visible=!1,cn.icOrtam(n),is.add(n),ns(.82),await zn(),await Ny(n),ns(.9),await zn();let s=[];n.traverse(r=>{r.isMesh&&!r.material.transparent&&s.push(r)}),Ot={g:n,kati:s,tip:t,yol:nf(e.engel,i.sinir)},e.engelUst&&By(e);for(let r of e.odalar)Object.assign(r,i.durus?.[r.ad]);Ve("#odalar div").innerHTML=e.odalar.map((r,a,o)=>`${r.kat&&!o[a-1]?.kat?"<i>Üst kat</i>":""}<button type="button" data-o="${a}">${n1(r.ad)}</button>`).join("");try{await Promise.race([an.compileAsync(n,ce,is),new Promise(r=>setTimeout(r,15e3))])}catch{}}var n1=n=>n+(ri[Ot.tip].temsili?.includes(n)?" (temsili)":"");async function Ir(n,t=po,e="Salon",i=0){if(!qn){qn=!0;try{await ky(n,t,e,i)}catch(s){Lf(t,s)}finally{qn=!1}}}async function ky(n,t,e,i){if(Wn=t,Ps([]),!i){if(!await Cy(t))return;Ur()}Gl(),se==="ic"&&a1(),await t1(t,!1,!!i),Ps([]),Ea(""),Wn=t,qs("ic"),je=hr(t),gs=je.blok,yi=null,ki.getObjectByName(je.blok).visible=!1,Ot.g.visible=!0,Ot.g.matrix.copy(je.m),Ot.g.updateMatrixWorld(!0),cn.icOrtam(Ot.g),Bf(t);let s=zl(!!i||s1());s&&await s,Ve("#bitti").classList.remove("acik"),Ve("#bitti a").href=f1(t),Ve("#bitti a").hidden=!$i.whatsapp;let r=Ot.g.userData.odalar,a=Math.max(0,r.findIndex(o=>o.ad===e));i1(a),i&&Fy(i),En=null,Hl(a),fr.koy(Ty()),n?Vl():Ol(i?1500:700),i&&Sa(),sn(),kr()}function Fy(n){let t=hr(ts).ters,e=r=>en(...r).applyMatrix4(t).applyMatrix4(je.m),i=e(Co.yer),s=e(Co.bak);ce.position.set(i.x,i.y,i.z),Ln={y:Math.atan2(i.x-s.x,i.z-s.z),p:Math.atan2(s.y-i.y,Math.hypot(s.x-i.x,s.z-i.z))},ce.rotation.set(Ln.p,Ln.y,0,"YXZ"),ce.fov=n,ce.updateProjectionMatrix()}function Oy(n){let t=ce.fov,e=xf(),i=performance.now(),s=()=>{if(se!=="ic")return;let r=Math.min(1,(performance.now()-i)/900),a=r*r*(3-2*r);ce.fov=t+(xf()-t)*a,ce.updateProjectionMatrix(),sn(),r<1?requestAnimationFrame(s):n&&!Nn&&Vl()};(Math.abs(t-e)>.05||n)&&s()}function i1(n){let t=Ot.g.userData.odalar[n],[e,i]=Xs(t.yer);Df(t.kat||0),ce.position.set(e,je.y+Rf+wi*Bn,i),Ln={y:Il([e,i],Xs(t.bak)),p:Af(n)}}var s1=()=>Ot.g.userData.isikli?.gunVar()===!1,r1=()=>{Ot.g.userData.isikli?(Pr=!1,cn.disSaat(+Nr.value)):Pr&&(Ot.g.userData.isik?.(0),Pr=!1,cn.gece(!1))};function a1(){wa(),fr.sil(),clearTimeout(Cr),En=null,r1(),cn.icOrtam(null),Ot.g.visible=!1,ki.getObjectByName(je.blok).visible=!0,$r(Nl,en(...Vs.merkez))}var wi=0,xi=null,Aa=1;function By({engelUst:n,merdiven:t}){let e=0,i=t.map((a,o)=>e+=o?Math.hypot(a[0]-t[o-1][0],a[2]-t[o-1][2]):0),s=t.map(a=>a[0]),r=t.map(a=>a[2]);Ot.kat2={yol:nf(n,ri[Ot.tip].sinirUst||ri[Ot.tip].sinir),m:t,u:i,boy:e,kutu:[Math.min(...s)-.7,Math.min(...r)-.7,Math.max(...s)-.3,Math.max(...r)+.7]}}var Ma=n=>{let{m:t,u:e}=Ot.kat2,i=1;for(;i<e.length-1&&e[i]<n;)i++;let s=Math.max(0,Math.min(1,(n-e[i-1])/(e[i]-e[i-1]))),r=t[i-1],a=t[i];return[0,2,1].map(o=>r[o]+(a[o]-r[o])*s)},zy=n=>[Ma(Math.max(0,n-.15)),Ma(Math.min(Ot.kat2.boy,n+.15))],vf=()=>wi?Ot.kat2.yol:Ot.yol,Df=n=>{wi=n,xi=null,Ot?.g.userData.isikli?.kat(n)};function Hy(n,t,e){let[i,s]=Dl(ce.position.x,ce.position.z);if(!Ot.kat2||xi==null&&e===wi)return vf().yol(i,s,n,t)?.map(v=>[...v,wi*Bn,null]);let{boy:r,m:a}=Ot.kat2,o=xi??(wi?r:0),l=e?r:0,c=[],h=a[e?a.length-1:0],d=wi?a.at(-1):a[0],f=xi==null?vf().yol(i,s,d[0],d[2]):[],p=(e?Ot.kat2.yol:Ot.yol).yol(h[0],h[2],n,t);if(!f||!p)return null;for(let v of f)c.push([...v,wi*Bn,null]);let g=Math.max(1,Math.ceil(Math.abs(l-o)/.12));for(let v=0;v<=g;v++){let x=o+(l-o)*v/g;c.push([...Ma(x),v===g?null:x])}for(let v of p.slice(1))c.push([...v,e*Bn,null]);return c}var Il=(n,t)=>Math.atan2(n[0]-t[0],n[1]-t[1]),Af=n=>/tuvalet|anyo/.test(Ot.g.userData.odalar[n]?.ad)?-.27:-.06,Hl=n=>document.querySelectorAll("#odalar [data-o]").forEach(t=>{let e=+t.dataset.o===n;t.setAttribute("aria-pressed",e),e&&t.parentNode.scrollTo({left:t.offsetLeft-t.parentNode.clientWidth/2+t.offsetWidth/2,behavior:Gn?"auto":"smooth"})});function Ul(n,t,e,i,s,r=Ot.g.userData.odalar[i]?.kat||0){let a=Hy(n,t,r)?.map(l=>[...Xs(l),l[2],l[3]]);if(!a)return;e&&(e=Xs(e));let o=0;for(let l=1;l<a.length;l++)o+=Math.hypot(a[l][0]-a[l-1][0],a[l][1]-a[l-1][1]);if(Gn&&!Nn){let l=a.at(-1);ce.position.set(l[0],je.y+Rf+l[2],l[1]),Df(r),fr.kapat(),Ol(260),e&&(Ln={y:Il(l,e),p:Af(i)})}else En={e:Af(i),p:a.slice(1),n:a[0].slice(),hiz:s||(e?Math.max(2,o/3.2):2.2),bak:e};i!=null&&Hl(i),sn()}var _f=null,oh=0,Vy=/tuvalet|anyo|Giyinme|Küçük/;function wa(){Nn&&(Nn=null,En=null,bo.textContent="Otomatik gezdir",bo.setAttribute("aria-pressed",!1),_f?.release?.().catch(()=>{}),_f=null)}function Vl(){Ve("#bitti").classList.remove("acik");let n=Ot.g.userData.odalar;Nn={sira:(ri[Ot.tip].tur||n.map(t=>t.ad)).map(t=>n.findIndex(e=>e.ad===t)).filter(t=>t>=0),i:-1,t:-1},bo.textContent="Durdur",bo.setAttribute("aria-pressed",!0),navigator.wakeLock?.request("screen").then(t=>{Nn?_f=t:t.release()}).catch(()=>{}),o1()}function o1(){let n=Ot.g.userData.odalar,t=Nn.sira[++Nn.i];if(t==null){wa(),Ur();let i=Math.max(0,n.findIndex(s=>s.ad==="Salon"));i1(i),Hl(i),fr.kapat(),clearTimeout(Cr),Cr=0,ch=!1,Ve("#bitti").classList.add("acik"),sn(),kr();return}let e=Vy.test(n[t].ad);Object.assign(Nn,{t:0,T:e?3.6:6.5,A:e?.32:.6,y:null}),Ul(...n[t].yer,n[t].bak,t,1.5)}bo.onclick=()=>{Nn?wa():Vl(),sn()};function Gy(n){let t=ce.position,e=(a,o)=>{let l=vf(),[c,h]=Dl(t.x,t.z),[d,f]=Dl(t.x+a,t.z+o),p=[l.kapali(d,h)?c:d,h];l.kapali(p[0],f)||(p[1]=f),[t.x,t.z]=Xs(p)},i=(a,o=1)=>{t.y+=(je.y+Rf+a-t.y)*o},s=(a,o)=>{let l=(a-Ln.y)%(2*Math.PI);return l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),Nn?(oh+=(Math.max(-1.15,Math.min(1.15,l*o*.8))-oh)*(1-Math.exp(-n*6)),Ln.y+=oh*n):Ln.y+=l*(1-Math.exp(-n*o)),Math.abs(l)},r=(a,o,l)=>{if(!Ot.kat2)return!1;let{boy:c}=Ot.kat2,h=u=>{let[S,T]=zy(u).map(Xs),b=Math.hypot(T[0]-S[0],T[1]-S[1])||1;return[(T[0]-S[0])/b,(T[1]-S[1])/b]};if(xi==null){let u=wi?c:0,[S,T]=Xs(Ma(u)),[b,w]=h(u);if(Math.hypot(t.x-S,t.z-T)>.55||(a*b+o*w)*(wi?-1:1)<.5)return!1;xi=u,Aa=wi?-1:1}else if(l){let[u,S]=h(xi);(-Math.sin(Ln.y)*u-Math.cos(Ln.y)*S)*Aa<-.75&&(Aa=-Aa)}else return!0;xi+=Aa*(l<0?-1:1)*n*1.35;let d=Math.max(0,Math.min(c,xi)),[f,p]=Xs(Ma(d)),g=1-Math.exp(-n*9);t.x+=(f-t.x)*g,t.z+=(p-t.z)*g;let[v,x]=h(d);return s(Math.atan2(-v*Aa,-x*Aa),3.2),(xi<=0||xi>=c)&&(Df(xi>0?1:0),[t.x,t.z]=Xs(Ma(d))),!0};if(Ui.size){wa(),En=null;let a=Math.sin(Ln.y),o=Math.cos(Ln.y),l=(Ui.has("w")?1:0)-(Ui.has("s")?1:0),c=(Ui.has("d")?1:0)-(Ui.has("a")?1:0),h=Math.hypot(l,c);if(h){let d=(-a*l+o*c)/h,f=(-o*l-a*c)/h;r(d,f,l)||e(d*n*2.2,f*n*2.2)}i(xi==null?wi*Bn:Ma(xi)[2],1-Math.exp(-n*12)),Hl(-1),sn()}else if(En){let a=En.n,o=(p,g,v)=>{let x=[p[0],p[1]];for(let u of v){let S=u[0]-x[0],T=u[1]-x[1],b=Math.hypot(S,T);if(b>g)return[x[0]+S/b*g,x[1]+T/b*g];x[0]=u[0],x[1]=u[1],g-=b}return x};if(Nn){let p=Math.cos(Il([t.x,t.z],o(a,.8,En.p))-Ln.y);En.v=(En.v||0)+(Math.max(.08,p)-(En.v||0))*(1-Math.exp(-n*4))}let l=(En.p[0]?.[3]!=null||a[3]!=null?Math.min(En.hiz,1.5):En.hiz)*n*(Nn?En.v:1);for(;En.p.length;){let p=En.p[0],g=p[0]-a[0],v=p[1]-a[1],x=Math.hypot(g,v);if(x>l){a[2]+=(p[2]-a[2])*l/x,a[0]+=g/x*l,a[1]+=v/x*l;break}a[0]=p[0],a[1]=p[1],a[2]=p[2],a[3]=p[3],l-=x,En.p.shift()}Ot.kat2&&(xi=a[3]??null,xi==null&&(wi=a[2]>Bn/2?1:0));let c=1-Math.exp(-n*Math.max(7,En.hiz*4.5)),h=a[0]-t.x,d=a[1]-t.z;t.x+=h*c,t.z+=d*c,i(a[2],c);let f=!En.p.length&&Math.hypot(h,d)<.012;if(En.bak){Ln.p+=(En.e-Ln.p)*(1-Math.exp(-n*3));let p=[t.x,t.z],g=o(a,1.1,En.p);Math.hypot(g[0]-p[0],g[1]-p[1])>.95?s(Il(p,g),Nn?3:5):s(Il(p,En.bak),Nn?2.6:4.5)<.012&&f&&(En=null)}else f&&(En=null);sn()}else if(Nn){Nn.y==null&&(Nn.y=Ln.y,oh=0),Nn.t+=n;let a=Math.min(1,Nn.t/Nn.T);Ln.y=Nn.y+Nn.A*Math.sin(a*2*Math.PI)*Math.min(1,a*4,(1-a)*4),a>=1&&o1(),sn()}}Ve("#bitti").onclick=n=>{let t=n.target.closest("button,a");t&&(Ve("#bitti").classList.remove("acik"),t.dataset.t==="kapat"&&Ol(300),t.dataset.t==="bas"&&(Vl(),sn()))};Ve("#odalar").onclick=n=>{let t=n.target.closest("button");if(!t)return;if(t.id==="isik")return zl(!Pr);wa();let e=+t.dataset.o,i=Ot.g.userData.odalar[e];Ul(...i.yer,i.bak,e)};var Dr=()=>on.al()?.hk||0,l1=()=>Ve("#katdeg").textContent=Dr()?"Alt kat":"Üst kat";function Nf(n){on.al().hk=n,on.git("t",n,Gn?0:900),l1(),kf(),ta(...Uf(),36,900),sn()}function Gl(){Eo.classList.remove("termal"),on.al()&&(on.bitir(),se!=="ic"&&(r1(),cn.icOrtam(null),$r(Nl,en(...Vs.merkez)),se==="dis"&&Wn&&Ps([Wn])))}function Uf(n){let t=ce.aspect<1,{orta:[e,i],yarim:[s,r],yatik:a}=ri[Ot.tip],o=en(e,(n?0:.6)+Dr()*Bn,i).applyMatrix4(je.m),l=Math.tan(18*Math.PI/180),c=(t?Math.max(s/l,r*1.13/l/ce.aspect):Math.max(s/l/ce.aspect,r*1.12/l))*(n?1.06:1.02),h=n?t?.42:.7:t?.3:.42;return[o.clone().addScaledVector(a?t?je.s:je.n.clone().negate():t?je.n:je.s,Math.sin(h)*c).setY(o.y+Math.cos(h)*c),o]}async function kl(n=po){if(!qn){qn=!0;try{await Wy(n)}catch(t){Lf(n,t)}finally{qn=!1}}}async function Wy(n){let t=se==="film"&&es.faz()==="ust",e=se==="ic"||t,i=t?es.kat():e&&Ot.kat2&&xi==null?wi:1;e&&Ur(),se==="film"&&Qn.target.copy(es.bakis()),Gl(),Wn=n,Ps([]),!e&&!Gn&&Ot?.tip!==Bl(n)&&ta(...Kp(Ti.get(n))),e&&!t&&qs("dis"),await t1(n,!0),Wn=n,je=hr(n),gs=je.blok,yi=null,Ps([]),Bf(n),Ea(""),qs("ust"),Qn.enabled=!1,on.basla({Y:{...je,o:{y:je.y}},ic:Ot,kat:wo[je.blok]}).hk=Ot.kat2?i:0,on.al().t=Dr(),Ve("#katdeg").hidden=!Ot.kat2,l1(),cn.icOrtam(Ot.g);let s=zl(s1());s&&await s,Ve("[data-u=aksam]").setAttribute("aria-pressed",Pr),_h(),kf(),Ve("#isi").hidden=!pf||!ri[Ot.tip].boru,Ve("#isi").setAttribute("aria-pressed",!1),Ot.ustHazir||(bh(),ns(.94),await zn(),await on.hazirla(),Ot.ustHazir=!0),Sh();let r=Uf();e||Gn?(on.git("k",1,0),ce.position.copy(r[0]),Qn.target.copy(r[1]),ce.fov=36,ce.updateProjectionMatrix(),ce.lookAt(r[1]),Qn.enabled=!0):(on.git("k",1,2100,150),ta(...r,36,2700)),kr(),sn()}var ur=null,cr=null,hh=()=>Ot.tip+(Dr()?"-ust":"");function xh(){if(ur?.tip===hh())return ur.g;ur?.g.removeFromParent(),ur?.g.traverse(t=>{t.geometry?.dispose(),t.material?.dispose?.()});let n=pf({mobil:Yn,renderer:an,tip:hh()});return n.userData.y=Dr()*Bn,n.matrixAutoUpdate=!1,n.visible=!1,is.add(n),ur={tip:hh(),g:n},n}function Xy(){if(!cr)return;let n=on.al(),t=performance.now();if(!n||!ur||!n.b&&!n.a.b){cr=null;return}if(Yn&&t-cr.son<28){clearTimeout(cr.saat),cr.saat=setTimeout(sn,8);return}cr.son=t;let e=(t-cr.t)/1e3;ur.g.userData.isi?.(Gn?1:Math.max(0,Math.min(1,(e-1.7)/5)),Gn?3:e,n.s),!(Gn&&n.s>=1)&&(Yn?(clearTimeout(cr.saat),cr.saat=setTimeout(sn,24)):sn())}async function yh(n){if(n&&ur?.tip!==hh()){if(qn)return;qn=!0;try{bh("Isıtma hazırlanıyor"),ns(.3),await zn();let t=xh();ns(.7),await zn(),await on.isitHazirla(t)}catch(t){return Lf(Wn,t)}finally{qn=!1,Sh()}if(se!=="ust")return}n&&(on.al().boru=xh(),ur.g.userData.isi?.(Gn?1:0,0,0),cr={t:performance.now(),son:0}),Ve("#isi").setAttribute("aria-pressed",n),Eo.classList.toggle("termal",n),clearTimeout(yf),Pl.textContent=n?"Boru yerleşimi temsilîdir.":"",Pl.classList.toggle("sil",!n),on.git("b",n?1:0,Gn?0:1300,n?0:450),on.git("s",n?1:0,Gn?0:1e3,n?300:500),on.git("e",n?1:0,Gn?0:n?1100:700,n?1250:0),ta(...Uf(n),36,n?2300:1500),sn()}function kf(){let n=ri[Ot.tip].etiket||{};ph.innerHTML="";for(let t of Ot.g.userData.odalar){if(Ot.kat2&&(t.kat||0)!==Dr())continue;let e=document.createElement("button"),[i,s]=n[t.ad]||t.yer;e.type="button",e.textContent=n1(t.ad),e.onclick=()=>Ir(!1,Wn,t.ad),e.p=en(i,1+(t.kat||0)*Bn,s).applyMatrix4(je.m),ph.append(e)}}function c1(){let n=on.al(),t=(se==="ust"||se==="film")&&n&&n.k>.97&&(n.b<.02||n.e>.97)&&!n.a.t;if(ph.classList.toggle("acik",!!t),!t)return;let e=vi.clientWidth,i=vi.clientHeight,s=[];for(let r of ph.children){Cs.copy(r.p).project(ce);let a=(Cs.x+1)/2*e,o=(1-Cs.y)/2*i;r.g??=r.offsetWidth;let l=s.some(c=>Math.abs(c.x-a)<(c.g+r.g)/2+3&&Math.abs(c.y-o)<27);r.style.visibility=l||Cs.z>1?"hidden":"",l||s.push({x:a,y:o,g:r.g}),r.style.transform=`translate(${a.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-50%)`}}Ve("#ustgec").onclick=()=>kl(Wn);Ve("#ust").onclick=n=>{let t=n.target.closest("button");if(!(!t||qn))if(t.dataset.u==="kat"){let e=Ve("#isi").getAttribute("aria-pressed")==="true";Nf(1-Dr()),e&&yh(!0)}else t.id==="isi"?yh(t.getAttribute("aria-pressed")!=="true"):t.dataset.u==="aksam"?(zl(!Pr),t.setAttribute("aria-pressed",Pr)):Ir(!1,Wn,Dr()?ri[Ot.tip].ustOda:"Salon")};var ms=null,Cl=new io,Fp=new ye,qy=(n,t)=>{let e=vi.getBoundingClientRect();Fp.set((n-e.left)/e.width*2-1,1-(t-e.top)/e.height*2),Cl.setFromCamera(Fp,ce)};vi.addEventListener("pointerdown",n=>{wa(),ms={x:n.clientX,y:n.clientY,X:n.clientX,Y:n.clientY,id:n.pointerId},se!=="dis"&&se!=="ust"&&vi.setPointerCapture(n.pointerId)});vi.addEventListener("pointermove",n=>{if(!ms||n.pointerId!==ms.id||se==="dis"||se==="ust")return;let t=ce.fov/vi.clientHeight*Math.PI/180;Ln.y+=(n.clientX-ms.x)*t,Ln.p=Math.max(-1.3,Math.min(1.3,Ln.p+(n.clientY-ms.y)*t)),ms.x=n.clientX,ms.y=n.clientY,En&&(En.bak=null),sn()});vi.addEventListener("pointercancel",()=>ms=null);vi.addEventListener("pointerup",n=>{if(!ms)return;let t=Math.hypot(n.clientX-ms.X,n.clientY-ms.Y);if(ms=null,!(t>6||n.button)){if(qy(n.clientX,n.clientY),se==="dis"){let e=Cl.intersectObjects(vy)[0];e&&Lr(e.object.userData.id)}else if(se==="ic"){let e=Cl.intersectObjects(Ot.kati)[0];if(!e)return;Hl(-1);let[i,s]=Dl(e.point.x,e.point.z),r=e.point.y-je.y,a=Ot.kat2?.kutu,o=a&&r>.1&&r<Bn-.05&&i>a[0]&&i<a[2]&&s>a[1]&&s<a[3],l=Ot.kat2&&r>Bn-.2?1:0;if(o&&xi==null&&(wi?r<Bn-.15:r<2.6)){let c=Ot.kat2.m[wi?0:Ot.kat2.m.length-1];Ul(c[0],c[2],null,null,0,1-wi)}else Ul(i,s,null,null,0,l)}else if(se==="yuru"){let e=Cl.ray.origin,i=Cl.ray.direction;if(i.y<-.01){let s=0,r=en();for(let a=0;a<160&&(s+=.25,r.copy(e).addScaledVector(i,s),!(r.y<Mf(r.x,r.z)));a++);Rs=r,sn()}}}});var Op={w:"w",s:"s",a:"a",d:"d",ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d"},u1=n=>Op[n.key]||Op[n.key?.toLowerCase()];addEventListener("keydown",n=>{let t=u1(n);t&&(se==="yuru"||se==="ic")&&n.target.tagName!=="INPUT"&&(Ui.add(t),n.preventDefault(),sn()),n.key==="Escape"&&se!=="dis"&&!Ve("#buyuk").open&&dh.click()});addEventListener("keyup",n=>Ui.delete(u1(n)));addEventListener("blur",()=>Ui.clear());Ve("#gorunum").onclick=n=>{let t=n.target.dataset.g;if(!(!t||qn)){if(t==="yuru")return Jp();gs=Wn=null,Ps([]),Ro(),To(t)}};var Nr=Ve("#saat input"),h1=Ve("#saat output");{let n=Qu;Nr.value=n,h1.textContent=`${Math.floor(n)}:${String(n%1*60).padStart(2,"0")}`}Nr.oninput=()=>{let n=+Nr.value;h1.textContent=`${Math.floor(n)}:${String(n%1*60).padStart(2,"0")}`,cn.saat(n,!Yn),an.shadowMap.needsUpdate=!0,sn()};Nr.onchange=()=>{cn.saat(+Nr.value),an.shadowMap.needsUpdate=!0,sn()};var Bp=n=>[...Ti.values()].filter(t=>t.blok===n&&mh(t.id)==="satista").length,f1=n=>`https://wa.me/${$i.whatsapp}?text=${encodeURIComponent(`Merhaba, ${$i.ad} ${n?(Ni?vh(n.split("-")[0]):n.replace("-"," blok daire "))+" ":""}için bilgi almak istiyorum.`)}`,d1=(n,t)=>$i.whatsapp?`<a class="ikinci" href="${f1(n)}" target="_blank" rel="noopener">${t}</a>`:"",Ff=$i.not?`<p class="not">${$i.not}</p>`:"",p1=n=>`<div class="foto">${Ws[n].slice(0,3).map((t,e)=>`<button type="button" data-foto="${n}:${e}" aria-label="${t.ad}"><img src="${t.kucuk}" alt="${t.ad}" loading="lazy" decoding="async"></button>`).join("")}</div>${Ws[n].length>3?`<button type="button" class="ikinci" data-foto="${n}:0">${Ws[n].length} fotoğrafın hepsini görün</button>`:""}`,Of=n=>{lh.innerHTML=n,lh.scrollTop=0,!Gn&&window.__K&&[...lh.children].slice(0,9).forEach((t,e)=>t.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:240,delay:e*28,easing:"cubic-bezier(.23,1,.32,1)",fill:"backwards"}))};function Ro(){let n=Object.keys(Ws).filter(t=>Ti.has(t));Of(`<h1>${$i.ad}</h1><p class="soluk">${$i.altbaslik}</p><h2>${Ni?"Villanızı seçin":"Bloğunuzu seçin"}</h2><div class="blok">${Fl.map(t=>`<button type="button" data-b="${t}"${Ni?` aria-label="${vh(t)}"`:""}>${Ni?t.replace(/\D/g,""):t}${$i.durumsuz?"":`<small>${Bp(t)?Bp(t)+" satışta":"Tükendi"}</small>`}</button>`).join("")}</div>${Cf(po)?`<button type="button" class="ana" data-gez>${Ni?"Örnek villayı":"Örnek daireyi"} içeriden gezin</button><button type="button" class="ikinci" data-ust>${Ni?"Örnek villayı":"Örnek daireyi"} üstten açın</button><button type="button" class="ikinci" data-tur>Otomatik gezdir</button>`:""}${d1("","WhatsApp'tan yazın")}${$i.olanaklar?.length?`<h2>${Ni?"Villada neler var":"Sitede neler var"}</h2><ul class="liste">${$i.olanaklar.map(t=>`<li>${t}</li>`).join("")}</ul>`:""}${Object.entries(ip).filter(t=>Ws[t[0]]).map(([t,e])=>`<h2>${e}</h2>${p1(t)}`).join("")}${n.length?`<h2>İçini fotoğraflarla gezin</h2><div class="blok iki">${n.map(t=>`<button type="button" data-id="${t}">${t.replace("-"," / ")}<small>${Ws[t].length} fotoğraf</small></button>`).join("")}</div>`:""}${Ff}`)}function Yy(n){let t={};for(let e of Ti.values())e.blok===n&&(t[e.kat]??=[]).push(e.id);Of(`<button type="button" class="don" data-ana>← Tüm site</button><h1>${n} blok</h1><p class="soluk">Bir daire seçin, binadaki yeri aydınlansın.</p><h2>Daireler</h2>${Object.keys(t).sort((e,i)=>i-e).map(e=>`<div class="kat"><span>${e}. kat</span>${t[e].map(i=>`<button type="button" class="dr" data-d="${mh(i)}" data-id="${i}"><b>${i.split("-")[1]}</b> ${Gp(i).tip||""}<small>${Wp[mh(i)]}${Cf(i)?", içi gezilir":""}</small></button>`).join("")}</div>`).join("")}${Ff}`)}var zp=0;function Bf(n){let t=Bl(n),e=Cf(n),i=Ti.get(n),s=Gp(n),r=ri[t];clearTimeout(zp),e&&se==="dis"&&Ot?.tip!==t&&(zp=setTimeout(()=>{!qn&&se==="dis"&&Wn===n&&Ot?.tip!==t&&If(t)},900));let a=[["Kat",!Ni&&i.kat],["Oda sayısı",s.tip],["Net alan",s.net&&Rp(s.net)],["Brüt alan",s.brut&&Rp(s.brut)],...Object.entries(s.ek||{})].filter(o=>o[1]);Of(`<button type="button" class="don" ${Ni?"data-ana>← Tüm villalar":`data-b="${i.blok}">← ${i.blok} blok`}</button><h1>${my(n)}</h1>${$i.durumsuz?"":`<p class="soluk">${Wp[mh(n)]}</p>`}${e?`<button type="button" class="ana" data-gez="${n}">${Ni?"Villayı":"Daireyi"} içeriden gezin</button><button type="button" class="ikinci" data-ust="${n}">Üstten açıp bakın</button><button type="button" class="ikinci" data-tur="${n}">Otomatik gezdir</button><p class="not">${r.hepsiTemsili?"<b>Temsili yerleşim.</b> Bu evin kat planı elimizde yok; iç duvarlar ve eşyalar temsilidir, gerçekte farklı olabilir.":"Eşyalar temsilidir. Ölçüler küçük farklar gösterebilir."}</p>`:""}${i.balkon?'<button type="button" class="ikinci" data-balkon>Balkonuna çıkın</button>':""}${i.balkon2?'<button type="button" class="ikinci" data-balkon="2">Küçük balkonuna çıkın</button>':""}${d1(n,"WhatsApp'tan sorun")}<h2>Bilgiler</h2><dl>${a.map(([o,l])=>`<dt>${o}</dt><dd>${l}</dd>`).join("")}</dl>${Ws[n]?"<h2>Bu dairenin fotoğrafları</h2>"+p1(n):""}${tf.length?"<h2>Donanım</h2>"+tf.map(([o,l])=>`<details><summary>${o}</summary><ul>${l.map(c=>`<li>${c}</li>`).join("")}</ul></details>`).join(""):""}${Ff}`)}lh.onclick=n=>{let t=n.target.closest("button");if(!t)return;let{b:e,id:i,foto:s,gez:r,ust:a,tur:o}=t.dataset;if(s)return _p(...s.split(":"));qn||("ana"in t.dataset?(gs=null,Ps([]),Ro(),To(So)):r!=null?Ir(!1,r||void 0):a!=null?kl(a||void 0):o!=null?Ir(!0,o||void 0):"balkon"in t.dataset?jp(Wn,t.dataset.balkon):i?Lr(i):e&&wf(e))};var Eh=!1,ts=po,es=Gs?Hi?xp({ren:an,sahne:is,S:cn,kam:ce,ust:on,mobil:Yn,sakin:Gn,ciz:sn,mod:()=>se,ic:()=>Ot,hazir:()=>Eh,gorunur:()=>!0,bildir:()=>{},golge:n=>n?(je=hr(ts),$r([-n,n,n,-n],Pf())):$r(Nl,en(...Vs.merkez)),kat:n=>{on.al().hk=n,kf()},oranti:()=>Ve("#sahne").clientWidth/Ve("#sahne").clientHeight,icGoster:n=>{Ot&&(je=hr(ts),ki.getObjectByName(je.blok).visible=!n,Ot.g.visible=n,n&&(Ot.g.matrix.copy(je.m),Ot.g.updateMatrixWorld(!0)),cn.icOrtam(n?Ot.g:null))},icDis:n=>{!Ot||n===!!Ot.dis||(Ot.dis=n,eh(Ot.g,ki,n),n&&(je=hr(ts),Ot.g.matrix.copy(je.m),Ot.g.updateMatrixWorld(!0)),Ot.g.visible=n,cn.icOrtam(n?Ot.g:null))},ustBasla:()=>{je=hr(ts),cn.icOrtam(Ot.g),on.basla({Y:{...je,o:{y:je.y}},ic:Ot,kat:wo[je.blok]}).hk=0,on.al().boru=xh()},isi:(n,t,e)=>ur?.g.userData.isi?.(n,t,e),geriAl:()=>{cn.alaca(+Nr.value,0),cn.saat(+Nr.value),cn.icOrtam(null),$r(Nl,en(...Vs.merkez))}}):In.oynat:null,Hp=null;async function Zy(){if(Hp===Ot.g)return;for(;qn&&se==="film";)await zn();if(se!=="film")return;qn=!0;let n=[],t=ce.clone(),e=ki.getObjectByName(ts.split("-")[0]),i=null,s=!1;try{je=hr(ts),Ot.g.matrix.copy(je.m),Ot.g.updateMatrixWorld(!0),Ot.g.traverse(a=>{a.isMesh&&a.visible&&n.push(a)}),t.fov=84,t.position.set(...Co.yer),t.lookAt(...Co.bak),t.updateProjectionMatrix(),t.updateMatrixWorld(!0);let r=a=>{let o=cn.sahne,l=[an.getViewport(new bn),an.shadowMap.needsUpdate];if(e.visible=!1,Ot.g.visible=!0,!a)an.shadowMap.needsUpdate=!1;else{let c=$p();$r([-c,c,c,-c],Pf())}an.setViewport(0,0,8,8),an.render(o,t),an.setViewport(l[0]),Ot.g.visible=!1,e.visible=!0};cn.icOrtam(Ot.g),Ot.g.userData.isikli?cn.icSaat(!0):cn.gece(!0),s=!0,await zn();for(let a=0;a<n.length&&se==="film";a+=14){i=new Set(n.slice(a,a+14));for(let o of n)o.visible=i.has(o),o.userData.kes0=o.frustumCulled,o.frustumCulled=!1;r(!1);for(let o of n)o.visible=!0,o.frustumCulled=o.userData.kes0;await zn()}se==="film"&&(r(!0),$r(Nl,en(...Vs.merkez)),Hp=Ot.g)}catch(r){console.warn("ön hazırlık atlandı",r)}finally{s&&(Ot.g.userData.isikli?cn.disSaat(+Nr.value):cn.gece(!1),cn.icOrtam(null));for(let r of n)r.visible=!0;qn=!1}}async function Ky(){let n=Bl(ts);if(Ot?.tip!==n){let t=If(n);if(await t.soz,t.iptal||!t.g)return;Ot?.g!==t.g&&await e1(t.g,n)}for(await Zy();qn&&se==="film";)await zn();if(!(se!=="film"||!Ot)){qn=!0,await zn();try{je=hr(ts),es.duraklat(!0),on.basla({Y:{...je,o:{y:je.y}},ic:Ot,kat:wo[je.blok]}).hk=0,cn.icOrtam(Ot.g),Ot.ustHazir||(await on.hazirla(),Ot.ustHazir=!0),se==="film"&&(await zn(),await on.isitHazirla(xh())),on.bitir(),Hi&&(eh(Ot.g,ki,!0),cn.icOrtam(Ot.g),await an.compileAsync(is,ce),eh(Ot.g,ki,!1)),cn.icOrtam(null),Eh=!0}finally{qn=!1,on.bitir(),se==="film"&&(es.duraklat(!1),es.basla())}}}var jy=()=>{es.birak(),Ll=!0,In.acele=!0;let n=es.kamera?.();n&&(ce.position.set(...n.slice(0,3)),Qn.target.set(...n.slice(3,6)),ce.fov=n[6],ce.updateProjectionMatrix(),ce.lookAt(Qn.target))};function wh(n){n||Ur(),wa(),se==="ust"&&Gl(),yi=null,Ps([]),Ea(""),gs=Wn=null,qs("film"),Ll=!1,es.basla(),sn(),n||kr(),In.acele=Hi,Eh||Ky().catch(t=>console.error(t))}var fh=n=>qn?setTimeout(fh,60,n):n(),Jy={gez:n=>Ir(!1,n||ts),hol:()=>Ir(!1,ts,"Hol"),tur:n=>Ir(!0,n||ts),ust:()=>kl(ts),isi:async()=>{await kl(ts),se==="ust"&&Dr()&&Nf(0),se==="ust"&&yh(!0)},villalar:()=>{Ur(),gs=Wn=null,qs("dis"),Ro();let[n,t]=Ef(So);Qn.target.copy(t),ce.position.copy(n),ce.fov=42,ce.lookAt(t),To(So,1),kr()}};In.motor={is:(n,t)=>fh(()=>Jy[n](t)),sec:n=>fh(()=>{Ur(),qs("dis");let[t,e]=Ef(So);ce.position.copy(t),Qn.target.copy(e),Lr(n),kr()}),filmAc:()=>qn||wh(),dal:(n,t)=>new Promise(e=>fh(()=>Ir(!1,n,"Mutfak",t).then(e))),dalBitti:Oy};_h();Qn.target.copy(Zp);ce.position.set(-70,80,190).multiplyScalar(Mh());ce.lookAt(Zp);an.shadowMap.needsUpdate=!0;try{await an.compileAsync(is,ce)}catch{}var Qy=Hi||!!In.oynat&&Eo.dataset.mod==="film";await zn();ns(1);Ro();Sa();await zn();Qy?wh(!0):(Ve("#yukle").classList.add("bitti"),To(So,2600));{let n="tur-donus",t=()=>{try{return JSON.parse(sessionStorage[n]||"null")}catch{return null}},e=t();if(e?.id&&Ti.has(e.id)){try{sessionStorage[n]=JSON.stringify({t:e.t})}catch{}Lr(e.id)}vi.addEventListener("webglcontextlost",()=>{bh("Görüntü yenileniyor");let i=t();try{sessionStorage[n]=JSON.stringify({t:Date.now(),id:Wn})}catch{return}!i?.t||Date.now()-i.t>2e4?setTimeout(()=>location.reload(),500):Ve("#yukle p").textContent="Görüntü açılamadı, sayfayı yenileyin"})}window.__K={ICZ:th,SINIF:Hi&&{OrthographicCamera:Er,ShaderMaterial:Ei,Matrix4:rn},film:es,sayfa:In.sayfa,resim:Sa,etiketYaz:Sf,odaAdYaz:c1,filmAc:wh,filmHazir:()=>Eh,AK:xa,AKT:vo,KAT:Bn,S:cn,sahne:is,ren:an,kam:ce,kontrol:Qn,ust:on,daireler:Ti,kartlar:fr,PLAN:ri,ORNEK_DAIRE:po,GORUNUM:mo,L:Dl,W:Xs,yerlesim:hr,ciz:sn,git:wf,sec:Lr,balkon:jp,yuru:Jp,gorunum:To,iceri:Ir,ustten:kl,isit:yh,icGit:Ul,isikGec:zl,turBasla:Vl,katCevir:Nf,kat:()=>[wi,xi],ic:()=>Ot,rota:()=>En,tur:()=>Nn&&{i:Nn.i,n:Nn.sira.length},mod:()=>se,mesgul:()=>qn,ucuyor:()=>!!yi,oran:()=>[Tr,an.getPixelRatio()],bakisAl:()=>Ln,bakisVer:(n,t=-.06)=>{Ln={y:n,p:t},sn()}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

}
