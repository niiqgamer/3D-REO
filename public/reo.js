(()=>{var Gm=0,qu=1,Wm=2;var xd=1,Wh=2,li=3,ki=0,sn=1,$e=2,Oi=0,Zs=1,di=2,$u=3,Yu=4,Xm=5,os=100,qm=101,$m=102,Ym=103,Zm=104,Jm=200,Km=201,jm=202,Qm=203,_l=204,vl=205,t0=206,e0=207,n0=208,i0=209,s0=210,r0=211,o0=212,a0=213,c0=214,yl=0,Ml=1,bl=2,Qs=3,Sl=4,wl=5,Tl=6,Al=7,_d=0,l0=1,h0=2,Bi=0,u0=1,f0=2,d0=3,p0=4,m0=5,g0=6,x0=7,Zu="attached",_0="detached",vd=300,tr=301,er=302,El=303,Cl=304,Za=306,Rl=1e3,cs=1001,Il=1002,gn=1003,v0=1004;var Oo=1005;var Zn=1006,Oc=1007;var ls=1008;var pi=1009,yd=1010,Md=1011,to=1012,Xh=1013,hs=1014,On=1015,fo=1016,qh=1017,$h=1018,nr=1020,bd=35902,Sd=1021,wd=1022,yn=1023,Td=1024,Ad=1025,Js=1026,ir=1027,Yh=1028,Zh=1029,Ed=1030,Jh=1031;var Kh=1033,ma=33776,ga=33777,xa=33778,_a=33779,Pl=35840,Ll=35841,Dl=35842,Ul=35843,Nl=36196,Fl=37492,Ol=37496,Bl=37808,kl=37809,zl=37810,Vl=37811,Hl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,$l=37817,Yl=37818,Zl=37819,Jl=37820,Kl=37821,va=36492,jl=36494,Ql=36495,Cd=36283,th=36284,eh=36285,nh=36286;var ya=2300,ih=2301,Bc=2302,Ju=2400,Ku=2401,ju=2402;var y0=3200,M0=3201;var Rd=0,b0=1,Fi="",nn="srgb",ur="srgb-linear",Ja="linear",ae="srgb";var Ps=7680;var Qu=519,S0=512,w0=513,T0=514,Id=515,A0=516,E0=517,C0=518,R0=519,tf=35044,ys=35048;var ef="300 es",ui=2e3,Ma=2001,zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nf=1234567,Zr=Math.PI/180,eo=180/Math.PI;function Ms(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function Le(n,t,e){return Math.max(t,Math.min(e,n))}function jh(n,t){return(n%t+t)%t}function I0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function P0(n,t,e){return n!==t?(e-n)/(t-n):0}function Jr(n,t,e){return(1-e)*n+e*t}function L0(n,t,e,i){return Jr(n,t,1-Math.exp(-e*i))}function D0(n,t=1){return t-Math.abs(jh(n,t*2)-t)}function U0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function N0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function F0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function O0(n,t){return n+Math.random()*(t-n)}function B0(n){return n*(.5-Math.random())}function k0(n){n!==void 0&&(nf=n);let t=nf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function z0(n){return n*Zr}function V0(n){return n*eo}function H0(n){return(n&n-1)===0&&n!==0}function G0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function W0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function X0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),f=r((t+i)/2),d=o((t+i)/2),l=r((t-i)/2),h=o((t-i)/2),u=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*d,c*l,c*h,a*f);break;case"YZY":n.set(c*h,a*d,c*l,a*f);break;case"ZXZ":n.set(c*l,c*h,a*d,a*f);break;case"XZX":n.set(a*d,c*p,c*u,a*f);break;case"YXY":n.set(c*u,a*d,c*p,a*f);break;case"ZYZ":n.set(c*p,c*u,a*d,a*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var re={DEG2RAD:Zr,RAD2DEG:eo,generateUUID:Ms,clamp:Le,euclideanModulo:jh,mapLinear:I0,inverseLerp:P0,lerp:Jr,damp:L0,pingpong:D0,smoothstep:U0,smootherstep:N0,randInt:F0,randFloat:O0,randFloatSpread:B0,seededRandom:k0,degToRad:z0,radToDeg:V0,isPowerOfTwo:H0,ceilPowerOfTwo:G0,floorPowerOfTwo:W0,setQuaternionFromProperEuler:X0,normalize:Xe,denormalize:qs},Ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,c,f){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,f)}set(t,e,i,s,r,o,a,c,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],f=i[1],d=i[4],l=i[7],h=i[2],u=i[5],p=i[8],_=s[0],g=s[3],m=s[6],S=s[1],y=s[4],x=s[7],w=s[2],M=s[5],E=s[8];return r[0]=o*_+a*S+c*w,r[3]=o*g+a*y+c*M,r[6]=o*m+a*x+c*E,r[1]=f*_+d*S+l*w,r[4]=f*g+d*y+l*M,r[7]=f*m+d*x+l*E,r[2]=h*_+u*S+p*w,r[5]=h*g+u*y+p*M,r[8]=h*m+u*x+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],d=t[8];return e*o*d-e*a*f-i*r*d+i*a*c+s*r*f-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],d=t[8],l=d*o-a*f,h=a*c-d*r,u=f*r-o*c,p=e*l+i*h+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=l*_,t[1]=(s*f-d*i)*_,t[2]=(a*i-s*o)*_,t[3]=h*_,t[4]=(d*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*c-f*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),f=Math.sin(r);return this.set(i*c,i*f,-i*(c*o+f*a)+o+t,-s*f,s*c,-s*(-f*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kc.makeScale(t,e)),this}rotate(t){return this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new qt;function Pd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function q0(){let n=ba("canvas");return n.style.display="block",n}var sf={};function $r(n){n in sf||(sf[n]=!0,console.warn(n))}function $0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Y0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Z0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(n.r=fi(n.r),n.g=fi(n.g),n.b=fi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(n.r=Ks(n.r),n.g=Ks(n.g),n.b=Ks(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fi?Ja:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rf=[.64,.33,.3,.6,.15,.06],of=[.2126,.7152,.0722],af=[.3127,.329],cf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[ur]:{primaries:rf,whitePoint:af,transfer:Ja,toXYZ:cf,fromXYZ:lf,luminanceCoefficients:of,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:rf,whitePoint:af,transfer:ae,toXYZ:cf,fromXYZ:lf,luminanceCoefficients:of,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var Ls,sh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ls===void 0&&(Ls=ba("canvas")),Ls.width=t.width,Ls.height=t.height;let i=Ls.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ba("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,Sa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K0=0,rn=class n extends zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cs,s=cs,r=Zn,o=ls,a=yn,c=pi,f=n.DEFAULT_ANISOTROPY,d=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ms(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rl:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rl:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=vd;rn.DEFAULT_ANISOTROPY=1;var fe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,f=c[0],d=c[4],l=c[8],h=c[1],u=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(l-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(l+_)<.1&&Math.abs(p+g)<.1&&Math.abs(f+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(f+1)/2,x=(u+1)/2,w=(m+1)/2,M=(d+h)/4,E=(l+_)/4,R=(p+g)/4;return y>x&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=E/i):x>w?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=M/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=R/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-p)*(g-p)+(l-_)*(l-_)+(h-d)*(h-d));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(l-_)/S,this.z=(h-d)/S,this.w=Math.acos((f+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rh=class extends zi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Sa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends rh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wa=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],f=i[s+1],d=i[s+2],l=i[s+3],h=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=f,t[e+2]=d,t[e+3]=l;return}if(a===1){t[e+0]=h,t[e+1]=u,t[e+2]=p,t[e+3]=_;return}if(l!==_||c!==h||f!==u||d!==p){let g=1-a,m=c*h+f*u+d*p+l*_,S=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let w=Math.sqrt(y),M=Math.atan2(w,m*S);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w}let x=a*S;if(c=c*g+h*x,f=f*g+u*x,d=d*g+p*x,l=l*g+_*x,g===1-a){let w=1/Math.sqrt(c*c+f*f+d*d+l*l);c*=w,f*=w,d*=w,l*=w}}t[e]=c,t[e+1]=f,t[e+2]=d,t[e+3]=l}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],f=i[s+2],d=i[s+3],l=r[o],h=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+d*l+c*u-f*h,t[e+1]=c*p+d*h+f*l-a*u,t[e+2]=f*p+d*u+a*h-c*l,t[e+3]=d*p-a*l-c*h-f*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,f=a(i/2),d=a(s/2),l=a(r/2),h=c(i/2),u=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*d*l+f*u*p,this._y=f*u*l-h*d*p,this._z=f*d*p+h*u*l,this._w=f*d*l-h*u*p;break;case"YXZ":this._x=h*d*l+f*u*p,this._y=f*u*l-h*d*p,this._z=f*d*p-h*u*l,this._w=f*d*l+h*u*p;break;case"ZXY":this._x=h*d*l-f*u*p,this._y=f*u*l+h*d*p,this._z=f*d*p+h*u*l,this._w=f*d*l-h*u*p;break;case"ZYX":this._x=h*d*l-f*u*p,this._y=f*u*l+h*d*p,this._z=f*d*p-h*u*l,this._w=f*d*l+h*u*p;break;case"YZX":this._x=h*d*l+f*u*p,this._y=f*u*l+h*d*p,this._z=f*d*p-h*u*l,this._w=f*d*l-h*u*p;break;case"XZY":this._x=h*d*l-f*u*p,this._y=f*u*l-h*d*p,this._z=f*d*p+h*u*l,this._w=f*d*l+h*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],f=e[2],d=e[6],l=e[10],h=i+a+l;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-c)*u,this._y=(r-f)*u,this._z=(o-s)*u}else if(i>a&&i>l){let u=2*Math.sqrt(1+i-a-l);this._w=(d-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+f)/u}else if(a>l){let u=2*Math.sqrt(1+a-i-l);this._w=(r-f)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+d)/u}else{let u=2*Math.sqrt(1+l-i-a);this._w=(o-s)/u,this._x=(r+f)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,f=e._z,d=e._w;return this._x=i*d+o*a+s*f-r*c,this._y=s*d+o*c+r*a-i*f,this._z=r*d+o*f+i*c-s*a,this._w=o*d-i*a-s*c-r*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let f=Math.sqrt(c),d=Math.atan2(f,a),l=Math.sin((1-e)*d)/f,h=Math.sin(e*d)/f;return this._w=o*l+this._w*h,this._x=i*l+this._x*h,this._y=s*l+this._y*h,this._z=r*l+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,f=2*(o*s-a*i),d=2*(a*e-r*s),l=2*(r*i-o*e);return this.x=e+c*f+o*l-a*d,this.y=i+c*d+a*f-r*l,this.z=s+c*l+r*d-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new z,hf=new Jn,Kn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),ko.subVectors(this.max,zr),Ds.subVectors(t.a,zr),Us.subVectors(t.b,zr),Ns.subVectors(t.c,zr),Ii.subVectors(Us,Ds),Pi.subVectors(Ns,Us),Qi.subVectors(Ds,Ns);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return!Hc(e,Ds,Us,Ns,ko)||(e=[1,0,0,0,1,0,0,0,1],!Hc(e,Ds,Us,Ns,ko))?!1:(zo.crossVectors(Ii,Pi),e=[zo.x,zo.y,zo.z],Hc(e,Ds,Us,Ns,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new z,new z,new z,new z,new z,new z,new z,new z],Dn=new z,Bo=new Kn,Ds=new z,Us=new z,Ns=new z,Ii=new z,Pi=new z,Qi=new z,zr=new z,ko=new z,zo=new z,ts=new z;function Hc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ts.fromArray(n,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),f=e.dot(ts),d=i.dot(ts);if(Math.max(-Math.max(c,f,d),Math.min(c,f,d))>a)return!1}return!0}var j0=new Kn,Vr=new z,Gc=new z,Bn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):j0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Gc)),this.expandByPoint(Vr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new z,Wc=new z,Vo=new z,Li=new z,Xc=new z,Ho=new z,qc=new z,us=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wc.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Li.dot(this.direction),c=-Li.dot(Vo),f=Li.lengthSq(),d=Math.abs(1-o*o),l,h,u,p;if(d>0)if(l=o*c-a,h=o*a-c,p=r*d,l>=0)if(h>=-p)if(h<=p){let _=1/d;l*=_,h*=_,u=l*(l+o*h+2*a)+h*(o*l+h+2*c)+f}else h=r,l=Math.max(0,-(o*h+a)),u=-l*l+h*(h+2*c)+f;else h=-r,l=Math.max(0,-(o*h+a)),u=-l*l+h*(h+2*c)+f;else h<=-p?(l=Math.max(0,-(-o*r+a)),h=l>0?-r:Math.min(Math.max(-r,-c),r),u=-l*l+h*(h+2*c)+f):h<=p?(l=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+f):(l=Math.max(0,-(o*r+a)),h=l>0?r:Math.min(Math.max(-r,-c),r),u=-l*l+h*(h+2*c)+f);else h=o>0?-r:r,l=Math.max(0,-(o*h+a)),u=-l*l+h*(h+2*c)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Wc).addScaledVector(Vo,h),u}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,f=1/this.direction.x,d=1/this.direction.y,l=1/this.direction.z,h=this.origin;return f>=0?(i=(t.min.x-h.x)*f,s=(t.max.x-h.x)*f):(i=(t.max.x-h.x)*f,s=(t.min.x-h.x)*f),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(t.min.z-h.z)*l,c=(t.max.z-h.z)*l):(a=(t.max.z-h.z)*l,c=(t.min.z-h.z)*l),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,s,r){Xc.subVectors(e,t),Ho.subVectors(i,t),qc.crossVectors(Xc,Ho);let o=this.direction.dot(qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let c=a*this.direction.dot(Ho.crossVectors(Li,Ho));if(c<0)return null;let f=a*this.direction.dot(Xc.cross(Li));if(f<0||c+f>o)return null;let d=-a*Li.dot(qc);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(t,e,i,s,r,o,a,c,f,d,l,h,u,p,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,f,d,l,h,u,p,_,g)}set(t,e,i,s,r,o,a,c,f,d,l,h,u,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=f,m[6]=d,m[10]=l,m[14]=h,m[3]=u,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),f=Math.sin(s),d=Math.cos(r),l=Math.sin(r);if(t.order==="XYZ"){let h=o*d,u=o*l,p=a*d,_=a*l;e[0]=c*d,e[4]=-c*l,e[8]=f,e[1]=u+p*f,e[5]=h-_*f,e[9]=-a*c,e[2]=_-h*f,e[6]=p+u*f,e[10]=o*c}else if(t.order==="YXZ"){let h=c*d,u=c*l,p=f*d,_=f*l;e[0]=h+_*a,e[4]=p*a-u,e[8]=o*f,e[1]=o*l,e[5]=o*d,e[9]=-a,e[2]=u*a-p,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*d,u=c*l,p=f*d,_=f*l;e[0]=h-_*a,e[4]=-o*l,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*d,e[9]=_-h*a,e[2]=-o*f,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*d,u=o*l,p=a*d,_=a*l;e[0]=c*d,e[4]=p*f-u,e[8]=h*f+_,e[1]=c*l,e[5]=_*f+h,e[9]=u*f-p,e[2]=-f,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,u=o*f,p=a*c,_=a*f;e[0]=c*d,e[4]=_-h*l,e[8]=p*l+u,e[1]=l,e[5]=o*d,e[9]=-a*d,e[2]=-f*d,e[6]=u*l+p,e[10]=h-_*l}else if(t.order==="XZY"){let h=o*c,u=o*f,p=a*c,_=a*f;e[0]=c*d,e[4]=-l,e[8]=f*d,e[1]=h*l+_,e[5]=o*d,e[9]=u*l-p,e[2]=p*l-u,e[6]=a*d,e[10]=_*l+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q0,t,tg)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Di.crossVectors(i,dn),Di.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Di.crossVectors(i,dn)),Di.normalize(),Go.crossVectors(dn,Di),s[0]=Di.x,s[4]=Go.x,s[8]=dn.x,s[1]=Di.y,s[5]=Go.y,s[9]=dn.y,s[2]=Di.z,s[6]=Go.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],f=i[12],d=i[1],l=i[5],h=i[9],u=i[13],p=i[2],_=i[6],g=i[10],m=i[14],S=i[3],y=i[7],x=i[11],w=i[15],M=s[0],E=s[4],R=s[8],T=s[12],A=s[1],L=s[5],B=s[9],v=s[13],b=s[2],P=s[6],U=s[10],O=s[14],D=s[3],Z=s[7],it=s[11],j=s[15];return r[0]=o*M+a*A+c*b+f*D,r[4]=o*E+a*L+c*P+f*Z,r[8]=o*R+a*B+c*U+f*it,r[12]=o*T+a*v+c*O+f*j,r[1]=d*M+l*A+h*b+u*D,r[5]=d*E+l*L+h*P+u*Z,r[9]=d*R+l*B+h*U+u*it,r[13]=d*T+l*v+h*O+u*j,r[2]=p*M+_*A+g*b+m*D,r[6]=p*E+_*L+g*P+m*Z,r[10]=p*R+_*B+g*U+m*it,r[14]=p*T+_*v+g*O+m*j,r[3]=S*M+y*A+x*b+w*D,r[7]=S*E+y*L+x*P+w*Z,r[11]=S*R+y*B+x*U+w*it,r[15]=S*T+y*v+x*O+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],f=t[13],d=t[2],l=t[6],h=t[10],u=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*c*l-s*f*l-r*a*h+i*f*h+s*a*u-i*c*u)+_*(+e*c*u-e*f*h+r*o*h-s*o*u+s*f*d-r*c*d)+g*(+e*f*l-e*a*u-r*o*l+i*o*u+r*a*d-i*f*d)+m*(-s*a*d-e*c*l+e*a*h+s*o*l-i*o*h+i*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],d=t[8],l=t[9],h=t[10],u=t[11],p=t[12],_=t[13],g=t[14],m=t[15],S=l*g*f-_*h*f+_*c*u-a*g*u-l*c*m+a*h*m,y=p*h*f-d*g*f-p*c*u+o*g*u+d*c*m-o*h*m,x=d*_*f-p*l*f+p*a*u-o*_*u-d*a*m+o*l*m,w=p*l*c-d*_*c-p*a*h+o*_*h+d*a*g-o*l*g,M=e*S+i*y+s*x+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=S*E,t[1]=(_*h*r-l*g*r-_*s*u+i*g*u+l*s*m-i*h*m)*E,t[2]=(a*g*r-_*c*r+_*s*f-i*g*f-a*s*m+i*c*m)*E,t[3]=(l*c*r-a*h*r-l*s*f+i*h*f+a*s*u-i*c*u)*E,t[4]=y*E,t[5]=(d*g*r-p*h*r+p*s*u-e*g*u-d*s*m+e*h*m)*E,t[6]=(p*c*r-o*g*r-p*s*f+e*g*f+o*s*m-e*c*m)*E,t[7]=(o*h*r-d*c*r+d*s*f-e*h*f-o*s*u+e*c*u)*E,t[8]=x*E,t[9]=(p*l*r-d*_*r-p*i*u+e*_*u+d*i*m-e*l*m)*E,t[10]=(o*_*r-p*a*r+p*i*f-e*_*f-o*i*m+e*a*m)*E,t[11]=(d*a*r-o*l*r-d*i*f+e*l*f+o*i*u-e*a*u)*E,t[12]=w*E,t[13]=(d*_*s-p*l*s+p*i*h-e*_*h-d*i*g+e*l*g)*E,t[14]=(p*a*s-o*_*s-p*i*c+e*_*c+o*i*g-e*a*g)*E,t[15]=(o*l*s-d*a*s+d*i*c-e*l*c-o*i*h+e*a*h)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,f=r*o,d=r*a;return this.set(f*o+i,f*a-s*c,f*c+s*a,0,f*a+s*c,d*a+i,d*c-s*o,0,f*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,f=r+r,d=o+o,l=a+a,h=r*f,u=r*d,p=r*l,_=o*d,g=o*l,m=a*l,S=c*f,y=c*d,x=c*l,w=i.x,M=i.y,E=i.z;return s[0]=(1-(_+m))*w,s[1]=(u+x)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(u-x)*M,s[5]=(1-(h+m))*M,s[6]=(g+S)*M,s[7]=0,s[8]=(p+y)*E,s[9]=(g-S)*E,s[10]=(1-(h+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let f=1/r,d=1/o,l=1/a;return Un.elements[0]*=f,Un.elements[1]*=f,Un.elements[2]*=f,Un.elements[4]*=d,Un.elements[5]*=d,Un.elements[6]*=d,Un.elements[8]*=l,Un.elements[9]*=l,Un.elements[10]*=l,e.setFromRotationMatrix(Un),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ui){let c=this.elements,f=2*r/(e-t),d=2*r/(i-s),l=(e+t)/(e-t),h=(i+s)/(i-s),u,p;if(a===ui)u=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ma)u=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ui){let c=this.elements,f=1/(e-t),d=1/(i-s),l=1/(o-r),h=(e+t)*f,u=(i+s)*d,p,_;if(a===ui)p=(o+r)*l,_=-2*l;else if(a===Ma)p=r*l,_=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fs=new z,Un=new $t,Q0=new z(0,0,0),tg=new z(1,1,1),Di=new z,Go=new z,dn=new z,uf=new $t,ff=new Jn,on=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],f=s[5],d=s[9],l=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,f),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eg=0,df=new z,Os=new Jn,oi=new $t,Wo=new z,Hr=new z,ng=new z,ig=new Jn,pf=new z(1,0,0),mf=new z(0,1,0),gf=new z(0,0,1),xf={type:"added"},sg={type:"removed"},Bs={type:"childadded",child:null},$c={type:"childremoved",child:null},xe=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new on,i=new Jn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new qt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wo.copy(t):Wo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Hr,Wo,this.up):oi.lookAt(Wo,Hr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(oi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sg),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let f=0,d=c.length;f<d;f++){let l=c[f];r(t.shapes,l)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),f=o(t.textures),d=o(t.images),l=o(t.shapes),h=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),l.length>0&&(i.shapes=l),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let f in a){let d=a[f];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};xe.DEFAULT_UP=new z(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new z,ai=new z,Yc=new z,ci=new z,ks=new z,zs=new z,_f=new z,Zc=new z,Jc=new z,Kc=new z,jc=new fe,Qc=new fe,tl=new fe,hi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),ai.subVectors(i,e),Yc.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ai),c=Nn.dot(Yc),f=ai.dot(ai),d=ai.dot(Yc),l=o*f-a*a;if(l===0)return r.set(0,0,0),null;let h=1/l,u=(f*c-a*d)*h,p=(o*d-a*c)*h;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return jc.setScalar(0),Qc.setScalar(0),tl.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,i),tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(tl,r.z),o}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),ai.subVectors(t,e),Nn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Nn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,i),zs.subVectors(r,i),Zc.subVectors(t,i);let c=ks.dot(Zc),f=zs.dot(Zc);if(c<=0&&f<=0)return e.copy(i);Jc.subVectors(t,s);let d=ks.dot(Jc),l=zs.dot(Jc);if(d>=0&&l<=d)return e.copy(s);let h=c*l-d*f;if(h<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(ks,o);Kc.subVectors(t,r);let u=ks.dot(Kc),p=zs.dot(Kc);if(p>=0&&u<=p)return e.copy(r);let _=u*f-c*p;if(_<=0&&f>=0&&p<=0)return a=f/(f-p),e.copy(i).addScaledVector(zs,a);let g=d*p-u*l;if(g<=0&&l-d>=0&&u-p>=0)return _f.subVectors(r,s),a=(l-d)/(l-d+(u-p)),e.copy(s).addScaledVector(_f,a);let m=1/(g+_+h);return o=_*m,a=h*m,e.copy(i).addScaledVector(ks,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function el(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=jh(t,1),e=Le(e,0,1),i=Le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=el(o,r,t+1/3),this.g=el(o,r,t),this.b=el(o,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=Ld[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return jt.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Le(Ge.r*255,0,255))*65536+Math.round(Le(Ge.g*255,0,255))*256+Math.round(Le(Ge.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ge.copy(this),e);let i=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,f,d=(a+o)/2;if(a===o)c=0,f=0;else{let l=o-a;switch(f=d<=.5?l/(o+a):l/(2-o-a),o){case i:c=(s-r)/l+(s<r?6:0);break;case s:c=(r-i)/l+2;break;case r:c=(i-s)/l+4;break}c/=6}return t.h=c,t.s=f,t.l=d,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=nn){jt.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,s=Ge.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Xo);let i=Jr(Ui.h,Xo.h,e),s=Jr(Ui.s,Xo.s,e),r=Jr(Ui.l,Xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Ct;Ct.NAMES=Ld;var rg=0,gi=class extends zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ms(),this.name="",this.blending=Zs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=vl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_l&&(i.blendSrc=this.blendSrc),this.blendDst!==vl&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ye=class extends gi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new z,qo=new Ot,Fe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tf,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tf&&(t.usage=this.usage),t}};var sr=class extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ta=class extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},og=0,vn=new $t,nl=new xe,Vs=new z,pn=new Kn,Gr=new Kn,Pe=new z,ne=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?Ta:sr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,i){return vn.makeTranslation(t,e,i),this.applyMatrix4(vn),this}scale(t,e,i){return vn.makeScale(t,e,i),this.applyMatrix4(vn),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(pn.min,Gr.min),pn.expandByPoint(Pe),Pe.addVectors(pn.max,Gr.max),pn.expandByPoint(Pe)):(pn.expandByPoint(Gr.min),pn.expandByPoint(Gr.max))}pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let f=0,d=a.count;f<d;f++)Pe.fromBufferAttribute(a,f),c&&(Vs.fromBufferAttribute(t,f),Pe.add(Vs)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new z,c[R]=new z;let f=new z,d=new z,l=new z,h=new Ot,u=new Ot,p=new Ot,_=new z,g=new z;function m(R,T,A){f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,T),l.fromBufferAttribute(i,A),h.fromBufferAttribute(r,R),u.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),d.sub(f),l.sub(f),u.sub(h),p.sub(h);let L=1/(u.x*p.y-p.x*u.y);isFinite(L)&&(_.copy(d).multiplyScalar(p.y).addScaledVector(l,-u.y).multiplyScalar(L),g.copy(l).multiplyScalar(u.x).addScaledVector(d,-p.x).multiplyScalar(L),a[R].add(_),a[T].add(_),a[A].add(_),c[R].add(g),c[T].add(g),c[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,T=S.length;R<T;++R){let A=S[R],L=A.start,B=A.count;for(let v=L,b=L+B;v<b;v+=3)m(t.getX(v+0),t.getX(v+1),t.getX(v+2))}let y=new z,x=new z,w=new z,M=new z;function E(R){w.fromBufferAttribute(s,R),M.copy(w);let T=a[R];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),x.crossVectors(M,T);let L=x.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,T=S.length;R<T;++R){let A=S[R],L=A.start,B=A.count;for(let v=L,b=L+B;v<b;v+=3)E(t.getX(v+0)),E(t.getX(v+1)),E(t.getX(v+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,f=new z,d=new z,l=new z;if(t)for(let h=0,u=t.count;h<u;h+=3){let p=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),d.subVectors(o,r),l.subVectors(s,r),d.cross(l),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),f.fromBufferAttribute(i,g),a.add(d),c.add(d),f.add(d),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,f.x,f.y,f.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),l.subVectors(s,r),d.cross(l),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let f=a.array,d=a.itemSize,l=a.normalized,h=new f.constructor(c.length*d),u=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*d;for(let m=0;m<d;m++)h[p++]=f[u++]}return new Fe(h,d,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],f=t(c,i);e.setAttribute(a,f)}let r=this.morphAttributes;for(let a in r){let c=[],f=r[a];for(let d=0,l=f.length;d<l;d++){let h=f[d],u=t(h,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let f=i[c];t.data.attributes[c]=f.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],d=[];for(let l=0,h=f.length;l<h;l++){let u=f[l];d.push(u.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let r=t.morphAttributes;for(let f in r){let d=[],l=r[f];for(let h=0,u=l.length;h<u;h++)d.push(l[h].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let f=0,d=o.length;f<d;f++){let l=o[f];this.addGroup(l.start,l.count,l.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new $t,es=new us,$o=new Bn,yf=new z,Yo=new z,Zo=new z,Jo=new z,il=new z,Ko=new z,Mf=new z,jo=new z,Zt=class extends xe{constructor(t=new ne,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let c=0,f=r.length;c<f;c++){let d=a[c],l=r[c];d!==0&&(il.fromBufferAttribute(l,t),o?Ko.addScaledVector(il,d):Ko.addScaledVector(il.sub(e),d))}e.add(Ko)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),es.copy(t.ray).recast(t.near),!($o.containsPoint(es.origin)===!1&&(es.intersectSphere($o,yf)===null||es.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),es.copy(t.ray).applyMatrix4(vf),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,f=r.attributes.uv,d=r.attributes.uv1,l=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let g=h[p],m=o[g.materialIndex],S=Math.max(g.start,u.start),y=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=S,w=y;x<w;x+=3){let M=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);s=Qo(this,m,t,i,f,d,l,M,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let S=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=Qo(this,o,t,i,f,d,l,S,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let g=h[p],m=o[g.materialIndex],S=Math.max(g.start,u.start),y=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=S,w=y;x<w;x+=3){let M=x,E=x+1,R=x+2;s=Qo(this,m,t,i,f,d,l,M,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let S=g,y=g+1,x=g+2;s=Qo(this,o,t,i,f,d,l,S,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ag(n,t,e,i,s,r,o,a){let c;if(t.side===sn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;jo.copy(a),jo.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(jo);return f<e.near||f>e.far?null:{distance:f,point:jo.clone(),object:n}}function Qo(n,t,e,i,s,r,o,a,c,f){n.getVertexPosition(a,Yo),n.getVertexPosition(c,Zo),n.getVertexPosition(f,Jo);let d=ag(n,t,e,i,Yo,Zo,Jo,Mf);if(d){let l=new z;hi.getBarycoord(Mf,Yo,Zo,Jo,l),s&&(d.uv=hi.getInterpolatedAttribute(s,a,c,f,l,new Ot)),r&&(d.uv1=hi.getInterpolatedAttribute(r,a,c,f,l,new Ot)),o&&(d.normal=hi.getInterpolatedAttribute(o,a,c,f,l,new z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:c,c:f,normal:new z,materialIndex:0};hi.getNormal(Yo,Zo,Jo,h.normal),d.face=h,d.barycoord=l}return d}var pe=class n extends ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],f=[],d=[],l=[],h=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(l,2));function p(_,g,m,S,y,x,w,M,E,R,T){let A=x/E,L=w/R,B=x/2,v=w/2,b=M/2,P=E+1,U=R+1,O=0,D=0,Z=new z;for(let it=0;it<U;it++){let j=it*L-v;for(let ct=0;ct<P;ct++){let V=ct*A-B;Z[_]=V*S,Z[g]=j*y,Z[m]=b,f.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[m]=M>0?1:-1,d.push(Z.x,Z.y,Z.z),l.push(ct/E),l.push(1-it/R),O+=1}}for(let it=0;it<R;it++)for(let j=0;j<E;j++){let ct=h+j+P*it,V=h+j+P*(it+1),k=h+(j+1)+P*(it+1),F=h+(j+1)+P*it;c.push(ct,V,F),c.push(V,k,F),D+=6}a.addGroup(u,D,T),u+=D,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function qe(n){let t={};for(let e=0;e<n.length;e++){let i=rr(n[e]);for(let s in i)t[s]=i[s]}return t}function cg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var lg={clone:rr,merge:qe},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends gi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Aa=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new z,bf=new Ot,Sf=new Ot,mn=class extends Aa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,bf,Sf),e.subVectors(Sf,bf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,f=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/f,s*=o.width/c,i*=o.height/f}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,Gs=1,ah=class extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Hs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new mn(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let o=new mn(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let a=new mn(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let c=new mn(Hs,Gs,t,e);c.layers=this.layers,this.add(c);let f=new mn(Hs,Gs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let f of e)this.remove(f);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,f,d]=this.children,l=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,f),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(l,h,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ea=class extends rn{constructor(t,e,i,s,r,o,a,c,f,d){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,i,s,r,o,a,c,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ch=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pe(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Oi});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=Zn),new ah(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},sl=new z,fg=new z,dg=new qt,Fn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sl.subVectors(i,e).cross(fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(sl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dg.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Bn,ta=new z,io=class{constructor(t=new Fn,e=new Fn,i=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],f=s[4],d=s[5],l=s[6],h=s[7],u=s[8],p=s[9],_=s[10],g=s[11],m=s[12],S=s[13],y=s[14],x=s[15];if(i[0].setComponents(c-r,h-f,g-u,x-m).normalize(),i[1].setComponents(c+r,h+f,g+u,x+m).normalize(),i[2].setComponents(c+o,h+d,g+p,x+S).normalize(),i[3].setComponents(c-o,h-d,g-p,x-S).normalize(),i[4].setComponents(c-a,h-l,g-_,x-y).normalize(),e===ui)i[5].setComponents(c+a,h+l,g+_,x+y).normalize();else if(e===Ma)i[5].setComponents(a,l,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ud(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function pg(n){let t=new WeakMap;function e(a,c){let f=a.array,d=a.usage,l=f.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,f,d),a.onUploadCallback();let u;if(f instanceof Float32Array)u=n.FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)u=n.SHORT;else if(f instanceof Uint32Array)u=n.UNSIGNED_INT;else if(f instanceof Int32Array)u=n.INT;else if(f instanceof Int8Array)u=n.BYTE;else if(f instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:u,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:l}}function i(a,c,f){let d=c.array,l=c.updateRanges;if(n.bindBuffer(f,a),l.length===0)n.bufferSubData(f,0,d);else{l.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<l.length;u++){let p=l[h],_=l[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,l[h]=_)}l.length=h+1;for(let u=0,p=l.length;u<p;u++){let _=l[u];n.bufferSubData(f,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let f=t.get(a);if(f===void 0)t.set(a,e(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,a,c),f.version=a.version}}return{get:s,remove:r,update:o}}var bn=class n extends ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),f=a+1,d=c+1,l=t/a,h=e/c,u=[],p=[],_=[],g=[];for(let m=0;m<d;m++){let S=m*h-o;for(let y=0;y<f;y++){let x=y*l-r;p.push(x,-S,0),_.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){let y=S+f*m,x=S+f*(m+1),w=S+1+f*(m+1),M=S+1+f*m;u.push(y,x,M),u.push(x,w,M)}this.setIndex(u),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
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
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n1=`#ifdef USE_GRADIENTMAP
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
}`,i1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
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
#endif`,d1=`struct PhysicalMaterial {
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
}`,p1=`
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w1=`#if defined( USE_POINTS_UV )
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
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:xg,alphamap_pars_fragment:_g,alphatest_fragment:vg,alphatest_pars_fragment:yg,aomap_fragment:Mg,aomap_pars_fragment:bg,batching_pars_vertex:Sg,batching_vertex:wg,begin_vertex:Tg,beginnormal_vertex:Ag,bsdfs:Eg,iridescence_fragment:Cg,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Dg,color_fragment:Ug,color_pars_fragment:Ng,color_pars_vertex:Fg,color_vertex:Og,common:Bg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:zg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Hg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:qg,envmap_fragment:$g,envmap_common_pars_fragment:Yg,envmap_pars_fragment:Zg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:a1,envmap_vertex:Kg,fog_vertex:jg,fog_pars_vertex:Qg,fog_fragment:t1,fog_pars_fragment:e1,gradientmap_pars_fragment:n1,lightmap_pars_fragment:i1,lights_lambert_fragment:s1,lights_lambert_pars_fragment:r1,lights_pars_begin:o1,lights_toon_fragment:c1,lights_toon_pars_fragment:l1,lights_phong_fragment:h1,lights_phong_pars_fragment:u1,lights_physical_fragment:f1,lights_physical_pars_fragment:d1,lights_fragment_begin:p1,lights_fragment_maps:m1,lights_fragment_end:g1,logdepthbuf_fragment:x1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:y1,map_fragment:M1,map_pars_fragment:b1,map_particle_fragment:S1,map_particle_pars_fragment:w1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:A1,morphinstance_vertex:E1,morphcolor_vertex:C1,morphnormal_vertex:R1,morphtarget_pars_vertex:I1,morphtarget_vertex:P1,normal_fragment_begin:L1,normal_fragment_maps:D1,normal_pars_fragment:U1,normal_pars_vertex:N1,normal_vertex:F1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:k1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:V1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:W1,project_vertex:X1,dithering_fragment:q1,dithering_pars_fragment:$1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:K1,shadowmap_vertex:j1,shadowmask_pars_fragment:Q1,skinbase_vertex:tx,skinning_pars_vertex:ex,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ox,tonemapping_pars_fragment:ax,transmission_fragment:cx,transmission_pars_fragment:lx,uv_pars_fragment:hx,uv_pars_vertex:ux,uv_vertex:fx,worldpos_vertex:dx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:xx,cube_vert:_x,cube_frag:vx,depth_vert:yx,depth_frag:Mx,distanceRGBA_vert:bx,distanceRGBA_frag:Sx,equirect_vert:wx,equirect_frag:Tx,linedashed_vert:Ax,linedashed_frag:Ex,meshbasic_vert:Cx,meshbasic_frag:Rx,meshlambert_vert:Ix,meshlambert_frag:Px,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Ux,meshnormal_frag:Nx,meshphong_vert:Fx,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:kx,meshtoon_vert:zx,meshtoon_frag:Vx,points_vert:Hx,points_frag:Gx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:qx,sprite_frag:$x},yt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Yn={basic:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:qe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:qe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:qe([yt.points,yt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:qe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:qe([yt.common,yt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:qe([yt.sprite,yt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:qe([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:qe([yt.lights,yt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Yn.physical={uniforms:qe([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ea={r:0,b:0,g:0},is=new on,Yx=new $t;function Zx(n,t,e,i,s,r,o){let a=new Ct(0),c=r===!0?0:1,f,d,l=null,h=0,u=null;function p(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function _(S){let y=!1,x=p(S);x===null?m(a,c):x&&x.isColor&&(m(x,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,y){let x=p(y);x&&(x.isCubeTexture||x.mapping===Za)?(d===void 0&&(d=new Zt(new pe(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:rr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),is.copy(y.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(is)),d.material.toneMapped=jt.getTransfer(x.colorSpace)!==ae,(l!==x||h!==x.version||u!==n.toneMapping)&&(d.material.needsUpdate=!0,l=x,h=x.version,u=n.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(f===void 0&&(f=new Zt(new bn(2,2),new Mn({name:"BackgroundMaterial",uniforms:rr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=x,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.toneMapped=jt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),f.material.uniforms.uvTransform.value.copy(x.matrix),(l!==x||h!==x.version||u!==n.toneMapping)&&(f.material.needsUpdate=!0,l=x,h=x.version,u=n.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null))}function m(S,y){S.getRGB(ea,Dd(n)),i.buffers.color.setClear(ea.r,ea.g,ea.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(a,c)},render:_,addToRenderList:g}}function Jx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(A,L,B,v,b){let P=!1,U=l(v,B,L);r!==U&&(r=U,f(r.object)),P=u(A,v,B,b),P&&p(A,v,B,b),b!==null&&t.update(b,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,x(A,L,B,v),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))}function c(){return n.createVertexArray()}function f(A){return n.bindVertexArray(A)}function d(A){return n.deleteVertexArray(A)}function l(A,L,B){let v=B.wireframe===!0,b=i[A.id];b===void 0&&(b={},i[A.id]=b);let P=b[L.id];P===void 0&&(P={},b[L.id]=P);let U=P[v];return U===void 0&&(U=h(c()),P[v]=U),U}function h(A){let L=[],B=[],v=[];for(let b=0;b<e;b++)L[b]=0,B[b]=0,v[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:v,object:A,attributes:{},index:null}}function u(A,L,B,v){let b=r.attributes,P=L.attributes,U=0,O=B.getAttributes();for(let D in O)if(O[D].location>=0){let it=b[D],j=P[D];if(j===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),it===void 0||it.attribute!==j||j&&it.data!==j.data)return!0;U++}return r.attributesNum!==U||r.index!==v}function p(A,L,B,v){let b={},P=L.attributes,U=0,O=B.getAttributes();for(let D in O)if(O[D].location>=0){let it=P[D];it===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(it=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(it=A.instanceColor));let j={};j.attribute=it,it&&it.data&&(j.data=it.data),b[D]=j,U++}r.attributes=b,r.attributesNum=U,r.index=v}function _(){let A=r.newAttributes;for(let L=0,B=A.length;L<B;L++)A[L]=0}function g(A){m(A,0)}function m(A,L){let B=r.newAttributes,v=r.enabledAttributes,b=r.attributeDivisors;B[A]=1,v[A]===0&&(n.enableVertexAttribArray(A),v[A]=1),b[A]!==L&&(n.vertexAttribDivisor(A,L),b[A]=L)}function S(){let A=r.newAttributes,L=r.enabledAttributes;for(let B=0,v=L.length;B<v;B++)L[B]!==A[B]&&(n.disableVertexAttribArray(B),L[B]=0)}function y(A,L,B,v,b,P,U){U===!0?n.vertexAttribIPointer(A,L,B,b,P):n.vertexAttribPointer(A,L,B,v,b,P)}function x(A,L,B,v){_();let b=v.attributes,P=B.getAttributes(),U=L.defaultAttributeValues;for(let O in P){let D=P[O];if(D.location>=0){let Z=b[O];if(Z===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),Z!==void 0){let it=Z.normalized,j=Z.itemSize,ct=t.get(Z);if(ct===void 0)continue;let V=ct.buffer,k=ct.type,F=ct.bytesPerElement,Y=k===n.INT||k===n.UNSIGNED_INT||Z.gpuType===Xh;if(Z.isInterleavedBufferAttribute){let Q=Z.data,st=Q.stride,ft=Z.offset;if(Q.isInstancedInterleavedBuffer){for(let xt=0;xt<D.locationSize;xt++)m(D.location+xt,Q.meshPerAttribute);A.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<D.locationSize;xt++)g(D.location+xt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let xt=0;xt<D.locationSize;xt++)y(D.location+xt,j/D.locationSize,k,it,st*F,(ft+j/D.locationSize*xt)*F,Y)}else{if(Z.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q,Z.meshPerAttribute);A.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Q=0;Q<D.locationSize;Q++)g(D.location+Q);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Q=0;Q<D.locationSize;Q++)y(D.location+Q,j/D.locationSize,k,it,j*F,j/D.locationSize*Q*F,Y)}}else if(U!==void 0){let it=U[O];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(D.location,it);break;case 3:n.vertexAttrib3fv(D.location,it);break;case 4:n.vertexAttrib4fv(D.location,it);break;default:n.vertexAttrib1fv(D.location,it)}}}}S()}function w(){R();for(let A in i){let L=i[A];for(let B in L){let v=L[B];for(let b in v)d(v[b].object),delete v[b];delete L[B]}delete i[A]}}function M(A){if(i[A.id]===void 0)return;let L=i[A.id];for(let B in L){let v=L[B];for(let b in v)d(v[b].object),delete v[b];delete L[B]}delete i[A.id]}function E(A){for(let L in i){let B=i[L];if(B[A.id]===void 0)continue;let v=B[A.id];for(let b in v)d(v[b].object),delete v[b];delete B[A.id]}}function R(){T(),o=!0,r!==s&&(r=s,f(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Kx(n,t,e){let i;function s(f){i=f}function r(f,d){n.drawArrays(i,f,d),e.update(d,i,1)}function o(f,d,l){l!==0&&(n.drawArraysInstanced(i,f,d,l),e.update(d,i,l))}function a(f,d,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,d,0,l);let u=0;for(let p=0;p<l;p++)u+=d[p];e.update(u,i,1)}function c(f,d,l,h){if(l===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<f.length;p++)o(f[p],d[p],h[p]);else{u.multiDrawArraysInstancedWEBGL(i,f,0,d,0,h,0,l);let p=0;for(let _=0;_<l;_++)p+=d[_]*h[_];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==yn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==pi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==On&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=c(f);d!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let l=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:l,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:M}}function Qx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Fn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,h){let u=l.length!==0||h||i!==0||s;return s=h,i=l.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,h){e=d(l,h,0)},this.setState=function(l,h,u){let p=l.clippingPlanes,_=l.clipIntersection,g=l.clipShadows,m=n.get(l);if(!s||p===null||p.length===0||r&&!g)r?d(null):f();else{let S=r?0:i,y=S*4,x=m.clippingState||null;c.value=x,x=d(p,h,y,u);for(let w=0;w!==y;++w)x[w]=e[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(l,h,u,p){let _=l!==null?l.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=u+_*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(l[y]).applyMatrix4(S,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function t_(n){let t=new WeakMap;function e(o,a){return a===El?o.mapping=tr:a===Cl&&(o.mapping=er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===El||a===Cl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let f=new ch(c.height);return f.fromEquirectangularTexture(n,o),t.set(o,f),o.addEventListener("dispose",s),e(f.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var or=class extends Aa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,o=r+f*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$s=4,wf=[.125,.215,.35,.446,.526,.582],as=20,rl=new or,Tf=new Ct,ol=null,al=0,cl=0,ll=!1,rs=(1+Math.sqrt(5))/2,Ws=1/rs,Af=[new z(-rs,Ws,0),new z(rs,Ws,0),new z(-Ws,0,rs),new z(Ws,0,rs),new z(0,rs,-Ws),new z(0,rs,Ws),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Ca=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ol,al,cl),this._renderer.xr.enabled=ll,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:fo,format:yn,colorSpace:ur,depthBuffer:!1},s=Ef(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ef(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e_(r)),this._blurMaterial=n_(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,rl)}_sceneToCubeUV(t,e,i,s){let a=new mn(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,l=d.autoClear,h=d.toneMapping;d.getClearColor(Tf),d.toneMapping=Bi,d.autoClear=!1;let u=new ye({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),p=new Zt(new pe,u),_=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,_=!0):(u.color.copy(Tf),_=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,c[m],0),a.lookAt(f[m],0,0)):S===1?(a.up.set(0,0,c[m]),a.lookAt(0,f[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,f[m]));let y=this._cubeSize;na(s,S*y,m>2?y:0,y,y),d.setRenderTarget(s),_&&d.render(p,a),d.render(t,a)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=h,d.autoClear=l,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;na(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,rl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Af[(s-r-1)%Af.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,l=new Zt(this._lodPlanes[s],f),h=f.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*as-1),_=r/p,g=isFinite(r)?1+Math.floor(d*_):as;g>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);let m=[],S=0;for(let E=0;E<as;++E){let R=E/_,T=Math.exp(-R*R/2);m.push(T),E===0?S+=T:E<g&&(S+=2*T)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=p,h.mipInt.value=y-i;let x=this._sizeLods[s],w=3*x*(s>y-$s?s-y+$s:0),M=4*(this._cubeSize-x);na(e,w,M,3*x,2*x),c.setRenderTarget(e),c.render(l,rl)}};function e_(n){let t=[],e=[],i=[],s=n,r=n-$s+1+wf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-$s?c=wf[o-n+$s-1]:o===0&&(c=0),i.push(c);let f=1/(a-2),d=-f,l=1+f,h=[d,d,l,d,l,l,d,d,l,l,d,l],u=6,p=6,_=3,g=2,m=1,S=new Float32Array(_*p*u),y=new Float32Array(g*p*u),x=new Float32Array(m*p*u);for(let M=0;M<u;M++){let E=M%3*2/3-1,R=M>2?0:-1,T=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(T,_*p*M),y.set(h,g*p*M);let A=[M,M,M,M,M,M];x.set(A,m*p*M)}let w=new ne;w.setAttribute("position",new Fe(S,_)),w.setAttribute("uv",new Fe(y,g)),w.setAttribute("faceIndex",new Fe(x,m)),t.push(w),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ef(n,t,e){let i=new mi(n,t,e);return i.texture.mapping=Za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function n_(n,t,e){let i=new Float32Array(as),s=new z(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Cf(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Rf(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function i_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,f=c===El||c===Cl,d=c===tr||c===er;if(f||d){let l=t.get(a),h=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Ca(n)),l=f?e.fromEquirectangular(a,l):e.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),l.texture;if(l!==void 0)return l.texture;{let u=a.image;return f&&u&&u.height>0||d&&u&&s(u)?(e===null&&(e=new Ca(n)),l=f?e.fromEquirectangular(a):e.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let c=0,f=6;for(let d=0;d<f;d++)a[d]!==void 0&&c++;return c===f}function r(a){let c=a.target;c.removeEventListener("dispose",r);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function s_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$r("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function r_(n,t,e,i){let s={},r=new WeakMap;function o(l){let h=l.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);for(let p in h.morphAttributes){let _=h.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}h.removeEventListener("dispose",o),delete s[h.id];let u=r.get(h);u&&(t.remove(u),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(l,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(l){let h=l.attributes;for(let p in h)t.update(h[p],n.ARRAY_BUFFER);let u=l.morphAttributes;for(let p in u){let _=u[p];for(let g=0,m=_.length;g<m;g++)t.update(_[g],n.ARRAY_BUFFER)}}function f(l){let h=[],u=l.index,p=l.attributes.position,_=0;if(u!==null){let S=u.array;_=u.version;for(let y=0,x=S.length;y<x;y+=3){let w=S[y+0],M=S[y+1],E=S[y+2];h.push(w,M,M,E,E,w)}}else if(p!==void 0){let S=p.array;_=p.version;for(let y=0,x=S.length/3-1;y<x;y+=3){let w=y+0,M=y+1,E=y+2;h.push(w,M,M,E,E,w)}}else return;let g=new(Pd(h)?Ta:sr)(h,1);g.version=_;let m=r.get(l);m&&t.remove(m),r.set(l,g)}function d(l){let h=r.get(l);if(h){let u=l.index;u!==null&&h.version<u.version&&f(l)}else f(l);return r.get(l)}return{get:a,update:c,getWireframeAttribute:d}}function o_(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){n.drawElements(i,u,r,h*o),e.update(u,i,1)}function f(h,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,h*o,p),e.update(u,i,p))}function d(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,i,1)}function l(h,u,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)f(h[m]/o,u[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,h,0,_,0,p);let m=0;for(let S=0;S<p;S++)m+=u[S]*_[S];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function a_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function c_(n,t,e){let i=new WeakMap,s=new fe;function r(o,a,c){let f=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=d!==void 0?d.length:0,h=i.get(a);if(h===void 0||h.count!==l){let T=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*w*4*l),E=new wa(M,x,w,l);E.type=On,E.needsUpdate=!0;let R=y*4;for(let A=0;A<l;A++){let L=g[A],B=m[A],v=S[A],b=x*w*4*A;for(let P=0;P<L.count;P++){let U=P*R;u===!0&&(s.fromBufferAttribute(L,P),M[b+U+0]=s.x,M[b+U+1]=s.y,M[b+U+2]=s.z,M[b+U+3]=0),p===!0&&(s.fromBufferAttribute(B,P),M[b+U+4]=s.x,M[b+U+5]=s.y,M[b+U+6]=s.z,M[b+U+7]=0),_===!0&&(s.fromBufferAttribute(v,P),M[b+U+8]=s.x,M[b+U+9]=s.y,M[b+U+10]=s.z,M[b+U+11]=v.itemSize===4?s.w:1)}}h={count:l,texture:E,size:new Ot(x,w)},i.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<f.length;_++)u+=f[_];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",f)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function l_(n,t,e,i){let s=new WeakMap;function r(c){let f=i.render.frame,d=c.geometry,l=t.get(c,d);if(s.get(l)!==f&&(t.update(l),s.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return l}function o(){s=new WeakMap}function a(c){let f=c.target;f.removeEventListener("dispose",a),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:o}}var Ra=class extends rn{constructor(t,e,i,s,r,o,a,c,f,d=Js){if(d!==Js&&d!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Js&&(i=hs),i===void 0&&d===ir&&(i=nr),super(null,s,r,o,a,c,d,i,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=c!==void 0?c:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nd=new rn,If=new Ra(1,1),Fd=new wa,Od=new oh,Bd=new Ea,Pf=[],Lf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Nf=new Float32Array(4);function fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ee(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ce(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ka(n,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2fv(this.addr,t),Ce(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;n.uniform3fv(this.addr,t),Ce(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4fv(this.addr,t),Ce(e,t)}}function p_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,i))return;Nf.set(i),n.uniformMatrix2fv(this.addr,!1,Nf),Ce(e,i)}}function m_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),Ce(e,i)}}function g_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),Ce(e,i)}}function x_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2iv(this.addr,t),Ce(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;n.uniform3iv(this.addr,t),Ce(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4iv(this.addr,t),Ce(e,t)}}function M_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2uiv(this.addr,t),Ce(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;n.uniform3uiv(this.addr,t),Ce(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4uiv(this.addr,t),Ce(e,t)}}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(If.compareFunction=Id,r=If):r=Nd,e.setTexture2D(t||r,s)}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Od,s)}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bd,s)}function C_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fd,s)}function R_(n){switch(n){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return b_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return C_}}function I_(n,t){n.uniform1fv(this.addr,t)}function P_(n,t){let e=fr(t,this.size,2);n.uniform2fv(this.addr,e)}function L_(n,t){let e=fr(t,this.size,3);n.uniform3fv(this.addr,e)}function D_(n,t){let e=fr(t,this.size,4);n.uniform4fv(this.addr,e)}function U_(n,t){let e=fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function N_(n,t){let e=fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F_(n,t){let e=fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function O_(n,t){n.uniform1iv(this.addr,t)}function B_(n,t){n.uniform2iv(this.addr,t)}function k_(n,t){n.uniform3iv(this.addr,t)}function z_(n,t){n.uniform4iv(this.addr,t)}function V_(n,t){n.uniform1uiv(this.addr,t)}function H_(n,t){n.uniform2uiv(this.addr,t)}function G_(n,t){n.uniform3uiv(this.addr,t)}function W_(n,t){n.uniform4uiv(this.addr,t)}function X_(n,t,e){let i=this.cache,s=t.length,r=Ka(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nd,r[o])}function q_(n,t,e){let i=this.cache,s=t.length,r=Ka(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Od,r[o])}function $_(n,t,e){let i=this.cache,s=t.length,r=Ka(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bd,r[o])}function Y_(n,t,e){let i=this.cache,s=t.length,r=Ka(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function Z_(n){switch(n){case 5126:return I_;case 35664:return P_;case 35665:return L_;case 35666:return D_;case 35674:return U_;case 35675:return N_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return z_;case 5125:return V_;case 36294:return H_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Y_}}var lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=R_(e.type)}},hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z_(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},hl=/(\w+)(\])?(\[|\.)?/g;function Ff(n,t){n.seq.push(t),n.map[t.id]=t}function J_(n,t,e){let i=n.name,s=i.length;for(hl.lastIndex=0;;){let r=hl.exec(i),o=hl.lastIndex,a=r[1],c=r[2]==="]",f=r[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===s){Ff(e,f===void 0?new lh(a,n,t):new hh(a,n,t));break}else{let l=e.map[a];l===void 0&&(l=new uh(a),Ff(e,l)),e=l}}}var js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);J_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Of(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K_=37297,j_=0;function Q_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Bf=new qt;function tv(n){jt._getMatrix(Bf,jt.workingColorSpace,n);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case Ja:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Q_(n.getShaderSource(t),o)}else return s}function ev(n,t){let e=tv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nv(n,t){let e;switch(t){case u0:e="Linear";break;case f0:e="Reinhard";break;case d0:e="Cineon";break;case p0:e="ACESFilmic";break;case g0:e="AgX";break;case x0:e="Neutral";break;case m0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ia=new z;function iv(){jt.getLuminanceCoefficients(ia);let n=ia.x.toFixed(4),t=ia.y.toFixed(4),e=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function rv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ov(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Yr(n){return n!==""}function zf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(n){return n.replace(av,lv)}var cv=new Map;function lv(n,t){let e=Yt[t];if(e===void 0){let i=cv.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return fh(e)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(n){return n.replace(hv,uv)}function uv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function fv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===er&&(t="ENVMAP_MODE_REFRACTION"),t}function mv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _d:t="ENVMAP_BLENDING_MULTIPLY";break;case l0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function gv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function xv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=fv(e),f=dv(e),d=pv(e),l=mv(e),h=gv(e),u=sv(e),p=rv(r),_=s.createProgram(),g,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Yr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Yr).join(`
`),m.length>0&&(m+=`
`)):(g=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),m=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+l:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,ev("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),o=fh(o),o=zf(o,e),o=Vf(o,e),a=fh(a),a=zf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=S+g+o,x=S+m+a,w=Of(s,s.VERTEX_SHADER,y),M=Of(s,s.FRAGMENT_SHADER,x);s.attachShader(_,w),s.attachShader(_,M),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(L){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(_).trim(),v=s.getShaderInfoLog(w).trim(),b=s.getShaderInfoLog(M).trim(),P=!0,U=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,M);else{let O=kf(s,w,"vertex"),D=kf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+O+`
`+D)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(v===""||b==="")&&(U=!1);U&&(L.diagnostics={runnable:P,programLog:B,vertexShader:{log:v,prefix:g},fragmentShader:{log:b,prefix:m}})}s.deleteShader(w),s.deleteShader(M),R=new js(s,_),T=ov(s,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,K_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=M,this}var _v=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ph(t),e.set(t,i)),i}},ph=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function vv(n,t,e,i,s,r,o){let a=new no,c=new dh,f=new Set,d=[],l=s.logarithmicDepthBuffer,h=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return f.add(T),T===0?"uv":`uv${T}`}function g(T,A,L,B,v){let b=B.fog,P=v.geometry,U=T.isMeshStandardMaterial?B.environment:null,O=(T.isMeshStandardMaterial?e:t).get(T.envMap||U),D=O&&O.mapping===Za?O.image.height:null,Z=p[T.type];T.precision!==null&&(u=s.getMaxPrecision(T.precision),u!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",u,"instead."));let it=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=it!==void 0?it.length:0,ct=0;P.morphAttributes.position!==void 0&&(ct=1),P.morphAttributes.normal!==void 0&&(ct=2),P.morphAttributes.color!==void 0&&(ct=3);let V,k,F,Y;if(Z){let se=Yn[Z];V=se.vertexShader,k=se.fragmentShader}else V=T.vertexShader,k=T.fragmentShader,c.update(T),F=c.getVertexShaderID(T),Y=c.getFragmentShaderID(T);let Q=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),ft=v.isInstancedMesh===!0,xt=v.isBatchedMesh===!0,Rt=!!T.map,At=!!T.matcap,Ht=!!O,H=!!T.aoMap,rt=!!T.lightMap,lt=!!T.bumpMap,tt=!!T.normalMap,ht=!!T.displacementMap,It=!!T.emissiveMap,pt=!!T.metalnessMap,N=!!T.roughnessMap,C=T.anisotropy>0,q=T.clearcoat>0,nt=T.dispersion>0,ut=T.iridescence>0,ot=T.sheen>0,Pt=T.transmission>0,_t=C&&!!T.anisotropyMap,Et=q&&!!T.clearcoatMap,Kt=q&&!!T.clearcoatNormalMap,$=q&&!!T.clearcoatRoughnessMap,dt=ut&&!!T.iridescenceMap,Lt=ut&&!!T.iridescenceThicknessMap,kt=ot&&!!T.sheenColorMap,bt=ot&&!!T.sheenRoughnessMap,Jt=!!T.specularMap,zt=!!T.specularColorMap,ie=!!T.specularIntensityMap,G=Pt&&!!T.transmissionMap,vt=Pt&&!!T.thicknessMap,et=!!T.gradientMap,at=!!T.alphaMap,Mt=T.alphaTest>0,St=!!T.alphaHash,Wt=!!T.extensions,ge=Bi;T.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ge=n.toneMapping);let Ve={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:V,fragmentShader:k,defines:T.defines,customVertexShaderID:F,customFragmentShaderID:Y,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:u,batching:xt,batchingColor:xt&&v._colorsTexture!==null,instancing:ft,instancingColor:ft&&v.instanceColor!==null,instancingMorph:ft&&v.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ur,alphaToCoverage:!!T.alphaToCoverage,map:Rt,matcap:At,envMap:Ht,envMapMode:Ht&&O.mapping,envMapCubeUVHeight:D,aoMap:H,lightMap:rt,bumpMap:lt,normalMap:tt,displacementMap:h&&ht,emissiveMap:It,normalMapObjectSpace:tt&&T.normalMapType===b0,normalMapTangentSpace:tt&&T.normalMapType===Rd,metalnessMap:pt,roughnessMap:N,anisotropy:C,anisotropyMap:_t,clearcoat:q,clearcoatMap:Et,clearcoatNormalMap:Kt,clearcoatRoughnessMap:$,dispersion:nt,iridescence:ut,iridescenceMap:dt,iridescenceThicknessMap:Lt,sheen:ot,sheenColorMap:kt,sheenRoughnessMap:bt,specularMap:Jt,specularColorMap:zt,specularIntensityMap:ie,transmission:Pt,transmissionMap:G,thicknessMap:vt,gradientMap:et,opaque:T.transparent===!1&&T.blending===Zs&&T.alphaToCoverage===!1,alphaMap:at,alphaTest:Mt,alphaHash:St,combine:T.combine,mapUv:Rt&&_(T.map.channel),aoMapUv:H&&_(T.aoMap.channel),lightMapUv:rt&&_(T.lightMap.channel),bumpMapUv:lt&&_(T.bumpMap.channel),normalMapUv:tt&&_(T.normalMap.channel),displacementMapUv:ht&&_(T.displacementMap.channel),emissiveMapUv:It&&_(T.emissiveMap.channel),metalnessMapUv:pt&&_(T.metalnessMap.channel),roughnessMapUv:N&&_(T.roughnessMap.channel),anisotropyMapUv:_t&&_(T.anisotropyMap.channel),clearcoatMapUv:Et&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:bt&&_(T.sheenRoughnessMap.channel),specularMapUv:Jt&&_(T.specularMap.channel),specularColorMapUv:zt&&_(T.specularColorMap.channel),specularIntensityMapUv:ie&&_(T.specularIntensityMap.channel),transmissionMapUv:G&&_(T.transmissionMap.channel),thicknessMapUv:vt&&_(T.thicknessMap.channel),alphaMapUv:at&&_(T.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(tt||C),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!P.attributes.uv&&(Rt||at),fog:!!b,useFog:T.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:st,skinning:v.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ct,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:Rt&&T.map.isVideoTexture===!0&&jt.getTransfer(T.map.colorSpace)===ae,decodeVideoTextureEmissive:It&&T.emissiveMap.isVideoTexture===!0&&jt.getTransfer(T.emissiveMap.colorSpace)===ae,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===$e,flipSided:T.side===sn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Wt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&T.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ve.vertexUv1s=f.has(1),Ve.vertexUv2s=f.has(2),Ve.vertexUv3s=f.has(3),f.clear(),Ve}function m(T){let A=[];if(T.shaderID?A.push(T.shaderID):(A.push(T.customVertexShaderID),A.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)A.push(L),A.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(S(A,T),y(A,T),A.push(n.outputColorSpace)),A.push(T.customProgramCacheKey),A.join()}function S(T,A){T.push(A.precision),T.push(A.outputColorSpace),T.push(A.envMapMode),T.push(A.envMapCubeUVHeight),T.push(A.mapUv),T.push(A.alphaMapUv),T.push(A.lightMapUv),T.push(A.aoMapUv),T.push(A.bumpMapUv),T.push(A.normalMapUv),T.push(A.displacementMapUv),T.push(A.emissiveMapUv),T.push(A.metalnessMapUv),T.push(A.roughnessMapUv),T.push(A.anisotropyMapUv),T.push(A.clearcoatMapUv),T.push(A.clearcoatNormalMapUv),T.push(A.clearcoatRoughnessMapUv),T.push(A.iridescenceMapUv),T.push(A.iridescenceThicknessMapUv),T.push(A.sheenColorMapUv),T.push(A.sheenRoughnessMapUv),T.push(A.specularMapUv),T.push(A.specularColorMapUv),T.push(A.specularIntensityMapUv),T.push(A.transmissionMapUv),T.push(A.thicknessMapUv),T.push(A.combine),T.push(A.fogExp2),T.push(A.sizeAttenuation),T.push(A.morphTargetsCount),T.push(A.morphAttributeCount),T.push(A.numDirLights),T.push(A.numPointLights),T.push(A.numSpotLights),T.push(A.numSpotLightMaps),T.push(A.numHemiLights),T.push(A.numRectAreaLights),T.push(A.numDirLightShadows),T.push(A.numPointLightShadows),T.push(A.numSpotLightShadows),T.push(A.numSpotLightShadowsWithMaps),T.push(A.numLightProbes),T.push(A.shadowMapType),T.push(A.toneMapping),T.push(A.numClippingPlanes),T.push(A.numClipIntersection),T.push(A.depthPacking)}function y(T,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let A=p[T.type],L;if(A){let B=Yn[A];L=lg.clone(B.uniforms)}else L=T.uniforms;return L}function w(T,A){let L;for(let B=0,v=d.length;B<v;B++){let b=d[B];if(b.cacheKey===A){L=b,++L.usedTimes;break}}return L===void 0&&(L=new xv(n,A,T,r),d.push(L)),L}function M(T){if(--T.usedTimes===0){let A=d.indexOf(T);d[A]=d[d.length-1],d.pop(),T.destroy()}}function E(T){c.remove(T)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:d,dispose:R}}function yv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Mv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(l,h,u,p,_,g){let m=n[t];return m===void 0?(m={id:l.id,object:l,geometry:h,material:u,groupOrder:p,renderOrder:l.renderOrder,z:_,group:g},n[t]=m):(m.id=l.id,m.object=l,m.geometry=h,m.material=u,m.groupOrder=p,m.renderOrder=l.renderOrder,m.z=_,m.group=g),t++,m}function a(l,h,u,p,_,g){let m=o(l,h,u,p,_,g);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(l,h,u,p,_,g){let m=o(l,h,u,p,_,g);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function f(l,h){e.length>1&&e.sort(l||Mv),i.length>1&&i.sort(h||Wf),s.length>1&&s.sort(h||Wf)}function d(){for(let l=t,h=n.length;l<h;l++){let u=n[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:d,sort:f}}function bv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xf,n.set(i,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ct};break;case"SpotLight":e={position:new z,direction:new z,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function wv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Tv=0;function Av(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ev(n){let t=new Sv,e=wv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new z);let s=new z,r=new $t,o=new $t;function a(f){let d=0,l=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let u=0,p=0,_=0,g=0,m=0,S=0,y=0,x=0,w=0,M=0,E=0;f.sort(Av);for(let T=0,A=f.length;T<A;T++){let L=f[T],B=L.color,v=L.intensity,b=L.distance,P=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=B.r*v,l+=B.g*v,h+=B.b*v;else if(L.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(L.sh.coefficients[U],v);E++}else if(L.isDirectionalLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,D=e.get(L);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,i.directionalShadow[u]=D,i.directionalShadowMap[u]=P,i.directionalShadowMatrix[u]=L.shadow.matrix,S++}i.directional[u]=U,u++}else if(L.isSpotLight){let U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(B).multiplyScalar(v),U.distance=b,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,i.spot[_]=U;let O=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,O.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[_]=O.matrix,L.castShadow){let D=e.get(L);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=P,x++}_++}else if(L.isRectAreaLight){let U=t.get(L);U.color.copy(B).multiplyScalar(v),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=U,g++}else if(L.isPointLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let O=L.shadow,D=e.get(L);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,D.shadowCameraNear=O.camera.near,D.shadowCameraFar=O.camera.far,i.pointShadow[p]=D,i.pointShadowMap[p]=P,i.pointShadowMatrix[p]=L.shadow.matrix,y++}i.point[p]=U,p++}else if(L.isHemisphereLight){let U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(v),U.groundColor.copy(L.groundColor).multiplyScalar(v),i.hemi[m]=U,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=l,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==u||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==S||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==w||R.numLightProbes!==E)&&(i.directional.length=u,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,R.directionalLength=u,R.pointLength=p,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=S,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=w,R.numLightProbes=E,i.version=Tv++)}function c(f,d){let l=0,h=0,u=0,p=0,_=0,g=d.matrixWorldInverse;for(let m=0,S=f.length;m<S;m++){let y=f[m];if(y.isDirectionalLight){let x=i.directional[l];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),l++}else if(y.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function qf(n){let t=new Ev(n),e=[],i=[];function s(d){f.camera=d,e.length=0,i.length=0}function r(d){e.push(d)}function o(d){i.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qf(n),t.set(s,[a])):r>=o.length?(a=new qf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var mh=class extends gi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gh=class extends gi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Pv(n,t,e){let i=new io,s=new Ot,r=new Ot,o=new fe,a=new mh({depthPacking:M0}),c=new gh,f={},d=e.maxTextureSize,l={[ki]:sn,[sn]:ki,[$e]:$e},h=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Rv,fragmentShader:Iv}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new ne;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xd;let m=this.type;this.render=function(M,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let T=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Oi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let v=m!==li&&this.type===li,b=m===li&&this.type!==li;for(let P=0,U=M.length;P<U;P++){let O=M[P],D=O.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Z=D.getFrameExtents();if(s.multiply(Z),r.copy(D.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Z.x),s.x=r.x*Z.x,D.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Z.y),s.y=r.y*Z.y,D.mapSize.y=r.y)),D.map===null||v===!0||b===!0){let j=this.type!==li?{minFilter:gn,magFilter:gn}:{};D.map!==null&&D.map.dispose(),D.map=new mi(s.x,s.y,j),D.map.texture.name=O.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let it=D.getViewportCount();for(let j=0;j<it;j++){let ct=D.getViewport(j);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),B.viewport(o),D.updateMatrices(O,j),i=D.getFrustum(),x(E,R,D.camera,O,this.type)}D.isPointLightShadow!==!0&&this.type===li&&S(D,R),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(T,A,L)};function S(M,E){let R=t.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new mi(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,R,h,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,R,u,_,null)}function y(M,E,R,T){let A=null,L=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let B=A.uuid,v=E.uuid,b=f[B];b===void 0&&(b={},f[B]=b);let P=b[v];P===void 0&&(P=A.clone(),b[v]=P,E.addEventListener("dispose",w)),A=P}if(A.visible=E.visible,A.wireframe=E.wireframe,T===li?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:l[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,R.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=R}return A}function x(M,E,R,T,A){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===li)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let v=t.update(M),b=M.material;if(Array.isArray(b)){let P=v.groups;for(let U=0,O=P.length;U<O;U++){let D=P[U],Z=b[D.materialIndex];if(Z&&Z.visible){let it=y(M,Z,T,A);M.onBeforeShadow(n,M,E,R,v,it,D),n.renderBufferDirect(R,null,v,it,M,D),M.onAfterShadow(n,M,E,R,v,it,D)}}}else if(b.visible){let P=y(M,b,T,A);M.onBeforeShadow(n,M,E,R,v,P,null),n.renderBufferDirect(R,null,v,P,M,null),M.onAfterShadow(n,M,E,R,v,P,null)}}let B=M.children;for(let v=0,b=B.length;v<b;v++)x(B[v],E,R,T,A)}function w(M){M.target.removeEventListener("dispose",w);for(let R in f){let T=f[R],A=M.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}var Lv={[yl]:Ml,[bl]:Tl,[Sl]:Al,[Qs]:wl,[Ml]:yl,[Tl]:bl,[Al]:Sl,[wl]:Qs};function Dv(n,t){function e(){let G=!1,vt=new fe,et=null,at=new fe(0,0,0,0);return{setMask:function(Mt){et!==Mt&&!G&&(n.colorMask(Mt,Mt,Mt,Mt),et=Mt)},setLocked:function(Mt){G=Mt},setClear:function(Mt,St,Wt,ge,Ve){Ve===!0&&(Mt*=ge,St*=ge,Wt*=ge),vt.set(Mt,St,Wt,ge),at.equals(vt)===!1&&(n.clearColor(Mt,St,Wt,ge),at.copy(vt))},reset:function(){G=!1,et=null,at.set(-1,0,0,0)}}}function i(){let G=!1,vt=!1,et=null,at=null,Mt=null;return{setReversed:function(St){if(vt!==St){let Wt=t.get("EXT_clip_control");vt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let ge=Mt;Mt=null,this.setClear(ge)}vt=St},getReversed:function(){return vt},setTest:function(St){St?Q(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(St){et!==St&&!G&&(n.depthMask(St),et=St)},setFunc:function(St){if(vt&&(St=Lv[St]),at!==St){switch(St){case yl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case Sl:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case Tl:n.depthFunc(n.GREATER);break;case Al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=St}},setLocked:function(St){G=St},setClear:function(St){Mt!==St&&(vt&&(St=1-St),n.clearDepth(St),Mt=St)},reset:function(){G=!1,et=null,at=null,Mt=null,vt=!1}}}function s(){let G=!1,vt=null,et=null,at=null,Mt=null,St=null,Wt=null,ge=null,Ve=null;return{setTest:function(se){G||(se?Q(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(se){vt!==se&&!G&&(n.stencilMask(se),vt=se)},setFunc:function(se,Pn,ni){(et!==se||at!==Pn||Mt!==ni)&&(n.stencilFunc(se,Pn,ni),et=se,at=Pn,Mt=ni)},setOp:function(se,Pn,ni){(St!==se||Wt!==Pn||ge!==ni)&&(n.stencilOp(se,Pn,ni),St=se,Wt=Pn,ge=ni)},setLocked:function(se){G=se},setClear:function(se){Ve!==se&&(n.clearStencil(se),Ve=se)},reset:function(){G=!1,vt=null,et=null,at=null,Mt=null,St=null,Wt=null,ge=null,Ve=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,f=new WeakMap,d={},l={},h=new WeakMap,u=[],p=null,_=!1,g=null,m=null,S=null,y=null,x=null,w=null,M=null,E=new Ct(0,0,0),R=0,T=!1,A=null,L=null,B=null,v=null,b=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=O>=1):D.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=O>=2);let Z=null,it={},j=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),V=new fe().fromArray(j),k=new fe().fromArray(ct);function F(G,vt,et,at){let Mt=new Uint8Array(4),St=n.createTexture();n.bindTexture(G,St),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<et;Wt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(vt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return St}let Y={};Y[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Qs),lt(!1),tt(qu),Q(n.CULL_FACE),H(Oi);function Q(G){d[G]!==!0&&(n.enable(G),d[G]=!0)}function st(G){d[G]!==!1&&(n.disable(G),d[G]=!1)}function ft(G,vt){return l[G]!==vt?(n.bindFramebuffer(G,vt),l[G]=vt,G===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=vt),G===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function xt(G,vt){let et=u,at=!1;if(G){et=h.get(vt),et===void 0&&(et=[],h.set(vt,et));let Mt=G.textures;if(et.length!==Mt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Wt=Mt.length;St<Wt;St++)et[St]=n.COLOR_ATTACHMENT0+St;et.length=Mt.length,at=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,at=!0);at&&n.drawBuffers(et)}function Rt(G){return p!==G?(n.useProgram(G),p=G,!0):!1}let At={[os]:n.FUNC_ADD,[qm]:n.FUNC_SUBTRACT,[$m]:n.FUNC_REVERSE_SUBTRACT};At[Ym]=n.MIN,At[Zm]=n.MAX;let Ht={[Jm]:n.ZERO,[Km]:n.ONE,[jm]:n.SRC_COLOR,[_l]:n.SRC_ALPHA,[s0]:n.SRC_ALPHA_SATURATE,[n0]:n.DST_COLOR,[t0]:n.DST_ALPHA,[Qm]:n.ONE_MINUS_SRC_COLOR,[vl]:n.ONE_MINUS_SRC_ALPHA,[i0]:n.ONE_MINUS_DST_COLOR,[e0]:n.ONE_MINUS_DST_ALPHA,[r0]:n.CONSTANT_COLOR,[o0]:n.ONE_MINUS_CONSTANT_COLOR,[a0]:n.CONSTANT_ALPHA,[c0]:n.ONE_MINUS_CONSTANT_ALPHA};function H(G,vt,et,at,Mt,St,Wt,ge,Ve,se){if(G===Oi){_===!0&&(st(n.BLEND),_=!1);return}if(_===!1&&(Q(n.BLEND),_=!0),G!==Xm){if(G!==g||se!==T){if((m!==os||x!==os)&&(n.blendEquation(n.FUNC_ADD),m=os,x=os),se)switch(G){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case di:n.blendFunc(n.ONE,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case di:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,y=null,w=null,M=null,E.set(0,0,0),R=0,g=G,T=se}return}Mt=Mt||vt,St=St||et,Wt=Wt||at,(vt!==m||Mt!==x)&&(n.blendEquationSeparate(At[vt],At[Mt]),m=vt,x=Mt),(et!==S||at!==y||St!==w||Wt!==M)&&(n.blendFuncSeparate(Ht[et],Ht[at],Ht[St],Ht[Wt]),S=et,y=at,w=St,M=Wt),(ge.equals(E)===!1||Ve!==R)&&(n.blendColor(ge.r,ge.g,ge.b,Ve),E.copy(ge),R=Ve),g=G,T=!1}function rt(G,vt){G.side===$e?st(n.CULL_FACE):Q(n.CULL_FACE);let et=G.side===sn;vt&&(et=!et),lt(et),G.blending===Zs&&G.transparent===!1?H(Oi):H(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let at=G.stencilWrite;a.setTest(at),at&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),It(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(G){A!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),A=G)}function tt(G){G!==Gm?(Q(n.CULL_FACE),G!==L&&(G===qu?n.cullFace(n.BACK):G===Wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),L=G}function ht(G){G!==B&&(U&&n.lineWidth(G),B=G)}function It(G,vt,et){G?(Q(n.POLYGON_OFFSET_FILL),(v!==vt||b!==et)&&(n.polygonOffset(vt,et),v=vt,b=et)):st(n.POLYGON_OFFSET_FILL)}function pt(G){G?Q(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function N(G){G===void 0&&(G=n.TEXTURE0+P-1),Z!==G&&(n.activeTexture(G),Z=G)}function C(G,vt,et){et===void 0&&(Z===null?et=n.TEXTURE0+P-1:et=Z);let at=it[et];at===void 0&&(at={type:void 0,texture:void 0},it[et]=at),(at.type!==G||at.texture!==vt)&&(Z!==et&&(n.activeTexture(et),Z=et),n.bindTexture(G,vt||Y[G]),at.type=G,at.texture=vt)}function q(){let G=it[Z];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Kt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(G){V.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),V.copy(G))}function bt(G){k.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),k.copy(G))}function Jt(G,vt){let et=f.get(vt);et===void 0&&(et=new WeakMap,f.set(vt,et));let at=et.get(G);at===void 0&&(at=n.getUniformBlockIndex(vt,G.name),et.set(G,at))}function zt(G,vt){let at=f.get(vt).get(G);c.get(vt)!==at&&(n.uniformBlockBinding(vt,at,G.__bindingPointIndex),c.set(vt,at))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Z=null,it={},l={},h=new WeakMap,u=[],p=null,_=!1,g=null,m=null,S=null,y=null,x=null,w=null,M=null,E=new Ct(0,0,0),R=0,T=!1,A=null,L=null,B=null,v=null,b=null,V.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:st,bindFramebuffer:ft,drawBuffers:xt,useProgram:Rt,setBlending:H,setMaterial:rt,setFlipSided:lt,setCullFace:tt,setLineWidth:ht,setPolygonOffset:It,setScissorTest:pt,activeTexture:N,bindTexture:C,unbindTexture:q,compressedTexImage2D:nt,compressedTexImage3D:ut,texImage2D:dt,texImage3D:Lt,updateUBOMapping:Jt,uniformBlockBinding:zt,texStorage2D:Kt,texStorage3D:$,texSubImage2D:ot,texSubImage3D:Pt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Et,scissor:kt,viewport:bt,reset:ie}}function $f(n,t,e,i){let s=Uv(i);switch(e){case Sd:return n*t;case Td:return n*t;case Ad:return n*t*2;case Yh:return n*t/s.components*s.byteLength;case Zh:return n*t/s.components*s.byteLength;case Ed:return n*t*2/s.components*s.byteLength;case Jh:return n*t*2/s.components*s.byteLength;case wd:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case Kh:return n*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xa:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Ul:return Math.max(n,16)*Math.max(t,8)/4;case Pl:case Dl:return Math.max(n,8)*Math.max(t,8)/2;case Nl:case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case va:case jl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Cd:case th:return Math.ceil(n/4)*Math.ceil(t/4)*8;case eh:case nh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uv(n){switch(n){case pi:case yd:return{byteLength:1,components:1};case to:case Md:case fo:return{byteLength:2,components:1};case qh:case $h:return{byteLength:2,components:4};case hs:case Xh:case On:return{byteLength:4,components:1};case bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Nv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ot,d=new WeakMap,l,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,C){return u?new OffscreenCanvas(N,C):ba("canvas")}function _(N,C,q){let nt=1,ut=pt(N);if((ut.width>q||ut.height>q)&&(nt=q/Math.max(ut.width,ut.height)),nt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ot=Math.floor(nt*ut.width),Pt=Math.floor(nt*ut.height);l===void 0&&(l=p(ot,Pt));let _t=C?p(ot,Pt):l;return _t.width=ot,_t.height=Pt,_t.getContext("2d").drawImage(N,0,0,ot,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ot+"x"+Pt+")."),_t}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){n.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,C,q,nt,ut=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ot=C;if(C===n.RED&&(q===n.FLOAT&&(ot=n.R32F),q===n.HALF_FLOAT&&(ot=n.R16F),q===n.UNSIGNED_BYTE&&(ot=n.R8)),C===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.R8UI),q===n.UNSIGNED_SHORT&&(ot=n.R16UI),q===n.UNSIGNED_INT&&(ot=n.R32UI),q===n.BYTE&&(ot=n.R8I),q===n.SHORT&&(ot=n.R16I),q===n.INT&&(ot=n.R32I)),C===n.RG&&(q===n.FLOAT&&(ot=n.RG32F),q===n.HALF_FLOAT&&(ot=n.RG16F),q===n.UNSIGNED_BYTE&&(ot=n.RG8)),C===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RG8UI),q===n.UNSIGNED_SHORT&&(ot=n.RG16UI),q===n.UNSIGNED_INT&&(ot=n.RG32UI),q===n.BYTE&&(ot=n.RG8I),q===n.SHORT&&(ot=n.RG16I),q===n.INT&&(ot=n.RG32I)),C===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),q===n.UNSIGNED_INT&&(ot=n.RGB32UI),q===n.BYTE&&(ot=n.RGB8I),q===n.SHORT&&(ot=n.RGB16I),q===n.INT&&(ot=n.RGB32I)),C===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),q===n.UNSIGNED_INT&&(ot=n.RGBA32UI),q===n.BYTE&&(ot=n.RGBA8I),q===n.SHORT&&(ot=n.RGBA16I),q===n.INT&&(ot=n.RGBA32I)),C===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),C===n.RGBA){let Pt=ut?Ja:jt.getTransfer(nt);q===n.FLOAT&&(ot=n.RGBA32F),q===n.HALF_FLOAT&&(ot=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ot=Pt===ae?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(N,C){let q;return N?C===null||C===hs||C===nr?q=n.DEPTH24_STENCIL8:C===On?q=n.DEPTH32F_STENCIL8:C===to&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===hs||C===nr?q=n.DEPTH_COMPONENT24:C===On?q=n.DEPTH_COMPONENT32F:C===to&&(q=n.DEPTH_COMPONENT16),q}function w(N,C){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==gn&&N.minFilter!==Zn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function M(N){let C=N.target;C.removeEventListener("dispose",M),R(C),C.isVideoTexture&&d.delete(C)}function E(N){let C=N.target;C.removeEventListener("dispose",E),A(C)}function R(N){let C=i.get(N);if(C.__webglInit===void 0)return;let q=N.source,nt=h.get(q);if(nt){let ut=nt[C.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&T(N),Object.keys(nt).length===0&&h.delete(q)}i.remove(N)}function T(N){let C=i.get(N);n.deleteTexture(C.__webglTexture);let q=N.source,nt=h.get(q);delete nt[C.__cacheKey],o.memory.textures--}function A(N){let C=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(C.__webglFramebuffer[nt]))for(let ut=0;ut<C.__webglFramebuffer[nt].length;ut++)n.deleteFramebuffer(C.__webglFramebuffer[nt][ut]);else n.deleteFramebuffer(C.__webglFramebuffer[nt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[nt])}else{if(Array.isArray(C.__webglFramebuffer))for(let nt=0;nt<C.__webglFramebuffer.length;nt++)n.deleteFramebuffer(C.__webglFramebuffer[nt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let nt=0;nt<C.__webglColorRenderbuffer.length;nt++)C.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[nt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=N.textures;for(let nt=0,ut=q.length;nt<ut;nt++){let ot=i.get(q[nt]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(q[nt])}i.remove(N)}let L=0;function B(){L=0}function v(){let N=L;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),L+=1,N}function b(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function P(N,C){let q=i.get(N);if(N.isVideoTexture&&ht(N),N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){let nt=N.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(q,N,C);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+C)}function U(N,C){let q=i.get(N);if(N.version>0&&q.__version!==N.version){k(q,N,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+C)}function O(N,C){let q=i.get(N);if(N.version>0&&q.__version!==N.version){k(q,N,C);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+C)}function D(N,C){let q=i.get(N);if(N.version>0&&q.__version!==N.version){F(q,N,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+C)}let Z={[Rl]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},it={[gn]:n.NEAREST,[v0]:n.NEAREST_MIPMAP_NEAREST,[Oo]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Oc]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},j={[S0]:n.NEVER,[R0]:n.ALWAYS,[w0]:n.LESS,[Id]:n.LEQUAL,[T0]:n.EQUAL,[C0]:n.GEQUAL,[A0]:n.GREATER,[E0]:n.NOTEQUAL};function ct(N,C){if(C.type===On&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Zn||C.magFilter===Oc||C.magFilter===Oo||C.magFilter===ls||C.minFilter===Zn||C.minFilter===Oc||C.minFilter===Oo||C.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Z[C.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Z[C.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Z[C.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,it[C.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,it[C.minFilter]),C.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,j[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gn||C.minFilter!==Oo&&C.minFilter!==ls||C.type===On&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function V(N,C){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",M));let nt=C.source,ut=h.get(nt);ut===void 0&&(ut={},h.set(nt,ut));let ot=b(C);if(ot!==N.__cacheKey){ut[ot]===void 0&&(ut[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ut[ot].usedTimes++;let Pt=ut[N.__cacheKey];Pt!==void 0&&(ut[N.__cacheKey].usedTimes--,Pt.usedTimes===0&&T(C)),N.__cacheKey=ot,N.__webglTexture=ut[ot].texture}return q}function k(N,C,q){let nt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(nt=n.TEXTURE_3D);let ut=V(N,C),ot=C.source;e.bindTexture(nt,N.__webglTexture,n.TEXTURE0+q);let Pt=i.get(ot);if(ot.version!==Pt.__version||ut===!0){e.activeTexture(n.TEXTURE0+q);let _t=jt.getPrimaries(jt.workingColorSpace),Et=C.colorSpace===Fi?null:jt.getPrimaries(C.colorSpace),Kt=C.colorSpace===Fi||_t===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let $=_(C.image,!1,s.maxTextureSize);$=It(C,$);let dt=r.convert(C.format,C.colorSpace),Lt=r.convert(C.type),kt=y(C.internalFormat,dt,Lt,C.colorSpace,C.isVideoTexture);ct(nt,C);let bt,Jt=C.mipmaps,zt=C.isVideoTexture!==!0,ie=Pt.__version===void 0||ut===!0,G=ot.dataReady,vt=w(C,$);if(C.isDepthTexture)kt=x(C.format===ir,C.type),ie&&(zt?e.texStorage2D(n.TEXTURE_2D,1,kt,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,kt,$.width,$.height,0,dt,Lt,null));else if(C.isDataTexture)if(Jt.length>0){zt&&ie&&e.texStorage2D(n.TEXTURE_2D,vt,kt,Jt[0].width,Jt[0].height);for(let et=0,at=Jt.length;et<at;et++)bt=Jt[et],zt?G&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,bt.width,bt.height,dt,Lt,bt.data):e.texImage2D(n.TEXTURE_2D,et,kt,bt.width,bt.height,0,dt,Lt,bt.data);C.generateMipmaps=!1}else zt?(ie&&e.texStorage2D(n.TEXTURE_2D,vt,kt,$.width,$.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,dt,Lt,$.data)):e.texImage2D(n.TEXTURE_2D,0,kt,$.width,$.height,0,dt,Lt,$.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){zt&&ie&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,kt,Jt[0].width,Jt[0].height,$.depth);for(let et=0,at=Jt.length;et<at;et++)if(bt=Jt[et],C.format!==yn)if(dt!==null)if(zt){if(G)if(C.layerUpdates.size>0){let Mt=$f(bt.width,bt.height,C.format,C.type);for(let St of C.layerUpdates){let Wt=bt.data.subarray(St*Mt/bt.data.BYTES_PER_ELEMENT,(St+1)*Mt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,St,bt.width,bt.height,1,dt,Wt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,bt.width,bt.height,$.depth,dt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,kt,bt.width,bt.height,$.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,bt.width,bt.height,$.depth,dt,Lt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,kt,bt.width,bt.height,$.depth,0,dt,Lt,bt.data)}else{zt&&ie&&e.texStorage2D(n.TEXTURE_2D,vt,kt,Jt[0].width,Jt[0].height);for(let et=0,at=Jt.length;et<at;et++)bt=Jt[et],C.format!==yn?dt!==null?zt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,bt.width,bt.height,dt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,kt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?G&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,bt.width,bt.height,dt,Lt,bt.data):e.texImage2D(n.TEXTURE_2D,et,kt,bt.width,bt.height,0,dt,Lt,bt.data)}else if(C.isDataArrayTexture)if(zt){if(ie&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,kt,$.width,$.height,$.depth),G)if(C.layerUpdates.size>0){let et=$f($.width,$.height,C.format,C.type);for(let at of C.layerUpdates){let Mt=$.data.subarray(at*et/$.data.BYTES_PER_ELEMENT,(at+1)*et/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,$.width,$.height,1,dt,Lt,Mt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,Lt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,$.width,$.height,$.depth,0,dt,Lt,$.data);else if(C.isData3DTexture)zt?(ie&&e.texStorage3D(n.TEXTURE_3D,vt,kt,$.width,$.height,$.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,Lt,$.data)):e.texImage3D(n.TEXTURE_3D,0,kt,$.width,$.height,$.depth,0,dt,Lt,$.data);else if(C.isFramebufferTexture){if(ie)if(zt)e.texStorage2D(n.TEXTURE_2D,vt,kt,$.width,$.height);else{let et=$.width,at=$.height;for(let Mt=0;Mt<vt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,kt,et,at,0,dt,Lt,null),et>>=1,at>>=1}}else if(Jt.length>0){if(zt&&ie){let et=pt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,vt,kt,et.width,et.height)}for(let et=0,at=Jt.length;et<at;et++)bt=Jt[et],zt?G&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt,Lt,bt):e.texImage2D(n.TEXTURE_2D,et,kt,dt,Lt,bt);C.generateMipmaps=!1}else if(zt){if(ie){let et=pt($);e.texStorage2D(n.TEXTURE_2D,vt,kt,et.width,et.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Lt,$)}else e.texImage2D(n.TEXTURE_2D,0,kt,dt,Lt,$);g(C)&&m(nt),Pt.__version=ot.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function F(N,C,q){if(C.image.length!==6)return;let nt=V(N,C),ut=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+q);let ot=i.get(ut);if(ut.version!==ot.__version||nt===!0){e.activeTexture(n.TEXTURE0+q);let Pt=jt.getPrimaries(jt.workingColorSpace),_t=C.colorSpace===Fi?null:jt.getPrimaries(C.colorSpace),Et=C.colorSpace===Fi||Pt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Kt=C.isCompressedTexture||C.image[0].isCompressedTexture,$=C.image[0]&&C.image[0].isDataTexture,dt=[];for(let at=0;at<6;at++)!Kt&&!$?dt[at]=_(C.image[at],!0,s.maxCubemapSize):dt[at]=$?C.image[at].image:C.image[at],dt[at]=It(C,dt[at]);let Lt=dt[0],kt=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),Jt=y(C.internalFormat,kt,bt,C.colorSpace),zt=C.isVideoTexture!==!0,ie=ot.__version===void 0||nt===!0,G=ut.dataReady,vt=w(C,Lt);ct(n.TEXTURE_CUBE_MAP,C);let et;if(Kt){zt&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Jt,Lt.width,Lt.height);for(let at=0;at<6;at++){et=dt[at].mipmaps;for(let Mt=0;Mt<et.length;Mt++){let St=et[Mt];C.format!==yn?kt!==null?zt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt,0,0,St.width,St.height,kt,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt,Jt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt,0,0,St.width,St.height,kt,bt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt,Jt,St.width,St.height,0,kt,bt,St.data)}}}else{if(et=C.mipmaps,zt&&ie){et.length>0&&vt++;let at=pt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Jt,at.width,at.height)}for(let at=0;at<6;at++)if($){zt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,dt[at].width,dt[at].height,kt,bt,dt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Jt,dt[at].width,dt[at].height,0,kt,bt,dt[at].data);for(let Mt=0;Mt<et.length;Mt++){let Wt=et[Mt].image[at].image;zt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt+1,0,0,Wt.width,Wt.height,kt,bt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt+1,Jt,Wt.width,Wt.height,0,kt,bt,Wt.data)}}else{zt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,kt,bt,dt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Jt,kt,bt,dt[at]);for(let Mt=0;Mt<et.length;Mt++){let St=et[Mt];zt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt+1,0,0,kt,bt,St.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt+1,Jt,kt,bt,St.image[at])}}}g(C)&&m(n.TEXTURE_CUBE_MAP),ot.__version=ut.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Y(N,C,q,nt,ut,ot){let Pt=r.convert(q.format,q.colorSpace),_t=r.convert(q.type),Et=y(q.internalFormat,Pt,_t,q.colorSpace),Kt=i.get(C),$=i.get(q);if($.__renderTarget=C,!Kt.__hasExternalTextures){let dt=Math.max(1,C.width>>ot),Lt=Math.max(1,C.height>>ot);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,ot,Et,dt,Lt,C.depth,0,Pt,_t,null):e.texImage2D(ut,ot,Et,dt,Lt,0,Pt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ut,$.__webglTexture,0,lt(C)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ut,$.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(N,C,q){if(n.bindRenderbuffer(n.RENDERBUFFER,N),C.depthBuffer){let nt=C.depthTexture,ut=nt&&nt.isDepthTexture?nt.type:null,ot=x(C.stencilBuffer,ut),Pt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=lt(C);tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ot,C.width,C.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ot,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ot,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,N)}else{let nt=C.textures;for(let ut=0;ut<nt.length;ut++){let ot=nt[ut],Pt=r.convert(ot.format,ot.colorSpace),_t=r.convert(ot.type),Et=y(ot.internalFormat,Pt,_t,ot.colorSpace),Kt=lt(C);q&&tt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Et,C.width,C.height):tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,Et,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Et,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(C.depthTexture);nt.__renderTarget=C,(!nt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),P(C.depthTexture,0);let ut=nt.__webglTexture,ot=lt(C);if(C.depthTexture.format===Js)tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(C.depthTexture.format===ir)tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function ft(N){let C=i.get(N),q=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let nt=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),nt){let ut=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,nt.removeEventListener("dispose",ut)};nt.addEventListener("dispose",ut),C.__depthDisposeCallback=ut}C.__boundDepthTexture=nt}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");st(C.__webglFramebuffer,N)}else if(q){C.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[nt]),C.__webglDepthbuffer[nt]===void 0)C.__webglDepthbuffer[nt]=n.createRenderbuffer(),Q(C.__webglDepthbuffer[nt],N,!1);else{let ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Q(C.__webglDepthbuffer,N,!1);else{let nt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(N,C,q){let nt=i.get(N);C!==void 0&&Y(nt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ft(N)}function Rt(N){let C=N.texture,q=i.get(N),nt=i.get(C);N.addEventListener("dispose",E);let ut=N.textures,ot=N.isWebGLCubeRenderTarget===!0,Pt=ut.length>1;if(Pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=C.version,o.memory.textures++),ot){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let Et=0;Et<C.mipmaps.length;Et++)q.__webglFramebuffer[_t][Et]=n.createFramebuffer()}else q.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)q.__webglFramebuffer[_t]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let _t=0,Et=ut.length;_t<Et;_t++){let Kt=i.get(ut[_t]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&tt(N)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<ut.length;_t++){let Et=ut[_t];q.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let Kt=r.convert(Et.format,Et.colorSpace),$=r.convert(Et.type),dt=y(Et.internalFormat,Kt,$,Et.colorSpace,N.isXRRenderTarget===!0),Lt=lt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,dt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ct(n.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)Y(q.__webglFramebuffer[_t][Et],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Et);else Y(q.__webglFramebuffer[_t],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(C)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let _t=0,Et=ut.length;_t<Et;_t++){let Kt=ut[_t],$=i.get(Kt);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),ct(n.TEXTURE_2D,Kt),Y(q.__webglFramebuffer,N,Kt,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),g(Kt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_t=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,nt.__webglTexture),ct(_t,C),C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)Y(q.__webglFramebuffer[Et],N,C,n.COLOR_ATTACHMENT0,_t,Et);else Y(q.__webglFramebuffer,N,C,n.COLOR_ATTACHMENT0,_t,0);g(C)&&m(_t),e.unbindTexture()}N.depthBuffer&&ft(N)}function At(N){let C=N.textures;for(let q=0,nt=C.length;q<nt;q++){let ut=C[q];if(g(ut)){let ot=S(N),Pt=i.get(ut).__webglTexture;e.bindTexture(ot,Pt),m(ot),e.unbindTexture()}}}let Ht=[],H=[];function rt(N){if(N.samples>0){if(tt(N)===!1){let C=N.textures,q=N.width,nt=N.height,ut=n.COLOR_BUFFER_BIT,ot=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(N),_t=C.length>1;if(_t)for(let Et=0;Et<C.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Et=0;Et<C.length;Et++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);let Kt=i.get(C[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,q,nt,0,0,q,nt,ut,n.NEAREST),c===!0&&(Ht.length=0,H.length=0,Ht.push(n.COLOR_ATTACHMENT0+Et),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ht.push(ot),H.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Et=0;Et<C.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);let Kt=i.get(C[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let C=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function lt(N){return Math.min(s.maxSamples,N.samples)}function tt(N){let C=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ht(N){let C=o.render.frame;d.get(N)!==C&&(d.set(N,C),N.update())}function It(N,C){let q=N.colorSpace,nt=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==ur&&q!==Fi&&(jt.getTransfer(q)===ae?(nt!==yn||ut!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function pt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=v,this.resetTextureUnits=B,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=D,this.rebindTextures=xt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=tt}function Fv(n,t){function e(i,s=Fi){let r,o=jt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===qh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$h)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yd)return n.BYTE;if(i===Md)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===Xh)return n.INT;if(i===hs)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===fo)return n.HALF_FLOAT;if(i===Sd)return n.ALPHA;if(i===wd)return n.RGB;if(i===yn)return n.RGBA;if(i===Td)return n.LUMINANCE;if(i===Ad)return n.LUMINANCE_ALPHA;if(i===Js)return n.DEPTH_COMPONENT;if(i===ir)return n.DEPTH_STENCIL;if(i===Yh)return n.RED;if(i===Zh)return n.RED_INTEGER;if(i===Ed)return n.RG;if(i===Jh)return n.RG_INTEGER;if(i===Kh)return n.RGBA_INTEGER;if(i===ma||i===ga||i===xa||i===_a)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pl||i===Ll||i===Dl||i===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Fl||i===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nl||i===Fl)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ol)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===kl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===va||i===jl||i===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===va)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cd||i===th||i===eh||i===nh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var xh=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ov={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(f,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=f.joints["index-finger-tip"],l=f.joints["thumb-tip"],h=d.position.distanceTo(l.position),u=.02,p=.005;f.inputState.pinching&&h>u+p?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&h<=u-p&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ov)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:Bv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends zi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,f=null,d=null,l=null,h=null,u=null,p=null,_=new _h,g=e.getContextAttributes(),m=null,S=null,y=[],x=[],w=new Ot,M=null,E=new mn;E.viewport=new fe;let R=new mn;R.viewport=new fe;let T=[E,R],A=new xh,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let F=y[k];return F===void 0&&(F=new Kr,y[k]=F),F.getTargetRaySpace()},this.getControllerGrip=function(k){let F=y[k];return F===void 0&&(F=new Kr,y[k]=F),F.getGripSpace()},this.getHand=function(k){let F=y[k];return F===void 0&&(F=new Kr,y[k]=F),F.getHandSpace()};function v(k){let F=x.indexOf(k.inputSource);if(F===-1)return;let Y=y[F];Y!==void 0&&(Y.update(k.inputSource,k.frame,f||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function b(){s.removeEventListener("select",v),s.removeEventListener("selectstart",v),s.removeEventListener("selectend",v),s.removeEventListener("squeeze",v),s.removeEventListener("squeezestart",v),s.removeEventListener("squeezeend",v),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",P);for(let k=0;k<y.length;k++){let F=x[k];F!==null&&(x[k]=null,y[k].disconnect(F))}L=null,B=null,_.reset(),t.setRenderTarget(m),u=null,h=null,l=null,s=null,S=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(k){f=k},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",v),s.addEventListener("selectstart",v),s.addEventListener("selectend",v),s.addEventListener("squeeze",v),s.addEventListener("squeezestart",v),s.addEventListener("squeezeend",v),s.addEventListener("end",b),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let F={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new mi(u.framebufferWidth,u.framebufferHeight,{format:yn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let F=null,Y=null,Q=null;g.depth&&(Q=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=g.stencil?ir:Js,Y=g.stencil?nr:hs);let st={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};l=new XRWebGLBinding(s,e),h=l.createProjectionLayer(st),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new mi(h.textureWidth,h.textureHeight,{format:yn,type:pi,depthTexture:new Ra(h.textureWidth,h.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(k){for(let F=0;F<k.removed.length;F++){let Y=k.removed[F],Q=x.indexOf(Y);Q>=0&&(x[Q]=null,y[Q].disconnect(Y))}for(let F=0;F<k.added.length;F++){let Y=k.added[F],Q=x.indexOf(Y);if(Q===-1){for(let ft=0;ft<y.length;ft++)if(ft>=x.length){x.push(Y),Q=ft;break}else if(x[ft]===null){x[ft]=Y,Q=ft;break}if(Q===-1)break}let st=y[Q];st&&st.connect(Y)}}let U=new z,O=new z;function D(k,F,Y){U.setFromMatrixPosition(F.matrixWorld),O.setFromMatrixPosition(Y.matrixWorld);let Q=U.distanceTo(O),st=F.projectionMatrix.elements,ft=Y.projectionMatrix.elements,xt=st[14]/(st[10]-1),Rt=st[14]/(st[10]+1),At=(st[9]+1)/st[5],Ht=(st[9]-1)/st[5],H=(st[8]-1)/st[0],rt=(ft[8]+1)/ft[0],lt=xt*H,tt=xt*rt,ht=Q/(-H+rt),It=ht*-H;if(F.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(It),k.translateZ(ht),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),st[10]===-1)k.projectionMatrix.copy(F.projectionMatrix),k.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let pt=xt+ht,N=Rt+ht,C=lt-It,q=tt+(Q-It),nt=At*Rt/N*pt,ut=Ht*Rt/N*pt;k.projectionMatrix.makePerspective(C,q,nt,ut,pt,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Z(k,F){F===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(F.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let F=k.near,Y=k.far;_.texture!==null&&(_.depthNear>0&&(F=_.depthNear),_.depthFar>0&&(Y=_.depthFar)),A.near=R.near=E.near=F,A.far=R.far=E.far=Y,(L!==A.near||B!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,B=A.far),E.layers.mask=k.layers.mask|2,R.layers.mask=k.layers.mask|4,A.layers.mask=E.layers.mask|R.layers.mask;let Q=k.parent,st=A.cameras;Z(A,Q);for(let ft=0;ft<st.length;ft++)Z(st[ft],Q);st.length===2?D(A,E,R):A.projectionMatrix.copy(E.projectionMatrix),it(k,A,Q)};function it(k,F,Y){Y===null?k.matrix.copy(F.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(F.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(F.projectionMatrix),k.projectionMatrixInverse.copy(F.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=eo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(k){c=k,h!==null&&(h.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)};let j=null;function ct(k,F){if(d=F.getViewerPose(f||o),p=F,d!==null){let Y=d.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let Q=!1;Y.length!==A.cameras.length&&(A.cameras.length=0,Q=!0);for(let ft=0;ft<Y.length;ft++){let xt=Y[ft],Rt=null;if(u!==null)Rt=u.getViewport(xt);else{let Ht=l.getViewSubImage(h,xt);Rt=Ht.viewport,ft===0&&(t.setRenderTargetTextures(S,Ht.colorTexture,h.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(S))}let At=T[ft];At===void 0&&(At=new mn,At.layers.enable(ft),At.viewport=new fe,T[ft]=At),At.matrix.fromArray(xt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(xt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),ft===0&&(A.matrix.copy(At.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Q===!0&&A.cameras.push(At)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let ft=l.getDepthInformation(Y[0]);ft&&ft.isValid&&ft.texture&&_.init(t,ft,s.renderState)}}for(let Y=0;Y<y.length;Y++){let Q=x[Y],st=y[Y];Q!==null&&st!==void 0&&st.update(Q,F,f||o)}j&&j(k,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),p=null}let V=new Ud;V.setAnimationLoop(ct),this.setAnimationLoop=function(k){j=k},this.dispose=function(){}}},ss=new on,zv=new $t;function Vv(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Dd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),l(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&u(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,S,y):m.isSpriteMaterial?f(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),y=S.envMap,x=S.envMapRotation;y&&(g.envMap.value=y,ss.copy(x),ss.x*=-1,ss.y*=-1,ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),g.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(ss)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function l(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){let x=y.program;i.uniformBlockBinding(S,x)}function f(S,y){let x=s[S.id];x===void 0&&(p(S),x=d(S),s[S.id]=x,S.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(S,w);let M=t.render.frame;r[S.id]!==M&&(h(S),r[S.id]=M)}function d(S){let y=l();S.__bindingPointIndex=y;let x=n.createBuffer(),w=S.__size,M=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function l(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let y=s[S.id],x=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,E=x.length;M<E;M++){let R=Array.isArray(x[M])?x[M]:[x[M]];for(let T=0,A=R.length;T<A;T++){let L=R[T];if(u(L,M,T,w)===!0){let B=L.__offset,v=Array.isArray(L.value)?L.value:[L.value],b=0;for(let P=0;P<v.length;P++){let U=v[P],O=_(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,B+b,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,y,x,w){let M=S.value,E=y+"_"+x;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:w[E]=M.clone(),!0;{let R=w[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function p(S){let y=S.uniforms,x=0,w=16;for(let E=0,R=y.length;E<R;E++){let T=Array.isArray(y[E])?y[E]:[y[E]];for(let A=0,L=T.length;A<L;A++){let B=T[A],v=Array.isArray(B.value)?B.value:[B.value];for(let b=0,P=v.length;b<P;b++){let U=v[b],O=_(U),D=x%w,Z=D%O.boundary,it=D+Z;x+=Z,it!==0&&w-it<O.storage&&(x+=w-it),B.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=O.storage}}}let M=x%w;return M>0&&(x+=w-M),S.__size=x,S.__cache={},this}function _(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function g(S){let y=S.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:f,dispose:m}}var Ia=class{constructor(t={}){let{canvas:e=q0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Bi,this.toneMappingExposure=1;let x=this,w=!1,M=0,E=0,R=null,T=-1,A=null,L=new fe,B=new fe,v=null,b=new Ct(0),P=0,U=e.width,O=e.height,D=1,Z=null,it=null,j=new fe(0,0,U,O),ct=new fe(0,0,U,O),V=!1,k=new io,F=!1,Y=!1,Q=new $t,st=new $t,ft=new z,xt=new fe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ht(){return R===null?D:1}let H=i;function rt(I,W){return e.getContext(I,W)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){let W="webgl2";if(H=rt(W,I),H===null)throw rt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let lt,tt,ht,It,pt,N,C,q,nt,ut,ot,Pt,_t,Et,Kt,$,dt,Lt,kt,bt,Jt,zt,ie,G;function vt(){lt=new s_(H),lt.init(),zt=new Fv(H,lt),tt=new jx(H,lt,t,zt),ht=new Dv(H,lt),tt.reverseDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),It=new a_(H),pt=new yv,N=new Nv(H,lt,ht,pt,tt,zt,It),C=new t_(x),q=new i_(x),nt=new pg(H),ie=new Jx(H,nt),ut=new r_(H,nt,It,ie),ot=new l_(H,ut,nt,It),kt=new c_(H,tt,N),$=new Qx(pt),Pt=new vv(x,C,q,lt,tt,ie,$),_t=new Vv(x,pt),Et=new bv,Kt=new Cv(lt),Lt=new Zx(x,C,q,ht,ot,u,c),dt=new Pv(x,ot,tt),G=new Hv(H,It,tt,ht),bt=new Kx(H,lt,It),Jt=new o_(H,lt,It),It.programs=Pt.programs,x.capabilities=tt,x.extensions=lt,x.properties=pt,x.renderLists=Et,x.shadowMap=dt,x.state=ht,x.info=It}vt();let et=new vh(x,H);this.xr=et,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=lt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=lt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(I){I!==void 0&&(D=I,this.setSize(U,O,!1))},this.getSize=function(I){return I.set(U,O)},this.setSize=function(I,W,J=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,O=W,e.width=Math.floor(I*D),e.height=Math.floor(W*D),J===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(U*D,O*D).floor()},this.setDrawingBufferSize=function(I,W,J){U=I,O=W,D=J,e.width=Math.floor(I*J),e.height=Math.floor(W*J),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(j)},this.setViewport=function(I,W,J,K){I.isVector4?j.set(I.x,I.y,I.z,I.w):j.set(I,W,J,K),ht.viewport(L.copy(j).multiplyScalar(D).round())},this.getScissor=function(I){return I.copy(ct)},this.setScissor=function(I,W,J,K){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,W,J,K),ht.scissor(B.copy(ct).multiplyScalar(D).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(I){ht.setScissorTest(V=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){it=I},this.getClearColor=function(I){return I.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(I=!0,W=!0,J=!0){let K=0;if(I){let X=!1;if(R!==null){let mt=R.texture.format;X=mt===Kh||mt===Jh||mt===Zh}if(X){let mt=R.texture.type,wt=mt===pi||mt===hs||mt===to||mt===nr||mt===qh||mt===$h,Dt=Lt.getClearColor(),Ut=Lt.getClearAlpha(),Gt=Dt.r,Xt=Dt.g,Nt=Dt.b;wt?(p[0]=Gt,p[1]=Xt,p[2]=Nt,p[3]=Ut,H.clearBufferuiv(H.COLOR,0,p)):(_[0]=Gt,_[1]=Xt,_[2]=Nt,_[3]=Ut,H.clearBufferiv(H.COLOR,0,_))}else K|=H.COLOR_BUFFER_BIT}W&&(K|=H.DEPTH_BUFFER_BIT),J&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Et.dispose(),Kt.dispose(),pt.dispose(),C.dispose(),q.dispose(),ot.dispose(),ie.dispose(),G.dispose(),Pt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Bu),et.removeEventListener("sessionend",ku),ji.stop()};function at(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=It.autoReset,W=dt.enabled,J=dt.autoUpdate,K=dt.needsUpdate,X=dt.type;vt(),It.autoReset=I,dt.enabled=W,dt.autoUpdate=J,dt.needsUpdate=K,dt.type=X}function St(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Wt(I){let W=I.target;W.removeEventListener("dispose",Wt),ge(W)}function ge(I){Ve(I),pt.remove(I)}function Ve(I){let W=pt.get(I).programs;W!==void 0&&(W.forEach(function(J){Pt.releaseProgram(J)}),I.isShaderMaterial&&Pt.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,J,K,X,mt){W===null&&(W=Rt);let wt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=zm(I,W,J,K,X);ht.setMaterial(K,wt);let Ut=J.index,Gt=1;if(K.wireframe===!0){if(Ut=ut.getWireframeAttribute(J),Ut===void 0)return;Gt=2}let Xt=J.drawRange,Nt=J.attributes.position,Qt=Xt.start*Gt,ce=(Xt.start+Xt.count)*Gt;mt!==null&&(Qt=Math.max(Qt,mt.start*Gt),ce=Math.min(ce,(mt.start+mt.count)*Gt)),Ut!==null?(Qt=Math.max(Qt,0),ce=Math.min(ce,Ut.count)):Nt!=null&&(Qt=Math.max(Qt,0),ce=Math.min(ce,Nt.count));let he=ce-Qt;if(he<0||he===1/0)return;ie.setup(X,K,Dt,J,Ut);let en,te=bt;if(Ut!==null&&(en=nt.get(Ut),te=Jt,te.setIndex(en)),X.isMesh)K.wireframe===!0?(ht.setLineWidth(K.wireframeLinewidth*Ht()),te.setMode(H.LINES)):te.setMode(H.TRIANGLES);else if(X.isLine){let Ft=K.linewidth;Ft===void 0&&(Ft=1),ht.setLineWidth(Ft*Ht()),X.isLineSegments?te.setMode(H.LINES):X.isLineLoop?te.setMode(H.LINE_LOOP):te.setMode(H.LINE_STRIP)}else X.isPoints?te.setMode(H.POINTS):X.isSprite&&te.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)te.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))te.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ft=X._multiDrawStarts,ii=X._multiDrawCounts,ee=X._multiDrawCount,Ln=Ut?nt.get(Ut).bytesPerElement:1,Is=pt.get(K).currentProgram.getUniforms();for(let fn=0;fn<ee;fn++)Is.setValue(H,"_gl_DrawID",fn),te.render(Ft[fn]/Ln,ii[fn])}else if(X.isInstancedMesh)te.renderInstances(Qt,he,X.count);else if(J.isInstancedBufferGeometry){let Ft=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ii=Math.min(J.instanceCount,Ft);te.renderInstances(Qt,he,ii)}else te.render(Qt,he)};function se(I,W,J){I.transparent===!0&&I.side===$e&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,Fo(I,W,J),I.side=ki,I.needsUpdate=!0,Fo(I,W,J),I.side=$e):Fo(I,W,J)}this.compile=function(I,W,J=null){J===null&&(J=I),m=Kt.get(J),m.init(W),y.push(m),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),I!==J&&I.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let K=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let Dt=mt[wt];se(Dt,J,X),K.add(Dt)}else se(mt,J,X),K.add(mt)}),y.pop(),m=null,K},this.compileAsync=function(I,W,J=null){let K=this.compile(I,W,J);return new Promise(X=>{function mt(){if(K.forEach(function(wt){pt.get(wt).currentProgram.isReady()&&K.delete(wt)}),K.size===0){X(I);return}setTimeout(mt,10)}lt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Pn=null;function ni(I){Pn&&Pn(I)}function Bu(){ji.stop()}function ku(){ji.start()}let ji=new Ud;ji.setAnimationLoop(ni),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(I){Pn=I,et.setAnimationLoop(I),I===null?ji.stop():ji.start()},et.addEventListener("sessionstart",Bu),et.addEventListener("sessionend",ku),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(W),W=et.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,W,R),m=Kt.get(I,y.length),m.init(W),y.push(m),st.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k.setFromProjectionMatrix(st),Y=this.localClippingEnabled,F=$.init(this.clippingPlanes,Y),g=Et.get(I,S.length),g.init(),S.push(g),et.enabled===!0&&et.isPresenting===!0){let mt=x.xr.getDepthSensingMesh();mt!==null&&Fc(mt,W,-1/0,x.sortObjects)}Fc(I,W,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Z,it),At=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,At&&Lt.addToRenderList(g,I),this.info.render.frame++,F===!0&&$.beginShadows();let J=m.state.shadowsArray;dt.render(J,I,W),F===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,X=g.transmissive;if(m.setupLights(),W.isArrayCamera){let mt=W.cameras;if(X.length>0)for(let wt=0,Dt=mt.length;wt<Dt;wt++){let Ut=mt[wt];Vu(K,X,I,Ut)}At&&Lt.render(I);for(let wt=0,Dt=mt.length;wt<Dt;wt++){let Ut=mt[wt];zu(g,I,Ut,Ut.viewport)}}else X.length>0&&Vu(K,X,I,W),At&&Lt.render(I),zu(g,I,W);R!==null&&(N.updateMultisampleRenderTarget(R),N.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(x,I,W),ie.resetDefaultState(),T=-1,A=null,y.pop(),y.length>0?(m=y[y.length-1],F===!0&&$.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Fc(I,W,J,K){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||k.intersectsSprite(I)){K&&xt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(st);let wt=ot.update(I),Dt=I.material;Dt.visible&&g.push(I,wt,Dt,J,xt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||k.intersectsObject(I))){let wt=ot.update(I),Dt=I.material;if(K&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),xt.copy(I.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),xt.copy(wt.boundingSphere.center)),xt.applyMatrix4(I.matrixWorld).applyMatrix4(st)),Array.isArray(Dt)){let Ut=wt.groups;for(let Gt=0,Xt=Ut.length;Gt<Xt;Gt++){let Nt=Ut[Gt],Qt=Dt[Nt.materialIndex];Qt&&Qt.visible&&g.push(I,wt,Qt,J,xt.z,Nt)}}else Dt.visible&&g.push(I,wt,Dt,J,xt.z,null)}}let mt=I.children;for(let wt=0,Dt=mt.length;wt<Dt;wt++)Fc(mt[wt],W,J,K)}function zu(I,W,J,K){let X=I.opaque,mt=I.transmissive,wt=I.transparent;m.setupLightsView(J),F===!0&&$.setGlobalState(x.clippingPlanes,J),K&&ht.viewport(L.copy(K)),X.length>0&&No(X,W,J),mt.length>0&&No(mt,W,J),wt.length>0&&No(wt,W,J),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Vu(I,W,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new mi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?fo:pi,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let mt=m.state.transmissionRenderTarget[K.id],wt=K.viewport||L;mt.setSize(wt.z,wt.w);let Dt=x.getRenderTarget();x.setRenderTarget(mt),x.getClearColor(b),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear(),At&&Lt.render(J);let Ut=x.toneMapping;x.toneMapping=Bi;let Gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),F===!0&&$.setGlobalState(x.clippingPlanes,K),No(I,J,K),N.updateMultisampleRenderTarget(mt),N.updateRenderTargetMipmap(mt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,Qt=W.length;Nt<Qt;Nt++){let ce=W[Nt],he=ce.object,en=ce.geometry,te=ce.material,Ft=ce.group;if(te.side===$e&&he.layers.test(K.layers)){let ii=te.side;te.side=sn,te.needsUpdate=!0,Hu(he,J,K,en,te,Ft),te.side=ii,te.needsUpdate=!0,Xt=!0}}Xt===!0&&(N.updateMultisampleRenderTarget(mt),N.updateRenderTargetMipmap(mt))}x.setRenderTarget(Dt),x.setClearColor(b,P),Gt!==void 0&&(K.viewport=Gt),x.toneMapping=Ut}function No(I,W,J){let K=W.isScene===!0?W.overrideMaterial:null;for(let X=0,mt=I.length;X<mt;X++){let wt=I[X],Dt=wt.object,Ut=wt.geometry,Gt=K===null?wt.material:K,Xt=wt.group;Dt.layers.test(J.layers)&&Hu(Dt,W,J,Ut,Gt,Xt)}}function Hu(I,W,J,K,X,mt){I.onBeforeRender(x,W,J,K,X,mt),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(x,W,J,K,I,mt),X.transparent===!0&&X.side===$e&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,x.renderBufferDirect(J,W,K,X,I,mt),X.side=ki,X.needsUpdate=!0,x.renderBufferDirect(J,W,K,X,I,mt),X.side=$e):x.renderBufferDirect(J,W,K,X,I,mt),I.onAfterRender(x,W,J,K,X,mt)}function Fo(I,W,J){W.isScene!==!0&&(W=Rt);let K=pt.get(I),X=m.state.lights,mt=m.state.shadowsArray,wt=X.state.version,Dt=Pt.getParameters(I,X.state,mt,W,J),Ut=Pt.getProgramCacheKey(Dt),Gt=K.programs;K.environment=I.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(I.isMeshStandardMaterial?q:C).get(I.envMap||K.environment),K.envMapRotation=K.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Gt===void 0&&(I.addEventListener("dispose",Wt),Gt=new Map,K.programs=Gt);let Xt=Gt.get(Ut);if(Xt!==void 0){if(K.currentProgram===Xt&&K.lightsStateVersion===wt)return Wu(I,Dt),Xt}else Dt.uniforms=Pt.getUniforms(I),I.onBeforeCompile(Dt,x),Xt=Pt.acquireProgram(Dt,Ut),Gt.set(Ut,Xt),K.uniforms=Dt.uniforms;let Nt=K.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Nt.clippingPlanes=$.uniform),Wu(I,Dt),K.needsLights=Hm(I),K.lightsStateVersion=wt,K.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.lightProbe.value=X.state.probe,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.directionalShadowMap.value=X.state.directionalShadowMap,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotShadowMap.value=X.state.spotShadowMap,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMap.value=X.state.pointShadowMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=Xt,K.uniformsList=null,Xt}function Gu(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=js.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Wu(I,W){let J=pt.get(I);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function zm(I,W,J,K,X){W.isScene!==!0&&(W=Rt),N.resetTextureUnits();let mt=W.fog,wt=K.isMeshStandardMaterial?W.environment:null,Dt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ur,Ut=(K.isMeshStandardMaterial?q:C).get(K.envMap||wt),Gt=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Xt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Nt=!!J.morphAttributes.position,Qt=!!J.morphAttributes.normal,ce=!!J.morphAttributes.color,he=Bi;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(he=x.toneMapping);let en=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,te=en!==void 0?en.length:0,Ft=pt.get(K),ii=m.state.lights;if(F===!0&&(Y===!0||I!==A)){let _n=I===A&&K.id===T;$.setState(K,I,_n)}let ee=!1;K.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ii.state.version||Ft.outputColorSpace!==Dt||X.isBatchedMesh&&Ft.batching===!1||!X.isBatchedMesh&&Ft.batching===!0||X.isBatchedMesh&&Ft.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ft.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ft.instancing===!1||!X.isInstancedMesh&&Ft.instancing===!0||X.isSkinnedMesh&&Ft.skinning===!1||!X.isSkinnedMesh&&Ft.skinning===!0||X.isInstancedMesh&&Ft.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ft.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ft.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ft.instancingMorph===!1&&X.morphTexture!==null||Ft.envMap!==Ut||K.fog===!0&&Ft.fog!==mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==$.numPlanes||Ft.numIntersection!==$.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==Xt||Ft.morphTargets!==Nt||Ft.morphNormals!==Qt||Ft.morphColors!==ce||Ft.toneMapping!==he||Ft.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Ft.__version=K.version);let Ln=Ft.currentProgram;ee===!0&&(Ln=Fo(K,W,X));let Is=!1,fn=!1,Br=!1,ue=Ln.getUniforms(),$n=Ft.uniforms;if(ht.useProgram(Ln.program)&&(Is=!0,fn=!0,Br=!0),K.id!==T&&(T=K.id,fn=!0),Is||A!==I){ht.buffers.depth.getReversed()?(Q.copy(I.projectionMatrix),Y0(Q),Z0(Q),ue.setValue(H,"projectionMatrix",Q)):ue.setValue(H,"projectionMatrix",I.projectionMatrix),ue.setValue(H,"viewMatrix",I.matrixWorldInverse);let Ci=ue.map.cameraPosition;Ci!==void 0&&Ci.setValue(H,ft.setFromMatrixPosition(I.matrixWorld)),tt.logarithmicDepthBuffer&&ue.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ue.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),A!==I&&(A=I,fn=!0,Br=!0)}if(X.isSkinnedMesh){ue.setOptional(H,X,"bindMatrix"),ue.setOptional(H,X,"bindMatrixInverse");let _n=X.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),ue.setValue(H,"boneTexture",_n.boneTexture,N))}X.isBatchedMesh&&(ue.setOptional(H,X,"batchingTexture"),ue.setValue(H,"batchingTexture",X._matricesTexture,N),ue.setOptional(H,X,"batchingIdTexture"),ue.setValue(H,"batchingIdTexture",X._indirectTexture,N),ue.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&ue.setValue(H,"batchingColorTexture",X._colorsTexture,N));let kr=J.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0)&&kt.update(X,J,Ln),(fn||Ft.receiveShadow!==X.receiveShadow)&&(Ft.receiveShadow=X.receiveShadow,ue.setValue(H,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&($n.envMap.value=Ut,$n.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&W.environment!==null&&($n.envMapIntensity.value=W.environmentIntensity),fn&&(ue.setValue(H,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&Vm($n,Br),mt&&K.fog===!0&&_t.refreshFogUniforms($n,mt),_t.refreshMaterialUniforms($n,K,D,O,m.state.transmissionRenderTarget[I.id]),js.upload(H,Gu(Ft),$n,N)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(js.upload(H,Gu(Ft),$n,N),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ue.setValue(H,"center",X.center),ue.setValue(H,"modelViewMatrix",X.modelViewMatrix),ue.setValue(H,"normalMatrix",X.normalMatrix),ue.setValue(H,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let _n=K.uniformsGroups;for(let Ci=0,Ri=_n.length;Ci<Ri;Ci++){let Xu=_n[Ci];G.update(Xu,Ln),G.bind(Xu,Ln)}}return Ln}function Vm(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function Hm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,W,J){pt.get(I.texture).__webglTexture=W,pt.get(I.depthTexture).__webglTexture=J;let K=pt.get(I);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=J===void 0,K.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,W){let J=pt.get(I);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,J=0){R=I,M=W,E=J;let K=!0,X=null,mt=!1,wt=!1;if(I){let Ut=pt.get(I);if(Ut.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(H.FRAMEBUFFER,null),K=!1;else if(Ut.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(Ut.__hasExternalTextures)N.rebindTextures(I,pt.get(I.texture).__webglTexture,pt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Nt=I.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&pt.has(Nt)&&(I.width!==Nt.image.width||I.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}let Gt=I.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(wt=!0);let Xt=pt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?X=Xt[W][J]:X=Xt[W],mt=!0):I.samples>0&&N.useMultisampledRTT(I)===!1?X=pt.get(I).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[J]:X=Xt,L.copy(I.viewport),B.copy(I.scissor),v=I.scissorTest}else L.copy(j).multiplyScalar(D).floor(),B.copy(ct).multiplyScalar(D).floor(),v=V;if(ht.bindFramebuffer(H.FRAMEBUFFER,X)&&K&&ht.drawBuffers(I,X),ht.viewport(L),ht.scissor(B),ht.setScissorTest(v),mt){let Ut=pt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ut.__webglTexture,J)}else if(wt){let Ut=pt.get(I.texture),Gt=W||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.__webglTexture,J||0,Gt)}T=-1},this.readRenderTargetPixels=function(I,W,J,K,X,mt,wt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){ht.bindFramebuffer(H.FRAMEBUFFER,Dt);try{let Ut=I.texture,Gt=Ut.format,Xt=Ut.type;if(!tt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-K&&J>=0&&J<=I.height-X&&H.readPixels(W,J,K,X,zt.convert(Gt),zt.convert(Xt),mt)}finally{let Ut=R!==null?pt.get(R).__webglFramebuffer:null;ht.bindFramebuffer(H.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(I,W,J,K,X,mt,wt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){let Ut=I.texture,Gt=Ut.format,Xt=Ut.type;if(!tt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=I.width-K&&J>=0&&J<=I.height-X){ht.bindFramebuffer(H.FRAMEBUFFER,Dt);let Nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.bufferData(H.PIXEL_PACK_BUFFER,mt.byteLength,H.STREAM_READ),H.readPixels(W,J,K,X,zt.convert(Gt),zt.convert(Xt),0);let Qt=R!==null?pt.get(R).__webglFramebuffer:null;ht.bindFramebuffer(H.FRAMEBUFFER,Qt);let ce=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await $0(H,ce,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,mt),H.deleteBuffer(Nt),H.deleteSync(ce),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,W=null,J=0){I.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,I=arguments[1]);let K=Math.pow(2,-J),X=Math.floor(I.image.width*K),mt=Math.floor(I.image.height*K),wt=W!==null?W.x:0,Dt=W!==null?W.y:0;N.setTexture2D(I,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,wt,Dt,X,mt),ht.unbindTexture()},this.copyTextureToTexture=function(I,W,J=null,K=null,X=0){I.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,I=arguments[1],W=arguments[2],X=arguments[3]||0,J=null);let mt,wt,Dt,Ut,Gt,Xt,Nt,Qt,ce,he=I.isCompressedTexture?I.mipmaps[X]:I.image;J!==null?(mt=J.max.x-J.min.x,wt=J.max.y-J.min.y,Dt=J.isBox3?J.max.z-J.min.z:1,Ut=J.min.x,Gt=J.min.y,Xt=J.isBox3?J.min.z:0):(mt=he.width,wt=he.height,Dt=he.depth||1,Ut=0,Gt=0,Xt=0),K!==null?(Nt=K.x,Qt=K.y,ce=K.z):(Nt=0,Qt=0,ce=0);let en=zt.convert(W.format),te=zt.convert(W.type),Ft;W.isData3DTexture?(N.setTexture3D(W,0),Ft=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(N.setTexture2DArray(W,0),Ft=H.TEXTURE_2D_ARRAY):(N.setTexture2D(W,0),Ft=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);let ii=H.getParameter(H.UNPACK_ROW_LENGTH),ee=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ln=H.getParameter(H.UNPACK_SKIP_PIXELS),Is=H.getParameter(H.UNPACK_SKIP_ROWS),fn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,he.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,he.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ut),H.pixelStorei(H.UNPACK_SKIP_ROWS,Gt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Xt);let Br=I.isDataArrayTexture||I.isData3DTexture,ue=W.isDataArrayTexture||W.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let $n=pt.get(I),kr=pt.get(W),_n=pt.get($n.__renderTarget),Ci=pt.get(kr.__renderTarget);ht.bindFramebuffer(H.READ_FRAMEBUFFER,_n.__webglFramebuffer),ht.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Ri=0;Ri<Dt;Ri++)Br&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.get(I).__webglTexture,X,Xt+Ri),I.isDepthTexture?(ue&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.get(W).__webglTexture,X,ce+Ri),H.blitFramebuffer(Ut,Gt,mt,wt,Nt,Qt,mt,wt,H.DEPTH_BUFFER_BIT,H.NEAREST)):ue?H.copyTexSubImage3D(Ft,X,Nt,Qt,ce+Ri,Ut,Gt,mt,wt):H.copyTexSubImage2D(Ft,X,Nt,Qt,ce+Ri,Ut,Gt,mt,wt);ht.bindFramebuffer(H.READ_FRAMEBUFFER,null),ht.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ue?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Ft,X,Nt,Qt,ce,mt,wt,Dt,en,te,he.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,X,Nt,Qt,ce,mt,wt,Dt,en,he.data):H.texSubImage3D(Ft,X,Nt,Qt,ce,mt,wt,Dt,en,te,he):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,X,Nt,Qt,mt,wt,en,te,he.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,X,Nt,Qt,he.width,he.height,en,he.data):H.texSubImage2D(H.TEXTURE_2D,X,Nt,Qt,mt,wt,en,te,he);H.pixelStorei(H.UNPACK_ROW_LENGTH,ii),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ee),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ln),H.pixelStorei(H.UNPACK_SKIP_ROWS,Is),H.pixelStorei(H.UNPACK_SKIP_IMAGES,fn),X===0&&W.generateMipmaps&&H.generateMipmap(Ft),ht.unbindTexture()},this.copyTextureToTexture3D=function(I,W,J=null,K=null,X=0){return I.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,K=arguments[1]||null,I=arguments[2],W=arguments[3],X=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,W,J,K,X)},this.initRenderTarget=function(I){pt.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),ht.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,ht.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Pa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},so=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Yf=new z,Zf=new fe,Jf=new fe,Gv=new z,Kf=new $t,sa=new z,ul=new Bn,jf=new $t,fl=new us,La=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,sa),this.boundingSphere.expandByPoint(sa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(s),t.ray.intersectsSphere(ul)!==!1&&(jf.copy(s).invert(),fl.copy(t.ray).applyMatrix4(jf),!(this.boundingBox!==null&&fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Zf.fromBufferAttribute(s.attributes.skinIndex,t),Jf.fromBufferAttribute(s.attributes.skinWeight,t),Yf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Jf.getComponent(r);if(o!==0){let a=Zf.getComponent(r);Kf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Gv.copy(Yf).applyMatrix4(Kf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ro=class extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ar=class extends rn{constructor(t=null,e=1,i=1,s,r,o,a,c,f=gn,d=gn,l,h){super(null,o,a,c,f,d,s,r,l,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qf=new $t,Wv=new $t,Da=class n{constructor(t=[],e=[]){this.uuid=Ms(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Wv;Qf.multiplyMatrices(a,e[r]),Qf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ar(e,t,t,yn,On);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ro),this.bones.push(o),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},fs=class extends Fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new $t,td=new $t,ra=[],ed=new Kn,Xv=new $t,Wr=new Zt,Xr=new Bn,ds=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),ed.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),Xr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),td.multiplyMatrices(i,Xs),Wr.matrixWorld=td,Wr.raycast(t,ra);for(let o=0,a=ra.length;o<a;o++){let c=ra[o];c.instanceId=r,c.object=this,e.push(c)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,Yh,On));let r=this.morphTexture.source.data.data,o=0;for(let f=0;f<i.length;f++)o+=i[f];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oo=class extends gi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ua=new z,Na=new z,nd=new $t,qr=new us,oa=new Bn,dl=new z,id=new z,yh=class extends xe{constructor(t=new ne,e=new oo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ua.fromBufferAttribute(e,s-1),Na.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ua.distanceTo(Na);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;nd.copy(s).invert(),qr.copy(t.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=u,g=p-1;_<g;_+=f){let m=d.getX(_),S=d.getX(_+1),y=aa(this,t,qr,c,m,S);y&&e.push(y)}if(this.isLineLoop){let _=d.getX(p-1),g=d.getX(u),m=aa(this,t,qr,c,_,g);m&&e.push(m)}}else{let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,g=p-1;_<g;_+=f){let m=aa(this,t,qr,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){let _=aa(this,t,qr,c,p-1,u);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function aa(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Ua.fromBufferAttribute(o,s),Na.fromBufferAttribute(o,r),e.distanceSqToSegment(Ua,Na,dl,id)>i)return;dl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(dl);if(!(c<t.near||c>t.far))return{distance:c,point:id.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var sd=new z,rd=new z,Fa=class extends yh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)sd.fromBufferAttribute(e,s),rd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sd.distanceTo(rd);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ps=class extends gi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},od=new $t,Mh=new us,ca=new Bn,la=new z,cr=class extends xe{constructor(t=new ne,e=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;od.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=i.index,l=i.attributes.position;if(f!==null){let h=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=h,_=u;p<_;p++){let g=f.getX(p);la.fromBufferAttribute(l,g),ad(la,g,c,s,t,e,this)}}else{let h=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let p=h,_=u;p<_;p++)la.fromBufferAttribute(l,p),ad(la,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ad(n,t,e,i,s,r,o){let a=Mh.distanceSqToPoint(n);if(a<e){let c=new z;Mh.closestPointToPoint(n,c),c.applyMatrix4(i);let f=s.ray.origin.distanceTo(c);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lr=class extends rn{constructor(t,e,i,s,r,o,a,c,f){super(t,e,i,s,r,o,a,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,f;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),f=i[s]-o,f<0)a=s+1;else if(f>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let d=i[s],h=i[s+1]-d,u=(o-d)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ot:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new z,s=[],r=[],o=[],a=new z,c=new $t;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let f=Number.MAX_VALUE,d=Math.abs(s[0].x),l=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=f&&(f=d,i.set(1,0,0)),l<=f&&(f=l,i.set(0,1,0)),h<=f&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Oa=class extends kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),f=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),l=Math.sin(this.aRotation),h=c-this.aX,u=f-this.aY;c=h*d-u*l+this.aX,f=h*l+u*d+this.aY}return i.set(c,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bh=class extends Oa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,f){s(o,a,f*(a-r),f*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,f,d,l){let h=(o-r)/f-(a-r)/(f+d)+(a-o)/d,u=(a-o)/d-(c-o)/(d+l)+(c-a)/l;h*=d,u*=d,s(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ha=new z,pl=new tu,ml=new tu,gl=new tu,xi=class extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let f,d;this.closed||a>0?f=s[(a-1)%r]:(ha.subVectors(s[0],s[1]).add(s[0]),f=ha);let l=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(f.distanceToSquared(l),u),_=Math.pow(l.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),pl.initNonuniformCatmullRom(f.x,l.x,h.x,d.x,p,_,g),ml.initNonuniformCatmullRom(f.y,l.y,h.y,d.y,p,_,g),gl.initNonuniformCatmullRom(f.z,l.z,h.z,d.z,p,_,g)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(f.x,l.x,h.x,d.x,this.tension),ml.initCatmullRom(f.y,l.y,h.y,d.y,this.tension),gl.initCatmullRom(f.z,l.z,h.z,d.z,this.tension));return i.set(pl.calc(c),ml.calc(c),gl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function qv(n,t){let e=1-n;return e*e*t}function $v(n,t){return 2*(1-n)*n*t}function Yv(n,t){return n*n*t}function jr(n,t,e,i){return qv(n,t)+$v(n,e)+Yv(n,i)}function Zv(n,t){let e=1-n;return e*e*e*t}function Jv(n,t){let e=1-n;return 3*e*e*n*t}function Kv(n,t){return 3*(1-n)*n*n*t}function jv(n,t){return n*n*n*t}function Qr(n,t,e,i,s){return Zv(n,t)+Jv(n,e)+Kv(n,i)+jv(n,s)}var Sh=class extends kn{constructor(t=new Ot,e=new Ot,i=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wh=class extends kn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y),Qr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Th=class extends kn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ah=class extends kn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends kn{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends kn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ch=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],f=s[o],d=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return i.set(cd(a,c.x,f.x,d.x,l.x),cd(a,c.y,f.y,d.y,l.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Qv=Object.freeze({__proto__:null,ArcCurve:bh,CatmullRomCurve3:xi,CubicBezierCurve:Sh,CubicBezierCurve3:wh,EllipseCurve:Oa,LineCurve:Th,LineCurve3:Ah,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:Ba,SplineCurve:Ch});var Sn=class n extends ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let f=this;s=Math.floor(s),r=Math.floor(r);let d=[],l=[],h=[],u=[],p=0,_=[],g=i/2,m=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function S(){let x=new z,w=new z,M=0,E=(e-t)/i;for(let R=0;R<=r;R++){let T=[],A=R/r,L=A*(e-t)+t;for(let B=0;B<=s;B++){let v=B/s,b=v*c+a,P=Math.sin(b),U=Math.cos(b);w.x=L*P,w.y=-A*i+g,w.z=L*U,l.push(w.x,w.y,w.z),x.set(P,E,U).normalize(),h.push(x.x,x.y,x.z),u.push(v,1-A),T.push(p++)}_.push(T)}for(let R=0;R<s;R++)for(let T=0;T<r;T++){let A=_[T][R],L=_[T+1][R],B=_[T+1][R+1],v=_[T][R+1];(t>0||T!==0)&&(d.push(A,L,v),M+=3),(e>0||T!==r-1)&&(d.push(L,B,v),M+=3)}f.addGroup(m,M,0),m+=M}function y(x){let w=p,M=new Ot,E=new z,R=0,T=x===!0?t:e,A=x===!0?1:-1;for(let B=1;B<=s;B++)l.push(0,g*A,0),h.push(0,A,0),u.push(.5,.5),p++;let L=p;for(let B=0;B<=s;B++){let b=B/s*c+a,P=Math.cos(b),U=Math.sin(b);E.x=T*U,E.y=g*A,E.z=T*P,l.push(E.x,E.y,E.z),h.push(0,A,0),M.x=P*.5+.5,M.y=U*.5*A+.5,u.push(M.x,M.y),p++}for(let B=0;B<s;B++){let v=w+B,b=L+B;x===!0?d.push(b,b+1,v):d.push(b+1,b,v),R+=3}f.addGroup(m,R,x===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class n extends Sn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ao=class n extends ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),f(i),d(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new z,x=new z,w=new z;for(let M=0;M<e.length;M+=3)u(e[M+0],y),u(e[M+1],x),u(e[M+2],w),c(y,x,w,S)}function c(S,y,x,w){let M=w+1,E=[];for(let R=0;R<=M;R++){E[R]=[];let T=S.clone().lerp(x,R/M),A=y.clone().lerp(x,R/M),L=M-R;for(let B=0;B<=L;B++)B===0&&R===M?E[R][B]=T:E[R][B]=T.clone().lerp(A,B/L)}for(let R=0;R<M;R++)for(let T=0;T<2*(M-R)-1;T++){let A=Math.floor(T/2);T%2===0?(h(E[R][A+1]),h(E[R+1][A]),h(E[R][A])):(h(E[R][A+1]),h(E[R+1][A+1]),h(E[R+1][A]))}}function f(S){let y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(S),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function d(){let S=new z;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let x=g(S)/2/Math.PI+.5,w=m(S)/Math.PI+.5;o.push(x,1-w)}p(),l()}function l(){for(let S=0;S<o.length;S+=6){let y=o[S+0],x=o[S+2],w=o[S+4],M=Math.max(y,x,w),E=Math.min(y,x,w);M>.9&&E<.1&&(y<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function u(S,y){let x=S*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function p(){let S=new z,y=new z,x=new z,w=new z,M=new Ot,E=new Ot,R=new Ot;for(let T=0,A=0;T<r.length;T+=9,A+=6){S.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),M.set(o[A+0],o[A+1]),E.set(o[A+2],o[A+3]),R.set(o[A+4],o[A+5]),w.copy(S).add(y).add(x).divideScalar(3);let L=g(w);_(M,A+0,S,L),_(E,A+2,y,L),_(R,A+4,x,L)}}function _(S,y,x,w){w<0&&S.x===1&&(o[y]=S.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},ms=class n extends ao{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ty={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=kd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,f,d,l,h,u;if(i&&(r=ry(n,t,r,e)),n.length>80*e){a=f=n[0],c=d=n[1];for(let p=e;p<s;p+=e)l=n[p],h=n[p+1],l<a&&(a=l),h<c&&(c=h),l>f&&(f=l),h>d&&(d=h);u=Math.max(f-a,d-c),u=u!==0?32767/u:0}return co(r,o,e,a,c,u,0),o}};function kd(n,t,e,i,s){let r,o;if(s===gy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=ld(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=ld(r,n[r],n[r+1],o);return o&&ja(o,o.next)&&(ho(o),o=o.next),o}function gs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ja(e,e.next)||me(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function co(n,t,e,i,s,r,o){if(!n)return;!o&&r&&hy(n,i,s,r);let a=n,c,f;for(;n.prev!==n.next;){if(c=n.prev,f=n.next,r?ny(n,i,s,r):ey(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(f.i/e|0),ho(n),n=f.next,a=f.next;continue}if(n=f,n===a){o?o===1?(n=iy(gs(n),t,e),co(n,t,e,i,s,r,2)):o===2&&sy(n,t,e,i,s,r):co(gs(n),t,e,i,s,r,1);break}}}function ey(n){let t=n.prev,e=n,i=n.next;if(me(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,f=i.y,d=s<r?s<o?s:o:r<o?r:o,l=a<c?a<f?a:f:c<f?c:f,h=s>r?s>o?s:o:r>o?r:o,u=a>c?a>f?a:f:c>f?c:f,p=i.next;for(;p!==t;){if(p.x>=d&&p.x<=h&&p.y>=l&&p.y<=u&&Ys(s,a,r,c,o,f,p.x,p.y)&&me(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ny(n,t,e,i){let s=n.prev,r=n,o=n.next;if(me(s,r,o)>=0)return!1;let a=s.x,c=r.x,f=o.x,d=s.y,l=r.y,h=o.y,u=a<c?a<f?a:f:c<f?c:f,p=d<l?d<h?d:h:l<h?l:h,_=a>c?a>f?a:f:c>f?c:f,g=d>l?d>h?d:h:l>h?l:h,m=Rh(u,p,t,e,i),S=Rh(_,g,t,e,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=m&&x&&x.z<=S;){if(y.x>=u&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ys(a,d,c,l,f,h,y.x,y.y)&&me(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Ys(a,d,c,l,f,h,x.x,x.y)&&me(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=u&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ys(a,d,c,l,f,h,y.x,y.y)&&me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=u&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Ys(a,d,c,l,f,h,x.x,x.y)&&me(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function iy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ja(s,r)&&zd(s,i,i.next,r)&&lo(s,r)&&lo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ho(i),ho(i.next),i=n=r),i=i.next}while(i!==n);return gs(i)}function sy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dy(o,a)){let c=Vd(o,a);o=gs(o,o.next),c=gs(c,c.next),co(o,t,e,i,s,r,0),co(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ry(n,t,e,i){let s=[],r,o,a,c,f;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,f=kd(n,a,c,i,!1),f===f.next&&(f.steiner=!0),s.push(fy(f));for(s.sort(oy),r=0;r<s.length;r++)e=ay(s[r],e);return e}function oy(n,t){return n.x-t.x}function ay(n,t){let e=cy(n,t);if(!e)return t;let i=Vd(e,n);return gs(i,i.next),gs(e,e.next)}function cy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,f=s.y,d=1/0,l;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ys(o<f?r:i,o,c,f,o<f?i:r,o,e.x,e.y)&&(l=Math.abs(o-e.y)/(r-e.x),lo(e,n)&&(l<d||l===d&&(e.x>s.x||e.x===s.x&&ly(s,e)))&&(s=e,d=l)),e=e.next;while(e!==a);return s}function ly(n,t){return me(n.prev,n,t.prev)<0&&me(t.next,n,n.next)<0}function hy(n,t,e,i){let s=n;do s.z===0&&(s.z=Rh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,uy(s)}function uy(n){let t,e,i,s,r,o,a,c,f=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<f&&(a++,i=i.nextZ,!!i);t++);for(c=f;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,f*=2}while(o>1);return n}function Rh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function fy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ys(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function dy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!py(n,t)&&(lo(n,t)&&lo(t,n)&&my(n,t)&&(me(n.prev,n,t.prev)||me(n,t.prev,t))||ja(n,t)&&me(n.prev,n,n.next)>0&&me(t.prev,t,t.next)>0)}function me(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ja(n,t){return n.x===t.x&&n.y===t.y}function zd(n,t,e,i){let s=fa(me(n,t,e)),r=fa(me(n,t,i)),o=fa(me(e,i,n)),a=fa(me(e,i,t));return!!(s!==r&&o!==a||s===0&&ua(n,e,t)||r===0&&ua(n,i,t)||o===0&&ua(e,n,i)||a===0&&ua(e,t,i))}function ua(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function fa(n){return n>0?1:n<0?-1:0}function py(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function lo(n,t){return me(n.prev,n,n.next)<0?me(n,t,n.next)>=0&&me(n,n.prev,t)>=0:me(n,t,n.prev)<0||me(n,n.next,t)<0}function my(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vd(n,t){let e=new Ih(n.i,n.x,n.y),i=new Ih(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ld(n,t,e,i){let s=new Ih(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ih(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var za=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];hd(t),ud(i,t);let o=t.length;e.forEach(hd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ud(i,e[c]);let a=ty.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ud(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Va=class n extends ao{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ye=class n extends ao{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},jn=class n extends ne{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],f=[],d=[],l=t,h=(e-t)/s,u=new z,p=new Ot;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*o;u.x=l*Math.cos(m),u.y=l*Math.sin(m),c.push(u.x,u.y,u.z),f.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,d.push(p.x,p.y)}l+=h}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let S=m+g,y=S,x=S+i+1,w=S+i+2,M=S+1;a.push(y,x,M),a.push(x,w,M)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xs=class n extends ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),f=0,d=[],l=new z,h=new z,u=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let S=[],y=m/i,x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let M=w/e;l.x=-t*Math.cos(s+M*r)*Math.sin(o+y*a),l.y=t*Math.cos(o+y*a),l.z=t*Math.sin(s+M*r)*Math.sin(o+y*a),p.push(l.x,l.y,l.z),h.copy(l).normalize(),_.push(h.x,h.y,h.z),g.push(M+x,1-y),S.push(f++)}d.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let y=d[m][S+1],x=d[m][S],w=d[m+1][S],M=d[m+1][S+1];(m!==0||o>0)&&u.push(y,x,M),(m!==i-1||c<Math.PI)&&u.push(x,w,M)}this.setIndex(u),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class n extends ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],f=[],d=new z,l=new z,h=new z;for(let u=0;u<=i;u++)for(let p=0;p<=s;p++){let _=p/s*r,g=u/i*Math.PI*2;l.x=(t+e*Math.cos(g))*Math.cos(_),l.y=(t+e*Math.cos(g))*Math.sin(_),l.z=e*Math.sin(g),a.push(l.x,l.y,l.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),h.subVectors(l,d).normalize(),c.push(h.x,h.y,h.z),f.push(p/s),f.push(u/i)}for(let u=1;u<=i;u++)for(let p=1;p<=s;p++){let _=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,m=(s+1)*(u-1)+p,S=(s+1)*u+p;o.push(_,g,S),o.push(g,m,S)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ha=class n extends ne{constructor(t=new Ba(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,f=new Ot,d=new z,l=[],h=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function _(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),S(),m()}function g(y){d=t.getPointAt(y/e,d);let x=o.normals[y],w=o.binormals[y];for(let M=0;M<=s;M++){let E=M/s*Math.PI*2,R=Math.sin(E),T=-Math.cos(E);c.x=T*x.x+R*w.x,c.y=T*x.y+R*w.y,c.z=T*x.z+R*w.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=d.x+i*c.x,a.y=d.y+i*c.y,a.z=d.z+i*c.z,l.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let w=(s+1)*(y-1)+(x-1),M=(s+1)*y+(x-1),E=(s+1)*y+x,R=(s+1)*(y-1)+x;p.push(w,M,R),p.push(M,E,R)}}function S(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)f.x=y/e,f.y=x/s,u.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Qv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Oe=class extends gi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rd,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function da(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ph=class extends hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ju,endingEnd:Ju}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ku:r=t,a=2*e-i;break;case ju:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ku:o=t,c=2*i-e;break;case ju:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-a),this._weightNext=f/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,d=this._offsetPrev,l=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,m=-h*g+2*h*_-h*p,S=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*p+1,y=(-1-u)*g+(1.5+u)*_+.5*p,x=u*g-u*_;for(let w=0;w!==a;++w)r[w]=m*o[d+w]+S*o[f+w]+y*o[c+w]+x*o[l+w];return r}},Lh=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,d=(i-e)/(s-e),l=1-d;for(let h=0;h!==a;++h)r[h]=o[f+h]*l+o[c+h]*d;return r}},Dh=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case ih:e=this.InterpolantFactoryMethodLinear;break;case Bc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return ih;case this.InterpolantFactoryMethodSmooth:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&xy(s))for(let a=0,c=s.length;a!==c;++a){let f=s[a];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,f=t[a],d=t[a+1];if(f!==d&&(a!==1||f!==t[0]))if(s)c=!0;else{let l=a*i,h=l-i,u=l+i;for(let p=0;p!==i;++p){let _=e[l+p];if(_!==e[h+p]||_!==e[u+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let l=a*i,h=o*i;for(let u=0;u!==i;++u)e[h+u]=e[l+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,f=0;f!==i;++f)e[c+f]=e[a+f];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ih;var _s=class extends zn{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ya;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends zn{};Uh.prototype.ValueTypeName="color";var Nh=class extends zn{};Nh.prototype.ValueTypeName="number";var Fh=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),f=t*a;for(let d=f+a;f!==d;f+=4)Jn.slerpFlat(r,0,o,f-a,o,f,c);return r}},Ga=class extends zn{InterpolantFactoryMethodLinear(t){return new Fh(this.times,this.values,this.getValueSize(),t)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends zn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ya;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends zn{};Oh.prototype.ValueTypeName="vector";var Bh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,l){return f.push(d,l),this},this.removeHandler=function(d){let l=f.indexOf(d);return l!==-1&&f.splice(l,2),this},this.getHandler=function(d){for(let l=0,h=f.length;l<h;l+=2){let u=f[l],p=f[l+1];if(u.global&&(u.lastIndex=0),u.test(d))return p}return null}}},_y=new Bh,kh=class{constructor(t){this.manager=t!==void 0?t:_y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};kh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xa=class extends Wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xl=new $t,fd=new z,dd=new z,zh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vh=class extends zh{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uo=class extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qa=class extends ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var eu="\\[\\]\\.:\\/",vy=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",yy="[^"+eu.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",nu),by=/(WCOD+)?/.source.replace("WCOD",yy),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),Ty=new RegExp("^"+My+by+Sy+wy+"$"),Ay=["material","materials","bones","map"],Hh=class{constructor(t,e,i){let s=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vy,"")}static parseTrackName(t){let e=Ty.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ay.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let o=t[s];if(o===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Hh;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OM=new Float32Array(1);var pd=new $t,$a=class{constructor(t,e,i=0,s=1/0){this.ray=new us(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new no,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pd),this}intersectObject(t,e=!0,i=[]){return Gh(t,this,i,e),i.sort(md),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Gh(t[s],this,i,e);return i.sort(md),i}};function md(n,t){return n.distance-t.distance}function Gh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Gh(r[o],t,e,!0)}}var gd=new z,pa=new z,Ya=class{constructor(t=new z,e=new z){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){gd.subVectors(t,this.start),pa.subVectors(this.end,this.start);let i=pa.dot(pa),r=pa.dot(gd)/i;return e&&(r=Le(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Qa(n){return Math.max(40,Math.min(160,Math.round(n/20)*20))}var Hd=n=>n/125;function su(n,t=!1){let e=new Xa(t?13818367:16775935,t?13544653:16768745,t?1.47:1.54),i=new uo(t?16768969:16773604,t?1.77:1.91);i.position.set(-6,10,5);let s=new uo(t?11924735:14282239,t?1.37:1.18);return s.position.set(4,5,-6),n.add(i,e,s,i.target),t&&(i.castShadow=!0,Object.assign(i.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:.05,far:40}),i.shadow.normalBias=.019,i.shadow.bias=-38e-5,i.shadow.radius=3,i.shadow.mapSize.set(2048,2048)),i}var iu,tc=10;function dr(){if(iu)return iu;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.24,.89],[.53,.54],[.84,.094],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),iu=new lr(n)}function _i(n,t,e=.34){let i=new Zt(new bn(n,t),new ye({map:dr(),color:4141399,transparent:!0,opacity:e,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.018,i}var po=new z;function wn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;po.copy(t),po[i]=0,po.normalize();let f=.5*o/(o+a),d=1-po.angleTo(n)/c;return Math.sign(po[e])===1?d*f:a/(o+a)+f+f*(1-d)}var ec=class extends pe{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,c=new z,f=new z(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,l=this.attributes.normal.array,h=this.attributes.uv.array,u=d.length/6,p=new z,_=.5/s;for(let g=0,m=0;g<d.length;g+=3,m+=2)switch(a.fromArray(d,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),d[g+0]=f.x*Math.sign(a.x)+c.x*r,d[g+1]=f.y*Math.sign(a.y)+c.y*r,d[g+2]=f.z*Math.sign(a.z)+c.z*r,l[g+0]=c.x,l[g+1]=c.y,l[g+2]=c.z,Math.floor(g/u)){case 0:p.set(1,0,0),h[m+0]=wn(p,c,"z","y",r,i),h[m+1]=1-wn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),h[m+0]=1-wn(p,c,"z","y",r,i),h[m+1]=1-wn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),h[m+0]=1-wn(p,c,"x","z",r,t),h[m+1]=wn(p,c,"z","x",r,i);break;case 3:p.set(0,-1,0),h[m+0]=1-wn(p,c,"x","z",r,t),h[m+1]=1-wn(p,c,"z","x",r,i);break;case 4:p.set(0,0,1),h[m+0]=1-wn(p,c,"x","y",r,t),h[m+1]=1-wn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),h[m+0]=wn(p,c,"x","y",r,t),h[m+1]=1-wn(p,c,"y","x",r,e);break}}};var Wd=Math.PI*2,Gd=(n,t)=>Math.sign(n)*Math.abs(n)**t;function Xd(n,t,e,i=!0){let s=[],r=[],o=[],a=[],c=i?n:n+1;for(let d=0;d<t;d++)for(let l=0;l<c;l++){let[h,u,p,_=1,g=0,m=0]=e(l/n,d,l);if(s.push(h,u,p),a.push(_),o.push(g,m),d){if(l===n)continue;let S=(d-1)*c+l,y=(d-1)*c+(l+1)%c;r.push(S,y,S+c,S+c,y,y+c)}}let f=new ne;return f.setAttribute("position",new Bt(s,3)),f.setAttribute("uv",new Bt(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.ao=a,f}function Me(n,t=16,e=1,i=!1){let s=Xd(t,n.length,(r,o)=>{let[a,c,f=c,d=0,l=1,h=0]=n[o],u=(r-.5)*Wd,p=re.clamp(.5+u/3.36,0,1);return[h+c*Gd(Math.sin(u),e),a,d+f*Gd(Math.cos(u),e),l,p,(a+.54)/1.08]},!i);if(i){let r=s.attributes.normal;for(let o=0;o<n.length;o++){let a=o*(t+1);r.setXYZ(a,0,r.getY(a),r.getZ(a)),r.setXYZ(a+t,0,r.getY(a),r.getZ(a))}}return s}function an(n,t,e,i=12,s=8){return new xs(1,i,s).scale(n,t,e)}function Ze(n,t,e,i=.06,s=1){return i?new ec(n,t,e,s,i):new pe(n,t,e)}function bs(n,t,e=8,i=1,s=0,r=[0,0,1]){let o=n.map(f=>new z(...f));if(s){let f=new xi(o);o=Array.from({length:s+1},(l,h)=>f.getPoint(h/s));let d=t;t=o.map((l,h)=>{let u=h/s*(d.length-1),p=Math.floor(u);return re.lerp(d[p],d[p+1]??d[p],u-p)})}let a=new z(...r),c=o.map((f,d)=>{let l=o[Math.min(d+1,o.length-1)].clone().sub(o[Math.max(d-1,0)]).normalize();Math.abs(l.dot(a))>.995&&(a=new z(1,0,0));let h=a.clone().cross(l).normalize();return a=l.clone().cross(h).normalize(),[h,a]});return Xd(e,o.length,(f,d)=>{let[l,h]=c[d],u=f*Wd,p=o[d].clone().addScaledVector(l,t[d]*Math.cos(u)).addScaledVector(h,t[d]*i*Math.sin(u));return[p.x,p.y,p.z,.8+.2*Math.sin(Math.PI*d/(o.length-1))]})}function Je(n,t,e=1){let i=new Ct(t),s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=(n.userData.ao?.[o]??1)*(typeof e=="function"?e(s.getX(o),s.getY(o),s.getZ(o)):e);r.push(i.r*a,i.g*a,i.b*a)}return n.setAttribute("color",new Bt(r,3)),n}var le={x:-3.42,z:-1.74},Ey=3.25,pr=(n,t,e)=>Math.min(e,Math.max(t,n)),nc=(n,t)=>Math.hypot(n,t),Vt=(n,t)=>nc(n.x-t.x,n.z-t.z),_e=n=>-6.22-.6*Math.sin(n*.52),qd=n=>n.z<_e(n.x),yi={left:-36,right:36,top:-55,bottom:29},sc={left:-13,right:13,top:76,bottom:100},ln=[{x:0,z:26},{x:0,z:78}],go=[[-8,81],[8,81],[-9,88],[9,88],[-8,96],[8,96],[0,97]],$d=n=>n.z>=sc.top?1:0,Tn=[Ey,-22.5,22.5],Yd=n=>Tn.some(t=>Math.abs(n-t)<=1.28),Vn=n=>$d(n)===1||!qd(n)&&Math.abs(n.x)<10.4&&n.z<8,Hn=n=>qd(n)?n.z<-28?2:1:0,vi=[[-8.45,-.62,.94],[-8.6,-4.7,.83],[-1.11,-4.19,.67],[7.42,-3.29,1.15],[8.42,1.659,.78],[-7.92,7.2,.99],[-4.93,11.38,.82],[7.71,9.59,.99],[10.7,6.7,1.13],[-12,1.33,1.18],[-14,6.44,1.3],[-12,-3,.9],[14,-2.32,1.17],[-7.64,-10.81,1.32],[-4.32,-9.63,.95],[.59,-12.54,1.09],[9.43,-11.1,.94],[11.2,-12.3,1.26],[-12.63,-14.66,1.16],[-8.93,-17.42,.91],[-6.45,-23.45,1.22],[.13,-19.51,1.12],[7.38,-18.37,1.26],[11.37,-16.61,.95],[12.5,-23.17,1.26],[4.3,-26.42,1.21],[-10.55,-28.33,1.04],[-14.57,-21.21,.86],[-3.38,-29.71,.96],[14.59,-29.24,1.1]],Ss=[[-5.17,3.96,1],[5.32,4.26,.91],[8.2,-.06,.6],[1.16,-4.6,.58],[-9.45,5.38,.83],[-10.23,-10.8,.92],[-1.06,-10.43,.69],[7.62,-9.66,.61],[7.44,-21.5,1.1],[-6.53,-15.1,.72],[-13.6,-25.5,1.1],[1.43,-24.31,.81],[12.5,3.66,.69]],rc=[[1.77,-9.84],[6.29,-11.32],[-2.42,-14.43],[3.16,-16.08],[12.46,-14.67],[-10.74,-13.69],[-5.3,-19.4],[10.54,-22.29],[.3,-22.46],[-11.8,-22.36],[-4.91,-26.33],[5.77,-28.72],[13.67,-26.48],[-13.19,-9.16]];rc.push([-29,-14],[30,-10],[-23,-24],[20,-22],[32,-28],[27,-45],[8,-49],[-9,-51],[-17,-38],[-32,-49],[-30,-34],[3,-36],[14,-31],[-21,-46]);var ru=[[4.65,-10.23,4,0],[-2.26,-12.2,4,0],[19,-19,4,1],[9.11,-16.4,5,0],[-8.65,-12.6,5,0],[-16.4,-18.2,5,1],[-4.03,-17.15,6,0],[24.43,-12.11,6,0],[30.45,-23.52,6,1],[13.21,-21.82,7,0],[-29,-11.1,7,0],[-22,-25.16,7,1],[-12.18,4.03,0,0],[4.12,11.82,0,0],[-25,8,0,1],[12.73,2.03,1,0],[21.71,13.1,1,0],[29,19.5,1,1],[-5.5,14.88,2,0],[16.6,16.3,2,0],[7,24.85,2,1],[-15.36,21.08,3,0],[-28.82,18.1,3,0],[-11.52,26,3,1],[-12,-32,8,0],[6.35,-33.5,8,0],[17,-42,8,1],[10,-39.3,9,0],[-27,-37.4,9,0],[-30,-45.55,9,1],[-21,-34,10,0],[28,-35,10,0],[-14,-49,10,1],[-4.8,-40.51,11,0],[26.51,-47.4,11,0],[1.5,-51.6,11,1]],Cy=[...rc,...ru];for(let n=0;n<258;n++){let t=Math.sin(n*78.59)*35,e=Math.cos(n*33.15)*41-13;Math.abs(t)<2.8&&e>22||Math.abs(t)<17&&e>=-31&&e<=11||Math.abs(e-_e(t))<3||Cy.some(([i,s])=>nc(t-i,e-s)<2.45)||vi.some(([i,s])=>nc(t-i,e-s)<3.3)||Ss.some(([i,s])=>nc(t-i,e-s)<2.5)||(n%3===1?Ss:vi).push([t,e,.74+n%11*.057])}var Zd=[[-4.62,-3.98,2.47],[-2.17,-3.33,.72],[5.41,-2.42,.45],[-3.62,-1.91,.47],...[-4.32,4.32].flatMap(n=>[78,84,92,98].map(t=>[n,t,.87])),...go.map(([n,t])=>[n,t,2.28]),...vi.map(([n,t,e])=>[n,t,e*.582]),...Ss.map(([n,t,e])=>[n,t,e*.83])],ic=new Map,Ry=(n,t)=>Math.floor(n/4)*256+Math.floor(t/4);for(let n of Zd){let[t,e,i]=n;for(let s=Math.floor((t-i)/4);s<=Math.floor((t+i)/4);s++)for(let r=Math.floor((e-i)/4);r<=Math.floor((e+i)/4);r++){let o=s*256+r;ic.has(o)||ic.set(o,[]),ic.get(o).push(n)}}var Iy=[];function cn(n,t){let e=t>=sc.top?sc:yi;if(n<e.left||n>e.right||t<e.top||t>e.bottom||Math.abs(t-_e(n))<1.57&&!Yd(n))return!1;for(let[i,s,r]of ic.get(Ry(n,t))??Iy)if((i-n)**2+(s-t)**2<r*r)return!1;return!0}function ou(n,t,e,i,s){let[r,o]=n,a=Math.floor(Math.random()*121);for(let c=0;c<121;c++){let f=(a+37*c)%121,d={x:r+f%11-5,z:o+Math.floor(f/11)-5};if(!(s&&d.x===s.homeX&&d.z===s.homeZ)&&!(Vn(d)||Hn(d)!==t||Math.abs(d.z-_e(d.x))<1.9||Vt(d,ln[0])<2.2)&&!(!cn(d.x,d.z)||!cn(d.x+.35,d.z)||!cn(d.x-.35,d.z)||!cn(d.x,d.z+.35)||!cn(d.x,d.z-.35))&&!(e.some(l=>l.hp&&Vt(l,d)<1.65)||i.some(l=>Vt(l,d)<1.1)))return d}return{x:r,z:o}}function au(n,t,e){cn(n.x+t,n.z+e)?(n.x+=t,n.z+=e):cn(n.x+t,n.z)?n.x+=t:cn(n.x,n.z+e)&&(n.z+=e)}function mo(n,t){let e=t.x-n.x,i=t.z-n.z,s=e*e+i*i;if(!s)return!0;for(let[r,o,a]of Zd){if(r+a<Math.min(n.x,t.x)||r-a>Math.max(n.x,t.x)||o+a<Math.min(n.z,t.z)||o-a>Math.max(n.z,t.z))continue;let c=pr(((r-n.x)*e+(o-n.z)*i)/s,0,1);if((n.x+c*e-r)**2+(n.z+c*i-o)**2<a*a)return!1}if(Math.min(n.z,t.z)<-4&&Math.max(n.z,t.z)>-8.5){let r=Math.ceil(Math.sqrt(s)*24);for(let o=1;o<=r;o++){let a=n.x+e*o/r;if(Math.abs(n.z+i*o/r-_e(a))<1.57&&!Yd(a))return!1}}return!0}function xo(n,t){let e=$d(n)?sc:yi,i={x:pr(t.x,e.left,e.right),z:pr(t.z,e.top,e.bottom)};if(!cn(i.x,i.z))t:for(let d=.24;d<4;d+=.24)for(let l=0;l<24;l++){let h=Math.atan2(n.z-i.z,n.x-i.x)+Math.PI/12*l,u=i.x+d*Math.cos(h),p=i.z+d*Math.sin(h);if(cn(u,p)){i.x=u,i.z=p;break t}}if(mo(n,i))return[i];let s=[{...n,g:0,f:0}],r=new Map,o=s[0],a=d=>{let l=s.length;for(;l>0;){let h=l-1>>1;if(s[h].f<=d.f)break;s[l]=s[h],l=h}s[l]=d},c=()=>{let d=s[0],l=s.pop();if(s.length){let h=0;for(;2*h+1<s.length;){let u=2*h+1;if(u+1<s.length&&s[u+1].f<s[u].f&&u++,s[u].f>=l.f)break;s[h]=s[u],h=u}s[h]=l}return d};for(let d=0;s.length&&d<34500;d++){let l=c();if(!(l.g>(r.get(l.x*256+l.z)??1/0))){if(Vt(l,i)<Vt(o,i)&&(o=l),Vt(l,i)<.76&&mo(l,i)){o={...i,prev:l};break}for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let p={x:Math.round(2*l.x+h)/2,z:Math.round(2*l.z+u)/2,prev:l},_=p.x*256+p.z,g=l.g+Vt(l,p);(r.get(_)??1/0)<=g||!cn(p.x,p.z)||!cn((l.x+p.x)/2,(l.z+p.z)/2)||(r.set(_,g),a({...p,g,f:g+Vt(p,i)*1.12}))}}}let f=[];for(;o.prev;){f.unshift({x:o.x,z:o.z});let d=o.prev;for(;d.prev&&mo(o,d.prev);)d=d.prev;o=d}return f}function An(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var oc=136,Py=-13,cu=[[[0,27],[-2,22],[-2,13],[1.1,8],[-.7,3.5],[0,.72],[1.1,-.9],[3.25,-3.12],[3.25,-7],[3.25,-9.4],[2.3,-12.31],[3.32,-15.7],[.43,-18.5],[-2.1,-22.6],[-2.8,-27]],[[.23,.33],[-1.9,-.16],[-3.48,-1.09],[-4.15,-2.3]],[[-2.7,-.62],[-7,1.74],[-12,.16],[-17,2.4]],[[.38,1.01],[3.1,1.1],[6,.03],[11.27,1.1],[17,-.1]],[[2.85,-11.32],[6.9,-13.52],[11,-14.24],[14.76,-18.33],[12.04,-22.64],[7.33,-24.36],[3,-28.94]],[[2.5,-15.5],[-2.3,-15.4],[-5.88,-13.1],[-10.33,-12.2],[-14.8,-16.8],[-14.3,-22.8],[-19,-30],[-22,-42],[-13,-50]],[[-17,2.4],[-22.5,-3],[-22.5,-11],[-16,-16],[-14,-21]],[[17,-.1],[22.5,-3],[22.5,-10],[17,-17],[20,-26],[26,-36],[20,-48],[3,-52]],[[-2.8,-27],[3,-32],[6,-39],[-4,-45],[1,-52]],[[-30,15],[-16,19],[-2,22],[10,20],[23,14],[22.5,-3]],[[-22.5,-3],[-28,6],[-30,15]]],ac=cu.map(n=>new xi(n.map(([t,e])=>new z(t,0,e))).getSpacedPoints(n.length*6));function mr(n,t,e=0){if(n*n+t*t<(2.05+e)**2)return!0;for(let[i,s]of ac.entries()){let r=(i===0?1.41:i===1?1.11:.838)+e;for(let o of s)if((o.x-n)**2+(o.z-t)**2<r*r)return!0}return!1}function Jd(n){let t=An(307),e=n?3072:4096,i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d");s.scale(e/oc,e/oc),s.translate(68,81);let r=(h,u,p,_,g,m=0)=>{s.fillStyle=g,s.beginPath(),s.ellipse(h,u,p,_,m,0,Math.PI*2),s.fill()};function o(h,u,p,_,g){s.save(),s.translate(h,u),s.scale(p,_);let m=s.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,g),m.addColorStop(.43,g+"ac"),m.addColorStop(1,g+"00"),r(0,0,1,1,m),s.restore()}let a=s.createLinearGradient(0,24,1,-52);[[0,"#566675"],[.295,"#728b93"],[.42,"#617783"],[.59,"#688e89"],[.65,"#827a91"],[.78,"#695881"],[1,"#544c72"]].forEach(([h,u])=>a.addColorStop(h,u)),s.fillStyle=a,s.fillRect(-68,-81,136,136);for(let h=0;h<1130;h++){let u=t()*98-49,p=t()*110-70;s.globalAlpha=t()*.31,o(u,p,1+t()*5,.6+t()*4,t()>.5?"#c697a9":"#203853")}s.globalAlpha=1;for(let h=0;h<32e3;h++){let u=t()*90-45,p=t()*100-64;r(u,p,.043+t()*.23,.033+t()*.077,t()>.5?"#c5e9e125":"#162f572a",t()*2)}s.lineCap=s.lineJoin="round";let c=(h,u,p)=>{s.beginPath();for(let _ of h)s.lineTo(_.x,_.z);s.strokeStyle=u,s.lineWidth=p,s.stroke()};for(let[h,u]of[["#73838b",.58],["#b1a099",.168],["#bdaea4",0]]){for(let[p,_]of ac.entries())c(_,h,(p===0?2.97:p===1?2.3:1.61)+u);r(.02,0,2.36+u,2.03+u,h,-.57)}for(let h=0;h<2900;h++){let u=ac[Math.floor(t()*ac.length)],p=u[Math.floor(t()*u.length)],_=p.x+t()*3.6-1.8,g=p.z+t()*3.6-1.8;mr(_,g,.1)&&r(_,g,.037+t()*.122,.019+t()*.064,t()<.45?"#7b637545":"#f9dfbf45",t()-.5)}for(let h=0;h<290;h++){let u=t()*72-36,p=t()*84-55;if(!mr(u,p,-.15))continue;let _=.094+t()*.284,g=_*.72;r(u,p+.038,_,g,"#837788"),r(u,p,_,g,"#c2b8b4")}let f=Array.from({length:690},(h,u)=>{let p=-65+u*.19;return{x:p,z:_e(p)}});for(let[h,u]of[[3.58,"#48435f"],[3.21,"#635574"],[2.96,"#384266"],[2.765,"#85e4dc"],[2.64,"#3d97ab"],[2.26,"#236083"],[1.84,"#223e69"]])c(f,u,h);for(let h=0;h<478;h++){let u=t()*84-42,p=_e(u)+(t()-.5)*2.31;r(u,p,t()*.22+.03,.014+t()*.046,t()<.3?"#e1fff99d":"#2cb8ce66",-.17*Math.cos(u*.52))}for(let[h,u,p]of vi)o(h+.52*p,u-.53*p,2.77*p,2.4*p,"#373851"),o(h,u,.93*p,.78*p,"#1a293b");for(let[h,u,p]of Ss)o(h,u,1.6*p,1.29*p,"#414058");o(-4.53,-3.35,4.88,3.37,"#386976"),o(-2.11,-3.44,1.33,.83,"#6a6860");for(let h of Tn)o(h,_e(h),2.3,3.42,"#192742");for(let h=0;h<225;h++){let u=t()*82-41,p=t()*94-59;if(mr(u,p,.82)||Math.abs(p-_e(u))<2.5)continue;let _=.5+t()*1.4;for(let g=0;g<3;g++)s.strokeStyle=g?"#c9b4d54f":"#4259706b",s.lineWidth=.042,s.beginPath(),s.ellipse(u,p,_+g*.127,_*.72+g*.11,.53,.2+g*.27,4.98),s.stroke()}for(let h=0;h<12;h++){s.beginPath(),s.arc(0,0,2.035,h*.524,h*.524+.388),s.strokeStyle="#ede2cead",s.lineWidth=.049,s.stroke();let u=h*.524;r(2.033*Math.cos(u),2.033*Math.sin(u),.064,.064,"#685873")}let d=new lr(i);d.colorSpace=nn,d.anisotropy=4;let l=new Zt(new bn(oc,oc),new Oe({map:d,roughness:1}));return l.rotation.x=-Math.PI/2,l.position.z=Py,l.receiveShadow=!0,l}var Qn="#394766",Ly="#29445c",ke="#d6ccca",gr="#dfa46a",lu="#8a6582",cc="#84edde",Vi="#fffdf0",lc=Math.PI,{cos:En,sin:Gn}=Math;function Kd(n,t){let e=An(147),i=V=>V[Math.floor(e()*V.length)],s=new Map,r={},o=new $t,a=new Jn,c=new z,f=new z,d=new on;function l(V,k){return r[V]||(r[V]=k()),r[V]}function h(V,k,F,Y,Q,st,ft,xt,Rt=0,At=0,Ht=0,H=!0){let rt=V.id+"-"+H;s.has(rt)||s.set(rt,{g:V,cast:H,items:[]}),o.compose(f.set(F,Y,Q),a.setFromEuler(d.set(Rt,At,Ht,"YXZ")),c.set(st,ft,xt)),s.get(rt).items.push({matrix:o.clone(),color:new Ct(k),x:F,y:Y,z:Q,r:Math.max(st,ft,xt),cluster:_})}let u=[];function p(V,k,F,Y,Q){u.push({x:V,y:k,z:F,r:Y,color:new Ct(Q),cluster:_})}let _=null,g=(V,k,F,Y,Q,st,ft,xt=0,Rt=0,At=0,Ht=!0)=>h(l("orb",()=>Je(an(1,1,1,12,8),Vi,(H,rt)=>.84+rt*.17)),V,k,F,Y,Q,st,ft,xt,Rt,At,Ht),m=(V,k,F,Y,Q,st,ft,xt=0,Rt=0,At=0,Ht=.09)=>h(l("box"+Ht,()=>Ze(1,1,1,Ht)),V,k,F,Y,Q,st,ft,xt,Rt,At),S=(V,k,F,Y,Q,st,ft,xt=0,Rt=0,At=0)=>h(l("cyl",()=>new Sn(1,1,1,30)),V,k,F,Y,Q,st,ft,xt,Rt,At),y=(V,k,F,Y,Q,st,ft,xt=0,Rt=0,At=0,Ht=!1)=>h(l("small",()=>an(1,1,1,6,4)),V,k,F,Y,Q,st,ft,xt,Rt,At,Ht),x=(V,k,F,Y,Q,st,ft,xt=0,Rt=!1)=>h(l("rock",()=>Je(new ms(1,0),Vi,(At,Ht)=>.8+.22*Ht)),V,k,F,Y,Q,st,ft,.11,xt,.14,Rt);function w(V,k,F,Y,Q=5){let st=e()*6.28;for(let ft=0;ft<Q;ft++){let xt=st+ft*2.4,Rt=F*(.65+.55*e()),At=l("petal",()=>Je(Me([[0,.047,.03],[.34,.18,.086],[.63,.165,.077],[.911,.095,.048,.048],[1,.002,.002,.09]],5),Vi,(Ht,H)=>.54+.55*H));h(At,i(Y),V,.008,k,Rt,Rt,Rt,e()*.9+.28,xt,0,F>.45)}}let M=["#8ca4ae","#8595b5","#ad9aba","#8fbfb6"],E=["#384964","#5a6791","#709aab","#64baae"];n.add(Jd(t));function R(V,k,F,Y){if(mr(V,k,.28))return;let Q=l("stalk",()=>bs([[0,0,0],[.16,.57,0],[.12,.87,0],[0,1,0]],[.072,.049,.071,.045],5));h(Q,"#675580",V,0,k,F,F,F),y(Y,V,F,k,.172*F,.256*F,.169*F),y(ke,V-.04*F,F*1.112,k+.085*F,.109*F,.116*F,.102*F)}function T(V,k,F,Y){let Q=k<-28,st=Y%4===1,ft=Q?"#695580":"#485471",xt=Q?"#f59b94":st?"#9fe6d6":"#ffbd90",Rt=Q?"#8a657f":st?"#417f8c":"#906884",At=l("spire",()=>Je(Me([[0,.528],[.294,.34],[.645,.21,.219,0,1,-.091],[1.31,.135,.135,0,1,-.241],[1.86,.172,.17,0,1,-.143],[2.22,.31],[2.48,.523]],10),Vi,(rt,lt)=>.72+lt*.09)),Ht=l("saucer",()=>{let rt=Me([[-.31,.035],[-.255,.59],[-.157,1.24],[-.062,1.445],[.051,1.478],[.194,1.15],[.28,.596],[.473,.281],[.508,.002]],28),lt=rt.attributes.position;for(let tt=0;tt<lt.count;tt++){let ht=Math.atan2(lt.getX(tt),lt.getZ(tt));lt.setY(tt,lt.getY(tt)+.091*Math.sin(ht*4)*Math.hypot(lt.getX(tt),lt.getZ(tt)))}return rt.computeVertexNormals(),Je(rt,Vi,(tt,ht)=>.87+ht*.58)});function H(rt,lt,tt,ht){h(At,ft,rt,0,lt,tt,tt,tt);for(let It=0;It<3;It++){let pt=2.132+It*.109;S(It===1?xt:Rt,rt,pt*tt,lt,(.319+It*.071)*tt,.074*tt,(.319+It*.071)*tt)}h(Ht,xt,rt,2.491*tt,lt,1.018*tt,tt,1.018*tt,ht,.11,ht),h(Ht,Rt,rt,2.597*tt,lt,tt,tt,tt,ht,.11,ht),g(xt,rt,3.094*tt,lt,.186*tt,.151*tt,.186*tt);for(let It=0;It<9;It++){let pt=It*2.399,N=.962*Gn(pt),C=.962*En(pt),q=ht*(N-C)+.09*Math.sin(4*(pt-.11));if(y(xt,rt+N*tt,(2.831+q)*tt,lt+C*tt,.098*tt,.047*tt,.11*tt),It%2===0){let nt=.31+.232*Math.cos(It*6.9);y(ft,rt+N*tt,(2.31-nt*.5+q)*tt,lt+C*tt,.024*tt,(nt*.6+.026)*tt,.024*tt),y(xt,rt+N*tt,(2.29-nt+q)*tt,lt+C*tt,.069*tt,.135*tt,.069*tt),p(rt+N*tt,(2.29-nt+q)*tt,lt+C*tt,.704*tt,xt)}}}if(_={x:V,z:k,s:F},Y%5===2){let rt=l("ancient",()=>new We(1,.17,7,36,5.59));h(rt,"#484268",V,1.48*F,k,F,F,F,.03,-.4,.962),h(rt,"#88ccd4",V,1.48*F,k,.975*F,.975*F,.975*F,.03,-.4,.81),h(rt,ft,V,1.48*F,k,1.12*F,1.12*F,1.12*F,.03,-.4,1.53);let lt=l("seed",()=>new Ye(1));h(lt,xt,V,1.58*F,k,.297*F,.557*F,.297*F,0,.62),p(V,1.58*F,k,2.08*F,xt),x(ft,V,.293*F,k,.885*F,.598*F,.68*F,.62)}else if(Q){let rt=l("curl",()=>Je(bs([[.13,0,0],[.47,.46,.05],[.88,1.07,-.07],[.75,1.714,-.267],[.37,2.16,-.228],[.38,2.538,-.144]],[.295,.301,.209,.174,.109,.018],t?6:9,.77,t?5:12),Vi,(tt,ht)=>.57+.175*ht));for(let tt=0;tt<4;tt++){let ht=tt*lc*.5+Y*.53,It=.84+.23*En(tt*1.8+Y);h(rt,tt%2?"#997aab":"#627e99",V,0,k,F,F*It,F,0,ht);for(let pt=0;pt<3;pt++){let N=.737+.154*pt,C=.04-pt*.07,q=.68+.19*pt,nt=(.093-pt*.012)*F;y(tt%2?"#ffc887":"#aadcca",V+(En(ht)*N+Gn(ht)*C)*F,F*It*q,k+(En(ht)*C-Gn(ht)*N)*F,nt,nt,nt)}y("#eeb09f",V+(.38*En(ht)-.15*Gn(ht))*F,2.62*F*It,k+(-.15*En(ht)-.38*Gn(ht))*F,.055*F,.13*F,.055*F)}let lt=l("violet-seed",()=>Je(Me([[0,.012],[.16,.211],[.59,.363],[.81,.299],[1,.012]],7),Vi,(tt,ht)=>.76+.4*ht));p(V,1.951*F,k,2.436*F,"#ee85ab"),h(lt,"#eda3a7",V,1.275*F,k,F,1.135*F,F,0,Y),h(lt,"#ffd695",V,1.616*F,k,1.075*F,.521*F,1.075*F,0,Y),h(lt,"#ffd695",V,2.597*F,k,.304*F,.328*F,.304*F,0,Y)}else if(k<_e(V)&&Y%3===0){let rt=l("lens",()=>new We(1,.077,6,29));for(let lt of[-1,1]){let tt=l("fin",()=>Je(Me([[0,.36,.329],[.577,.435,.341],[1.252,.184,.258],[2,.115,.181],[2.18,0,0]],6),Vi,(ht,It)=>.74+.12*It));h(tt,"#484361",V+.526*lt*F,0,k,F,F,F,0,.07,-lt*.202),h(rt,"#9adaa9",V+.83*lt*F,1.47*F,k,.218*F,.248*F,.195*F,1.57,0,.14)}p(V,1.87*F,k,2.88*F,"#8ffff2"),g("#447486",V,1.87*F,k,.392*F,.39*F,.392*F),g("#a5f2d5",V,1.878*F,k,.281*F,.281*F,.48*F),h(rt,"#d5b48b",V,1.87*F,k,.571*F,.571*F,.571*F,.11,-.21),h(rt,"#95ccc1",V,1.87*F,k,.751*F,.751*F,.751*F,.81,1.34);for(let lt=0;lt<3;lt++)y("#c4e7e4",V,(.57+.286*lt)*F,k,.074*F,.11*F,.074*F)}else H(V,k,F,.14*Math.sin(Y+1)),H(V-.839*F,k+.4*F,.48*F,-.172);_=null;for(let rt=0;rt<6;rt++){let lt=rt*2.39;w(V+.553*F*En(lt),k+.553*F*Gn(lt),(.64+.447*e())*F,Q?M:E,5),rt<3&&R(V+.918*F*En(lt),k+.918*F*Gn(lt),F*.644,xt)}}vi.forEach(([V,k,F],Y)=>T(V,k,F,Y));for(let V=0;V<20;V++)for(let k of[-1,1]){let F=k*40,Y=V*4.65-57;x("#57627f",F,0,Y,3.36,3+e()*4,4.71,V,!0),x("#514967",V*4.45-40,0,k>0?33:-60,4.29,3+e()*3,4.2,V,!0)}function A(V,k,F){for(let Y=0;Y<5;Y++){let Q=Y*2.4,st=Y?.718:0,ft=F*(Y?.25+e()*.35:1);x(i(["#414966","#555472","#6e627d"]),V+F*st*En(Q),.24*ft,k+F*st*Gn(Q),ft,.834*ft,ft*.86,Q,!0),w(V+F*En(Q),k+F*Gn(Q),F*(.47+e()*.64),E)}for(let Y=0;Y<3;Y++){let Q=(Y-1)*F*.376,st=F*(Y===1?1.59:1.15),ft=l("spike",()=>new ka(1,1,5));h(ft,["#987dab","#9eb6c8","#a38991"][Y],V+Q,.54*st,k,st*.245,st,st*.25,0,.39,-Q*.7)}}for(let V of Ss)A(...V);for(let V=0;V<(t?3160:5530);V++){let k=e()*76-38,F=e()*88-57;if(Math.abs(F-_e(k))<1.78||mr(k,F,.02))continue;let Y=e();if(Y<.11){let Q=i(["#ce9e91","#80c0d4","#ffb791","#a786ce"]);for(let st=0;st<3;st++)R(k+e()*.53,F+e()*.37,.39+e()*.41,Q)}else if(Y<.25)w(k,F,.36+e()*.41,e()<.6?E:M,5);else if(Y<.35)for(let Q=0;Q<3;Q++){let st=e()*.186+.047;x("#6e6383",k+e()*.44,.007,F+e()*.4,st,.6*st,st,e()*6)}else w(k,F,.11+e()*.201,M,3)}for(let V=0;V<204;V++){let k=e()*76-38;if(Tn.some(st=>Math.abs(k-st)<1.86))continue;let F=V%2?1:-1,Y=_e(k)+F*(1.39+e()*.179),Q=e()*.363+.088;x("#595677",k,.008,Y,Q,.762*Q,Q*.968,e()*4,!0),V%3===0&&w(k,Y+F*.3,.85,E),V%6===0&&g("#58909f",k,.014,Y-F*.65,.231,.029,.167)}let L=-4.65,B=-4.02;_={x:L,z:B,s:1.4,lab:!0},S(Qn,L,.18,B,2.49,.34,2.21),S(ke,L,.373,B,2.45,.12,2.188),S("#c1ced4",L,1.27,B,2.21,1.71,2.03),S(ke,L,1.44,B,2.23,1.511,2.059),S(Qn,L,1.665,B,2.264,.956,2.088),S("#30637e",L,1.698,B,2.282,.707,2.095),S("#6caabb",L,1.913,B,2.287,.19,2.102);for(let V=0;V<12;V++){let k=V*lc/6;m(ke,L+2.22*Gn(k),1.69,B+2.055*En(k),.135,1.15,.107,0,k)}g(ke,L,2.23,B,2.342,1.317,2.186),S(lu,L,2.364,B,2.365,.241,2.193),S(ke,L,2.167,B,2.4,.217,2.239),S(Qn,L,3.437,B,.99,.188,.893),S(gr,L,3.594,B,.852,.136,.765),g("#5d91ab",L,3.65,B,.674,.319,.61),S(Qn,L-1.031,3.762,B-.13,.048,1.786,.048),g(gr,L-1.031,4.639,B-.13,.131,.131,.131),m(ke,L,.82,B+1.973,1.67,2.56,.648,0,0,0,.173),m(Qn,L,.91,B+2.081,1.426,2.055,.636,0,0,0,.158),m("#5d849b",L,.906,B+2.225,1.17,1.81,.389,0,0,0,.128),m(Qn,L,.853,B+2.431,.052,1.674,.04);for(let V of[-1,1])m(cc,L+.306*V,1.252,B+2.43,.355,.356,.057,0,0,0,.282);m(lu,L,2.115,B+2.149,1.893,.311,.947),m(ke,L,2.1,B+2.645,.928,.092,.045);for(let V=0;V<3;V++)m(V===2?"#8ba2b0":ke,L,.345-V*.127,B+2.408+V*.245,1.723+.079*V,.194,.411);let v=L+.027;S(ke,v,2.822,B+1.948,.525,.124,.525,lc/2),S(lu,v,2.822,B+2.023,.425,.062,.425,lc/2),g(gr,v,2.822,B+2.105,.209,.209,.093),h(l("logo",()=>new We(.299,.032,6,26)),ke,v,2.822,B+2.179,1,.44,1,0,0,.388);for(let V of[-1,1])m(Qn,L+1.25*V,1.049,B+1.698,.253,1.98,.213,0,.644*V),m(cc,L+1.289*V,1.042,B+1.783,.069,.603,.117,0,.644*V);_=null,m(Qn,le.x,.614,le.z,.396,1.226,.375),m(ke,le.x,1.098,le.z,.865,.694,.323,-.29),m(Ly,le.x,1.132,le.z+.117,.742,.548,.161,-.29),m(cc,le.x,1.176,le.z+.218,.231,.24,.044,-.29,0,.785);for(let[V,k,F]of[[-2.09,.426,-3.056],[-1.386,.365,-3.69],[-2.041,1.101,-3.181],[-7.181,.404,-2.224]]){let Y=k>1?.72:1;m("#535671",V,k,F,.899*Y,.822*Y,.825*Y,0,-.258),m(gr,V,k+.254*Y,F,.934*Y,.186*Y,.848*Y,0,-.258),m(ke,V-.091,k-.052,F+.394*Y,.416*Y,.229*Y,.052*Y,0,-.258)}for(let V of Tn){let k=_e(V);for(let F=0;F<11;F++){let Y=k-2.167+.433*F;m(F%2?"#686b81":"#777c90",V,.045,Y,3.17,.115,.418,0,0,0,.049);for(let Q of[-1,1])if(m(cc,V+Q*1.276,.108,Y,.056,.021,.357),F%4===1&&m("#e6dacc",V+Q*.16,.108,Y,.362,.021,.069,0,-.539*Q),F%5===0){let st=V+Q*1.549;S(Qn,st,.447,Y,.132,.878,.132),S(ke,st,.717,Y,.168,.49,.168),S(gr,st,.94,Y,.182,.13,.182)}}for(let F of[-1,1])m("#444061",V+F*1.54,.164,k,.153,.249,4.707),m("#89d2da",V+F*1.54,.678,k,.121,.109,4.473)}let b=5.41,P=-2.42;S("#353c5a",b,.868,P,.105,1.736,.105),S(ke,b,1.727,P,.15,.182,.15),m("#6d7591",b,1.277,P,1.5,.55,.17,0,-.25,.09),m("#374661",b-.024,1.307,P+.053,1.417,.433,.124,0,-.25,.09);for(let V of[-1,1])m(ke,b-.22,1.342+.075*V,P+.126,.305,.105,.058,0,-.25,V*.668);m(ke,b+.032,1.34,P+.157,.535,.097,.06,0,-.25,.09);for(let V=0;V<=12;V++)for(let k of[-1,1])for(let[F,Y]of[[36.36*k,-55+7*V],[-36+V*6,k>0?29.33:-55.33]])S(Qn,F,.293,Y,.148,.58,.148),S(gr,F,.629,Y,.129,.107,.129);let U=new Oe({roughness:.92});for(let V of s.values()){let{g:k,cast:F,items:Y}=V,Q=new Map;for(let ft of Y){let xt=Math.floor(ft.x/8)*8+4,Rt=Math.floor(ft.z/8)*8+4,At=xt*256+Rt;Q.has(At)||Q.set(At,{x:xt,z:Rt,r:0,items:[]});let Ht=Q.get(At);Ht.r=Math.max(Ht.r,ft.r+6+Math.abs(ft.y-1.127)*1.68),Ht.items.push(ft)}V.cells=[...Q.values()],V.items=null;let st=V.mesh=new ds(k,U,Y.length);st.instanceMatrix.setUsage(ys),st.setColorAt(0,Y[0].color),st.instanceColor.setUsage(ys),st.frustumCulled=!1,st.castShadow=F,st.receiveShadow=!0,n.add(st)}let O=new ds(new bn(1,1),new ye({transparent:!0,map:dr(),depthWrite:!1,blending:di,opacity:.35,fog:!1}),u.length);O.frustumCulled=!1,n.add(O);let D=-100,Z=-100,it=0,j=0,ct=0;return(V,k,F,Y,Q)=>{if(Math.hypot(V-D,k-Z)<.22&&Math.abs(F-it)<.015&&Y===j&&Q===ct)return;D=V,Z=k,it=F,j=Y,ct=Q;let st=Gn(F),ft=En(F);a.setFromEuler(d.set(-.543,F,0,"YXZ"));let xt=0;for(let Rt of u){let{x:At,y:Ht,z:H,r:rt,color:lt,cluster:tt}=Rt,ht=(At-V)*ft-(H-k)*st,It=(H-k)*ft+(At-V)*st;if(Math.abs(ht)>Y+rt||Math.abs((Ht-1.127)*.856-It*.517)>Q+rt)continue;let pt=(tt.z-k)*ft+(tt.x-V)*st;pt>.24&&Math.abs((tt.x-V)*ft-(tt.z-k)*st)<1.77*tt.s+.42&&pt<6.8*tt.s||(o.compose(f.set(At+st*rt*.23,Ht+rt*.14,H+ft*rt*.23),a,c.set(rt,rt,1)),O.setMatrixAt(xt,o),O.setColorAt(xt++,lt))}O.count=xt,xt&&(O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0);for(let{mesh:Rt,cells:At,cast:Ht}of s.values()){let H=0;for(let rt of At){let lt=rt.x-V,tt=rt.z-k;if(!(Math.abs(lt*ft-tt*st)>Y+rt.r+2||Math.abs(lt*st+tt*ft)>Q*1.94+rt.r*2+2))for(let ht of rt.items){let It=ht.x-V,pt=ht.z-k;if(ht.r>=4.2&&(Math.abs(ht.x)>=40||ht.z>=33||ht.z<=-60)&&It*st+pt*ft>0)continue;let N=ht.r+(Ht?1.07:.45);if(Math.abs(It*ft-pt*st)>Y+N||Math.abs((ht.y-1.127)*.856-(It*st+pt*ft)*.517)>Q+N)continue;let C=ht.cluster;if(C){let q=(C.x-V)*ft-(C.z-k)*st,nt=(C.z-k)*ft+(C.x-V)*st;if(C.lab){if(nt>.24&&nt<5.85&&Math.abs(q)<2.77&&ht.y>.41)continue}else if(nt>.24&&Math.abs(q)<1.77*C.s+.42&&nt<6.8*C.s)continue}Rt.setMatrixAt(H,ht.matrix),Rt.setColorAt(H,ht.color),H++}}if(Rt.count=H,Rt.visible=H>0,!!H)for(let rt of[Rt.instanceMatrix,Rt.instanceColor])rt.clearUpdateRanges(),rt.addUpdateRange(0,rt.itemSize*H),rt.needsUpdate=!0}}}var Gi=["Headgear","Overhead-Gear","Facegear","Neckgear","Bodygear","Mainhand-Gear","Offhand-Gear","Leggear","Footgear","Handgear","Wristgear","Auragear"],xr=["Beginner","Vanguard"],Wi=(n,t)=>n===5||n===6?!t:n>=14?!!t:!0,_o=n=>n.gear.includes(14)?"thrust":n.gear.includes(15)?"slash":n.gear.includes(5)?"scan":"punch",Mi={thrust:.4,slash:.5},hc=[3,4,5,6,7,8,9,10],Dy=[["Orbit Shell","\u0E2B\u0E21\u0E27\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28","def",2],["Halo Relay","\u0E40\u0E2A\u0E32\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","pulse",4],["Echo Visor","\u0E41\u0E27\u0E48\u0E19\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C\u0E41\u0E23\u0E48","atk",2],["Thermal Collar","\u0E1B\u0E01\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1B\u0E23\u0E31\u0E1A\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34","def",1],["Pioneer Vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E41\u0E23\u0E48","def",2],["Pulse Reader","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2A\u0E41\u0E01\u0E19\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E23\u0E48","pulse",3,"neutral"],["Prism Cell","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E1C\u0E25\u0E36\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19","heal",3],["Drift Cargo","\u0E01\u0E32\u0E07\u0E40\u0E01\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21\u0E40\u0E01\u0E23\u0E32\u0E30\u0E40\u0E02\u0E48\u0E32","def",1],["Trek Boots","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1C\u0E34\u0E27\u0E14\u0E32\u0E27","speed",5],["Link Gloves","\u0E16\u0E38\u0E07\u0E21\u0E37\u0E2D\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","atk",2],["Field Band","\u0E2A\u0E32\u0E22\u0E23\u0E31\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","heal",2],["Aether Ring","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01 Elite","atk",6],["Rare Earth Stone","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E27\u0E34\u0E08\u0E31\u0E22","",0],["Elite Core","\u0E41\u0E01\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15 Elite","",0],["Shard Knife","\u0E21\u0E35\u0E14\u0E1C\u0E25\u0E36\u0E01\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E31\u0E49\u0E19\u0E08\u0E32\u0E01 Luma Fields \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E41\u0E17\u0E07","atk",5,"dark"],["Dusk Saber","\u0E14\u0E32\u0E1A\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E41\u0E23\u0E48\u0E21\u0E48\u0E27\u0E07\u0E02\u0E2D\u0E07 Violet Reach \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1F\u0E31\u0E19\u0E42\u0E04\u0E49\u0E07","atk",7,"water"],["Orbit Guard","\u0E42\u0E25\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E41\u0E19\u0E27\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","def",3],["Life Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 HP \u0E17\u0E31\u0E19\u0E17\u0E35","hp",45],["Azure Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 SP \u0E17\u0E31\u0E19\u0E17\u0E35","energy",35],["Solar Tonic","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35 60 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","boost",6]].map(([n,t,e,i,s=null],r)=>({id:r,name:n,description:t,stat:e,value:i,element:s,category:r>=17?"usable":r===12||r===13?"quest":"gear",cooldown:r>=17?r===19?60:8:0,slot:r>=17?null:Gi[r>=14?r===16?6:5:r]??null})),jd={12:2},uc={atk:"ATK",def:"DEF",speed:"SPD %",pulse:"Pulse",heal:"Regen"},Uy=[{id:0,name:"Star Punch",base:8,growth:5,scaling:3,cooldown:.64,stat:"atk",max_rank:10},{id:1,name:"Nova Pulse",element:"spirit",base:25,growth:12,scaling:3,cooldown:5,stat:"pulse",max_rank:10},{id:2,name:"Regen",base:20,growth:10,scaling:0,cooldown:12,stat:"heal",max_rank:10},{id:3,name:"Flux",base:22,growth:4,scaling:0,cooldown:16,stat:"energy",max_rank:10},{id:4,name:"Prism Ward",base:2,growth:1,scaling:0,cooldown:18,stat:"ward",max_rank:10},{id:5,name:"Comet",element:"fire",base:17,growth:7,scaling:3,cooldown:2.5,stat:"atk",max_rank:10}].map((n,t)=>({element:null,...n,cost:[0,12,10,0,8,6][t],role:["normal","active","hp","sp","buff","active"][t]})),Ny=[{id:0,name:"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E23\u0E27\u0E08",objective:"\u0E40\u0E01\u0E47\u0E1A Rare Earth Stone",goal:3,xp:80,field:"stone"},{id:1,name:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E",objective:"\u0E01\u0E33\u0E08\u0E31\u0E14\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E15\u0E48\u0E32\u0E07\u0E14\u0E32\u0E27",goal:5,xp:65,field:"kills"},{id:2,name:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34",objective:"\u0E40\u0E01\u0E47\u0E1A Elite Core",goal:1,xp:120,field:"cores"}],Fy=[{id:0,name:"Gadolinium Base"},{id:1,name:"Gadolinium Settlement"}],Oy=[{id:0,name:"Aurora Basin",terrain:"\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A\u0E2A\u0E1B\u0E2D\u0E23\u0E4C",level:1},{id:1,name:"Luma Fields",terrain:"\u0E17\u0E38\u0E48\u0E07\u0E1C\u0E25\u0E36\u0E01",level:3},{id:2,name:"Violet Reach",terrain:"\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07",level:6}],By=[["Velora","earth",0,1,44,7,23],["Nimbi","water",0,1,50,8,25],["Fenn","fire",0,2,62,9,30],["Clove","wind",0,2,70,10,32],["Myla","earth",1,1,48,9,30],["Aster","fire",1,3,80,12,38],["Rook","neutral",1,4,104,14,50],["Orbis","wind",1,4,93,13,47],["Tauri","spirit",2,6,158,18,66],["Vesper","dark",2,6,145,19,70],["Mirra","holy",2,7,172,20,80],["Koru","dark",2,8,210,22,96]],Qd=By.flatMap(([n,t,e,i,s,r,o],a)=>[0,1].map(c=>({id:a*2+c,name:n,element:t,zone:e,species:a,elite:c,nocturnal:a%2,level:i+c*3,hp:Math.round(s*(c?2.35:1)),attack:Math.round(r*(c?1.55:1)),xp:o*(c?3:1),respawn:c?29:11,drop_id:c?13:null}))),ky=Qd.flatMap(n=>[{monster:n.id,item:17+n.species%3,chance:40},...n.elite?[{monster:n.id,item:13,chance:100}]:[]]).map((n,t)=>({id:t,...n})),Tt={items:Dy,skills:Uy,monsters:Qd,quests:Ny,zones:Oy,maps:Fy,drops:ky};function tp(n){if(n)for(let t of Object.keys(Tt))Tt[t].splice(0,Tt[t].length,...n[t])}function bi(n,t=0,e=Tt){if(e.skills[t]?.element)return e.skills[t].element;let i=n.gear.find(s=>e.items[s]?.slot==="Mainhand-Gear");return e.items[i]?.element??"neutral"}function Hi(n,t,e=Tt){return n.gear.reduce((i,s)=>i+(e.items[s]?.stat===t?e.items[s].value:0),0)}function Xi(n,t,e=Tt){let i=e.skills[t];return i.base+i.growth*(n.ranks[t]??1)+i.scaling*n.lv+Hi(n,i.stat,e)+([0,1,5].includes(t)?n.boost??0:0)}function ep(n,t=Tt){return{atk:Xi(n,0,t),def:Hi(n,"def",t)+(n.ward||0),speed:100+Hi(n,"speed",t)}}var _r=2.71,vr=1.05,ws=1.358,fc=.302,hu=.53,Ke=.77,zy=28*Math.PI/180,Re=[-1,1],je=n=>n<0?"R":"L",vo=["Little","Ring","Middle","Index"],uu=n=>(n-1.5)*.071,fu=n=>[.155,.197,.219,.198][n];function np(){let n=[],t={};function e(l,h,u=0,p=0,_=0){let g=new ro;return g.name=l,g.position.set(u,p,_),g.userData.index=n.length,n.push(g),t[l]=g,h&&h.add(g),g}function i(l,h,u=0,p=0,_=0){let g=new xe;g.name="Socket_"+l,g.position.set(u,p,_),h.add(g)}let s=e("root"),r=e("hip",s,0,_r),o=e("Spine_Lower",r,0,.045),a=e("Spine_Mid",o,0,.055),c=e("chest",a,0,.06),f=e("Neck",c,0,1.23),d=e("head",f,0,hu,.015);i("Waist",r,0,.145),i("Back",c,0,.57,-.29),i("Chest",c,0,.68,.31),i("Neck",f),i("Head",d,0,.38),i("AboveHead",d,0,.81),i("Face",d,0,-.04,.39),e("Smile",d,0,-.313*Ke,.44*Ke);for(let l of Re){let h=je(l);i("Ear_"+h,d,l*.435,-.104,.032),e("Gaze_"+h,d,l*.158*Ke,-.064*Ke,.314*Ke),e("Brow_"+h,d,l*.207*Ke,.135*Ke,.452*Ke);let u=e("Clavicle_"+h,c,l*.185,.958),p=e("arm"+l,u,.338*l);p.rotation.z=l*zy;let _=e("elbow"+l,p,0,-.622),g=e("hand"+l,_,0,-.552);i("Shoulder_"+h,p),i("Wrist_"+h,g),i("Hand_"+h,g,0,-.166,.012);let m=e("grip"+l,g,0,-.178);for(let M=0;M<4;M++){let E=vo[M]+"_"+h,R=e(E,m,0,0,uu(M));e(E+"_Tip",R,0,-fu(M)*.52)}let S=e("Thumb_"+h,g,-l*.045,-.08,.093);e("Thumb_"+h+"_Tip",S,-l*.035,-.083,.05),e("BeltMount_"+h,r);let y=e("thigh"+l,r,l*.284);i("Hip_"+h,r,l*.446,.12);let x=e("shin"+l,y,0,-vr),w=e("foot"+l,x,0,-ws);e("Toe_"+h,w,0,-.12,.245),i("Foot_"+h,w)}return s.updateMatrixWorld(!0),{bones:n,byName:t,root:s}}var du="#f5ae51",dc="#413754",Vy="#ffecca",ip="#81faff";function sp(n,t){let{patch:e,ball:i,put:s}=n;if(t(14)||t(15)){let r="hand-1",o=t(15),a=o?1.42:.716;n.module(o?"saber":"shard"),e(r,dc,0,-.164,.023,.101,.461,.107,.032),i(r,du,0,.066,.023,.092,.087,.092),e(r,du,0,-.361,.023,.521,.091,.139,.042),e(r,dc,0,-.412,.023,.268,.161,.174,.029);let c=Me([[-a,.001,.002],[-a*.74,.114,.054],[-a*.17,.157,.072],[0,.104,.056]],4);s(r,c,o?"#8cdfee":"#cfacff",0,-.442,.023),s(r,new Ye(1).scale(.044,a*.409,.024),Vy,0,-.442-a*.383,.079),i(r,ip,0,-.412,.113,.058,.053,.029)}if(t(16)){n.module("orbitGuard");let r="hand1";for(let[o,a,c]of[[.114,.469,dc],[.164,.448,du],[.183,.391,"#7160ae"],[.223,.286,dc]])s(r,new Sn(a,a,.104,10),c,o,-.091,.105,[0,-.52,1.57]);s(r,new Ye(1).scale(.105,.229,.146),ip,.307,-.086,.162,[0,-.52,0])}}function rp(n,t,e,i,s){let r=n==="slash",o=Mi[n],a=(y,x)=>re.smoothstep(t,y,x),c=r?.3:.21,f=a(0,c)-a(c,o),d=a(c,o)-(r?a(o,.65):a(.51,.86)),l=r?a(o,.65)-a(.68,1):0,h=a(0,.2)-a(.7,1),u=d+l,p=(r?-.45:-.24)*f+.31*d+.52*l,_=-.1*f+.38*d+.53*l,g=-.14*f+(r?.38:.58)*d+.44*l,m=a(.14,o)-a(.64,1),S=_r-.01-.09*f-.24*u-.1*l-.1*m;if(i.hip.position.z=re.lerp(i.hip.position.z,g,s),i.hip.position.y=re.lerp(i.hip.position.y,S,s),e("hip"),e("chest",.02+_,p,-.11*f+.08*u),e("head",-.18-_*.79,-p*.85,.05*f),e("arm1",-.24*h+.43*u,0,.24+.24*h),e("elbow1",-.34-1.14*h,-.24*h,-.08),e("hand1",0,.14+.49*h,-.45*h),r)e("arm-1",-.04-2.41*f-1.15*d-.88*l,0,-.23-.43*f+.06*d+.29*l),e("elbow-1",-.34-.45*f+.15*d+.1*l,0,.08*u),e("hand-1",-.38*f-.2*d+.16*l,-.13,0);else{let y=f+.65*(a(.51,.8)-a(.8,1));e("arm-1",-.04+.66*y-1.39*d,0,-.23-.2*y+.12*d),e("elbow-1",-.34-1.53*y+.23*d,0,.12*y),e("hand-1",-.24*y-.11*d,-.13,.22*y)}return e("grip-1",0,0,.09+.72*h),e("grip1",0,0,-.09-.72*h),m}function op(n,t,e,i,s){let r=(d,l)=>re.smoothstep(t,d,l),o=r(0,.23)-r(.23,.47),a=r(.19,.45)-r(.57,.98),c=r(0,.15)-r(.69,1),f=-.43*o+.51*a;i.hip.position.z=re.lerp(i.hip.position.z,.297*a-.126*o,s),e("chest",.04+.27*a-.1*o,f,0),e("head",-.183,-f*.76,.05*c),e("arm1",-.39*c,0,.19+.24*c),e("elbow1",-.34-c*1.316,-.24*c,-.12),e("hand1",0,.61*c,-.49*c),e("arm-1",.311*o-1.493*a,-.208*a,-.222-.246*o),e("elbow-1",-.36-1.171*o+.258*a,.153,0),e("hand-1",n==="scan"?1.22*a:0,.04,0),e("thigh-1",-.056-.584*a,0,-.14),e("shin-1",.094+.49*a),e("thigh1",.22*a,0,.168),e("shin1",.075+.18*o)}var mu={slash:new jn(2.66,3.21,24,1,-Math.PI/2,1.22),scan:new jn(.447,.522,28),punch:new jn(.387,.479,16)},ap=[],yo=mu.slash.attributes.position,pu=yo.count/2;for(let n=0;n<yo.count;n++){let t=n%pu/(pu-1);n<pu&&yo.setXYZ(n,yo.getX(n)*(1+.2*t),yo.getY(n)*(1+.2*t),0),ap.push(.38,.9,1,(1-t)**1.56)}mu.slash.setAttribute("color",new Bt(ap,4));function cp(n,t,e){let i=n.mode;if(i==="thrust")return;let s=i==="slash",r=s?(e-.32)/.34:(e-.15)/.705;if(t!=="attack"||r<=0||r>=1){n.trace&&(n.trace.visible=!1);return}if(!n.trace){let a=new ye({color:i==="punch"?"#ffeac0":"#9fffff",vertexColors:s,transparent:!0,depthWrite:!1,side:$e,blending:di});n.trace=new Zt(mu[i],a),n.bones["hand-1"].add(n.trace)}let o=n.trace;if(o.visible=!0,o.material.opacity=.65*Math.sin(r*Math.PI),s)o.position.set(0,1.37,.023),o.rotation.y=-Math.PI/2;else{let a=i==="scan";o.position.set(0,a?0:-.283-r*.721,a?.46+r*.591:.03),o.rotation.x=a?.12:1.57,o.scale.setScalar(.27+r*1.798)}}var Hy=[["#663934",1,0,1],["#7367bb",1.06,-.08,.63],["#de6636",.91,-.19,1.1],["#379581",.98,.18,.72],["#448bd7",1,.12,.83],["#514162",.91,0,1.06],["#daa443",1.04,-.03,.66],["#67bdca",.97,-.17,.76],["#82479c",.94,.15,.84],["#cc527a",1.065,.075,.68]],pc="#402739";function Gy(n,t,e,i){let s=n.detail(18,12,7),r=.161,o=[[3.14,"#ffeadd"],[2.3,"#ffefdf"],[1.58,"#fff6ec"],[1.03,"#fff7ee"],[.78,"#fff7ee"],[.533*i,"#fff7ee"],[.51*i,"#341f2b"],[.455*i,e],[.357*i,e],[.337*i,"#241929"],[.14,"#23192a"],[.001,"#23192a"]];n.lod&&o.splice(1,2),n.lite&&(o.splice(1,1),o.splice(-2,1));let a=Me(o.map(([h])=>[r*Math.cos(h),r*Math.sin(h)]),s),c=[],f=Array.from(a.index.array),d=(o.length-1)*s;for(let h=1;h<s-1;h++)f.push(0,h+1,h,d,d+h,d+h+1);for(let[,h]of o){let u=new Ct(h);for(let p=0;p<s;p++)c.push(u.r,u.g,u.b)}a.setIndex(f),a.setAttribute("color",new Bt(c,3)),a.rotateX(Math.PI/2);let l="Gaze_"+je(t);n.put(l,a,null,0,0,0,[0,t*.192,0]),n.ball(l,"#fffefa",t*.031-.031,.036,.155,.018,.018,.009,null,8,5),n.lod||n.ball(l,"#fff3d7",t*.031+.034,-.018,.148,.007,.007,.005,null,7,4)}function lp(n,t,e){let{module:i,ball:s,tuft:r,lite:o}=n,a="head",[c,f,d,l]=Hy[e];i("Head_Base",1);let h=new Ct(t).multiply(new Ct("#ffb597")),u=[[-.54,.042,.061,.187],[-.525,.126,.17,.153],[-.483,.245,.267,.109],[-.416,.351,.362,.061],[-.327,.437,.426,.031],[-.23,.491,.455,.013],[-.155,.503,.467,.006],[-.07,.507,.474],[.005,.509,.474],[.094,.512,.479],[.216,.488,.465],[.34,.423,.412],[.477,.243,.27],[.515,.034,.049]];if(o)for(let M of[12,8,6,4,2,1])u.splice(M,1);let p=Me(u,n.detail(38,25,12),.97),_=p.attributes.position,g=[],m=_.count/u.length,S=_.count-m,y=Array.from(p.index.array);for(let M=1;M<m-1;M++)y.push(0,M+1,M,S,S+M,S+M+1);p.setIndex(y);for(let M=0;M<_.count;M++){let E=Math.abs(_.getX(M)),R=_.getY(M),T=_.getZ(M),A=T>0?Math.exp(-(((E-.285)/.149)**2+((R+.218)/.103)**2)):0,L=T>0?Math.exp(-((E/.085)**2+((R+.181)/.11)**2)):0;_.setZ(M,T+A*.021+L*.041),g.push(...new Ct(t).lerp(h,.57*A+.32*L).toArray())}p.computeVertexNormals(),p.setAttribute("color",new Bt(g,3)),n.put(a,p);let x="#ce7f6a";s(a,t,0,-.194,.5,.071,.048,.061,null,16,9);for(let M of Re)o||s(a,x,M*.033,-.221,.538,.011,.006,.007,null,7,4),s(a,t,M*.503,-.145,-.023,.123,.158,.103,[0,.34*M,-.12*M],14,10),o||s(a,x,M*.548,-.144,.051,.062,.092,.028,[0,.63*M,0]),o||s(a,t,M*.522,-.165,.076,.036,.051,.022);for(let M of Re){let E=je(M),R="Gaze_"+E;i("Eye_"+E,3),Gy(n,M,c,f),i("Lid_"+E,1),r(R,pc,[[-.079*M,.016,.146],[-.036*M,.069,.14],[.031*M,.091,.128],[.107*M,.076,.096],[.148*M,.028,.051]],[.004,.012,.015,.014,.004],1,7,9),o||r(R,t,[[-.048*M,-.052,.146],[.031*M,-.088,.128],[.097*M,-.074,.099],[.145*M,-.023,.056]],[.005,.015,.016,.005],1,6,6),i("Eyebrow_"+E,1),r("Brow_"+E,pc,[[-.123*M,-.003-d*.09,.023],[-.104*M,.014-d*.09,.023],[-.026*M,.03,.007],[.062*M,.027+d*.04,-.035],[.136*M,-.01+d*.1,-.09]],[.012,.036*l,.036*l,.027*l,.006],.75,9,9),[1,7,9].includes(e)&&r(R,pc,[[.1*M,.078,.085],[.154*M,.098,.048]],[.013,.002],1,6,3),[5,8].includes(e)&&s(a,pc,.296*M,-.225,.397,.012,.011,.009)}i("Mouth",1);let w=[.022,.047,.023,.03,.042,.003,.036,.019,.013,.038][e];r("Smile","#974f4c",[[-.134,w,.006],[-.082,.001,.013],[.012,-.008,.018],[.086,.002,.013],[.137,w+.006,.007]],[.004,.009,.01,.009,.004],1,7,9),o||r("Smile",t,[[-.078,-.019,.01],[.008,-.027,.014],[.079,-.018,.01]],[.003,.013,.003],1,6,6)}var mc=["Drift","Comet","Halo bob","Twin orbit","Cinder","Tide","Meteor","Lunar","Breeze","Nova"],gc=["Dawn","Iris","Ember","Fern","Sky","Onyx","Sol","Frost","Dusk","Rose"];function hp(n,t,e,i,s,r){let o="head",a=r?.84:1,c=(l,h,u,p,_,g,m,S=0)=>n.ball(o,l,h*a,u*a,p*a,_*a,g*a,m*a,[0,0,S],14,10),f=(l,h,u,p=1)=>n.tuft(o,l,h.map(_=>_.map(g=>g*a)),u.map(_=>_*a),p,10,10),d=[-1,1];for(let l of d)f(e,[[.31*l,.48,.1],[.49*l,.29,.218],[.515*l,.046,.146],[.481*l,-.094,.139]],[.143,.128,.083,.012]);if([2,3,7].includes(t))for(let l=-4;l<=4;l++){let h=l*.357,u=Math.sin(h),p=-Math.cos(h),_=t===7?.84:t===2?.415:.207;f(l%2?i:e,[[u*.36,.434,p*.33-.078],[u*.514,.187,p*.512-.097],[u*.543,-_*.74,p*.554-.125],[u*.478,-_,p*.485-.163]],[.105,.166,.156,.03],1.21)}if(t===1||t===6){for(let l=-2;l<=2;l++){let h=l*.213,u=1.056-Math.abs(l)*.14;f(l===0?s:i,[[h*.92,.297,.275],[h,.51,.373],[h*1.21,u*.844,.161],[h*1.57+(t===1?.25:0),u,-.187]],[.084,.154,.124,.005],1.5)}if(t===6)for(let l of d)for(let h=0;h<3;h++)f(e,[[l*.254,.39,-.14],[l*.568,.47-h*.139,-.218],[l*.871,.597-h*.207,-.345]],[.13,.176,.006])}else if(t===4){for(let l=0;l<12;l++){let h=l*.5236;c(l%3?i:e,.491*Math.sin(h),.367+.071*Math.cos(h*3),.392*Math.cos(h)-.023,.208,.224,.219)}for(let l=-1;l<=1;l++)c(i,l*.292,.615-l*l*.087,.052,.252,.243,.319);c(s,.318,.574,.367,.118,.11,.105)}else if(t===2||t===3){for(let l=-3;l<=3;l++){let h=l*.15;f(l===-2?s:i,[[h*.7,.57,.127],[h,.429,.459-h*h],[h,.187,.514-h*h],[h-.026,.116-Math.abs(l)*.018,.47-h*h]],[.096,.14,.106,.022])}if(t===3)for(let l of d)c(e,l*.567,.526,-.165,.302,.295,.274),c(i,l*.563,.576,-.135,.279,.27,.277),c(s,l*.671,.659,.083,.093,.056,.044,.39*l)}else{let l=t===8?-1:1;for(let h of d){let u=t===7?.06:t===9?.167:.128;f(i,[[.061*h,.608,.123],[.236*h,.491,.448],[.462*h,.207,.338],[.536*h,u,.286]],[.082,.207,.139,.013],1.2)}if((t===5||t===8)&&(f(i,[[-l*.421,.343,.27],[-l*.169,.594,.378],[l*.199,.357,.506],[l*.562,.062,.292],[l*.715,.164,.201]],[.068,.172,.218,.108,.004]),f(s,[[-l*.314,.487,.379],[0,.559,.558],[l*.318,.296,.599],[l*.507,.164,.435]],[.021,.08,.067,.003])),t===5)for(let h of d)f(e,[[h*.37,.324,.027],[h*.517,.052,-.16],[h*.625,-.223,-.268],[h*.791,-.123,-.321]],[.108,.162,.119,.008]),f(i,[[h*.32,.263,-.089],[h*.489,-.085,-.25],[h*.499,-.431,-.297],[h*.673,-.378,-.392]],[.169,.172,.104,.029]);if(t===8&&(f(i,[[-.263,.519,.088],[.103,.718,.125],[.423,.689,.063],[.547,.831,-.052]],[.106,.147,.079,.003]),f(s,[[.012,.53,.407],[.193,.694,.367],[.387,.695,.309],[.542,.788,.213]],[.101,.079,.044,.004])),t===7&&(c(i,0,.678,-.219,.27,.241,.26),c(s,0,.586,-.26,.293,.071,.265)),t===9){for(let h=-1;h<=1;h++)f(h?i:s,[[0,.496,-.226],[.056,.743,-.345],[h*.167,.782,-.626],[h*.281,.259,-.934],[h*.29,-.299,-.867]],[.139,.193,.228,.17,.011]);c(s,0,.703,-.212,.252,.083,.202)}}}var De="#8ce5eb",Wy=["Textile","Vinyl","Polymer","Cornea","Indicator"],fp=[.86,.64,.58,.19,.48];function dp(n){let t=new ar(Uint8Array.from(n.flat()),n.length,1);return t.needsUpdate=!0,t}var Xy=dp(fp.map(n=>[0,Math.round(n*255),0,255])),qy=dp(fp.map((n,t)=>t===4?[32,82,87,255]:[0,0,0,255]));function pp(){return new Oe({vertexColors:!0,roughness:1,roughnessMap:Xy,emissive:16777215,emissiveMap:qy})}function up(n,t){let e=n.attributes.position,i=Array.from(n.index.array),s=Array.from(e.array),r=Array.from(n.attributes.normal.array),o=n.userData.ao;for(let a of[0,e.count-t]){let c=new hi().setFromAttributeAndIndices(e,a,a+1,a+2).getNormal(new z);a||c.negate();let f=s.length/3;for(let d=0;d<t;d++){let l=a+d;s.push(e.getX(l),e.getY(l),e.getZ(l)),r.push(c.x,c.y,c.z),o.push(o[l])}for(let d=1;d<t-1;d++)a?i.push(f,f+d,f+d+1):i.push(f,f+d+1,f+d)}return n.deleteAttribute("uv"),n.setAttribute("position",new Bt(s,3)),n.setAttribute("normal",new Bt(r,3)),n.setIndex(i),n}function $y(n,t,e,i){let s=[],r=[],o=[],a=[n/2,t/2,e/2],c=(l,h)=>l*3+h;for(let l=0;l<8;l++){for(let u=0;u<3;u++)for(let p=0;p<3;p++){let _=l&1<<p?1:-1;s.push(_*(a[p]-(p===u?0:i))),r.push(p===u?_:0)}let h=[c(l,0),c(l,1),c(l,2)];o.push(...[0,3,5,6].includes(l)?h.reverse():h)}function f(l,h,u,p,_){o.push(..._?[l,u,h,l,p,u]:[l,h,u,l,u,p])}for(let l=0;l<3;l++){let h=(l+1)%3,u=(l+2)%3,p=1<<h,_=1<<u;for(let g of[0,1<<l])f(c(g,l),c(g+p,l),c(g+p+_,l),c(g+_,l),g===0);for(let g of[0,p,_,p+_]){let m=g+(1<<l);f(c(g,h),c(m,h),c(m,u),c(g,u),g===0||g===p+_)}}let d=new ne;return d.setAttribute("position",new Bt(s,3)),d.setAttribute("normal",new Bt(r,3)),d.setIndex(o),d}function Yy(n,t){let e=n.slice(),i=([s,r,o=r,a=0])=>new z(r,s,o+a);for(;e.length>t;){let s=1,r=1/0;for(let o=1;o<e.length-1;o++){let a=new Ya(i(e[o-1]),i(e[o+1])),c=i(e[o]),f=a.closestPointToPoint(c,!0,new z).distanceToSquared(c);f<r&&(r=f,s=o)}e.splice(s,1)}return e}function mp(n,t){let e=[],i=[],s=[],r=[],o=[],a=[],c=[],f={},d,l,h=(M,E=0)=>{d=M,l=E},u=(M,E,R)=>[M,E,R][t],p=M=>Math.max(4,Math.round(M*u(.93,.58,.35))),_=t===2;function g(M,E,R,T=0,A=0,L=0,B=null,v=null,b=1){let P=n.byName[M],U=e.length/3,O=R===De?4:l;R&&Je(E,R,b),B&&E.applyMatrix4(new $t().makeRotationFromEuler(new on(...B,"YXZ"))),E.translate(T,A,L),(M==="head"||M.startsWith("Gaze_")||M.startsWith("Brow_")||M==="Smile")&&E.scale(Ke,Ke,Ke);let D=E.attributes;for(let ct=0;ct<D.position.count;ct++){let V=D.position.getY(ct),[k,F,Y]=typeof v=="function"?v(D.position.getX(ct),V):[M,v?.[0],v?v[1](V,D.position.getZ(ct)):0];a.push(n.byName[k].userData.index,Y?n.byName[F].userData.index:0,0,0),c.push(1-Y,Y,0,0),s.push((O+.5)/Wy.length,.5)}E.applyMatrix4(P.matrixWorld);let Z=o.length;if(E.index)for(let ct of E.index.array)o.push(U+ct);else for(let ct=0;ct<D.position.count;ct++)o.push(U+ct);let it=f[d]??(f[d]=[]),j=it.at(-1);j&&j.finish===O&&j.start+j.count===Z?j.count+=o.length-Z:it.push({start:Z,count:o.length-Z,finish:O}),e.push(...D.position.array),i.push(...D.normal.array),r.push(...D.color.array),E.dispose()}let m=(M,E,R,T,A,L,B,v,b,P=12,U=8)=>g(M,an(L,B,v,p(P),Math.max(3,Math.round(U*u(.94,.62,.39)))),E,R,T,A,b),S=(M,E,R,T=1,A=16,L=null)=>{let B=p(A),v=_?Math.max(2,Math.round(R.length*.65)):t?Math.max(3,Math.round(R.length*.9)):R.length;R.length>v&&(R=Yy(R,v)),g(M,up(Me(R,B,T),B),E,0,0,0,null,L)},y=(M,E,R,T,A,L,B,v,b,P,U)=>{let O=Math.min(b,Math.min(L,B,v)*.47),D=t===0&&O>.04?Ze(L,B,v,O):_||!O||t===1&&O<.03?Ze(L,B,v,0):$y(L,B,v,O);g(M,D,E,R,T,A,P,U)},x=(M,E,R,T,A=1,L=9,B=8,v,b)=>{let P=p(L),U=_?0:Math.max(R.length-1,Math.round(B*(t?.55:.94)));if(_&&R.length>3&&d!=="Backpack_Handle"){let O=R.map((D,Z)=>Z).filter(D=>D===0||D===R.length-1||D%2===R.length%2);R=O.map(D=>R[D]),T=O.map(D=>T[D])}g(M,up(bs(R,T,P,A,U,v),P),E,0,0,0,null,b)};function w(){let M=[[0,4.61,0,.39],[0,3.96,0,.325],[0,3.39,0,.325],[0,3.41,-.487,.38],[0,2.87,0,.35],[0,2.6,0,.31]];for(let R of[-1,1])M.push([R*.18,4.936,.369,.145],[R*.405,4.57,0,.091],[R*.405,2.72,.218,.14],[R*.51,3.81,0,.21],[R*.284,2.35,.014,.25],[R*.284,1.92,0,.215],[R*.284,.8,0,.2],[R*.284,.22,.16,.24]);for(let R=0;R<e.length;R+=3){let T=1;for(let[A,L,B,v]of M){let b=L-e[R+1];if(Math.abs(b)>v+.37)continue;let P=A-e[R],U=B-e[R+2],O=P*i[R]+b*i[R+1]+U*i[R+2];if(O<=0)continue;let D=Math.sqrt(P*P+b*b+U*U);T*=1-.36*Math.min(1,v*v/(D*D))*O/D*Math.max(0,1-(D-v)/.37)}T=Math.max(.6,T);for(let A=0;A<3;A++)r[R+A]*=T}let E=new ne;for(let[R,T,A]of[["position",e,3],["normal",i,3],["color",r,3],["uv",s,2],["skinWeight",c,4]])E.setAttribute(R,new Bt(T,A));return E.setAttribute("skinIndex",new sr(a,4)),E.setIndex(o),E.userData.modules=f,E}return{lite:_,lod:t,count:p,detail:u,module:h,put:g,ball:m,band:S,patch:y,tuft:x,finish:w}}var gp="#f1e5d7",xp="#51465d",_p="#bbb0bc";function vp(n,[t,e,i],s,r,o){let{module:a,ball:c,band:f,tuft:d,patch:l,put:h}=n,u="head";if(a(o?"Hair_"+o:"Hair_Explorer_Purple_01",1),c(u,t,0,.042,-.204,.581,.532,.486,null,22,14),c(u,e,0,.312,-.112,.598,.384,.565,null,20,12),o)hp(n,o,t,e,i,r(0));else{let p=(m,S,y,x=1)=>d(u,m,S,y,x,11,10),_="#795391",g=e==="#6e4a85"?_:e;for(let m=-2;m<=2;m++){let S=m*.55,y=Math.sin(S),x=-Math.cos(S),w=.042*m*m;p(m%2?e:t,[[y*.33,.412,x*.36-.16],[y*.5,.228,x*.5-.138],[y*.536-.054,.002+w*.45,x*.553-.104],[y*.48-.035,-.26+w,x*.489-.119],[y*.44,-.315+w,x*.425-.139]],[.078,.182,.183,.112,.027],1.06)}for(let m=-2;m<=2;m++){let S=m*.595,y=Math.sin(S),x=-Math.cos(S);p(m===-1||m===2?g:e,[[-.16+y*.221,.582,x*.208-.119],[y*.344-.099,.499,x*.403-.16],[y*.544+.018,.331,x*.548-.136],[y*.6+.069,.216,x*.57-.131],[y*.637+.108,.144+m*.058,x*.53-.12]],[.076,.181,.202,.141,.035],1.07)}for(let m of Re)p(t,[[m*.315,.381,.192],[m*.467,.221,.237],[m*.497,.04,.192],[m*.462,-.088,.164]],[.063,.118,.087,.019],1.18),p(e,[[.297*m,.482,.146],[.48*m,.394,.185],[.585*m,.197,.102],[.701*m,.126,.004],[.765*m,.18,-.071]],[.091,.175,.147,.085,.023],1.14);p(e,[[.435,.255,.225],[.409,.561,.206],[.19,.675,.19],[-.047,.786,.205],[-.103,.899,.176]],[.079,.137,.142,.1,.048],1.47),p(g,[[-.432,.383,-.21],[-.228,.551,-.389],[.095,.61,-.326],[.308,.642,-.276],[.388,.701,-.221]],[.09,.18,.17,.129,.032],1.26),p(e,[[.247,.452,.273],[.001,.569,.264],[-.32,.496,.246],[-.541,.563,.173],[-.578,.689,.095]],[.063,.211,.202,.112,.027],1.24),p(t,[[.327,.465,.282],[.003,.363,.38],[-.259,.287,.361],[-.474,.119,.22],[-.652,.079,.153]],[.073,.158,.145,.1,.024]),p(e,[[.398,.238,.332],[.306,.528,.424],[.037,.51,.473],[-.301,.432,.448],[-.502,.49,.321],[-.539,.628,.249]],[.04,.156,.177,.159,.109,.024],1.07),p(i,[[.348,.39,.375],[.246,.549,.506],[.012,.423,.592],[-.197,.298,.559],[-.361,.302,.467],[-.451,.38,.408]],[.034,.088,.114,.096,.063,.018])}if(a("Ear_Communicator",2),l(u,_p,-.599,-.126,.065,.111,.121,.274,.052,[0,.32,0]),l(u,De,-.648,-.122,.082,.034,.048,.172,.016,[0,.32,0]),l(u,De,-.534,.042,.112,.061,.052,.184,.023,[.236,-.26,0]),r(0)){a("helmet"),f(u,gp,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24),l(u,xp,0,-.464,.729,.39,.159,.081,.03),l(u,De,0,-.446,.771,.27,.052,.022,.009);for(let p of Re)c(u,s,.741*p,.024,0,.144,.302,.284),c(u,xp,.82*p,.027,0,.114,.243,.245),c(u,gp,.87*p,.028,0,.098,.184,.183)}if(r(1)&&(a("overhead"),h(u,new We(.436,.03,5,22),s,0,1.144,0,[1.57,0,.16]),l(u,De,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])),r(2)){a("visor"),d(u,De,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026]);for(let p of Re)l(u,_p,p*.512,.047,.219,.091,.153,.223,.041,[.08,.184*p,0])}}var So="#f1e5d7",hn="#51465d",Mp="#41364c",bo="#b9aabb",Mo="#9a8d9d",xn=re.smoothstep;function yp(n,t,e){let i=n.detail(22,14,8),s=e.length,r=[],o=[];for(let d=0;d<=i;d++)for(let l=0;l<s;l++){let[h,u,p,_,g=0]=e[l],m=_+d/i*(Math.PI*2-2*_);if(r.push(u*Math.sin(m),h,p*Math.cos(m)+g),d<i){let S=d*s+l,y=d*s+(l+1)%s;o.push(S,S+s,y,y,S+s,y+s)}}let a=i*s,c=e.map(([d,l,h,u,p=0])=>new Ot(h*Math.cos(u)+p+.33*l*Math.sin(u),d));for(let[d,l,h]of za.triangulateShape(c,[]))for(let u of[d,l,h,a+d,a+h,a+l])o.push(r.length/3),r.push(...r.slice(u*3,u*3+3));let f=new ne;f.setAttribute("position",new Bt(r,3)),f.setIndex(o),f.computeVertexNormals(),n.put("chest",f,t)}function bp(n,t,[e,i,s,r],o,a){let{module:c,band:f,patch:d,tuft:l,lite:h}=n,u="chest";if(c("Body_Base",1),f("Neck",t,[[-.18,.165],[-.042,.135],[.18,.13],[.268,.151]],1,14,["head",p=>xn(p,.12,.268)]),c("InnerSuit"),f(u,Mp,[[-.091,.413,.252],[.193,.417,.263],[.582,.423,.278],[.898,.449,.267],[1.057,.33,.219],[1.138,.186,.175]],.86,18),f(u,hn,[[1,.22,.19],[1.16,.213,.197],[1.224,.208,.193],[1.243,.178,.162]],.9),d(u,De,0,.826,.276,.052,.157,.029,.014),o(4)){c("OuterJacket"),yp(n,e,[[.122,.439,.308,.37],[.15,.504,.355,.335],[.255,.506,.355,.34],[.519,.474,.342,.33],[.85,.519,.358,.366],[.991,.556,.321,.521],[1.073,.478,.279,.661],[1.114,.339,.258,.783],[1.06,.291,.21,.688],[.861,.406,.272,.43],[.212,.403,.258,.395]]);for(let p of Re)l(u,So,[[.175*p,.147,.31],[.17*p,.268,.332],[.155*p,.593,.322],[.207*p,.87,.333],[.297*p,1.041,.213]],[.026,.036,.032,.031,.022],.88,7,9),h||d(u,So,.267*p,.184,.296,.216,.058,.049,.022,[0,.41*p,0])}o(3)&&(c("Jacket_Collar"),yp(n,s,[[.81,.273,.354,.598],[.957,.355,.385,.572],[1.102,.399,.388,.589,-.014],[1.237,.441,.386,.678,-.033],[1.277,.414,.354,.696,-.035],[1.272,.359,.285,.71,-.032],[1.205,.341,.242,.68,-.032],[.844,.214,.289,.641]])),o(4)&&a&&Zy(n,r)}function Zy(n,t){let{module:e,patch:i,tuft:s,band:r,lite:o}=n,a="chest";e("Backpack_Straps");for(let c of Re)s(a,hn,[[.424*c,.23,-.329],[.463*c,.293,.013],[.368*c,.374,.264],[.361*c,.693,.281],[.413*c,.982,.212],[.411*c,1.081,.092],[.421*c,1.09,-.118],[.409*c,.969,-.341]],[.068,.067,.067,.071,.077,.077,.08,.074],.52,9,17,[0,0,1]),i(a,bo,.395*c,.852,.285,.169,.166,.076,.028,[.17,c*.568,0]),i(a,Mp,.414*c,.847,.318,.111,.088,.025,.011,[.17,c*.568,0]),o||i(a,Mo,.423*c,.85,.33,.098,.02,.012,.005,[.17,c*.568,0]);e("Backpack_Body",2),i(a,hn,0,.545,-.433,.93,1.103,.444,.129),i(a,"#74627e",0,.557,-.57,.806,1.048,.343,.115),i(a,Mo,0,.34,-.725,.376,.403,.086,.039),i(a,So,0,.907,-.593,.772,.364,.305,.091),i(a,"#776986",0,.873,-.709,.664,.239,.143,.068),s(a,De,[[-.2,.849,-.784],[-.158,.889,-.784],[-.063,.92,-.784],[.064,.92,-.784],[.158,.889,-.784],[.2,.849,-.784]],[.01,.02,.022,.022,.02,.01],1,7,10),e("Backpack_Handle",2),s(a,t,[[-.2,1.02,-.496],[-.19,1.153,-.496],[-.119,1.177,-.496],[.121,1.177,-.496],[.19,1.153,-.496],[.2,1.02,-.496]],[.035,.036,.039,.039,.036,.035],1,8,12),o||i(a,hn,0,1.177,-.496,.24,.085,.091,.034),e("Backpack_Flap",2),r(a,"#e5d5c7",[[.386,.23,.052,-.736],[.422,.297,.067,-.737],[.5,.362,.077,-.737],[.742,.37,.073,-.737],[.777,.333,.051,-.737]],.42,16),i(a,t,0,.411,-.832,.223,.194,.08,.03),i(a,"#a56d38",0,.402,-.876,.128,.045,.017,.008);for(let c of Re){let f=c*.497;e("Backpack_Side_"+je(c),2),i(a,bo,f,.829,-.477,.229,.467,.327,.086),i(a,So,c*.563,.92,-.477,.136,.261,.324,.061),i(a,Mo,c*.609,.761,-.478,.039,.249,.099,.019),i(a,De,c*.631,.7,-.478,.024,.103,.062,.011),i(a,t,c*.636,.885,-.478,.083,.178,.148,.036),e("Backpack_Canister_"+je(c),2);let d=(l,h)=>r(a,l,h.map(([u,p])=>[u,p,p,-.514,1,f]),1,14);d(hn,[[.009,.091],[.038,.141],[.097,.157],[.408,.155],[.47,.147],[.495,.118]]),d(bo,[[.11,.153],[.139,.167],[.291,.168],[.312,.16]]),d(De,[[.314,.163],[.346,.163]]),d(Mo,[[.449,.16],[.481,.156],[.529,.134],[.55,.088]]),o||i(a,hn,f,.246,-.675,.064,.126,.028,.013)}}function Sp(n,t){let{module:e,band:i,tuft:s,patch:r}=n,o="hip";e("Utility_Belt"),i(o,hn,[[.196,.442,.269],[.423,.41,.26],[.509,.384,.253]],.8,16,["chest",c=>xn(c,.194,.503)]),i(o,"#493d50",[[.061,.457,.283],[.08,.495,.31],[.217,.482,.306],[.239,.444,.287]],.72),e("Belt_Buckle",2),r(o,bo,0,.148,.326,.292,.184,.085,.039),r(o,De,0,.15,.372,.173,.057,.026,.012),e("Hip_Satchel",2),s("BeltMount_R",t,[[-.206,.144,.287],[-.235,-.044,.318],[-.314,-.187,.309],[-.452,-.276,.283]],[.046,.058,.052,.036],.4,8,9);let a=[-.118,-.574,-.137];for(let c of[-.474,-.323])r(o,hn,c,.023,.26,.084,.365,.116,.032,a);r("BeltMount_R",hn,-.453,-.221,.298,.428,.526,.218,.09,a),r("BeltMount_R","#806990",-.498,-.222,.373,.403,.451,.151,.062,a),r("BeltMount_R",bo,-.514,-.083,.425,.414,.214,.1,.049,a),r("BeltMount_R",t,-.562,-.26,.485,.106,.362,.064,.029,a),r("BeltMount_R",t,-.572,-.186,.517,.151,.143,.06,.023,a),r("BeltMount_R","#ac7039",-.591,-.19,.544,.083,.039,.016,.007,a),e("Sample_Cartridge_Holder",2),r("BeltMount_L",hn,.447,-.016,.21,.268,.394,.173,.049,[0,.673,0]);for(let c=0;c<2;c++){e("Sample_Cartridge_0"+(c+1),2);let f=(d,l)=>i("BeltMount_L",d,l.map(([h,u])=>[h,u,u,.365-c*.095,1,.433+c*.121]),1,12);f("#78cedf",[[-.307,.049],[-.265,.062],[.119,.061]]),f(Mo,[[.026,.071],[.134,.071],[.155,.055]]),f(hn,[[-.341,.052],[-.334,.07],[-.247,.071]]),f(hn,[[-.083,.073],[.016,.073]]),n.lite||r("BeltMount_L",De,.456+c*.121,-.163,.42-c*.095,.019,.143,.014,.006,[0,.51,0])}}function wp(n,t,[e,i,,s],r){let{module:o,band:a,ball:c,patch:f,tuft:d,lite:l}=n;for(let h of Re){let u="arm"+h,p="elbow"+h,_="hand"+h,g=je(h);o("Jacket_Sleeve_"+g),a(u,e,[[-1.023,.135,.138],[-.986,.204,.19],[-.927,.246,.248],[-.805,.238,.242],[-.681,.216,.221],[-.597,.208,.216],[-.468,.212,.22],[-.25,.202,.214],[-.113,.18,.187],[.064,.123,.148]],1,16,[p,x=>xn(-x,.447,.818)]),a(u,i,[[-.381,.208,.222],[-.343,.218,.229],[-.113,.226,.235],[.016,.211,.221],[.112,.167,.184],[.157,.113,.127],[.175,.041,.06]],1,16),c(u,"#ea9973",.214*h,-.189,.008,.026,.091,.091);let m=new We(.134,.012,n.detail(4,3,3),n.detail(12,8,6));m.rotateX(Math.PI/2).scale(.36,1,1),n.put(u,m,s,.21*h,-.19,.008,[.23,0,0]),a(p,s,[[-.493,.155],[-.475,.172],[-.359,.179],[-.329,.15]],1,16),a(p,hn,[[-.609,.112],[-.569,.138],[-.484,.143]],1,12,[_,x=>xn(-x,.48,.606)]),h<0&&r(10)&&f(p,i,-.131,-.53,0,.028,.071,.148,.014);let S=r(9)?"#503c5b":t;o((r(9)?"Glove_":"Hand_")+g,1),a(_,S,[[-.213,.062,.117],[-.176,.091,.146],[-.114,.101,.143],[-.023,.096,.123],[.024,.076,.106]],.83,12),r(9)&&f(_,i,h*.094,-.094,0,.034,.113,.161,.016);let y="Thumb_"+g;d(y,S,[[.02*h,.02,-.016],[0,-.026,.02],[-.04*h,-.078,.052],[-.061*h,-.147,.06],[-.068*h,-.177,.05]],[.025,.054,.05,.043,.015],.95,9,8,[1,0,0],[y+"_Tip",x=>xn(-x,.049,.118)]);for(let x=0;x<4;x++){let w=vo[x]+"_"+g,M=fu(x),E=(.046-x*.007)*h;d(w,S,[[0,.021,0],[0,-.024,0],[-.006*h,-.5*M,0],[-E*.69,-M*.88,-uu(x)*.03],[-E,-M,0]],[.032,.039,.037,.032,.014],1.22,l?10:8,6,[1,0,0],[w+"_Tip",R=>xn(-R,.28*M,.76*M)])}}}function Jy(n,t){let e=n.detail(16,12,8),i=e*3/4,s=[],r=[],o=new Map;function a(d,l,h){let u=Math.abs(d)<1e-6,p=l+":"+h.toFixed(5);if(u&&o.has(p))return o.get(p);let _=s.length/3;return s.push(u?0:d,l,h),u&&o.set(p,_),_}let c=a(0,.153,0);for(let d of Re){let l=function(p,_,g){d>0?r.push(p,_,g):r.push(p,g,_)},h=function(p,_,g){for(let m=0;m<g;m++){let S=(m+1)%e;l(p[m],p[S],_[m]),l(_[m],p[S],_[S])}},u;for(let[p,_,g]of[[-1.109,.166,.161],[-.991,.206,.216],[-.842,.219,.227],[-.553,.249,.25],[-.318,.268,.267]]){let m=Array.from({length:e},(S,y)=>{let x=y/e*Math.PI*2-Math.PI/4;return a(d*(.284+_*Math.sin(x)),p,g*Math.cos(x))});if(u)h(u,m,e);else for(let S=1;S<e-1;S++)l(m[0],m[S+1],m[S]);u=m}for(let[p,_,g]of[[-.178,.542,.265],[-.078,.543,.272],[.065,.516,.284],[.153,.458,.267]]){let m=p===-.178,S=[];for(let y=0;y<=i;y++){let x=y/i*Math.PI,w=Math.sign(Math.cos(x))*Math.abs(Math.cos(x))**.69;S.push(a(d*_*Math.sin(x),p,w*g*(m?1-.23*Math.abs(w)**14:1)))}if(m)for(let y=1;y<e-i;y++){let x=y/(e-i);S.push(a(0,p-.086*Math.sin(x*Math.PI),g*.77*(2*x-1)))}h(u,S,m?e:i),u=S}for(let p=0;p<i;p++)l(c,u[p],u[p+1])}let f=new ne;f.setAttribute("position",new Bt(s,3)),f.setIndex(r),f.computeVertexNormals(),n.put("hip",f,t,0,0,0,null,(d,l)=>{let h=Math.sign(d)||1;return l<-.8?["thigh"+h,"shin"+h,xn(-l,.894,1.186)]:["hip","thigh"+h,xn(-l,.018,.311)*Math.max(xn(-l,.264,.318),xn(Math.abs(d),0,.149))]})}function Tp(n,[,t,,e],i,s){let{module:r,band:o,patch:a,ball:c}=n;r("Cargo_Pants"),Jy(n,s);for(let f of Re){let d="thigh"+f,l="shin"+f,h=je(f);r("Cargo_Pants"),o(l,s,[[-.71,.143],[-.665,.158],[-.63,.186],[-.578,.238],[-.485,.277],[-.402,.273],[-.181,.229],[-.078,.213],[.014,.184],[.086,.14]],.87,16,[d,u=>xn(u,-.12,.113)]),o(l,"#625071",[[-.89,.152],[-.684,.177],[-.607,.17]],.94,12),i(7)&&(r("Cargo_Pocket_"+h),a(d,s,f*.226,-.666,.008,.157,.349,.32,.063,[0,.184*f,0]),a(d,t,f*.274,-.563,.018,.091,.142,.329,.044,[0,.184*f,0]),r("KneePad_"+h,2),o(l,"#493d50",[[-.102,.23,.235],[-.084,.239,.246],[.048,.242,.247],[.065,.231,.237]],.89,n.lite?22:14),c(l,e,0,-.004,.209,.169,.239,.074,null,14,10),c(l,"#e5d5c7",0,-.003,.246,.162,.231,.096,null,16,12)),Ky(n,f,i(8),t,e)}}function Ky(n,t,e,i,s){let{module:r,band:o,patch:a,lite:c}=n,f=je(t),d="foot"+t,l="shin"+t,h=e?So:i,u=e?"#e97d5a":hn,p=[l,g=>xn(g,.009,.267)],_=["Toe_"+f,(g,m)=>xn(m,.211,.407)];r("Boot_"+f,2),o(d,i,[[-.103,.173,.203],[.033,.188,.19],[.194,.207,.214],[.448,.208,.209],[.52,.176,.183]],.86,16,p),o(d,h,[[.322,.211,.212],[.372,.226,.229],[.486,.238,.241],[.531,.224,.227],[.547,.173,.176]],.86,16,p),o(d,h,[[-.188,.241,.461,.166],[-.128,.261,.474,.169],[-.049,.254,.461,.168],[.018,.239,.432,.162],[.062,.219,.381,.141],[.094,.196,.282,.079],[.111,.181,.231,.039]],.79,20,_),e&&(a(d,i,0,.298,.188,.208,.443,.114,.052,[.103,0,0],p),o(d,i,[[.204,.213,.222],[.218,.232,.239],[.322,.235,.245],[.34,.222,.23]],.8,16,p),a(d,s,0,.275,.203,.394,.146,.126,.043,null,p),a(d,s,t*.222,.273,.093,.071,.163,.194,.032,null,p),a(d,s,0,.091,.337,.36,.105,.144,.035,[.416,0,0],_),a(d,De,t*(c?.213:.249),-.043,-.008,.03,.044,.18,.014,[.028,.212*t,0]),c||a(d,i,0,-.071,-.289,.194,.152,.072,.031)),r("Outsole_"+f),o(d,u,[[-.257,.261,.472,.165],[-.221,.272,.485,.165],[-.163,.267,.484,.165],[-.137,.257,.473,.165]],.72,20,_);for(let[g,m,S]of[[-.184,.409,.203],[.044,.502,.19],[.274,.514,.194],[.501,.426,.189]])a(d,u,0,-.26,g,m,.084,S,.021,null,_)}var $i=[["#e9d9ca","#9376ac","#e47c5a","#f2b744"],["#58c5db","#33749b","#abedea","#ff916c"],["#9c83e7","#635290","#d8c0ff","#ffd97e"],["#f6bc4e","#cc7138","#ffe199","#6cdbdf"]],As=["#edaf90","#b97453","#754337","#ffd2ac"],wo=[["#523461","#6e4a85","#9f70c1"],["#222741","#353958","#534c77"],["#b16836","#f69649","#ffd073"]],jy="#51465d",Ap="#78618d";function Qy(n,t){let e=n.bones,i=[],s=(r,o,a,c,f,d,l)=>{let h=new Zt(o,new Oe({color:a,transparent:!0,opacity:l,roughness:.29,depthWrite:!1}));return h.position.set(c,f,d),r===e.head&&(h.scale.setScalar(Ke),h.position.multiplyScalar(Ke)),r.add(h),i.push(h),h};if(t(0)&&s(e.head,an(.937,1.014,.911,22,16),"#b4eefe",0,.111,-.014,.235),t(2)&&s(e.head,an(.561,.167,.254,18,8),"#45e0ff",0,-.039,.331,.345),t(11)){let r=s(e.root,new We(1.32,.022,5,46),"#ffe5a7",0,.155,0,.94);r.rotation.x=1.57;for(let o=0;o<5;o++)s(r,new Ye(.101),De,1.32*Math.sin(o*1.2566),1.32*Math.cos(o*1.2566),0,.98);n.aura=r}return()=>i.forEach(r=>{r.geometry.dispose(),r.material.dispose()})}function tM(n){n.module("tablet");let t=(e,i,s,r,o,a,c)=>n.patch("chest",e,0,.405+o*Math.cos(.65)-a*Math.sin(.65),.921+o*Math.sin(.65)+a*Math.cos(.65),i,s,r,c,[.65,0,0]);t("#6c567b",1.215,.797,.129,0,0,.057),t("#efdfce",1.189,.763,.082,0,.039,.039),t("#615077",1.14,.713,.02,0,-.064,.009),t("#83cbda",1.048,.612,.014,0,-.077,.005),t("#ae8bb1",.264,.23,.019,0,.084,.009),t(De,.17,.055,.021,0,.098,.005)}var yr=new Map;function gu({suit:n=0,skin:t=0,hairId:e=0,haircut:i=0,faceId:s=0,lite:r=!1,lod:o=r?2:0,gear:a=hc,holding:c=!1,backpack:f=!0}={}){let d=x=>a.includes(x),l=np(),h=[n,t,e,i,s,o,c,f,...a].join(".");if(!yr.has(h)){let x=mp(l,o);lp(x,As[t],s),vp(x,wo[e],$i[n][3],d,i);let w=d(4)?$i[n]:[Ap,jy,$i[n][2],$i[n][3]];if(bp(x,As[t],w,d,f),Sp(x,w[3]),wp(x,As[t],w,d),Tp(x,w,d,[Ap,"#316784","#695494","#a8583d"][n]),c?tM(x):sp(x,d),yr.set(h,x.finish()),yr.size>12){for(let[M,E]of yr)if(!E.userData.users&&M!==h){E.dispose(),yr.delete(M);break}}}let u=yr.get(h);u.userData.users=(u.userData.users||0)+1;let p=pp(),_=new La(u,p);_.add(l.root);let g=new Da(l.bones);_.bind(g),_.frustumCulled=!1,_.castShadow=!0;let m=new Ae;m.add(_);let S={mode:_o({gear:a}),group:m,mesh:_,bones:l.byName,triangles:u.index.count/3,expression(x){let w=x==="blink"||x==="down";for(let M of Re){let E=je(M),R=l.byName["Gaze_"+E];R.scale.y=w?.05:1;let T=l.byName["Brow_"+E];T.rotation.z=M*(x==="focus"?.32:x==="down"?-.22:0)}l.byName.Smile.rotation.z=x==="down"?Math.PI:0},dispose(){S.trace?.material.dispose(),S.camp?.removeFromParent(),m.removeFromParent(),u.userData.users--,y(),g.dispose(),p.dispose()}},y=Qy(S,d);return xc(S,"idle",0,1),S}var Ts=re.lerp,qi=Math.sin;function xc(n,t,e,i,s=0){if(n.aura&&(n.aura.rotation.z=e),t==="a"){n.mesh.skeleton.pose(),n.expression("smile");return}let r=t==="attack"&&!!Mi[n.mode],o=n.bones,a=r?re.smoothstep(s,0,.12):1-Math.exp(-i*17);function c(D,Z=0,it=0,j=0){let ct=o[D].rotation;ct.set(Ts(ct.x,Z,a),Ts(ct.y,it,a),Ts(ct.z,j,a))}let f=t==="sit",d=t==="death",l=t==="hit",h=t==="cast",u=t==="attack",p=t==="run",_=t==="walk",g=p||_,m=t==="tablet",S=e*(p?11.3:7.6),y=Math.sin(S),x=qi(e*2.55),w=Math.sin(Math.PI*Math.min(s*1.29,1))**2,M=u?w:0,E=h?Math.sin(Math.PI*s):0,R=d?re.smoothstep(s,0,.87):0,T=S/(2*Math.PI)%1,A=p?.34:.5,L=(p?4.72:2.54)*2*Math.PI/(p?11.3:7.6)/.515,B=(p?.177:.191)*Math.cos((T-A*.5)*2*Math.PI)**2,v=1.52*R,b=v-.27*R,P=vr*Math.cos(v)+(ws+fc)*Math.cos(b)+.318*qi(b),U=f?.304:d?P:g?_r-.31+B:_r-.002,O=r?rp(n.mode,s,c,o,a):0;r||(o.hip.position.y=Ts(o.hip.position.y,U,a),c("hip",-v,g?y*.108:0,0),c("chest",f?.115:l?-.39:g?p?.245:.114:.022+x*.016+M*.228,g?-y*.24:l?.145:M*.95-E*.36,l?.14:0),c("head",m?.441:f?-.135:l?-.218:g?-.117:-.041-(n.tilt??0)+x*.025+R*.28,M*-.66+(g?.095*y:qi(e*.89)*.083),g?0:qi(e*1.1)*.041)),o.head.position.y=Ts(o.head.position.y,hu+x*.01,a);for(let D of Re){let Z=(T+(D<0?.5:0))%1,it=Math.max(0,(Z-A)/(1-A)),j=qi(Math.PI*it)**2,ct=r?(D<0?O:0)-o.hip.position.z:L*A*(it?-.5*Math.cos(Math.PI*it):.5-Z/A),V=r&&D<0?.16*qi(Math.PI*O):0,k=r?o.hip.position.y-fc-V:U-fc-j*(p?.625:.285),F=Math.acos(re.clamp((k*k+ct*ct-vr**2-ws**2)/(2*vr*ws),-1,1)),Y=-Math.atan2(ct,k)-Math.atan2(ws*qi(F),vr+ws*Math.cos(F));if(r){c("thigh"+D,Y,0,D*(.03+.08*O)),c("shin"+D,F),c("foot"+D,-Y-F,D*.115);continue}let Q=ct/(L*A*.5),st=D<0?M:0;if(c("thigh"+D,f?-1.91:d?0:g?Y:-.039-M*.29*D,0,D*(f?.2:.03)),c("shin"+D,f?.49:d?.27*R:g?F:.074+M*.225),c("foot"+D,f?.47:d?0:g?-Y-F+j*(p?.42:.21):-.035,D*(f?.239:.115),f?0:-D*.03),m){c("arm"+D,-.351,0,D*.201),c("elbow"+D,-1.29,-D*.173,-D*.044),c("hand"+D,-.143,D*.37,0),c("grip"+D);continue}let ft=g?Q*(p?.84:.529):.018+x*.014;c("arm"+D,f?-.75:l?.39:ft-st*1.72-E*1.95,st*-.38,D*(f?.12:.252+x*.015+E*.68+R*.74+M*.167)),c("elbow"+D,f?-.78:g?p?-.82:-.32:-.173-M*.29-E*.28,D*(f?.48:.053),-D*.066),c("hand"+D,0,D*(g?.12:.14),0),c("grip"+D,0,0,-D*(u?1.02:p?.61:h?-.19:.09))}u?r||op(n.mode,s,c,o,a):o.hip.position.z=Ts(o.hip.position.z,0,a);for(let D of Re){c("BeltMount_"+je(D),Math.min(0,o["thigh"+D].rotation.x+.05)*.84);let Z=o["Gaze_"+je(D)];Z.rotation.y=Ts(Z.rotation.y,g?0:.043*qi(e*1.63),a);let it=u||p?.23:.046;for(let j of vo)c(j+"_"+je(D)+"_Tip",0,0,-D*it)}n.expression(d?"down":u||h||l?"focus":e%4.31>4.16?"blink":"smile")}function Mr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ne,f=0;for(let d=0;d<n.length;++d){let l=n[d],h=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in l.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(l.attributes[u]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in l.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(l.morphAttributes[u])}if(t){let u;if(e)u=l.index.count;else if(l.attributes.position!==void 0)u=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,u,d),f+=u}}if(e){let d=0,l=[];for(let h=0;h<n.length;++h){let u=n[h].index;for(let p=0;p<u.count;++p)l.push(u.getX(p)+d);d+=n[h].attributes.position.count}c.setIndex(l)}for(let d in r){let l=Ep(r[d]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,l)}for(let d in o){let l=o[d][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<l;++h){let u=[];for(let _=0;_<o[d].length;++_)u.push(o[d][_][h]);let p=Ep(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(p)}}return c}function Ep(n){let t,e,i,s=-1,r=0;for(let f=0;f<n.length;++f){let d=n[f];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let o=new t(r),a=new Fe(o,e,i),c=0;for(let f=0;f<n.length;++f){let d=n[f];if(d.isInterleavedBufferAttribute){let l=c/e;for(let h=0,u=d.count;h<u;h++)for(let p=0;p<e;p++){let _=d.getComponent(h,p);a.setComponent(h+l,p,_)}}else o.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}function eM(){let n=new Ae,t=new Map,e=[],i=n,s=An(452),r="#544b6b",o="#f1b26e",a="#98f4ed",c=(h,u,p,_,g)=>f(new Va(_,1),g,h,u,p);function f(h,u,p,_,g,m=!1){t.has(u)||t.set(u,m?new ye({color:u}):new Oe({color:u}));let S=new Zt(h,t.get(u));return S.position.set(p,_,g),S.castShadow=S.receiveShadow=!0,i.add(S),S}let d=(h,u,p,_,g,m,S=_)=>f(new Sn(S,_,g,24),m,h,u,p);f(new pe(100,.4,90),"#639598",0,-.3,88),f(new pe(30,.2,27),"#887f8d",0,-.1,88);for(let h=-7;h<=7;h++)for(let u=-6;u<=6;u++){let p=h*2,_=88+u*2,m=Math.abs(p)<3||Math.abs(_-88)<3?["#d9bda1","#d6b7a9","#ceb3a2"]:["#af99a2","#ae9ca2","#b9a3a4"];f(new pe(1.97,.024,1.97),m[Math.floor(s()*3)],p,0,_),h%2===0&&u%2===0&&d(p,.018,_,.15,.01,o)}for(let h of[-1,1]){let u=88+h*12.83;f(new pe(28,.46,.65),r,0,.2,u),f(new pe(28,.11,.68),o,0,.44,u);for(let p=-5;p<=5;p++){let _=p*2.56;p&&(d(_,1.1,u,.14,1.5,r),l(_,1.97,u,.26));for(let g=0;g<3;g++){let m=s()*3+1.5;c(_+s()*2,m*.23,u+h*(2+g),m*.75,["#5c637e","#747098","#4c6e82"][g])}}}function l(h,u,p,_){f(new xs(_,12,8),"#ffdb88",h,u,p,!0),d(h,u-_,p,_*.82,.14,o),d(h,u+_,p,_*.56,.1,r)}for(let h of[-1,1])for(let u of[-10,-4,4,10]){let p=h*4.32,_=88+u;d(p,.15,_,.84,.29,r),d(p,.33,_,.76,.16,o),d(p,.5,_,.68,.25,"#c38773",.78);for(let g=0;g<7;g++){let m=p+Math.cos(g*2.2)*.54,S=_+Math.sin(g*2.2)*.54;c(m,.69,S,.39,g%2?"#629389":"#54928f"),c(m,.92,S,.15,g%2?"#ffa386":"#efc68b")}d(p,1.39,_,.095,2.45,r),l(p,2.72,_,.36)}for(let h=0;h<16;h++){let u=h*Math.PI/8;for(let p of[2.4,4.7])f(new pe(.29,.018,.29),h%2?o:r,Math.sin(u)*p,.023,88+Math.cos(u)*p).rotation.y=u+Math.PI/4}for(let h of[-1,1]){f(new pe(.096,.02,25),"#f1d3a5",h*2,.013,88),f(new pe(28,.02,.096),"#f1d3a5",0,.013,88+h*2);for(let u=-2;u<=2;u++){let p=h*13.8,_=88+u*5.4;d(p,.95,_,.23,2,"#534b6b"),f(new xs(.46,12,8),"#ffdb88",p,2,_,!0)}}for(let h of[3.6,4,5.4])f(new jn(h-.12,h,48),"#f1d3a5",0,.02,88).rotation.x=-Math.PI/2;for(let[h,[u,p]]of go.entries()){i=new Ae,n.add(i),e.push({x:u,z:p,batch:i});let _=["#eb8265","#50849d","#876ca9"][h%3];d(u,.2,p,2.38,.4,"#514465"),d(u,1.44,p,2,2.68,"#f4d6ae"),d(u,1.86,p,2.04,.8,"#414461"),d(u,2.35,p,2.1,.14,"#ffac56"),d(u,3.2,p,2.49,1.45,_,.98),d(u,4.05,p,.82,.35,"#63516c"),d(u,4.24,p,.65,.09,o),c(u,4.29,p,.44,a);for(let m of[.41,1.44,2.28,2.54])d(u,m,p,m>2?2.46:2.12,.075,m===2.54?o:r);for(let m=0;m<12;m++){let S=m*Math.PI/6;f(new pe(.11,2.1,.12),"#f8d7b1",u+2.07*Math.sin(S),1.37,p+2.07*Math.cos(S)).rotation.y=S,c(u+2.49*Math.sin(S),2.52,p+2.49*Math.cos(S),.09,o)}for(let m=0;m<8;m++){let S=Math.PI*m/4;f(new pe(.84,.51,.11),"#91e4fa",u+2.02*Math.sin(S),1.84,p+2.02*Math.cos(S),!0).rotation.y=S}let g=Math.atan2(-u,88-p);for(let m of[-1,1]){let S=u+2.29*Math.sin(g)+m*.31*Math.cos(g),y=p+2.29*Math.cos(g)-m*.31*Math.sin(g);f(new pe(.37,.43,.1),a,S,1.37,y,!0).rotation.y=g,f(new pe(.07,.33,.14),o,S,.86,y).rotation.y=g}f(new pe(1.94,.21,.96),o,u+2.22*Math.sin(g),2.17,p+2.22*Math.cos(g)).rotation.y=g;for(let[m,S,y,x]of[[2,1.35,2,"#55445e"],[2.09,1.07,1.83,_],[2.2,1.8,.23,"#e7cdac"]])f(new pe(S,y,.28),x,u+m*Math.sin(g),y/2,p+m*Math.cos(g)).rotation.y=g}for(let h of[n,...e.map(u=>u.batch)]){let u=new Map;for(let p of[...h.children]){if(!p.isMesh)continue;p.updateMatrix();let _=p.geometry.applyMatrix4(p.matrix);u.has(p.material)||u.set(p.material,[]),u.get(p.material).push(_.index?_.toNonIndexed():_),p.removeFromParent()}for(let[p,_]of u){let g=new Zt(Mr(_),p);g.receiveShadow=g.castShadow=!0,h.add(g);for(let m of _)m.dispose()}}return n.userData.districts=e,n}function Cp(n,t){let e=n.children.find(y=>y.isHemisphereLight),i=eM(),s=new Ae,r=[];n.add(i,s);for(let[y,x,w]of[[1.5,.15,4801383],[1.34,.053,15715986],[1.16,.06,8519671]]){let M=new Zt(new We(y,x,8,60),new ye({color:w}));M.position.y=1.35,s.add(M),r.push(M)}for(let y of[-1,1]){let x=new Zt(new Sn(.18,.27,1.45,8),new Oe({color:5982828}));x.position.set(1.61*y,.74,0);let w=new Zt(new Ye(.32),new ye({color:16764800}));w.scale.y=1.77,w.position.set(y*1.61,1.91,0),s.add(x,w)}let o=new Zt(new bn(4,4),new ye({color:6881279,map:dr(),transparent:!0,depthWrite:!1,side:$e,blending:di}));o.position.y=1.35,s.add(o);for(let y of s.children)y.material.transparent=!0;let a=An(213),c=Array.from({length:520},()=>[a(),a(),a(),a()]);function f(y,x,w,M=!1){let E=new ne,R=new Fe(new Float32Array(y*(M?6:3)),3);E.setAttribute("position",R);let T={color:x,transparent:!0,depthWrite:!1,fog:!1},A=M?new Fa(E,new oo(T)):new cr(E,new ps({...T,size:w,map:dr(),blending:di}));return A.frustumCulled=!1,n.add(A),{obj:A,pos:R,n:y}}let d=f(280,16770711,tc),l=f(520,15661823,7),h=f(48,12450303,1,!0),u=f(450,10346495,1,!0),p=new Ct(8618153),_=new Ct(4344191),g=new Ct(16768969),m=new Ct(9218047),S;return(y,x,w,M,E)=>{let{night:R,weather:T}=x,A=R?1:0;if(S=re.lerp(S??A,A,1-Math.exp(-M*.8)),t.color.lerpColors(g,m,S),t.intensity=(T==="rain"?1.37:1.77)-S*.68,e.intensity=1.47-S*.7,n.fog.color.lerpColors(p,_,S),i.visible=!!y.area,y.area)for(let{x:D,z:Z,batch:it}of i.userData.districts){let j=D-y.x,ct=Z-y.z,V=Math.sin(E.yaw),k=Math.cos(E.yaw);it.visible=!(j*V+ct*k>.25&&j*V+ct*k<8&&Math.abs(j*k-ct*V)<2.82)}let L=ln[y.area];s.position.set(L.x,.06,L.z),s.rotation.y=E.yaw,r[2].scale.setScalar(.95+.048*Math.sin(w*3));let B=L.x-y.x,v=L.z-y.z,b=B*Math.sin(E.yaw)+v*Math.cos(E.yaw),P=B*Math.cos(E.yaw)-v*Math.sin(E.yaw),U=b>0&&b<5&&Math.abs(P)<1.9?.34:1;for(let D of s.children)D.material.opacity=U;o.material.opacity*=.72+.2*Math.cos(w*2);let O=Math.max(0,Math.sin(w*.64))**3*(T==="wind"?1:.38);for(let[D,Z]of[[d,R],[l,T==="snow"],[u,T==="rain"],[h,O>.02]]){let{obj:it,pos:j,n:ct}=D;if(it.visible=E.weather&&Z,!it.visible)continue;it.material.opacity=D===h?.49*O:D===u?.54:D===l?.83:.91,it.position.set(y.x,0,y.z);let V=32/E.zoom,k=E.quality==="low"?Math.ceil(ct*.55):ct;it.geometry.setDrawRange(0,k*(it.isLineSegments?2:1));for(let F=0;F<k;F++){let[Y,Q,st,ft]=c[F],xt=(Y-.5)*V,Rt=(Q-.5)*V;if(D===h){let At=((Y+w*.32)%1-.5)*V,Ht=.5+3*st+.22*Math.sin(w*4+ft*7);j.setXYZ(2*F,At,Ht,Rt),j.setXYZ(2*F+1,At+.5+ft*1.5,Ht+.08*Math.sin(w*4+ft*7),Rt-.15)}else if(D===u){let At=10-(st+w*(.89+ft*.18))%1*10;j.setXYZ(2*F,xt-.18*At,At,Rt),j.setXYZ(2*F+1,xt-.18*At-.062,At+.35,Rt)}else D===l?j.setXYZ(F,xt+Math.sin(w+ft*12)*.62+O,9-(st+w*(.14+ft*.055))%1*9,Rt):j.setXYZ(F,xt+Math.cos(w*.68+ft*13),.42+4*((st+w*.072)%1),Rt+Math.sin(w*.35+ft*12))}j.needsUpdate=!0}}}var xu=new Map;function vc(n,t){if(!xu.has(n)){let i=function(o,a,c,f,d,l=0,h=0,u=0){o.rotateZ(l).rotateX(u).rotateY(h).translate(c,f,d),Je(o,a),e.push(o.index?o.toNonIndexed():o)},e=[];t((o,a,c,f,d,l,h,...u)=>i(an(d,l,h,10,7),o,a,c,f,...u),i);let r=Mr(e);xu.set(n,r),e.forEach(o=>o.dispose())}return new Zt(xu.get(n),new Oe({roughness:.83,vertexColors:!0}))}var _u="#313457",_c="#fffaeb",Rp="#63f6ff",vu="#ffbe39";function Ip(){return vc("bot",(n,t)=>{n(_c,0,0,0,.335,.292,.282),n(_u,0,-.011,.123,.296,.231,.218),n("#2e4660",0,0,.161,.276,.197,.199),n(vu,0,-.258,0,.145,.068,.154),n(Rp,0,-.301,.006,.096,.056,.113);for(let e of[-1,1])n(Rp,e*.102,.014,.351,.031,.073,.014,0,.18*e),n(vu,e*.301,.023,.024,.086,.15,.128),n(_u,e*.34,.041,.046,.063,.089,.071),n(_c,e*.399,.163,-.004,.068,.176,.078,-.59*e);n(_u,0,.289,0,.029,.113,.029),n(vu,0,.418,0,.065,.066,.066)})}var nM=[["#aa8bc6","#f3dac4","#e98873"],["#d48b9e","#ead4be","#ffbc81"],["#cd695e","#ffe1c5","#ef985d"],["#69a289","#ecdfbb","#e7c76b"],["#9781c0","#e4cfbf","#a7dfdb"],["#d97977","#f3d5ab","#fff0a7"],["#666988","#a1a2ba","#ffc379"],["#597eb3","#d2e2ea","#ffd589"],["#856baf","#edcfbf","#b49adc"],["#6655a1","#aa93d8","#f6c18a"],["#478d96","#95ceb8","#e3c074"],["#954e91","#b781b3","#efb477"]];function iM(n,t,e,i){let s=[],r=[2,2,4,4,7,5,4,2,2,4,6,5][n],o=r>4;for(let a=0;a<r;a++){let c=a%2?1:-1,f=a>1?1:-1,d=2*Math.PI*a/r,l=n===8?.48:o?.43:.39,h=o?.37*Math.sin(d):c*(n===8?.35:.258),u=o?.34*Math.cos(d):r===4?.286*f:0,p=n===8?.266:r===2?.18:n===9?.103:o?.115:.141,_=vc("leg"+n+"-"+t,(g,m)=>{g(i,0,-l*.38,0,p*.87,l*.66,p*.88),g(e,0,-l+p*.68,.045,p,p*.68,p*1.26),g(i,0,-l+p*.56,p*1.02,p*.77,p*.44,p*.56)});_.position.set(h,l,u),_.userData={hip:l,z:u,phase:o?a*2.51:c*f>0?0:Math.PI},_.castShadow=!0,s.push(_)}return s}function Pp(n,t,e,i,s){let{body:r,legs:o,group:a}=n,c=t.yaw-a.rotation.y;a.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-e*11)),n.phase+=Math.min(.3,s)*8/a.scale.x,n.motion=re.lerp(n.motion,t.walking?1:0,1-Math.exp(-e*13));let f=n.motion*Math.sin(n.phase),d=Math.sin(i*2.6+t.id),l=t.hp?1:Math.max(0,(t.dead-t.respawn+.32)/.32),h=(t.elite?1.32:.956)*Math.max(l,.001);a.scale.setScalar(h);let u=t.hit>0?11879989:0;r.material.emissive.setHex(u),r.position.y=.043+.016*d+.038*Math.abs(f),r.rotation.z=f*.081,r.rotation.x=t.cool>1.37?.27:.022*d+.042*Math.abs(f),r.scale.y=1+d*.016-(t.hit>0?.11:0);for(let p of o){let{hip:_,z:g,phase:m}=p.userData,S=n.phase+m,y=Math.max(0,Math.cos(S))*n.motion;p.position.y=_+y*.112,p.position.z=g+Math.sin(S)*.099*n.motion,p.rotation.x=-Math.sin(S)*.31*n.motion,p.material.emissive.setHex(u)}}function Lp(n,t=0){let[e,i,s]=nM[n],r=t?new Ct(e).multiplyScalar(.46):e,o=t?new Ct(i).lerp(new Ct("#947cba"),.44):i,a=t?"#ffbd56":s,c=vc("mob"+n+"-"+t,(l,h)=>{let u="#37283e",p=(x,w,M,E,R,T,A=0)=>h(new Ye(1).scale(E,R,E),T,x,w,M,A,.58),_=(x,w,M)=>h(bs(w,M,7,1,7),x,0,0,0);function g(x,w,M,E,R,T,A=0){h(new We(E,R,7,28),T,x,w,M,A,0,1.39)}function m(x,w,M=.176){for(let E of[-1,1])l(u,E*M,x,w,.044,.086,.042,E*.031),l(t?a:_c,E*M-.009,x+.036,w+.036,.015,.021,.009);l(u,0,x-.044,w+.034,.044,.014,.018)}function S(x,w,M,E,R,T=a){let A=x+E,L=w+R;_(r,[[x,w,M],[x+E*.254,L-.111,M],[A,L,M]],[.072,.058,.053]),l(T,A,L,M,.114,.128,.118)}function y(x,w,M){let E=Me([[-.128,.01],[-.128,.6],[-.071,.91],[.01,1],[.123,.94],[.28,.75],[.462,.49],[.54,.21],[.556,.001]],30),R=E.attributes.position;for(let T=0;T<R.count;T++){let A=R.getX(T),L=R.getZ(T);R.setY(T,R.getY(T)+Math.cos(5*Math.atan2(A,L))*.109*(A*A+L*L))}E.computeVertexNormals(),h(E.scale(w,w,w),M,0,x,0);for(let T=0;T<7;T++){let A=T*Math.PI*2/7+.32;l(o,w*.624*Math.sin(A),x+w*(.369+.031*Math.cos(5*A)),w*.624*Math.cos(A),.094,.051,.109,0,A,-.42)}}if(n===0||n===1){l(o,0,.61,0,.561,.541,.46),l(o,0,1.055,.024,.525,.44,.438);for(let x of[-1,1]){if(l(r,x*.557,.568,0,.159,.28,.17,x*.479),n===0)_(r,[[x*.242,1.329,0],[x*.589,1.137,0],[x*.802,1.114,0],[x*1.03,1.243,0]],[.142,.225,.186,.004]),l(o,x*.608,1.266,.143,.079,.057,.041,x*.18);else for(let w=0;w<2;w++)l(r,x*.552,.827+.25*w,-.141,.311,.147,.238,-x*.59);S(x*.11,1.37,-.013,x*.176,n===1?.502:.42)}if(n===0){l(r,0,1.307,-.042,.53,.252,.412),S(0,1.412,-.038,0,.517);for(let x of[-1,1])l(_c,x*.079,.965,.475,.027,.039,.024);l(a,0,.824,0,.604,.113,.519)}else y(1.31,.756,r);m(1.09,.434),_("#926856",[[-.435,.802,.291],[-.092,.636,.478],[.378,.424,.388]],[.043,.054,.057]),h(Ze(.352,.295,.146,.063),"#c9926c",.341,.432,.408,-.32,.332),l(a,.348,.473,.493,.094,.066,.036)}else if(n===2||n===3)if(l(o,0,.522,-.05,.463,.389,.671),n===2){l(o,0,.984,.323,.531,.419,.449);for(let x of[-1,1]){_(o,[[x*.25,1.127,.297],[x*.55,1.277,.274],[x*.787,1.597,.197]],[.143,.182,.004]),l(r,.54*x,1.326,.392,.093,.211,.083,-x*.707);for(let w=0;w<2;w++)l(w?r:a,x*(.16+w*.165),.602+.134*w,-.66,.178,.206,.506,0,-.544*x,.547);l(r,x*.271,.608,.368,.117,.196,.092,-.45*x)}p(0,1.192,.722,.087,.121,r),p(0,1.367,.348,.14,.29,r),m(.981,.739,.237)}else{_(o,[[0,.543,.276],[0,.877,.357],[0,1.244,.491]],[.281,.216,.183]),l(o,0,1.241,.489,.338,.27,.349),m(1.269,.796,.124);for(let x=0;x<6;x++){let w=x*.95;l(x%2?r:a,.271*Math.cos(w),.898,-.173+.301*Math.sin(w),.157,.397,.187,-.864*Math.cos(w),0,-.56)}for(let x=-1;x<2;x++)l(r,x*.146,1.465,.383,.111,.126,.219,0,0,.29)}else if(n===4)l(o,0,.752,0,.475,.559,.433),y(1.032,.831,r),m(.741,.411,.171),l(a,0,1.456,0,.154,.079,.161);else if(n===5){l(o,0,.588,0,.423,.535,.369);for(let x=0;x<5;x++){let w=x*1.25664;l(r,.42*Math.sin(w),.813+.42*Math.cos(w),.186,.234,.464,.239,-w),l(o,.572*Math.sin(w),.813+.572*Math.cos(w),.378,.048,.084,.031,-w)}l(r,0,.813,.174,.54,.538,.304),l("#753d62",0,.813,.423,.273,.273,.098);for(let x=0;x<2;x++)l(a,0,.813,.532,.057,.181,.038,x*1.571)}else if(n===6){h(new ms(1).scale(.772,.542,.708),r,0,.603,0);for(let x of[-1,0,1])p(x*.397,1.081-Math.abs(x)*.179,-.044,.251,.518,a,-x*.623),h(new ms(.315),o,x*.567,.71,-.295);m(.589,.608,.201)}else if(n===7){l(r,0,.852,0,.556,.554,.556),l(o,0,.944,.124,.512,.451,.476),g(0,.598,0,.823,.069,a,.26),S(0,1.294,0,.06,.336);for(let x=-1;x<=1;x+=2)l(a,x*.763,.99+x*.493,.259,.086,.086,.086);m(.998,.576,.155)}else if(n===8){l(o,0,.691,0,.767,.66,.606);for(let x of[-1,1])l(r,x*.67,.593,0,.206,.473,.293,x*.448),l(o,x*.78,.329,.072,.206,.2,.262),_(r,[[x*.351,1.091,.036],[x*.623,1.248,.039],[x*.603,1.533,.021]],[.231,.181,.006]),l(a,x*.608,1.396,.038,.093,.099,.093),l(r,x*.428,.715,.45,.132,.141,.101);m(.885,.561,.177),l(r,0,1.281,-.016,.348,.19,.336)}else if(n===9){l(r,0,.682,0,.479,.425,.625),l(o,0,.786,.451,.364,.303,.208),l(r,0,.799,.632,.141,.146,.072),l(a,.028,.856,.704,.046,.046,.027);for(let x of[-1,1]){S(x*.11,1,.194,.188*x,.427);for(let w of[-1,1])l(r,x*.471,.818,.309*w,.221,.091,.481,x*.42,x*w*.891),l(a,x*.468,.87,.312*w,.149,.081,.386,x*.42,x*w*.891)}}else if(n===10){l(o,0,.56,0,.621,.492,.544);for(let x of[-1,1])S(.21*x,.904,0,.232*x,.456),l(r,.497*x,.753,.177,.16,.213,.105,-x*.57),l(a,.386*x,.577,.418,.085,.091,.049);m(.637,.519)}else{l(r,0,.894,0,.55,.575,.48),l(o,0,.843,.361,.388,.275,.201);for(let x=0;x<5;x++){let w=1.2566*x,M=Math.sin(w),E=Math.cos(w);l(r,M*.43,.594,E*.363,.181,.214,.186),l(a,M*.488,.582,E*.5,.05,.059,.053)}for(let x of[-1,1])_(r,[[x*.349,1.174,0],[x*.658,1.285,-.01],[x*.812,1.525,.065],[x*.834,1.733,.09]],[.219,.168,.092,.018]),l(a,x*.791,1.547,.059,.097,.114,.108);p(0,1.358,.284,.128,.279,a),m(.87,.534,.139)}if(t){g(0,.172,0,.794,.027,a);for(let x of[-1,1]){for(let w=0;w<3;w++)p((.452+w*.17)*x,.977-w*.143,-.348,.12,.48,a,-x*(.427+w*.302));p(x*.934,1.341,.196,.072,.154,"#fff3b9")}}}),f=iM(n,t,r,o);c.castShadow=!0;let d=new Ae;return d.add(c,...f,_i(2.01,1.517)),d.scale.setScalar(t?1.32:.956),{group:d,body:c,legs:f,phase:0,motion:0}}function Dp(){let n=vc("ore",(t,e)=>{for(let i=-1;i<=1;i++){let s=i?1:1.52,r=Me([[0,.145],[s*.179,.242],[s*.694,.215],[s,0]],5).toNonIndexed();r.computeVertexNormals(),e(r,["#47cacb","#54c7ff","#9c90ff"][i+1],i*.194,0,.09*i,-i*.355,.26),t("#8586ad",i*.318,.145,.069,.284,.221,.266)}});return n.castShadow=!0,n.add(_i(1.83,1.36)),n}var Cn=n=>60+4*(n-1),Es=n=>60+24*(n-1),Cs=[17,18,19],Rs=["#ffffff","#92dcd7","#c8acf2","#faa9b5","#ffda88","#8aa5ce"],To=["hpSkill","hpItem","spSkill","spItem"],Up=["\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25"];function yu(n){let t=Math.floor(n/1e3)%3600,e=t>=1800,i=["wind","clear","rain","wind","clear","snow"][Math.floor(t/300)%6];return{night:e,weather:i,remaining:1800-t%1800}}var Mc=(n,t)=>!!n.nocturnal===t.night,Np=(n,t)=>Mc(n,t)?1.1:.9,Fp=(n,t)=>Mc(n,t)?1.05:.95;function yc(n,t=Tt){if(n==="item")return[19];if(n==="hpItem")return[17];if(n==="spItem")return[18];let e=n==="hpSkill"?"hp":n==="spSkill"?"sp":n;return t.skills.filter(i=>i.role===e).map(i=>i.id)}function Ao(n={},t=Tt){let e={mode:[0,1,2].includes(n.mode)?n.mode:2,all:n.all!==!1,counter:n.counter!==!1,pickup:n.pickup===!0,idle:n.idle===!0,storage:n.storage===!0,targets:[],recovery:{}};Array.isArray(n.targets)&&(e.targets=[...new Set(n.targets.filter(i=>Number.isInteger(i)&&t.monsters[i]))]);for(let i of["active","buff","item"]){let s=yc(i,t),r=n[i]??(i==="active"?[1,5]:[]);e[i]=Array.from({length:10},(o,a)=>s.includes(r[a])?r[a]:null)}for(let i of To){let s=n.recovery?.[i],r=yc(i,t),o=Number.isInteger(s?.at)?Math.max(1,Math.min(100,s.at)):i.endsWith("Skill")?50:25;e.recovery[i]={id:s===void 0&&i.endsWith("Skill")?r[0]:r.includes(s?.id)?s.id:null,at:o}}return e}function Mu(n,t,e){let i=n.config[t];for(let s=0;s<10;s++){let r=(n.cursor[t]+s)%10,o=i[r];if(o!==null&&e(o))return{index:r,id:o}}}var br=[];function Op(n){let t=[];function e(l,h,u=0,p=0,_=0,g=0){l.rotateZ(g).translate(u,p,_),Je(l,h),t.push(l.index?l.toNonIndexed():l)}let i="#473c62",s="#e97a4e",r="#ffc363",o=n?Rs[n]:"#ffe3be",a=Me([[0,1.48],[.17,1.51],[.71,1.392],[1.12,1.216],[1.53,.991],[1.947,.668],[2.12,.324],[2.14,.002]],16);e(a,o),e(Me([[.02,1.51],[.13,1.544],[.42,1.497],[.51,1.452]],16),i),e(Me([[.43,1.5],[.527,1.47]],16),s),e(Me([[1.67,.92],[1.993,.68],[2.165,.328],[2.178,0]],16),"#e58159");for(let l=0;l<8;l++){let h=(l+.5)*Math.PI/4,u=new xi([[0,1.546],[.61,1.45],[1.19,1.21],[1.83,.78],[2.082,.282]].map(([p,_])=>new z(Math.sin(h)*_,p,Math.cos(h)*_)));e(new Ha(u,11,.034,6,!1),i),e(Ze(.189,.165,.18),r,Math.sin(h)*1.54,.109,Math.cos(h)*1.54)}for(let[l,h,u]of[[.679,1.226,s],[.58,1.353,i],[.491,1.475,"#655171"]])e(Ze(l*2,1.095,.32,.11),u,0,.644,h),e(new Sn(l,l,.32,28).rotateX(1.571),u,0,1.052,h);e(Ze(.067,1.324,.054),r,0,.792,1.654),e(Ze(1.045,.128,.563),i,0,.096,1.73);for(let l of[-1,1])e(an(.17,.322,.326),i,l*1.246,1.084,.03),e(an(.12,.241,.244),"#83f3e2",l*1.329,1.084,.03),e(Ze(.129,.237,.095),r,.342*l,1.096,1.652);e(Ze(.741,.099,.151),i,0,2.177,0),e(an(.131,.131,.131),r,0,2.315,0);let c=new Zt(Mr(t),new Oe({vertexColors:!0,roughness:.86}));c.castShadow=!0;let f=new Ae,d=new Zt(Ze(.926,1.472,.052,.026),new ye({color:"#ffcd8a"}));return d.position.set(0,.896,1.699),f.add(c,_i(4.58,4.58,.51),d),f}function Bp(n,t,e,i,s){var l,h;if(!n.camp&&!t.sit)return!1;n.camp||(n.camp=(br[l=t.tent]??(br[l]=Op(t.tent))).clone(),n.color=t.tent,e.add(n.camp),n.fold=0),n.color!==t.tent&&(n.color=t.tent,n.camp.children[0].geometry=(br[h=t.tent]??(br[h]=Op(t.tent))).children[0].geometry);let r=n.camp,o=n.mesh,a=n.fold=re.clamp(n.fold+i*(t.sit?.765:-1.42),0,1),c=re.smoothstep(a,.435,1),f=re.smoothstep(a,0,.552);r.position.copy(n.group.position),r.position.x-=Math.sin(s)*1.41*(1-c),r.position.z-=Math.cos(s)*1.41*(1-c),r.rotation.y=s+.185,r.scale.setScalar(Math.max(.001,Math.sqrt(f))),r.scale.y=Math.max(.001,f);let d=re.smoothstep(a,.28,.51)-re.smoothstep(a,.81,1);return r.children[2].visible=d>.001,r.children[2].scale.x=d,o.position.set(Math.sin(s-t.yaw)*1.3,0,Math.cos(s-t.yaw)*1.3).multiplyScalar(Math.sin(c*Math.PI)),o.rotation.y=(s-t.yaw+Math.PI)%(Math.PI*2)*re.smoothstep(a,.27,.53),o.scale.setScalar(1-.61*c),o.visible=c<.83,n.group.children[1].visible=c<.8,a||(r.removeFromParent(),n.camp=null),a>0}var Wn={neutral:{name:"\u0E44\u0E23\u0E49\u0E18\u0E32\u0E15\u0E38",color:"#e0e6ff"},fire:{name:"\u0E44\u0E1F",color:"#ff5738"},water:{name:"\u0E19\u0E49\u0E33",color:"#25c4ff"},wind:{name:"\u0E25\u0E21",color:"#38e8a5"},earth:{name:"\u0E14\u0E34\u0E19",color:"#ffb338"},spirit:{name:"\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13",color:"#f082f5"},dark:{name:"\u0E21\u0E37\u0E14",color:"#8355ed"},holy:{name:"\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C",color:"#fff275"}},sM={wind:{water:2,earth:.5},water:{fire:2,wind:.5},fire:{earth:2,water:.5},earth:{wind:2,fire:.5},spirit:{holy:2,neutral:2,dark:0},holy:{spirit:2,dark:2,neutral:0},dark:{holy:2,neutral:2,spirit:0},neutral:{dark:2,spirit:2,holy:0}},Yi=(n,t)=>sM[n]?.[t]??1;function bu(n,t,e){let i=Yi(t,e);return i===0?0:Math.max(1,Math.round(n*i))}var Wp=8,Xp=24,rM=Wp*Xp,Rn=8,kp=3,Su=.144*.7,wu=.09,zp=.6,bc=.5,Tu=Array.from({length:Rn},(n,t)=>t===Rn-1?"tail":"knot"+(t+1)),Vp=new Ct("#ffffff"),Hp=new Ct("#ffedb5"),oM=new Ct("#b4bac4"),aM=new Ct("#c8cdd4"),Gp=Object.fromEntries(Object.entries(Wn).map(([n,t])=>{let e=new Ct(t.color);return[n,n==="neutral"?[e,Vp,oM,e,Hp,aM]:[e,Vp,e,e,Hp,e]]})),cM=`
  attribute vec4 head;
  attribute vec3 ${Tu.join(",")};
  attribute vec3 tint;
  varying vec3 point;
  varying vec3 color;
  void main(){
    color=tint;
    vec3 center;
    if(position.z<0.){
      center=(modelViewMatrix*vec4(head.xyz,1.)).xyz;
      point=vec3(position.xy*3.,-1.);
      center.xy+=point.xy*head.w;
    }else{
      vec3 path[${Rn+1}]=vec3[${Rn+1}](head.xyz,${Tu.join(",")});
      // Catmull-Rom interpolation keeps the ribbon smooth between the samples.
      int i=min(int(position.z),${Rn-1});
      float t=position.z-float(i);
      vec3 a=path[i], b=path[i+1];
      vec3 m0=.5*(b-path[max(i-1,0)]), m1=.5*(path[min(i+2,${Rn})]-a);
      vec3 c=3.*(b-a)-2.*m0-m1, d=2.*(a-b)+m0+m1;
      vec3 p=a+t*(m0+t*(c+t*d));
      vec3 tangent=m0+t*(2.*c+3.*t*d);
      vec2 dir=(mat3(modelViewMatrix)*tangent).xy;
      vec2 normal=vec2(-dir.y,dir.x)/max(length(dir),.00001);
      center=(modelViewMatrix*vec4(p,1.)).xyz;
      point=vec3(0.,position.y*2.,position.z/${Rn}.);
      center.xy+=normal*point.y*head.w;
    }
    gl_Position=projectionMatrix*vec4(center,1.);
  }
`,lM=`
  varying vec3 point;
  varying vec3 color;
  void main(){
    const float softness=1.2;
    if(point.z<0.){
      float d=length(point.xy);
      float rim=1.-smoothstep(.965-.115*softness,.965+.115*softness,d);
      float core=1.-smoothstep(.45-.11*softness,.45+.11*softness,d);
      gl_FragColor=vec4(mix(color,vec3(1.),core),max(rim,.55*exp(-.53*d*d/(softness*softness))));
    }else{
      float edge=abs(point.y), strength=1.-point.z;
      float width=.08+.56*strength;
      float ray=1.-smoothstep(width-.14*softness,width+.14*softness,edge);
      float glow=.38*exp(-1.25*edge*edge/(softness*softness));
      vec3 light=mix(color,vec3(1.),.67*ray*strength*strength);
      gl_FragColor=vec4(light,max(ray,glow)*strength);
    }
    #include <colorspace_fragment>
  }
`;function hM(){let n=new qa,t=[],e=[];for(let c=0;c<=Rn*kp;c++){let f=c*2,d=c/kp;t.push(0,-1,d,0,1,d),c&&e.push(f-2,f,f+1,f-2,f+1,f-1)}let i=t.length/3;t.push(-1,-1,-1,1,-1,-1,1,1,-1,-1,1,-1),e.push(i,i+1,i+2,i,i+2,i+3),n.setIndex(e),n.setAttribute("position",new Bt(t,3));function s(c,f){let d=new fs(new Float32Array(rM*f),f);return n.setAttribute(c,d.setUsage(ys)),d}let r=[s("head",4),...Tu.map(c=>s(c,3))],o=s("tint",3),a=new Zt(n,new Mn({vertexShader:cM,fragmentShader:lM,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.visible=a.frustumCulled=!1,a.renderOrder=2,{mesh:a,path:r,tint:o}}function qp(n){let{mesh:t,path:e,tint:i}=hM();n.add(t);let s=An(928),r=[],o=new z,a=[],c=e.map(()=>new z);function f(u,p){let _=[],g=Gp[u.element]??Gp.neutral,m=0;for(let S=0;S<Xp;S++){let y=.21+s()*.1,x=zp+s()*.19,w=.21+s()*.065;_.push({rise:y,launch:x,flight:w,angle:S*2.4+s()*.45,radius:.48+s()*.99,height:.48+s()*1.48,spin:s()<.5?-1:1,phase:s()*Math.PI*2,turn:2.05+s()*1.2,sweep:.62+s()*.54,color:g[S%g.length]}),m=Math.max(m,x+w+wu)}r.push({x:u.x,z:u.z,time:p,end:m,stars:_}),r.length>Wp&&r.shift()}function d(u,p){for(;a.length>1&&a[1].time<=u-Su;)a.shift();a.push({time:u,position:p.localToWorld(new z(0,.62,0))});let _=a.length-1;for(let g=0;g<=Rn;g++){let m=u-g*Su/Rn;for(;_>0&&a[_-1].time>=m;)_--;let S=a[_],y=a[_-1];c[g].copy(S.position),y&&c[g].lerp(y.position,(S.time-m)/(S.time-y.time))}}function l(u,p,_,g){let m=1-(1-Math.min(1,_/p.rise))**3,S=p.angle+bc*p.spin*(m*.55+_*.98),y=m*(p.radius+bc*.16*Math.sin(p.phase+_*6)),x=.62+m*(p.height+bc*.19*Math.sin(p.phase+_*8));if(o.set(u.x+Math.cos(S)*y,x,u.z+Math.sin(S)*y),_<=p.launch)return;let w=Math.min(1,(_-p.launch)/p.flight),M=w*w*(2-w),E=p.angle+p.spin*M*p.turn,R=bc*4*M*(1-M)*p.sweep,T=R*(.55*p.spin+Math.sin(E));o.lerp(g,M*(.58+.42*M)),o.x+=u.sideX*T,o.z+=u.sideZ*T,o.y+=R*(.48+.92*Math.cos(E))}function h(u,p,_,g=1/72){_&&(r.length=0);let m=0;r.length&&d(u,p);for(let S=r.length-1;S>=0;S--){let y=r[S],x=u-y.time;if(x>=y.end){r.splice(S,1);continue}if(!(x<=0)){if(x>=zp&&y.sideX===void 0){let w=c[0].x-y.x,M=c[0].z-y.z,E=Math.hypot(w,M);y.sideX=E?M/E:1,y.sideZ=E?-w/E:0}for(let w of y.stars){let M=w.launch+w.flight+wu-x;if(M<=0)continue;for(let R=0;R<=Rn;R++)l(y,w,Math.max(0,x-R*Su/Rn),c[R]),e[R].setXYZ(m,o.x,o.y,o.z);let E=tc*.55*.5*g*Math.min(1,x/.055,M/wu);e[0].setW(m,E),i.setXYZ(m,w.color.r,w.color.g,w.color.b),m++}}}if(r.length||(a.length=0),t.geometry.instanceCount=m,t.visible=m>0,m){for(let S of e)S.needsUpdate=!0;i.needsUpdate=!0}}return{emit:f,update:h}}var $p=208;function Yp(n){let t=new ds(new Ye(1),new ye({toneMapped:!1}),$p);t.instanceMatrix.setUsage(ys),t.frustumCulled=!1,n.add(t);let e=qp(n),i=new xe,s=new Ct,r=An(376),o=Array.from({length:121},()=>({x:-37+r()*74,t:r()*7,z:(r()-.5)*2.13})),a=[];function c(h,u){if(h.kind==="defeat")return e.emit(h,u);let p={level:16768097,heal:8912820,pulse:8844799,damage:16763755,hurt:16744804,loot:9694463}[h.kind];p&&(a.push({...h,color:p,time:u}),a.length>5&&a.shift())}let f=0;function d(h,u,p,_,g,m,S,y){f>=$p||(i.position.set(h,u,p),i.scale.set(_,g,m),i.rotation.set(0,0,S),i.updateMatrix(),t.setMatrixAt(f,i.matrix),t.setColorAt(f++,s.setHex(y)))}function l(h,u,p,_,g){f=0,e.update(h,_,u.area,g);for(let m of o){let S=(m.x+37+h*.257)%74-37,y=_e(S)+m.z;if(Tn.some(w=>Math.abs(S-w)<1.63)||Math.abs(u.x-S)>15||Math.abs(u.z-y)>14)continue;let x=Math.sin(h*1.91+m.t)**6;d(S,.024,y,.209*x,.013,.039,0,13631481)}for(let m of p)if(!(m.time||Math.abs(u.x-m.x)>12||Math.abs(u.z-m.z)>13))for(let S=0;S<5;S++){let y=h+S*2.72,x=(h*.44+S*.21)%1,w=.607+.121*Math.cos(y),M=.038*Math.sin(x*Math.PI);d(m.x+Math.cos(y)*w,.282+1.57*x,m.z+Math.sin(y)*w,M,M*1.91,M,.22,14941695)}for(let m=a.length-1;m>=0;m--){let S=a[m],y=S.kind==="damage"||S.kind==="hurt",x=(h-S.time)/(y?.348:.85);if(x>=1){a.splice(m,1);continue}let w=y?.75*Math.sqrt(x):S.kind==="pulse"?x*4.1:.856;for(let M=0;M<16;M++){let E=M*Math.PI/8+x*(y?.13:1.8),R=y?.97+Math.sin(E)*w:M%5*.141+x*2.5,T=(1-x)*(y?.088:.06);d(S.x+Math.cos(E)*w,R,S.z+(y?(M%5-2)*.206:Math.sin(E)*w),T,T*(y?2.45:1.85),T,y?E+Math.PI/2:.29,M%3?S.color:16774600)}}t.count=f,f&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}return{emit:c,update:l}}var Sc=re.lerp,Zp=new z,Jp=()=>{let n=new or(-1,1,1,-1,.1,88);return n.position.set(0,0,26),n.lookAt(0,0,0),n};function Au(n,t,e,i,s,r,o=27){let a=o*Math.cos(r);n.position.set(t+a*Math.sin(s),e+o*Math.sin(r),i+a*Math.cos(s)),n.lookAt(t,e,i),n.updateMatrixWorld()}function Eu(n,t,e,i){n.left=-(n.right=i*t/e*.5),n.bottom=-(n.top=i*.5),n.updateProjectionMatrix()}function Sr(n,t,e,i=.84,s=Math.PI*2){let r=new Zt(new jn(n-t,n,64,1,0,s),new ye({color:e,side:$e,transparent:!0,opacity:i,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}function Kp(n){let t=matchMedia("(pointer: coarse)").matches||innerWidth<720,e=new Ia({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),i=new so,s=Jp();i.background=new Ct("#747da3"),i.fog=new Pa(8618153,28.7,49);let r=su(i,!0);e.shadowMap.type=Wh,e.shadowMap.enabled=!t;let o=new Ae;i.add(o);let a=Kd(o,t),c=Cp(i,r),f=new Ae;f.add(Sr(1,.064,16739412,1),Sr(.91,.032,16773031,1));for(let rt=0;rt<4;rt++){let lt=Sr(1.12,.105,16768629,1,.44);lt.rotation.z=rt*Math.PI/2-.22,f.add(lt)}i.add(f);let d=new Map,l=[],h=[],u=Sr(.48,.072,16777215),p=Sr(.87,.027,16776693),_=Ip(),g=_i(.947,.619),m=Sr(1,.063,5760767),S=[],y=An(73);for(let rt=0;rt<668;rt++)S.push(y()*76-38,.23+y()*2.12,y()*86-56);let x=new ne;x.setAttribute("position",new Bt(S,3));let w=new cr(x,new ps({color:10420213,size:.049,transparent:!0,opacity:.83,depthWrite:!1}));i.add(w,p,_,g,u,m),m.visible=u.visible=!1;let M=new $a,E=new Fn(new z(0,1,0),0),R=new so,T=Jp(),A=_i(3.74,1.74,.34),L=Yp(i);R.add(A),su(R);let B={weather:!0,quality:t?"low":"high",zoomPercent:100,get zoom(){return Hd(this.zoomPercent)},yaw:0,studio:!1,angle:0,pose:"idle",elevation:0},v=0,b=0,P=0,U=-20,O=-20,D,Z,it,j=1.27,ct=.06,V=0;function k(){b=innerWidth,P=innerHeight;let rt=B.quality==="low"?Math.min(1.34,devicePixelRatio):Math.min(1.85,devicePixelRatio);e.setPixelRatio(Math.min(rt,Math.sqrt(32e5/(b*P)))),e.setSize(b,P,!1),e.shadowMap.enabled=B.quality==="high"}k(),window.addEventListener("resize",k);function F(rt,lt,tt=0){let ht=Zp.set(rt,tt,lt).project(s);return{x:b*(1+ht.x)/2,y:P*(1-ht.y)/2}}function Y(rt,lt){return M.setFromCamera({x:2*rt/b-1,y:1-2*lt/P},s),M.ray.intersectPlane(E,new z)}function Q(rt){u.position.set(rt.x,.143,rt.z),U=v}function st(rt){L.emit(rt,v),(rt.kind==="pulse"||rt.kind==="heal"||rt.kind==="level")&&(m.position.set(rt.x,.137,rt.z),m.material.color.set(rt.kind==="pulse"?7003903:rt.kind==="heal"?8519596:16768597),O=v)}let ft=rt=>[rt.suit,rt.skin,rt.hairId,rt.haircut,rt.faceId,...rt.gear].join(":");function xt(rt,lt){if(Z===ft(rt))return;Z=ft(rt),D?.dispose(),D=gu(rt),R.add(D.group),A.visible=!1,D.group.rotation.y=.257;let tt=Math.min(220,Math.floor(Math.min(b,P)*e.getPixelRatio()));e.setViewport(0,0,tt/e.getPixelRatio(),tt/e.getPixelRatio()),Eu(T,1,1,1.73),Au(T,0,4.641,0,0,.048),e.render(R,T),lt.getContext("2d").drawImage(n,0,n.height-tt,tt,tt,0,0,lt.width,lt.height),e.setViewport(0,0,b,P),A.visible=!0}function Rt(rt,lt,tt){let ht=lt.width,It=lt.height,pt=Math.min(1,n.width/ht,n.height/It),N=e.getPixelRatio();e.setViewport(0,0,ht*pt/N,It*pt/N);let C=tt?.close;Eu(T,ht,It,C?2.48:tt?6.1:Math.max(6.41,3.86*It/ht)),Au(T,0,C?4.41:2.65,0,0,tt?.12:B.elevation||.065),D.group.rotation.y=tt?.angle??B.angle,xc(D,B.pose,v,rt,v*.98%1),e.render(R,T);let q=lt.getContext("2d");q.clearRect(0,0,ht,It),q.drawImage(n,0,n.height-It*pt,ht*pt,It*pt,0,0,ht,It),e.setViewport(0,0,b,P)}function At(rt,lt,tt,ht,It){v+=lt,xt(rt,tt),Rt(lt,ht,It)}function Ht(rt,lt,tt,ht,It){let pt=rt.players.find($=>$.id===lt);if(!pt)return;v+=tt,c(pt,rt.sky,v,tt,B),o.visible=w.visible=!pt.area,xt(pt,ht),B.studio&&It&&Rt(tt,It),(!d.has(lt)||it!==lt)&&(it=lt,j=pt.x+1.28,ct=pt.z-.11);for(let[$,dt]of d)rt.players.some(Lt=>Lt.id===$)||(dt.dispose(),d.delete($));let N=1-Math.exp(-tt*20);for(let $ of rt.players){let dt=d.get($.id),Lt=Vt(pt,$),kt=B.quality==="low"?2:lt===$.id?0:Lt<(dt?.lod===1?10:8)?1:2,bt=!!$.tablet&&$.pose==="idle"&&!$.dead,Jt=ft($)+":"+kt+":"+bt;(!dt||dt.style!==Jt)&&(dt?.dispose(),dt=gu({...$,lod:kt,holding:bt}),dt.lod=kt,dt.style=Jt,dt.tilt=.24,dt.group.scale.setScalar(.515),dt.group.rotation.y=$.yaw,dt.group.position.set($.x,0,$.z),dt.group.add(_i(3.36,1.85,.44)),d.set($.id,dt),i.add(dt.group));let zt=dt.group;if(zt.visible=$.id===lt||Lt<Math.max(18,24/B.zoom),!zt.visible)continue;let ie=$.yaw-zt.rotation.y;zt.rotation.y+=Math.atan2(Math.sin(ie),Math.cos(ie))*N;let G=Vt($,zt.position)>2.6;zt.position.x=Sc(zt.position.x,$.x,G?1:N),zt.position.z=Sc(zt.position.z,$.z,G?1:N),zt.position.y=Math.abs($.z-_e($.x))<2.37&&Tn.some(Mt=>Math.abs($.x-Mt)<1.55)?.11:0;let vt=Bp(dt,$,i,tt,V),et=$.dead?"death":$.hit>0&&$.pose!=="attack"?"hit":vt?dt.fold>.32?"walk":"cast":bt?"tablet":$.pose,at=$.time?1-$.action/$.time:0;et==="attack"&&Mi[dt.mode]&&$.time?(dt.remaining!==$.action&&(dt.remaining=$.action,dt.sampleTime=v),at=Math.min(1,at+Math.min(.05,v-dt.sampleTime)/$.time)):dt.remaining=null,xc(dt,et,et==="walk"||et==="run"?v*1.3:v,tt,vt?dt.fold*2:$.dead?Math.min(1,(3-$.dead)*1.34):at),cp(dt,et,at),dt.mesh.material.color.setRGB(1,$.hit>0?.48:1,$.hit>0?.41:1)}let C=d.get(lt).group,{x:q,y:nt,z:ut}=C.position,ot=Math.max(8.68,Math.min(10.58,16.4*P/b),b/P<.74?11.6:10.18)/B.zoom;Eu(s,b,P,ot);let Pt=Math.max(0,ot-24);i.fog.near=28.7+Pt,i.fog.far=49+Pt+Math.max(0,ot-11);let _t=Math.max(19,Math.hypot(s.right,s.top*1.94)+4),Et=B.yaw-V;V+=Math.atan2(Math.sin(Et),Math.cos(Et))*(1-Math.exp(-tt*9)),Au(s,q,1.127,ut,V,.543,27+Pt),pt.area||a(q,ut,V,s.right,s.top),f.visible=!1,r.position.set(q-8,14,ut+7),r.target.position.set(q,0,ut),p.position.set(q,nt+.015,ut),p.visible=!pt.dead,p.scale.setScalar(1+.042*Math.sin(v*2.53));let Kt=Math.hypot(j-q,ct-ut)>8?1:1-Math.exp(-tt*4);j=Sc(j,q+1.339*Math.cos(V),Kt),ct=Sc(ct,ut-.089-1.339*Math.sin(V),Kt),_.position.set(j,1.474+.097*Math.sin(v*2.43),ct),_.rotation.set(.02,V-.349+.17*Math.sin(v*1.51),.095*Math.cos(v*2.43)),g.position.set(j,nt+.017,ct),m.visible=v-O<.68,m.scale.setScalar(.83+(v-O)*5.77),m.material.opacity=pr(1-(v-O)*1.5,0,1),u.visible=v-U<1,u.material.opacity=pr(1-(v-U),0,1),u.scale.setScalar(1+Math.sin((v-U)*9)*.218),w.position.set(Math.sin(v*.65)*.38,Math.cos(v*.83)*.33,0);for(let $ of rt.enemies){if(Vt(pt,$)>_t+2&&!l[$.id])continue;l[$.id]||(l[$.id]=Lp($.species,$.elite),i.add(l[$.id].group),l[$.id].group.position.set($.x,0,$.z));let dt=l[$.id],{group:Lt}=dt,kt=Lt.visible;if(Lt.visible=!pt.area&&($.hp>0||$.dead>$.respawn-.32)&&Vt(pt,$)<_t,!Lt.visible)continue;let bt=Vt(Lt.position,$);Lt.position.lerp(Zp.set($.x,0,$.z),!kt||bt>3?1:N),Pp(dt,$,tt,v,bt*N),$.hp&&$.id===pt.selected&&(f.visible=!0,f.position.copy(Lt.position),f.position.y=.068,f.scale.setScalar(($.elite?1.3:1)*(1+.04*Math.sin(v*5))),f.rotation.y=v*.8)}for(let $ of rt.nodes){if(!h[$.id]){let dt=h[$.id]=Dp();i.add(dt),dt.position.set($.x,0,$.z)}h[$.id].visible=!pt.area&&$.time<=0&&Vt(pt,$)<_t,h[$.id].material.emissive.setScalar(.056+.039*Math.sin(v*3+$.id))}L.update(v,pt,rt.nodes,d.get(lt).bones.chest,ot/P),e.render(i,s)}function H(rt,lt,tt){let ht=d.get(rt)?.camp;return ht?(M.setFromCamera({x:2*lt/b-1,y:1-2*tt/P},s),!!M.intersectObject(ht.children[0]).length):!1}return{onTent:H,draw:Ht,dress:At,options:B,resize:k,place:F,unproject:Y,markerAt:Q,effect:st,actors:d,renderer:e}}var uM={dice:'<g transform="rotate(-13 16 16)"><rect x="4" y="4" width="24" height="24" rx="6"/><path stroke-width="4" d="M10.5 10.5h.1m10.9 0h.1M16 16h.1m-5.6 5.5h.1m10.9 0h.1"/></g>',inspect:'<circle cx="13" cy="13" r="9"/><path d="m20 20 8 8M9 13h8m-4-4v8"/>',auto:`<path class="play" fill="currentColor" d="M10 6 26 16 10 26Z"/>
    <g class="pause">
      <circle cx="16" cy="16" r="14" opacity=".22"/>
      <circle class="spinner" cx="16" cy="16" r="14" stroke-dasharray="56 32"/>
      <path stroke-width="4.5" d="M12 10.5v11m8-11v11"/>
    </g>`,back:'<path d="m20 7-9 9 9 9"/>',rotate:'<path d="M5 15a11 11 0 1 1 3 9M4 6v10h10"/>',heart:'<path fill="white" stroke="none" d="M16 28 4 17C-5 6 10-2 16 8 22-2 37 6 28 17Z"/>',next:'<path d="m12 7 9 9-9 9"/>',close:'<path d="m8 8 16 16M8 24 24 8"/>',bag:'<path d="M12 7V5q0-3 4-3t4 3v2M5 17H3v8q0 2 4 2m20-10h2v8q0 2-4 2"/><rect fill="#f5b76a" x="6" y="7" width="20" height="22" rx="6"/><path fill="#ffe8ad" d="M10 26v-6q0-2 3-2h6q3 0 3 2v6z"/><path d="M13 13h6"/>',skills:'<path fill="#9c93ee" d="m14 3 3.4 9.6L27 16l-9.6 3.4L14 29l-3.4-9.6L1 16l9.6-3.4Z"/><path d="M25 2v7m-3.5-3.5h7M25 23v6m-3-3h6"/>',sit:'<path fill="#efac6e" d="M2 26 13 6l8 20Z"/><path fill="#fff0cd" d="M13 6h8l9 20h-9z"/><path fill="#66496a" d="M8 26l5-12 3 12Z"/>',blade:'<path fill="#b9f7fa" d="M9 20 23 4l6-1-1 7-15 14Z"/><path d="M6 17l10 10M4 28l7-7"/>',stand:'<circle cx="16" cy="5" r="3"/><path d="M16 9v10L11 29M16 19l5 10M8 17l8-6 8 6"/>',chat:'<path d="M28 16c0 7-6 11-12 11q-3 0-5-1l-7 2 2-6q-3-3-3-7C3 0 28 0 28 16Z" fill="#a6dbed"/><path d="M10 16h.2m5.6 0h.2m5.6 0h.2" stroke-width="3.5"/>',audio:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q5 5 0 10m4-14q9 9 0 18"/>',mute:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="m22 13 7 7m0-7-7 7"/>',settings:'<path d="m13 3 6 0 1 3 3 2 3-.5 3 5-2.5 3v2l2.5 3-3 5-3-.5-3 1.5-1 3h-6l-1-3L9 25l-3 .5-3-5 2.5-3v-3L3 12l3-5 3 .5L12 6Z"/><circle cx="16" cy="16" r="4.5"/>',crystal:'<g stroke="#264c72" stroke-width="1.4"><path fill="#a495f2" d="m3 14 2-4 6 3 5 15-10-4Z"/><path fill="#55bde6" d="M8 10 18 2l6 7-6 20-7-2Z"/><path stroke="none" fill="#c9fcff" d="m10 10 7-6-2 9-3 11Z"/><path stroke="none" fill="#89f5fc" d="m17 13 5-4-4-5Z"/><path fill="#81e9e4" d="m19 19 9-5 1 8-11 7Z"/></g><path stroke="white" stroke-width="1.5" d="M5 3v5M2.5 5.5h5M27 6v4m-2-2h4"/>',heal:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z" stroke="white" fill="white"/><path stroke="#c2ffe0" d="M25 3v4m-2-2h4M5 25v3m-1.5-1.5h3"/>',pulse:'<path d="m16 3 3 9 9 4-9 3-3 10-3-10-9-3 9-4Z" stroke="white" fill="white"/><path stroke="#c4faff" stroke-width="2" d="M4 11a13 13 0 0 1 7-7m10 0a13 13 0 0 1 7 7m0 10a13 13 0 0 1-7 7m-10 0a13 13 0 0 1-7-7"/>',fist:'<g transform="rotate(28 16 16)" stroke="#b74738" stroke-width="1.26" fill="#fff7e8"><path d="M7 19V9q0-3 4-2 1-4 5-2 4-3 6 1 4-1 4 3v9l-4 5v4H10v-4Z"/><path d="M11.2 7v5m5-7v7m5.3-6v7M10 23q-5-3-5-9 0-2 2-2h8q2 0 2 2 0 3-6 3 3 2 3 4"/><path fill="#ffe798" d="M9 23h14v5H9z"/></g><path d="m6 6 2 3M3 12l3 1M11 3v2" stroke="#ffe196" stroke-width="2"/>'};function ve(n){return'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+uM[n]+"</svg>"}function jp(){document.querySelectorAll("[data-icon]").forEach(n=>n.insertAdjacentHTML("afterbegin",ve(n.dataset.icon)))}var wc=30,wr=45,fM=1.8,Qp=(n,t)=>Vt(n,t)<=fM&&mo(n,t);function tm(n,t){let e=new Map,i=0,s=0,r=l=>Math.max(s-l.born,(t()-l.stamp)/1e3);function o(l,h){let u=[];for(let m of n.drops)if(m.monster===l.type){let S=m.chance*Fp(n.monsters[l.type],h)/100,y=Math.floor(S)+ +(Math.random()<S%1);y&&u.push({item:m.item,count:y})}if(!u.length)return;let p=null,_=0;for(let[m,S]of l.contributors)S>_&&(p=m,_=S);let g=++i;e.set(g,{id:g,x:l.x,z:l.z,items:u,owner:p,born:s,stamp:t()})}function a(l){s+=l;for(let h of e.values())r(h)>=wr-1e-8&&e.delete(h.id)}function c(l,h){if(!l||h.area||h.dead)return!1;let u=r(l);return u<wr-1e-8&&(l.owner===h.id||u>=wc-1e-8)}function f(l){let h=8,u=null;for(let p of e.values()){let _=Vt(l,p);_<=h&&r(p)>=.45&&c(p,l)&&(h=_,u=p)}return u}function d(){let l=[];for(let h of e.values()){let u=Math.ceil(wr-r(h)-1e-8);u>0&&l.push({id:h.id,x:h.x,z:h.z,items:h.items,seconds:u,owner:u>wr-wc?h.owner:null})}return l}return{piles:e,drop:o,step:a,available:c,nearest:f,snapshot:d}}var Tr=n=>60+(n-1)*36,In=n=>100+(n-1)*12,Eb=Tt.skills.map(n=>n.cooldown),Cb=Tt.monsters.map(n=>n.name),Rb=Tt.skills.map(n=>n.name);var em=(n,t,e=1/0)=>t.reduce((i,s)=>s.hp>0&&Vt(n,s)<(i?Vt(n,i):e)?s:i,null),Co=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),nm=2.05,Ro=(n,t)=>n+Math.random()*(t-n),im=["suit","skin","hairId","haircut","faceId"],Io=n=>typeof n=="string"&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(n),Cu={skillLevel:1,skillExp:0,tent:0,worldUntil:0,party:"",guild:"",config:null,stock:null,vault:null,offlineSince:0,scandium:0,yttrium:0,name:"REO",job:0,haircut:0,faceId:0,issued:!1,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:hc,owned:Array.from({length:11},(n,t)=>t),kills:0,cores:0,cleared:[0,0,0]};function sm(n={}){let t={...Cu,...n},e={name:t.name==="PHOENIX"?"REO":t.name,gear:[...t.gear]};for(let i of im)e[i]=t[i];return e}function dM(n){let{scandium:t,yttrium:e,path:i,dir:s,task:r,auto:o,contrib:a,pendingHit:c,moveTTL:f,cursor:d,retaliate:l,offlineSince:h,chatAt:u,searchAt:p,planAt:_,...g}=n;return g}function Ru(n){let t={};for(let e of Object.keys(Cu))t[e]=n[e];return t}function Iu(n=Tt,t=Date.now,e=!1){let i=yu(t()),s=0,r=new Map,o=tm(n,t),a=n.nests??ru,c=(n.deposits??rc).map(([v,b,P=12],U)=>({x:v,z:b,id:U,item:P,duration:jd[P]??2,time:0})),f=[];for(let[v,b]of a.entries()){let[,,P,U]=b,O=P*2+U,D=n.monsters[O],Z=D.hp,{x:it,z:j}=ou(b,D.zone,f,c);f.push({id:v,x:it,z:j,max:Z,hp:Z,type:O,species:P,elite:U,element:D.element,level:D.level,respawn:D.respawn,homeX:it,homeZ:j,yaw:Ro(-1,1),cool:1,dead:0,hit:0,contributors:new Map,target:null,roam:null,pause:Ro(.3,3),walking:!1})}let d=[];function l(v,b={}){let P={...Cu,ranks:[1,1,1],...b,id:v,x:0,z:0,yaw:.22,cd:n.skills.map(()=>0),itemCD:{},area:0,ward:0,boost:0,wardTime:0,boostTime:0,running:!1,selected:null,cursor:{active:0,buff:0,item:0},retaliate:null,searchAt:0,planAt:0,pose:"idle",sit:!1,action:0,hit:0,dead:0,path:[],dir:null,task:null,mining:null,auto:null,moveTTL:0,walk:0,time:0};return P.name==="PHOENIX"&&(P.name="REO"),P.owned=[...new Set(P.owned.filter(U=>Number.isInteger(U)&&n.items[U]?.slot))],P.gear=[...new Set(P.gear.filter(U=>P.owned.includes(U)&&Wi(U,P.job)))],P.cleared=[...P.cleared],P.ranks=n.skills.map(U=>P.ranks[U.id]??1),P.config=Ao(P.config??{},n),P.stock={17:5,18:5,19:2,...P.stock},P.vault={...P.vault},P.energy=Cn(P.lv),P.hp=In(P.lv),r.set(v,P),P}function h(v,b,P="info",U=v.x,O=v.z){d.push({id:v.id,text:b,kind:P,x:U,z:O,...["damage","pulse"].includes(P)?{area:v.area}:{privateTo:v.id}})}function u(v,b){v.xp+=b,h(v,"+"+b+" XP","xp");let P=Math.ceil(b/2);for(v.skillExp+=P,h(v,"+"+P+" Skill EXP","skillxp");v.skillExp>=Es(v.skillLevel);)v.skillExp-=Es(v.skillLevel),v.skillLevel++,v.sp++,h(v,"Skill Lv. "+v.skillLevel+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level");for(;v.xp>=Tr(v.lv);)v.xp-=Tr(v.lv),v.lv++,v.energy=Cn(v.lv),v.sp++,v.hp=In(v.lv),h(v,"\u0E40\u0E25\u0E40\u0E27\u0E25 "+v.lv+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level")}function p(v){v.mining!==null&&(v.mining=null,v.action=0,v.pose="idle"),v.dir=null,v.path=[],v.task=v.auto=null,v.sit=!1}function _(v,b,P){v.pose=b,v.action=v.time=P,v.sit=!1}function g(v,b,P,U=v.config.storage){U?v.vault[b]=(v.vault[b]??0)+P:b===13?v.cores+=P:b===12?v.stone+=P:v.stock[b]=(v.stock[b]??0)+P,h(v,n.items[b].name+" +"+P+(U?"  \u2192 \u0E04\u0E25\u0E31\u0E07":""),"loot")}function m(v,b,P,U){if(!b.hp)return;let O=bu(P,U,b.element);if(!O){h(v,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune",b.x,b.z);return}if(b.contributors.set(v.id,(b.contributors.get(v.id)??0)+Math.min(O,b.hp)),b.hp=Math.max(0,b.hp-O),b.hit=.24,b.target=v.id,h(v,"\u2212"+O,"damage",b.x,b.z),b.hp===0){let D=n.monsters[b.type];b.dead=D.respawn,o.drop(b,i);for(let Z of b.contributors.keys()){let it=r.get(Z);it&&!it.dead&&Vt(it,b)<12&&(e||d.push({kind:"defeat",id:it.id,privateTo:it.id,x:b.x,z:b.z,element:b.element}),u(it,D.xp),it.kills++)}b.contributors.clear()}}function S(v,b,P){v.task=b,v.path=xo(v,P),v.planAt=s+.35,v.dir=null,v.sit=!1}function y(v,b){if(!b||v.dead)return;let{cmd:P,id:U}=b;if(P==="pickup"){let O=o.piles.get(U);if(!o.available(O,v)){p(v),v.running||h(v,O?"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14":"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27");return}if(!Qp(v,O)){(v.task?.cmd!=="pickup"||v.task.id!==U||!v.path.length)&&S(v,b,O);return}p(v),o.piles.delete(U);for(let{item:D,count:Z}of O.items)g(v,D,Z)}else if(P==="collect"){let O=c[U];if(!O||O.time){v.task=null;return}if(Vt(v,O)>1.8)return S(v,b,O);p(v),v.mining=U,v.yaw=Co(v,O),_(v,"cast",O.duration)}else if(P==="lab"){if(Vt(v,le)>2.12)return S(v,b,le);p(v);let O=n.quests[0];if(v.stone<O.goal)return h(v,"\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A "+O.goal+" \u0E01\u0E49\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22");v.stone-=O.goal,v.cleared[0]++,v.research++,_(v,"cast",.8),u(v,O.xp),h(v,"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08  \u2022  +"+O.xp+" XP","loot")}else if(P==="attack"){let O=b.skill??0,D=f[U];if(!D?.hp||v.area){p(v),v.selected=null;return}v.selected=D.id;let Z=O===1?4.2:O===5?5:nm;if(Vt(v,D)>Z||Vn(v)||Hn(v)!==Hn(D)){!v.path.length||s>=v.planAt&&Vt(v.path.at(-1),D)>.85?S(v,b,D):v.task=b;return}if(v.path=[],v.dir=null,v.task=b,!x(v,O)||v.action>0)return;p(v),v.yaw=Co(v,D),w(v,O);let it=bi(v,O,n),j=Xi(v,O,n);if(O)if(_(v,"cast",.62),h(v,"","pulse"),O===1)for(let ct of f)v.running&&!E(v,ct)||Vt(v,ct)<4.4&&Hn(v)===Hn(ct)&&m(v,ct,j,it);else m(v,D,j,it);else{_(v,"attack",.495);let ct=_o(v);Mi[ct]?v.pendingHit={id:D.id,mode:ct,damage:j,element:it}:m(v,D,j,it),D.hp&&!v.running&&Yi(it,D.element)&&(v.auto=D.id)}}}function x(v,b){return v.cd[b]<=.01&&v.energy>=n.skills[b].cost}function w(v,b){v.cd[b]=n.skills[b].cooldown,v.energy-=n.skills[b].cost}function M(v,b,P=!1){if(v.action>0||(P?!Cs.includes(b)||!v.stock[b]||v.itemCD[b]>0:![2,3,4].includes(b)||!x(v,b)))return!1;let U=P?n.items[b].value:Xi(v,b,n);if(b===2||b===17){if(v.hp>=In(v.lv))return!1;let O=Math.min(In(v.lv)-v.hp,U);v.hp+=O,h(v,"+"+Math.ceil(O),"heal")}else if(b===3||b===18){if(v.energy>=Cn(v.lv))return!1;let O=Math.min(Cn(v.lv)-v.energy,U);v.energy+=O,h(v,"+"+Math.ceil(O)+" SP","heal")}else if(b===4){if(v.wardTime>0)return!1;v.ward=U,v.wardTime=30}else{if(v.boostTime>0)return!1;v.boost=U,v.boostTime=60}return P?(v.stock[b]--,v.itemCD[b]=n.items[b].cooldown):(w(v,b),_(v,"cast",.57)),!0}function E(v,b){return v.config.all||v.config.targets.includes(b.type)||v.config.counter&&b.id===v.retaliate&&b.target===v.id}function R(v){let b=v.config;for(let j of To){let{id:ct,at:V}=b.recovery[j],k=j.startsWith("hp")?v.hp/In(v.lv):v.energy/Cn(v.lv);if(ct!==null&&k*100<=V&&M(v,ct,j.endsWith("Item")))return}if(b.pickup){if(v.task?.cmd==="pickup"){if(o.available(o.piles.get(v.task.id),v))return y(v,v.task);p(v)}let j=o.nearest(v);if(j)return y(v,{cmd:"pickup",id:j.id})}let P=bi(v,0,n),U=(j,ct)=>Yi(n.skills[ct].element??P,j.element)>0,O=j=>j?.hp&&E(v,j)&&(b.mode!==1&&U(j,0)||b.mode!==0&&b.active.some(ct=>ct!==null&&U(j,ct))),D=f[v.retaliate],Z=b.counter&&D?.target===v.id&&O(D)?D:f[v.selected];if(!O(Z)){if(s<v.searchAt)return;if(Z=em(v,f.filter(O)),!Z){v.searchAt=s+.5,p(v),v.selected=null;return}}Z.id!==v.selected&&(p(v),v.selected=Z.id);for(let j of["buff","item"]){if(j==="buff"?v.wardTime>0:v.boostTime>0)continue;let ct=Mu(v,j,V=>M(v,V,j==="item"));if(ct){v.cursor[j]=(ct.index+1)%10;return}}let it=b.mode!==0&&Mu(v,"active",j=>x(v,j)&&U(Z,j));if(!it&&(b.mode===1||!U(Z,0))){v.path=[];return}y(v,{cmd:"attack",id:Z.id,skill:it?it.id:0}),it&&v.cd[it.id]>0&&(v.cursor.active=(it.index+1)%10)}function T(v,b){let P=t(),U=b.channel??"area";if(typeof b.text!="string"||!["world","area","party","guild"].includes(U))return;let O=["party","guild"].includes(U),D=O?v[U]:void 0;if(O&&!D)return;let Z=b.text.replace(/[\u0000-\u001f]/g," ").trim().slice(0,100);if(Z){if(U==="world"){if(P<v.worldUntil)return h(v,"\u0E41\u0E0A\u0E17\u0E42\u0E25\u0E01\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.ceil((v.worldUntil-P)/1e3)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35");v.worldUntil=P+3e5}else if(P-(v.chatAt??-1/0)<850)return;v.chatAt=P,d.push({id:v.id,kind:"chat",channel:U,area:v.area,group:D,name:v.name,text:Z})}}function A(v,b){if(!v||!b)return;if(b.cmd==="tablet"){v.tablet=b.open===!0;return}let{cmd:P,id:U}=b;if(P==="say")return T(v,b);if(P==="config"&&b.config&&typeof b.config=="object"){v.config=Ao(b.config,n),v.running&&(p(v),v.selected=null,v.searchAt=0,v.config.mode===1&&!v.config.active.some(O=>O!==null)&&(v.running=!1,h(v,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19")));return}if(P==="tent"&&Number.isInteger(U)&&Rs[U]&&(v.tent=U),P==="withdraw"&&[12,13,...Cs].includes(U)&&v.vault[U]){let O=v.vault[U];U===12?v.stone+=O:U===13?v.cores+=O:v.stock[U]+=O,delete v.vault[U],h(v,"\u0E16\u0E2D\u0E19 "+n.items[U].name+" \xD7 "+O,"loot")}if(!v.dead){if(P==="auto"&&typeof b.on=="boolean"){if(v.area&&b.on)return h(v,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07");if(b.on&&v.config.mode===1&&!v.config.active.some(O=>O!==null))return h(v,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19");p(v),v.running=b.on,v.selected=null,v.searchAt=0;return}if(P==="pickup"&&Number.isSafeInteger(U)&&!v.area)return v.running=!1,v.selected=null,p(v),y(v,{cmd:P,id:U});if(["go","move","sit","home","attack","collect","lab","job"].includes(P)&&(v.running=!1,v.selected=null),v.area&&["attack","collect","lab"].includes(P))return h(v,"\u0E01\u0E25\u0E31\u0E1A\u0E1C\u0E48\u0E32\u0E19\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E17\u0E34\u0E28\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E48\u0E2D\u0E19");if(P==="use"||P==="heal"){M(v,P==="heal"?2:U,b.item===!0)||h(v,"\u0E22\u0E31\u0E07\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2022 \u0E15\u0E23\u0E27\u0E08\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E25\u0E30\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C");return}if(P==="job"&&(U===0||U===1)&&U!==v.job){p(v),v.job=U,U&&!v.issued&&(v.owned.push(14,15,16),v.issued=!0),v.gear=v.gear.filter(O=>Wi(O,U));for(let O of U?[v.owned.includes(15)?15:14,16]:[5,6])v.owned.includes(O)&&v.gear.push(O);v.gear.sort((O,D)=>O-D)}if(P==="discard"&&b.confirm===!0&&Number.isInteger(U)&&(U===12&&v.stone?v.stone--:U===13&&v.cores?v.cores--:Cs.includes(U)&&v.stock[U]?v.stock[U]--:v.owned.includes(U)&&Wi(U,v.job)&&(v.gear=v.gear.filter(O=>O!==U),v.owned=v.owned.filter(O=>O!==U))),P==="gear"&&Wi(U,v.job)&&Number.isInteger(U)&&v.owned.includes(U)&&typeof b.equip=="boolean"){let O=n.items[U].slot;v.gear=v.gear.filter(D=>n.items[D].slot!==O),b.equip&&v.gear.push(U),v.gear.sort((D,Z)=>D-Z)}if(P==="claim"&&(U===1||U===2)){let O=n.quests[U];if(v[O.field]<O.goal)return;v[O.field]-=O.goal,v.cleared[U]++,u(v,O.xp),U===2&&!v.owned.includes(11)&&(v.owned.push(11),h(v,"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01 Aether Ring","loot"))}if(P==="look"){for(let[O,D]of im.entries())Number.isInteger(b[D])&&b[D]>=0&&b[D]<[4,4,3,10,10][O]&&(v[D]=b[D]);Io(b.name)&&(v.name=b.name)}if(P==="up"&&Number.isInteger(U)&&U>=0&&U<n.skills.length&&v.sp>0&&v.ranks[U]<n.skills[U].max_rank&&(v.ranks[U]++,v.sp--,h(v,n.skills[U].name+" Lv. "+v.ranks[U],"loot")),P==="sit"){let O=!v.sit;p(v),v.sit=O,O&&(v.action=0)}if(P==="move"&&Number.isFinite(b.x)&&Number.isFinite(b.z)){p(v);let O=Math.hypot(b.x,b.z);O>.02&&(v.action=0),O>.02&&(v.dir={x:b.x/O,z:b.z/O,run:!!b.run}),v.moveTTL=.55}if(P==="go"&&Number.isFinite(b.x)&&Number.isFinite(b.z)&&(p(v),v.action=0,v.path=xo(v,b)),P==="home"&&(p(v),v.action=0,v.path=xo(v,v.area?ln[1]:{x:0,z:0})),P==="attack"||P==="lab"||P==="collect"){if(P==="collect"&&v.mining===U||U!=null&&(!Number.isInteger(U)||U<0||U>=(P==="collect"?c.length:f.length)))return;let O=[1,5].includes(b.skill)?b.skill:0;if(P==="attack"){if(v.energy<n.skills[O].cost)return h(v,"SP \u0E44\u0E21\u0E48\u0E1E\u0E2D");let D=f[U]??em(v,f);if(!D?.hp)return h(v,"\u0E23\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");p(v),y(v,{cmd:P,id:D.id,skill:O})}else p(v),y(v,{cmd:P,id:U})}}}function L(v){if(i=yu(t()),s+=v,o.step(v),!e)for(let b of c)b.time=Math.max(0,b.time-v);for(let b of r.values()){if(b.dead){b.dead=Math.max(0,b.dead-v),b.dead||Object.assign(b,{x:0,z:0,yaw:.22,hp:In(b.lv),pose:"idle",hit:0,action:0});continue}b.cd=b.cd.map(Z=>Math.max(0,Z-v));for(let Z of Cs)b.itemCD[Z]&&(b.itemCD[Z]=Math.max(0,b.itemCD[Z]-v));b.wardTime=Math.max(0,b.wardTime-v),b.boostTime=Math.max(0,b.boostTime-v),b.wardTime||(b.ward=0),b.boostTime||(b.boost=0),b.energy=Math.min(Cn(b.lv),b.energy+v*(b.sit?6:Vn(b)?3:1.2)),b.selected!==null&&!f[b.selected]?.hp&&(b.selected=null),b.hit=Math.max(0,b.hit-v);let P=b.pendingHit;if(P){if(!b.action||b.pose!=="attack"||_o(b)!==P.mode)b.pendingHit=null;else if(b.time-b.action+v>=b.time*Mi[P.mode]){b.pendingHit=null;let Z=f[P.id];Z.hp&&Vt(b,Z)<=nm&&Hn(b)===Hn(Z)&&m(b,Z,P.damage,P.element)}}if(b.action=b.action<=v+1e-8?0:b.action-v,b.mining!==null){let Z=c[b.mining];Z.time||b.area||Vt(b,Z)>1.8?p(b):b.action||(b.mining=null,Z.time=18,g(b,Z.item,1,!1),u(b,12))}if(b.moveTTL-=v,b.moveTTL<=0&&(b.dir=null),(b.sit||Vn(b))&&(b.hp=Math.min(In(b.lv),b.hp+v*(b.sit?8:2))),b.action>0||(b.running?R(b):b.task&&(b.task.cmd==="attack"||b.task.cmd==="pickup"||!b.path.length||Vt(b,b.path.at(-1))<1.31)?y(b,b.task):b.auto!=null&&y(b,{cmd:"attack",id:b.auto}),b.action>0))continue;let U=b.path[0],O=b.dir,D=!!U||O?.run;if(b.pose=b.sit?"sit":"idle",U||O){let Z=U?Co(b,U):Math.atan2(O.x,O.z),it=v*1.3*(D?4.72:2.54)*(100+Hi(b,"speed",n))/105;if(b.yaw=Z,U&&Vt(b,U)<=it)b.x=U.x,b.z=U.z,b.path.shift();else{let j=U&&Vt(b,U);au(b,Math.sin(Z)*it,Math.cos(Z)*it),U&&Vt(b,U)>=j-1e-6&&(b.path=xo(b,b.path.at(-1)))}!b.running&&!b.task&&Vt(b,ln[b.area])<1.32&&(p(b),b.running=!1,b.selected=null,b.area=1-b.area,b.x=0,b.z=b.area?81:23,h(b,n.maps[b.area].name)),b.walk+=v,b.pose=D?"run":"walk"}}for(let b of f){if(b.dead){if(b.dead=Math.max(0,b.dead-v),!b.dead){let{x:j,z:ct}=ou(a[b.id],n.monsters[b.type].zone,f,c,b);Object.assign(b,{x:j,z:ct,homeX:j,homeZ:ct,hp:b.max,hit:0,target:null,walking:!1,roam:null,pause:1})}continue}b.cool=Math.max(0,b.cool-v),b.hit=Math.max(0,b.hit-v);let P=r.get(b.target),U={x:b.homeX,z:b.homeZ},O=n.monsters[b.type];if((!P||!(j=>!j.area&&!j.dead&&!Vn(j)&&Hn(j)===O.zone&&Vt(j,U)<8.5)(P))&&(P=null,b.target=null),b.walking=!1,P)b.roam=null;else{if(e)continue;if(b.pause-=v,!b.roam&&b.pause<=0){let j=Ro(0,Math.PI*2),ct=Ro(1,3.3),V={x:U.x+Math.sin(j)*ct,z:U.z+Math.cos(j)*ct};!Vn(V)&&Hn(V)===O.zone&&cn(V.x,V.z)?b.roam=V:b.pause=.7}if(!b.roam)continue}let Z=P??b.roam,it=Vt(b,Z);if(it>(P?1.41:.14)){b.yaw=Co(b,Z);let j=Math.min(it,v*(P?1.09+O.zone*.19+b.elite*.31:.72+.07*(b.species%4))),ct=b.x,V=b.z;au(b,Math.sin(b.yaw)*j,Math.cos(b.yaw)*j),(Vn(b)||Hn(b)!==O.zone)&&(b.x=ct,b.z=V),b.walking=Vt(b,Z)<it-1e-4,b.walking||(b.roam=null,b.pause=1)}else if(!P)b.roam=null,b.pause=Ro(1,4);else if(b.cool<=0){b.cool=1.61,b.yaw=Co(b,P);let j=Math.round(O.attack*Np(O,i))+4-Hi(P,"def",n)-P.ward,ct=bu(Math.max(1,j),b.element,bi(P,0,n));if(!ct){h(P,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune");continue}P.hp=Math.max(0,P.hp-ct),P.hit=.245,P.retaliate=b.id,h(P,"\u2212"+ct,"hurt"),P.hp<=0&&(p(P),P.dead=3,P.selected=null,P.pendingHit=null,P.pose="death")}}}function B(){return{sky:i,ground:o.snapshot(),players:[...r.values()].map(dM),enemies:f.map(({contributors:v,homeX:b,homeZ:P,pause:U,roam:O,...D})=>D),nodes:c,events:d.splice(0)}}return{add:l,players:r,enemies:f,nodes:c,events:d,step:L,input:A,snapshot:B}}function*pM(n,t=Tt,e=Date.now()){if(!n.offlineSince||!n.config?.idle)return;let i=Math.min(21600,Math.max(0,Math.floor((e-n.offlineSince)/1e3))),s=n.offlineSince;if(n.offlineSince=0,!i)return;let r=Iu(t,()=>s,!0),o=r.add("idle",n);r.input(o,{cmd:"auto",on:!0});let a=o.kills,c=0,f=0;for(let d=0;o.running&&d<i*4;d++){d%480===479&&(yield),s+=250,r.step(.25);for(let l of r.events)l.kind==="xp"&&(c+=parseInt(l.text)),l.kind==="skillxp"&&(f+=parseInt(l.text));r.events.length=0}return Object.assign(n,Ru(o)),{seconds:i,kills:o.kills-a,xp:c,skill:f}}function rm(...n){let t=pM(...n),e;do e=t.next();while(!e.done);return e.value}var om=n=>"Offline Idle \u2022 "+Math.floor(n.seconds/60)+" \u0E19\u0E32\u0E17\u0E35 \u2022 "+n.kills+" \u0E15\u0E31\u0E27 \u2022 +"+n.xp+" EXP \u2022 +"+n.skill+" Skill EXP";var Ie=(n,t)=>{try{return JSON.parse(localStorage.getItem("reo."+n))??t}catch{return t}},Xn=(n,t)=>{try{localStorage.setItem("reo."+n,JSON.stringify(t))}catch{}};function am(n){let t,e,i,s=Ie("guest",null),r=0,o=0,a=0,c="";try{s=sessionStorage.getItem("reo.tab")||s}catch{}let f=location.protocol==="file:"||location.search.includes("solo"),d,l={state:null,id:null,mode:"connecting",wallet:null,preview:null,send:u,tick:y,enter:h};function h(x){!l.preview||d||l.mode==="reconnecting"||(d=x,l.mode="entering",e?u({cmd:"join",look:d}):m())}function u(x){t?t.input(i,x):e?.readyState===1&&e.send(JSON.stringify(x))}function p(x){if(x.patch){let w=l.state;w.sky=x.sky,x.ground&&(w.ground=x.ground);for(let M of["players","enemies","nodes"])for(let E of x[M]){let R=w[M].findIndex(T=>T.id===E.id);R<0?w[M].push(E):w[M][R]=E}w.players=w.players.filter(M=>x.online.includes(M.id))}else l.state=x;for(let w of x.events)n(w)}function _(){if(!t)return;let x=Ru(i),w=JSON.stringify(x);c!==w&&Xn("solo",x),c=w}function g(){e=null,l.mode="solo",l.preview=sm(Ie("solo",{}))}function m(){t=Iu(),l.id="solo";let x=Ie("solo",{}),w=rm(x);l.wallet=i=t.add(l.id,x),t.input(i,{...d,cmd:"look"}),_(),l.mode="solo",p(t.snapshot()),w&&t.events.push({id:i.id,kind:"loot",x:0,z:0,text:om(w)}),addEventListener("pagehide",()=>{i.config.idle&&(i.offlineSince=Date.now()),_()}),addEventListener("pageshow",()=>{i.offlineSince=0})}function S(){e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/world"),e.onopen=()=>u(l.id||d?{cmd:"join",token:s,look:d}:{cmd:"fitting",token:s}),e.onmessage=({data:x})=>{let w=JSON.parse(x);if(w.preview)l.preview=w.preview,l.mode="online",r=0;else if(w.id){d=void 0,tp(w.catalog),l.wallet=w.wallet,l.id=w.id,l.mode="online",(!s||!Ie("guest",null)||s===w.token&&Ie("guest",null)===s)&&Xn("guest",w.token);try{sessionStorage.setItem("reo.tab",w.token)}catch{}s=w.token,r=0}else p(w)},e.onclose=()=>{if(!l.preview&&!l.id&&++r>=2){g();return}l.mode="reconnecting",o=performance.now()+1500}}function y(x){if(t){for(a+=x;a>=1/60;)t.step(1/60),a-=1/60;p(t.snapshot()),_()}else o&&performance.now()>o&&(o=0,S())}return f?g():S(),l}function cm(n){let t='<svg xmlns="http://www.w3.org/2000/svg" width="38" height="40" viewBox="0 0 38 40"><g stroke-linecap="round" stroke-linejoin="round" stroke="#392f52" stroke-width="1.85" fill="#fffdf2">'+n+"</g></svg>";return'url("data:image/svg+xml,'+encodeURIComponent(t)+'") 7 3, pointer'}var mM=["M13 32C9 28 1 19 4 16Q6 13 12 20L4 6C2 1 8 0 10 4L17 15Q17 10 22 12L24 15Q26 11 30 15L32 18Q36 17 36 23Q35 30 29 34Z","M11 31 3 22Q0 16 5 16L10 20 5 7Q4 2 9 3Q11 3 15 14L14 6Q15 1 19 4L21 15 23 8Q26 4 29 9L28 17Q32 11 35 15L33 25 28 33Z","M12 32 5 24Q0 17 6 15L8 11Q11 6 16 10Q19 5 24 10Q31 8 32 15Q37 17 34 24L28 33Z"],Pu=mM.map(n=>cm('<path d="'+n+'"/><path fill="none" stroke="#9289af" d="m16 21 3 5m2-7 3 5m2-7 3 5"/><rect x="11" y="30" width="20" height="7" rx="3.5" fill="#ffc376"/>')),gM=cm('<path d="M5 2 15 6 30 24 23 29 7 12Z" fill="#9bedff"/><path d="m10 8 14 15" stroke="white"/><path fill="#9369be" d="m24 27 4-3 8 10-4 3Z"/><path fill="#ffca6d" d="m17 28 13-12 4 4-14 12Z"/><circle cx="26" cy="24" r="3" fill="#f07e6b"/>');function lm(n){document.documentElement.style.setProperty("--hand",Pu[0]);let t="";return(e,i)=>{let s=e==="loot"?Pu[[0,1,2,1][Math.floor(i/155)%4]]:e==="enemy"?gM:e==="rotate"?"grabbing":Pu[0];t!==s&&(n.style.cursor=t=s)}}var hm=new Path2D("M0 -1.14 L.34 -.38 1.1 -.33 .55 .19 .69 .94 0 .59 -.69 .94 -.55 .19 -1.1 -.33 -.34 -.38Z"),um=new Path2D("M0 1.36 L-.96 -.96 0 -.58 .96 -.96Z"),xM=cu.map(n=>{let t=new Path2D;for(let[e,i]of n)t.lineTo(e,i);return t}),Lu=new Path2D;for(let n=-37;n<=37;n+=.25)Lu.lineTo(n,_e(n));var Tc=new Path2D(Lu);Tc.lineTo(37,29);Tc.lineTo(-37,29);Tc.closePath();function Ac(n,t,e,i=0,s=!1){let r=n.width,o=n.height,a=n.getContext("2d"),c=e.area?s?r/34:r/27:s?Math.min(r/76,o/88):r/27,f=s?0:e.x,d=s?e.area?88:-13:e.z,l=(u,p,_,g)=>{a.fillStyle=g,a.beginPath(),a.arc(u,p,_,0,Math.PI*2),a.fill()};if(a.setTransform(1,0,0,1,0,0),a.fillStyle="#383150",a.fillRect(0,0,r,o),a.save(),a.translate(r/2,o/2),a.scale(c,c),a.rotate(i),a.translate(-f,-d),e.area){a.fillStyle="#89afb1",a.fillRect(-14,75,28,26),a.fillStyle="#d4bdad",a.fillRect(-2,75,4,26),a.fillRect(-14,86,28,4);for(let[u,p]of go)l(u,p,2.4,"#4a4266"),l(u,p,2,"#eb9a70")}else{a.save(),a.beginPath(),a.rect(yi.left,yi.top,yi.right-yi.left,yi.bottom-yi.top),a.clip(),a.fillStyle="#778294",a.fillRect(-36,-55,72,84),a.fillStyle="#76658c",a.fillRect(-36,-55,72,27),a.fillStyle="#689595",a.fill(Tc),a.fillStyle="#bdfbd331",a.fillRect(-10.4,-6,20.8,14),a.lineJoin="round",a.lineCap="round",a.strokeStyle="#d6c3b7",a.lineWidth=1.18;for(let u of xM)a.stroke(u);a.strokeStyle="#326481",a.lineWidth=2.85,a.stroke(Lu);for(let u of Tn)a.fillStyle="#edd6ac",a.fillRect(u-1.38,_e(u)-2.03,2.76,4.06);for(let[u,p,_]of vi)l(u,p,_*1.19,"#353d626e"),l(u-.18,p-.29,_*.86,"#acc6cc5e");if(l(le.x,le.z,1.71,"#fff8e7"),l(le.x,le.z,1.41,"#db7658"),a.fillStyle="white",a.fillRect(le.x-.94,le.z-.26,1.88,.52),a.fillRect(le.x-.26,le.z-.94,.52,1.88),a.restore(),s){a.font="600 2.48px Fredoka",a.textAlign="center",a.lineWidth=.69,a.strokeStyle="#4b435c",a.fillStyle="#fff5df";for(let[u,p]of[11,-8.2,-30].entries()){let _=Tt.zones[u].name;a.strokeText(_,-7,p),a.fillText(_,-7,p)}}for(let u of t.nodes)u.time||(a.save(),a.translate(u.x,u.z),a.rotate(.785),a.fillStyle="#314364",a.fillRect(-.62,-.62,1.24,1.24),a.fillStyle="#8bfaff",a.fillRect(-.44,-.44,.88,.88),a.restore());for(let u of t.enemies)u.hp&&(u.elite?(a.save(),a.translate(u.x,u.z),a.fillStyle="#ffc554",a.strokeStyle="#553451",a.lineWidth=.32,a.stroke(hm),a.fill(hm),a.restore()):(l(u.x,u.z,.538,"#fff3d9"),l(u.x,u.z,.414,"#d94354")))}let h=ln[e.area];if(l(h.x,h.z,1.35,"#49326c"),l(h.x,h.z,.96,"#83fffd"),s){a.font="600 1.55px Fredoka",a.textAlign="center",a.lineWidth=.37,a.strokeStyle="#302847",a.fillStyle="#e4ffff";let u="\u2726 "+Tt.maps[1-e.area].name;a.strokeText(u,0,h.z-1.7),a.fillText(u,0,h.z-1.7)}for(let u of t.players)e.area===u.area&&e.id!==u.id&&l(u.x,u.z,.58,"white");a.translate(e.x,e.z),a.rotate(-e.yaw),a.strokeStyle="white",a.lineWidth=.35,a.fillStyle="#272644",a.stroke(um),a.fill(um),a.restore()}function Zi(n){let t=Wn[n];return t?`<span class="elementTag" style="--element:${t.color}">${t.name}</span>`:""}var _M=["orbit-shell","halo-relay","echo-visor","thermal-collar","pioneer-vest","pulse-reader","prism-cell","drift-cargo","trek-boots","link-gloves","field-band","aether-ring","rare-earth-stone","elite-core","shard-knife","dusk-saber","orbit-guard"],vM=["1.25% 2%","49.75% 2%","98.2% 2%",".75% 99.4%","49.25% 98.65%","99.65% 97.7%"];function fm(n){return`<span class="fieldIcon gear-art" style="background-position:${vM[n]}"></span>`}function Ec(n){return n>=3?fm(n):`<img class="tablet-icon" src="public/tablet-${["star-punch","nova-pulse","regen"][n]}.png" alt="" draggable="false">`}function Ar(n){return n>=17?fm(n-17):`<img class="gear-art" src="./public/item-${_M[n]}.png" alt="" draggable="false">`}function Er(n){let t=n?"r":"l";return`<svg viewBox="0 0 250 480" style="overflow:visible" class="grip ${n?"east":"west"}" aria-hidden="true">
   <defs>
   <linearGradient id="sleeve${t}" x1="0" x2="1" y1="0" y2=".4"><stop stop-color="#b8a4bd"/><stop offset=".54" stop-color="#f0ded1"/><stop offset="1" stop-color="#a799aa"/></linearGradient>
   <radialGradient id="finger${t}" cx=".35" cy=".12" r=".98"><stop stop-color="#9d84af"/><stop offset=".52" stop-color="#675577"/><stop offset="1" stop-color="#342942"/></radialGradient>
   <linearGradient id="strap${t}"><stop stop-color="#bf7440"/><stop offset=".47" stop-color="#ffd070"/><stop offset="1" stop-color="#bc7046"/></linearGradient>
   </defs>
   <path fill="url(#finger${t})" d="M28 310C81 197 103 170 141 148Q147 98 170 78Q183 67 198 81Q217 97 205 119C171 180 183 221 140 249L89 347Z"/>
   <path fill="url(#finger${t})" d="M70 262C91 191 122 164 155 144Q174 119 183 114C202 100 220 104 226 124C234 154 207 191 176 222L126 297Z"/>
   <path fill="none" stroke="#bba7cc" stroke-opacity=".45" stroke-width="2" d="M181 140Q211 139 220 156"/>
   <g transform="rotate(32 102 252)">
   <rect x="28" y="223" width="151" height="69" rx="24" fill="url(#strap${t})"/>
   <rect x="28" y="236" width="104" height="48" rx="17" fill="#594663"/>
   <rect x="43" y="246" width="68" height="13" rx="6" fill="#8fefef"/>
   <rect x="4" y="274" width="196" height="1450" rx="56" fill="url(#sleeve${t})"/>
   <rect x="8" y="271" width="189" height="48" rx="20" fill="url(#sleeve${t})" stroke="#997e86" stroke-width="2"/>
   <rect x="8" y="357" width="189" height="94" rx="21" fill="url(#finger${t})"/>
   </g>
  </svg>`}var Ue=n=>document.getElementById(n),yM=["1234567890","QWERTYUIOP[","ASDFGHJKL;'"],MM=n=>({"[":"BracketLeft",";":"Semicolon","'":"Quote"})[n]??(/\d/.test(n)?"Digit":"Key")+n,Cr=n=>n>=17?Ar(n):Ec(n),Rr=n=>(n>=17?Tt.items:Tt.skills)[n].name;function pm(n,t,e){let i=Ie("bindings",{1:1,2:2,3:0,4:5,5:3,6:4,7:17,8:18,9:19}),s=Ie("rows",1),r=Ue("keys"),o=Ue("assign"),a=new Map;function c(u){let p=i[u],_=n();return p==null||!_?!1:(p>=17||["hp","sp","buff"].includes(Tt.skills[p].role)?t({cmd:"use",id:p,item:p>=17}):t({cmd:"attack",id:_.selected??void 0,skill:p}),!0)}function f(u){o.hidden=!1,o.replaceChildren();let p=document.createElement("strong");p.textContent="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07 \u2022 "+u,o.append(p);for(let _ of[...Tt.skills.map(g=>g.id),...Cs,null]){let g=document.createElement("button");_!==null&&(g.innerHTML=Cr(_)),g.append(_===null?"\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07":Rr(_)),g.onclick=()=>{i[u]=_,Xn("bindings",i),o.hidden=!0,d()},o.append(g)}}function d(){r.replaceChildren(),a.clear();for(let p of yM.slice(0,s).reverse())for(let _ of p){let g=i[_],m=document.createElement("button");m.className="slot",m.dataset.key=_,m.title=g==null?"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 "+_:Rr(g)+" \u2022 "+_+" \u2022 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19",m.setAttribute("aria-label",m.title),m.innerHTML="<kbd>"+_+"</kbd>"+(g==null?"\uFF0B":Cr(g))+'<span class="cool"></span><small></small>',m.onclick=()=>{c(_)||f(_)},m.oncontextmenu=S=>{S.preventDefault(),f(_)},a.set(MM(_),m),r.append(m)}let u=document.createElement("button");u.id="rows",u.innerHTML="TAB<br>"+(s===3?"ALL":s+"/3"),u.onclick=()=>{s=s%3+1,Xn("rows",s),d()},r.append(u),document.documentElement.style.setProperty("--rows",s)}d(),addEventListener("pointerdown",u=>{o.contains(u.target)||(o.hidden=!0)}),Ue("autoPrefs").onclick=e,Ue("auto").onclick=()=>t({cmd:"auto",on:!n().running});function l(u){Ue("auto").setAttribute("aria-pressed",u.running);for(let p of a.values()){let _=i[p.dataset.key];if(_==null)continue;let g=_>=17?u.itemCD[_]:u.cd[_],m=g>.02?String(Math.ceil(g)):"",S=p.querySelector(".cool");S.textContent!==m&&(S.textContent=m),p.classList.toggle("empty",_>=17?!u.stock[_]:u.energy<Tt.skills[_].cost),_>=17&&(p.lastElementChild.textContent=u.stock[_])}}function h(u){let p=a.get(u.code);return!p||i[p.dataset.key]==null?!1:(u.repeat||p.click(),!0)}return{update:l,press:h}}var dm={world:"\u0E42\u0E25\u0E01",area:"\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48",party:"\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49",guild:"\u0E01\u0E34\u0E25",log:"\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19"},Cc={announcement:"\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28",system:"\u0E23\u0E30\u0E1A\u0E1A",gm:"GM"};function mm(n,t,e){let i=[],s=Ue("messages"),r=Ue("chatBox"),o=Ue("message"),a="area",c="";function f(){s.replaceChildren();for(let u of i){if(!Cc[u.channel]&&u.channel!==a||u.channel==="area"&&u.area!==t()?.area)continue;let p=document.createElement("div"),_=document.createElement("b");_.textContent=Cc[u.channel]??u.name??"",p.append(_,(_.textContent?"  ":"")+u.text),p.className=u.channel,s.append(p)}s.childElementCount||(s.textContent=a==="log"?"EXP \u0E41\u0E25\u0E30\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E17\u0E35\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E30\u0E41\u0E2A\u0E14\u0E07\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48":n.mode==="solo"?"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21"),s.scrollTop=s.scrollHeight}function d(){let u=t();if(!u)return;let p=Object.keys(dm).filter(_=>!["party","guild"].includes(_)||u[_]);p.includes(a)||(a="area"),Ue("channels").replaceChildren();for(let _ of p){let g=document.createElement("button");g.textContent=dm[_],g.dataset.channel=_,g.setAttribute("aria-pressed",_===a),g.onclick=()=>{a=_,d(),a!=="log"&&o.focus()},Ue("channels").append(g)}Ue("sendChat").hidden=a==="log",f(),l()}function l(){if(r.hidden||!t())return;let u=t(),p=[u.party,u.guild,u.area].join(":");if(c!==p){c=p,d();return}let _=a==="world"?Math.max(0,Math.ceil((u.worldUntil-Date.now())/1e3)):0;o.disabled=Ue("sendChat").lastElementChild.disabled=!!_,o.placeholder=_?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.floor(_/60)+":"+String(_%60).padStart(2,"0"):a==="world"?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01 \u2022 \u0E17\u0E38\u0E01 5 \u0E19\u0E32\u0E17\u0E35":"\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u2026"}Ue("chat").onclick=()=>{r.hidden=!r.hidden,Ue("chat").setAttribute("aria-expanded",!r.hidden),Ue("chat").classList.remove("unread"),r.hidden?o.blur():(dispatchEvent(new Event("stopmovement")),d(),a!=="log"&&o.focus())},o.onkeydown=u=>{u.key==="Escape"&&Ue("chat").click(),u.stopPropagation()},Ue("sendChat").onsubmit=u=>{u.preventDefault();let p=o.value.trim();p&&n.send({cmd:"say",channel:a,text:p}),o.value=""};function h(u){u.kind!=="chat"&&(u={channel:u.kind==="info"?"system":"log",text:u.text}),i.push(u),i.length>240&&i.shift(),r.hidden&&u.channel!=="log"&&Ue("chat").classList.add("unread"),Cc[u.channel]&&u.kind==="chat"&&e(Cc[u.channel]+" \u2022 "+u.text),r.hidden||f()}return{line:h,update:l}}var Rc=n=>document.getElementById(n),Ir=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Ic=(n,t,e)=>`<button class="toggle" data-toggle="${n}" aria-pressed="${e}">${t}<b>${e?"ON":"OFF"}</b></button>`,bM=(n,t)=>`<button class="pick" data-pick="${n}">${t==null?"\uFF0B \u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19":Cr(t)+Ir(Rr(t))}</button>`;function gm(n,t,e,i,s){let r=n?["\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C","\u0E02\u0E2D\u0E07\u0E15\u0E01\u0E41\u0E15\u0E48\u0E07","\u0E2D\u0E31\u0E1B\u0E40\u0E01\u0E23\u0E14"]:["Basic Setup","Monster Target","Recovery","VIP"],o=n?"My Tent":"Auto Setting",a=Ao(e().config);i("tablet",o,`
    ${Er(!1)}${Er(!0)}
    <div class="case"><div class="screen app">
      <header><h2>${ve(n?"sit":"settings")}${o}</h2>
      <nav>${r.map((w,M)=>`<button data-page="${M}">${w}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${ve("close")}</button></header>
      <section id="appPage"></section>
      <section id="register" hidden></section>
    </div></div>`),Rc("panel").dataset.theme=Ie("tabletTheme",0),Rc("sleep").onclick=s,t.send({cmd:"tablet",open:!0});let c=0,f=e().tent,d=Rc("appPage"),l=Rc("register"),h=()=>{t.send({cmd:"config",config:a}),y()};function u(w){let[M,E]=w.split("-"),R=yc(M);l.hidden=!1,l.innerHTML=`<div><div class="row"><h3>\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19</h3><button aria-label="\u0E1B\u0E34\u0E14">${ve("close")}</button></div>
      ${R.map(T=>`<button class="pick" data-id="${T}">${Cr(T)}${Ir(Rr(T))}${T>=17?" \xD7 "+e().stock[T]:""}</button>`).join("")}
      <button class="sub" data-id="">\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07</button></div>`,l.onclick=T=>{let A=T.target.closest("button");if(!A&&T.target!==l||(l.hidden=!0,!A?.hasAttribute("data-id")))return;let L=A.dataset.id===""?null:+A.dataset.id;E===void 0?a.recovery[M].id=L:a[M][+E]=L,h()}}function p(){return c?`<div class="preview"><h3>${r[c]}</h3><p>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 \u2022 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</p>
      <div class="row">${(c===1?["\u0E42\u0E04\u0E21\u0E44\u0E1F","\u0E1E\u0E23\u0E21","\u0E18\u0E07\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E35\u0E21"]:["\u0E40\u0E15\u0E35\u0E22\u0E07\u0E1E\u0E31\u0E01","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1C\u0E25\u0E34\u0E15 SP","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07"]).map(w=>'<button disabled class="sub">'+w+"</button>").join("")}</div></div>`:`<div class="preview"><div class="tentView" style="--fabric:${f?Rs[f]:"#ffe3be"}">${ve("sit")}</div>
      <h3>\u0E2A\u0E35\u0E1C\u0E49\u0E32\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C</h3><p>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2A\u0E35\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <div class="colors">${Rs.map((w,M)=>`<button data-color="${M}" aria-label="\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C ${M+1}" style="background:${M?w:"#ffe3be"}" aria-pressed="${f===M}"></button>`).join("")}</div></div>`}function _(){let w=(M,E)=>`<section><h3>${E}</h3><div class="registerRow">${a[M].map((R,T)=>`<button class="slot" data-pick="${M}-${T}" title="${R===null?E+" "+(T+1):Ir(Rr(R))}"><kbd>${T+1}</kbd>${R===null?"\uFF0B":Cr(R)}</button>`).join("")}</div></section>`;return`<div class="row"><h3>\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E01\u0E32\u0E23\u0E15\u0E48\u0E2D\u0E2A\u0E39\u0E49</h3><button class="main" id="mode">${Up[a.mode]} \u21BB</button></div>
    ${Ic("pickup","\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34",a.pickup)}
    ${w("active","Active Skills")}${w("buff","Buff Skills")}${w("item","Item Buff")}
    <p>\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 \u0E27\u0E19\u0E08\u0E32\u0E01\u0E0B\u0E49\u0E32\u0E22\u0E44\u0E1B\u0E02\u0E27\u0E32 \u0E02\u0E49\u0E32\u0E21\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E15\u0E34\u0E14\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C \u0E41\u0E25\u0E30\u0E15\u0E48\u0E2D\u0E1A\u0E31\u0E1F\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32</p>`}function g(){let w=new Set(t.state.enemies.map(E=>E.type)),M=e().area?[]:Tt.monsters.filter(E=>w.has(E.id));return`<div class="choices">${["\u0E2A\u0E39\u0E49\u0E21\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E43\u0E19\u0E41\u0E21\u0E1E","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E21\u0E2D\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E39\u0E49"].map((E,R)=>`<button data-all="${1-R}" aria-pressed="${a.all===!R}">${E}</button>`).join("")}</div>
      ${Ic("counter","\u0E2A\u0E39\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E14\u0E19\u0E15\u0E35",a.counter)}
      <h3>${Ir(Tt.maps[e().area].name)}</h3>
      <div class="mobList">${M.map(E=>`<button data-type="${E.id}" aria-pressed="${a.all||a.targets.includes(E.id)}"><span>${E.elite?"\u2605 ":""}${Ir(E.name)} <small>Lv. ${E.level} ${E.nocturnal?"\u263E":"\u2600"}</small></span>${Zi(E.element)}</button>`).join("")||"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07"}</div>`}function m(){return To.map((w,M)=>{let{id:E,at:R}=a.recovery[w];return`${M%2?"":"<h3>"+(M?"SP":"HP")+"</h3>"}<div class="recover"><b>${M%2?"\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":"\u0E2A\u0E01\u0E34\u0E25"}</b>${bM(w,E)}
      <input type="range" data-at="${w}" min="1" max="100" value="${R}" aria-label="${w}"><output>\u2264 ${R}%</output></div>`}).join("")}function S(){let w=Object.entries(e().vault);return`${Ic("idle","Offline Idle",a.idle)}
      <p>\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22 \u0E04\u0E33\u0E19\u0E27\u0E13\u0E1C\u0E25 Auto \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 6 \u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21</p>
      ${Ic("storage","Auto storage",a.storage)}
      <p>\u0E2A\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E02\u0E49\u0E32\u0E04\u0E25\u0E31\u0E07 \u0E2B\u0E32\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E43\u0E2B\u0E49 Auto \u0E40\u0E14\u0E34\u0E19\u0E40\u0E01\u0E47\u0E1A \u0E43\u0E2B\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E43\u0E19 Basic Setup</p>
      <h3>\u0E04\u0E25\u0E31\u0E07\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25</h3><div class="mobList">${w.map(([M,E])=>`<button data-withdraw="${M}">\u0E16\u0E2D\u0E19 ${Ir(Tt.items[M].name)} \xD7 ${E}</button>`).join("")||"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21"}</div>`}function y(){document.querySelectorAll("[data-page]").forEach(w=>w.setAttribute("aria-pressed",+w.dataset.page===c)),d.innerHTML=n?p():[_,g,m,S][c]()}for(let w of document.querySelectorAll("[data-page]"))w.onclick=()=>{c=+w.dataset.page,d.scrollTop=0,y()};d.onclick=w=>{let M=w.target.closest("button");if(!M)return;let E=M.dataset;if(E.color!==void 0){f=+E.color,t.send({cmd:"tent",id:f}),y();return}if(E.withdraw!==void 0){t.send({cmd:"withdraw",id:+E.withdraw}),M.disabled=!0;return}if(E.pick)return u(E.pick);if(E.toggle)a[E.toggle]=!a[E.toggle];else if(E.all!==void 0)a.all=!!+E.all;else if(E.type!==void 0){let R=+E.type;a.all?(a.all=!1,a.targets=[R]):a.targets.includes(R)?a.targets=a.targets.filter(T=>T!==R):a.targets.push(R)}else if(M.id==="mode")a.mode=(a.mode+1)%3;else return;h()},d.oninput=w=>{if(!w.target.dataset.at)return;let M=+w.target.value;a.recovery[w.target.dataset.at].at=M,w.target.nextElementSibling.textContent="\u2264 "+M+"%"},d.onchange=()=>t.send({cmd:"config",config:a}),y();let x=JSON.stringify(e().vault);return()=>{if(c!==3)return;let w=JSON.stringify(e().vault);w!==x&&(x=w,y())}}var Qe=n=>document.getElementById(n),Si=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),SM=["\u0E42\u0E14\u0E21\u0E43\u0E2A\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2D\u0E2D\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E02\u0E15\u0E2A\u0E1B\u0E2D\u0E23\u0E4C","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07 Nova Pulse","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E02\u0E49\u0E32\u0E21\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1A\u0E38\u0E41\u0E1C\u0E48\u0E19\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27\u0E25\u0E39\u0E01\u0E40\u0E23\u0E37\u0E2D \u0E0A\u0E48\u0E27\u0E22\u0E02\u0E22\u0E32\u0E22\u0E1E\u0E25\u0E31\u0E07 Nova Pulse","\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E1C\u0E25\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E23\u0E30\u0E1A\u0E1A\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 Regen","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E19\u0E31\u0E1A\u0E40\u0E02\u0E48\u0E32\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E44\u0E01\u0E25","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E43\u0E19\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E27\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1B\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E14\u0E38\u0E25\u0E01\u0E32\u0E23\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39\u0E14\u0E49\u0E27\u0E22 Regen","\u0E2A\u0E48\u0E07 Elite Core \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 Quests \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19","\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E25\u0E38\u0E48\u0E21\u0E1C\u0E25\u0E36\u0E01\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E19\u0E33\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E32\u0E23\u0E01\u0E33\u0E08\u0E31\u0E14 Elite \u0E43\u0E0A\u0E49\u0E2A\u0E48\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Dusk Saber \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Shard Knife \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E27\u0E21\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E21\u0E35\u0E14\u0E2B\u0E23\u0E37\u0E2D\u0E14\u0E32\u0E1A\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07\u0E41\u0E1A\u0E1A"],wM=["\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E02\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","Gears","\u0E02\u0E22\u0E30","\u0E02\u0E2D\u0E07\u0E40\u0E04\u0E27\u0E2A"],xm=["\u0E0A\u0E37\u0E48\u0E2D","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E23\u0E32\u0E04\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E23\u0E4C"],TM=[120,230,170,80,140,180,135,75,125,115,190,950,20,450,340,550,290],AM=[1,2,2,1,1,2,2,1,2,1,2,4,1,3,2,3,2],Du=n=>Tt.items[n].price??TM[n]??0,Uu=n=>Tt.items[n].rarity??AM[n]??1,_m=n=>n.slot?2:{usable:1,junk:3,quest:4}[n.category]??4;function vm(n,t,e){let i=null,s=!1,r,o=0,a=0,c="",f=0,d=m=>m>=17?n().stock[m]:m===12?n().stone:m===13?n().cores:Number(n().owned.includes(m)),l=m=>Ar(m);function h(){let m=n();Qe("mounts").innerHTML=Gi.map((S,y)=>{let x=m.gear.find(R=>Tt.items[R].slot===S),w=x!==void 0,M=S+" \xB7 "+(w?Tt.items[x].name:"\u0E27\u0E48\u0E32\u0E07"),E=x??(m.job&&y===5?15:m.job&&y===6?16:y);return`<button class="mount ${w?"on":""}" data-slot="${y}" ${w?'data-item="'+x+'"':""} title="${Si(M)}" aria-label="${Si(M)}">${l(E)}</button>`}).join(""),document.querySelectorAll(".mount").forEach(S=>S.onclick=()=>{let y=+S.dataset.slot,x=S.dataset.item??m.owned.find(w=>Wi(w,m.job)&&Tt.items[w].slot===Gi[y])??(m.job&&y===5?15:m.job&&y===6?16:y);u(Number(x))})}function u(m){Date.now()<o||(i=m,s=!1,_())}function p(){i=null,s=!1}function _(){let m=n(),S=Qe("pageContent"),y=i;if(y!==null){let x=Tt.items[y],w=m.gear.includes(y),M=d(y),E=m.gear.find(L=>Tt.items[L].slot===x.slot&&L!==y),R=!M&&x.slot&&y!==11,T=x.slot?uc[x.stat]+" +"+x.value:"\xD7 "+M,A=y>=17?"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E":y>=14?"Vanguard":y===5||y===6?"Beginner":"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E";S.innerHTML=`<button class="return" id="inventoryBack">${ve("back")} \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32</button>
      <article class="item-info"><div class="item-figure" ${M?'data-item="'+y+'"':""}>${l(y)}</div>
      <div><small>${x.slot||(y>=17?"Consumable":"Quest item")} \xB7 ${A}</small><h3>${Si(x.name)}</h3>
      <b>${T}</b> ${Zi(x.element)}<p>${Si(x.description)}</p><small>${Du(y)} Scandium \xB7 ${["","Common","Uncommon","Rare","Epic"][Uu(y)]}</small></div></article>
      <p class="description">${Si(SM[y]||x.description)}${E!==void 0?" \xB7 \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E08\u0E30\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48 "+Si(Tt.items[E].name):""}</p>
      ${s?`<div role="alertdialog" aria-label="\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E17\u0E34\u0E49\u0E07" class="discard-box"><b>\u0E17\u0E34\u0E49\u0E07 ${Si(x.name)} 1 \u0E0A\u0E34\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48</b>
      <p>\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E08\u0E30\u0E16\u0E39\u0E01\u0E25\u0E1A\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E41\u0E25\u0E30\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32 \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</p><div class="row"><button class="sub" id="keep">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button class="main hot" id="discard">\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E17\u0E34\u0E49\u0E07</button></div></div>`:`<div class="row info-actions">${M?'<button id="askDrop" class="sub">\u0E17\u0E34\u0E49\u0E07\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21</button>':""}
      <button class="main" id="equip" ${R?"disabled":""}>${M&&y>=17?"\u0E43\u0E0A\u0E49\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":R?"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32":!M||!x.slot?"\u0E14\u0E39\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08":w?"\u0E16\u0E2D\u0E14\u0E2D\u0E2D\u0E01":"\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"}</button></div>`}`,Qe("inventoryBack").onclick=()=>{p(),_()},s?(Qe("keep").onclick=()=>{s=!1,_()},Qe("discard").onclick=()=>{t({cmd:"discard",id:y,confirm:!0}),p(),_()},Qe("keep").focus()):(Qe("askDrop")&&(Qe("askDrop").onclick=()=>{s=!0,_()}),Qe("equip").onclick=()=>M&&y>=17?t({cmd:"use",id:y,item:!0}):M&&x.slot?t({cmd:"gear",id:y,equip:!w}):e(2))}else{let x=(T,A)=>Tt.items[T].name.localeCompare(Tt.items[A].name),w=T=>_m(Tt.items[T])*100+Gi.indexOf(Tt.items[T].slot),M=[x,(T,A)=>w(T)-w(A),(T,A)=>Du(A)-Du(T),(T,A)=>Uu(A)-Uu(T)],E=[...m.owned.filter(T=>Wi(T,m.job)),12,13,17,18,19].filter(T=>{let A=Tt.items[T];return d(T)&&(!a||_m(A)===a)&&(a!==2||!c||A.slot===c)}).sort((T,A)=>M[f](T,A)||x(T,A)),R=T=>{let A=Tt.items[T],L=m.gear.includes(T);return`<button class="stored ${L?"equipped":""}" data-item="${T}" data-gear="${T}" title="${Si(A.name)}" aria-label="${Si(A.name)}${L?" \u0E2A\u0E27\u0E21\u0E2D\u0E22\u0E39\u0E48":""}">${l(T)}${A.slot?"":"<b>\xD7 "+d(T)+"</b>"}</button>`};S.innerHTML=`<div class="filters">${wM.map((T,A)=>`<button data-filter="${A}" aria-pressed="${a===A}">${T}</button>`).join("")}</div>
        <div class="sortRow">${a===2?`<select id="gearSlot" aria-label="\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"><option value="">\u0E17\u0E38\u0E01\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07</option>${Gi.map(T=>`<option ${c===T?"selected":""}>${T}</option>`).join("")}</select>`:`<small>${E.length} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</small>`}
        <button id="sortBag">\u0E40\u0E23\u0E35\u0E22\u0E07\u0E15\u0E32\u0E21${xm[f]}</button></div>
        ${E.length?`<div class="pack">${E.map(R).join("")}</div>`:'<p class="emptyBag">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E43\u0E19\u0E2B\u0E21\u0E27\u0E14\u0E19\u0E35\u0E49</p>'}
        <p>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \xB7 \u0E25\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48</p>`,S.querySelectorAll("[data-item]").forEach(T=>T.onclick=()=>u(+T.dataset.item)),S.querySelectorAll("[data-filter]").forEach(T=>T.onclick=()=>{a=+T.dataset.filter,c="",_()}),Qe("gearSlot")&&(Qe("gearSlot").onchange=T=>{c=T.target.value,_()}),Qe("sortBag").onclick=()=>{f=(f+1)%xm.length,_()}}Qe("readout").scrollTop=0}function g(){let m=Qe("body");r=null,a=0,c="";let S=Qe("readout");S.addEventListener("click",x=>{Date.now()<o&&x.stopImmediatePropagation()},!0),m.onpointerdown=x=>{if(r||x.button!==0||x.target.closest("select"))return;o=0;let w=x.target.closest("[data-item]"),M=S.contains(x.target);if(!M&&!w)return;let E=w&&!s&&d(+w.dataset.item)?+w.dataset.item:null;x.target.setPointerCapture(x.pointerId),r={x:x.clientX,y:x.clientY,id:E,from:!!w?.hasAttribute("data-slot"),pid:x.pointerId,scroll:M,top:S.scrollTop,el:w}};let y=x=>{if(!r||x.pointerId!==r.pid)return;let w=r;if(r=null,!w.ghost&&!w.panning||(o=Date.now()+210,w.panning)||(w.ghost.remove(),m.classList.remove("dragging"),m.querySelectorAll(".valid,.over").forEach(E=>E.classList.remove("valid","over")),x.type!=="pointerup"))return;let M=document.elementFromPoint(x.clientX,x.clientY);if(M?.closest(".bio")){let E=M.closest("[data-slot]")?.dataset.slot;Tt.items[w.id].slot&&(E===void 0||Gi[E]===Tt.items[w.id].slot)&&t({cmd:"gear",id:w.id,equip:!0})}else w.from&&M?.closest("#readout")&&t({cmd:"gear",id:w.id,equip:!1})};m.onpointermove=x=>{if(!r||x.pointerId!==r.pid)return;if(!r.ghost){if(!r.panning&&Math.hypot(x.clientX-r.x,x.clientY-r.y)<8)return;if(r.scroll&&(r.panning||r.id===null||S.scrollHeight>S.clientHeight&&Math.abs(x.clientY-r.y)>Math.abs(x.clientX-r.x))){r.panning=!0,S.setPointerCapture(x.pointerId),S.scrollTop=r.top+r.y-x.clientY;return}if(r.id===null)return;r.el.setPointerCapture(x.pointerId);let M=r.ghost=document.createElement("div");M.className="held-item",M.innerHTML=l(r.id),m.append(M),m.classList.add("dragging"),m.querySelector('[data-slot="'+Gi.indexOf(Tt.items[r.id].slot)+'"]')?.classList.add("valid")}let w=m.getBoundingClientRect();r.ghost.style.transform="translate("+(x.clientX-w.left-31)+"px,"+(x.clientY-w.top-31)+"px)"},m.onpointercancel=m.onpointerup=y,m.onlostpointercapture=x=>{x.buttons||y(x)}}return{render:_,reset:p,ring:h,bind:g}}var be=n=>document.getElementById(n),EM=["Inventory","Stats","Quests","Skills"],CM=["Inventory","Stats","Research log","Skills"],ym=n=>`<img class="tablet-icon" src="public/tablet-${n}.png" alt="" draggable="false">`,Pc=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function RM(){let n=["wind","water","fire","earth","spirit","holy","dark","neutral"],t=n.map(i=>`<th scope="col"><span>${Wn[i].name}</span></th>`).join(""),e=n.map(i=>{let s=n.map(r=>{let o=Yi(i,r);return`<td data-factor="${o}">${o===1?"\u2013":o===.5?"\xBD":"\xD7"+o}</td>`});return`<tr><th scope="row">${Zi(i)}</th>${s.join("")}</tr>`});return`<table><thead><tr><th>\u0E42\u0E08\u0E21\u0E15\u0E35 \u2193</th>${t}</tr></thead><tbody>${e.join("")}</tbody></table>`}function Mm({view:n,client:t,self:e,close:i,navigate:s}){let r=n.options,o=t.send,a=0,c,f=!1,d=vm(e,o,g),l=()=>{let w=e();be("career").textContent=xr[w.job],be("owner").textContent=w.name,be("level").textContent="Lv. "+w.lv;for(let M of["scandium","yttrium"])be(M).textContent=(t.wallet?.[M]??0).toLocaleString("en-US");be("mana")&&(be("mana").textContent=Math.floor(w.energy)+" / "+Cn(w.lv)),be("life")&&(be("life").textContent=Math.ceil(w.hp)+" / "+In(w.lv))};function h(w){let M=e(),E=t.state.enemies.filter(A=>A.hp&&!!A.elite==(w===2)),R=M.lv+(w===2?3:0),T=A=>Math.max(0,A.level-R)*120+Math.hypot(A.x-M.x,A.z-M.z);return E.sort((A,L)=>T(A)-T(L))[0]}function u(){let w=e();be("pageContent").innerHTML=`<div class="taskList">${Tt.quests.map(M=>{let E=w[M.field],R=E>=M.goal,T=M.id&&!R?h(M.id):null,A=T?" \xB7 "+Pc(Tt.monsters[T.type].name)+" Lv. "+T.level:"";return`<div class="record"><div class="row"><b>${Pc(M.name)}</b><strong>+${M.xp} XP</strong></div>
       <p>${Pc(M.objective)} \xB7 ${Math.min(E,M.goal)} / ${M.goal}${A}</p>
       <div class="row"><div class="meter"><i style="width:${Math.min(E/M.goal,1)*100}%"></i></div>
       <button class="main ${R?"hot":""}" ${M.id===0?'id="navigate"':""} data-job="${M.id}">${M.id===0?R?"\u0E44\u0E1B\u0E2A\u0E48\u0E07\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19":"\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19":R?"\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25":T?M.id===2?"\u0E04\u0E49\u0E19\u0E2B\u0E32 Elite":"\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22":"\u0E23\u0E2D\u0E40\u0E01\u0E34\u0E14\u0E43\u0E2B\u0E21\u0E48"}</button></div></div>`}).join("")}</div><p>\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27 ${w.research} \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E2A\u0E48\u0E07 Elite Core \u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A Aether Ring</p>`,be("navigate").onclick=s;for(let M of[1,2])document.querySelector('[data-job="'+M+'"]').onclick=()=>{let E=e(),R=Tt.quests[M];if(E[R.field]>=R.goal)o({cmd:"claim",id:M});else{let T=h(M);if(!T){S();return}o({cmd:"attack",id:T.id}),i()}}}function p(){let w=e();be("pageContent").innerHTML=`<div class="row"><b>\u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${w.sp} \u0E41\u0E15\u0E49\u0E21</strong></div>
      <div class="taskList">${Tt.skills.map(M=>`<div class="line">
       <div class="ability ability${M.id}">${Ec(M.id)}</div><div><b>${Pc(M.name)} \xB7 Lv. ${w.ranks[M.id]} / ${M.max_rank}</b> ${M.id===0||M.role==="active"?Zi(bi(w,M.id)):""}
        <p>${["\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E1E\u0E25\u0E31\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E1F\u0E37\u0E49\u0E19 HP","\u0E1F\u0E37\u0E49\u0E19 SP","DEF 30 \u0E27\u0E34 +","\u0E42\u0E08\u0E21\u0E15\u0E35\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25"][M.id]} ${Xi(w,M.id)} \xB7 ${M.cost} SP \xB7 ${M.cooldown} \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</p></div>
       <button class="main upgrade" ${w.sp<1||w.ranks[M.id]>=M.max_rank?"disabled":""}>${w.ranks[M.id]>=M.max_rank?"MAX":"+1"}</button></div>`).join("")}</div>
      <p>\u0E40\u0E21\u0E37\u0E48\u0E2D Base Level \u0E2B\u0E23\u0E37\u0E2D Skill Level \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21 \u0E2D\u0E31\u0E1B\u0E2A\u0E01\u0E34\u0E25\u0E44\u0E14\u0E49\u0E08\u0E19\u0E16\u0E36\u0E07\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14</p>`,document.querySelectorAll(".upgrade").forEach((M,E)=>M.onclick=()=>{o({cmd:"up",id:E}),M.disabled=!0})}function _(){let w=e(),M=ep(w),E=(R,T)=>`<div class="line"><span>${R}</span><b>${T}</b></div>`;be("pageContent").innerHTML=`<details id="elementChart" ${f?"open":""}>
      <summary><span>\u0E18\u0E32\u0E15\u0E38\u0E2D\u0E32\u0E27\u0E38\u0E18 ${Zi(bi(w))}</span><span>\u0E15\u0E32\u0E23\u0E32\u0E07\u0E18\u0E32\u0E15\u0E38</span></summary>
      <p>\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E18\u0E32\u0E15\u0E38\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19 \u0E2A\u0E01\u0E34\u0E25\u0E42\u0E08\u0E21\u0E15\u0E35\u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E2A\u0E01\u0E34\u0E25\u0E40\u0E2D\u0E07</p>
      ${RM()}
      <p>\u0E41\u0E16\u0E27\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E42\u0E08\u0E21\u0E15\u0E35 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A \xB7 \xD72 \u0E2A\u0E2D\u0E07\u0E40\u0E17\u0E48\u0E32 \xB7 \xBD \u0E04\u0E23\u0E36\u0E48\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \xB7 \xD70 \u0E44\u0E23\u0E49\u0E1C\u0E25 \xB7 \u2013 \u0E1B\u0E01\u0E15\u0E34</p>
    </details><h3>Basic Stats</h3>
      <div class="statGrid">${E("HP",'<span id="life"></span>')}${E("SP",'<span id="mana"></span>')}${E("Skill Lv. "+w.skillLevel,w.skillExp+" / "+Es(w.skillLevel))}${E("XP",w.xp+" / "+Tr(w.lv))}
      ${E("ATK",M.atk)}${E("DEF",M.def)}${E("SPD",M.speed+"%")}${E("Skill Points",w.sp)}</div>
      <h3>Stats Info</h3><p>\u0E04\u0E48\u0E32\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19\u0E23\u0E27\u0E21\u0E40\u0E25\u0E40\u0E27\u0E25\u0E41\u0E25\u0E30\u0E2A\u0E01\u0E34\u0E25 + \u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E08\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      ${Object.entries(uc).map(([R,T])=>{let A={atk:M.atk,def:M.def,speed:M.speed,pulse:Xi(w,1),heal:Xi(w,2)}[R],L=Hi(w,R);return E(T,A-L+" + "+L+" = "+A)}).join("")}`,be("elementChart").ontoggle=R=>{f=R.target.open},l()}function g(w){d.reset(),a=w,r.pose="idle",r.elevation=0,be("sectionTitle").textContent=CM[w],document.querySelectorAll("[data-tab]").forEach(M=>M.setAttribute("aria-pressed",Number(M.dataset.tab)===w)),be("mounts").hidden=w!==0,be("pageContent").className="tab"+w,be("readout").scrollTop=0,S()}let m=w=>[...w.gear,"/",w.sp,...w.ranks,w.lv,w.xp,w.stone,w.cores,w.kills,w.research,w.owned.length,w.job,w.ward,w.boost,...Object.values(w.stock),a===2?t.state.enemies.filter(M=>M.hp).length:0].join(":");function S(){c=m(e()),d.ring(),[d.render,_,u,p][a]()}function y(){be("owner")&&(l(),m(e())!==c&&S())}function x(w=0){be("panel").dataset.theme=Ie("tabletTheme",0),be("body").innerHTML=`
    ${Er(!1)}${Er(!0)}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet</h2>
      <nav>${EM.map((M,E)=>`<button data-tab="${E}">${ym(M.toLowerCase())}${M}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${ve("close")}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${["Scandium","Yttrium"].map(M=>`<div title="${M}">${ym(M.toLowerCase())}<span>${M}</span><b id="${M.toLowerCase()}"></b></div>`).join("")}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`,d.bind(),r.angle=0,r.studio=!0,o({cmd:"tablet",open:!0}),be("sleep").onclick=i,document.querySelectorAll("[data-tab]").forEach(M=>M.onclick=()=>g(Number(M.dataset.tab))),l(),g(w)}return{open:x,update:y}}var gt=n=>document.getElementById(n);function bm(n,t,e,i,s,r){let o=gt("panel"),a=gt("body"),c=n.options,f=mm(t,e,i),d=t.send,l="",h;function u(B=!1){h=gm(B,t,e,_,p)}function p(){if(l!=="tablet"||matchMedia("(prefers-reduced-motion: reduce)").matches)return o.close();o.classList.contains("lowering")||(o.classList.add("lowering"),Promise.allSettled(o.getAnimations().map(B=>B.finished)).then(()=>o.close()))}o.oncancel=B=>{B.preventDefault(),p()};function _(B,v,b){a.onpointerdown=a.onpointermove=a.onpointerup=a.onpointercancel=a.onlostpointercapture=null,l=B,o.className=B,o.querySelector("h2").textContent=v,a.innerHTML=b,o.open||o.showModal(),window.dispatchEvent(new Event("stopmovement"))}gt("close").onclick=p,o.onclose=()=>{l==="tablet"&&d({cmd:"tablet",open:!1}),c.studio=!1,l="",h=null,a.innerHTML=""},o.onclick=B=>{let v=o.getBoundingClientRect();(B.clientX<v.left||B.clientX>v.right||B.clientY<v.top||B.clientY>v.bottom)&&p()};function g(){let B=e();if(B.stone>=Tt.quests[0].goal)d({cmd:"lab"});else{let v=t.state.nodes.filter(b=>b.time<=0).sort((b,P)=>Vt(b,B)-Vt(P,B))[0];v?d({cmd:"collect",id:v.id}):i("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}p()}let m=Mm({view:n,client:t,self:e,close:p,navigate:g});function S(B){_("tablet","My Tablet",""),m.open(B)}let y=()=>S(0),x=y,w=()=>S(2),M=()=>S(3);function E(){let B=e().area;_("mapPanel",Tt.maps[B].name,`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>\u0E41\u0E15\u0E30\u0E1A\u0E19\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19 \u0E27\u0E07\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E04\u0E37\u0E2D\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E31\u0E1A\u0E10\u0E32\u0E19</p>
      <button class="main" id="home">\u0E01\u0E25\u0E31\u0E1A Gadolinium Base</button>`),gt("home").onclick=()=>{d({cmd:"home"}),p()},gt("largeMap").onclick=v=>{let b=v.target.getBoundingClientRect(),P=Math.min(b.width/760,b.height/880)*(B?760/34:10),U=(v.clientX-b.left-b.width/2)/P,O=(v.clientY-b.top-b.height/2)/P+(B?88:-13),D=ln[B],Z=Vt({x:U,z:O},D)<2.6?D:{x:U,z:O};d({cmd:"go",...Z}),n.markerAt(Z),p()}}function R(){let B=e(),v=(b,P)=>P.map((U,O)=>`<button class="swatch ${B[b]===O?"current":""}" data-field="${b}" data-choice="${O}" style="background:${U}" aria-label="${b} ${O+1}"></button>`).join("");gt("appearance").innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19"><button id="rename" class="main">\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D</button></div>
      <div class="line">\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08<div class="row">${v("suit",$i.map(b=>b[0]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E21<div class="row">${v("hairId",wo.map(b=>b[1]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E34\u0E27<div class="row">${v("skin",As)}</div></div>
      ${[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",mc],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",gc],["job","\u0E2D\u0E32\u0E0A\u0E35\u0E1E",xr]].map(([b,P,U])=>`<div class="line picker"><label for="${b}">${P}</label><div>
        <button aria-label="${P}\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32" data-step="-1">${ve("back")}</button>
        <select id="${b}">${U.map((O,D)=>'<option value="'+D+'" '+(D===B[b]?"selected":"")+">"+(b==="job"?"":String(D+1).padStart(2,"0")+" \xB7 ")+O+"</option>").join("")}</select>
        <button aria-label="${P}\u0E16\u0E31\u0E14\u0E44\u0E1B" data-step="1">${ve("next")}</button></div></div>`).join("")}
      <button class="main hot" id="done">\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E39\u0E48\u0E40\u0E01\u0E21</button></div>`;for(let b of["haircut","faceId","job"]){let P=gt(b);P.onchange=()=>d(b==="job"?{cmd:b,id:+P.value}:{cmd:"look",[b]:+P.value});for(let U of P.parentNode.querySelectorAll("button"))U.onclick=()=>{P.selectedIndex=(P.selectedIndex+ +U.dataset.step+P.length)%P.length,P.onchange()}}gt("name").value=B.name,gt("rename").onclick=()=>{let b=gt("name").value.trim();Io(b)?(d({cmd:"look",name:b}),gt("rename").textContent="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27"):(gt("name").setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),gt("name").reportValidity())},gt("name").oninput=()=>{gt("name").setCustomValidity(""),gt("rename").textContent="\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D"},gt("done").onclick=p,document.querySelectorAll(".swatch").forEach(b=>b.onclick=()=>{let{field:P,choice:U}=b.dataset;d({cmd:"look",[P]:Number(U)}),b.parentElement.querySelector(".current")?.classList.remove("current"),b.classList.add("current")})}function T(){let B=["\u0E21\u0E48\u0E27\u0E07\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E1F\u0E49\u0E32\u0E17\u0E30\u0E40\u0E25","\u0E40\u0E02\u0E35\u0E22\u0E27\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E0A\u0E21\u0E1E\u0E39\u0E01\u0E38\u0E2B\u0E25\u0E32\u0E1A","\u0E2A\u0E49\u0E21\u0E2D\u0E33\u0E1E\u0E31\u0E19","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E21\u0E48\u0E27\u0E07\u0E25\u0E32\u0E22\u0E08\u0E38\u0E14","\u0E40\u0E02\u0E35\u0E22\u0E27\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07"];_("prefs","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",`
      <nav class="choices">${["\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E1A\u0E31\u0E0D\u0E0A\u0E35"].map((O,D)=>'<button data-pref="'+D+'">'+O+"</button>").join("")}</nav>
      <section id="graphics" class="col">
      <label class="line">\u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E20\u0E32\u0E1E\u0E2D\u0E32\u0E01\u0E32\u0E28 <input id="weather" type="checkbox"></label>
      <div class="line"><b>\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E\u0E20\u0E32\u0E1E</b><select id="quality"><option value="high">\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14</option><option value="low">\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19</option></select></div>
      <div class="line"><b>\u0E23\u0E30\u0E22\u0E30\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="minus" aria-label="\u0E0B\u0E39\u0E21\u0E2D\u0E2D\u0E01"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16"/></svg></button><b id="zoom"></b><button class="sub" id="plus" aria-label="\u0E0B\u0E39\u0E21\u0E40\u0E02\u0E49\u0E32"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16M12 4v16"/></svg></button></div>
      <div class="line"><b>\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="leftTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E0B\u0E49\u0E32\u0E22">${ve("rotate")}</button><button class="sub" id="reset">\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15</button><button class="sub" id="rightTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E02\u0E27\u0E32">${ve("rotate")}</button></div>
      </section>
      <section id="sound" class="col">
      <button id="audio" class="toggle"></button>
      <label class="line">\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E40\u0E2A\u0E35\u0E22\u0E07<input id="volume" type="range" min="0" max="100"></label></section>
      <section id="account" class="col">
      <div class="row"><b>Rara Earth Online</b><small id="online"></small></div>
      <p>\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23 Guest \u0E1C\u0E39\u0E01\u0E01\u0E31\u0E1A\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E19\u0E35\u0E49</p>
      <details open><summary>Styles \xB7 \u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23</summary><div id="appearance"></div></details>
      </section>
      <section id="general" class="col">
      <details><summary>\u0E2A\u0E35 My Tablet</summary><div class="themes">${B.map((O,D)=>`<button data-theme="${D}" aria-pressed="${Ie("tabletTheme",0)===D}">${O}</button>`).join("")}</div></details>
      <p>\u0E01\u0E14 WASD \u0E2B\u0E23\u0E37\u0E2D\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E01\u0E14 Shift \u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07 \u0E1A\u0E19\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E17\u0E32\u0E07\u0E0B\u0E49\u0E32\u0E22 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <p>\u0E41\u0E15\u0E30\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 Space \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E42\u0E08\u0E21\u0E15\u0E35\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 \u0E40\u0E14\u0E34\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 \u0E01\u0E14 1 \u0E43\u0E0A\u0E49 Nova Pulse \u0E41\u0E25\u0E30 2 \u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07 \u0E01\u0E14 X \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E01\u0E32\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E17\u0E35\u0E48\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E35 \u0E14\u0E31\u0E1A\u0E40\u0E1A\u0E34\u0E25\u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E37\u0E19\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19 \u0E0B\u0E39\u0E21\u0E14\u0E49\u0E27\u0E22\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27\u0E1A\u0E19\u0E08\u0E2D\u0E2A\u0E31\u0E21\u0E1C\u0E31\u0E2A</p>
      <p>\u0E41\u0E15\u0E30\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22 \u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 C \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15\u0E41\u0E25\u0E30\u0E08\u0E31\u0E14\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      <p>\u0E04\u0E25\u0E34\u0E01\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19\u0E04\u0E35\u0E22\u0E4C\u0E25\u0E31\u0E14 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E41\u0E01\u0E49\u0E44\u0E02 \u0E41\u0E16\u0E27\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E30\u0E21\u0E35\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E30\u0E43\u0E0A\u0E49\u0E41\u0E17\u0E19\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E34\u0E21 \u0E01\u0E14\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49\u0E15\u0E25\u0E2D\u0E14</p></section>`),R();let v=["general","graphics","sound","account"];function b(O){v.forEach((D,Z)=>gt(D).hidden=Z!==O);for(let D of a.querySelectorAll("[data-pref]"))D.setAttribute("aria-pressed",+D.dataset.pref===O)}for(let O of a.querySelectorAll("[data-pref]"))O.onclick=()=>b(+O.dataset.pref);b(0),gt("weather").checked=c.weather,gt("weather").onchange=O=>{c.weather=O.target.checked,Xn("weather",c.weather)};function P(){gt("audio").innerHTML=ve(r.enabled?"audio":"mute")+" \u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E01\u0E21 <b>"+(r.enabled?"ON":"OFF")+"</b>",gt("audio").setAttribute("aria-pressed",r.enabled)}P(),gt("audio").onclick=()=>{r.enabled=!r.enabled,Xn("sound",r.enabled),P(),s(580,822)},gt("volume").value=r.volume*100,gt("volume").oninput=O=>{r.volume=+O.target.value/100,Xn("volume",r.volume)};for(let O of a.querySelectorAll("[data-theme]"))O.onclick=()=>{Xn("tabletTheme",+O.dataset.theme);for(let D of O.parentElement.children)D.setAttribute("aria-pressed",D===O)};gt("quality").value=c.quality,gt("quality").onchange=O=>{c.quality=O.target.value,n.resize(),Xn("quality",c.quality)},gt("leftTurn").onclick=()=>c.yaw-=Math.PI/4,gt("rightTurn").onclick=()=>c.yaw+=Math.PI/4;function U(O){c.zoomPercent=Qa(O),gt("zoom").textContent=c.zoomPercent+"%"}U(c.zoomPercent),gt("reset").onclick=()=>{U(100),c.yaw=0},gt("minus").onclick=()=>U(c.zoomPercent-20),gt("plus").onclick=()=>U(c.zoomPercent+20)}let A={bag:x,skills:M,profile:y,quest:w,settings:T,radar:E};for(let[B,v]of Object.entries(A))gt(B).onclick=v;function L(){if(f.update(),!o.open)return;if(h)return h();let B=e();l==="tablet"&&m.update(),l==="mapPanel"&&Ac(gt("largeMap"),t.state,B,0,!0),l==="prefs"&&(gt("online").textContent=t.mode==="online"?t.state.players.length+" \u0E04\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27")}return{update:L,line:f.line,app:u}}var ze=n=>document.getElementById(n),Nu=[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",mc],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",gc],["hairId","\u0E2A\u0E35\u0E1C\u0E21",["\u0E21\u0E48\u0E27\u0E07","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E2A\u0E49\u0E21"],wo.map(n=>n[1])],["skin","\u0E2A\u0E35\u0E1C\u0E34\u0E27",["\u0E1E\u0E35\u0E0A","\u0E19\u0E49\u0E33\u0E1C\u0E36\u0E49\u0E07","\u0E19\u0E49\u0E33\u0E15\u0E32\u0E25\u0E40\u0E02\u0E49\u0E21","\u0E04\u0E23\u0E35\u0E21"],As],["suit","\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08",["\u0E04\u0E23\u0E35\u0E21","\u0E1F\u0E49\u0E32","\u0E21\u0E48\u0E27\u0E07","\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07"],$i.map(([n,,t])=>"linear-gradient(135deg,"+n+" 65%,"+t+" 65%)")]],IM=n=>String(n).padStart(2,"0");function Sm(n,t){let e=ze("dressForm"),i=ze("model"),s=ze("dressName"),r=ze("enterGame"),o=t.preview,a={...o},c,f,d=!1,l={angle:.22,close:!1},h=[];for(let[g,m,S,y]of Nu){let E=function(R,T){let A=document.createElement("button");return A.type="button",A.setAttribute("aria-label",R),A.title=R,A.onclick=T,M.append(A),A},x=document.createElement("div");x.setAttribute("role","group"),x.setAttribute("aria-label",m);let w=document.createElement("span");w.textContent=m;let M=document.createElement("div");if(x.append(w,M),ze("dressOptions").append(x),y){M.className="dyes";let R=S.map((T,A)=>{let L=E(m+" "+T,()=>{a[g]=A,u()});return L.style.background=y[A],L});h.push(()=>R.forEach((T,A)=>T.setAttribute("aria-pressed",a[g]===A)))}else{M.className="cycle";let R=A=>{a[g]=(a[g]+A+S.length)%S.length,u()};E(m+"\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",()=>R(-1)).innerHTML=ve("back");let T=document.createElement("select");T.setAttribute("aria-label",m),S.forEach((A,L)=>T.add(new Option(IM(L+1)+"  \xB7  "+A,L))),T.onchange=()=>{a[g]=+T.value},M.append(T),E(m+"\u0E16\u0E31\u0E14\u0E44\u0E1B",()=>R(1)).innerHTML=ve("next"),h.push(()=>T.value=a[g])}}function u(){for(let g of h)g()}s.oninput=()=>{s.setCustomValidity(""),ze("nameLength").textContent=s.value.length+"/14"};function p(g){l.close=g,l.angle=g?0:.22,i.parentElement.classList.toggle("closeup",g),ze("detail").setAttribute("aria-pressed",g),ze("detail").innerHTML=g?"\u0E14\u0E39\u0E40\u0E15\u0E47\u0E21\u0E15\u0E31\u0E27":ve("inspect")+" \u0E14\u0E39\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32"}function _(){a={...o},s.value=o.name,s.oninput(),p(!1),u()}return ze("restore").onclick=_,ze("shuffle").onclick=()=>{for(let[g,,m]of Nu)a[g]=Math.floor(Math.random()*m.length);u()},ze("turnLeft").onclick=()=>l.angle-=Math.PI/4,ze("turnRight").onclick=()=>l.angle+=Math.PI/4,ze("detail").onclick=()=>p(!l.close),i.onpointerdown=g=>{!g.isPrimary||g.button!==0||(i.setPointerCapture(g.pointerId),c={id:g.pointerId,x:g.clientX,angle:l.angle})},i.onpointermove=g=>{c?.id===g.pointerId&&(l.angle=c.angle+(g.clientX-c.x)*Math.PI*2/i.clientWidth)},i.onlostpointercapture=()=>{c=null},e.onsubmit=g=>{if(g.preventDefault(),d||t.mode==="reconnecting")return;let m=s.value.trim();if(!Io(m)){s.setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),s.reportValidity();return}d=!0,e.inert=!0,r.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026";let S={name:m};for(let[y]of Nu)S[y]=a[y];t.enter(S)},_(),ze("load").hidden=!0,ze("wardrobe").hidden=!1,g=>{if(f!==t.mode){f=t.mode;let x=ze("dressMode");x.textContent={online:"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",solo:"\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27",reconnecting:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026",entering:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026"}[f],x.dataset.mode=f,r.disabled=f==="reconnecting"||d}if(o!==t.preview){let x=JSON.stringify(o)!==JSON.stringify(t.preview);o=t.preview,x&&_()}let m=Math.min(2,devicePixelRatio),S=Math.round(i.clientWidth*m),y=Math.round(i.clientHeight*m);!S||!y||((i.width!==S||i.height!==y)&&(i.width=S,i.height=y),n.dress(a,g,ze("avatar"),i,l))}}jp();var Te;try{Te=Kp(gt("game"))}catch(n){throw gt("load").textContent="\u0E40\u0E1B\u0E34\u0E14\u0E09\u0E32\u0E01 3D \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E42\u0E1B\u0E23\u0E14\u0E43\u0E0A\u0E49\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A WebGL 2",n}var Ne=Te.options;Ne.weather=Ie("weather",!0);Ne.quality=Ie("quality",Ne.quality);Te.resize();var Pm=matchMedia("(pointer:coarse)").matches||innerWidth<740,Ai,Dc={enabled:Ie("sound",!0),volume:Ie("volume",1)};function wi(n,t=n,e=.137,i=.063){if(!Dc.enabled||!Dc.volume||!Ai)return;i*=Dc.volume;let s=Ai.createOscillator(),r=Ai.createGain(),o=Ai.currentTime;s.type="sine",s.frequency.setValueAtTime(n,o),s.frequency.exponentialRampToValueAtTime(t,o+e),r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(i,o+.011),r.gain.exponentialRampToValueAtTime(.001,o+e),s.connect(r).connect(Ai.destination),s.start(),s.stop(o+e)}function Lm(){!Ai&&window.AudioContext&&(Ai=new AudioContext),Ai?.state==="suspended"&&Ai.resume()}addEventListener("pointerdown",n=>{Lm(),n.target.closest("button")&&wi(480,760,.096,.036)});var oe=am(PM),Lo,Ei=oe.send,un=()=>oe.state?.players.find(n=>n.id===oe.id),Nr=bm(Te,oe,un,Fr,wi,Dc),Dm=pm(un,Ei,()=>Nr.app()),Ti=null,Uc=!1,wm="",Tm=0,Do=new Map;function Fr(n){let t=document.createElement("div");t.className="notice",t.textContent=n,gt("notices").appendChild(t),gt("notices").childElementCount>3&&gt("notices").firstChild.remove(),setTimeout(()=>t.remove(),2500)}function Pr(n,t,e,i,s,r){let o=Do.get(n);o||(o=document.createElement("div"),o.className="label "+t,gt("labels").appendChild(o),Do.set(n,o)),o.dataset.text!==e&&(o.textContent=e,o.dataset.text=e);let a=Te.place(i,r,s);return o.style.transform="translate("+Math.round(a.x)+"px,"+Math.round(a.y)+"px) translate(-50%,-100%)",o.hidden=!1,o}function PM(n){if(n.kind==="chat"){Nr.line(n);return}if(!(n.id!==oe.id&&n.kind!=="damage"&&n.kind!=="pulse")&&(["xp","skillxp","level","loot","info"].includes(n.kind)&&Nr.line(n),n.kind!=="skillxp"&&(Te.effect(n),n.kind!=="defeat")))if(["xp","damage","hurt","heal","immune"].includes(n.kind)){let t=Symbol(),e=Pr(t,"gain "+n.kind,n.text,n.x,n.kind==="damage"?1.82:n.kind==="xp"?3.63:3,n.z);setTimeout(()=>{Do.delete(t),e.remove()},950),n.kind==="damage"&&wi(234,57,.158,.114),n.kind==="hurt"&&wi(166,85),n.kind==="heal"&&wi(315,977,.39)}else n.kind==="pulse"?wi(877,155,.393):(Fr(n.text),(n.kind==="level"||n.kind==="loot")&&(wi(661,674),setTimeout(()=>wi(891,948,.2),127),n.kind==="level"&&setTimeout(()=>wi(1347,1350,.4),266)))}function LM(n){if(n.dead||n.mining!=null)return null;if(n.sit)return{cmd:"tentApp",text:"\u0E41\u0E15\u0E48\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C"};if(!n.area){let i,s=2.1;for(let r of oe.state.ground??[]){if(r.owner!=null&&r.owner!==n.id)continue;let o=Vt(n,r);o<s&&(i=r,s=o)}if(i)return{cmd:"pickup",id:i.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07"}}let t=ln[n.area];if(Vt(n,t)<5)return{cmd:"go",x:t.x,z:t.z,text:"\u0E44\u0E1B "+Tt.maps[1-n.area].name};let e=oe.state.nodes.find(i=>!i.time&&Vt(i,n)<2.07);return e?{cmd:"collect",id:e.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:Vt(n,le)<2.37&&n.stone>=Tt.quests[0].goal?{cmd:"lab",text:"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:null}gt("action").onclick=()=>{Ti?.cmd==="tentApp"?Nr.app(!0):Ti&&Ei(Ti)};function Um(n,t){!un()||un().dead||(Ei(n===2?{cmd:"heal"}:{cmd:"attack",id:t,skill:n}),n!==2&&Vn(un())&&Fr("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"))}gt("sit").onclick=()=>Ei({cmd:"sit"});var ei=gt("game"),Am=lm(ei),qn=null,tn=null,Lr=null,Ji=null;function Nm(n,t){if(un()?.area)return null;let e=null,i=1/0,s=(r,o,a)=>{if(r.hp===0||r.time>0)return;let c=Te.place(r.x,r.z,o),f=Te.place(r.x,r.z,0),d=Math.max(Pm?24:12,Math.abs(f.y-c.y)*a),l=Math.hypot((c.x-n)*1.19,c.y-t)/d;l<=1&&l<i&&(i=l,e=r)};for(let r of oe.state.enemies)s(r,r.elite?1.12:.828,1.22);for(let r of oe.state.nodes)s(r,.71,1.17);return s(le,1,.78),e}var ti=new Map,Em;function Ou(n){Ne.zoomPercent=Qa(n);let t=gt("zoomBadge");t.textContent="\u0E0B\u0E39\u0E21 "+Ne.zoomPercent+"%",t.hidden=!1,clearTimeout(Em),Em=setTimeout(()=>t.hidden=!0,1200)}var Ur,Fm=()=>{let[n,t]=ti.values();return Math.hypot(n.x-t.x,n.y-t.y)};ei.oncontextmenu=n=>n.preventDefault();ei.onpointerdown=n=>{if(n.pointerType==="touch"&&(ti.set(n.pointerId,{x:n.clientX,y:n.clientY}),ti.size>=2)){qn=null,Ur={size:Math.max(Fm(),8),zoom:Ne.zoomPercent};return}n.button===2?(qn=null,tn={x:n.clientX,y:n.clientY,yaw:Ne.yaw,moved:!1},ei.setPointerCapture(n.pointerId)):n.button===0&&un()&&(n.pointerType==="mouse"?(qn=null,Om(n.clientX,n.clientY)):qn=[n.clientX,n.clientY])};ei.onpointermove=n=>{if(ti.has(n.pointerId)&&ti.set(n.pointerId,{x:n.clientX,y:n.clientY}),Ur&&ti.size>=2){let t=Ur.zoom*Fm()/Ur.size;Math.abs(t-Ne.zoomPercent)>=20/2+2&&Ou(t)}tn&&(Math.hypot(n.clientX-tn.x,n.clientY-tn.y)>5&&(tn.moved=!0),tn.moved&&(Ne.yaw=tn.yaw-(n.clientX-tn.x)*.008)),n.pointerType==="mouse"&&(Lr={x:n.clientX,y:n.clientY})};ei.onpointerleave=()=>{Lr=null};ei.onlostpointercapture=ei.onpointercancel=n=>{ti.delete(n.pointerId),ti.size<2&&(Ur=null),tn=null,qn=null};ei.onpointerup=n=>{if(ti.delete(n.pointerId),ti.size<2&&(Ur=null),tn||n.button!==0){let i=n.clientX,s=n.clientY;tn&&!tn.moved&&n.button===2?un()?.sit&&Te.onTent(oe.id,i,s)?(Ji=null,Nr.app(!0)):Ji&&n.timeStamp-Ji.at<420&&Math.hypot(i-Ji.x,s-Ji.y)<12?(Ne.yaw=0,Ou(100),Ji=null):Ji={x:i,y:s,at:n.timeStamp}:Ji=null,tn=null,qn=null;return}if(!qn||!un())return;let t=n.clientX,e=n.clientY;if(Math.hypot(qn[0]-t,qn[1]-e)>20){qn=null;return}qn=null,Om(t,e)};function Om(n,t){Or.size&&Nc();let e=ln[un().area],i=Te.place(e.x,e.z,1.35),s=Te.place(e.x,e.z),r=Math.hypot(i.x-n,i.y-t)<Math.abs(s.y-i.y)*1.2?e:Te.unproject(n,t),o=Nm(n,t);o?o===le?un().stone<Tt.quests[0].goal?gt("quest").click():Ei({cmd:"lab"}):o.hp?Um(0,o.id):Ei({cmd:"collect",id:o.id}):(Ei({cmd:"go",x:r.x,z:r.z}),Te.markerAt(r))}ei.onwheel=n=>{n.deltaY&&Ou(Ne.zoomPercent-Math.sign(n.deltaY)*20)};var Or=new Set,DM=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"],Ki=gt("pad"),Dr=null,Cm="",Fu=0;function Uo(n=!1){let t=(f,d)=>Or.has(f)||Or.has(d)?1:0,e=Dr?.x??t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),i=Dr?.z??t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=Dr?.run??!!t("ShiftLeft","ShiftRight"),r=e*Math.cos(Ne.yaw)+i*Math.sin(Ne.yaw),o=i*Math.cos(Ne.yaw)-e*Math.sin(Ne.yaw),a={cmd:"move",x:r,z:o,run:s},c=r||o?JSON.stringify(a):"";c===Cm&&(!c||performance.now()-Fu<186)||!n&&Dr&&performance.now()-Fu<47||(Cm=c,Fu=performance.now(),Ei(a))}function Nc(){Or.clear(),Dr=null,Ki.firstElementChild.style.transform="",Uo(!0)}function Bm(n){let t=Ki.getBoundingClientRect(),e=t.width*.364,i=(n.clientX-t.left-t.width/2)/e,s=(n.clientY-t.top-t.height/2)/e,r=Math.hypot(i,s),o=Math.max(1,r);Dr={x:i/o,z:s/o,run:r>.76},Ki.firstElementChild.style.transform="translate("+i/o*e+"px,"+s/o*e+"px)",Uo()}Ki.onpointerdown=n=>{Ki.setPointerCapture(n.pointerId),Bm(n)};Ki.onpointermove=n=>{Ki.hasPointerCapture(n.pointerId)&&Bm(n)};Ki.onlostpointercapture=Nc;addEventListener("blur",Nc);addEventListener("stopmovement",Nc);addEventListener("keydown",n=>{if(!un()||gt("panel").open||n.target.closest("input,select,textarea")||n.ctrlKey||n.altKey||n.metaKey)return;if(Lm(),Dm.press(n)){n.preventDefault();return}if(DM.includes(n.code)){n.preventDefault(),Or.add(n.code),Uo();return}if(n.repeat)return;if(n.code==="Space"){n.preventDefault(),Um(0,un().selected??void 0);return}if(n.code==="Escape"&&!gt("chatBox").hidden){gt("chat").click();return}let t={KeyX:"sit",KeyB:"bag",KeyK:"skills",KeyM:"radar",KeyC:"profile",Enter:"chat",Escape:"settings",KeyF:"action"}[n.code];t&&(n.preventDefault(),gt(t).click())});addEventListener("keyup",n=>{Or.delete(n.code)&&Uo()});var Se=(n,t)=>{gt(n).textContent!==t&&(gt(n).textContent=t)},Lc=!1;function UM(n){if(Uc||(gt("load").hidden=!0,gt("hud").hidden=!1,gt("tip").innerHTML=Pm?"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E0B\u0E49\u0E32\u0E22":"<kbd>W A S D</kbd> \u0E40\u0E14\u0E34\u0E19 &nbsp; <kbd>Shift</kbd> \u0E27\u0E34\u0E48\u0E07 &nbsp; \xB7 &nbsp; \u0E04\u0E25\u0E34\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19",Uc=!0,Tm=performance.now()),wm!==oe.mode&&(oe.mode==="reconnecting"&&Fr("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026"),oe.mode==="solo"&&location.protocol!=="file:"&&Fr("\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27"),wm=oe.mode),gt("tip").style.opacity=n.walk>.25||n.sit||performance.now()-Tm>17e3?0:1,Se("playerName",n.name),Se("jobName",xr[n.job]),Dm.update(n),(Lr||tn)&&!gt("panel").open){let r=Lr&&Nm(Lr.x,Lr.y);Am(tn?"rotate":r?.hp?"enemy":r&&r!==le?"loot":"hand",performance.now())}else Am("hand",0);Se("lv","Base Lv. "+n.lv),Se("skillLevel","Skill Lv. "+n.skillLevel),Se("hp",Math.ceil(n.hp)+" / "+In(n.lv)),Se("energy",Math.floor(n.energy)+" / "+Cn(n.lv)),Se("buffs",[n.ward?"DEF +"+n.ward+" \u2022 "+Math.ceil(n.wardTime)+"s":"",n.boost?"ATK +"+n.boost+" \u2022 "+Math.ceil(n.boostTime)+"s":""].filter(Boolean).join("   ")),gt("buffs").hidden=!(n.ward||n.boost);for(let[r,o,a]of[["hp",n.hp,In(n.lv)],["energy",n.energy,Cn(n.lv)],["xp",n.xp,Tr(n.lv)],["skillExp",n.skillExp,Es(n.skillLevel)]]){let c=100*o/a,f=gt(r);f.parentElement.querySelector("i").style.width=c+"%",r==="xp"||r==="skillExp"?Se(r,c.toFixed(2).padStart(5,"0")+"%"):f.parentElement.style.setProperty("--shade",Math.max(0,1-c/65))}let t=oe.state.sky,e=oe.state.enemies[n.selected];if(gt("target").hidden=!e?.hp,e?.hp){let r=Tt.monsters[e.type];Se("monsterName",(e.elite?"\u2605 ":"")+r.name+" \u2022 Lv. "+e.level);let o=Wn[e.element]??Wn.neutral,a=Yi(bi(n),e.element);Se("monsterElement",o.name),gt("monsterElement").style.setProperty("--element",o.color),Se("matchup","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34 "+a*100+"%"),gt("matchup").dataset.factor=a,Se("monsterHP",e.hp+" / "+e.max),Se("affinity",(r.nocturnal?"\u263E":"\u2600")+(Mc(r,t)?" ATK +10%":" ATK \u221210%")),gt("target").querySelector("i").style.width=e.hp/e.max*100+"%"}let i={rain:"\u0E1D\u0E19\u0E40\u0E1A\u0E32",wind:"\u0E25\u0E21\u0E41\u0E23\u0E07",snow:"\u0E2B\u0E34\u0E21\u0E30",clear:"\u0E42\u0E1B\u0E23\u0E48\u0E07"};if(Se("sky",(t.night?"\u263E \u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":"\u2600 \u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19")+"  "+Math.floor(t.remaining/60)+":"+String(t.remaining%60).padStart(2,"0")+"  \u2022  "+i[t.weather]),Se("qtitle",Tt.quests[0].name),Se("qcount",Math.min(n.stone,Tt.quests[0].goal)+"/"+Tt.quests[0].goal),Se("qdesc",n.stone<Tt.quests[0].goal?Tt.quests[0].objective:"\u0E2A\u0E48\u0E07\u0E2B\u0E34\u0E19\u0E17\u0E35\u0E48\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E27\u0E34\u0E08\u0E31\u0E22"),Se("location",Tt.maps[n.area].name),gt("location").dataset.zone=Vn(n)?"base":"wild",gt("sp").hidden=n.sp===0,Se("sp",String(n.sp)),n.sit!==Lc&&(Lc=n.sit,gt("sit").setAttribute("aria-label",Lc?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C":"\u0E01\u0E32\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E1E\u0E31\u0E01\u0E1F\u0E37\u0E49\u0E19"),gt("sit").innerHTML=ve(Lc?"stand":"sit")+"<kbd>X</kbd>"),Ti=LM(n),gt("action").hidden=!Ti,Ti&&gt("action").dataset.label!==Ti.text){gt("action").dataset.label=Ti.text;let r=document.createElement("kbd");r.textContent="F",gt("action").replaceChildren(r,Ti.text)}gt("respawn").hidden=!n.dead,n.dead&&Se("respawn","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E43\u0E19 "+Math.ceil(n.dead)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35"),Ac(gt("minimap"),oe.state,n,Ne.yaw);let s=gt("minimap").offsetWidth*.48;gt("north").style.transform="translate("+Math.sin(Ne.yaw)*s+"px,"+(1-Math.cos(Ne.yaw))*s+"px)",Nr.update()}function NM(n,t,e){let i="drop"+n.id,s=Pr(i,"pile","",n.x,.05,n.z),r=s.firstElementChild;r||(r=document.createElement("button"),r.innerHTML="<small></small><span>"+n.items.map(({item:l,count:h})=>"<i>"+Ar(l)+(h>1?"<b>\xD7"+h+"</b>":"")+"</i>").join("")+"</span>",r.title=n.items.map(({item:l,count:h})=>Tt.items[l].name+" \xD7 "+h).join(" \u2022 "),r.onclick=()=>{r.dataset.state==="locked"?Fr("\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 \u2022 "+r.firstChild.textContent):Ei({cmd:"pickup",id:n.id})},s.appendChild(r));let o=Te.place(n.x,n.z,.05),a=e.filter(l=>o.y>=l.top&&o.y<=l.bottom),c=l=>a.every(h=>Math.abs(l-h.x)>=h.gap),f=o.x;c(f)||(f=a.flatMap(h=>[h.x-h.gap-1,h.x+h.gap+1]).filter(h=>h>=42&&h<=innerWidth-42&&c(h)).sort((h,u)=>Math.abs(h-o.x)-Math.abs(u-o.x))[0]??f),e.push({x:f,top:o.y-58,bottom:o.y+58,gap:82}),s.style.translate=Math.round(f-o.x)+"px";let d=n.owner==null?"public":n.owner===t.id?"mine":"locked";if(r.dataset.state!==d||r.dataset.seconds!==String(n.seconds)){r.dataset.state=d,r.dataset.seconds=n.seconds;let l=d==="public"?n.seconds:n.seconds-wr+wc,h=d==="locked"?"\u0E23\u0E2D":d==="mine"?"\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32":"\u0E17\u0E38\u0E01\u0E04\u0E19";r.firstChild.textContent=h+" \xB7 "+l+" \u0E27\u0E34",r.setAttribute("aria-label",r.title+" \u2022 "+h+" "+l+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35")}return i}function FM(n){let t=new Set;if(gt("gather").hidden=n.mining==null,n.mining!=null){let i=oe.state.nodes[n.mining];gt("gatherBar").value=1-n.action/i.duration,Se("gatherTime",(Math.ceil(n.action*10)/10).toFixed(1)+" \u0E27\u0E34")}if(!n.area&&oe.state.ground?.length){let{x:i,y:s,z:r}=Te.actors.get(n.id).group.position,o=Te.place(i,r,s),a=Te.place(i,r,s+2.65).y,c=[{x:o.x,top:a,bottom:o.y+52,gap:Math.min(79,38+(o.y-a)*.2)}];for(let f of oe.state.ground)Vt(n,f)<16&&t.add(NM(f,n,c))}let e=ln[n.area];Vt(n,e)<12&&Vt(n,e)>5&&(Pr("gate","portal","\u2726 "+Tt.maps[1-n.area].name,e.x,3.23,e.z),t.add("gate"));for(let[i,s]of Te.actors){let r=oe.state.players.find(f=>f.id===i);if(!r||r.dead||!s.group.visible)continue;let{x:o,y:a,z:c}=s.group.position;Pr("p"+i,i===oe.id?"mine":"other",r.name,o,a+(r.sit?3.03:2.89),c),t.add("p"+i)}for(let i of oe.state.enemies){if(!i.hp||Vt(n,i)>(i.elite?8:5.4))continue;let s=Pr("e"+i.id,i.elite?"enemy elite":"enemy",(i.elite?"\u2605 Elite ":"")+Tt.monsters[i.type].name+"  Lv. "+i.level,i.x,2.07+i.elite*.69,i.z);s.firstElementChild||(s.appendChild(document.createElement("i")),s.style.setProperty("--element",(Wn[i.element]??Wn.neutral).color)),s.style.setProperty("--pc",i.hp/i.max*100+"%"),t.add("e"+i.id)}for(let i of oe.state.nodes){if(i.time||Vt(n,i)>11)continue;let s=Pr("n"+i.id,"stone","",i.x,1.48,i.z);s.firstElementChild||(s.innerHTML="<em>\u2726</em>"),t.add("n"+i.id)}for(let[i,s]of Do)typeof i=="string"&&!t.has(i)&&(s.remove(),Do.delete(i))}var Rm=performance.now(),Im=0;function km(n){let t=Math.max(0,Math.min(.16,(n-Rm)/1e3));Rm=n,oe.tick(t);let e=un();!Uc&&!e&&oe.preview&&(Lo??(Lo=Sm(Te,oe)),Lo(t)),e&&(Lo&&(gt("wardrobe").remove(),Lo=null),Uo(),Te.draw(oe.state,oe.id,t,gt("avatar"),gt("studio")),(n-Im>=62||!Uc)&&(UM(e),Im=n),FM(e)),requestAnimationFrame(km)}requestAnimationFrame(km);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
