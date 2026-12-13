(()=>{var Ym=0,Ku=1,Zm=2;var bd=1,Kh=2,fi=3,Gi=0,on=1,Je=2,Vi=0,Qs=1,gi=2,ju=3,Qu=4,Jm=5,fs=100,Km=101,jm=102,Qm=103,t0=104,e0=200,n0=201,i0=202,s0=203,Tl=204,Al=205,r0=206,o0=207,a0=208,c0=209,l0=210,h0=211,u0=212,f0=213,d0=214,El=0,Cl=1,Rl=2,ir=3,Il=4,Pl=5,Ll=6,Dl=7,Sd=0,p0=1,m0=2,Hi=0,g0=1,x0=2,_0=3,v0=4,y0=5,M0=6,b0=7,tf="attached",S0="detached",wd=300,sr=301,rr=302,Ul=303,Nl=304,oc=306,Fl=1e3,ps=1001,Ol=1002,vn=1003,w0=1004;var Yo=1005;var jn=1006,Wc=1007;var ms=1008;var xi=1009,Td=1010,Ad=1011,co=1012,jh=1013,gs=1014,kn=1015,Mo=1016,Qh=1017,tu=1018,or=1020,Ed=35902,Cd=1021,Rd=1022,wn=1023,Id=1024,Pd=1025,tr=1026,ar=1027,eu=1028,nu=1029,Ld=1030,iu=1031;var su=1033,Aa=33776,Ea=33777,Ca=33778,Ra=33779,Bl=35840,kl=35841,zl=35842,Vl=35843,Hl=36196,Gl=37492,Wl=37496,Xl=37808,ql=37809,$l=37810,Yl=37811,Zl=37812,Jl=37813,Kl=37814,jl=37815,Ql=37816,th=37817,eh=37818,nh=37819,ih=37820,sh=37821,Ia=36492,rh=36494,oh=36495,Dd=36283,ah=36284,ch=36285,lh=36286;var Pa=2300,hh=2301,Xc=2302,ef=2400,nf=2401,sf=2402;var T0=3200,A0=3201;var Ud=0,E0=1,zi="",rn="srgb",mr="srgb-linear",ac="linear",ae="srgb";var Ns=7680;var rf=519,C0=512,R0=513,I0=514,Nd=515,P0=516,L0=517,D0=518,U0=519,of=35044,As=35048;var af="300 es",pi=2e3,La=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,io=Math.PI/180,lo=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function ru(n,t){return(n%t+t)%t}function N0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F0(n,t,e){return n!==t?(e-n)/(t-n):0}function so(n,t,e){return(1-e)*n+e*t}function O0(n,t,e,i){return so(n,t,1-Math.exp(-e*i))}function B0(n,t=1){return t-Math.abs(ru(n,t*2)-t)}function k0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function z0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function V0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function H0(n,t){return n+Math.random()*(t-n)}function G0(n){return n*(.5-Math.random())}function W0(n){n!==void 0&&(cf=n);let t=cf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X0(n){return n*io}function q0(n){return n*lo}function $0(n){return(n&n-1)===0&&n!==0}function Y0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Z0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function J0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),f=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),l=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*l,a*f);break;case"YZY":n.set(c*l,a*u,c*h,a*f);break;case"ZXZ":n.set(c*h,c*l,a*u,a*f);break;case"XZX":n.set(a*u,c*p,c*d,a*f);break;case"YXY":n.set(c*d,a*u,c*p,a*f);break;case"ZYZ":n.set(c*p,c*d,a*u,a*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var te={DEG2RAD:io,RAD2DEG:lo,generateUUID:Es,clamp:De,euclideanModulo:ru,mapLinear:N0,inverseLerp:F0,lerp:so,damp:O0,pingpong:B0,smoothstep:k0,smootherstep:z0,randInt:V0,randFloat:H0,randFloatSpread:G0,seededRandom:W0,degToRad:X0,radToDeg:q0,isPowerOfTwo:$0,ceilPowerOfTwo:Y0,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:J0,normalize:Ye,denormalize:Js},Ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,c,f){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,f)}set(t,e,i,s,r,o,a,c,f){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],f=i[1],u=i[4],h=i[7],l=i[2],d=i[5],p=i[8],_=s[0],g=s[3],m=s[6],E=s[1],M=s[4],y=s[7],w=s[2],x=s[5],A=s[8];return r[0]=o*_+a*E+c*w,r[3]=o*g+a*M+c*x,r[6]=o*m+a*y+c*A,r[1]=f*_+u*E+h*w,r[4]=f*g+u*M+h*x,r[7]=f*m+u*y+h*A,r[2]=l*_+d*E+p*w,r[5]=l*g+d*M+p*x,r[8]=l*m+d*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],u=t[8];return e*o*u-e*a*f-i*r*u+i*a*c+s*r*f-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],u=t[8],h=u*o-a*f,l=a*c-u*r,d=f*r-o*c,p=e*h+i*l+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(s*f-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=l*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-f*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),f=Math.sin(r);return this.set(i*c,i*f,-i*(c*o+f*a)+o+t,-s*f,s*c,-s*(-f*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qc.makeScale(t,e)),this}rotate(t){return this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qc=new qt;function Fd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function K0(){let n=Da("canvas");return n.style.display="block",n}var lf={};function eo(n){n in lf||(lf[n]=!0,console.warn(n))}function j0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Q0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tg(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(n.r=mi(n.r),n.g=mi(n.g),n.b=mi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(n.r=er(n.r),n.g=er(n.g),n.b=er(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===zi?ac:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hf=[.64,.33,.3,.6,.15,.06],uf=[.2126,.7152,.0722],ff=[.3127,.329],df=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[mr]:{primaries:hf,whitePoint:ff,transfer:ac,toXYZ:df,fromXYZ:pf,luminanceCoefficients:uf,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:hf,whitePoint:ff,transfer:ae,toXYZ:df,fromXYZ:pf,luminanceCoefficients:uf,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var Fs,uh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=Da("canvas")),Fs.width=t.width,Fs.height=t.height;let i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},eg=0,Ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ng=0,an=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ps,s=ps,r=jn,o=ms,a=wn,c=xi,f=n.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Es(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fl:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case Ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fl:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case Ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=wd;an.DEFAULT_ANISOTROPY=1;var de=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,f=c[0],u=c[4],h=c[8],l=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(u-l)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+l)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(f+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(f+1)/2,y=(d+1)/2,w=(m+1)/2,x=(u+l)/4,A=(h+_)/4,C=(p+g)/4;return M>y&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=x/i,r=A/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=x/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=A/r,s=C/r),this.set(i,s,r,e),this}let E=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(l-u)*(l-u));return Math.abs(E)<.001&&(E=1),this.x=(g-p)/E,this.y=(h-_)/E,this.z=(l-u)/E,this.w=Math.acos((f+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends Wi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends fh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Na=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],f=i[s+1],u=i[s+2],h=i[s+3],l=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=f,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=l,t[e+1]=d,t[e+2]=p,t[e+3]=_;return}if(h!==_||c!==l||f!==d||u!==p){let g=1-a,m=c*l+f*d+u*p+h*_,E=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let w=Math.sqrt(M),x=Math.atan2(w,m*E);g=Math.sin(g*x)/w,a=Math.sin(a*x)/w}let y=a*E;if(c=c*g+l*y,f=f*g+d*y,u=u*g+p*y,h=h*g+_*y,g===1-a){let w=1/Math.sqrt(c*c+f*f+u*u+h*h);c*=w,f*=w,u*=w,h*=w}}t[e]=c,t[e+1]=f,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],f=i[s+2],u=i[s+3],h=r[o],l=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+c*d-f*l,t[e+1]=c*p+u*l+f*h-a*d,t[e+2]=f*p+u*d+a*l-c*h,t[e+3]=u*p-a*h-c*l-f*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,f=a(i/2),u=a(s/2),h=a(r/2),l=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=l*u*h+f*d*p,this._y=f*d*h-l*u*p,this._z=f*u*p+l*d*h,this._w=f*u*h-l*d*p;break;case"YXZ":this._x=l*u*h+f*d*p,this._y=f*d*h-l*u*p,this._z=f*u*p-l*d*h,this._w=f*u*h+l*d*p;break;case"ZXY":this._x=l*u*h-f*d*p,this._y=f*d*h+l*u*p,this._z=f*u*p+l*d*h,this._w=f*u*h-l*d*p;break;case"ZYX":this._x=l*u*h-f*d*p,this._y=f*d*h+l*u*p,this._z=f*u*p-l*d*h,this._w=f*u*h+l*d*p;break;case"YZX":this._x=l*u*h+f*d*p,this._y=f*d*h+l*u*p,this._z=f*u*p-l*d*h,this._w=f*u*h-l*d*p;break;case"XZY":this._x=l*u*h-f*d*p,this._y=f*d*h-l*u*p,this._z=f*u*p+l*d*h,this._w=f*u*h+l*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],f=e[2],u=e[6],h=e[10],l=i+a+h;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-f)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+f)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-f)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+f)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,f=e._z,u=e._w;return this._x=i*u+o*a+s*f-r*c,this._y=s*u+o*c+r*a-i*f,this._z=r*u+o*f+i*c-s*a,this._w=o*u-i*a-s*c-r*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let f=Math.sqrt(c),u=Math.atan2(f,a),h=Math.sin((1-e)*u)/f,l=Math.sin(e*u)/f;return this._w=o*h+this._w*l,this._x=i*h+this._x*l,this._y=s*h+this._y*l,this._z=r*h+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,f=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*f+o*h-a*u,this.y=i+c*u+a*f-r*h,this.z=s+c*h+r*u-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new z,mf=new Qn,ti=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),Jo.subVectors(this.max,Yr),Os.subVectors(t.a,Yr),Bs.subVectors(t.b,Yr),ks.subVectors(t.c,Yr),Ui.subVectors(Bs,Os),Ni.subVectors(ks,Bs),rs.subVectors(Os,ks);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-rs.z,rs.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,rs.z,0,-rs.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-rs.y,rs.x,0];return!Zc(e,Os,Bs,ks,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,Os,Bs,ks,Jo))?!1:(Ko.crossVectors(Ui,Ni),e=[Ko.x,Ko.y,Ko.z],Zc(e,Os,Bs,ks,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new z,new z,new z,new z,new z,new z,new z,new z],Nn=new z,Zo=new ti,Os=new z,Bs=new z,ks=new z,Ui=new z,Ni=new z,rs=new z,Yr=new z,Jo=new z,Ko=new z,os=new z;function Zc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=t.dot(os),f=e.dot(os),u=i.dot(os);if(Math.max(-Math.max(c,f,u),Math.min(c,f,u))>a)return!1}return!0}var ig=new ti,Zr=new z,Jc=new z,zn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ig.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Jc)),this.expandByPoint(Zr.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new z,Kc=new z,jo=new z,Fi=new z,jc=new z,Qo=new z,Qc=new z,xs=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Kc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=Fi.dot(this.direction),c=-Fi.dot(jo),f=Fi.lengthSq(),u=Math.abs(1-o*o),h,l,d,p;if(u>0)if(h=o*c-a,l=o*a-c,p=r*u,h>=0)if(l>=-p)if(l<=p){let _=1/u;h*=_,l*=_,d=h*(h+o*l+2*a)+l*(o*h+l+2*c)+f}else l=r,h=Math.max(0,-(o*l+a)),d=-h*h+l*(l+2*c)+f;else l=-r,h=Math.max(0,-(o*l+a)),d=-h*h+l*(l+2*c)+f;else l<=-p?(h=Math.max(0,-(-o*r+a)),l=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+l*(l+2*c)+f):l<=p?(h=0,l=Math.min(Math.max(-r,-c),r),d=l*(l+2*c)+f):(h=Math.max(0,-(o*r+a)),l=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+l*(l+2*c)+f);else l=o>0?-r:r,h=Math.max(0,-(o*l+a)),d=-h*h+l*(l+2*c)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Kc).addScaledVector(jo,l),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,f=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,l=this.origin;return f>=0?(i=(t.min.x-l.x)*f,s=(t.max.x-l.x)*f):(i=(t.max.x-l.x)*f,s=(t.min.x-l.x)*f),u>=0?(r=(t.min.y-l.y)*u,o=(t.max.y-l.y)*u):(r=(t.max.y-l.y)*u,o=(t.min.y-l.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-l.z)*h,c=(t.max.z-l.z)*h):(a=(t.max.z-l.z)*h,c=(t.min.z-l.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,r){jc.subVectors(e,t),Qo.subVectors(i,t),Qc.crossVectors(jc,Qo);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);let c=a*this.direction.dot(Qo.crossVectors(Fi,Qo));if(c<0)return null;let f=a*this.direction.dot(jc.cross(Fi));if(f<0||c+f>o)return null;let u=-a*Fi.dot(Qc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(t,e,i,s,r,o,a,c,f,u,h,l,d,p,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,f,u,h,l,d,p,_,g)}set(t,e,i,s,r,o,a,c,f,u,h,l,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=f,m[6]=u,m[10]=h,m[14]=l,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),f=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let l=o*u,d=o*h,p=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=f,e[1]=d+p*f,e[5]=l-_*f,e[9]=-a*c,e[2]=_-l*f,e[6]=p+d*f,e[10]=o*c}else if(t.order==="YXZ"){let l=c*u,d=c*h,p=f*u,_=f*h;e[0]=l+_*a,e[4]=p*a-d,e[8]=o*f,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=_+l*a,e[10]=o*c}else if(t.order==="ZXY"){let l=c*u,d=c*h,p=f*u,_=f*h;e[0]=l-_*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=_-l*a,e[2]=-o*f,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let l=o*u,d=o*h,p=a*u,_=a*h;e[0]=c*u,e[4]=p*f-d,e[8]=l*f+_,e[1]=c*h,e[5]=_*f+l,e[9]=d*f-p,e[2]=-f,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let l=o*c,d=o*f,p=a*c,_=a*f;e[0]=c*u,e[4]=_-l*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-f*u,e[6]=d*h+p,e[10]=l-_*h}else if(t.order==="XZY"){let l=o*c,d=o*f,p=a*c,_=a*f;e[0]=c*u,e[4]=-h,e[8]=f*u,e[1]=l*h+_,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=_*h+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sg,t,rg)}lookAt(t,e,i){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Oi.crossVectors(i,gn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Oi.crossVectors(i,gn)),Oi.normalize(),ta.crossVectors(gn,Oi),s[0]=Oi.x,s[4]=ta.x,s[8]=gn.x,s[1]=Oi.y,s[5]=ta.y,s[9]=gn.y,s[2]=Oi.z,s[6]=ta.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],f=i[12],u=i[1],h=i[5],l=i[9],d=i[13],p=i[2],_=i[6],g=i[10],m=i[14],E=i[3],M=i[7],y=i[11],w=i[15],x=s[0],A=s[4],C=s[8],b=s[12],T=s[1],R=s[5],U=s[9],v=s[13],S=s[2],P=s[6],N=s[10],B=s[14],D=s[3],Z=s[7],nt=s[11],J=s[15];return r[0]=o*x+a*T+c*S+f*D,r[4]=o*A+a*R+c*P+f*Z,r[8]=o*C+a*U+c*N+f*nt,r[12]=o*b+a*v+c*B+f*J,r[1]=u*x+h*T+l*S+d*D,r[5]=u*A+h*R+l*P+d*Z,r[9]=u*C+h*U+l*N+d*nt,r[13]=u*b+h*v+l*B+d*J,r[2]=p*x+_*T+g*S+m*D,r[6]=p*A+_*R+g*P+m*Z,r[10]=p*C+_*U+g*N+m*nt,r[14]=p*b+_*v+g*B+m*J,r[3]=E*x+M*T+y*S+w*D,r[7]=E*A+M*R+y*P+w*Z,r[11]=E*C+M*U+y*N+w*nt,r[15]=E*b+M*v+y*B+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],f=t[13],u=t[2],h=t[6],l=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*c*h-s*f*h-r*a*l+i*f*l+s*a*d-i*c*d)+_*(+e*c*d-e*f*l+r*o*l-s*o*d+s*f*u-r*c*u)+g*(+e*f*h-e*a*d-r*o*h+i*o*d+r*a*u-i*f*u)+m*(-s*a*u-e*c*h+e*a*l+s*o*h-i*o*l+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],f=t[7],u=t[8],h=t[9],l=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],E=h*g*f-_*l*f+_*c*d-a*g*d-h*c*m+a*l*m,M=p*l*f-u*g*f-p*c*d+o*g*d+u*c*m-o*l*m,y=u*_*f-p*h*f+p*a*d-o*_*d-u*a*m+o*h*m,w=p*h*c-u*_*c-p*a*l+o*_*l+u*a*g-o*h*g,x=e*E+i*M+s*y+r*w;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/x;return t[0]=E*A,t[1]=(_*l*r-h*g*r-_*s*d+i*g*d+h*s*m-i*l*m)*A,t[2]=(a*g*r-_*c*r+_*s*f-i*g*f-a*s*m+i*c*m)*A,t[3]=(h*c*r-a*l*r-h*s*f+i*l*f+a*s*d-i*c*d)*A,t[4]=M*A,t[5]=(u*g*r-p*l*r+p*s*d-e*g*d-u*s*m+e*l*m)*A,t[6]=(p*c*r-o*g*r-p*s*f+e*g*f+o*s*m-e*c*m)*A,t[7]=(o*l*r-u*c*r+u*s*f-e*l*f-o*s*d+e*c*d)*A,t[8]=y*A,t[9]=(p*h*r-u*_*r-p*i*d+e*_*d+u*i*m-e*h*m)*A,t[10]=(o*_*r-p*a*r+p*i*f-e*_*f-o*i*m+e*a*m)*A,t[11]=(u*a*r-o*h*r-u*i*f+e*h*f+o*i*d-e*a*d)*A,t[12]=w*A,t[13]=(u*_*s-p*h*s+p*i*l-e*_*l-u*i*g+e*h*g)*A,t[14]=(p*a*s-o*_*s-p*i*c+e*_*c+o*i*g-e*a*g)*A,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*l+e*a*l)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,f=r*o,u=r*a;return this.set(f*o+i,f*a-s*c,f*c+s*a,0,f*a+s*c,u*a+i,u*c-s*o,0,f*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,f=r+r,u=o+o,h=a+a,l=r*f,d=r*u,p=r*h,_=o*u,g=o*h,m=a*h,E=c*f,M=c*u,y=c*h,w=i.x,x=i.y,A=i.z;return s[0]=(1-(_+m))*w,s[1]=(d+y)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-y)*x,s[5]=(1-(l+m))*x,s[6]=(g+E)*x,s[7]=0,s[8]=(p+M)*A,s[9]=(g-E)*A,s[10]=(1-(l+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);let f=1/r,u=1/o,h=1/a;return Fn.elements[0]*=f,Fn.elements[1]*=f,Fn.elements[2]*=f,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,e.setFromRotationMatrix(Fn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=pi){let c=this.elements,f=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),l=(i+s)/(i-s),d,p;if(a===pi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===La)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=pi){let c=this.elements,f=1/(e-t),u=1/(i-s),h=1/(o-r),l=(e+t)*f,d=(i+s)*u,p,_;if(a===pi)p=(o+r)*h,_=-2*h;else if(a===La)p=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new z,Fn=new $t,sg=new z(0,0,0),rg=new z(1,1,1),Oi=new z,ta=new z,gn=new z,gf=new $t,xf=new Qn,cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],f=s[5],u=s[9],h=s[2],l=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,f),this._z=0);break;case"YXZ":this._x=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,f),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},og=0,_f=new z,Vs=new Qn,li=new $t,ea=new z,Jr=new z,ag=new z,cg=new Qn,vf=new z(1,0,0),yf=new z(0,1,0),Mf=new z(0,0,1),bf={type:"added"},lg={type:"removed"},Hs={type:"childadded",child:null},tl={type:"childremoved",child:null},ve=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new cn,i=new Qn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new qt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Jr,ea,this.up):li.lookAt(ea,Jr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(li),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lg),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,ag),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let f=0,u=c.length;f<u;f++){let h=c[f];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),f=o(t.textures),u=o(t.images),h=o(t.shapes),l=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),f.length>0&&(i.textures=f),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),l.length>0&&(i.skeletons=l),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let f in a){let u=a[f];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ve.DEFAULT_UP=new z(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new z,hi=new z,el=new z,ui=new z,Gs=new z,Ws=new z,Sf=new z,nl=new z,il=new z,sl=new z,rl=new de,ol=new de,al=new de,di=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){On.subVectors(s,e),hi.subVectors(i,e),el.subVectors(t,e);let o=On.dot(On),a=On.dot(hi),c=On.dot(el),f=hi.dot(hi),u=hi.dot(el),h=o*f-a*a;if(h===0)return r.set(0,0,0),null;let l=1/h,d=(f*c-a*u)*l,p=(o*u-a*c)*l;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,i),al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(t,e,i,s){return On.subVectors(i,e),hi.subVectors(t,e),On.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,i),Ws.subVectors(r,i),nl.subVectors(t,i);let c=Gs.dot(nl),f=Ws.dot(nl);if(c<=0&&f<=0)return e.copy(i);il.subVectors(t,s);let u=Gs.dot(il),h=Ws.dot(il);if(u>=0&&h<=u)return e.copy(s);let l=c*h-u*f;if(l<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Gs,o);sl.subVectors(t,r);let d=Gs.dot(sl),p=Ws.dot(sl);if(p>=0&&d<=p)return e.copy(r);let _=d*f-c*p;if(_<=0&&f>=0&&p<=0)return a=f/(f-p),e.copy(i).addScaledVector(Ws,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Sf.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Sf,a);let m=1/(g+_+l);return o=_*m,a=l*m,e.copy(i).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},na={h:0,s:0,l:0};function cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=ru(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cl(o,r,t+1/3),this.g=cl(o,r,t),this.b=cl(o,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=Od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return jt.fromWorkingColorSpace(Xe.copy(this),t),Math.round(De(Xe.r*255,0,255))*65536+Math.round(De(Xe.g*255,0,255))*256+Math.round(De(Xe.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,f,u=(a+o)/2;if(a===o)c=0,f=0;else{let h=o-a;switch(f=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=f,t.l=u,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=rn){jt.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(na);let i=so(Bi.h,na.h,e),s=so(Bi.s,na.s,e),r=so(Bi.l,na.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Mt;Mt.NAMES=Od;var hg=0,vi=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Es(),this.name="",this.blending=Qs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=Al,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tl&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Se=class extends vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new z,ia=new Ot,Be=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Js(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Js(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Js(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Js(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==of&&(t.usage=this.usage),t}};var cr=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},ug=0,Sn=new $t,ll=new ve,Xs=new z,xn=new ti,Kr=new ti,Le=new z,ie=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fd(t)?Fa:cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(xn.min,Kr.min),xn.expandByPoint(Le),Le.addVectors(xn.max,Kr.max),xn.expandByPoint(Le)):(xn.expandByPoint(Kr.min),xn.expandByPoint(Kr.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let f=0,u=a.count;f<u;f++)Le.fromBufferAttribute(a,f),c&&(Xs.fromBufferAttribute(t,f),Le.add(Xs)),s=Math.max(s,i.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new z,c[C]=new z;let f=new z,u=new z,h=new z,l=new Ot,d=new Ot,p=new Ot,_=new z,g=new z;function m(C,b,T){f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,T),l.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,T),u.sub(f),h.sub(f),d.sub(l),p.sub(l);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(_.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(R),a[C].add(_),a[b].add(_),a[T].add(_),c[C].add(g),c[b].add(g),c[T].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,b=E.length;C<b;++C){let T=E[C],R=T.start,U=T.count;for(let v=R,S=R+U;v<S;v+=3)m(t.getX(v+0),t.getX(v+1),t.getX(v+2))}let M=new z,y=new z,w=new z,x=new z;function A(C){w.fromBufferAttribute(s,C),x.copy(w);let b=a[C];M.copy(b),M.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(x,b);let R=y.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,b=E.length;C<b;++C){let T=E[C],R=T.start,U=T.count;for(let v=R,S=R+U;v<S;v+=3)A(t.getX(v+0)),A(t.getX(v+1)),A(t.getX(v+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let l=0,d=i.count;l<d;l++)i.setXYZ(l,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,f=new z,u=new z,h=new z;if(t)for(let l=0,d=t.count;l<d;l+=3){let p=t.getX(l+0),_=t.getX(l+1),g=t.getX(l+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),f.fromBufferAttribute(i,g),a.add(u),c.add(u),f.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,f.x,f.y,f.z)}else for(let l=0,d=e.count;l<d;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(l+0,u.x,u.y,u.z),i.setXYZ(l+1,u.x,u.y,u.z),i.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let f=a.array,u=a.itemSize,h=a.normalized,l=new f.constructor(c.length*u),d=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let m=0;m<u;m++)l[p++]=f[d++]}return new Be(l,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],f=t(c,i);e.setAttribute(a,f)}let r=this.morphAttributes;for(let a in r){let c=[],f=r[a];for(let u=0,h=f.length;u<h;u++){let l=f[u],d=t(l,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let f=i[c];t.data.attributes[c]=f.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],u=[];for(let h=0,l=f.length;h<l;h++){let d=f[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let f in s){let u=s[f];this.setAttribute(f,u.clone(e))}let r=t.morphAttributes;for(let f in r){let u=[],h=r[f];for(let l=0,d=h.length;l<d;l++)u.push(h[l].clone(e));this.morphAttributes[f]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let f=0,u=o.length;f<u;f++){let h=o[f];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new $t,as=new xs,sa=new zn,Tf=new z,ra=new z,oa=new z,aa=new z,hl=new z,ca=new z,Af=new z,la=new z,Zt=class extends ve{constructor(t=new ie,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let c=0,f=r.length;c<f;c++){let u=a[c],h=r[c];u!==0&&(hl.fromBufferAttribute(h,t),o?ca.addScaledVector(hl,u):ca.addScaledVector(hl.sub(e),u))}e.add(ca)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(sa.containsPoint(as.origin)===!1&&(as.intersectSphere(sa,Tf)===null||as.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(wf.copy(r).invert(),as.copy(t.ray).applyMatrix4(wf),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,f=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,l=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=l.length;p<_;p++){let g=l[p],m=o[g.materialIndex],E=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=E,w=M;y<w;y+=3){let x=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=ha(this,m,t,i,f,u,h,x,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let E=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=ha(this,o,t,i,f,u,h,E,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=l.length;p<_;p++){let g=l[p],m=o[g.materialIndex],E=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=E,w=M;y<w;y+=3){let x=y,A=y+1,C=y+2;s=ha(this,m,t,i,f,u,h,x,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let E=g,M=g+1,y=g+2;s=ha(this,o,t,i,f,u,h,E,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function fg(n,t,e,i,s,r,o,a){let c;if(t.side===on?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Gi,a),c===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(la);return f<e.near||f>e.far?null:{distance:f,point:la.clone(),object:n}}function ha(n,t,e,i,s,r,o,a,c,f){n.getVertexPosition(a,ra),n.getVertexPosition(c,oa),n.getVertexPosition(f,aa);let u=fg(n,t,e,i,ra,oa,aa,Af);if(u){let h=new z;di.getBarycoord(Af,ra,oa,aa,h),s&&(u.uv=di.getInterpolatedAttribute(s,a,c,f,h,new Ot)),r&&(u.uv1=di.getInterpolatedAttribute(r,a,c,f,h,new Ot)),o&&(u.normal=di.getInterpolatedAttribute(o,a,c,f,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let l={a,b:c,c:f,normal:new z,materialIndex:0};di.getNormal(ra,oa,aa,l.normal),u.face=l,u.barycoord=h}return u}var me=class n extends ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],f=[],u=[],h=[],l=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function p(_,g,m,E,M,y,w,x,A,C,b){let T=y/A,R=w/C,U=y/2,v=w/2,S=x/2,P=A+1,N=C+1,B=0,D=0,Z=new z;for(let nt=0;nt<N;nt++){let J=nt*R-v;for(let ct=0;ct<P;ct++){let V=ct*T-U;Z[_]=V*E,Z[g]=J*M,Z[m]=S,f.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[m]=x>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(ct/A),h.push(1-nt/C),B+=1}}for(let nt=0;nt<C;nt++)for(let J=0;J<A;J++){let ct=l+J+P*nt,V=l+J+P*(nt+1),k=l+(J+1)+P*(nt+1),F=l+(J+1)+P*nt;c.push(ct,V,F),c.push(V,k,F),D+=6}a.addGroup(d,D,b),d+=D,l+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function dg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var pg={clone:lr,merge:Ze},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=dg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Oa=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new z,Ef=new Ot,Cf=new Ot,_n=class extends Oa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,Cf),e.subVectors(Cf,Ef)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,f=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/f,s*=o.width/c,i*=o.height/f}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,$s=1,ph=class extends ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(qs,$s,t,e);s.layers=this.layers,this.add(s);let r=new _n(qs,$s,t,e);r.layers=this.layers,this.add(r);let o=new _n(qs,$s,t,e);o.layers=this.layers,this.add(o);let a=new _n(qs,$s,t,e);a.layers=this.layers,this.add(a);let c=new _n(qs,$s,t,e);c.layers=this.layers,this.add(c);let f=new _n(qs,$s,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let f of e)this.remove(f);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,f,u]=this.children,h=t.getRenderTarget(),l=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,f),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,l,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ba=class extends an{constructor(t,e,i,s,r,o,a,c,f,u){t=t!==void 0?t:[],e=e!==void 0?e:sr,super(t,e,i,s,r,o,a,c,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mh=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ba(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Vi});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=jn),new ph(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ul=new z,xg=new z,_g=new qt,Bn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ul.subVectors(i,e).cross(xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ul),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_g.getNormalMatrix(t),s=this.coplanarPoint(ul).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new zn,ua=new z,uo=class{constructor(t=new Bn,e=new Bn,i=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],f=s[4],u=s[5],h=s[6],l=s[7],d=s[8],p=s[9],_=s[10],g=s[11],m=s[12],E=s[13],M=s[14],y=s[15];if(i[0].setComponents(c-r,l-f,g-d,y-m).normalize(),i[1].setComponents(c+r,l+f,g+d,y+m).normalize(),i[2].setComponents(c+o,l+u,g+p,y+E).normalize(),i[3].setComponents(c-o,l-u,g-p,y-E).normalize(),i[4].setComponents(c-a,l-h,g-_,y-M).normalize(),e===pi)i[5].setComponents(c+a,l+h,g+_,y+M).normalize();else if(e===La)i[5].setComponents(a,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vg(n){let t=new WeakMap;function e(a,c){let f=a.array,u=a.usage,h=f.byteLength,l=n.createBuffer();n.bindBuffer(c,l),n.bufferData(c,f,u),a.onUploadCallback();let d;if(f instanceof Float32Array)d=n.FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=n.SHORT;else if(f instanceof Uint32Array)d=n.UNSIGNED_INT;else if(f instanceof Int32Array)d=n.INT;else if(f instanceof Int8Array)d=n.BYTE;else if(f instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:l,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,f){let u=c.array,h=c.updateRanges;if(n.bindBuffer(f,a),h.length===0)n.bufferSubData(f,0,u);else{h.sort((d,p)=>d.start-p.start);let l=0;for(let d=1;d<h.length;d++){let p=h[l],_=h[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++l,h[l]=_)}h.length=l+1;for(let d=0,p=h.length;d<p;d++){let _=h[d];n.bufferSubData(f,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let f=t.get(a);if(f===void 0)t.set(a,e(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,a,c),f.version=a.version}}return{get:s,remove:r,update:o}}var ln=class n extends ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),f=a+1,u=c+1,h=t/a,l=e/c,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let E=m*l-o;for(let M=0;M<f;M++){let y=M*h-r;p.push(y,-E,0),_.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let E=0;E<a;E++){let M=E+f*m,y=E+f*(m+1),w=E+1+f*(m+1),x=E+1+f*m;d.push(M,y,x),d.push(y,w,x)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gg=`#define PI 3.141592653589793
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
} // validated`,Wg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x1=`PhysicalMaterial material;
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
#endif`,_1=`struct PhysicalMaterial {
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
}`,v1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Ex=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Nx=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Gx=`#define STANDARD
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,qx=`#define TOON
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
}`,$x=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:yg,alphahash_pars_fragment:Mg,alphamap_fragment:bg,alphamap_pars_fragment:Sg,alphatest_fragment:wg,alphatest_pars_fragment:Tg,aomap_fragment:Ag,aomap_pars_fragment:Eg,batching_pars_vertex:Cg,batching_vertex:Rg,begin_vertex:Ig,beginnormal_vertex:Pg,bsdfs:Lg,iridescence_fragment:Dg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Ng,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Bg,color_fragment:kg,color_pars_fragment:zg,color_pars_vertex:Vg,color_vertex:Hg,common:Gg,cube_uv_reflection_fragment:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:qg,displacementmap_vertex:$g,emissivemap_fragment:Yg,emissivemap_pars_fragment:Zg,colorspace_fragment:Jg,colorspace_pars_fragment:Kg,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:t1,envmap_pars_vertex:e1,envmap_physical_pars_fragment:f1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:o1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:c1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:d1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:x1,lights_physical_pars_fragment:_1,lights_fragment_begin:v1,lights_fragment_maps:y1,lights_fragment_end:M1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:w1,logdepthbuf_vertex:T1,map_fragment:A1,map_pars_fragment:E1,map_particle_fragment:C1,map_particle_pars_fragment:R1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:P1,morphinstance_vertex:L1,morphcolor_vertex:D1,morphnormal_vertex:U1,morphtarget_pars_vertex:N1,morphtarget_vertex:F1,normal_fragment_begin:O1,normal_fragment_maps:B1,normal_pars_fragment:k1,normal_pars_vertex:z1,normal_vertex:V1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:$1,packing:Y1,premultiplied_alpha_fragment:Z1,project_vertex:J1,dithering_fragment:K1,dithering_pars_fragment:j1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ox,skinning_vertex:ax,skinnormal_vertex:cx,specularmap_fragment:lx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:fx,transmission_fragment:dx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:xx,worldpos_vertex:_x,background_vert:vx,background_frag:yx,backgroundCube_vert:Mx,backgroundCube_frag:bx,cube_vert:Sx,cube_frag:wx,depth_vert:Tx,depth_frag:Ax,distanceRGBA_vert:Ex,distanceRGBA_frag:Cx,equirect_vert:Rx,equirect_frag:Ix,linedashed_vert:Px,linedashed_frag:Lx,meshbasic_vert:Dx,meshbasic_frag:Ux,meshlambert_vert:Nx,meshlambert_frag:Fx,meshmatcap_vert:Ox,meshmatcap_frag:Bx,meshnormal_vert:kx,meshnormal_frag:zx,meshphong_vert:Vx,meshphong_frag:Hx,meshphysical_vert:Gx,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:$x,points_frag:Yx,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:Kx,sprite_frag:jx},yt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Kn={basic:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ze([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ze([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ze([yt.points,yt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ze([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ze([yt.common,yt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ze([yt.sprite,yt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ze([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ze([yt.lights,yt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Kn.physical={uniforms:Ze([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var fa={r:0,b:0,g:0},ls=new cn,Qx=new $t;function t_(n,t,e,i,s,r,o){let a=new Mt(0),c=r===!0?0:1,f,u,h=null,l=0,d=null;function p(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function _(E){let M=!1,y=p(E);y===null?m(a,c):y&&y.isColor&&(m(y,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(E,M){let y=p(M);y&&(y.isCubeTexture||y.mapping===oc)?(u===void 0&&(u=new Zt(new me(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:lr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,x,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ls.copy(M.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(ls)),u.material.toneMapped=jt.getTransfer(y.colorSpace)!==ae,(h!==y||l!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,l=y.version,d=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(f===void 0&&(f=new Zt(new ln(2,2),new yn({name:"BackgroundMaterial",uniforms:lr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=y,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.toneMapped=jt.getTransfer(y.colorSpace)!==ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),f.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||l!==y.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=y,l=y.version,d=n.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null))}function m(E,M){E.getRGB(fa,Bd(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,m(a,c)},render:_,addToRenderList:g}}function e_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=l(null),r=s,o=!1;function a(T,R,U,v,S){let P=!1,N=h(v,U,R);r!==N&&(r=N,f(r.object)),P=d(T,v,U,S),P&&p(T,v,U,S),S!==null&&t.update(S,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,y(T,R,U,v),S!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function c(){return n.createVertexArray()}function f(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,R,U){let v=U.wireframe===!0,S=i[T.id];S===void 0&&(S={},i[T.id]=S);let P=S[R.id];P===void 0&&(P={},S[R.id]=P);let N=P[v];return N===void 0&&(N=l(c()),P[v]=N),N}function l(T){let R=[],U=[],v=[];for(let S=0;S<e;S++)R[S]=0,U[S]=0,v[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:v,object:T,attributes:{},index:null}}function d(T,R,U,v){let S=r.attributes,P=R.attributes,N=0,B=U.getAttributes();for(let D in B)if(B[D].location>=0){let nt=S[D],J=P[D];if(J===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(J=T.instanceColor)),nt===void 0||nt.attribute!==J||J&&nt.data!==J.data)return!0;N++}return r.attributesNum!==N||r.index!==v}function p(T,R,U,v){let S={},P=R.attributes,N=0,B=U.getAttributes();for(let D in B)if(B[D].location>=0){let nt=P[D];nt===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(nt=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(nt=T.instanceColor));let J={};J.attribute=nt,nt&&nt.data&&(J.data=nt.data),S[D]=J,N++}r.attributes=S,r.attributesNum=N,r.index=v}function _(){let T=r.newAttributes;for(let R=0,U=T.length;R<U;R++)T[R]=0}function g(T){m(T,0)}function m(T,R){let U=r.newAttributes,v=r.enabledAttributes,S=r.attributeDivisors;U[T]=1,v[T]===0&&(n.enableVertexAttribArray(T),v[T]=1),S[T]!==R&&(n.vertexAttribDivisor(T,R),S[T]=R)}function E(){let T=r.newAttributes,R=r.enabledAttributes;for(let U=0,v=R.length;U<v;U++)R[U]!==T[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function M(T,R,U,v,S,P,N){N===!0?n.vertexAttribIPointer(T,R,U,S,P):n.vertexAttribPointer(T,R,U,v,S,P)}function y(T,R,U,v){_();let S=v.attributes,P=U.getAttributes(),N=R.defaultAttributeValues;for(let B in P){let D=P[B];if(D.location>=0){let Z=S[B];if(Z===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let nt=Z.normalized,J=Z.itemSize,ct=t.get(Z);if(ct===void 0)continue;let V=ct.buffer,k=ct.type,F=ct.bytesPerElement,Y=k===n.INT||k===n.UNSIGNED_INT||Z.gpuType===jh;if(Z.isInterleavedBufferAttribute){let Q=Z.data,st=Q.stride,ht=Z.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<D.locationSize;mt++)m(D.location+mt,Q.meshPerAttribute);T.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<D.locationSize;mt++)g(D.location+mt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let mt=0;mt<D.locationSize;mt++)M(D.location+mt,J/D.locationSize,k,nt,st*F,(ht+J/D.locationSize*mt)*F,Y)}else{if(Z.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q,Z.meshPerAttribute);T.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Q=0;Q<D.locationSize;Q++)g(D.location+Q);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Q=0;Q<D.locationSize;Q++)M(D.location+Q,J/D.locationSize,k,nt,J*F,J/D.locationSize*Q*F,Y)}}else if(N!==void 0){let nt=N[B];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(D.location,nt);break;case 3:n.vertexAttrib3fv(D.location,nt);break;case 4:n.vertexAttrib4fv(D.location,nt);break;default:n.vertexAttrib1fv(D.location,nt)}}}}E()}function w(){C();for(let T in i){let R=i[T];for(let U in R){let v=R[U];for(let S in v)u(v[S].object),delete v[S];delete R[U]}delete i[T]}}function x(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let U in R){let v=R[U];for(let S in v)u(v[S].object),delete v[S];delete R[U]}delete i[T.id]}function A(T){for(let R in i){let U=i[R];if(U[T.id]===void 0)continue;let v=U[T.id];for(let S in v)u(v[S].object),delete v[S];delete U[T.id]}}function C(){b(),o=!0,r!==s&&(r=s,f(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function n_(n,t,e){let i;function s(f){i=f}function r(f,u){n.drawArrays(i,f,u),e.update(u,i,1)}function o(f,u,h){h!==0&&(n.drawArraysInstanced(i,f,u,h),e.update(u,i,h))}function a(f,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];e.update(d,i,1)}function c(f,u,h,l){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)o(f[p],u[p],l[p]);else{d.multiDrawArraysInstancedWEBGL(i,f,0,u,0,l,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_]*l[_];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function i_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==xi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",u=c(f);u!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let h=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,x=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:h,reverseDepthBuffer:l,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:w,maxSamples:x}}function s_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Bn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,l){let d=h.length!==0||l||i!==0||s;return s=l,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,l){e=u(h,l,0)},this.setState=function(h,l,d){let p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):f();else{let E=r?0:i,M=E*4,y=m.clippingState||null;c.value=y,y=u(p,l,M,d);for(let w=0;w!==M;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,l,d,p){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=d+_*4,E=l.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==_;++M,y+=4)o.copy(h[M]).applyMatrix4(E,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function r_(n){let t=new WeakMap;function e(o,a){return a===Ul?o.mapping=sr:a===Nl&&(o.mapping=rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ul||a===Nl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let f=new mh(c.height);return f.fromEquirectangularTexture(n,o),t.set(o,f),o.addEventListener("dispose",s),e(f.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var hr=class extends Oa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,o=r+f*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ks=4,Rf=[.125,.215,.35,.446,.526,.582],ds=20,fl=new hr,If=new Mt,dl=null,pl=0,ml=0,gl=!1,us=(1+Math.sqrt(5))/2,Ys=1/us,Pf=[new z(-us,Ys,0),new z(us,Ys,0),new z(-Ys,0,us),new z(Ys,0,us),new z(0,us,-Ys),new z(0,us,Ys),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],ka=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,pl,ml),this._renderer.xr.enabled=gl,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:Mo,format:wn,colorSpace:mr,depthBuffer:!1},s=Lf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o_(r)),this._blurMaterial=a_(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,fl)}_sceneToCubeUV(t,e,i,s){let a=new _n(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,l=u.toneMapping;u.getClearColor(If),u.toneMapping=Hi,u.autoClear=!1;let d=new Se({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),p=new Zt(new me,d),_=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(If),_=!0);for(let m=0;m<6;m++){let E=m%3;E===0?(a.up.set(0,c[m],0),a.lookAt(f[m],0,0)):E===1?(a.up.set(0,0,c[m]),a.lookAt(0,f[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,f[m]));let M=this._cubeSize;da(s,E*M,m>2?M:0,M,M),u.setRenderTarget(s),_&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=l,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;da(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,fl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Zt(this._lodPlanes[s],f),l=f.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ds-1),_=r/p,g=isFinite(r)?1+Math.floor(u*_):ds;g>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);let m=[],E=0;for(let A=0;A<ds;++A){let C=A/_,b=Math.exp(-C*C/2);m.push(b),A===0?E+=b:A<g&&(E+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/E;l.envMap.value=t.texture,l.samples.value=g,l.weights.value=m,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);let{_lodMax:M}=this;l.dTheta.value=p,l.mipInt.value=M-i;let y=this._sizeLods[s],w=3*y*(s>M-Ks?s-M+Ks:0),x=4*(this._cubeSize-y);da(e,w,x,3*y,2*y),c.setRenderTarget(e),c.render(h,fl)}};function o_(n){let t=[],e=[],i=[],s=n,r=n-Ks+1+Rf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Ks?c=Rf[o-n+Ks-1]:o===0&&(c=0),i.push(c);let f=1/(a-2),u=-f,h=1+f,l=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,_=3,g=2,m=1,E=new Float32Array(_*p*d),M=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let x=0;x<d;x++){let A=x%3*2/3-1,C=x>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];E.set(b,_*p*x),M.set(l,g*p*x);let T=[x,x,x,x,x,x];y.set(T,m*p*x)}let w=new ie;w.setAttribute("position",new Be(E,_)),w.setAttribute("uv",new Be(M,g)),w.setAttribute("faceIndex",new Be(y,m)),t.push(w),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lf(n,t,e){let i=new _i(n,t,e);return i.texture.mapping=oc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function a_(n,t,e){let i=new Float32Array(ds),s=new z(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Df(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Uf(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function ou(){return`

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
	`}function c_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,f=c===Ul||c===Nl,u=c===sr||c===rr;if(f||u){let h=t.get(a),l=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return e===null&&(e=new ka(n)),h=f?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return f&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ka(n)),h=f?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,f=6;for(let u=0;u<f;u++)a[u]!==void 0&&c++;return c===f}function r(a){let c=a.target;c.removeEventListener("dispose",r);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function l_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&eo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function h_(n,t,e,i){let s={},r=new WeakMap;function o(h){let l=h.target;l.index!==null&&t.remove(l.index);for(let p in l.attributes)t.remove(l.attributes[p]);for(let p in l.morphAttributes){let _=l.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}l.removeEventListener("dispose",o),delete s[l.id];let d=r.get(l);d&&(t.remove(d),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function a(h,l){return s[l.id]===!0||(l.addEventListener("dispose",o),s[l.id]=!0,e.memory.geometries++),l}function c(h){let l=h.attributes;for(let p in l)t.update(l[p],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let p in d){let _=d[p];for(let g=0,m=_.length;g<m;g++)t.update(_[g],n.ARRAY_BUFFER)}}function f(h){let l=[],d=h.index,p=h.attributes.position,_=0;if(d!==null){let E=d.array;_=d.version;for(let M=0,y=E.length;M<y;M+=3){let w=E[M+0],x=E[M+1],A=E[M+2];l.push(w,x,x,A,A,w)}}else if(p!==void 0){let E=p.array;_=p.version;for(let M=0,y=E.length/3-1;M<y;M+=3){let w=M+0,x=M+1,A=M+2;l.push(w,x,x,A,A,w)}}else return;let g=new(Fd(l)?Fa:cr)(l,1);g.version=_;let m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){let l=r.get(h);if(l){let d=h.index;d!==null&&l.version<d.version&&f(h)}else f(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function u_(n,t,e){let i;function s(l){i=l}let r,o;function a(l){r=l.type,o=l.bytesPerElement}function c(l,d){n.drawElements(i,d,r,l*o),e.update(d,i,1)}function f(l,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,l*o,p),e.update(d,i,p))}function u(l,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,l,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function h(l,d,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<l.length;m++)f(l[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,l,0,_,0,p);let m=0;for(let E=0;E<p;E++)m+=d[E]*_[E];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function f_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function d_(n,t,e){let i=new WeakMap,s=new de;function r(o,a,c){let f=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,l=i.get(a);if(l===void 0||l.count!==h){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};l!==void 0&&l.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let x=new Float32Array(y*w*4*h),A=new Na(x,y,w,h);A.type=kn,A.needsUpdate=!0;let C=M*4;for(let T=0;T<h;T++){let R=g[T],U=m[T],v=E[T],S=y*w*4*T;for(let P=0;P<R.count;P++){let N=P*C;d===!0&&(s.fromBufferAttribute(R,P),x[S+N+0]=s.x,x[S+N+1]=s.y,x[S+N+2]=s.z,x[S+N+3]=0),p===!0&&(s.fromBufferAttribute(U,P),x[S+N+4]=s.x,x[S+N+5]=s.y,x[S+N+6]=s.z,x[S+N+7]=0),_===!0&&(s.fromBufferAttribute(v,P),x[S+N+8]=s.x,x[S+N+9]=s.y,x[S+N+10]=s.z,x[S+N+11]=v.itemSize===4?s.w:1)}}l={count:h,texture:A,size:new Ot(y,w)},i.set(a,l),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<f.length;_++)d+=f[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",f)}c.getUniforms().setValue(n,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",l.size)}return{update:r}}function p_(n,t,e,i){let s=new WeakMap;function r(c){let f=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==f&&(t.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let l=c.skeleton;s.get(l)!==f&&(l.update(),s.set(l,f))}return h}function o(){s=new WeakMap}function a(c){let f=c.target;f.removeEventListener("dispose",a),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:o}}var za=class extends an{constructor(t,e,i,s,r,o,a,c,f,u=tr){if(u!==tr&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===tr&&(i=gs),i===void 0&&u===ar&&(i=or),super(null,s,r,o,a,c,u,i,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vn,this.minFilter=c!==void 0?c:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zd=new an,Nf=new za(1,1),Vd=new Na,Hd=new dh,Gd=new Ba,Ff=[],Of=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function gr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cc(n,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function v_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;zf.set(i),n.uniformMatrix2fv(this.addr,!1,zf),Ie(e,i)}}function y_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;kf.set(i),n.uniformMatrix3fv(this.addr,!1,kf),Ie(e,i)}}function M_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;Bf.set(i),n.uniformMatrix4fv(this.addr,!1,Bf),Ie(e,i)}}function b_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function A_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function C_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function I_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nf.compareFunction=Nd,r=Nf):r=zd,e.setTexture2D(t||r,s)}function P_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hd,s)}function L_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gd,s)}function D_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vd,s)}function U_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return E_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function N_(n,t){n.uniform1fv(this.addr,t)}function F_(n,t){let e=gr(t,this.size,2);n.uniform2fv(this.addr,e)}function O_(n,t){let e=gr(t,this.size,3);n.uniform3fv(this.addr,e)}function B_(n,t){let e=gr(t,this.size,4);n.uniform4fv(this.addr,e)}function k_(n,t){let e=gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z_(n,t){let e=gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function V_(n,t){let e=gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function H_(n,t){n.uniform1iv(this.addr,t)}function G_(n,t){n.uniform2iv(this.addr,t)}function W_(n,t){n.uniform3iv(this.addr,t)}function X_(n,t){n.uniform4iv(this.addr,t)}function q_(n,t){n.uniform1uiv(this.addr,t)}function $_(n,t){n.uniform2uiv(this.addr,t)}function Y_(n,t){n.uniform3uiv(this.addr,t)}function Z_(n,t){n.uniform4uiv(this.addr,t)}function J_(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zd,r[o])}function K_(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hd,r[o])}function j_(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gd,r[o])}function Q_(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vd,r[o])}function tv(n){switch(n){case 5126:return N_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return k_;case 35675:return z_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return $_;case 36295:return Y_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}var gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=U_(e.type)}},xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tv(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},xl=/(\w+)(\])?(\[|\.)?/g;function Vf(n,t){n.seq.push(t),n.map[t.id]=t}function ev(n,t,e){let i=n.name,s=i.length;for(xl.lastIndex=0;;){let r=xl.exec(i),o=xl.lastIndex,a=r[1],c=r[2]==="]",f=r[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===s){Vf(e,f===void 0?new gh(a,n,t):new xh(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new _h(a),Vf(e,h)),e=h}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ev(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Hf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var nv=37297,iv=0;function sv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Gf=new qt;function rv(n){jt._getMatrix(Gf,jt.workingColorSpace,n);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case ac:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+sv(n.getShaderSource(t),o)}else return s}function ov(n,t){let e=rv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function av(n,t){let e;switch(t){case g0:e="Linear";break;case x0:e="Reinhard";break;case _0:e="Cineon";break;case v0:e="ACESFilmic";break;case M0:e="AgX";break;case b0:e="Neutral";break;case y0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new z;function cv(){jt.getLuminanceCoefficients(pa);let n=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function hv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function uv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function no(n){return n!==""}function Xf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(fv,pv)}var dv=new Map;function pv(n,t){let e=Yt[t];if(e===void 0){let i=dv.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vh(e)}var mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(n){return n.replace(mv,gv)}function gv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function xv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function _v(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case oc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function yv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sd:t="ENVMAP_BLENDING_MULTIPLY";break;case p0:t="ENVMAP_BLENDING_MIX";break;case m0:t="ENVMAP_BLENDING_ADD";break}return t}function Mv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function bv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=xv(e),f=_v(e),u=vv(e),h=yv(e),l=Mv(e),d=lv(e),p=hv(r),_=s.createProgram(),g,m,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(no).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(no).join(`
`),m.length>0&&(m+=`
`)):(g=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,ov("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=vh(o),o=Xf(o,e),o=qf(o,e),a=vh(a),a=Xf(a,e),a=qf(a,e),o=$f(o),a=$f(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=E+g+o,y=E+m+a,w=Hf(s,s.VERTEX_SHADER,M),x=Hf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,w),s.attachShader(_,x),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(_).trim(),v=s.getShaderInfoLog(w).trim(),S=s.getShaderInfoLog(x).trim(),P=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,x);else{let B=Wf(s,w,"vertex"),D=Wf(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+B+`
`+D)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(v===""||S==="")&&(N=!1);N&&(R.diagnostics={runnable:P,programLog:U,vertexShader:{log:v,prefix:g},fragmentShader:{log:S,prefix:m}})}s.deleteShader(w),s.deleteShader(x),C=new nr(s,_),b=uv(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,nv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=x,this}var Sv=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mh(t),e.set(t,i)),i}},Mh=class{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}};function wv(n,t,e,i,s,r,o){let a=new ho,c=new yh,f=new Set,u=[],h=s.logarithmicDepthBuffer,l=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return f.add(b),b===0?"uv":`uv${b}`}function g(b,T,R,U,v){let S=U.fog,P=v.geometry,N=b.isMeshStandardMaterial?U.environment:null,B=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),D=B&&B.mapping===oc?B.image.height:null,Z=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let nt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=nt!==void 0?nt.length:0,ct=0;P.morphAttributes.position!==void 0&&(ct=1),P.morphAttributes.normal!==void 0&&(ct=2),P.morphAttributes.color!==void 0&&(ct=3);let V,k,F,Y;if(Z){let re=Kn[Z];V=re.vertexShader,k=re.fragmentShader}else V=b.vertexShader,k=b.fragmentShader,c.update(b),F=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);let Q=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),ht=v.isInstancedMesh===!0,mt=v.isBatchedMesh===!0,Et=!!b.map,bt=!!b.matcap,kt=!!B,H=!!b.aoMap,rt=!!b.lightMap,lt=!!b.bumpMap,tt=!!b.normalMap,ut=!!b.displacementMap,It=!!b.emissiveMap,pt=!!b.metalnessMap,O=!!b.roughnessMap,I=b.anisotropy>0,q=b.clearcoat>0,it=b.dispersion>0,ft=b.iridescence>0,ot=b.sheen>0,Pt=b.transmission>0,_t=I&&!!b.anisotropyMap,Rt=q&&!!b.clearcoatMap,Kt=q&&!!b.clearcoatNormalMap,$=q&&!!b.clearcoatRoughnessMap,dt=ft&&!!b.iridescenceMap,Lt=ft&&!!b.iridescenceThicknessMap,zt=ot&&!!b.sheenColorMap,wt=ot&&!!b.sheenRoughnessMap,Jt=!!b.specularMap,Vt=!!b.specularColorMap,se=!!b.specularIntensityMap,G=Pt&&!!b.transmissionMap,vt=Pt&&!!b.thicknessMap,et=!!b.gradientMap,at=!!b.alphaMap,St=b.alphaTest>0,Tt=!!b.alphaHash,Wt=!!b.extensions,_e=Hi;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_e=n.toneMapping);let Ge={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:V,fragmentShader:k,defines:b.defines,customVertexShaderID:F,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:mt,batchingColor:mt&&v._colorsTexture!==null,instancing:ht,instancingColor:ht&&v.instanceColor!==null,instancingMorph:ht&&v.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:mr,alphaToCoverage:!!b.alphaToCoverage,map:Et,matcap:bt,envMap:kt,envMapMode:kt&&B.mapping,envMapCubeUVHeight:D,aoMap:H,lightMap:rt,bumpMap:lt,normalMap:tt,displacementMap:l&&ut,emissiveMap:It,normalMapObjectSpace:tt&&b.normalMapType===E0,normalMapTangentSpace:tt&&b.normalMapType===Ud,metalnessMap:pt,roughnessMap:O,anisotropy:I,anisotropyMap:_t,clearcoat:q,clearcoatMap:Rt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:$,dispersion:it,iridescence:ft,iridescenceMap:dt,iridescenceThicknessMap:Lt,sheen:ot,sheenColorMap:zt,sheenRoughnessMap:wt,specularMap:Jt,specularColorMap:Vt,specularIntensityMap:se,transmission:Pt,transmissionMap:G,thicknessMap:vt,gradientMap:et,opaque:b.transparent===!1&&b.blending===Qs&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:St,alphaHash:Tt,combine:b.combine,mapUv:Et&&_(b.map.channel),aoMapUv:H&&_(b.aoMap.channel),lightMapUv:rt&&_(b.lightMap.channel),bumpMapUv:lt&&_(b.bumpMap.channel),normalMapUv:tt&&_(b.normalMap.channel),displacementMapUv:ut&&_(b.displacementMap.channel),emissiveMapUv:It&&_(b.emissiveMap.channel),metalnessMapUv:pt&&_(b.metalnessMap.channel),roughnessMapUv:O&&_(b.roughnessMap.channel),anisotropyMapUv:_t&&_(b.anisotropyMap.channel),clearcoatMapUv:Rt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(b.sheenRoughnessMap.channel),specularMapUv:Jt&&_(b.specularMap.channel),specularColorMapUv:Vt&&_(b.specularColorMap.channel),specularIntensityMapUv:se&&_(b.specularIntensityMap.channel),transmissionMapUv:G&&_(b.transmissionMap.channel),thicknessMapUv:vt&&_(b.thicknessMap.channel),alphaMapUv:at&&_(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(tt||I),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!P.attributes.uv&&(Et||at),fog:!!S,useFog:b.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:st,skinning:v.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ct,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:Et&&b.map.isVideoTexture===!0&&jt.getTransfer(b.map.colorSpace)===ae,decodeVideoTextureEmissive:It&&b.emissiveMap.isVideoTexture===!0&&jt.getTransfer(b.emissiveMap.colorSpace)===ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Je,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Wt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&b.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ge.vertexUv1s=f.has(1),Ge.vertexUv2s=f.has(2),Ge.vertexUv3s=f.has(3),f.clear(),Ge}function m(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)T.push(R),T.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(E(T,b),M(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function E(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function M(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let T=p[b.type],R;if(T){let U=Kn[T];R=pg.clone(U.uniforms)}else R=b.uniforms;return R}function w(b,T){let R;for(let U=0,v=u.length;U<v;U++){let S=u[U];if(S.cacheKey===T){R=S,++R.usedTimes;break}}return R===void 0&&(R=new bv(n,T,b,r),u.push(R)),R}function x(b){if(--b.usedTimes===0){let T=u.indexOf(b);u[T]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:w,releaseProgram:x,releaseShaderCache:A,programs:u,dispose:C}}function Tv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Av(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,l,d,p,_,g){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:l,material:d,groupOrder:p,renderOrder:h.renderOrder,z:_,group:g},n[t]=m):(m.id=h.id,m.object=h,m.geometry=l,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=_,m.group=g),t++,m}function a(h,l,d,p,_,g){let m=o(h,l,d,p,_,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,l,d,p,_,g){let m=o(h,l,d,p,_,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function f(h,l){e.length>1&&e.sort(h||Av),i.length>1&&i.sort(l||Zf),s.length>1&&s.sort(l||Zf)}function u(){for(let h=t,l=n.length;h<l;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:f}}function Ev(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Jf,n.set(i,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Cv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Mt};break;case"SpotLight":e={position:new z,direction:new z,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Rv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Iv=0;function Pv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Lv(n){let t=new Cv,e=Rv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new z);let s=new z,r=new $t,o=new $t;function a(f){let u=0,h=0,l=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,E=0,M=0,y=0,w=0,x=0,A=0;f.sort(Pv);for(let b=0,T=f.length;b<T;b++){let R=f[b],U=R.color,v=R.intensity,S=R.distance,P=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*v,h+=U.g*v,l+=U.b*v;else if(R.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(R.sh.coefficients[N],v);A++}else if(R.isDirectionalLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,D=e.get(R);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=P,i.directionalShadowMatrix[d]=R.shadow.matrix,E++}i.directional[d]=N,d++}else if(R.isSpotLight){let N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(U).multiplyScalar(v),N.distance=S,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,i.spot[_]=N;let B=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,B.updateMatrices(R),R.castShadow&&x++),i.spotLightMatrix[_]=B.matrix,R.castShadow){let D=e.get(R);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=P,y++}_++}else if(R.isRectAreaLight){let N=t.get(R);N.color.copy(U).multiplyScalar(v),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=N,g++}else if(R.isPointLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let B=R.shadow,D=e.get(R);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,D.shadowCameraNear=B.camera.near,D.shadowCameraFar=B.camera.far,i.pointShadow[p]=D,i.pointShadowMap[p]=P,i.pointShadowMatrix[p]=R.shadow.matrix,M++}i.point[p]=N,p++}else if(R.isHemisphereLight){let N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(v),N.groundColor.copy(R.groundColor).multiplyScalar(v),i.hemi[m]=N,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=l;let C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+w-x,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=A,C.directionalLength=d,C.pointLength=p,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=A,i.version=Iv++)}function c(f,u){let h=0,l=0,d=0,p=0,_=0,g=u.matrixWorldInverse;for(let m=0,E=f.length;m<E;m++){let M=f[m];if(M.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(M.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let y=i.point[l];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),l++}else if(M.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function Kf(n){let t=new Lv(n),e=[],i=[];function s(u){f.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Dv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kf(n),t.set(s,[a])):r>=o.length?(a=new Kf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var bh=class extends vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=T0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sh=class extends vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`;function Fv(n,t,e){let i=new uo,s=new Ot,r=new Ot,o=new de,a=new bh({depthPacking:A0}),c=new Sh,f={},u=e.maxTextureSize,h={[Gi]:on,[on]:Gi,[Je]:Je},l=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Uv,fragmentShader:Nv}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let p=new ie;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(p,l),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let m=this.type;this.render=function(x,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Vi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let v=m!==fi&&this.type===fi,S=m===fi&&this.type!==fi;for(let P=0,N=x.length;P<N;P++){let B=x[P],D=B.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Z=D.getFrameExtents();if(s.multiply(Z),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,D.mapSize.y=r.y)),D.map===null||v===!0||S===!0){let J=this.type!==fi?{minFilter:vn,magFilter:vn}:{};D.map!==null&&D.map.dispose(),D.map=new _i(s.x,s.y,J),D.map.texture.name=B.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let nt=D.getViewportCount();for(let J=0;J<nt;J++){let ct=D.getViewport(J);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),U.viewport(o),D.updateMatrices(B,J),i=D.getFrustum(),y(A,C,D.camera,B,this.type)}D.isPointLightShadow!==!0&&this.type===fi&&E(D,C),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,T,R)};function E(x,A){let C=t.update(_);l.defines.VSM_SAMPLES!==x.blurSamples&&(l.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new _i(s.x,s.y)),l.uniforms.shadow_pass.value=x.map.texture,l.uniforms.resolution.value=x.mapSize,l.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(A,null,C,l,_,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(A,null,C,d,_,null)}function M(x,A,C,b){let T=null,R=C.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(R!==void 0)T=R;else if(T=C.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let U=T.uuid,v=A.uuid,S=f[U];S===void 0&&(S={},f[U]=S);let P=S[v];P===void 0&&(P=T.clone(),S[v]=P,A.addEventListener("dispose",w)),T=P}if(T.visible=A.visible,T.wireframe=A.wireframe,b===fi?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:h[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=n.properties.get(T);U.light=C}return T}function y(x,A,C,b,T){if(x.visible===!1)return;if(x.layers.test(A.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&T===fi)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,x.matrixWorld);let v=t.update(x),S=x.material;if(Array.isArray(S)){let P=v.groups;for(let N=0,B=P.length;N<B;N++){let D=P[N],Z=S[D.materialIndex];if(Z&&Z.visible){let nt=M(x,Z,b,T);x.onBeforeShadow(n,x,A,C,v,nt,D),n.renderBufferDirect(C,null,v,nt,x,D),x.onAfterShadow(n,x,A,C,v,nt,D)}}}else if(S.visible){let P=M(x,S,b,T);x.onBeforeShadow(n,x,A,C,v,P,null),n.renderBufferDirect(C,null,v,P,x,null),x.onAfterShadow(n,x,A,C,v,P,null)}}let U=x.children;for(let v=0,S=U.length;v<S;v++)y(U[v],A,C,b,T)}function w(x){x.target.removeEventListener("dispose",w);for(let C in f){let b=f[C],T=x.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}var Ov={[El]:Cl,[Rl]:Ll,[Il]:Dl,[ir]:Pl,[Cl]:El,[Ll]:Rl,[Dl]:Il,[Pl]:ir};function Bv(n,t){function e(){let G=!1,vt=new de,et=null,at=new de(0,0,0,0);return{setMask:function(St){et!==St&&!G&&(n.colorMask(St,St,St,St),et=St)},setLocked:function(St){G=St},setClear:function(St,Tt,Wt,_e,Ge){Ge===!0&&(St*=_e,Tt*=_e,Wt*=_e),vt.set(St,Tt,Wt,_e),at.equals(vt)===!1&&(n.clearColor(St,Tt,Wt,_e),at.copy(vt))},reset:function(){G=!1,et=null,at.set(-1,0,0,0)}}}function i(){let G=!1,vt=!1,et=null,at=null,St=null;return{setReversed:function(Tt){if(vt!==Tt){let Wt=t.get("EXT_clip_control");vt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let _e=St;St=null,this.setClear(_e)}vt=Tt},getReversed:function(){return vt},setTest:function(Tt){Tt?Q(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(Tt){et!==Tt&&!G&&(n.depthMask(Tt),et=Tt)},setFunc:function(Tt){if(vt&&(Tt=Ov[Tt]),at!==Tt){switch(Tt){case El:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=Tt}},setLocked:function(Tt){G=Tt},setClear:function(Tt){St!==Tt&&(vt&&(Tt=1-Tt),n.clearDepth(Tt),St=Tt)},reset:function(){G=!1,et=null,at=null,St=null,vt=!1}}}function s(){let G=!1,vt=null,et=null,at=null,St=null,Tt=null,Wt=null,_e=null,Ge=null;return{setTest:function(re){G||(re?Q(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(re){vt!==re&&!G&&(n.stencilMask(re),vt=re)},setFunc:function(re,Dn,ri){(et!==re||at!==Dn||St!==ri)&&(n.stencilFunc(re,Dn,ri),et=re,at=Dn,St=ri)},setOp:function(re,Dn,ri){(Tt!==re||Wt!==Dn||_e!==ri)&&(n.stencilOp(re,Dn,ri),Tt=re,Wt=Dn,_e=ri)},setLocked:function(re){G=re},setClear:function(re){Ge!==re&&(n.clearStencil(re),Ge=re)},reset:function(){G=!1,vt=null,et=null,at=null,St=null,Tt=null,Wt=null,_e=null,Ge=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,f=new WeakMap,u={},h={},l=new WeakMap,d=[],p=null,_=!1,g=null,m=null,E=null,M=null,y=null,w=null,x=null,A=new Mt(0,0,0),C=0,b=!1,T=null,R=null,U=null,v=null,S=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(D)[1]),N=B>=1):D.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),N=B>=2);let Z=null,nt={},J=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),V=new de().fromArray(J),k=new de().fromArray(ct);function F(G,vt,et,at){let St=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(G,Tt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<et;Wt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(vt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Tt}let Y={};Y[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(ir),lt(!1),tt(Ku),Q(n.CULL_FACE),H(Vi);function Q(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function st(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function ht(G,vt){return h[G]!==vt?(n.bindFramebuffer(G,vt),h[G]=vt,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=vt),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function mt(G,vt){let et=d,at=!1;if(G){et=l.get(vt),et===void 0&&(et=[],l.set(vt,et));let St=G.textures;if(et.length!==St.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,Wt=St.length;Tt<Wt;Tt++)et[Tt]=n.COLOR_ATTACHMENT0+Tt;et.length=St.length,at=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,at=!0);at&&n.drawBuffers(et)}function Et(G){return p!==G?(n.useProgram(G),p=G,!0):!1}let bt={[fs]:n.FUNC_ADD,[Km]:n.FUNC_SUBTRACT,[jm]:n.FUNC_REVERSE_SUBTRACT};bt[Qm]=n.MIN,bt[t0]=n.MAX;let kt={[e0]:n.ZERO,[n0]:n.ONE,[i0]:n.SRC_COLOR,[Tl]:n.SRC_ALPHA,[l0]:n.SRC_ALPHA_SATURATE,[a0]:n.DST_COLOR,[r0]:n.DST_ALPHA,[s0]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[c0]:n.ONE_MINUS_DST_COLOR,[o0]:n.ONE_MINUS_DST_ALPHA,[h0]:n.CONSTANT_COLOR,[u0]:n.ONE_MINUS_CONSTANT_COLOR,[f0]:n.CONSTANT_ALPHA,[d0]:n.ONE_MINUS_CONSTANT_ALPHA};function H(G,vt,et,at,St,Tt,Wt,_e,Ge,re){if(G===Vi){_===!0&&(st(n.BLEND),_=!1);return}if(_===!1&&(Q(n.BLEND),_=!0),G!==Jm){if(G!==g||re!==b){if((m!==fs||y!==fs)&&(n.blendEquation(n.FUNC_ADD),m=fs,y=fs),re)switch(G){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFunc(n.ONE,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}E=null,M=null,w=null,x=null,A.set(0,0,0),C=0,g=G,b=re}return}St=St||vt,Tt=Tt||et,Wt=Wt||at,(vt!==m||St!==y)&&(n.blendEquationSeparate(bt[vt],bt[St]),m=vt,y=St),(et!==E||at!==M||Tt!==w||Wt!==x)&&(n.blendFuncSeparate(kt[et],kt[at],kt[Tt],kt[Wt]),E=et,M=at,w=Tt,x=Wt),(_e.equals(A)===!1||Ge!==C)&&(n.blendColor(_e.r,_e.g,_e.b,Ge),A.copy(_e),C=Ge),g=G,b=!1}function rt(G,vt){G.side===Je?st(n.CULL_FACE):Q(n.CULL_FACE);let et=G.side===on;vt&&(et=!et),lt(et),G.blending===Qs&&G.transparent===!1?H(Vi):H(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let at=G.stencilWrite;a.setTest(at),at&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),It(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(G){T!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),T=G)}function tt(G){G!==Ym?(Q(n.CULL_FACE),G!==R&&(G===Ku?n.cullFace(n.BACK):G===Zm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),R=G}function ut(G){G!==U&&(N&&n.lineWidth(G),U=G)}function It(G,vt,et){G?(Q(n.POLYGON_OFFSET_FILL),(v!==vt||S!==et)&&(n.polygonOffset(vt,et),v=vt,S=et)):st(n.POLYGON_OFFSET_FILL)}function pt(G){G?Q(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function O(G){G===void 0&&(G=n.TEXTURE0+P-1),Z!==G&&(n.activeTexture(G),Z=G)}function I(G,vt,et){et===void 0&&(Z===null?et=n.TEXTURE0+P-1:et=Z);let at=nt[et];at===void 0&&(at={type:void 0,texture:void 0},nt[et]=at),(at.type!==G||at.texture!==vt)&&(Z!==et&&(n.activeTexture(et),Z=et),n.bindTexture(G,vt||Y[G]),at.type=G,at.texture=vt)}function q(){let G=nt[Z];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Kt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(G){V.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),V.copy(G))}function wt(G){k.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),k.copy(G))}function Jt(G,vt){let et=f.get(vt);et===void 0&&(et=new WeakMap,f.set(vt,et));let at=et.get(G);at===void 0&&(at=n.getUniformBlockIndex(vt,G.name),et.set(G,at))}function Vt(G,vt){let at=f.get(vt).get(G);c.get(vt)!==at&&(n.uniformBlockBinding(vt,at,G.__bindingPointIndex),c.set(vt,at))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Z=null,nt={},h={},l=new WeakMap,d=[],p=null,_=!1,g=null,m=null,E=null,M=null,y=null,w=null,x=null,A=new Mt(0,0,0),C=0,b=!1,T=null,R=null,U=null,v=null,S=null,V.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:st,bindFramebuffer:ht,drawBuffers:mt,useProgram:Et,setBlending:H,setMaterial:rt,setFlipSided:lt,setCullFace:tt,setLineWidth:ut,setPolygonOffset:It,setScissorTest:pt,activeTexture:O,bindTexture:I,unbindTexture:q,compressedTexImage2D:it,compressedTexImage3D:ft,texImage2D:dt,texImage3D:Lt,updateUBOMapping:Jt,uniformBlockBinding:Vt,texStorage2D:Kt,texStorage3D:$,texSubImage2D:ot,texSubImage3D:Pt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Rt,scissor:zt,viewport:wt,reset:se}}function jf(n,t,e,i){let s=kv(i);switch(e){case Cd:return n*t;case Id:return n*t;case Pd:return n*t*2;case eu:return n*t/s.components*s.byteLength;case nu:return n*t/s.components*s.byteLength;case Ld:return n*t*2/s.components*s.byteLength;case iu:return n*t*2/s.components*s.byteLength;case Rd:return n*t*3/s.components*s.byteLength;case wn:return n*t*4/s.components*s.byteLength;case su:return n*t*4/s.components*s.byteLength;case Aa:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:case Vl:return Math.max(n,16)*Math.max(t,8)/4;case Bl:case zl:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ia:case rh:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dd:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ch:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kv(n){switch(n){case xi:case Td:return{byteLength:1,components:1};case co:case Ad:case Mo:return{byteLength:2,components:1};case Qh:case tu:return{byteLength:2,components:4};case gs:case jh:case kn:return{byteLength:4,components:1};case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function zv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ot,u=new WeakMap,h,l=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,I){return d?new OffscreenCanvas(O,I):Da("canvas")}function _(O,I,q){let it=1,ft=pt(O);if((ft.width>q||ft.height>q)&&(it=q/Math.max(ft.width,ft.height)),it<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ot=Math.floor(it*ft.width),Pt=Math.floor(it*ft.height);h===void 0&&(h=p(ot,Pt));let _t=I?p(ot,Pt):h;return _t.width=ot,_t.height=Pt,_t.getContext("2d").drawImage(O,0,0,ot,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+Pt+")."),_t}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),O;return O}function g(O){return O.generateMipmaps}function m(O){n.generateMipmap(O)}function E(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(O,I,q,it,ft=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ot=I;if(I===n.RED&&(q===n.FLOAT&&(ot=n.R32F),q===n.HALF_FLOAT&&(ot=n.R16F),q===n.UNSIGNED_BYTE&&(ot=n.R8)),I===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.R8UI),q===n.UNSIGNED_SHORT&&(ot=n.R16UI),q===n.UNSIGNED_INT&&(ot=n.R32UI),q===n.BYTE&&(ot=n.R8I),q===n.SHORT&&(ot=n.R16I),q===n.INT&&(ot=n.R32I)),I===n.RG&&(q===n.FLOAT&&(ot=n.RG32F),q===n.HALF_FLOAT&&(ot=n.RG16F),q===n.UNSIGNED_BYTE&&(ot=n.RG8)),I===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RG8UI),q===n.UNSIGNED_SHORT&&(ot=n.RG16UI),q===n.UNSIGNED_INT&&(ot=n.RG32UI),q===n.BYTE&&(ot=n.RG8I),q===n.SHORT&&(ot=n.RG16I),q===n.INT&&(ot=n.RG32I)),I===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),q===n.UNSIGNED_INT&&(ot=n.RGB32UI),q===n.BYTE&&(ot=n.RGB8I),q===n.SHORT&&(ot=n.RGB16I),q===n.INT&&(ot=n.RGB32I)),I===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),q===n.UNSIGNED_INT&&(ot=n.RGBA32UI),q===n.BYTE&&(ot=n.RGBA8I),q===n.SHORT&&(ot=n.RGBA16I),q===n.INT&&(ot=n.RGBA32I)),I===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),I===n.RGBA){let Pt=ft?ac:jt.getTransfer(it);q===n.FLOAT&&(ot=n.RGBA32F),q===n.HALF_FLOAT&&(ot=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ot=Pt===ae?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(O,I){let q;return O?I===null||I===gs||I===or?q=n.DEPTH24_STENCIL8:I===kn?q=n.DEPTH32F_STENCIL8:I===co&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===gs||I===or?q=n.DEPTH_COMPONENT24:I===kn?q=n.DEPTH_COMPONENT32F:I===co&&(q=n.DEPTH_COMPONENT16),q}function w(O,I){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==vn&&O.minFilter!==jn?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function x(O){let I=O.target;I.removeEventListener("dispose",x),C(I),I.isVideoTexture&&u.delete(I)}function A(O){let I=O.target;I.removeEventListener("dispose",A),T(I)}function C(O){let I=i.get(O);if(I.__webglInit===void 0)return;let q=O.source,it=l.get(q);if(it){let ft=it[I.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(O),Object.keys(it).length===0&&l.delete(q)}i.remove(O)}function b(O){let I=i.get(O);n.deleteTexture(I.__webglTexture);let q=O.source,it=l.get(q);delete it[I.__cacheKey],o.memory.textures--}function T(O){let I=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(I.__webglFramebuffer[it]))for(let ft=0;ft<I.__webglFramebuffer[it].length;ft++)n.deleteFramebuffer(I.__webglFramebuffer[it][ft]);else n.deleteFramebuffer(I.__webglFramebuffer[it]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[it])}else{if(Array.isArray(I.__webglFramebuffer))for(let it=0;it<I.__webglFramebuffer.length;it++)n.deleteFramebuffer(I.__webglFramebuffer[it]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let it=0;it<I.__webglColorRenderbuffer.length;it++)I.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[it]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let q=O.textures;for(let it=0,ft=q.length;it<ft;it++){let ot=i.get(q[it]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(q[it])}i.remove(O)}let R=0;function U(){R=0}function v(){let O=R;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),R+=1,O}function S(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function P(O,I){let q=i.get(O);if(O.isVideoTexture&&ut(O),O.isRenderTargetTexture===!1&&O.version>0&&q.__version!==O.version){let it=O.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(q,O,I);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+I)}function N(O,I){let q=i.get(O);if(O.version>0&&q.__version!==O.version){k(q,O,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+I)}function B(O,I){let q=i.get(O);if(O.version>0&&q.__version!==O.version){k(q,O,I);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+I)}function D(O,I){let q=i.get(O);if(O.version>0&&q.__version!==O.version){F(q,O,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+I)}let Z={[Fl]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},nt={[vn]:n.NEAREST,[w0]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[Wc]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},J={[C0]:n.NEVER,[U0]:n.ALWAYS,[R0]:n.LESS,[Nd]:n.LEQUAL,[I0]:n.EQUAL,[D0]:n.GEQUAL,[P0]:n.GREATER,[L0]:n.NOTEQUAL};function ct(O,I){if(I.type===kn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===jn||I.magFilter===Wc||I.magFilter===Yo||I.magFilter===ms||I.minFilter===jn||I.minFilter===Wc||I.minFilter===Yo||I.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,Z[I.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,Z[I.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,Z[I.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,nt[I.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,nt[I.minFilter]),I.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,J[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===vn||I.minFilter!==Yo&&I.minFilter!==ms||I.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function V(O,I){let q=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",x));let it=I.source,ft=l.get(it);ft===void 0&&(ft={},l.set(it,ft));let ot=S(I);if(ot!==O.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ft[ot].usedTimes++;let Pt=ft[O.__cacheKey];Pt!==void 0&&(ft[O.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(I)),O.__cacheKey=ot,O.__webglTexture=ft[ot].texture}return q}function k(O,I,q){let it=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(it=n.TEXTURE_3D);let ft=V(O,I),ot=I.source;e.bindTexture(it,O.__webglTexture,n.TEXTURE0+q);let Pt=i.get(ot);if(ot.version!==Pt.__version||ft===!0){e.activeTexture(n.TEXTURE0+q);let _t=jt.getPrimaries(jt.workingColorSpace),Rt=I.colorSpace===zi?null:jt.getPrimaries(I.colorSpace),Kt=I.colorSpace===zi||_t===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let $=_(I.image,!1,s.maxTextureSize);$=It(I,$);let dt=r.convert(I.format,I.colorSpace),Lt=r.convert(I.type),zt=M(I.internalFormat,dt,Lt,I.colorSpace,I.isVideoTexture);ct(it,I);let wt,Jt=I.mipmaps,Vt=I.isVideoTexture!==!0,se=Pt.__version===void 0||ft===!0,G=ot.dataReady,vt=w(I,$);if(I.isDepthTexture)zt=y(I.format===ar,I.type),se&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,zt,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,zt,$.width,$.height,0,dt,Lt,null));else if(I.isDataTexture)if(Jt.length>0){Vt&&se&&e.texStorage2D(n.TEXTURE_2D,vt,zt,Jt[0].width,Jt[0].height);for(let et=0,at=Jt.length;et<at;et++)wt=Jt[et],Vt?G&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,wt.width,wt.height,dt,Lt,wt.data):e.texImage2D(n.TEXTURE_2D,et,zt,wt.width,wt.height,0,dt,Lt,wt.data);I.generateMipmaps=!1}else Vt?(se&&e.texStorage2D(n.TEXTURE_2D,vt,zt,$.width,$.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,dt,Lt,$.data)):e.texImage2D(n.TEXTURE_2D,0,zt,$.width,$.height,0,dt,Lt,$.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Vt&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,zt,Jt[0].width,Jt[0].height,$.depth);for(let et=0,at=Jt.length;et<at;et++)if(wt=Jt[et],I.format!==wn)if(dt!==null)if(Vt){if(G)if(I.layerUpdates.size>0){let St=jf(wt.width,wt.height,I.format,I.type);for(let Tt of I.layerUpdates){let Wt=wt.data.subarray(Tt*St/wt.data.BYTES_PER_ELEMENT,(Tt+1)*St/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Tt,wt.width,wt.height,1,dt,Wt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,wt.width,wt.height,$.depth,dt,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,zt,wt.width,wt.height,$.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,wt.width,wt.height,$.depth,dt,Lt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,zt,wt.width,wt.height,$.depth,0,dt,Lt,wt.data)}else{Vt&&se&&e.texStorage2D(n.TEXTURE_2D,vt,zt,Jt[0].width,Jt[0].height);for(let et=0,at=Jt.length;et<at;et++)wt=Jt[et],I.format!==wn?dt!==null?Vt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,wt.width,wt.height,dt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,zt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?G&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,wt.width,wt.height,dt,Lt,wt.data):e.texImage2D(n.TEXTURE_2D,et,zt,wt.width,wt.height,0,dt,Lt,wt.data)}else if(I.isDataArrayTexture)if(Vt){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,zt,$.width,$.height,$.depth),G)if(I.layerUpdates.size>0){let et=jf($.width,$.height,I.format,I.type);for(let at of I.layerUpdates){let St=$.data.subarray(at*et/$.data.BYTES_PER_ELEMENT,(at+1)*et/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,$.width,$.height,1,dt,Lt,St)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,Lt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,$.width,$.height,$.depth,0,dt,Lt,$.data);else if(I.isData3DTexture)Vt?(se&&e.texStorage3D(n.TEXTURE_3D,vt,zt,$.width,$.height,$.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,Lt,$.data)):e.texImage3D(n.TEXTURE_3D,0,zt,$.width,$.height,$.depth,0,dt,Lt,$.data);else if(I.isFramebufferTexture){if(se)if(Vt)e.texStorage2D(n.TEXTURE_2D,vt,zt,$.width,$.height);else{let et=$.width,at=$.height;for(let St=0;St<vt;St++)e.texImage2D(n.TEXTURE_2D,St,zt,et,at,0,dt,Lt,null),et>>=1,at>>=1}}else if(Jt.length>0){if(Vt&&se){let et=pt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,vt,zt,et.width,et.height)}for(let et=0,at=Jt.length;et<at;et++)wt=Jt[et],Vt?G&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt,Lt,wt):e.texImage2D(n.TEXTURE_2D,et,zt,dt,Lt,wt);I.generateMipmaps=!1}else if(Vt){if(se){let et=pt($);e.texStorage2D(n.TEXTURE_2D,vt,zt,et.width,et.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Lt,$)}else e.texImage2D(n.TEXTURE_2D,0,zt,dt,Lt,$);g(I)&&m(it),Pt.__version=ot.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function F(O,I,q){if(I.image.length!==6)return;let it=V(O,I),ft=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+q);let ot=i.get(ft);if(ft.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+q);let Pt=jt.getPrimaries(jt.workingColorSpace),_t=I.colorSpace===zi?null:jt.getPrimaries(I.colorSpace),Rt=I.colorSpace===zi||Pt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Kt=I.isCompressedTexture||I.image[0].isCompressedTexture,$=I.image[0]&&I.image[0].isDataTexture,dt=[];for(let at=0;at<6;at++)!Kt&&!$?dt[at]=_(I.image[at],!0,s.maxCubemapSize):dt[at]=$?I.image[at].image:I.image[at],dt[at]=It(I,dt[at]);let Lt=dt[0],zt=r.convert(I.format,I.colorSpace),wt=r.convert(I.type),Jt=M(I.internalFormat,zt,wt,I.colorSpace),Vt=I.isVideoTexture!==!0,se=ot.__version===void 0||it===!0,G=ft.dataReady,vt=w(I,Lt);ct(n.TEXTURE_CUBE_MAP,I);let et;if(Kt){Vt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Jt,Lt.width,Lt.height);for(let at=0;at<6;at++){et=dt[at].mipmaps;for(let St=0;St<et.length;St++){let Tt=et[St];I.format!==wn?zt!==null?Vt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,0,0,Tt.width,Tt.height,zt,Tt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,Jt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,0,0,Tt.width,Tt.height,zt,wt,Tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,Jt,Tt.width,Tt.height,0,zt,wt,Tt.data)}}}else{if(et=I.mipmaps,Vt&&se){et.length>0&&vt++;let at=pt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Jt,at.width,at.height)}for(let at=0;at<6;at++)if($){Vt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,dt[at].width,dt[at].height,zt,wt,dt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Jt,dt[at].width,dt[at].height,0,zt,wt,dt[at].data);for(let St=0;St<et.length;St++){let Wt=et[St].image[at].image;Vt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,0,0,Wt.width,Wt.height,zt,wt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,Jt,Wt.width,Wt.height,0,zt,wt,Wt.data)}}else{Vt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,zt,wt,dt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Jt,zt,wt,dt[at]);for(let St=0;St<et.length;St++){let Tt=et[St];Vt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,0,0,zt,wt,Tt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,Jt,zt,wt,Tt.image[at])}}}g(I)&&m(n.TEXTURE_CUBE_MAP),ot.__version=ft.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function Y(O,I,q,it,ft,ot){let Pt=r.convert(q.format,q.colorSpace),_t=r.convert(q.type),Rt=M(q.internalFormat,Pt,_t,q.colorSpace),Kt=i.get(I),$=i.get(q);if($.__renderTarget=I,!Kt.__hasExternalTextures){let dt=Math.max(1,I.width>>ot),Lt=Math.max(1,I.height>>ot);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,Rt,dt,Lt,I.depth,0,Pt,_t,null):e.texImage2D(ft,ot,Rt,dt,Lt,0,Pt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),tt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ft,$.__webglTexture,0,lt(I)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ft,$.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(O,I,q){if(n.bindRenderbuffer(n.RENDERBUFFER,O),I.depthBuffer){let it=I.depthTexture,ft=it&&it.isDepthTexture?it.type:null,ot=y(I.stencilBuffer,ft),Pt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=lt(I);tt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ot,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ot,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ot,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,O)}else{let it=I.textures;for(let ft=0;ft<it.length;ft++){let ot=it[ft],Pt=r.convert(ot.format,ot.colorSpace),_t=r.convert(ot.type),Rt=M(ot.internalFormat,Pt,_t,ot.colorSpace),Kt=lt(I);q&&tt(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Rt,I.width,I.height):tt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,Rt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(O,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(I.depthTexture);it.__renderTarget=I,(!it.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),P(I.depthTexture,0);let ft=it.__webglTexture,ot=lt(I);if(I.depthTexture.format===tr)tt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(I.depthTexture.format===ar)tt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function ht(O){let I=i.get(O),q=O.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==O.depthTexture){let it=O.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),it){let ft=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,it.removeEventListener("dispose",ft)};it.addEventListener("dispose",ft),I.__depthDisposeCallback=ft}I.__boundDepthTexture=it}if(O.depthTexture&&!I.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");st(I.__webglFramebuffer,O)}else if(q){I.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[it]),I.__webglDepthbuffer[it]===void 0)I.__webglDepthbuffer[it]=n.createRenderbuffer(),Q(I.__webglDepthbuffer[it],O,!1);else{let ft=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=I.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Q(I.__webglDepthbuffer,O,!1);else{let it=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(O,I,q){let it=i.get(O);I!==void 0&&Y(it.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ht(O)}function Et(O){let I=O.texture,q=i.get(O),it=i.get(I);O.addEventListener("dispose",A);let ft=O.textures,ot=O.isWebGLCubeRenderTarget===!0,Pt=ft.length>1;if(Pt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=I.version,o.memory.textures++),ot){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let Rt=0;Rt<I.mipmaps.length;Rt++)q.__webglFramebuffer[_t][Rt]=n.createFramebuffer()}else q.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<I.mipmaps.length;_t++)q.__webglFramebuffer[_t]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let _t=0,Rt=ft.length;_t<Rt;_t++){let Kt=i.get(ft[_t]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&tt(O)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<ft.length;_t++){let Rt=ft[_t];q.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let Kt=r.convert(Rt.format,Rt.colorSpace),$=r.convert(Rt.type),dt=M(Rt.internalFormat,Kt,$,Rt.colorSpace,O.isXRRenderTarget===!0),Lt=lt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,dt,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(q.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ct(n.TEXTURE_CUBE_MAP,I);for(let _t=0;_t<6;_t++)if(I.mipmaps&&I.mipmaps.length>0)for(let Rt=0;Rt<I.mipmaps.length;Rt++)Y(q.__webglFramebuffer[_t][Rt],O,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt);else Y(q.__webglFramebuffer[_t],O,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(I)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let _t=0,Rt=ft.length;_t<Rt;_t++){let Kt=ft[_t],$=i.get(Kt);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),ct(n.TEXTURE_2D,Kt),Y(q.__webglFramebuffer,O,Kt,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),g(Kt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(_t=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,it.__webglTexture),ct(_t,I),I.mipmaps&&I.mipmaps.length>0)for(let Rt=0;Rt<I.mipmaps.length;Rt++)Y(q.__webglFramebuffer[Rt],O,I,n.COLOR_ATTACHMENT0,_t,Rt);else Y(q.__webglFramebuffer,O,I,n.COLOR_ATTACHMENT0,_t,0);g(I)&&m(_t),e.unbindTexture()}O.depthBuffer&&ht(O)}function bt(O){let I=O.textures;for(let q=0,it=I.length;q<it;q++){let ft=I[q];if(g(ft)){let ot=E(O),Pt=i.get(ft).__webglTexture;e.bindTexture(ot,Pt),m(ot),e.unbindTexture()}}}let kt=[],H=[];function rt(O){if(O.samples>0){if(tt(O)===!1){let I=O.textures,q=O.width,it=O.height,ft=n.COLOR_BUFFER_BIT,ot=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(O),_t=I.length>1;if(_t)for(let Rt=0;Rt<I.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<I.length;Rt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let Kt=i.get(I[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,q,it,0,0,q,it,ft,n.NEAREST),c===!0&&(kt.length=0,H.length=0,kt.push(n.COLOR_ATTACHMENT0+Rt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(kt.push(ot),H.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Rt=0;Rt<I.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let Kt=i.get(I[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let I=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function lt(O){return Math.min(s.maxSamples,O.samples)}function tt(O){let I=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ut(O){let I=o.render.frame;u.get(O)!==I&&(u.set(O,I),O.update())}function It(O,I){let q=O.colorSpace,it=O.format,ft=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||q!==mr&&q!==zi&&(jt.getTransfer(q)===ae?(it!==wn||ft!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),I}function pt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(f.width=O.naturalWidth||O.width,f.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(f.width=O.displayWidth,f.height=O.displayHeight):(f.width=O.width,f.height=O.height),f}this.allocateTextureUnit=v,this.resetTextureUnits=U,this.setTexture2D=P,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=D,this.rebindTextures=mt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=tt}function Vv(n,t){function e(i,s=zi){let r,o=jt.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Qh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Td)return n.BYTE;if(i===Ad)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===jh)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Mo)return n.HALF_FLOAT;if(i===Cd)return n.ALPHA;if(i===Rd)return n.RGB;if(i===wn)return n.RGBA;if(i===Id)return n.LUMINANCE;if(i===Pd)return n.LUMINANCE_ALPHA;if(i===tr)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===eu)return n.RED;if(i===nu)return n.RED_INTEGER;if(i===Ld)return n.RG;if(i===iu)return n.RG_INTEGER;if(i===su)return n.RGBA_INTEGER;if(i===Aa||i===Ea||i===Ca||i===Ra)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===kl||i===zl||i===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Gl)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===th||i===eh||i===nh||i===ih||i===sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ih)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ia||i===rh||i===oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ia)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dd||i===ah||i===ch||i===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wh=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hv={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(f,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],l=u.position.distanceTo(h.position),d=.02,p=.005;f.inputState.pinching&&l>d+p?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&l<=d-p&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new yn({vertexShader:Gv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,f=null,u=null,h=null,l=null,d=null,p=null,_=new Th,g=e.getContextAttributes(),m=null,E=null,M=[],y=[],w=new Ot,x=null,A=new _n;A.viewport=new de;let C=new _n;C.viewport=new de;let b=[A,C],T=new wh,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let F=M[k];return F===void 0&&(F=new ro,M[k]=F),F.getTargetRaySpace()},this.getControllerGrip=function(k){let F=M[k];return F===void 0&&(F=new ro,M[k]=F),F.getGripSpace()},this.getHand=function(k){let F=M[k];return F===void 0&&(F=new ro,M[k]=F),F.getHandSpace()};function v(k){let F=y.indexOf(k.inputSource);if(F===-1)return;let Y=M[F];Y!==void 0&&(Y.update(k.inputSource,k.frame,f||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function S(){s.removeEventListener("select",v),s.removeEventListener("selectstart",v),s.removeEventListener("selectend",v),s.removeEventListener("squeeze",v),s.removeEventListener("squeezestart",v),s.removeEventListener("squeezeend",v),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",P);for(let k=0;k<M.length;k++){let F=y[k];F!==null&&(y[k]=null,M[k].disconnect(F))}R=null,U=null,_.reset(),t.setRenderTarget(m),d=null,l=null,h=null,s=null,E=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(k){f=k},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",v),s.addEventListener("selectstart",v),s.addEventListener("selectend",v),s.addEventListener("squeeze",v),s.addEventListener("squeezestart",v),s.addEventListener("squeezeend",v),s.addEventListener("end",S),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let F={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new _i(d.framebufferWidth,d.framebufferHeight,{format:wn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let F=null,Y=null,Q=null;g.depth&&(Q=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=g.stencil?ar:tr,Y=g.stencil?or:gs);let st={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};h=new XRWebGLBinding(s,e),l=h.createProjectionLayer(st),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),E=new _i(l.textureWidth,l.textureHeight,{format:wn,type:xi,depthTexture:new za(l.textureWidth,l.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(k){for(let F=0;F<k.removed.length;F++){let Y=k.removed[F],Q=y.indexOf(Y);Q>=0&&(y[Q]=null,M[Q].disconnect(Y))}for(let F=0;F<k.added.length;F++){let Y=k.added[F],Q=y.indexOf(Y);if(Q===-1){for(let ht=0;ht<M.length;ht++)if(ht>=y.length){y.push(Y),Q=ht;break}else if(y[ht]===null){y[ht]=Y,Q=ht;break}if(Q===-1)break}let st=M[Q];st&&st.connect(Y)}}let N=new z,B=new z;function D(k,F,Y){N.setFromMatrixPosition(F.matrixWorld),B.setFromMatrixPosition(Y.matrixWorld);let Q=N.distanceTo(B),st=F.projectionMatrix.elements,ht=Y.projectionMatrix.elements,mt=st[14]/(st[10]-1),Et=st[14]/(st[10]+1),bt=(st[9]+1)/st[5],kt=(st[9]-1)/st[5],H=(st[8]-1)/st[0],rt=(ht[8]+1)/ht[0],lt=mt*H,tt=mt*rt,ut=Q/(-H+rt),It=ut*-H;if(F.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(It),k.translateZ(ut),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),st[10]===-1)k.projectionMatrix.copy(F.projectionMatrix),k.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let pt=mt+ut,O=Et+ut,I=lt-It,q=tt+(Q-It),it=bt*Et/O*pt,ft=kt*Et/O*pt;k.projectionMatrix.makePerspective(I,q,it,ft,pt,O),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Z(k,F){F===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(F.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let F=k.near,Y=k.far;_.texture!==null&&(_.depthNear>0&&(F=_.depthNear),_.depthFar>0&&(Y=_.depthFar)),T.near=C.near=A.near=F,T.far=C.far=A.far=Y,(R!==T.near||U!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,U=T.far),A.layers.mask=k.layers.mask|2,C.layers.mask=k.layers.mask|4,T.layers.mask=A.layers.mask|C.layers.mask;let Q=k.parent,st=T.cameras;Z(T,Q);for(let ht=0;ht<st.length;ht++)Z(st[ht],Q);st.length===2?D(T,A,C):T.projectionMatrix.copy(A.projectionMatrix),nt(k,T,Q)};function nt(k,F,Y){Y===null?k.matrix.copy(F.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(F.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(F.projectionMatrix),k.projectionMatrixInverse.copy(F.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=lo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(l===null&&d===null))return c},this.setFoveation=function(k){c=k,l!==null&&(l.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let J=null;function ct(k,F){if(u=F.getViewerPose(f||o),p=F,u!==null){let Y=u.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let Q=!1;Y.length!==T.cameras.length&&(T.cameras.length=0,Q=!0);for(let ht=0;ht<Y.length;ht++){let mt=Y[ht],Et=null;if(d!==null)Et=d.getViewport(mt);else{let kt=h.getViewSubImage(l,mt);Et=kt.viewport,ht===0&&(t.setRenderTargetTextures(E,kt.colorTexture,l.ignoreDepthValues?void 0:kt.depthStencilTexture),t.setRenderTarget(E))}let bt=b[ht];bt===void 0&&(bt=new _n,bt.layers.enable(ht),bt.viewport=new de,b[ht]=bt),bt.matrix.fromArray(mt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(mt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Et.x,Et.y,Et.width,Et.height),ht===0&&(T.matrix.copy(bt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Q===!0&&T.cameras.push(bt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let ht=h.getDepthInformation(Y[0]);ht&&ht.isValid&&ht.texture&&_.init(t,ht,s.renderState)}}for(let Y=0;Y<M.length;Y++){let Q=y[Y],st=M[Y];Q!==null&&st!==void 0&&st.update(Q,F,f||o)}J&&J(k,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),p=null}let V=new kd;V.setAnimationLoop(ct),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}},hs=new cn,Xv=new $t;function qv(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),l(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,E,M):m.isSpriteMaterial?f(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=t.get(m),M=E.envMap,y=E.envMapRotation;M&&(g.envMap.value=M,hs.copy(y),hs.x*=-1,hs.y*=-1,hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),g.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(hs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,E,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function l(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $v(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,M){let y=M.program;i.uniformBlockBinding(E,y)}function f(E,M){let y=s[E.id];y===void 0&&(p(E),y=u(E),s[E.id]=y,E.addEventListener("dispose",g));let w=M.program;i.updateUBOMapping(E,w);let x=t.render.frame;r[E.id]!==x&&(l(E),r[E.id]=x)}function u(E){let M=h();E.__bindingPointIndex=M;let y=n.createBuffer(),w=E.__size,x=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(E){let M=s[E.id],y=E.uniforms,w=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let x=0,A=y.length;x<A;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let b=0,T=C.length;b<T;b++){let R=C[b];if(d(R,x,b,w)===!0){let U=R.__offset,v=Array.isArray(R.value)?R.value:[R.value],S=0;for(let P=0;P<v.length;P++){let N=v[P],B=_(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,U+S,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,M,y,w){let x=E.value,A=M+"_"+y;if(w[A]===void 0)return typeof x=="number"||typeof x=="boolean"?w[A]=x:w[A]=x.clone(),!0;{let C=w[A];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return w[A]=x,!0}else if(C.equals(x)===!1)return C.copy(x),!0}return!1}function p(E){let M=E.uniforms,y=0,w=16;for(let A=0,C=M.length;A<C;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let T=0,R=b.length;T<R;T++){let U=b[T],v=Array.isArray(U.value)?U.value:[U.value];for(let S=0,P=v.length;S<P;S++){let N=v[S],B=_(N),D=y%w,Z=D%B.boundary,nt=D+Z;y+=Z,nt!==0&&w-nt<B.storage&&(y+=w-nt),U.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=B.storage}}}let x=y%w;return x>0&&(y+=w-x),E.__size=y,E.__cache={},this}function _(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){let M=E.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:f,dispose:m}}var Va=class{constructor(t={}){let{canvas:e=K0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Hi,this.toneMappingExposure=1;let y=this,w=!1,x=0,A=0,C=null,b=-1,T=null,R=new de,U=new de,v=null,S=new Mt(0),P=0,N=e.width,B=e.height,D=1,Z=null,nt=null,J=new de(0,0,N,B),ct=new de(0,0,N,B),V=!1,k=new uo,F=!1,Y=!1,Q=new $t,st=new $t,ht=new z,mt=new de,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function kt(){return C===null?D:1}let H=i;function rt(L,W){return e.getContext(L,W)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),H===null){let W="webgl2";if(H=rt(W,L),H===null)throw rt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let lt,tt,ut,It,pt,O,I,q,it,ft,ot,Pt,_t,Rt,Kt,$,dt,Lt,zt,wt,Jt,Vt,se,G;function vt(){lt=new l_(H),lt.init(),Vt=new Vv(H,lt),tt=new i_(H,lt,t,Vt),ut=new Bv(H,lt),tt.reverseDepthBuffer&&l&&ut.buffers.depth.setReversed(!0),It=new f_(H),pt=new Tv,O=new zv(H,lt,ut,pt,tt,Vt,It),I=new r_(y),q=new c_(y),it=new vg(H),se=new e_(H,it),ft=new h_(H,it,It,se),ot=new p_(H,ft,it,It),zt=new d_(H,tt,O),$=new s_(pt),Pt=new wv(y,I,q,lt,tt,se,$),_t=new qv(y,pt),Rt=new Ev,Kt=new Dv(lt),Lt=new t_(y,I,q,ut,ot,d,c),dt=new Fv(y,ot,tt),G=new $v(H,It,tt,ut),wt=new n_(H,lt,It),Jt=new u_(H,lt,It),It.programs=Pt.programs,y.capabilities=tt,y.extensions=lt,y.properties=pt,y.renderLists=Rt,y.shadowMap=dt,y.state=ut,y.info=It}vt();let et=new Ah(y,H);this.xr=et,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=lt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=lt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(L){L!==void 0&&(D=L,this.setSize(N,B,!1))},this.getSize=function(L){return L.set(N,B)},this.setSize=function(L,W,K=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,B=W,e.width=Math.floor(L*D),e.height=Math.floor(W*D),K===!0&&(e.style.width=L+"px",e.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(N*D,B*D).floor()},this.setDrawingBufferSize=function(L,W,K){N=L,B=W,D=K,e.width=Math.floor(L*K),e.height=Math.floor(W*K),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(J)},this.setViewport=function(L,W,K,j){L.isVector4?J.set(L.x,L.y,L.z,L.w):J.set(L,W,K,j),ut.viewport(R.copy(J).multiplyScalar(D).round())},this.getScissor=function(L){return L.copy(ct)},this.setScissor=function(L,W,K,j){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,W,K,j),ut.scissor(U.copy(ct).multiplyScalar(D).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(L){ut.setScissorTest(V=L)},this.setOpaqueSort=function(L){Z=L},this.setTransparentSort=function(L){nt=L},this.getClearColor=function(L){return L.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(L=!0,W=!0,K=!0){let j=0;if(L){let X=!1;if(C!==null){let gt=C.texture.format;X=gt===su||gt===iu||gt===nu}if(X){let gt=C.texture.type,At=gt===xi||gt===gs||gt===co||gt===or||gt===Qh||gt===tu,Dt=Lt.getClearColor(),Ut=Lt.getClearAlpha(),Gt=Dt.r,Xt=Dt.g,Nt=Dt.b;At?(p[0]=Gt,p[1]=Xt,p[2]=Nt,p[3]=Ut,H.clearBufferuiv(H.COLOR,0,p)):(_[0]=Gt,_[1]=Xt,_[2]=Nt,_[3]=Ut,H.clearBufferiv(H.COLOR,0,_))}else j|=H.COLOR_BUFFER_BIT}W&&(j|=H.DEPTH_BUFFER_BIT),K&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Rt.dispose(),Kt.dispose(),pt.dispose(),I.dispose(),q.dispose(),ot.dispose(),se.dispose(),G.dispose(),Pt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Gu),et.removeEventListener("sessionend",Wu),ss.stop()};function at(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=It.autoReset,W=dt.enabled,K=dt.autoUpdate,j=dt.needsUpdate,X=dt.type;vt(),It.autoReset=L,dt.enabled=W,dt.autoUpdate=K,dt.needsUpdate=j,dt.type=X}function Tt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Wt(L){let W=L.target;W.removeEventListener("dispose",Wt),_e(W)}function _e(L){Ge(L),pt.remove(L)}function Ge(L){let W=pt.get(L).programs;W!==void 0&&(W.forEach(function(K){Pt.releaseProgram(K)}),L.isShaderMaterial&&Pt.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,K,j,X,gt){W===null&&(W=Et);let At=X.isMesh&&X.matrixWorld.determinant()<0,Dt=Xm(L,W,K,j,X);ut.setMaterial(j,At);let Ut=K.index,Gt=1;if(j.wireframe===!0){if(Ut=ft.getWireframeAttribute(K),Ut===void 0)return;Gt=2}let Xt=K.drawRange,Nt=K.attributes.position,Qt=Xt.start*Gt,le=(Xt.start+Xt.count)*Gt;gt!==null&&(Qt=Math.max(Qt,gt.start*Gt),le=Math.min(le,(gt.start+gt.count)*Gt)),Ut!==null?(Qt=Math.max(Qt,0),le=Math.min(le,Ut.count)):Nt!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,Nt.count));let ue=le-Qt;if(ue<0||ue===1/0)return;se.setup(X,j,Dt,K,Ut);let sn,ee=wt;if(Ut!==null&&(sn=it.get(Ut),ee=Jt,ee.setIndex(sn)),X.isMesh)j.wireframe===!0?(ut.setLineWidth(j.wireframeLinewidth*kt()),ee.setMode(H.LINES)):ee.setMode(H.TRIANGLES);else if(X.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),ut.setLineWidth(Ft*kt()),X.isLineSegments?ee.setMode(H.LINES):X.isLineLoop?ee.setMode(H.LINE_LOOP):ee.setMode(H.LINE_STRIP)}else X.isPoints?ee.setMode(H.POINTS):X.isSprite&&ee.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ee.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ee.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ft=X._multiDrawStarts,oi=X._multiDrawCounts,ne=X._multiDrawCount,Un=Ut?it.get(Ut).bytesPerElement:1,Us=pt.get(j).currentProgram.getUniforms();for(let mn=0;mn<ne;mn++)Us.setValue(H,"_gl_DrawID",mn),ee.render(Ft[mn]/Un,oi[mn])}else if(X.isInstancedMesh)ee.renderInstances(Qt,ue,X.count);else if(K.isInstancedBufferGeometry){let Ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,oi=Math.min(K.instanceCount,Ft);ee.renderInstances(Qt,ue,oi)}else ee.render(Qt,ue)};function re(L,W,K){L.transparent===!0&&L.side===Je&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,$o(L,W,K),L.side=Gi,L.needsUpdate=!0,$o(L,W,K),L.side=Je):$o(L,W,K)}this.compile=function(L,W,K=null){K===null&&(K=L),m=Kt.get(K),m.init(W),M.push(m),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),L!==K&&L.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let j=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let Dt=gt[At];re(Dt,K,X),j.add(Dt)}else re(gt,K,X),j.add(gt)}),M.pop(),m=null,j},this.compileAsync=function(L,W,K=null){let j=this.compile(L,W,K);return new Promise(X=>{function gt(){if(j.forEach(function(At){pt.get(At).currentProgram.isReady()&&j.delete(At)}),j.size===0){X(L);return}setTimeout(gt,10)}lt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Dn=null;function ri(L){Dn&&Dn(L)}function Gu(){ss.stop()}function Wu(){ss.start()}let ss=new kd;ss.setAnimationLoop(ri),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(L){Dn=L,et.setAnimationLoop(L),L===null?ss.stop():ss.start()},et.addEventListener("sessionstart",Gu),et.addEventListener("sessionend",Wu),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(W),W=et.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,W,C),m=Kt.get(L,M.length),m.init(W),M.push(m),st.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k.setFromProjectionMatrix(st),Y=this.localClippingEnabled,F=$.init(this.clippingPlanes,Y),g=Rt.get(L,E.length),g.init(),E.push(g),et.enabled===!0&&et.isPresenting===!0){let gt=y.xr.getDepthSensingMesh();gt!==null&&Gc(gt,W,-1/0,y.sortObjects)}Gc(L,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Z,nt),bt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,bt&&Lt.addToRenderList(g,L),this.info.render.frame++,F===!0&&$.beginShadows();let K=m.state.shadowsArray;dt.render(K,L,W),F===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(m.setupLights(),W.isArrayCamera){let gt=W.cameras;if(X.length>0)for(let At=0,Dt=gt.length;At<Dt;At++){let Ut=gt[At];qu(j,X,L,Ut)}bt&&Lt.render(L);for(let At=0,Dt=gt.length;At<Dt;At++){let Ut=gt[At];Xu(g,L,Ut,Ut.viewport)}}else X.length>0&&qu(j,X,L,W),bt&&Lt.render(L),Xu(g,L,W);C!==null&&(O.updateMultisampleRenderTarget(C),O.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(y,L,W),se.resetDefaultState(),b=-1,T=null,M.pop(),M.length>0?(m=M[M.length-1],F===!0&&$.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Gc(L,W,K,j){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||k.intersectsSprite(L)){j&&mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(st);let At=ot.update(L),Dt=L.material;Dt.visible&&g.push(L,At,Dt,K,mt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||k.intersectsObject(L))){let At=ot.update(L),Dt=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),mt.copy(L.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),mt.copy(At.boundingSphere.center)),mt.applyMatrix4(L.matrixWorld).applyMatrix4(st)),Array.isArray(Dt)){let Ut=At.groups;for(let Gt=0,Xt=Ut.length;Gt<Xt;Gt++){let Nt=Ut[Gt],Qt=Dt[Nt.materialIndex];Qt&&Qt.visible&&g.push(L,At,Qt,K,mt.z,Nt)}}else Dt.visible&&g.push(L,At,Dt,K,mt.z,null)}}let gt=L.children;for(let At=0,Dt=gt.length;At<Dt;At++)Gc(gt[At],W,K,j)}function Xu(L,W,K,j){let X=L.opaque,gt=L.transmissive,At=L.transparent;m.setupLightsView(K),F===!0&&$.setGlobalState(y.clippingPlanes,K),j&&ut.viewport(R.copy(j)),X.length>0&&qo(X,W,K),gt.length>0&&qo(gt,W,K),At.length>0&&qo(At,W,K),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function qu(L,W,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new _i(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Mo:xi,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let gt=m.state.transmissionRenderTarget[j.id],At=j.viewport||R;gt.setSize(At.z,At.w);let Dt=y.getRenderTarget();y.setRenderTarget(gt),y.getClearColor(S),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear(),bt&&Lt.render(K);let Ut=y.toneMapping;y.toneMapping=Hi;let Gt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),F===!0&&$.setGlobalState(y.clippingPlanes,j),qo(L,K,j),O.updateMultisampleRenderTarget(gt),O.updateRenderTargetMipmap(gt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,Qt=W.length;Nt<Qt;Nt++){let le=W[Nt],ue=le.object,sn=le.geometry,ee=le.material,Ft=le.group;if(ee.side===Je&&ue.layers.test(j.layers)){let oi=ee.side;ee.side=on,ee.needsUpdate=!0,$u(ue,K,j,sn,ee,Ft),ee.side=oi,ee.needsUpdate=!0,Xt=!0}}Xt===!0&&(O.updateMultisampleRenderTarget(gt),O.updateRenderTargetMipmap(gt))}y.setRenderTarget(Dt),y.setClearColor(S,P),Gt!==void 0&&(j.viewport=Gt),y.toneMapping=Ut}function qo(L,W,K){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,gt=L.length;X<gt;X++){let At=L[X],Dt=At.object,Ut=At.geometry,Gt=j===null?At.material:j,Xt=At.group;Dt.layers.test(K.layers)&&$u(Dt,W,K,Ut,Gt,Xt)}}function $u(L,W,K,j,X,gt){L.onBeforeRender(y,W,K,j,X,gt),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(y,W,K,j,L,gt),X.transparent===!0&&X.side===Je&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,y.renderBufferDirect(K,W,j,X,L,gt),X.side=Gi,X.needsUpdate=!0,y.renderBufferDirect(K,W,j,X,L,gt),X.side=Je):y.renderBufferDirect(K,W,j,X,L,gt),L.onAfterRender(y,W,K,j,X,gt)}function $o(L,W,K){W.isScene!==!0&&(W=Et);let j=pt.get(L),X=m.state.lights,gt=m.state.shadowsArray,At=X.state.version,Dt=Pt.getParameters(L,X.state,gt,W,K),Ut=Pt.getProgramCacheKey(Dt),Gt=j.programs;j.environment=L.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(L.isMeshStandardMaterial?q:I).get(L.envMap||j.environment),j.envMapRotation=j.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Gt===void 0&&(L.addEventListener("dispose",Wt),Gt=new Map,j.programs=Gt);let Xt=Gt.get(Ut);if(Xt!==void 0){if(j.currentProgram===Xt&&j.lightsStateVersion===At)return Zu(L,Dt),Xt}else Dt.uniforms=Pt.getUniforms(L),L.onBeforeCompile(Dt,y),Xt=Pt.acquireProgram(Dt,Ut),Gt.set(Ut,Xt),j.uniforms=Dt.uniforms;let Nt=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Nt.clippingPlanes=$.uniform),Zu(L,Dt),j.needsLights=$m(L),j.lightsStateVersion=At,j.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.lightProbe.value=X.state.probe,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.directionalShadowMap.value=X.state.directionalShadowMap,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotShadowMap.value=X.state.spotShadowMap,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMap.value=X.state.pointShadowMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Xt,j.uniformsList=null,Xt}function Yu(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=nr.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Zu(L,W){let K=pt.get(L);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Xm(L,W,K,j,X){W.isScene!==!0&&(W=Et),O.resetTextureUnits();let gt=W.fog,At=j.isMeshStandardMaterial?W.environment:null,Dt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:mr,Ut=(j.isMeshStandardMaterial?q:I).get(j.envMap||At),Gt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Nt=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,le=!!K.morphAttributes.color,ue=Hi;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ue=y.toneMapping);let sn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ee=sn!==void 0?sn.length:0,Ft=pt.get(j),oi=m.state.lights;if(F===!0&&(Y===!0||L!==T)){let bn=L===T&&j.id===b;$.setState(j,L,bn)}let ne=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==oi.state.version||Ft.outputColorSpace!==Dt||X.isBatchedMesh&&Ft.batching===!1||!X.isBatchedMesh&&Ft.batching===!0||X.isBatchedMesh&&Ft.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ft.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ft.instancing===!1||!X.isInstancedMesh&&Ft.instancing===!0||X.isSkinnedMesh&&Ft.skinning===!1||!X.isSkinnedMesh&&Ft.skinning===!0||X.isInstancedMesh&&Ft.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ft.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ft.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ft.instancingMorph===!1&&X.morphTexture!==null||Ft.envMap!==Ut||j.fog===!0&&Ft.fog!==gt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==$.numPlanes||Ft.numIntersection!==$.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==Xt||Ft.morphTargets!==Nt||Ft.morphNormals!==Qt||Ft.morphColors!==le||Ft.toneMapping!==ue||Ft.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Ft.__version=j.version);let Un=Ft.currentProgram;ne===!0&&(Un=$o(j,W,X));let Us=!1,mn=!1,qr=!1,fe=Un.getUniforms(),Jn=Ft.uniforms;if(ut.useProgram(Un.program)&&(Us=!0,mn=!0,qr=!0),j.id!==b&&(b=j.id,mn=!0),Us||T!==L){ut.buffers.depth.getReversed()?(Q.copy(L.projectionMatrix),Q0(Q),tg(Q),fe.setValue(H,"projectionMatrix",Q)):fe.setValue(H,"projectionMatrix",L.projectionMatrix),fe.setValue(H,"viewMatrix",L.matrixWorldInverse);let Li=fe.map.cameraPosition;Li!==void 0&&Li.setValue(H,ht.setFromMatrixPosition(L.matrixWorld)),tt.logarithmicDepthBuffer&&fe.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&fe.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,mn=!0,qr=!0)}if(X.isSkinnedMesh){fe.setOptional(H,X,"bindMatrix"),fe.setOptional(H,X,"bindMatrixInverse");let bn=X.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),fe.setValue(H,"boneTexture",bn.boneTexture,O))}X.isBatchedMesh&&(fe.setOptional(H,X,"batchingTexture"),fe.setValue(H,"batchingTexture",X._matricesTexture,O),fe.setOptional(H,X,"batchingIdTexture"),fe.setValue(H,"batchingIdTexture",X._indirectTexture,O),fe.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(H,"batchingColorTexture",X._colorsTexture,O));let $r=K.morphAttributes;if(($r.position!==void 0||$r.normal!==void 0||$r.color!==void 0)&&zt.update(X,K,Un),(mn||Ft.receiveShadow!==X.receiveShadow)&&(Ft.receiveShadow=X.receiveShadow,fe.setValue(H,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Jn.envMap.value=Ut,Jn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Jn.envMapIntensity.value=W.environmentIntensity),mn&&(fe.setValue(H,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&qm(Jn,qr),gt&&j.fog===!0&&_t.refreshFogUniforms(Jn,gt),_t.refreshMaterialUniforms(Jn,j,D,B,m.state.transmissionRenderTarget[L.id]),nr.upload(H,Yu(Ft),Jn,O)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(nr.upload(H,Yu(Ft),Jn,O),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&fe.setValue(H,"center",X.center),fe.setValue(H,"modelViewMatrix",X.modelViewMatrix),fe.setValue(H,"normalMatrix",X.normalMatrix),fe.setValue(H,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let bn=j.uniformsGroups;for(let Li=0,Di=bn.length;Li<Di;Li++){let Ju=bn[Li];G.update(Ju,Un),G.bind(Ju,Un)}}return Un}function qm(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function $m(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,W,K){pt.get(L.texture).__webglTexture=W,pt.get(L.depthTexture).__webglTexture=K;let j=pt.get(L);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){let K=pt.get(L);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,K=0){C=L,x=W,A=K;let j=!0,X=null,gt=!1,At=!1;if(L){let Ut=pt.get(L);if(Ut.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(H.FRAMEBUFFER,null),j=!1;else if(Ut.__webglFramebuffer===void 0)O.setupRenderTarget(L);else if(Ut.__hasExternalTextures)O.rebindTextures(L,pt.get(L.texture).__webglTexture,pt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Nt=L.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&pt.has(Nt)&&(L.width!==Nt.image.width||L.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(L)}}let Gt=L.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(At=!0);let Xt=pt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?X=Xt[W][K]:X=Xt[W],gt=!0):L.samples>0&&O.useMultisampledRTT(L)===!1?X=pt.get(L).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[K]:X=Xt,R.copy(L.viewport),U.copy(L.scissor),v=L.scissorTest}else R.copy(J).multiplyScalar(D).floor(),U.copy(ct).multiplyScalar(D).floor(),v=V;if(ut.bindFramebuffer(H.FRAMEBUFFER,X)&&j&&ut.drawBuffers(L,X),ut.viewport(R),ut.scissor(U),ut.setScissorTest(v),gt){let Ut=pt.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ut.__webglTexture,K)}else if(At){let Ut=pt.get(L.texture),Gt=W||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.__webglTexture,K||0,Gt)}b=-1},this.readRenderTargetPixels=function(L,W,K,j,X,gt,At){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=pt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){ut.bindFramebuffer(H.FRAMEBUFFER,Dt);try{let Ut=L.texture,Gt=Ut.format,Xt=Ut.type;if(!tt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-j&&K>=0&&K<=L.height-X&&H.readPixels(W,K,j,X,Vt.convert(Gt),Vt.convert(Xt),gt)}finally{let Ut=C!==null?pt.get(C).__webglFramebuffer:null;ut.bindFramebuffer(H.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(L,W,K,j,X,gt,At){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=pt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){let Ut=L.texture,Gt=Ut.format,Xt=Ut.type;if(!tt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-j&&K>=0&&K<=L.height-X){ut.bindFramebuffer(H.FRAMEBUFFER,Dt);let Nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.bufferData(H.PIXEL_PACK_BUFFER,gt.byteLength,H.STREAM_READ),H.readPixels(W,K,j,X,Vt.convert(Gt),Vt.convert(Xt),0);let Qt=C!==null?pt.get(C).__webglFramebuffer:null;ut.bindFramebuffer(H.FRAMEBUFFER,Qt);let le=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await j0(H,le,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,gt),H.deleteBuffer(Nt),H.deleteSync(le),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,K=0){L.isTexture!==!0&&(eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);let j=Math.pow(2,-K),X=Math.floor(L.image.width*j),gt=Math.floor(L.image.height*j),At=W!==null?W.x:0,Dt=W!==null?W.y:0;O.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,At,Dt,X,gt),ut.unbindTexture()},this.copyTextureToTexture=function(L,W,K=null,j=null,X=0){L.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,L=arguments[1],W=arguments[2],X=arguments[3]||0,K=null);let gt,At,Dt,Ut,Gt,Xt,Nt,Qt,le,ue=L.isCompressedTexture?L.mipmaps[X]:L.image;K!==null?(gt=K.max.x-K.min.x,At=K.max.y-K.min.y,Dt=K.isBox3?K.max.z-K.min.z:1,Ut=K.min.x,Gt=K.min.y,Xt=K.isBox3?K.min.z:0):(gt=ue.width,At=ue.height,Dt=ue.depth||1,Ut=0,Gt=0,Xt=0),j!==null?(Nt=j.x,Qt=j.y,le=j.z):(Nt=0,Qt=0,le=0);let sn=Vt.convert(W.format),ee=Vt.convert(W.type),Ft;W.isData3DTexture?(O.setTexture3D(W,0),Ft=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(O.setTexture2DArray(W,0),Ft=H.TEXTURE_2D_ARRAY):(O.setTexture2D(W,0),Ft=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);let oi=H.getParameter(H.UNPACK_ROW_LENGTH),ne=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Un=H.getParameter(H.UNPACK_SKIP_PIXELS),Us=H.getParameter(H.UNPACK_SKIP_ROWS),mn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ue.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ut),H.pixelStorei(H.UNPACK_SKIP_ROWS,Gt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Xt);let qr=L.isDataArrayTexture||L.isData3DTexture,fe=W.isDataArrayTexture||W.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Jn=pt.get(L),$r=pt.get(W),bn=pt.get(Jn.__renderTarget),Li=pt.get($r.__renderTarget);ut.bindFramebuffer(H.READ_FRAMEBUFFER,bn.__webglFramebuffer),ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Di=0;Di<Dt;Di++)qr&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.get(L).__webglTexture,X,Xt+Di),L.isDepthTexture?(fe&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.get(W).__webglTexture,X,le+Di),H.blitFramebuffer(Ut,Gt,gt,At,Nt,Qt,gt,At,H.DEPTH_BUFFER_BIT,H.NEAREST)):fe?H.copyTexSubImage3D(Ft,X,Nt,Qt,le+Di,Ut,Gt,gt,At):H.copyTexSubImage2D(Ft,X,Nt,Qt,le+Di,Ut,Gt,gt,At);ut.bindFramebuffer(H.READ_FRAMEBUFFER,null),ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else fe?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(Ft,X,Nt,Qt,le,gt,At,Dt,sn,ee,ue.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,X,Nt,Qt,le,gt,At,Dt,sn,ue.data):H.texSubImage3D(Ft,X,Nt,Qt,le,gt,At,Dt,sn,ee,ue):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,X,Nt,Qt,gt,At,sn,ee,ue.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,X,Nt,Qt,ue.width,ue.height,sn,ue.data):H.texSubImage2D(H.TEXTURE_2D,X,Nt,Qt,gt,At,sn,ee,ue);H.pixelStorei(H.UNPACK_ROW_LENGTH,oi),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ne),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Un),H.pixelStorei(H.UNPACK_SKIP_ROWS,Us),H.pixelStorei(H.UNPACK_SKIP_IMAGES,mn),X===0&&W.generateMipmaps&&H.generateMipmap(Ft),ut.unbindTexture()},this.copyTextureToTexture3D=function(L,W,K=null,j=null,X=0){return L.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,L=arguments[2],W=arguments[3],X=arguments[4]||0),eo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,K,j,X)},this.initRenderTarget=function(L){pt.get(L).__webglFramebuffer===void 0&&O.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?O.setTextureCube(L,0):L.isData3DTexture?O.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?O.setTexture2DArray(L,0):O.setTexture2D(L,0),ut.unbindTexture()},this.resetState=function(){x=0,A=0,C=null,ut.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fo=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qf=new z,td=new de,ed=new de,Yv=new z,nd=new $t,ma=new z,_l=new zn,id=new $t,vl=new xs,Ga=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tf,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ma),this.boundingBox.expandByPoint(ma)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ma),this.boundingSphere.expandByPoint(ma)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(s),t.ray.intersectsSphere(_l)!==!1&&(id.copy(s).invert(),vl.copy(t.ray).applyMatrix4(id),!(this.boundingBox!==null&&vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new de,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===tf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===S0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;td.fromBufferAttribute(s.attributes.skinIndex,t),ed.fromBufferAttribute(s.attributes.skinWeight,t),Qf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=ed.getComponent(r);if(o!==0){let a=td.getComponent(r);nd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Yv.copy(Qf).applyMatrix4(nd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},po=class extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},ur=class extends an{constructor(t=null,e=1,i=1,s,r,o,a,c,f=vn,u=vn,h,l){super(null,o,a,c,f,u,s,r,h,l),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sd=new $t,Zv=new $t,Wa=class n{constructor(t=[],e=[]){this.uuid=Es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Zv;sd.multiplyMatrices(a,e[r]),sd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ur(e,t,t,wn,kn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new po),this.bones.push(o),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},_s=class extends Be{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new $t,rd=new $t,ga=[],od=new ti,Jv=new $t,jr=new Zt,Qr=new zn,vs=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),od.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Qr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),rd.multiplyMatrices(i,Zs),jr.matrixWorld=rd,jr.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){let c=ga[o];c.instanceId=r,c.object=this,e.push(c)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,eu,kn));let r=this.morphTexture.source.data.data,o=0;for(let f=0;f<i.length;f++)o+=i[f];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var mo=class extends vi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xa=new z,qa=new z,ad=new $t,to=new xs,xa=new zn,yl=new z,cd=new z,Eh=class extends ve{constructor(t=new ie,e=new mo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Xa.fromBufferAttribute(e,s-1),qa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Xa.distanceTo(qa);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;ad.copy(s).invert(),to.copy(t.ray).applyMatrix4(ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=this.isLineSegments?2:1,u=i.index,l=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=f){let m=u.getX(_),E=u.getX(_+1),M=_a(this,t,to,c,m,E);M&&e.push(M)}if(this.isLineLoop){let _=u.getX(p-1),g=u.getX(d),m=_a(this,t,to,c,_,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=f){let m=_a(this,t,to,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){let _=_a(this,t,to,c,p-1,d);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _a(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Xa.fromBufferAttribute(o,s),qa.fromBufferAttribute(o,r),e.distanceSqToSegment(Xa,qa,yl,cd)>i)return;yl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yl);if(!(c<t.near||c>t.far))return{distance:c,point:cd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ld=new z,hd=new z,$a=class extends Eh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ld.distanceTo(hd);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ys=class extends vi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new $t,Ch=new xs,va=new zn,ya=new z,fr=class extends ve{constructor(t=new ie,e=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;ud.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=i.index,h=i.attributes.position;if(f!==null){let l=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=l,_=d;p<_;p++){let g=f.getX(p);ya.fromBufferAttribute(h,g),fd(ya,g,c,s,t,e,this)}}else{let l=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=l,_=d;p<_;p++)ya.fromBufferAttribute(h,p),fd(ya,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fd(n,t,e,i,s,r,o){let a=Ch.distanceSqToPoint(n);if(a<e){let c=new z;Ch.closestPointToPoint(n,c),c.applyMatrix4(i);let f=s.ray.origin.distanceTo(c);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var dr=class extends an{constructor(t,e,i,s,r,o,a,c,f){super(t,e,i,s,r,o,a,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,f;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),f=i[s]-o,f<0)a=s+1;else if(f>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],l=i[s+1]-u,d=(o-u)/l;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ot:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new z,s=[],r=[],o=[],a=new z,c=new $t;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let f=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),l=Math.abs(s[0].z);u<=f&&(f=u,i.set(1,0,0)),h<=f&&(f=h,i.set(0,1,0)),l<=f&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(De(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(De(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ya=class extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),f=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),l=c-this.aX,d=f-this.aY;c=l*u-d*h+this.aX,f=l*h+d*u+this.aY}return i.set(c,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rh=class extends Ya{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,f){s(o,a,f*(a-r),f*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,f,u,h){let l=(o-r)/f-(a-r)/(f+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;l*=u,d*=u,s(o,a,l,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ma=new z,Ml=new au,bl=new au,Sl=new au,Hn=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let f,u;this.closed||a>0?f=s[(a-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),f=Ma);let h=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(f.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(l),d),g=Math.pow(l.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ml.initNonuniformCatmullRom(f.x,h.x,l.x,u.x,p,_,g),bl.initNonuniformCatmullRom(f.y,h.y,l.y,u.y,p,_,g),Sl.initNonuniformCatmullRom(f.z,h.z,l.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(f.x,h.x,l.x,u.x,this.tension),bl.initCatmullRom(f.y,h.y,l.y,u.y,this.tension),Sl.initCatmullRom(f.z,h.z,l.z,u.z,this.tension));return i.set(Ml.calc(c),bl.calc(c),Sl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Kv(n,t){let e=1-n;return e*e*t}function jv(n,t){return 2*(1-n)*n*t}function Qv(n,t){return n*n*t}function oo(n,t,e,i){return Kv(n,t)+jv(n,e)+Qv(n,i)}function ty(n,t){let e=1-n;return e*e*e*t}function ey(n,t){let e=1-n;return 3*e*e*n*t}function ny(n,t){return 3*(1-n)*n*n*t}function iy(n,t){return n*n*n*t}function ao(n,t,e,i,s){return ty(n,t)+ey(n,e)+ny(n,i)+iy(n,s)}var Ih=class extends Vn{constructor(t=new Ot,e=new Ot,i=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ph=class extends Vn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y),ao(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lh=class extends Vn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dh=class extends Vn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uh=class extends Vn{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Vn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y),oo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nh=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],f=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(dd(a,c.x,f.x,u.x,h.x),dd(a,c.y,f.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},sy=Object.freeze({__proto__:null,ArcCurve:Rh,CatmullRomCurve3:Hn,CubicBezierCurve:Ih,CubicBezierCurve3:Ph,EllipseCurve:Ya,LineCurve:Lh,LineCurve3:Dh,QuadraticBezierCurve:Uh,QuadraticBezierCurve3:Za,SplineCurve:Nh});var Tn=class n extends ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let f=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],l=[],d=[],p=0,_=[],g=i/2,m=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(d,2));function E(){let y=new z,w=new z,x=0,A=(e-t)/i;for(let C=0;C<=r;C++){let b=[],T=C/r,R=T*(e-t)+t;for(let U=0;U<=s;U++){let v=U/s,S=v*c+a,P=Math.sin(S),N=Math.cos(S);w.x=R*P,w.y=-T*i+g,w.z=R*N,h.push(w.x,w.y,w.z),y.set(P,A,N).normalize(),l.push(y.x,y.y,y.z),d.push(v,1-T),b.push(p++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let T=_[b][C],R=_[b+1][C],U=_[b+1][C+1],v=_[b][C+1];(t>0||b!==0)&&(u.push(T,R,v),x+=3),(e>0||b!==r-1)&&(u.push(R,U,v),x+=3)}f.addGroup(m,x,0),m+=x}function M(y){let w=p,x=new Ot,A=new z,C=0,b=y===!0?t:e,T=y===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*T,0),l.push(0,T,0),d.push(.5,.5),p++;let R=p;for(let U=0;U<=s;U++){let S=U/s*c+a,P=Math.cos(S),N=Math.sin(S);A.x=b*N,A.y=g*T,A.z=b*P,h.push(A.x,A.y,A.z),l.push(0,T,0),x.x=P*.5+.5,x.y=N*.5*T+.5,d.push(x.x,x.y),p++}for(let U=0;U<s;U++){let v=w+U,S=R+U;y===!0?u.push(S,S+1,v):u.push(S+1,S,v),C+=3}f.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ja=class n extends Tn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class n extends ie{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),f(i),u(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new z,y=new z,w=new z;for(let x=0;x<e.length;x+=3)d(e[x+0],M),d(e[x+1],y),d(e[x+2],w),c(M,y,w,E)}function c(E,M,y,w){let x=w+1,A=[];for(let C=0;C<=x;C++){A[C]=[];let b=E.clone().lerp(y,C/x),T=M.clone().lerp(y,C/x),R=x-C;for(let U=0;U<=R;U++)U===0&&C===x?A[C][U]=b:A[C][U]=b.clone().lerp(T,U/R)}for(let C=0;C<x;C++)for(let b=0;b<2*(x-C)-1;b++){let T=Math.floor(b/2);b%2===0?(l(A[C][T+1]),l(A[C+1][T]),l(A[C][T])):(l(A[C][T+1]),l(A[C+1][T+1]),l(A[C+1][T]))}}function f(E){let M=new z;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(E),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let E=new z;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let y=g(E)/2/Math.PI+.5,w=m(E)/Math.PI+.5;o.push(y,1-w)}p(),h()}function h(){for(let E=0;E<o.length;E+=6){let M=o[E+0],y=o[E+2],w=o[E+4],x=Math.max(M,y,w),A=Math.min(M,y,w);x>.9&&A<.1&&(M<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),w<.2&&(o[E+4]+=1))}}function l(E){r.push(E.x,E.y,E.z)}function d(E,M){let y=E*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let E=new z,M=new z,y=new z,w=new z,x=new Ot,A=new Ot,C=new Ot;for(let b=0,T=0;b<r.length;b+=9,T+=6){E.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),x.set(o[T+0],o[T+1]),A.set(o[T+2],o[T+3]),C.set(o[T+4],o[T+5]),w.copy(E).add(M).add(y).divideScalar(3);let R=g(w);_(x,T+0,E,R),_(A,T+2,M,R),_(C,T+4,y,R)}}function _(E,M,y,w){w<0&&E.x===1&&(o[M]=E.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Ms=class n extends go{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ry={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,f,u,h,l,d;if(i&&(r=hy(n,t,r,e)),n.length>80*e){a=f=n[0],c=u=n[1];for(let p=e;p<s;p+=e)h=n[p],l=n[p+1],h<a&&(a=h),l<c&&(c=l),h>f&&(f=h),l>u&&(u=l);d=Math.max(f-a,u-c),d=d!==0?32767/d:0}return xo(r,o,e,a,c,d,0),o}};function Wd(n,t,e,i,s){let r,o;if(s===My(n,t,e,i)>0)for(r=t;r<e;r+=i)o=pd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=pd(r,n[r],n[r+1],o);return o&&lc(o,o.next)&&(vo(o),o=o.next),o}function bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(lc(e,e.next)||ge(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&my(n,i,s,r);let a=n,c,f;for(;n.prev!==n.next;){if(c=n.prev,f=n.next,r?ay(n,i,s,r):oy(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(f.i/e|0),vo(n),n=f.next,a=f.next;continue}if(n=f,n===a){o?o===1?(n=cy(bs(n),t,e),xo(n,t,e,i,s,r,2)):o===2&&ly(n,t,e,i,s,r):xo(bs(n),t,e,i,s,r,1);break}}}function oy(n){let t=n.prev,e=n,i=n.next;if(ge(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,f=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<f?a:f:c<f?c:f,l=s>r?s>o?s:o:r>o?r:o,d=a>c?a>f?a:f:c>f?c:f,p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=l&&p.y>=h&&p.y<=d&&js(s,a,r,c,o,f,p.x,p.y)&&ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ay(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ge(s,r,o)>=0)return!1;let a=s.x,c=r.x,f=o.x,u=s.y,h=r.y,l=o.y,d=a<c?a<f?a:f:c<f?c:f,p=u<h?u<l?u:l:h<l?h:l,_=a>c?a>f?a:f:c>f?c:f,g=u>h?u>l?u:l:h>l?h:l,m=Fh(d,p,t,e,i),E=Fh(_,g,t,e,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=m&&y&&y.z<=E;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&js(a,u,c,h,f,l,M.x,M.y)&&ge(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&js(a,u,c,h,f,l,y.x,y.y)&&ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&js(a,u,c,h,f,l,M.x,M.y)&&ge(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=E;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&js(a,u,c,h,f,l,y.x,y.y)&&ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!lc(s,r)&&Xd(s,i,i.next,r)&&_o(s,r)&&_o(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),vo(i),vo(i.next),i=n=r),i=i.next}while(i!==n);return bs(i)}function ly(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_y(o,a)){let c=qd(o,a);o=bs(o,o.next),c=bs(c,c.next),xo(o,t,e,i,s,r,0),xo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function hy(n,t,e,i){let s=[],r,o,a,c,f;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,f=Wd(n,a,c,i,!1),f===f.next&&(f.steiner=!0),s.push(xy(f));for(s.sort(uy),r=0;r<s.length;r++)e=fy(s[r],e);return e}function uy(n,t){return n.x-t.x}function fy(n,t){let e=dy(n,t);if(!e)return t;let i=qd(e,n);return bs(i,i.next),bs(e,e.next)}function dy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let l=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=r&&l>i&&(i=l,s=e.x<e.next.x?e:e.next,l===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,f=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&js(o<f?r:i,o,c,f,o<f?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),_o(e,n)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&py(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function py(n,t){return ge(n.prev,n,t.prev)<0&&ge(t.next,n,n.next)<0}function my(n,t,e,i){let s=n;do s.z===0&&(s.z=Fh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gy(s)}function gy(n){let t,e,i,s,r,o,a,c,f=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<f&&(a++,i=i.nextZ,!!i);t++);for(c=f;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,f*=2}while(o>1);return n}function Fh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function xy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function js(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function _y(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vy(n,t)&&(_o(n,t)&&_o(t,n)&&yy(n,t)&&(ge(n.prev,n,t.prev)||ge(n,t.prev,t))||lc(n,t)&&ge(n.prev,n,n.next)>0&&ge(t.prev,t,t.next)>0)}function ge(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function lc(n,t){return n.x===t.x&&n.y===t.y}function Xd(n,t,e,i){let s=Sa(ge(n,t,e)),r=Sa(ge(n,t,i)),o=Sa(ge(e,i,n)),a=Sa(ge(e,i,t));return!!(s!==r&&o!==a||s===0&&ba(n,e,t)||r===0&&ba(n,i,t)||o===0&&ba(e,n,i)||a===0&&ba(e,t,i))}function ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Sa(n){return n>0?1:n<0?-1:0}function vy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Xd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _o(n,t){return ge(n.prev,n,n.next)<0?ge(n,t,n.next)>=0&&ge(n,n.prev,t)>=0:ge(n,t,n.prev)<0||ge(n,n.next,t)<0}function yy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function qd(n,t){let e=new Oh(n.i,n.x,n.y),i=new Oh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function pd(n,t,e,i){let s=new Oh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function My(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ka=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];md(t),gd(i,t);let o=t.length;e.forEach(md);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,gd(i,e[c]);let a=ry.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function md(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function gd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ja=class n extends go{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ke=class n extends go{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ei=class n extends ie{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],f=[],u=[],h=t,l=(e-t)/s,d=new z,p=new Ot;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),c.push(d.x,d.y,d.z),f.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=l}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let E=m+g,M=E,y=E+i+1,w=E+i+2,x=E+1;a.push(M,y,x),a.push(y,w,x)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ss=class n extends ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),f=0,u=[],h=new z,l=new z,d=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let E=[],M=m/i,y=0;m===0&&o===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let x=w/e;h.x=-t*Math.cos(s+x*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+x*r)*Math.sin(o+M*a),p.push(h.x,h.y,h.z),l.copy(h).normalize(),_.push(l.x,l.y,l.z),g.push(x+y,1-M),E.push(f++)}u.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){let M=u[m][E+1],y=u[m][E],w=u[m+1][E],x=u[m+1][E+1];(m!==0||o>0)&&d.push(M,y,x),(m!==i-1||c<Math.PI)&&d.push(y,w,x)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qe=class n extends ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],f=[],u=new z,h=new z,l=new z;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let _=p/s*r,g=d/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),l.subVectors(h,u).normalize(),c.push(l.x,l.y,l.z),f.push(p/s),f.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let _=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,E=(s+1)*d+p;o.push(_,g,E),o.push(g,m,E)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Qa=class n extends ie{constructor(t=new Za(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,f=new Ot,u=new z,h=[],l=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(d,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),E(),m()}function g(M){u=t.getPointAt(M/e,u);let y=o.normals[M],w=o.binormals[M];for(let x=0;x<=s;x++){let A=x/s*Math.PI*2,C=Math.sin(A),b=-Math.cos(A);c.x=b*y.x+C*w.x,c.y=b*y.y+C*w.y,c.z=b*y.z+C*w.z,c.normalize(),l.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let w=(s+1)*(M-1)+(y-1),x=(s+1)*M+(y-1),A=(s+1)*M+y,C=(s+1)*(M-1)+y;p.push(w,x,C),p.push(x,A,C)}}function E(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)f.x=M/e,f.y=y/s,d.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new sy[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ke=class extends vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ud,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function by(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bh=class extends pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nf:r=t,a=2*e-i;break;case sf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nf:o=t,c=2*i-e;break;case sf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let f=(i-e)*.5,u=this.valueSize;this._weightPrev=f/(e-a),this._weightNext=f/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,u=this._offsetPrev,h=this._offsetNext,l=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,m=-l*g+2*l*_-l*p,E=(1+l)*g+(-1.5-2*l)*_+(-.5+l)*p+1,M=(-1-d)*g+(1.5+d)*_+.5*p,y=d*g-d*_;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+E*o[f+w]+M*o[c+w]+y*o[h+w];return r}},kh=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,f=c-a,u=(i-e)/(s-e),h=1-u;for(let l=0;l!==a;++l)r[l]=o[f+l]*h+o[c+l]*u;return r}},zh=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case hh:e=this.InterpolantFactoryMethodLinear;break;case Xc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return hh;case this.InterpolantFactoryMethodSmooth:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&by(s))for(let a=0,c=s.length;a!==c;++a){let f=s[a];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,f=t[a],u=t[a+1];if(f!==u&&(a!==1||f!==t[0]))if(s)c=!0;else{let h=a*i,l=h-i,d=h+i;for(let p=0;p!==i;++p){let _=e[h+p];if(_!==e[l+p]||_!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,l=o*i;for(let d=0;d!==i;++d)e[l+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,f=0;f!==i;++f)e[c+f]=e[a+f];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=hh;var ws=class extends Gn{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Pa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends Gn{};Vh.prototype.ValueTypeName="color";var Hh=class extends Gn{};Hh.prototype.ValueTypeName="number";var Gh=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),f=t*a;for(let u=f+a;f!==u;f+=4)Qn.slerpFlat(r,0,o,f-a,o,f,c);return r}},tc=class extends Gn{InterpolantFactoryMethodLinear(t){return new Gh(this.times,this.values,this.getValueSize(),t)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Gn{constructor(t,e,i){super(t,e,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Pa;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends Gn{};Wh.prototype.ValueTypeName="vector";var Xh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return f.push(u,h),this},this.removeHandler=function(u){let h=f.indexOf(u);return h!==-1&&f.splice(h,2),this},this.getHandler=function(u){for(let h=0,l=f.length;h<l;h+=2){let d=f[h],p=f[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null}}},Sy=new Xh,qh=class{constructor(t){this.manager=t!==void 0?t:Sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ec=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},nc=class extends ec{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wl=new $t,xd=new z,_d=new z,$h=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yh=class extends $h{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends ec{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ic=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cu="\\[\\]\\.:\\/",wy=new RegExp("["+cu+"]","g"),lu="[^"+cu+"]",Ty="[^"+cu.replace("\\.","")+"]",Ay=/((?:WC+[\/:])*)/.source.replace("WC",lu),Ey=/(WCOD+)?/.source.replace("WCOD",Ty),Cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),Iy=new RegExp("^"+Ay+Ey+Cy+Ry+"$"),Py=["material","materials","bones","map"],Zh=class{constructor(t,e,i){let s=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(t){let e=Iy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Py.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===f){f=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let o=t[s];if(o===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Zh;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q2=new Float32Array(1);var vd=new $t,sc=class{constructor(t,e,i=0,s=1/0){this.ray=new xs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,i=[]){return Jh(t,this,i,e),i.sort(yd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Jh(t[s],this,i,e);return i.sort(yd),i}};function yd(n,t){return n.distance-t.distance}function Jh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jh(r[o],t,e,!0)}}var Md=new z,Ta=new z,rc=class{constructor(t=new z,e=new z){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Md.subVectors(t,this.start),Ta.subVectors(this.end,this.start);let i=Ta.dot(Ta),r=Ta.dot(Md)/i;return e&&(r=De(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function hc(n){return Math.max(40,Math.min(160,Math.round(n/20)*20))}var $d=n=>n/125;function uu(n,t=!1){let e=new nc(t?13818367:16775935,t?13544653:16768745,t?1.47:1.54),i=new yo(t?16768969:16773604,t?1.77:1.91);i.position.set(-6,10,5);let s=new yo(t?11924735:14282239,t?1.37:1.18);return s.position.set(4,5,-6),n.add(i,e,s,i.target),t&&(i.castShadow=!0,Object.assign(i.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:.05,far:40}),i.shadow.normalBias=.019,i.shadow.bias=-38e-5,i.shadow.radius=3,i.shadow.mapSize.set(2048,2048)),i}var hu,Yd=10;function xr(){if(hu)return hu;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.24,.89],[.53,.54],[.84,.094],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),hu=new dr(n)}function yi(n,t,e=.34){let i=new Zt(new ln(n,t),new Se({map:xr(),color:4141399,transparent:!0,opacity:e,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.018,i}var bo=new z;function An(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;bo.copy(t),bo[i]=0,bo.normalize();let f=.5*o/(o+a),u=1-bo.angleTo(n)/c;return Math.sign(bo[e])===1?u*f:a/(o+a)+f+f*(1-u)}var uc=class extends me{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,c=new z,f=new z(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,l=this.attributes.uv.array,d=u.length/6,p=new z,_=.5/s;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[g+0]=f.x*Math.sign(a.x)+c.x*r,u[g+1]=f.y*Math.sign(a.y)+c.y*r,u[g+2]=f.z*Math.sign(a.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/d)){case 0:p.set(1,0,0),l[m+0]=An(p,c,"z","y",r,i),l[m+1]=1-An(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),l[m+0]=1-An(p,c,"z","y",r,i),l[m+1]=1-An(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),l[m+0]=1-An(p,c,"x","z",r,t),l[m+1]=An(p,c,"z","x",r,i);break;case 3:p.set(0,-1,0),l[m+0]=1-An(p,c,"x","z",r,t),l[m+1]=1-An(p,c,"z","x",r,i);break;case 4:p.set(0,0,1),l[m+0]=1-An(p,c,"x","y",r,t),l[m+1]=1-An(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),l[m+0]=An(p,c,"x","y",r,t),l[m+1]=1-An(p,c,"y","x",r,e);break}}};var Jd=Math.PI*2,Zd=(n,t)=>Math.sign(n)*Math.abs(n)**t;function Kd(n,t,e,i=!0){let s=[],r=[],o=[],a=[],c=i?n:n+1;for(let u=0;u<t;u++)for(let h=0;h<c;h++){let[l,d,p,_=1,g=0,m=0]=e(h/n,u,h);if(s.push(l,d,p),a.push(_),o.push(g,m),u){if(h===n)continue;let E=(u-1)*c+h,M=(u-1)*c+(h+1)%c;r.push(E,M,E+c,E+c,M,M+c)}}let f=new ie;return f.setAttribute("position",new Bt(s,3)),f.setAttribute("uv",new Bt(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.ao=a,f}function xe(n,t=16,e=1,i=!1){let s=Kd(t,n.length,(r,o)=>{let[a,c,f=c,u=0,h=1,l=0]=n[o],d=(r-.5)*Jd,p=te.clamp(.5+d/3.36,0,1);return[l+c*Zd(Math.sin(d),e),a,u+f*Zd(Math.cos(d),e),h,p,(a+.54)/1.08]},!i);if(i){let r=s.attributes.normal;for(let o=0;o<n.length;o++){let a=o*(t+1);r.setXYZ(a,0,r.getY(a),r.getZ(a)),r.setXYZ(a+t,0,r.getY(a),r.getZ(a))}}return s}function hn(n,t,e,i=12,s=8){return new Ss(1,i,s).scale(n,t,e)}function je(n,t,e,i=.06,s=1){return i?new uc(n,t,e,s,i):new me(n,t,e)}function Mi(n,t,e=8,i=1,s=0,r=[0,0,1]){let o=n.map(f=>new z(...f));if(s){let f=new Hn(o);o=Array.from({length:s+1},(h,l)=>f.getPoint(l/s));let u=t;t=o.map((h,l)=>{let d=l/s*(u.length-1),p=Math.floor(d);return te.lerp(u[p],u[p+1]??u[p],d-p)})}let a=new z(...r),c=o.map((f,u)=>{let h=o[Math.min(u+1,o.length-1)].clone().sub(o[Math.max(u-1,0)]).normalize();Math.abs(h.dot(a))>.995&&(a=new z(1,0,0));let l=a.clone().cross(h).normalize();return a=h.clone().cross(l).normalize(),[l,a]});return Kd(e,o.length,(f,u)=>{let[h,l]=c[u],d=f*Jd,p=o[u].clone().addScaledVector(h,t[u]*Math.cos(d)).addScaledVector(l,t[u]*i*Math.sin(d));return[p.x,p.y,p.z,.8+.2*Math.sin(Math.PI*u/(o.length-1))]})}function Qe(n,t,e=1){let i=new Mt(t),s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=(n.userData.ao?.[o]??1)*(typeof e=="function"?e(s.getX(o),s.getY(o),s.getZ(o)):e);r.push(i.r*a,i.g*a,i.b*a)}return n.setAttribute("color",new Bt(r,3)),n}var he={x:-3.42,z:-1.74},Ly=3.25,_r=(n,t,e)=>Math.min(e,Math.max(t,n)),fc=(n,t)=>Math.hypot(n,t),Ht=(n,t)=>fc(n.x-t.x,n.z-t.z),ye=n=>-6.22-.6*Math.sin(n*.52),jd=n=>n.z<ye(n.x),Si={left:-36,right:36,top:-55,bottom:29},pc={left:-13,right:13,top:76,bottom:100},fn=[{x:0,z:26},{x:0,z:78}],wo=[[-8,81],[8,81],[-9,88],[9,88],[-8,96],[8,96],[0,97]],Qd=n=>n.z>=pc.top?1:0,En=[Ly,-22.5,22.5],tp=n=>En.some(t=>Math.abs(n-t)<=1.28),Wn=n=>Qd(n)===1||!jd(n)&&Math.abs(n.x)<10.4&&n.z<8,Xn=n=>jd(n)?n.z<-28?2:1:0,bi=[[-8.45,-.62,.94],[-8.6,-4.7,.83],[-1.11,-4.19,.67],[7.42,-3.29,1.15],[8.42,1.659,.78],[-7.92,7.2,.99],[-4.93,11.38,.82],[7.71,9.59,.99],[10.7,6.7,1.13],[-12,1.33,1.18],[-14,6.44,1.3],[-12,-3,.9],[14,-2.32,1.17],[-7.64,-10.81,1.32],[-4.32,-9.63,.95],[.59,-12.54,1.09],[9.43,-11.1,.94],[11.2,-12.3,1.26],[-12.63,-14.66,1.16],[-8.93,-17.42,.91],[-6.45,-23.45,1.22],[.13,-19.51,1.12],[7.38,-18.37,1.26],[11.37,-16.61,.95],[12.5,-23.17,1.26],[4.3,-26.42,1.21],[-10.55,-28.33,1.04],[-14.57,-21.21,.86],[-3.38,-29.71,.96],[14.59,-29.24,1.1]],Cs=[[-5.17,3.96,1],[5.32,4.26,.91],[8.2,-.06,.6],[1.16,-4.6,.58],[-9.45,5.38,.83],[-10.23,-10.8,.92],[-1.06,-10.43,.69],[7.62,-9.66,.61],[7.44,-21.5,1.1],[-6.53,-15.1,.72],[-13.6,-25.5,1.1],[1.43,-24.31,.81],[12.5,3.66,.69]],mc=[[1.77,-9.84],[6.29,-11.32],[-2.42,-14.43],[3.16,-16.08],[12.46,-14.67],[-10.74,-13.69],[-5.3,-19.4],[10.54,-22.29],[.3,-22.46],[-11.8,-22.36],[-4.91,-26.33],[5.77,-28.72],[13.67,-26.48],[-13.19,-9.16]];mc.push([-29,-14],[30,-10],[-23,-24],[20,-22],[32,-28],[27,-45],[8,-49],[-9,-51],[-17,-38],[-32,-49],[-30,-34],[3,-36],[14,-31],[-21,-46]);var fu=[[4.65,-10.23,4,0],[-2.26,-12.2,4,0],[19,-19,4,1],[9.11,-16.4,5,0],[-8.65,-12.6,5,0],[-16.4,-18.2,5,1],[-4.03,-17.15,6,0],[24.43,-12.11,6,0],[30.45,-23.52,6,1],[13.21,-21.82,7,0],[-29,-11.1,7,0],[-22,-25.16,7,1],[-12.18,4.03,0,0],[4.12,11.82,0,0],[-25,8,0,1],[12.73,2.03,1,0],[21.71,13.1,1,0],[29,19.5,1,1],[-5.5,14.88,2,0],[16.6,16.3,2,0],[7,24.85,2,1],[-15.36,21.08,3,0],[-28.82,18.1,3,0],[-11.52,26,3,1],[-12,-32,8,0],[6.35,-33.5,8,0],[17,-42,8,1],[10,-39.3,9,0],[-27,-37.4,9,0],[-30,-45.55,9,1],[-21,-34,10,0],[28,-35,10,0],[-14,-49,10,1],[-4.8,-40.51,11,0],[26.51,-47.4,11,0],[1.5,-51.6,11,1]],Dy=[...mc,...fu];for(let n=0;n<258;n++){let t=Math.sin(n*78.59)*35,e=Math.cos(n*33.15)*41-13;Math.abs(t)<2.8&&e>22||Math.abs(t)<17&&e>=-31&&e<=11||Math.abs(e-ye(t))<3||Dy.some(([i,s])=>fc(t-i,e-s)<2.45)||bi.some(([i,s])=>fc(t-i,e-s)<3.3)||Cs.some(([i,s])=>fc(t-i,e-s)<2.5)||(n%3===1?Cs:bi).push([t,e,.74+n%11*.057])}var ep=[[-4.62,-3.98,2.47],[-2.17,-3.33,.72],[5.41,-2.42,.45],[-3.62,-1.91,.47],...[-4.32,4.32].flatMap(n=>[78,84,92,98].map(t=>[n,t,.87])),...wo.map(([n,t])=>[n,t,2.28]),...bi.map(([n,t,e])=>[n,t,e*.582]),...Cs.map(([n,t,e])=>[n,t,e*.83])],dc=new Map,Uy=(n,t)=>Math.floor(n/4)*256+Math.floor(t/4);for(let n of ep){let[t,e,i]=n;for(let s=Math.floor((t-i)/4);s<=Math.floor((t+i)/4);s++)for(let r=Math.floor((e-i)/4);r<=Math.floor((e+i)/4);r++){let o=s*256+r;dc.has(o)||dc.set(o,[]),dc.get(o).push(n)}}var Ny=[];function un(n,t){let e=t>=pc.top?pc:Si;if(n<e.left||n>e.right||t<e.top||t>e.bottom||Math.abs(t-ye(n))<1.57&&!tp(n))return!1;for(let[i,s,r]of dc.get(Uy(n,t))??Ny)if((i-n)**2+(s-t)**2<r*r)return!1;return!0}function du(n,t,e,i,s){let[r,o]=n,a=Math.floor(Math.random()*121);for(let c=0;c<121;c++){let f=(a+37*c)%121,u={x:r+f%11-5,z:o+Math.floor(f/11)-5};if(!(s&&u.x===s.homeX&&u.z===s.homeZ)&&!(Wn(u)||Xn(u)!==t||Math.abs(u.z-ye(u.x))<1.9||Ht(u,fn[0])<2.2)&&!(!un(u.x,u.z)||!un(u.x+.35,u.z)||!un(u.x-.35,u.z)||!un(u.x,u.z+.35)||!un(u.x,u.z-.35))&&!(e.some(h=>h.hp&&Ht(h,u)<1.65)||i.some(h=>Ht(h,u)<1.1)))return u}return{x:r,z:o}}function pu(n,t,e){un(n.x+t,n.z+e)?(n.x+=t,n.z+=e):un(n.x+t,n.z)?n.x+=t:un(n.x,n.z+e)&&(n.z+=e)}function So(n,t){let e=t.x-n.x,i=t.z-n.z,s=e*e+i*i;if(!s)return!0;for(let[r,o,a]of ep){if(r+a<Math.min(n.x,t.x)||r-a>Math.max(n.x,t.x)||o+a<Math.min(n.z,t.z)||o-a>Math.max(n.z,t.z))continue;let c=_r(((r-n.x)*e+(o-n.z)*i)/s,0,1);if((n.x+c*e-r)**2+(n.z+c*i-o)**2<a*a)return!1}if(Math.min(n.z,t.z)<-4&&Math.max(n.z,t.z)>-8.5){let r=Math.ceil(Math.sqrt(s)*24);for(let o=1;o<=r;o++){let a=n.x+e*o/r;if(Math.abs(n.z+i*o/r-ye(a))<1.57&&!tp(a))return!1}}return!0}function To(n,t){let e=Qd(n)?pc:Si,i={x:_r(t.x,e.left,e.right),z:_r(t.z,e.top,e.bottom)};if(!un(i.x,i.z))t:for(let u=.24;u<4;u+=.24)for(let h=0;h<24;h++){let l=Math.atan2(n.z-i.z,n.x-i.x)+Math.PI/12*h,d=i.x+u*Math.cos(l),p=i.z+u*Math.sin(l);if(un(d,p)){i.x=d,i.z=p;break t}}if(So(n,i))return[i];let s=[{...n,g:0,f:0}],r=new Map,o=s[0],a=u=>{let h=s.length;for(;h>0;){let l=h-1>>1;if(s[l].f<=u.f)break;s[h]=s[l],h=l}s[h]=u},c=()=>{let u=s[0],h=s.pop();if(s.length){let l=0;for(;2*l+1<s.length;){let d=2*l+1;if(d+1<s.length&&s[d+1].f<s[d].f&&d++,s[d].f>=h.f)break;s[l]=s[d],l=d}s[l]=h}return u};for(let u=0;s.length&&u<34500;u++){let h=c();if(!(h.g>(r.get(h.x*256+h.z)??1/0))){if(Ht(h,i)<Ht(o,i)&&(o=h),Ht(h,i)<.76&&So(h,i)){o={...i,prev:h};break}for(let l=-1;l<=1;l++)for(let d=-1;d<=1;d++){let p={x:Math.round(2*h.x+l)/2,z:Math.round(2*h.z+d)/2,prev:h},_=p.x*256+p.z,g=h.g+Ht(h,p);(r.get(_)??1/0)<=g||!un(p.x,p.z)||!un((h.x+p.x)/2,(h.z+p.z)/2)||(r.set(_,g),a({...p,g,f:g+Ht(p,i)*1.12}))}}}let f=[];for(;o.prev;){f.unshift({x:o.x,z:o.z});let u=o.prev;for(;u.prev&&So(o,u.prev);)u=u.prev;o=u}return f}function Cn(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var gc=136,Fy=-13,mu=[[[0,27],[-2,22],[-2,13],[1.1,8],[-.7,3.5],[0,.72],[1.1,-.9],[3.25,-3.12],[3.25,-7],[3.25,-9.4],[2.3,-12.31],[3.32,-15.7],[.43,-18.5],[-2.1,-22.6],[-2.8,-27]],[[.23,.33],[-1.9,-.16],[-3.48,-1.09],[-4.15,-2.3]],[[-2.7,-.62],[-7,1.74],[-12,.16],[-17,2.4]],[[.38,1.01],[3.1,1.1],[6,.03],[11.27,1.1],[17,-.1]],[[2.85,-11.32],[6.9,-13.52],[11,-14.24],[14.76,-18.33],[12.04,-22.64],[7.33,-24.36],[3,-28.94]],[[2.5,-15.5],[-2.3,-15.4],[-5.88,-13.1],[-10.33,-12.2],[-14.8,-16.8],[-14.3,-22.8],[-19,-30],[-22,-42],[-13,-50]],[[-17,2.4],[-22.5,-3],[-22.5,-11],[-16,-16],[-14,-21]],[[17,-.1],[22.5,-3],[22.5,-10],[17,-17],[20,-26],[26,-36],[20,-48],[3,-52]],[[-2.8,-27],[3,-32],[6,-39],[-4,-45],[1,-52]],[[-30,15],[-16,19],[-2,22],[10,20],[23,14],[22.5,-3]],[[-22.5,-3],[-28,6],[-30,15]]],xc=mu.map(n=>new Hn(n.map(([t,e])=>new z(t,0,e))).getSpacedPoints(n.length*6));function vr(n,t,e=0){if(n*n+t*t<(2.05+e)**2)return!0;for(let[i,s]of xc.entries()){let r=(i===0?1.41:i===1?1.11:.838)+e;for(let o of s)if((o.x-n)**2+(o.z-t)**2<r*r)return!0}return!1}function np(n){let t=Cn(307),e=n?3072:4096,i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d");s.scale(e/gc,e/gc),s.translate(68,81);let r=(l,d,p,_,g,m=0)=>{s.fillStyle=g,s.beginPath(),s.ellipse(l,d,p,_,m,0,Math.PI*2),s.fill()};function o(l,d,p,_,g){s.save(),s.translate(l,d),s.scale(p,_);let m=s.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,g),m.addColorStop(.43,g+"ac"),m.addColorStop(1,g+"00"),r(0,0,1,1,m),s.restore()}let a=s.createLinearGradient(0,24,1,-52);[[0,"#566675"],[.295,"#728b93"],[.42,"#617783"],[.59,"#688e89"],[.65,"#827a91"],[.78,"#695881"],[1,"#544c72"]].forEach(([l,d])=>a.addColorStop(l,d)),s.fillStyle=a,s.fillRect(-68,-81,136,136);for(let l=0;l<1130;l++){let d=t()*98-49,p=t()*110-70;s.globalAlpha=t()*.31,o(d,p,1+t()*5,.6+t()*4,t()>.5?"#c697a9":"#203853")}s.globalAlpha=1;for(let l=0;l<32e3;l++){let d=t()*90-45,p=t()*100-64;r(d,p,.043+t()*.23,.033+t()*.077,t()>.5?"#c5e9e125":"#162f572a",t()*2)}s.lineCap=s.lineJoin="round";let c=(l,d,p)=>{s.beginPath();for(let _ of l)s.lineTo(_.x,_.z);s.strokeStyle=d,s.lineWidth=p,s.stroke()};for(let[l,d]of[["#73838b",.58],["#b1a099",.168],["#bdaea4",0]]){for(let[p,_]of xc.entries())c(_,l,(p===0?2.97:p===1?2.3:1.61)+d);r(.02,0,2.36+d,2.03+d,l,-.57)}for(let l=0;l<2900;l++){let d=xc[Math.floor(t()*xc.length)],p=d[Math.floor(t()*d.length)],_=p.x+t()*3.6-1.8,g=p.z+t()*3.6-1.8;vr(_,g,.1)&&r(_,g,.037+t()*.122,.019+t()*.064,t()<.45?"#7b637545":"#f9dfbf45",t()-.5)}for(let l=0;l<290;l++){let d=t()*72-36,p=t()*84-55;if(!vr(d,p,-.15))continue;let _=.094+t()*.284,g=_*.72;r(d,p+.038,_,g,"#837788"),r(d,p,_,g,"#c2b8b4")}let f=Array.from({length:690},(l,d)=>{let p=-65+d*.19;return{x:p,z:ye(p)}});for(let[l,d]of[[3.58,"#48435f"],[3.21,"#635574"],[2.96,"#384266"],[2.765,"#85e4dc"],[2.64,"#3d97ab"],[2.26,"#236083"],[1.84,"#223e69"]])c(f,d,l);for(let l=0;l<478;l++){let d=t()*84-42,p=ye(d)+(t()-.5)*2.31;r(d,p,t()*.22+.03,.014+t()*.046,t()<.3?"#e1fff99d":"#2cb8ce66",-.17*Math.cos(d*.52))}for(let[l,d,p]of bi)o(l+.52*p,d-.53*p,2.77*p,2.4*p,"#373851"),o(l,d,.93*p,.78*p,"#1a293b");for(let[l,d,p]of Cs)o(l,d,1.6*p,1.29*p,"#414058");o(-4.53,-3.35,4.88,3.37,"#386976"),o(-2.11,-3.44,1.33,.83,"#6a6860");for(let l of En)o(l,ye(l),2.3,3.42,"#192742");for(let l=0;l<225;l++){let d=t()*82-41,p=t()*94-59;if(vr(d,p,.82)||Math.abs(p-ye(d))<2.5)continue;let _=.5+t()*1.4;for(let g=0;g<3;g++)s.strokeStyle=g?"#c9b4d54f":"#4259706b",s.lineWidth=.042,s.beginPath(),s.ellipse(d,p,_+g*.127,_*.72+g*.11,.53,.2+g*.27,4.98),s.stroke()}for(let l=0;l<12;l++){s.beginPath(),s.arc(0,0,2.035,l*.524,l*.524+.388),s.strokeStyle="#ede2cead",s.lineWidth=.049,s.stroke();let d=l*.524;r(2.033*Math.cos(d),2.033*Math.sin(d),.064,.064,"#685873")}let u=new dr(i);u.colorSpace=rn,u.anisotropy=4;let h=new Zt(new ln(gc,gc),new ke({map:u,roughness:1}));return h.rotation.x=-Math.PI/2,h.position.z=Fy,h.receiveShadow=!0,h}var ni="#394766",Oy="#29445c",ze="#d6ccca",yr="#dfa46a",gu="#8a6582",_c="#84edde",Xi="#fffdf0",vc=Math.PI,{cos:Rn,sin:qn}=Math;function ip(n,t){let e=Cn(147),i=V=>V[Math.floor(e()*V.length)],s=new Map,r={},o=new $t,a=new Qn,c=new z,f=new z,u=new cn;function h(V,k){return r[V]||(r[V]=k()),r[V]}function l(V,k,F,Y,Q,st,ht,mt,Et=0,bt=0,kt=0,H=!0){let rt=V.id+"-"+H;s.has(rt)||s.set(rt,{g:V,cast:H,items:[]}),o.compose(f.set(F,Y,Q),a.setFromEuler(u.set(Et,bt,kt,"YXZ")),c.set(st,ht,mt)),s.get(rt).items.push({matrix:o.clone(),color:new Mt(k),x:F,y:Y,z:Q,r:Math.max(st,ht,mt),cluster:_})}let d=[];function p(V,k,F,Y,Q){d.push({x:V,y:k,z:F,r:Y,color:new Mt(Q),cluster:_})}let _=null,g=(V,k,F,Y,Q,st,ht,mt=0,Et=0,bt=0,kt=!0)=>l(h("orb",()=>Qe(hn(1,1,1,12,8),Xi,(H,rt)=>.84+rt*.17)),V,k,F,Y,Q,st,ht,mt,Et,bt,kt),m=(V,k,F,Y,Q,st,ht,mt=0,Et=0,bt=0,kt=.09)=>l(h("box"+kt,()=>je(1,1,1,kt)),V,k,F,Y,Q,st,ht,mt,Et,bt),E=(V,k,F,Y,Q,st,ht,mt=0,Et=0,bt=0)=>l(h("cyl",()=>new Tn(1,1,1,30)),V,k,F,Y,Q,st,ht,mt,Et,bt),M=(V,k,F,Y,Q,st,ht,mt=0,Et=0,bt=0,kt=!1)=>l(h("small",()=>hn(1,1,1,6,4)),V,k,F,Y,Q,st,ht,mt,Et,bt,kt),y=(V,k,F,Y,Q,st,ht,mt=0,Et=!1)=>l(h("rock",()=>Qe(new Ms(1,0),Xi,(bt,kt)=>.8+.22*kt)),V,k,F,Y,Q,st,ht,.11,mt,.14,Et);function w(V,k,F,Y,Q=5){let st=e()*6.28;for(let ht=0;ht<Q;ht++){let mt=st+ht*2.4,Et=F*(.65+.55*e()),bt=h("petal",()=>Qe(xe([[0,.047,.03],[.34,.18,.086],[.63,.165,.077],[.911,.095,.048,.048],[1,.002,.002,.09]],5),Xi,(kt,H)=>.54+.55*H));l(bt,i(Y),V,.008,k,Et,Et,Et,e()*.9+.28,mt,0,F>.45)}}let x=["#8ca4ae","#8595b5","#ad9aba","#8fbfb6"],A=["#384964","#5a6791","#709aab","#64baae"];n.add(np(t));function C(V,k,F,Y){if(vr(V,k,.28))return;let Q=h("stalk",()=>Mi([[0,0,0],[.16,.57,0],[.12,.87,0],[0,1,0]],[.072,.049,.071,.045],5));l(Q,"#675580",V,0,k,F,F,F),M(Y,V,F,k,.172*F,.256*F,.169*F),M(ze,V-.04*F,F*1.112,k+.085*F,.109*F,.116*F,.102*F)}function b(V,k,F,Y){let Q=k<-28,st=Y%4===1,ht=Q?"#695580":"#485471",mt=Q?"#f59b94":st?"#9fe6d6":"#ffbd90",Et=Q?"#8a657f":st?"#417f8c":"#906884",bt=h("spire",()=>Qe(xe([[0,.528],[.294,.34],[.645,.21,.219,0,1,-.091],[1.31,.135,.135,0,1,-.241],[1.86,.172,.17,0,1,-.143],[2.22,.31],[2.48,.523]],10),Xi,(rt,lt)=>.72+lt*.09)),kt=h("saucer",()=>{let rt=xe([[-.31,.035],[-.255,.59],[-.157,1.24],[-.062,1.445],[.051,1.478],[.194,1.15],[.28,.596],[.473,.281],[.508,.002]],28),lt=rt.attributes.position;for(let tt=0;tt<lt.count;tt++){let ut=Math.atan2(lt.getX(tt),lt.getZ(tt));lt.setY(tt,lt.getY(tt)+.091*Math.sin(ut*4)*Math.hypot(lt.getX(tt),lt.getZ(tt)))}return rt.computeVertexNormals(),Qe(rt,Xi,(tt,ut)=>.87+ut*.58)});function H(rt,lt,tt,ut){l(bt,ht,rt,0,lt,tt,tt,tt);for(let It=0;It<3;It++){let pt=2.132+It*.109;E(It===1?mt:Et,rt,pt*tt,lt,(.319+It*.071)*tt,.074*tt,(.319+It*.071)*tt)}l(kt,mt,rt,2.491*tt,lt,1.018*tt,tt,1.018*tt,ut,.11,ut),l(kt,Et,rt,2.597*tt,lt,tt,tt,tt,ut,.11,ut),g(mt,rt,3.094*tt,lt,.186*tt,.151*tt,.186*tt);for(let It=0;It<9;It++){let pt=It*2.399,O=.962*qn(pt),I=.962*Rn(pt),q=ut*(O-I)+.09*Math.sin(4*(pt-.11));if(M(mt,rt+O*tt,(2.831+q)*tt,lt+I*tt,.098*tt,.047*tt,.11*tt),It%2===0){let it=.31+.232*Math.cos(It*6.9);M(ht,rt+O*tt,(2.31-it*.5+q)*tt,lt+I*tt,.024*tt,(it*.6+.026)*tt,.024*tt),M(mt,rt+O*tt,(2.29-it+q)*tt,lt+I*tt,.069*tt,.135*tt,.069*tt),p(rt+O*tt,(2.29-it+q)*tt,lt+I*tt,.704*tt,mt)}}}if(_={x:V,z:k,s:F},Y%5===2){let rt=h("ancient",()=>new qe(1,.17,7,36,5.59));l(rt,"#484268",V,1.48*F,k,F,F,F,.03,-.4,.962),l(rt,"#88ccd4",V,1.48*F,k,.975*F,.975*F,.975*F,.03,-.4,.81),l(rt,ht,V,1.48*F,k,1.12*F,1.12*F,1.12*F,.03,-.4,1.53);let lt=h("seed",()=>new Ke(1));l(lt,mt,V,1.58*F,k,.297*F,.557*F,.297*F,0,.62),p(V,1.58*F,k,2.08*F,mt),y(ht,V,.293*F,k,.885*F,.598*F,.68*F,.62)}else if(Q){let rt=h("curl",()=>Qe(Mi([[.13,0,0],[.47,.46,.05],[.88,1.07,-.07],[.75,1.714,-.267],[.37,2.16,-.228],[.38,2.538,-.144]],[.295,.301,.209,.174,.109,.018],t?6:9,.77,t?5:12),Xi,(tt,ut)=>.57+.175*ut));for(let tt=0;tt<4;tt++){let ut=tt*vc*.5+Y*.53,It=.84+.23*Rn(tt*1.8+Y);l(rt,tt%2?"#997aab":"#627e99",V,0,k,F,F*It,F,0,ut);for(let pt=0;pt<3;pt++){let O=.737+.154*pt,I=.04-pt*.07,q=.68+.19*pt,it=(.093-pt*.012)*F;M(tt%2?"#ffc887":"#aadcca",V+(Rn(ut)*O+qn(ut)*I)*F,F*It*q,k+(Rn(ut)*I-qn(ut)*O)*F,it,it,it)}M("#eeb09f",V+(.38*Rn(ut)-.15*qn(ut))*F,2.62*F*It,k+(-.15*Rn(ut)-.38*qn(ut))*F,.055*F,.13*F,.055*F)}let lt=h("violet-seed",()=>Qe(xe([[0,.012],[.16,.211],[.59,.363],[.81,.299],[1,.012]],7),Xi,(tt,ut)=>.76+.4*ut));p(V,1.951*F,k,2.436*F,"#ee85ab"),l(lt,"#eda3a7",V,1.275*F,k,F,1.135*F,F,0,Y),l(lt,"#ffd695",V,1.616*F,k,1.075*F,.521*F,1.075*F,0,Y),l(lt,"#ffd695",V,2.597*F,k,.304*F,.328*F,.304*F,0,Y)}else if(k<ye(V)&&Y%3===0){let rt=h("lens",()=>new qe(1,.077,6,29));for(let lt of[-1,1]){let tt=h("fin",()=>Qe(xe([[0,.36,.329],[.577,.435,.341],[1.252,.184,.258],[2,.115,.181],[2.18,0,0]],6),Xi,(ut,It)=>.74+.12*It));l(tt,"#484361",V+.526*lt*F,0,k,F,F,F,0,.07,-lt*.202),l(rt,"#9adaa9",V+.83*lt*F,1.47*F,k,.218*F,.248*F,.195*F,1.57,0,.14)}p(V,1.87*F,k,2.88*F,"#8ffff2"),g("#447486",V,1.87*F,k,.392*F,.39*F,.392*F),g("#a5f2d5",V,1.878*F,k,.281*F,.281*F,.48*F),l(rt,"#d5b48b",V,1.87*F,k,.571*F,.571*F,.571*F,.11,-.21),l(rt,"#95ccc1",V,1.87*F,k,.751*F,.751*F,.751*F,.81,1.34);for(let lt=0;lt<3;lt++)M("#c4e7e4",V,(.57+.286*lt)*F,k,.074*F,.11*F,.074*F)}else H(V,k,F,.14*Math.sin(Y+1)),H(V-.839*F,k+.4*F,.48*F,-.172);_=null;for(let rt=0;rt<6;rt++){let lt=rt*2.39;w(V+.553*F*Rn(lt),k+.553*F*qn(lt),(.64+.447*e())*F,Q?x:A,5),rt<3&&C(V+.918*F*Rn(lt),k+.918*F*qn(lt),F*.644,mt)}}bi.forEach(([V,k,F],Y)=>b(V,k,F,Y));for(let V=0;V<20;V++)for(let k of[-1,1]){let F=k*40,Y=V*4.65-57;y("#57627f",F,0,Y,3.36,3+e()*4,4.71,V,!0),y("#514967",V*4.45-40,0,k>0?33:-60,4.29,3+e()*3,4.2,V,!0)}function T(V,k,F){for(let Y=0;Y<5;Y++){let Q=Y*2.4,st=Y?.718:0,ht=F*(Y?.25+e()*.35:1);y(i(["#414966","#555472","#6e627d"]),V+F*st*Rn(Q),.24*ht,k+F*st*qn(Q),ht,.834*ht,ht*.86,Q,!0),w(V+F*Rn(Q),k+F*qn(Q),F*(.47+e()*.64),A)}for(let Y=0;Y<3;Y++){let Q=(Y-1)*F*.376,st=F*(Y===1?1.59:1.15),ht=h("spike",()=>new Ja(1,1,5));l(ht,["#987dab","#9eb6c8","#a38991"][Y],V+Q,.54*st,k,st*.245,st,st*.25,0,.39,-Q*.7)}}for(let V of Cs)T(...V);for(let V=0;V<(t?3160:5530);V++){let k=e()*76-38,F=e()*88-57;if(Math.abs(F-ye(k))<1.78||vr(k,F,.02))continue;let Y=e();if(Y<.11){let Q=i(["#ce9e91","#80c0d4","#ffb791","#a786ce"]);for(let st=0;st<3;st++)C(k+e()*.53,F+e()*.37,.39+e()*.41,Q)}else if(Y<.25)w(k,F,.36+e()*.41,e()<.6?A:x,5);else if(Y<.35)for(let Q=0;Q<3;Q++){let st=e()*.186+.047;y("#6e6383",k+e()*.44,.007,F+e()*.4,st,.6*st,st,e()*6)}else w(k,F,.11+e()*.201,x,3)}for(let V=0;V<204;V++){let k=e()*76-38;if(En.some(st=>Math.abs(k-st)<1.86))continue;let F=V%2?1:-1,Y=ye(k)+F*(1.39+e()*.179),Q=e()*.363+.088;y("#595677",k,.008,Y,Q,.762*Q,Q*.968,e()*4,!0),V%3===0&&w(k,Y+F*.3,.85,A),V%6===0&&g("#58909f",k,.014,Y-F*.65,.231,.029,.167)}let R=-4.65,U=-4.02;_={x:R,z:U,s:1.4,lab:!0},E(ni,R,.18,U,2.49,.34,2.21),E(ze,R,.373,U,2.45,.12,2.188),E("#c1ced4",R,1.27,U,2.21,1.71,2.03),E(ze,R,1.44,U,2.23,1.511,2.059),E(ni,R,1.665,U,2.264,.956,2.088),E("#30637e",R,1.698,U,2.282,.707,2.095),E("#6caabb",R,1.913,U,2.287,.19,2.102);for(let V=0;V<12;V++){let k=V*vc/6;m(ze,R+2.22*qn(k),1.69,U+2.055*Rn(k),.135,1.15,.107,0,k)}g(ze,R,2.23,U,2.342,1.317,2.186),E(gu,R,2.364,U,2.365,.241,2.193),E(ze,R,2.167,U,2.4,.217,2.239),E(ni,R,3.437,U,.99,.188,.893),E(yr,R,3.594,U,.852,.136,.765),g("#5d91ab",R,3.65,U,.674,.319,.61),E(ni,R-1.031,3.762,U-.13,.048,1.786,.048),g(yr,R-1.031,4.639,U-.13,.131,.131,.131),m(ze,R,.82,U+1.973,1.67,2.56,.648,0,0,0,.173),m(ni,R,.91,U+2.081,1.426,2.055,.636,0,0,0,.158),m("#5d849b",R,.906,U+2.225,1.17,1.81,.389,0,0,0,.128),m(ni,R,.853,U+2.431,.052,1.674,.04);for(let V of[-1,1])m(_c,R+.306*V,1.252,U+2.43,.355,.356,.057,0,0,0,.282);m(gu,R,2.115,U+2.149,1.893,.311,.947),m(ze,R,2.1,U+2.645,.928,.092,.045);for(let V=0;V<3;V++)m(V===2?"#8ba2b0":ze,R,.345-V*.127,U+2.408+V*.245,1.723+.079*V,.194,.411);let v=R+.027;E(ze,v,2.822,U+1.948,.525,.124,.525,vc/2),E(gu,v,2.822,U+2.023,.425,.062,.425,vc/2),g(yr,v,2.822,U+2.105,.209,.209,.093),l(h("logo",()=>new qe(.299,.032,6,26)),ze,v,2.822,U+2.179,1,.44,1,0,0,.388);for(let V of[-1,1])m(ni,R+1.25*V,1.049,U+1.698,.253,1.98,.213,0,.644*V),m(_c,R+1.289*V,1.042,U+1.783,.069,.603,.117,0,.644*V);_=null,m(ni,he.x,.614,he.z,.396,1.226,.375),m(ze,he.x,1.098,he.z,.865,.694,.323,-.29),m(Oy,he.x,1.132,he.z+.117,.742,.548,.161,-.29),m(_c,he.x,1.176,he.z+.218,.231,.24,.044,-.29,0,.785);for(let[V,k,F]of[[-2.09,.426,-3.056],[-1.386,.365,-3.69],[-2.041,1.101,-3.181],[-7.181,.404,-2.224]]){let Y=k>1?.72:1;m("#535671",V,k,F,.899*Y,.822*Y,.825*Y,0,-.258),m(yr,V,k+.254*Y,F,.934*Y,.186*Y,.848*Y,0,-.258),m(ze,V-.091,k-.052,F+.394*Y,.416*Y,.229*Y,.052*Y,0,-.258)}for(let V of En){let k=ye(V);for(let F=0;F<11;F++){let Y=k-2.167+.433*F;m(F%2?"#686b81":"#777c90",V,.045,Y,3.17,.115,.418,0,0,0,.049);for(let Q of[-1,1])if(m(_c,V+Q*1.276,.108,Y,.056,.021,.357),F%4===1&&m("#e6dacc",V+Q*.16,.108,Y,.362,.021,.069,0,-.539*Q),F%5===0){let st=V+Q*1.549;E(ni,st,.447,Y,.132,.878,.132),E(ze,st,.717,Y,.168,.49,.168),E(yr,st,.94,Y,.182,.13,.182)}}for(let F of[-1,1])m("#444061",V+F*1.54,.164,k,.153,.249,4.707),m("#89d2da",V+F*1.54,.678,k,.121,.109,4.473)}let S=5.41,P=-2.42;E("#353c5a",S,.868,P,.105,1.736,.105),E(ze,S,1.727,P,.15,.182,.15),m("#6d7591",S,1.277,P,1.5,.55,.17,0,-.25,.09),m("#374661",S-.024,1.307,P+.053,1.417,.433,.124,0,-.25,.09);for(let V of[-1,1])m(ze,S-.22,1.342+.075*V,P+.126,.305,.105,.058,0,-.25,V*.668);m(ze,S+.032,1.34,P+.157,.535,.097,.06,0,-.25,.09);for(let V=0;V<=12;V++)for(let k of[-1,1])for(let[F,Y]of[[36.36*k,-55+7*V],[-36+V*6,k>0?29.33:-55.33]])E(ni,F,.293,Y,.148,.58,.148),E(yr,F,.629,Y,.129,.107,.129);let N=new ke({roughness:.92});for(let V of s.values()){let{g:k,cast:F,items:Y}=V,Q=new Map;for(let ht of Y){let mt=Math.floor(ht.x/8)*8+4,Et=Math.floor(ht.z/8)*8+4,bt=mt*256+Et;Q.has(bt)||Q.set(bt,{x:mt,z:Et,r:0,items:[]});let kt=Q.get(bt);kt.r=Math.max(kt.r,ht.r+6+Math.abs(ht.y-1.127)*1.68),kt.items.push(ht)}V.cells=[...Q.values()],V.items=null;let st=V.mesh=new vs(k,N,Y.length);st.instanceMatrix.setUsage(As),st.setColorAt(0,Y[0].color),st.instanceColor.setUsage(As),st.frustumCulled=!1,st.castShadow=F,st.receiveShadow=!0,n.add(st)}let B=new vs(new ln(1,1),new Se({transparent:!0,map:xr(),depthWrite:!1,blending:gi,opacity:.35,fog:!1}),d.length);B.frustumCulled=!1,n.add(B);let D=-100,Z=-100,nt=0,J=0,ct=0;return(V,k,F,Y,Q)=>{if(Math.hypot(V-D,k-Z)<.22&&Math.abs(F-nt)<.015&&Y===J&&Q===ct)return;D=V,Z=k,nt=F,J=Y,ct=Q;let st=qn(F),ht=Rn(F);a.setFromEuler(u.set(-.543,F,0,"YXZ"));let mt=0;for(let Et of d){let{x:bt,y:kt,z:H,r:rt,color:lt,cluster:tt}=Et,ut=(bt-V)*ht-(H-k)*st,It=(H-k)*ht+(bt-V)*st;if(Math.abs(ut)>Y+rt||Math.abs((kt-1.127)*.856-It*.517)>Q+rt)continue;let pt=(tt.z-k)*ht+(tt.x-V)*st;pt>.24&&Math.abs((tt.x-V)*ht-(tt.z-k)*st)<1.77*tt.s+.42&&pt<6.8*tt.s||(o.compose(f.set(bt+st*rt*.23,kt+rt*.14,H+ht*rt*.23),a,c.set(rt,rt,1)),B.setMatrixAt(mt,o),B.setColorAt(mt++,lt))}B.count=mt,mt&&(B.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0);for(let{mesh:Et,cells:bt,cast:kt}of s.values()){let H=0;for(let rt of bt){let lt=rt.x-V,tt=rt.z-k;if(!(Math.abs(lt*ht-tt*st)>Y+rt.r+2||Math.abs(lt*st+tt*ht)>Q*1.94+rt.r*2+2))for(let ut of rt.items){let It=ut.x-V,pt=ut.z-k;if(ut.r>=4.2&&(Math.abs(ut.x)>=40||ut.z>=33||ut.z<=-60)&&It*st+pt*ht>0)continue;let O=ut.r+(kt?1.07:.45);if(Math.abs(It*ht-pt*st)>Y+O||Math.abs((ut.y-1.127)*.856-(It*st+pt*ht)*.517)>Q+O)continue;let I=ut.cluster;if(I){let q=(I.x-V)*ht-(I.z-k)*st,it=(I.z-k)*ht+(I.x-V)*st;if(I.lab){if(it>.24&&it<5.85&&Math.abs(q)<2.77&&ut.y>.41)continue}else if(it>.24&&Math.abs(q)<1.77*I.s+.42&&it<6.8*I.s)continue}Et.setMatrixAt(H,ut.matrix),Et.setColorAt(H,ut.color),H++}}if(Et.count=H,Et.visible=H>0,!!H)for(let rt of[Et.instanceMatrix,Et.instanceColor])rt.clearUpdateRanges(),rt.addUpdateRange(0,rt.itemSize*H),rt.needsUpdate=!0}}}var $i=["Headgear","Overhead-Gear","Facegear","Neckgear","Bodygear","Mainhand-Gear","Offhand-Gear","Leggear","Footgear","Handgear","Wristgear","Auragear"],Mr=["Beginner","Vanguard"],Yi=(n,t)=>n===5||n===6?!t:n>=14?!!t:!0,Ao=n=>n.gear.includes(14)?"thrust":n.gear.includes(15)?"slash":n.gear.includes(5)?"scan":"punch",wi={thrust:.4,slash:.5},yc=[3,4,5,6,7,8,9,10],By=[["Orbit Shell","\u0E2B\u0E21\u0E27\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28","def",2],["Halo Relay","\u0E40\u0E2A\u0E32\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","pulse",4],["Echo Visor","\u0E41\u0E27\u0E48\u0E19\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C\u0E41\u0E23\u0E48","atk",2],["Thermal Collar","\u0E1B\u0E01\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1B\u0E23\u0E31\u0E1A\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34","def",1],["Pioneer Vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E41\u0E23\u0E48","def",2],["Pulse Reader","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2A\u0E41\u0E01\u0E19\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E23\u0E48","pulse",3,"neutral"],["Prism Cell","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E1C\u0E25\u0E36\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19","heal",3],["Drift Cargo","\u0E01\u0E32\u0E07\u0E40\u0E01\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21\u0E40\u0E01\u0E23\u0E32\u0E30\u0E40\u0E02\u0E48\u0E32","def",1],["Trek Boots","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1C\u0E34\u0E27\u0E14\u0E32\u0E27","speed",5],["Link Gloves","\u0E16\u0E38\u0E07\u0E21\u0E37\u0E2D\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","atk",2],["Field Band","\u0E2A\u0E32\u0E22\u0E23\u0E31\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","heal",2],["Aether Ring","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01 Elite","atk",6],["Rare Earth Stone","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E27\u0E34\u0E08\u0E31\u0E22","",0],["Elite Core","\u0E41\u0E01\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15 Elite","",0],["Shard Knife","\u0E21\u0E35\u0E14\u0E1C\u0E25\u0E36\u0E01\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E31\u0E49\u0E19\u0E08\u0E32\u0E01 Luma Fields \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E41\u0E17\u0E07","atk",5,"dark"],["Dusk Saber","\u0E14\u0E32\u0E1A\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E41\u0E23\u0E48\u0E21\u0E48\u0E27\u0E07\u0E02\u0E2D\u0E07 Violet Reach \u0E43\u0E0A\u0E49\u0E17\u0E48\u0E32\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1F\u0E31\u0E19\u0E42\u0E04\u0E49\u0E07","atk",7,"water"],["Orbit Guard","\u0E42\u0E25\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E41\u0E19\u0E27\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","def",3],["Life Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 HP \u0E17\u0E31\u0E19\u0E17\u0E35","hp",45],["Azure Tonic","\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 SP \u0E17\u0E31\u0E19\u0E17\u0E35","energy",35],["Solar Tonic","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35 60 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","boost",6]].map(([n,t,e,i,s=null],r)=>({id:r,name:n,description:t,stat:e,value:i,element:s,category:r>=17?"usable":r===12||r===13?"quest":"gear",cooldown:r>=17?r===19?60:8:0,slot:r>=17?null:$i[r>=14?r===16?6:5:r]??null})),sp={12:2},Mc={atk:"ATK",def:"DEF",speed:"SPD %",pulse:"Pulse",heal:"Regen"},ky=[{id:0,name:"Star Punch",base:8,growth:5,scaling:3,cooldown:.64,stat:"atk",max_rank:10},{id:1,name:"Nova Pulse",element:"spirit",base:25,growth:12,scaling:3,cooldown:5,stat:"pulse",max_rank:10},{id:2,name:"Regen",base:20,growth:10,scaling:0,cooldown:12,stat:"heal",max_rank:10},{id:3,name:"Flux",base:22,growth:4,scaling:0,cooldown:16,stat:"energy",max_rank:10},{id:4,name:"Prism Ward",base:2,growth:1,scaling:0,cooldown:18,stat:"ward",max_rank:10},{id:5,name:"Comet",element:"fire",base:17,growth:7,scaling:3,cooldown:2.5,stat:"atk",max_rank:10}].map((n,t)=>({element:null,...n,cost:[0,12,10,0,8,6][t],role:["normal","active","hp","sp","buff","active"][t]})),zy=[{id:0,name:"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E23\u0E27\u0E08",objective:"\u0E40\u0E01\u0E47\u0E1A Rare Earth Stone",goal:3,xp:80,field:"stone"},{id:1,name:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E",objective:"\u0E01\u0E33\u0E08\u0E31\u0E14\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E15\u0E48\u0E32\u0E07\u0E14\u0E32\u0E27",goal:5,xp:65,field:"kills"},{id:2,name:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34",objective:"\u0E40\u0E01\u0E47\u0E1A Elite Core",goal:1,xp:120,field:"cores"}],Vy=[{id:0,name:"Gadolinium Base"},{id:1,name:"Gadolinium Settlement"}],Hy=[{id:0,name:"Aurora Basin",terrain:"\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A\u0E2A\u0E1B\u0E2D\u0E23\u0E4C",level:1},{id:1,name:"Luma Fields",terrain:"\u0E17\u0E38\u0E48\u0E07\u0E1C\u0E25\u0E36\u0E01",level:3},{id:2,name:"Violet Reach",terrain:"\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07",level:6}],Gy=[["Velora","earth",0,1,44,7,23],["Nimbi","water",0,1,50,8,25],["Fenn","fire",0,2,62,9,30],["Clove","wind",0,2,70,10,32],["Myla","earth",1,1,48,9,30],["Aster","fire",1,3,80,12,38],["Rook","neutral",1,4,104,14,50],["Orbis","wind",1,4,93,13,47],["Tauri","spirit",2,6,158,18,66],["Vesper","dark",2,6,145,19,70],["Mirra","holy",2,7,172,20,80],["Koru","dark",2,8,210,22,96]],rp=Gy.flatMap(([n,t,e,i,s,r,o],a)=>[0,1].map(c=>({id:a*2+c,name:n,element:t,zone:e,species:a,elite:c,nocturnal:a%2,level:i+c*3,hp:Math.round(s*(c?2.35:1)),attack:Math.round(r*(c?1.55:1)),xp:o*(c?3:1),respawn:c?29:11,drop_id:c?13:null}))),Wy=rp.flatMap(n=>[{monster:n.id,item:17+n.species%3,chance:40},...n.elite?[{monster:n.id,item:13,chance:100}]:[]]).map((n,t)=>({id:t,...n})),Ct={items:By,skills:ky,monsters:rp,quests:zy,zones:Hy,maps:Vy,drops:Wy};function op(n){if(n)for(let t of Object.keys(Ct))Ct[t].splice(0,Ct[t].length,...n[t])}function Ti(n,t=0,e=Ct){if(e.skills[t]?.element)return e.skills[t].element;let i=n.gear.find(s=>e.items[s]?.slot==="Mainhand-Gear");return e.items[i]?.element??"neutral"}function qi(n,t,e=Ct){return n.gear.reduce((i,s)=>i+(e.items[s]?.stat===t?e.items[s].value:0),0)}function Zi(n,t,e=Ct){let i=e.skills[t];return i.base+i.growth*(n.ranks[t]??1)+i.scaling*n.lv+qi(n,i.stat,e)+([0,1,5].includes(t)?n.boost??0:0)}function ap(n,t=Ct){return{atk:Zi(n,0,t),def:qi(n,"def",t)+(n.ward||0),speed:100+qi(n,"speed",t)}}var br=2.71,Sr=1.05,Rs=1.358,bc=.302,xu=.53,Ve=.77,Xy=28*Math.PI/180,ce=[-1,1],tn=n=>n<0?"R":"L",Eo=["Little","Ring","Middle","Index"],_u=n=>(n-1.5)*.071,vu=n=>[.155,.197,.219,.198][n];function cp(){let n=[],t={};function e(h,l,d=0,p=0,_=0){let g=new po;return g.name=h,g.position.set(d,p,_),g.userData.index=n.length,n.push(g),t[h]=g,l&&l.add(g),g}function i(h,l,d=0,p=0,_=0){let g=new ve;g.name="Socket_"+h,g.position.set(d,p,_),l.add(g)}let s=e("root"),r=e("hip",s,0,br),o=e("Spine_Lower",r,0,.045),a=e("Spine_Mid",o,0,.055),c=e("chest",a,0,.06),f=e("Neck",c,0,1.23),u=e("head",f,0,xu,.015);i("Waist",r,0,.145),i("Back",c,0,.57,-.29),i("Chest",c,0,.68,.31),i("Neck",f),i("Head",u,0,.38),i("AboveHead",u,0,.81),i("Face",u,0,-.04,.39),e("Smile",u,0,-.313*Ve,.44*Ve);for(let h of ce){let l=tn(h);i("Ear_"+l,u,h*.435,-.104,.032),e("Gaze_"+l,u,h*.158*Ve,-.064*Ve,.314*Ve),e("Brow_"+l,u,h*.207*Ve,.135*Ve,.452*Ve);let d=e("Clavicle_"+l,c,h*.185,.958),p=e("arm"+h,d,.338*h);p.rotation.z=h*Xy;let _=e("elbow"+h,p,0,-.622),g=e("hand"+h,_,0,-.552);i("Shoulder_"+l,p),i("Wrist_"+l,g),i("Hand_"+l,g,0,-.166,.012);let m=e("grip"+h,g,0,-.178);for(let x=0;x<4;x++){let A=Eo[x]+"_"+l,C=e(A,m,0,0,_u(x));e(A+"_Tip",C,0,-vu(x)*.52)}let E=e("Thumb_"+l,g,-h*.045,-.08,.093);e("Thumb_"+l+"_Tip",E,-h*.035,-.083,.05),e("BeltMount_"+l,r);let M=e("thigh"+h,r,h*.284);i("Hip_"+l,r,h*.446,.12);let y=e("shin"+h,M,0,-Sr),w=e("foot"+h,y,0,-Rs);e("Toe_"+l,w,0,-.12,.245),i("Foot_"+l,w)}return s.updateMatrixWorld(!0),{bones:n,byName:t,root:s}}var yu="#f5ae51",Sc="#413754",qy="#ffecca",lp="#81faff";function hp(n,t){let{patch:e,ball:i,put:s}=n;if(t(14)||t(15)){let r="hand-1",o=t(15),a=o?1.42:.716;n.module(o?"saber":"shard"),e(r,Sc,0,-.164,.023,.101,.461,.107,.032),i(r,yu,0,.066,.023,.092,.087,.092),e(r,yu,0,-.361,.023,.521,.091,.139,.042),e(r,Sc,0,-.412,.023,.268,.161,.174,.029);let c=xe([[-a,.001,.002],[-a*.74,.114,.054],[-a*.17,.157,.072],[0,.104,.056]],4);s(r,c,o?"#8cdfee":"#cfacff",0,-.442,.023),s(r,new Ke(1).scale(.044,a*.409,.024),qy,0,-.442-a*.383,.079),i(r,lp,0,-.412,.113,.058,.053,.029)}if(t(16)){n.module("orbitGuard");let r="hand1";for(let[o,a,c]of[[.114,.469,Sc],[.164,.448,yu],[.183,.391,"#7160ae"],[.223,.286,Sc]])s(r,new Tn(a,a,.104,10),c,o,-.091,.105,[0,-.52,1.57]);s(r,new Ke(1).scale(.105,.229,.146),lp,.307,-.086,.162,[0,-.52,0])}}function up(n,t,e,i,s){let r=n==="slash",o=wi[n],a=(M,y)=>te.smoothstep(t,M,y),c=r?.3:.21,f=a(0,c)-a(c,o),u=a(c,o)-(r?a(o,.65):a(.51,.86)),h=r?a(o,.65)-a(.68,1):0,l=a(0,.2)-a(.7,1),d=u+h,p=(r?-.45:-.24)*f+.31*u+.52*h,_=-.1*f+.38*u+.53*h,g=-.14*f+(r?.38:.58)*u+.44*h,m=a(.14,o)-a(.64,1),E=br-.01-.09*f-.24*d-.1*h-.1*m;if(i.hip.position.z=te.lerp(i.hip.position.z,g,s),i.hip.position.y=te.lerp(i.hip.position.y,E,s),e("hip"),e("chest",.02+_,p,-.11*f+.08*d),e("head",-.18-_*.79,-p*.85,.05*f),e("arm1",-.24*l+.43*d,0,.24+.24*l),e("elbow1",-.34-1.14*l,-.24*l,-.08),e("hand1",0,.14+.49*l,-.45*l),r)e("arm-1",-.04-2.41*f-1.15*u-.88*h,0,-.23-.43*f+.06*u+.29*h),e("elbow-1",-.34-.45*f+.15*u+.1*h,0,.08*d),e("hand-1",-.38*f-.2*u+.16*h,-.13,0);else{let M=f+.65*(a(.51,.8)-a(.8,1));e("arm-1",-.04+.66*M-1.39*u,0,-.23-.2*M+.12*u),e("elbow-1",-.34-1.53*M+.23*u,0,.12*M),e("hand-1",-.24*M-.11*u,-.13,.22*M)}return e("grip-1",0,0,.09+.72*l),e("grip1",0,0,-.09-.72*l),m}function fp(n,t,e,i,s){let r=(u,h)=>te.smoothstep(t,u,h),o=r(0,.23)-r(.23,.47),a=r(.19,.45)-r(.57,.98),c=r(0,.15)-r(.69,1),f=-.43*o+.51*a;i.hip.position.z=te.lerp(i.hip.position.z,.297*a-.126*o,s),e("chest",.04+.27*a-.1*o,f,0),e("head",-.183,-f*.76,.05*c),e("arm1",-.39*c,0,.19+.24*c),e("elbow1",-.34-c*1.316,-.24*c,-.12),e("hand1",0,.61*c,-.49*c),e("arm-1",.311*o-1.493*a,-.208*a,-.222-.246*o),e("elbow-1",-.36-1.171*o+.258*a,.153,0),e("hand-1",n==="scan"?1.22*a:0,.04,0),e("thigh-1",-.056-.584*a,0,-.14),e("shin-1",.094+.49*a),e("thigh1",.22*a,0,.168),e("shin1",.075+.18*o)}var bu={slash:new ei(2.66,3.21,24,1,-Math.PI/2,1.22),scan:new ei(.447,.522,28),punch:new ei(.387,.479,16)},dp=[],Co=bu.slash.attributes.position,Mu=Co.count/2;for(let n=0;n<Co.count;n++){let t=n%Mu/(Mu-1);n<Mu&&Co.setXYZ(n,Co.getX(n)*(1+.2*t),Co.getY(n)*(1+.2*t),0),dp.push(.38,.9,1,(1-t)**1.56)}bu.slash.setAttribute("color",new Bt(dp,4));function pp(n,t,e){let i=n.mode;if(i==="thrust")return;let s=i==="slash",r=s?(e-.32)/.34:(e-.15)/.705;if(t!=="attack"||r<=0||r>=1){n.trace&&(n.trace.visible=!1);return}if(!n.trace){let a=new Se({color:i==="punch"?"#ffeac0":"#9fffff",vertexColors:s,transparent:!0,depthWrite:!1,side:Je,blending:gi});n.trace=new Zt(bu[i],a),n.bones["hand-1"].add(n.trace)}let o=n.trace;if(o.visible=!0,o.material.opacity=.65*Math.sin(r*Math.PI),s)o.position.set(0,1.37,.023),o.rotation.y=-Math.PI/2;else{let a=i==="scan";o.position.set(0,a?0:-.283-r*.721,a?.46+r*.591:.03),o.rotation.x=a?.12:1.57,o.scale.setScalar(.27+r*1.798)}}var $y=[["#663934",1,0,1],["#7367bb",1.06,-.08,.63],["#de6636",.91,-.19,1.1],["#379581",.98,.18,.72],["#448bd7",1,.12,.83],["#514162",.91,0,1.06],["#daa443",1.04,-.03,.66],["#67bdca",.97,-.17,.76],["#82479c",.94,.15,.84],["#cc527a",1.065,.075,.68]],wc="#402739";function Yy(n,t,e,i){let s=n.detail(18,12,7),r=.161,o=[[3.14,"#ffeadd"],[2.3,"#ffefdf"],[1.58,"#fff6ec"],[1.03,"#fff7ee"],[.78,"#fff7ee"],[.533*i,"#fff7ee"],[.51*i,"#341f2b"],[.455*i,e],[.357*i,e],[.337*i,"#241929"],[.14,"#23192a"],[.001,"#23192a"]];n.lod&&o.splice(1,2),n.lite&&(o.splice(1,1),o.splice(-2,1));let a=xe(o.map(([l])=>[r*Math.cos(l),r*Math.sin(l)]),s),c=[],f=Array.from(a.index.array),u=(o.length-1)*s;for(let l=1;l<s-1;l++)f.push(0,l+1,l,u,u+l,u+l+1);for(let[,l]of o){let d=new Mt(l);for(let p=0;p<s;p++)c.push(d.r,d.g,d.b)}a.setIndex(f),a.setAttribute("color",new Bt(c,3)),a.rotateX(Math.PI/2);let h="Gaze_"+tn(t);n.put(h,a,null,0,0,0,[0,t*.192,0]),n.ball(h,"#fffefa",t*.031-.031,.036,.155,.018,.018,.009,null,8,5),n.lod||n.ball(h,"#fff3d7",t*.031+.034,-.018,.148,.007,.007,.005,null,7,4)}function mp(n,t,e){let{module:i,ball:s,tuft:r,lite:o}=n,a="head",[c,f,u,h]=$y[e];i("Head_Base",1);let l=new Mt(t).multiply(new Mt("#ffb597")),d=[[-.54,.042,.061,.187],[-.525,.126,.17,.153],[-.483,.245,.267,.109],[-.416,.351,.362,.061],[-.327,.437,.426,.031],[-.23,.491,.455,.013],[-.155,.503,.467,.006],[-.07,.507,.474],[.005,.509,.474],[.094,.512,.479],[.216,.488,.465],[.34,.423,.412],[.477,.243,.27],[.515,.034,.049]];if(o)for(let x of[12,8,6,4,2,1])d.splice(x,1);let p=xe(d,n.detail(38,25,12),.97),_=p.attributes.position,g=[],m=_.count/d.length,E=_.count-m,M=Array.from(p.index.array);for(let x=1;x<m-1;x++)M.push(0,x+1,x,E,E+x,E+x+1);p.setIndex(M);for(let x=0;x<_.count;x++){let A=Math.abs(_.getX(x)),C=_.getY(x),b=_.getZ(x),T=b>0?Math.exp(-(((A-.285)/.149)**2+((C+.218)/.103)**2)):0,R=b>0?Math.exp(-((A/.085)**2+((C+.181)/.11)**2)):0;_.setZ(x,b+T*.021+R*.041),g.push(...new Mt(t).lerp(l,.57*T+.32*R).toArray())}p.computeVertexNormals(),p.setAttribute("color",new Bt(g,3)),n.put(a,p);let y="#ce7f6a";s(a,t,0,-.194,.5,.071,.048,.061,null,16,9);for(let x of ce)o||s(a,y,x*.033,-.221,.538,.011,.006,.007,null,7,4),s(a,t,x*.503,-.145,-.023,.123,.158,.103,[0,.34*x,-.12*x],14,10),o||s(a,y,x*.548,-.144,.051,.062,.092,.028,[0,.63*x,0]),o||s(a,t,x*.522,-.165,.076,.036,.051,.022);for(let x of ce){let A=tn(x),C="Gaze_"+A;i("Eye_"+A,3),Yy(n,x,c,f),i("Lid_"+A,1),r(C,wc,[[-.079*x,.016,.146],[-.036*x,.069,.14],[.031*x,.091,.128],[.107*x,.076,.096],[.148*x,.028,.051]],[.004,.012,.015,.014,.004],1,7,9),o||r(C,t,[[-.048*x,-.052,.146],[.031*x,-.088,.128],[.097*x,-.074,.099],[.145*x,-.023,.056]],[.005,.015,.016,.005],1,6,6),i("Eyebrow_"+A,1),r("Brow_"+A,wc,[[-.123*x,-.003-u*.09,.023],[-.104*x,.014-u*.09,.023],[-.026*x,.03,.007],[.062*x,.027+u*.04,-.035],[.136*x,-.01+u*.1,-.09]],[.012,.036*h,.036*h,.027*h,.006],.75,9,9),[1,7,9].includes(e)&&r(C,wc,[[.1*x,.078,.085],[.154*x,.098,.048]],[.013,.002],1,6,3),[5,8].includes(e)&&s(a,wc,.296*x,-.225,.397,.012,.011,.009)}i("Mouth",1);let w=[.022,.047,.023,.03,.042,.003,.036,.019,.013,.038][e];r("Smile","#974f4c",[[-.134,w,.006],[-.082,.001,.013],[.012,-.008,.018],[.086,.002,.013],[.137,w+.006,.007]],[.004,.009,.01,.009,.004],1,7,9),o||r("Smile",t,[[-.078,-.019,.01],[.008,-.027,.014],[.079,-.018,.01]],[.003,.013,.003],1,6,6)}var gp=["Drift","Comet","Halo bob","Twin orbit","Cinder","Tide","Meteor","Lunar","Breeze","Nova"],Ro=gp.length,Zy=["Buzz","Wave fade","Swoop","Curtains","Ripple","Short locs","Bangs bob","Silk bob","Feather","Cascade","High pony","Siren","Cloud","Gold locs"],wr=[...gp,...Zy],Tr=["Dawn","Iris","Ember","Fern","Sky","Onyx","Sol","Frost","Dusk","Rose"];function xp(n,t,e,i,s,r){let o="head",a=r?.84:1,c=(h,l,d,p,_,g,m,E=0)=>n.ball(o,h,l*a,d*a,p*a,_*a,g*a,m*a,[0,0,E],14,10),f=(h,l,d,p=1)=>n.tuft(o,h,l.map(_=>_.map(g=>g*a)),d.map(_=>_*a),p,10,10),u=[-1,1];for(let h of u)f(e,[[.31*h,.48,.1],[.49*h,.29,.218],[.515*h,.046,.146],[.481*h,-.094,.139]],[.143,.128,.083,.012]);if([2,3,7].includes(t))for(let h=-4;h<=4;h++){let l=h*.357,d=Math.sin(l),p=-Math.cos(l),_=t===7?.84:t===2?.415:.207;f(h%2?i:e,[[d*.36,.434,p*.33-.078],[d*.514,.187,p*.512-.097],[d*.543,-_*.74,p*.554-.125],[d*.478,-_,p*.485-.163]],[.105,.166,.156,.03],1.21)}if(t===1||t===6){for(let h=-2;h<=2;h++){let l=h*.213,d=1.056-Math.abs(h)*.14;f(h===0?s:i,[[l*.92,.297,.275],[l,.51,.373],[l*1.21,d*.844,.161],[l*1.57+(t===1?.25:0),d,-.187]],[.084,.154,.124,.005],1.5)}if(t===6)for(let h of u)for(let l=0;l<3;l++)f(e,[[h*.254,.39,-.14],[h*.568,.47-l*.139,-.218],[h*.871,.597-l*.207,-.345]],[.13,.176,.006])}else if(t===4){for(let h=0;h<12;h++){let l=h*.5236;c(h%3?i:e,.491*Math.sin(l),.367+.071*Math.cos(l*3),.392*Math.cos(l)-.023,.208,.224,.219)}for(let h=-1;h<=1;h++)c(i,h*.292,.615-h*h*.087,.052,.252,.243,.319);c(s,.318,.574,.367,.118,.11,.105)}else if(t===2||t===3){for(let h=-3;h<=3;h++){let l=h*.15;f(h===-2?s:i,[[l*.7,.57,.127],[l,.429,.459-l*l],[l,.187,.514-l*l],[l-.026,.116-Math.abs(h)*.018,.47-l*l]],[.096,.14,.106,.022])}if(t===3)for(let h of u)c(e,h*.567,.526,-.165,.302,.295,.274),c(i,h*.563,.576,-.135,.279,.27,.277),c(s,h*.671,.659,.083,.093,.056,.044,.39*h)}else{let h=t===8?-1:1;for(let l of u){let d=t===7?.06:t===9?.167:.128;f(i,[[.061*l,.608,.123],[.236*l,.491,.448],[.462*l,.207,.338],[.536*l,d,.286]],[.082,.207,.139,.013],1.2)}if((t===5||t===8)&&(f(i,[[-h*.421,.343,.27],[-h*.169,.594,.378],[h*.199,.357,.506],[h*.562,.062,.292],[h*.715,.164,.201]],[.068,.172,.218,.108,.004]),f(s,[[-h*.314,.487,.379],[0,.559,.558],[h*.318,.296,.599],[h*.507,.164,.435]],[.021,.08,.067,.003])),t===5)for(let l of u)f(e,[[l*.37,.324,.027],[l*.517,.052,-.16],[l*.625,-.223,-.268],[l*.791,-.123,-.321]],[.108,.162,.119,.008]),f(i,[[l*.32,.263,-.089],[l*.489,-.085,-.25],[l*.499,-.431,-.297],[l*.673,-.378,-.392]],[.169,.172,.104,.029]);if(t===8&&(f(i,[[-.263,.519,.088],[.103,.718,.125],[.423,.689,.063],[.547,.831,-.052]],[.106,.147,.079,.003]),f(s,[[.012,.53,.407],[.193,.694,.367],[.387,.695,.309],[.542,.788,.213]],[.101,.079,.044,.004])),t===7&&(c(i,0,.678,-.219,.27,.241,.26),c(s,0,.586,-.26,.293,.071,.265)),t===9){for(let l=-1;l<=1;l++)f(l?i:s,[[0,.496,-.226],[.056,.743,-.345],[l*.167,.782,-.626],[l*.281,.259,-.934],[l*.29,-.299,-.867]],[.139,.193,.228,.17,.011]);c(s,0,.703,-.212,.252,.083,.202)}}}var Ne="#8ce5eb",Jy=["Textile","Vinyl","Polymer","Cornea","Indicator"],_p=[.86,.64,.58,.19,.48];function vp(n){let t=new ur(Uint8Array.from(n.flat()),n.length,1);return t.needsUpdate=!0,t}var Ky=vp(_p.map(n=>[0,Math.round(n*255),0,255])),jy=vp(_p.map((n,t)=>t===4?[32,82,87,255]:[0,0,0,255]));function yp(){return new ke({vertexColors:!0,roughness:1,roughnessMap:Ky,emissive:16777215,emissiveMap:jy})}function Io(n,t){let e=n.attributes.position,i=Array.from(n.index.array),s=Array.from(e.array),r=Array.from(n.attributes.normal.array),o=n.userData.ao;for(let a of[0,e.count-t]){let c=new di().setFromAttributeAndIndices(e,a,a+1,a+2).getNormal(new z);a||c.negate();let f=s.length/3;for(let u=0;u<t;u++){let h=a+u;s.push(e.getX(h),e.getY(h),e.getZ(h)),r.push(c.x,c.y,c.z),o.push(o[h])}for(let u=1;u<t-1;u++)a?i.push(f,f+u,f+u+1):i.push(f,f+u+1,f+u)}return n.deleteAttribute("uv"),n.setAttribute("position",new Bt(s,3)),n.setAttribute("normal",new Bt(r,3)),n.setIndex(i),n}function Qy(n,t,e,i){let s=[],r=[],o=[],a=[n/2,t/2,e/2],c=(h,l)=>h*3+l;for(let h=0;h<8;h++){for(let d=0;d<3;d++)for(let p=0;p<3;p++){let _=h&1<<p?1:-1;s.push(_*(a[p]-(p===d?0:i))),r.push(p===d?_:0)}let l=[c(h,0),c(h,1),c(h,2)];o.push(...[0,3,5,6].includes(h)?l.reverse():l)}function f(h,l,d,p,_){o.push(..._?[h,d,l,h,p,d]:[h,l,d,h,d,p])}for(let h=0;h<3;h++){let l=(h+1)%3,d=(h+2)%3,p=1<<l,_=1<<d;for(let g of[0,1<<h])f(c(g,h),c(g+p,h),c(g+p+_,h),c(g+_,h),g===0);for(let g of[0,p,_,p+_]){let m=g+(1<<h);f(c(g,l),c(m,l),c(m,d),c(g,d),g===0||g===p+_)}}let u=new ie;return u.setAttribute("position",new Bt(s,3)),u.setAttribute("normal",new Bt(r,3)),u.setIndex(o),u}function t2(n,t){let e=n.slice(),i=([s,r,o=r,a=0])=>new z(r,s,o+a);for(;e.length>t;){let s=1,r=1/0;for(let o=1;o<e.length-1;o++){let a=new rc(i(e[o-1]),i(e[o+1])),c=i(e[o]),f=a.closestPointToPoint(c,!0,new z).distanceToSquared(c);f<r&&(r=f,s=o)}e.splice(s,1)}return e}function Mp(n,t){let e=[],i=[],s=[],r=[],o=[],a=[],c=[],f={},u,h,l=(x,A=0)=>{u=x,h=A},d=(x,A,C)=>[x,A,C][t],p=x=>Math.max(4,Math.round(x*d(.93,.58,.35))),_=t===2;function g(x,A,C,b=0,T=0,R=0,U=null,v=null,S=1){let P=n.byName[x],N=e.length/3,B=C===Ne?4:h;C&&Qe(A,C,S),U&&A.applyMatrix4(new $t().makeRotationFromEuler(new cn(...U,"YXZ"))),A.translate(b,T,R),(x==="head"||x.startsWith("Gaze_")||x.startsWith("Brow_")||x==="Smile")&&A.scale(Ve,Ve,Ve);let D=A.attributes;for(let ct=0;ct<D.position.count;ct++){let V=D.position.getY(ct),[k,F,Y]=typeof v=="function"?v(D.position.getX(ct),V):[x,v?.[0],v?v[1](V,D.position.getZ(ct)):0];a.push(n.byName[k].userData.index,Y?n.byName[F].userData.index:0,0,0),c.push(1-Y,Y,0,0),s.push((B+.5)/Jy.length,.5)}A.applyMatrix4(P.matrixWorld);let Z=o.length;if(A.index)for(let ct of A.index.array)o.push(N+ct);else for(let ct=0;ct<D.position.count;ct++)o.push(N+ct);let nt=f[u]??(f[u]=[]),J=nt.at(-1);J&&J.finish===B&&J.start+J.count===Z?J.count+=o.length-Z:nt.push({start:Z,count:o.length-Z,finish:B}),e.push(...D.position.array),i.push(...D.normal.array),r.push(...D.color.array),A.dispose()}let m=(x,A,C,b,T,R,U,v,S,P=12,N=8)=>g(x,hn(R,U,v,p(P),Math.max(3,Math.round(N*d(.94,.62,.39)))),A,C,b,T,S),E=(x,A,C,b=1,T=16,R=null)=>{let U=p(T),v=_?Math.max(2,Math.round(C.length*.65)):t?Math.max(3,Math.round(C.length*.9)):C.length;C.length>v&&(C=t2(C,v)),g(x,Io(xe(C,U,b),U),A,0,0,0,null,R)},M=(x,A,C,b,T,R,U,v,S,P,N)=>{let B=Math.min(S,Math.min(R,U,v)*.47),D=t===0&&B>.04?je(R,U,v,B):_||!B||t===1&&B<.03?je(R,U,v,0):Qy(R,U,v,B);g(x,D,A,C,b,T,P,N)},y=(x,A,C,b,T=1,R=9,U=8,v,S)=>{let P=p(R),N=_?0:Math.max(C.length-1,Math.round(U*(t?.55:.94)));if(_&&C.length>3&&u!=="Backpack_Handle"){let B=C.map((D,Z)=>Z).filter(D=>D===0||D===C.length-1||D%2===C.length%2);C=B.map(D=>C[D]),b=B.map(D=>b[D])}g(x,Io(Mi(C,b,P,T,N,v),P),A,0,0,0,null,S)};function w(){let x=[[0,4.61,0,.39],[0,3.96,0,.325],[0,3.39,0,.325],[0,3.41,-.487,.38],[0,2.87,0,.35],[0,2.6,0,.31]];for(let C of[-1,1])x.push([C*.18,4.936,.369,.145],[C*.405,4.57,0,.091],[C*.405,2.72,.218,.14],[C*.51,3.81,0,.21],[C*.284,2.35,.014,.25],[C*.284,1.92,0,.215],[C*.284,.8,0,.2],[C*.284,.22,.16,.24]);for(let C=0;C<e.length;C+=3){let b=1;for(let[T,R,U,v]of x){let S=R-e[C+1];if(Math.abs(S)>v+.37)continue;let P=T-e[C],N=U-e[C+2],B=P*i[C]+S*i[C+1]+N*i[C+2];if(B<=0)continue;let D=Math.sqrt(P*P+S*S+N*N);b*=1-.36*Math.min(1,v*v/(D*D))*B/D*Math.max(0,1-(D-v)/.37)}b=Math.max(.6,b);for(let T=0;T<3;T++)r[C+T]*=b}let A=new ie;for(let[C,b,T]of[["position",e,3],["normal",i,3],["color",r,3],["uv",s,2],["skinWeight",c,4]])A.setAttribute(C,new Bt(b,T));return A.setAttribute("skinIndex",new cr(a,4)),A.setIndex(o),A.userData.modules=f,A}return{lite:_,lod:t,count:p,detail:d,module:l,put:g,ball:m,band:E,patch:M,tuft:y,finish:w}}var{sin:Me,cos:$e,PI:Er}=Math,{lerp:e2,smoothstep:Ji}=te,Po="head",In=(n,t)=>t.map(([e,i,s])=>[n*e,i,s]),Ar=["chest",n=>.84*Ji(-n/Ve,.44,1.09)];function n2(n,t,e,i,s){let r=n.detail(56,32,18),o=n.detail(18,12,8),a=xe(Array.from({length:o},(u,h)=>[h,1]),r),c=a.attributes.position,f=[];for(let u=0;u<c.count;u++){let h=(u%r/r-.5)*2*Er,l=Math.abs(h),d=Math.floor(u/r),p=.37-.024*Ji(l,0,.74)-.363*Ji(l,.76,1.223)-.45*Ji(l,1.62,2.52),_=Math.max(0,(d-1)/(o-2)),g=e2(Math.asin((p-.044)/.56),1.555,_),m=d===0?.58:$e(g),E=.044+.56*Me(g);c.setXYZ(u,.538*m*Me(h),d===0?.015:E,.545*m*$e(h)-.029);let M=s?Ji(E,p-.03,.274+.15*$e(h)):.83,y=new Mt(i).lerp(new Mt(s?e:t),M);f.push(...y.multiplyScalar(.97+.035*Me(73*u)+.034*$e(u*47)).toArray())}a.computeVertexNormals(),Io(a,r),f.push(...f.slice(0,r*3),...f.slice(-r*3)),a.setAttribute("color",new Bt(f,3)),n.put(Po,a)}function bp(n,t,e,i,s,r,o,a){let c=new Mt(e),f=new Mt(s),u=new Mt(i).lerp(f,.14),h=u.clone().lerp(c,.55),l=u.clone().lerp(f,.52),{detail:d,lod:p}=n,_=a&&!p,g=[],m=[];function E(M,y,w,x=1,A=[0,0,1],C=9,b=9,T=null){_&&y.forEach(([R,U,v],S)=>m.push({x:R,y:U,z:v,r:w[S],path:y})),g.push({color:M,path:y,widths:w,depth:x,axis:A,steps:C,segments:b,blend:T})}i2(n,t,r,o,_,E,{root:c,mid:u,deep:h,bright:l,light:f,base:i,shade:e});for(let{color:M,path:y,widths:w,depth:x,axis:A,steps:C,segments:b,blend:T}of g){let R=_?b*2:d(b-1,5,4),U=_?C*2:d(Math.round(C*.88),Math.round(C*.52),C===1?1:Math.max(2,Math.round(C*.28))),v=Io(Mi(y,w,R,x,U,A),R),{position:S,normal:P}=v.attributes,N=[],B=new Mt;for(let D=0;D<S.count;D++){let Z=D%R/R,nt=Math.floor(D/R),J=nt<=U?nt/U:nt===U+1?0:1,ct=S.getY(D),V=S.getX(D),k=S.getZ(D),F=P.getX(D)*V+P.getZ(D)*(k+.06)+P.getY(D)*Math.max(0,ct),Y=Ji(F,.14,.61)*Me(Er*J)**2,Q=p||C===1?1:1+.09*Me(Z*6*Er+J)+.063*$e(Z*10*Er-J),st=1;if(_)for(let mt of m){let Et=mt.y-ct;if(Math.abs(Et)>.32||mt.path===y)continue;let bt=mt.x-V,kt=mt.z-k,H=mt.r*mt.r,rt=bt*bt+Et*Et+kt*kt;if(rt>5*H)continue;let lt=bt*P.getX(D)+Et*P.getY(D)+kt*P.getZ(D);st*=1-.42*Ji(lt,-.034,.095)*(1-rt/(5*H))}let ht=.51+.74*Ji(F,-.12,.57);B.copy(M).lerp(f,C===1?0:.41*Y).multiplyScalar(Q*ht*(.72+.28*Me(Er*J))*Math.max(.41,st)),N.push(...B.toArray())}v.setAttribute("color",new Bt(N,3)),o&&v.scale(.94,.94,.9),n.put(Po,v,null,0,0,0,null,T)}}function i2(n,t,e,i,s,r,o){let{root:a,mid:c,deep:f,bright:u,light:h,base:l,shade:d}=o,{lite:p}=n;if(t<=2){if(n2(n,l,d,e,t===2),t===1)return;for(let x=-4;x<=4;x++){let A=x*.49,C=Me(A),b=-$e(A);r(x%2?c:f,[[C*.1,.49,b*.13],[C*.29-.07,.545,b*.33],[C*.411+.048,.435,b*.487],[C*.391+.134,.302,b*.497]],[.075,.124,.105,.012],.85,[C,0,b],7,8)}for(let x=0;x<4;x++){let A=.4-x*.174,C=.477+x*.033;r(x===0?u:c,[[.36,C-.115,A-.09],[.236,C+.118,A-.065],[.025,C+.066,A+.048],[-.219,C-.033,A+.049],[-.387,C+.005,A-.03],[-.452,C+.084,A-.112]],[.044,.114,.113,.088,.053,.006],.91,[0,0,1],12,11)}r(c,[[.43,.283,.212],[.367,.507,.259],[.245,.654,.22],[.093,.743,.144]],[.058,.114,.082,.007]);return}let _=t===5||t===13;n.ball(Po,a,0,.006,-.185,.51,.462,.44,null,s?28:12,s?16:8),n.ball(Po,f,0,.312,-.103,.533,.334,.481,null,s?28:12,s?16:8);function g(x){for(let A of ce)r(f,In(A,[[.302,.416,.285],[.452,.266,.299],[.504,.061,.197],[x<-.3?.398:.48,x,x<-.3?.336:.174]]),[.108,.14,.077,.009],.85,[A,0,.44],8,8)}function m(x=0,A=!0){for(let C of ce){let b=x*C<0,T=x*C>0?.78:1,R=C*x;r(b?u:c,In(C,[[R,.538,.06],[R+.052,.624,.225],[R+.119*T,.566,.374],[R+.236*T,.456,.441],[.373,.31,.405],[.495,.225,.308],[.589,.182,.135]]),[.058,.091,.121,.141,.132,.09,.009],.88,[0,0,1],12,11),A&&r(b?h:u,In(C,[[R+.008,.597,.188],[R+.07,.628,.326],[R+.166*T,.527,.466],[.321,.309,.521],[.498,.217,.394],[.646,.305,.223]]),[.022,.046,.075,.096,.064,.008],.68,[0,0,1],12,10)}}if(t===3||t===4||t===11){g(t===11?-.456:-.092);for(let x=-4;x<=4;x++){let A=x<0?-1:1,C=x*.367,b=Me(C),T=-$e(C),R=Math.abs(x)/4,U=t===3?.123:0;r(x%2?c:f,[[U,.52,.26-R*.1],[b*.254+U*.45,.579,-.066+T*.142],[.535*b,.31,T*.481-.133],[.498*b,-.025+.18*R,T*.533-.127],[.253*b,-.469+.429*R*R,T*.341-.103]],[.064,.144,.16,.151,.015],.86,[b,0,T],11,9),x&&(!p||x%2===0)&&t!==11&&r(x%2?f:c,[[b*.24,.556,-.184],[b*.421+A*.084,.369,T*.488-.228],[b*.443+A*.137,.107,T*.504-.261],[b*.356,-.144+.116*R,T*.477-.169],[b*.294,-.443+.244*R,T*.348-.155]],[.054,.124,.139,.118,.012],.72,[b,0,T],9,8)}if(!p)for(let x of ce)r(c,In(x,[[.137,.501,.243],[.338,.411,.326],[.489,.352,.225],[.545,.282,.075],[.557,.21,-.063],[.487,.119,-.261]]),[.078,.136,.13,.137,.108,.009],.85,[x,0,.2],10,8);if(t===4?m():(r(c,[[.14,.406,.198],[.053,.611,.307],[-.131,.604,.368],[-.336,.442,.373],[-.57,.351,.206],[-.625,.416,.094]],[.071,.152,.151,.139,.077,.008],.97,[0,0,1],13,11),r(u,[[.113,.527,.024],[.093,.636,.235],[.044,.567,.424],[-.068,.53,.534],[-.244,.31,.49],[-.467,.284,.391],[-.571,.366,.254]],[.036,.076,.089,.116,.124,.087,.007],.86,[0,0,1],13,12),r(h,[[.03,.568,.481],[-.135,.347,.619],[-.32,.24,.553],[-.492,.309,.443]],[.009,.059,.057,.006],.62,[0,0,1],10,8),r(c,[[.078,.561,.156],[.22,.553,.317],[.313,.471,.381],[.444,.366,.322],[.534,.185,.223],[.553,.095,.142]],[.058,.092,.115,.125,.084,.009],.83,[0,0,1],11,10)),t===11){let x=i?.72:1;n.ball(Po,"#ffbb52",0,.661*x,-.425*x,.254,.143,.184,[.7,0,0],16,10);for(let A=-2;A<=2;A++){if(p&&Math.abs(A)===2)continue;let C=A*.11,b=.91-.022*A*A,T=[[0,.572,-.371],[C*.46,b-.079,-.574],[C*.94,b,-.79],[C+.034,.589,-1.008],[C*.91-.038,.228+.058*A,-1.109+.027*A*A],[C*1.1,-.121+.041*A*A+.04*A,-1.054+.039*A*A],[C*1.32+.064,-.409+.049*A*A+.031*A,-.847+.02*A*A]];r(A===-1?u:A%2?f:c,T.map(([R,U,v])=>[R,x*U,x*v]),[.084,.119,.133,.139,.137,.088,.011],.89,[0,0,-1],15,9)}}return}if(_){let x=t===13,A=x?1.18:1;for(let C=0;C<3;C++){let b=(p?[4,6,6]:[7,9,8])[C];for(let T=0;T<b;T++){let R=(T-(b-1)*.5)*(p?[.75,.725,.83]:[.42,.485,.605])[C],U=T%3===0?-1:1,v=[-.244,.028,.281][C]+.086*Me(4*T+C)+.057*Math.abs(R),S=[.483,.557,.515][C]*A+.037*$e(T*5+C),P=(D,Z,nt)=>[nt*Me(R+D*U),Z+v,-.109-nt*$e(R+D*U)],N=[P(-.335,.165,S*.695),P(-.183,.108,S*.942),P(-.078,-.023,S*1.086),P(.166,-.084,S*1.122),P(.339,x?.016:.043,S*1.117),P(.345,.146,S*1.079)],B=(x?.18:.138)*(C===0?.84:1);r(T%3?c:f,N,[.074,B*.94,B,B*.84,B*.48,x?.026:.009],1,[Me(R),0,-$e(R)],9,8)}}for(let C=0;C<3;C++){let b=.181-C*.234,T=(x?.692:.62)-.038*C;r(C%2?f:c,In(C%2?-1:1,[[.337,T-.175,b],[.148,T+.028,b+.052],[-.065,T+.018,b],[-.253,T-.036,b],[-.371,T+.085,b-.026]]),[.069,.174,.181,.132,.009],1,[0,0,1],9,8)}for(let C of ce)r(c,In(C,[[.21,.459,.184],[.372,.474,.316],[.543,.278,.302],[.612,.228,.234],[.699,.317,.143]]),[.075,.145,.127,.081,.007],.85,[0,0,1],9,8);r(u,[[.328,.397,.219],[.231,.579,.339],[.051,.585,.436],[-.128,.357,.516],[-.352,.335,.449],[-.51,.482,.342]],[.061,.127,.133,.147,.109,.009],.91,[0,0,1],12,10),p||r(h,[[.09,.545,.494],[-.089,.339,.623],[-.26,.263,.562],[-.397,.391,.484]],[.026,.096,.072,.005],.81,[0,0,1],9,8);return}if(t===6||t===14){let x=t===14,A=(b,T,R=0)=>{let U=x?.071:.065,v=b.map((D,Z)=>Z===0?.049:Z===b.length-1?.019:U);if(r(T,b,v,1,[0,0,1],x?11:9,8,x?Ar:null),!R)return;let S=new Hn(b.map(D=>new z(...D))),P=S.getPoint(R),N=S.getTangent(R),B=[-.052,.052].map(D=>P.clone().addScaledVector(N,D).toArray());r(new Mt(R>.8?"#ffe5bd":"#ffbf5e"),B,[.083,.083],1,[0,0,1],1,10,Ar)},C=p?5:x?10:14;for(let b=0;b<C;b++){let T=(b/(C-1)-.5)*3.29,R=Me(T),U=-$e(T),v=.08*Me(7.1*b),S=.543+.034*$e(4.3*b),P=[[R*.272,.412,U*.27],[R*.46,.249,U*.48-.106],[R*S,.014,U*S-.131],[R*(S-.024),-.245+v,U*.527-.156],[R*.483,-.48+v+.194*R*R,U*.523-.147]];x&&P.splice(4,1,[R*.617,-.569,U*.564-.158],[R*.723,-.945+v,U*.558-.249]),A(P,b%2?f:c,x&&b%4===2?.763:0)}for(let b=-5;b<=5;b++){let T=b*(x?.335:.406),R=Me(T),U=-$e(T),v=Math.abs(b)/5;if(p&&x&&Math.abs(b)===4)continue;let S=.047*Me(b*1.95),P=[[R*.043,.574,.046],[R*.25-.05,.645+S,U*.297],[R*.478,.473+S,U*.49-.097],[R*.61,.238+S,U*.604-.126],[R*.627,-.09+S+.256*v,U*.625-.156]];x&&P.push([R*.601,-.19,U*.622-.167],[R*.68,-.54,U*.604-.195],[R*.757,-.939+S,U*.58-.282]),A(P,b%3?c:u,x&&b%3===0?.714+.046*b:x&&b===-4?.21:0)}for(let b of ce)if(x)A(In(b,[[.005,.526,.272],[.125,.588,.314],[.324,.453,.36],[.464,.212,.317],[.457,-.094,.274],[.44,-.531,.297],[.482,-.976,.487]]),b<0?u:c,b<0?.816:.763),A(In(b,[[.031,.56,.231],[.217,.566,.284],[.418,.41,.278],[.511,.24,.154],[.564,.147,-.082],[.607,-.157,-.335],[.644,-.586,-.295],[.767,-.982,-.219]]),c,b<0?.305:.84);else for(let T=0;T<3;T++)A(In(b,[[.025,.539,.116],[.054+T*.067,.642,.283-T*.092],[.156+T*.119,.543,.464-T*.071],[.246+T*.119,.377,.539-T*.119],[.217+T*.136,.224-T*.113+.036*b,.539-T*.122]]),T===0&&b<0?h:T===1?f:c);return}let E=t===7||t===8,M=t===10,y=t===12,w=p?4:y?5:6;for(let x=-w;x<=w;x++){let A=x/w*1.526,C=Me(A),b=-$e(A),T=Math.abs(x/w),R=.026*$e(x*2.21),U=p?.216:y?.18:.16,v=[[C*.022,.567,.132],[C*.269,.563+R*.56,b*.336+.03*T],[C*.485,.324,b*.503+.105*T-.056*(1-T)],[C*.545,.014,b*.53-.124]],S=[.074,U*.86,U,U];if(E)v.push([C*.609,-.24,b*.543-.18],[C*.57,-.422+R,b*.47-.154],[C*.357,-.483+.152*T*T,b*.309-.14]),S.push(U,.117,.018);else if(y)for(let P=0;P<=8;P++){let N=P*Er/2+x*.57,B=.59+.036*$e(N)+.08*P/8,D=.129*Me(N);v.push([B*C+D*b,-.134-P*.117+R,b*B-D*C-.169-.087*P/8]),S.push(P===8?.012:P===7?.076:U*.84)}else{let P=M?1.13:.865;v.push([C*.537+.043*Me(x),-.296,b*.529-.157],[C*.581-.055*Me(x),-.576,b*.562-.167],[C*.599,-P+.102,b*.546-.246],[C*(M?.569:.526)+.052*Me(x*4),-P+R,b*.517-.207]),S.push(U,U*.96,.115,M?.068:.009)}r(x%3?c:f,v,S,.77,[C,0,b],y?16:13,y?8:9,E?null:Ar)}if(t===7||M){for(let x=-3;x<=3;x++){let A=x*.112,C=M?.052+.047*Math.abs(x)+.049*Me(x*2):.235-.018*Math.abs(x);r(x%3===-1?u:c,[[A*.17,.543,.127],[A*.59,.576,.354],[A*.91,.411,.496-A*A],[A,.26,.528-A*A],[A+(M?.068:.003),C,.521-A*A]],[.037,.092,.094,.084,M?.009:.069],.72,[0,0,1],10,9)}for(let x of ce)r(c,In(x,[[.044,.572,.128],[.263,.558,.235],[.396,.416,.284],[.46,.188,.259],[.455,-.182,.237],[.452,M?-.497:-.362,.255],[M?.391:.368,M?-.797:-.476,.392]]),[.059,.12,.138,.085,.062,.056,.007],.82,[x,0,.47],12,9,Ar)}else{m(t===8?.087:t===12?.06:0,t!==8);for(let x of ce)if(y)for(let A=0;A<(p?1:2);A++)r(A?c:u,In(x,[[.112,.51,.229],[.391,.392,.292],[.526,.114,.224],[.612,.069,-.026],[.608,-.168,-.114],[.772,-.318,.078],[.716,-.482,.195],[.532,-.611,.273],[.523,-.73,.392],[.674,-.848,.442],[.671,-.976,.434],[.565,-1.016,.398],[.539,-.963,.388]].map(([b,T,R],U)=>[b+A*.123,T+.06*A+.029*x*Me(U),R-A*.276])),[.062,.129,.094,.09,.084,.104,.106,.104,.091,.073,.055,.029,.006],.94,[x,0,.62],21,8,Ar);else{let A=[[.082,.566,.151],[.333,.421,.281],[.511,.164,.211],[.602,.018,-.077],[.662,-.193,-.106],[.588,-.415,-.052],[.427,-.449,.053]];E||A.splice(4,3,[.574,-.207,-.019],[.532,-.495,.039],[.507,-.74,.238],[.304,-.819,.354]),r(u,In(x,A),E?[.06,.114,.099,.092,.084,.069,.006]:[.068,.11,.101,.087,.122,.132,.101,.007],.84,[x,0,.59],14,10,Ar)}}}var Sp="#f1e5d7",wp="#51465d",Tp="#bbb0bc";function Ap(n,[t,e,i],s,r,o,a,c){let{module:f,ball:u,band:h,tuft:l,patch:d,put:p}=n,_="head";if(f(o?"Hair_"+o:"Hair_Explorer_Purple_01",1),o>=Ro?bp(n,o-Ro+1,t,e,i,a,r(0),c):(u(_,t,0,.042,-.204,.581,.532,.486,null,22,14),u(_,e,0,.312,-.112,.598,.384,.565,null,20,12),o&&xp(n,o,t,e,i,r(0))),!o){let g=(M,y,w,x=1)=>l(_,M,y,w,x,11,10),m="#795391",E=e==="#6e4a85"?m:e;for(let M=-2;M<=2;M++){let y=M*.55,w=Math.sin(y),x=-Math.cos(y),A=.042*M*M;g(M%2?e:t,[[w*.33,.412,x*.36-.16],[w*.5,.228,x*.5-.138],[w*.536-.054,.002+A*.45,x*.553-.104],[w*.48-.035,-.26+A,x*.489-.119],[w*.44,-.315+A,x*.425-.139]],[.078,.182,.183,.112,.027],1.06)}for(let M=-2;M<=2;M++){let y=M*.595,w=Math.sin(y),x=-Math.cos(y);g(M===-1||M===2?E:e,[[-.16+w*.221,.582,x*.208-.119],[w*.344-.099,.499,x*.403-.16],[w*.544+.018,.331,x*.548-.136],[w*.6+.069,.216,x*.57-.131],[w*.637+.108,.144+M*.058,x*.53-.12]],[.076,.181,.202,.141,.035],1.07)}for(let M of ce)g(t,[[M*.315,.381,.192],[M*.467,.221,.237],[M*.497,.04,.192],[M*.462,-.088,.164]],[.063,.118,.087,.019],1.18),g(e,[[.297*M,.482,.146],[.48*M,.394,.185],[.585*M,.197,.102],[.701*M,.126,.004],[.765*M,.18,-.071]],[.091,.175,.147,.085,.023],1.14);g(e,[[.435,.255,.225],[.409,.561,.206],[.19,.675,.19],[-.047,.786,.205],[-.103,.899,.176]],[.079,.137,.142,.1,.048],1.47),g(E,[[-.432,.383,-.21],[-.228,.551,-.389],[.095,.61,-.326],[.308,.642,-.276],[.388,.701,-.221]],[.09,.18,.17,.129,.032],1.26),g(e,[[.247,.452,.273],[.001,.569,.264],[-.32,.496,.246],[-.541,.563,.173],[-.578,.689,.095]],[.063,.211,.202,.112,.027],1.24),g(t,[[.327,.465,.282],[.003,.363,.38],[-.259,.287,.361],[-.474,.119,.22],[-.652,.079,.153]],[.073,.158,.145,.1,.024]),g(e,[[.398,.238,.332],[.306,.528,.424],[.037,.51,.473],[-.301,.432,.448],[-.502,.49,.321],[-.539,.628,.249]],[.04,.156,.177,.159,.109,.024],1.07),g(i,[[.348,.39,.375],[.246,.549,.506],[.012,.423,.592],[-.197,.298,.559],[-.361,.302,.467],[-.451,.38,.408]],[.034,.088,.114,.096,.063,.018])}if(f("Ear_Communicator",2),d(_,Tp,-.599,-.126,.065,.111,.121,.274,.052,[0,.32,0]),d(_,Ne,-.648,-.122,.082,.034,.048,.172,.016,[0,.32,0]),d(_,Ne,-.534,.042,.112,.061,.052,.184,.023,[.236,-.26,0]),r(0)){f("helmet"),h(_,Sp,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24),d(_,wp,0,-.464,.729,.39,.159,.081,.03),d(_,Ne,0,-.446,.771,.27,.052,.022,.009);for(let g of ce)u(_,s,.741*g,.024,0,.144,.302,.284),u(_,wp,.82*g,.027,0,.114,.243,.245),u(_,Sp,.87*g,.028,0,.098,.184,.183)}if(r(1)&&(f("overhead"),p(_,new qe(.436,.03,5,22),s,0,1.144,0,[1.57,0,.16]),d(_,Ne,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])),r(2)){f("visor"),l(_,Ne,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026]);for(let g of ce)d(_,Tp,g*.512,.047,.219,.091,.153,.223,.041,[.08,.184*g,0])}}var Uo="#f1e5d7",dn="#51465d",Cp="#41364c",Do="#b9aabb",Lo="#9a8d9d",Mn=te.smoothstep;function Ep(n,t,e){let i=n.detail(22,14,8),s=e.length,r=[],o=[];for(let u=0;u<=i;u++)for(let h=0;h<s;h++){let[l,d,p,_,g=0]=e[h],m=_+u/i*(Math.PI*2-2*_);if(r.push(d*Math.sin(m),l,p*Math.cos(m)+g),u<i){let E=u*s+h,M=u*s+(h+1)%s;o.push(E,E+s,M,M,E+s,M+s)}}let a=i*s,c=e.map(([u,h,l,d,p=0])=>new Ot(l*Math.cos(d)+p+.33*h*Math.sin(d),u));for(let[u,h,l]of Ka.triangulateShape(c,[]))for(let d of[u,h,l,a+u,a+l,a+h])o.push(r.length/3),r.push(...r.slice(d*3,d*3+3));let f=new ie;f.setAttribute("position",new Bt(r,3)),f.setIndex(o),f.computeVertexNormals(),n.put("chest",f,t)}function Rp(n,t,[e,i,s,r],o,a){let{module:c,band:f,patch:u,tuft:h,lite:l}=n,d="chest";if(c("Body_Base",1),f("Neck",t,[[-.18,.165],[-.042,.135],[.18,.13],[.268,.151]],1,14,["head",p=>Mn(p,.12,.268)]),c("InnerSuit"),f(d,Cp,[[-.091,.413,.252],[.193,.417,.263],[.582,.423,.278],[.898,.449,.267],[1.057,.33,.219],[1.138,.186,.175]],.86,18),f(d,dn,[[1,.22,.19],[1.16,.213,.197],[1.224,.208,.193],[1.243,.178,.162]],.9),u(d,Ne,0,.826,.276,.052,.157,.029,.014),o(4)){c("OuterJacket"),Ep(n,e,[[.122,.439,.308,.37],[.15,.504,.355,.335],[.255,.506,.355,.34],[.519,.474,.342,.33],[.85,.519,.358,.366],[.991,.556,.321,.521],[1.073,.478,.279,.661],[1.114,.339,.258,.783],[1.06,.291,.21,.688],[.861,.406,.272,.43],[.212,.403,.258,.395]]);for(let p of ce)h(d,Uo,[[.175*p,.147,.31],[.17*p,.268,.332],[.155*p,.593,.322],[.207*p,.87,.333],[.297*p,1.041,.213]],[.026,.036,.032,.031,.022],.88,7,9),l||u(d,Uo,.267*p,.184,.296,.216,.058,.049,.022,[0,.41*p,0])}o(3)&&(c("Jacket_Collar"),Ep(n,s,[[.81,.273,.354,.598],[.957,.355,.385,.572],[1.102,.399,.388,.589,-.014],[1.237,.441,.386,.678,-.033],[1.277,.414,.354,.696,-.035],[1.272,.359,.285,.71,-.032],[1.205,.341,.242,.68,-.032],[.844,.214,.289,.641]])),o(4)&&a&&s2(n,r)}function s2(n,t){let{module:e,patch:i,tuft:s,band:r,lite:o}=n,a="chest";e("Backpack_Straps");for(let c of ce)s(a,dn,[[.424*c,.23,-.329],[.463*c,.293,.013],[.368*c,.374,.264],[.361*c,.693,.281],[.413*c,.982,.212],[.411*c,1.081,.092],[.421*c,1.09,-.118],[.409*c,.969,-.341]],[.068,.067,.067,.071,.077,.077,.08,.074],.52,9,17,[0,0,1]),i(a,Do,.395*c,.852,.285,.169,.166,.076,.028,[.17,c*.568,0]),i(a,Cp,.414*c,.847,.318,.111,.088,.025,.011,[.17,c*.568,0]),o||i(a,Lo,.423*c,.85,.33,.098,.02,.012,.005,[.17,c*.568,0]);e("Backpack_Body",2),i(a,dn,0,.545,-.433,.93,1.103,.444,.129),i(a,"#74627e",0,.557,-.57,.806,1.048,.343,.115),i(a,Lo,0,.34,-.725,.376,.403,.086,.039),i(a,Uo,0,.907,-.593,.772,.364,.305,.091),i(a,"#776986",0,.873,-.709,.664,.239,.143,.068),s(a,Ne,[[-.2,.849,-.784],[-.158,.889,-.784],[-.063,.92,-.784],[.064,.92,-.784],[.158,.889,-.784],[.2,.849,-.784]],[.01,.02,.022,.022,.02,.01],1,7,10),e("Backpack_Handle",2),s(a,t,[[-.2,1.02,-.496],[-.19,1.153,-.496],[-.119,1.177,-.496],[.121,1.177,-.496],[.19,1.153,-.496],[.2,1.02,-.496]],[.035,.036,.039,.039,.036,.035],1,8,12),o||i(a,dn,0,1.177,-.496,.24,.085,.091,.034),e("Backpack_Flap",2),r(a,"#e5d5c7",[[.386,.23,.052,-.736],[.422,.297,.067,-.737],[.5,.362,.077,-.737],[.742,.37,.073,-.737],[.777,.333,.051,-.737]],.42,16),i(a,t,0,.411,-.832,.223,.194,.08,.03),i(a,"#a56d38",0,.402,-.876,.128,.045,.017,.008);for(let c of ce){let f=c*.497;e("Backpack_Side_"+tn(c),2),i(a,Do,f,.829,-.477,.229,.467,.327,.086),i(a,Uo,c*.563,.92,-.477,.136,.261,.324,.061),i(a,Lo,c*.609,.761,-.478,.039,.249,.099,.019),i(a,Ne,c*.631,.7,-.478,.024,.103,.062,.011),i(a,t,c*.636,.885,-.478,.083,.178,.148,.036),e("Backpack_Canister_"+tn(c),2);let u=(h,l)=>r(a,h,l.map(([d,p])=>[d,p,p,-.514,1,f]),1,14);u(dn,[[.009,.091],[.038,.141],[.097,.157],[.408,.155],[.47,.147],[.495,.118]]),u(Do,[[.11,.153],[.139,.167],[.291,.168],[.312,.16]]),u(Ne,[[.314,.163],[.346,.163]]),u(Lo,[[.449,.16],[.481,.156],[.529,.134],[.55,.088]]),o||i(a,dn,f,.246,-.675,.064,.126,.028,.013)}}function Ip(n,t){let{module:e,band:i,tuft:s,patch:r}=n,o="hip";e("Utility_Belt"),i(o,dn,[[.196,.442,.269],[.423,.41,.26],[.509,.384,.253]],.8,16,["chest",c=>Mn(c,.194,.503)]),i(o,"#493d50",[[.061,.457,.283],[.08,.495,.31],[.217,.482,.306],[.239,.444,.287]],.72),e("Belt_Buckle",2),r(o,Do,0,.148,.326,.292,.184,.085,.039),r(o,Ne,0,.15,.372,.173,.057,.026,.012),e("Hip_Satchel",2),s("BeltMount_R",t,[[-.206,.144,.287],[-.235,-.044,.318],[-.314,-.187,.309],[-.452,-.276,.283]],[.046,.058,.052,.036],.4,8,9);let a=[-.118,-.574,-.137];for(let c of[-.474,-.323])r(o,dn,c,.023,.26,.084,.365,.116,.032,a);r("BeltMount_R",dn,-.453,-.221,.298,.428,.526,.218,.09,a),r("BeltMount_R","#806990",-.498,-.222,.373,.403,.451,.151,.062,a),r("BeltMount_R",Do,-.514,-.083,.425,.414,.214,.1,.049,a),r("BeltMount_R",t,-.562,-.26,.485,.106,.362,.064,.029,a),r("BeltMount_R",t,-.572,-.186,.517,.151,.143,.06,.023,a),r("BeltMount_R","#ac7039",-.591,-.19,.544,.083,.039,.016,.007,a),e("Sample_Cartridge_Holder",2),r("BeltMount_L",dn,.447,-.016,.21,.268,.394,.173,.049,[0,.673,0]);for(let c=0;c<2;c++){e("Sample_Cartridge_0"+(c+1),2);let f=(u,h)=>i("BeltMount_L",u,h.map(([l,d])=>[l,d,d,.365-c*.095,1,.433+c*.121]),1,12);f("#78cedf",[[-.307,.049],[-.265,.062],[.119,.061]]),f(Lo,[[.026,.071],[.134,.071],[.155,.055]]),f(dn,[[-.341,.052],[-.334,.07],[-.247,.071]]),f(dn,[[-.083,.073],[.016,.073]]),n.lite||r("BeltMount_L",Ne,.456+c*.121,-.163,.42-c*.095,.019,.143,.014,.006,[0,.51,0])}}function Pp(n,t,[e,i,,s],r){let{module:o,band:a,ball:c,patch:f,tuft:u,lite:h}=n;for(let l of ce){let d="arm"+l,p="elbow"+l,_="hand"+l,g=tn(l);o("Jacket_Sleeve_"+g),a(d,e,[[-1.023,.135,.138],[-.986,.204,.19],[-.927,.246,.248],[-.805,.238,.242],[-.681,.216,.221],[-.597,.208,.216],[-.468,.212,.22],[-.25,.202,.214],[-.113,.18,.187],[.064,.123,.148]],1,16,[p,y=>Mn(-y,.447,.818)]),a(d,i,[[-.381,.208,.222],[-.343,.218,.229],[-.113,.226,.235],[.016,.211,.221],[.112,.167,.184],[.157,.113,.127],[.175,.041,.06]],1,16),c(d,"#ea9973",.214*l,-.189,.008,.026,.091,.091);let m=new qe(.134,.012,n.detail(4,3,3),n.detail(12,8,6));m.rotateX(Math.PI/2).scale(.36,1,1),n.put(d,m,s,.21*l,-.19,.008,[.23,0,0]),a(p,s,[[-.493,.155],[-.475,.172],[-.359,.179],[-.329,.15]],1,16),a(p,dn,[[-.609,.112],[-.569,.138],[-.484,.143]],1,12,[_,y=>Mn(-y,.48,.606)]),l<0&&r(10)&&f(p,i,-.131,-.53,0,.028,.071,.148,.014);let E=r(9)?"#503c5b":t;o((r(9)?"Glove_":"Hand_")+g,1),a(_,E,[[-.213,.062,.117],[-.176,.091,.146],[-.114,.101,.143],[-.023,.096,.123],[.024,.076,.106]],.83,12),r(9)&&f(_,i,l*.094,-.094,0,.034,.113,.161,.016);let M="Thumb_"+g;u(M,E,[[.02*l,.02,-.016],[0,-.026,.02],[-.04*l,-.078,.052],[-.061*l,-.147,.06],[-.068*l,-.177,.05]],[.025,.054,.05,.043,.015],.95,9,8,[1,0,0],[M+"_Tip",y=>Mn(-y,.049,.118)]);for(let y=0;y<4;y++){let w=Eo[y]+"_"+g,x=vu(y),A=(.046-y*.007)*l;u(w,E,[[0,.021,0],[0,-.024,0],[-.006*l,-.5*x,0],[-A*.69,-x*.88,-_u(y)*.03],[-A,-x,0]],[.032,.039,.037,.032,.014],1.22,h?10:8,6,[1,0,0],[w+"_Tip",C=>Mn(-C,.28*x,.76*x)])}}}function r2(n,t){let e=n.detail(16,12,8),i=e*3/4,s=[],r=[],o=new Map;function a(u,h,l){let d=Math.abs(u)<1e-6,p=h+":"+l.toFixed(5);if(d&&o.has(p))return o.get(p);let _=s.length/3;return s.push(d?0:u,h,l),d&&o.set(p,_),_}let c=a(0,.153,0);for(let u of ce){let h=function(p,_,g){u>0?r.push(p,_,g):r.push(p,g,_)},l=function(p,_,g){for(let m=0;m<g;m++){let E=(m+1)%e;h(p[m],p[E],_[m]),h(_[m],p[E],_[E])}},d;for(let[p,_,g]of[[-1.109,.166,.161],[-.991,.206,.216],[-.842,.219,.227],[-.553,.249,.25],[-.318,.268,.267]]){let m=Array.from({length:e},(E,M)=>{let y=M/e*Math.PI*2-Math.PI/4;return a(u*(.284+_*Math.sin(y)),p,g*Math.cos(y))});if(d)l(d,m,e);else for(let E=1;E<e-1;E++)h(m[0],m[E+1],m[E]);d=m}for(let[p,_,g]of[[-.178,.542,.265],[-.078,.543,.272],[.065,.516,.284],[.153,.458,.267]]){let m=p===-.178,E=[];for(let M=0;M<=i;M++){let y=M/i*Math.PI,w=Math.sign(Math.cos(y))*Math.abs(Math.cos(y))**.69;E.push(a(u*_*Math.sin(y),p,w*g*(m?1-.23*Math.abs(w)**14:1)))}if(m)for(let M=1;M<e-i;M++){let y=M/(e-i);E.push(a(0,p-.086*Math.sin(y*Math.PI),g*.77*(2*y-1)))}l(d,E,m?e:i),d=E}for(let p=0;p<i;p++)h(c,d[p],d[p+1])}let f=new ie;f.setAttribute("position",new Bt(s,3)),f.setIndex(r),f.computeVertexNormals(),n.put("hip",f,t,0,0,0,null,(u,h)=>{let l=Math.sign(u)||1;return h<-.8?["thigh"+l,"shin"+l,Mn(-h,.894,1.186)]:["hip","thigh"+l,Mn(-h,.018,.311)*Math.max(Mn(-h,.264,.318),Mn(Math.abs(u),0,.149))]})}function Lp(n,[,t,,e],i,s){let{module:r,band:o,patch:a,ball:c}=n;r("Cargo_Pants"),r2(n,s);for(let f of ce){let u="thigh"+f,h="shin"+f,l=tn(f);r("Cargo_Pants"),o(h,s,[[-.71,.143],[-.665,.158],[-.63,.186],[-.578,.238],[-.485,.277],[-.402,.273],[-.181,.229],[-.078,.213],[.014,.184],[.086,.14]],.87,16,[u,d=>Mn(d,-.12,.113)]),o(h,"#625071",[[-.89,.152],[-.684,.177],[-.607,.17]],.94,12),i(7)&&(r("Cargo_Pocket_"+l),a(u,s,f*.226,-.666,.008,.157,.349,.32,.063,[0,.184*f,0]),a(u,t,f*.274,-.563,.018,.091,.142,.329,.044,[0,.184*f,0]),r("KneePad_"+l,2),o(h,"#493d50",[[-.102,.23,.235],[-.084,.239,.246],[.048,.242,.247],[.065,.231,.237]],.89,n.lite?22:14),c(h,e,0,-.004,.209,.169,.239,.074,null,14,10),c(h,"#e5d5c7",0,-.003,.246,.162,.231,.096,null,16,12)),o2(n,f,i(8),t,e)}}function o2(n,t,e,i,s){let{module:r,band:o,patch:a,lite:c}=n,f=tn(t),u="foot"+t,h="shin"+t,l=e?Uo:i,d=e?"#e97d5a":dn,p=[h,g=>Mn(g,.009,.267)],_=["Toe_"+f,(g,m)=>Mn(m,.211,.407)];r("Boot_"+f,2),o(u,i,[[-.103,.173,.203],[.033,.188,.19],[.194,.207,.214],[.448,.208,.209],[.52,.176,.183]],.86,16,p),o(u,l,[[.322,.211,.212],[.372,.226,.229],[.486,.238,.241],[.531,.224,.227],[.547,.173,.176]],.86,16,p),o(u,l,[[-.188,.241,.461,.166],[-.128,.261,.474,.169],[-.049,.254,.461,.168],[.018,.239,.432,.162],[.062,.219,.381,.141],[.094,.196,.282,.079],[.111,.181,.231,.039]],.79,20,_),e&&(a(u,i,0,.298,.188,.208,.443,.114,.052,[.103,0,0],p),o(u,i,[[.204,.213,.222],[.218,.232,.239],[.322,.235,.245],[.34,.222,.23]],.8,16,p),a(u,s,0,.275,.203,.394,.146,.126,.043,null,p),a(u,s,t*.222,.273,.093,.071,.163,.194,.032,null,p),a(u,s,0,.091,.337,.36,.105,.144,.035,[.416,0,0],_),a(u,Ne,t*(c?.213:.249),-.043,-.008,.03,.044,.18,.014,[.028,.212*t,0]),c||a(u,i,0,-.071,-.289,.194,.152,.072,.031)),r("Outsole_"+f),o(u,d,[[-.257,.261,.472,.165],[-.221,.272,.485,.165],[-.163,.267,.484,.165],[-.137,.257,.473,.165]],.72,20,_);for(let[g,m,E]of[[-.184,.409,.203],[.044,.502,.19],[.274,.514,.194],[.501,.426,.189]])a(u,d,0,-.26,g,m,.084,E,.021,null,_)}var ji=[["#e9d9ca","#9376ac","#e47c5a","#f2b744"],["#58c5db","#33749b","#abedea","#ff916c"],["#9c83e7","#635290","#d8c0ff","#ffd97e"],["#f6bc4e","#cc7138","#ffe199","#6cdbdf"]],Qi=["#edaf90","#b97453","#754337","#ffd2ac"],No=[["#523461","#6e4a85","#9f70c1"],["#222741","#353958","#534c77"],["#b16836","#f69649","#ffd073"]],a2="#51465d",Dp="#78618d";function c2(n,t){let e=n.bones,i=[],s=(r,o,a,c,f,u,h)=>{let l=new Zt(o,new ke({color:a,transparent:!0,opacity:h,roughness:.29,depthWrite:!1}));return l.position.set(c,f,u),r===e.head&&(l.scale.setScalar(Ve),l.position.multiplyScalar(Ve)),r.add(l),i.push(l),l};if(t(0)&&s(e.head,hn(.937,1.014,.911,22,16),"#b4eefe",0,.111,-.014,.235),t(2)&&s(e.head,hn(.561,.167,.254,18,8),"#45e0ff",0,-.039,.331,.345),t(11)){let r=s(e.root,new qe(1.32,.022,5,46),"#ffe5a7",0,.155,0,.94);r.rotation.x=1.57;for(let o=0;o<5;o++)s(r,new Ke(.101),Ne,1.32*Math.sin(o*1.2566),1.32*Math.cos(o*1.2566),0,.98);n.aura=r}return()=>i.forEach(r=>{r.geometry.dispose(),r.material.dispose()})}function l2(n){n.module("tablet");let t=(e,i,s,r,o,a,c)=>n.patch("chest",e,0,.405+o*Math.cos(.65)-a*Math.sin(.65),.921+o*Math.sin(.65)+a*Math.cos(.65),i,s,r,c,[.65,0,0]);t("#6c567b",1.215,.797,.129,0,0,.057),t("#efdfce",1.189,.763,.082,0,.039,.039),t("#615077",1.14,.713,.02,0,-.064,.009),t("#83cbda",1.048,.612,.014,0,-.077,.005),t("#ae8bb1",.264,.23,.019,0,.084,.009),t(Ne,.17,.055,.021,0,.098,.005)}var Cr=new Map;function Su({suit:n=0,skin:t=0,hairId:e=0,haircut:i=0,faceId:s=0,lite:r=!1,lod:o=r?2:0,gear:a=yc,holding:c=!1,backpack:f=!0,studio:u=!1}={}){let h=x=>a.includes(x),l=u&&o===0&&i>=Ro,d=cp(),p=[n,t,e,i,s,o,c,f,l,...a].join(".");if(!Cr.has(p)){let x=Mp(d,o);mp(x,Qi[t],s),Ap(x,No[e],ji[n][3],h,i,Qi[t],l);let A=h(4)?ji[n]:[Dp,a2,ji[n][2],ji[n][3]];if(Rp(x,Qi[t],A,h,f),Ip(x,A[3]),Pp(x,Qi[t],A,h),Lp(x,A,h,[Dp,"#316784","#695494","#a8583d"][n]),c?l2(x):hp(x,h),Cr.set(p,x.finish()),Cr.size>12){for(let[C,b]of Cr)if(!b.userData.users&&C!==p){b.dispose(),Cr.delete(C);break}}}let _=Cr.get(p);_.userData.users=(_.userData.users||0)+1;let g=yp(),m=new Ga(_,g);m.add(d.root);let E=new Wa(d.bones);m.bind(E),m.frustumCulled=!1,m.castShadow=!0;let M=new Ce;M.add(m);let y={mode:Ao({gear:a}),group:M,mesh:m,bones:d.byName,triangles:_.index.count/3,expression(x){let A=x==="blink"||x==="down";for(let C of ce){let b=tn(C),T=d.byName["Gaze_"+b];T.scale.y=A?.05:1;let R=d.byName["Brow_"+b];R.rotation.z=C*(x==="focus"?.32:x==="down"?-.22:0)}d.byName.Smile.rotation.z=x==="down"?Math.PI:0},dispose(){y.trace?.material.dispose(),y.camp?.removeFromParent(),M.removeFromParent(),_.userData.users--,w(),E.dispose(),g.dispose()}},w=c2(y,h);return Tc(y,"idle",0,1),y}var Is=te.lerp,Ki=Math.sin;function Tc(n,t,e,i,s=0){if(n.aura&&(n.aura.rotation.z=e),t==="a"){n.mesh.skeleton.pose(),n.expression("smile");return}let r=t==="attack"&&!!wi[n.mode],o=n.bones,a=r?te.smoothstep(s,0,.12):1-Math.exp(-i*17);function c(D,Z=0,nt=0,J=0){let ct=o[D].rotation;ct.set(Is(ct.x,Z,a),Is(ct.y,nt,a),Is(ct.z,J,a))}let f=t==="sit",u=t==="death",h=t==="hit",l=t==="cast",d=t==="attack",p=t==="run",_=t==="walk",g=p||_,m=t==="tablet",E=e*(p?11.3:7.6),M=Math.sin(E),y=Ki(e*2.55),w=Math.sin(Math.PI*Math.min(s*1.29,1))**2,x=d?w:0,A=l?Math.sin(Math.PI*s):0,C=u?te.smoothstep(s,0,.87):0,b=E/(2*Math.PI)%1,T=p?.34:.5,R=(p?4.72:2.54)*2*Math.PI/(p?11.3:7.6)/.515,U=(p?.177:.191)*Math.cos((b-T*.5)*2*Math.PI)**2,v=1.52*C,S=v-.27*C,P=Sr*Math.cos(v)+(Rs+bc)*Math.cos(S)+.318*Ki(S),N=f?.304:u?P:g?br-.31+U:br-.002,B=r?up(n.mode,s,c,o,a):0;r||(o.hip.position.y=Is(o.hip.position.y,N,a),c("hip",-v,g?M*.108:0,0),c("chest",f?.115:h?-.39:g?p?.245:.114:.022+y*.016+x*.228,g?-M*.24:h?.145:x*.95-A*.36,h?.14:0),c("head",m?.441:f?-.135:h?-.218:g?-.117:-.041-(n.tilt??0)+y*.025+C*.28,x*-.66+(g?.095*M:Ki(e*.89)*.083),g?0:Ki(e*1.1)*.041)),o.head.position.y=Is(o.head.position.y,xu+y*.01,a);for(let D of ce){let Z=(b+(D<0?.5:0))%1,nt=Math.max(0,(Z-T)/(1-T)),J=Ki(Math.PI*nt)**2,ct=r?(D<0?B:0)-o.hip.position.z:R*T*(nt?-.5*Math.cos(Math.PI*nt):.5-Z/T),V=r&&D<0?.16*Ki(Math.PI*B):0,k=r?o.hip.position.y-bc-V:N-bc-J*(p?.625:.285),F=Math.acos(te.clamp((k*k+ct*ct-Sr**2-Rs**2)/(2*Sr*Rs),-1,1)),Y=-Math.atan2(ct,k)-Math.atan2(Rs*Ki(F),Sr+Rs*Math.cos(F));if(r){c("thigh"+D,Y,0,D*(.03+.08*B)),c("shin"+D,F),c("foot"+D,-Y-F,D*.115);continue}let Q=ct/(R*T*.5),st=D<0?x:0;if(c("thigh"+D,f?-1.91:u?0:g?Y:-.039-x*.29*D,0,D*(f?.2:.03)),c("shin"+D,f?.49:u?.27*C:g?F:.074+x*.225),c("foot"+D,f?.47:u?0:g?-Y-F+J*(p?.42:.21):-.035,D*(f?.239:.115),f?0:-D*.03),m){c("arm"+D,-.351,0,D*.201),c("elbow"+D,-1.29,-D*.173,-D*.044),c("hand"+D,-.143,D*.37,0),c("grip"+D);continue}let ht=g?Q*(p?.84:.529):.018+y*.014;c("arm"+D,f?-.75:h?.39:ht-st*1.72-A*1.95,st*-.38,D*(f?.12:.252+y*.015+A*.68+C*.74+x*.167)),c("elbow"+D,f?-.78:g?p?-.82:-.32:-.173-x*.29-A*.28,D*(f?.48:.053),-D*.066),c("hand"+D,0,D*(g?.12:.14),0),c("grip"+D,0,0,-D*(d?1.02:p?.61:l?-.19:.09))}d?r||fp(n.mode,s,c,o,a):o.hip.position.z=Is(o.hip.position.z,0,a);for(let D of ce){c("BeltMount_"+tn(D),Math.min(0,o["thigh"+D].rotation.x+.05)*.84);let Z=o["Gaze_"+tn(D)];Z.rotation.y=Is(Z.rotation.y,g?0:.043*Ki(e*1.63),a);let nt=d||p?.23:.046;for(let J of Eo)c(J+"_"+tn(D)+"_Tip",0,0,-D*nt)}n.expression(u?"down":d||l||h?"focus":e%4.31>4.16?"blink":"smile")}function Rr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ie,f=0;for(let u=0;u<n.length;++u){let h=n[u],l=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),l++}if(l!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,d,u),f+=d}}if(e){let u=0,h=[];for(let l=0;l<n.length;++l){let d=n[l].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=n[l].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Up(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let l=0;l<h;++l){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][l]);let p=Up(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Up(n){let t,e,i,s=-1,r=0;for(let f=0;f<n.length;++f){let u=n[f];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Be(o,e,i),c=0;for(let f=0;f<n.length;++f){let u=n[f];if(u.isInterleavedBufferAttribute){let h=c/e;for(let l=0,d=u.count;l<d;l++)for(let p=0;p<e;p++){let _=u.getComponent(l,p);a.setComponent(l+h,p,_)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function h2(){let n=new Ce,t=new Map,e=[],i=n,s=Cn(452),r="#544b6b",o="#f1b26e",a="#98f4ed",c=(l,d,p,_,g)=>f(new ja(_,1),g,l,d,p);function f(l,d,p,_,g,m=!1){t.has(d)||t.set(d,m?new Se({color:d}):new ke({color:d}));let E=new Zt(l,t.get(d));return E.position.set(p,_,g),E.castShadow=E.receiveShadow=!0,i.add(E),E}let u=(l,d,p,_,g,m,E=_)=>f(new Tn(E,_,g,24),m,l,d,p);f(new me(100,.4,90),"#639598",0,-.3,88),f(new me(30,.2,27),"#887f8d",0,-.1,88);for(let l=-7;l<=7;l++)for(let d=-6;d<=6;d++){let p=l*2,_=88+d*2,m=Math.abs(p)<3||Math.abs(_-88)<3?["#d9bda1","#d6b7a9","#ceb3a2"]:["#af99a2","#ae9ca2","#b9a3a4"];f(new me(1.97,.024,1.97),m[Math.floor(s()*3)],p,0,_),l%2===0&&d%2===0&&u(p,.018,_,.15,.01,o)}for(let l of[-1,1]){let d=88+l*12.83;f(new me(28,.46,.65),r,0,.2,d),f(new me(28,.11,.68),o,0,.44,d);for(let p=-5;p<=5;p++){let _=p*2.56;p&&(u(_,1.1,d,.14,1.5,r),h(_,1.97,d,.26));for(let g=0;g<3;g++){let m=s()*3+1.5;c(_+s()*2,m*.23,d+l*(2+g),m*.75,["#5c637e","#747098","#4c6e82"][g])}}}function h(l,d,p,_){f(new Ss(_,12,8),"#ffdb88",l,d,p,!0),u(l,d-_,p,_*.82,.14,o),u(l,d+_,p,_*.56,.1,r)}for(let l of[-1,1])for(let d of[-10,-4,4,10]){let p=l*4.32,_=88+d;u(p,.15,_,.84,.29,r),u(p,.33,_,.76,.16,o),u(p,.5,_,.68,.25,"#c38773",.78);for(let g=0;g<7;g++){let m=p+Math.cos(g*2.2)*.54,E=_+Math.sin(g*2.2)*.54;c(m,.69,E,.39,g%2?"#629389":"#54928f"),c(m,.92,E,.15,g%2?"#ffa386":"#efc68b")}u(p,1.39,_,.095,2.45,r),h(p,2.72,_,.36)}for(let l=0;l<16;l++){let d=l*Math.PI/8;for(let p of[2.4,4.7])f(new me(.29,.018,.29),l%2?o:r,Math.sin(d)*p,.023,88+Math.cos(d)*p).rotation.y=d+Math.PI/4}for(let l of[-1,1]){f(new me(.096,.02,25),"#f1d3a5",l*2,.013,88),f(new me(28,.02,.096),"#f1d3a5",0,.013,88+l*2);for(let d=-2;d<=2;d++){let p=l*13.8,_=88+d*5.4;u(p,.95,_,.23,2,"#534b6b"),f(new Ss(.46,12,8),"#ffdb88",p,2,_,!0)}}for(let l of[3.6,4,5.4])f(new ei(l-.12,l,48),"#f1d3a5",0,.02,88).rotation.x=-Math.PI/2;for(let[l,[d,p]]of wo.entries()){i=new Ce,n.add(i),e.push({x:d,z:p,batch:i});let _=["#eb8265","#50849d","#876ca9"][l%3];u(d,.2,p,2.38,.4,"#514465"),u(d,1.44,p,2,2.68,"#f4d6ae"),u(d,1.86,p,2.04,.8,"#414461"),u(d,2.35,p,2.1,.14,"#ffac56"),u(d,3.2,p,2.49,1.45,_,.98),u(d,4.05,p,.82,.35,"#63516c"),u(d,4.24,p,.65,.09,o),c(d,4.29,p,.44,a);for(let m of[.41,1.44,2.28,2.54])u(d,m,p,m>2?2.46:2.12,.075,m===2.54?o:r);for(let m=0;m<12;m++){let E=m*Math.PI/6;f(new me(.11,2.1,.12),"#f8d7b1",d+2.07*Math.sin(E),1.37,p+2.07*Math.cos(E)).rotation.y=E,c(d+2.49*Math.sin(E),2.52,p+2.49*Math.cos(E),.09,o)}for(let m=0;m<8;m++){let E=Math.PI*m/4;f(new me(.84,.51,.11),"#91e4fa",d+2.02*Math.sin(E),1.84,p+2.02*Math.cos(E),!0).rotation.y=E}let g=Math.atan2(-d,88-p);for(let m of[-1,1]){let E=d+2.29*Math.sin(g)+m*.31*Math.cos(g),M=p+2.29*Math.cos(g)-m*.31*Math.sin(g);f(new me(.37,.43,.1),a,E,1.37,M,!0).rotation.y=g,f(new me(.07,.33,.14),o,E,.86,M).rotation.y=g}f(new me(1.94,.21,.96),o,d+2.22*Math.sin(g),2.17,p+2.22*Math.cos(g)).rotation.y=g;for(let[m,E,M,y]of[[2,1.35,2,"#55445e"],[2.09,1.07,1.83,_],[2.2,1.8,.23,"#e7cdac"]])f(new me(E,M,.28),y,d+m*Math.sin(g),M/2,p+m*Math.cos(g)).rotation.y=g}for(let l of[n,...e.map(d=>d.batch)]){let d=new Map;for(let p of[...l.children]){if(!p.isMesh)continue;p.updateMatrix();let _=p.geometry.applyMatrix4(p.matrix);d.has(p.material)||d.set(p.material,[]),d.get(p.material).push(_.index?_.toNonIndexed():_),p.removeFromParent()}for(let[p,_]of d){let g=new Zt(Rr(_),p);g.receiveShadow=g.castShadow=!0,l.add(g);for(let m of _)m.dispose()}}return n.userData.districts=e,n}function Np(n,t){let e=n.children.find(M=>M.isHemisphereLight),i=h2(),s=new Ce,r=[];n.add(i,s);for(let[M,y,w]of[[1.5,.15,4801383],[1.34,.053,15715986],[1.16,.06,8519671]]){let x=new Zt(new qe(M,y,8,60),new Se({color:w}));x.position.y=1.35,s.add(x),r.push(x)}for(let M of[-1,1]){let y=new Zt(new Tn(.18,.27,1.45,8),new ke({color:5982828}));y.position.set(1.61*M,.74,0);let w=new Zt(new Ke(.32),new Se({color:16764800}));w.scale.y=1.77,w.position.set(M*1.61,1.91,0),s.add(y,w)}let o=new Zt(new ln(4,4),new Se({color:6881279,map:xr(),transparent:!0,depthWrite:!1,side:Je,blending:gi}));o.position.y=1.35,s.add(o);for(let M of s.children)M.material.transparent=!0;let a=Cn(213),c=Array.from({length:520},()=>[a(),a(),a(),a()]);function f(M,y,w,x=!1){let A=new ie,C=new Be(new Float32Array(M*(x?6:3)),3);A.setAttribute("position",C);let b={color:y,transparent:!0,depthWrite:!1,fog:!1},T=x?new $a(A,new mo(b)):new fr(A,new ys({...b,size:w,map:xr(),blending:gi}));return T.frustumCulled=!1,n.add(T),{obj:T,pos:C,n:M}}let u=f(280,16770711,Yd),h=f(520,15661823,7),l=f(48,12450303,1,!0),d=f(450,10346495,1,!0),p=new Mt(8618153),_=new Mt(4344191),g=new Mt(16768969),m=new Mt(9218047),E;return(M,y,w,x,A)=>{let{night:C,weather:b}=y,T=C?1:0;if(E=te.lerp(E??T,T,1-Math.exp(-x*.8)),t.color.lerpColors(g,m,E),t.intensity=(b==="rain"?1.37:1.77)-E*.68,e.intensity=1.47-E*.7,n.fog.color.lerpColors(p,_,E),i.visible=!!M.area,M.area)for(let{x:D,z:Z,batch:nt}of i.userData.districts){let J=D-M.x,ct=Z-M.z,V=Math.sin(A.yaw),k=Math.cos(A.yaw);nt.visible=!(J*V+ct*k>.25&&J*V+ct*k<8&&Math.abs(J*k-ct*V)<2.82)}let R=fn[M.area];s.position.set(R.x,.06,R.z),s.rotation.y=A.yaw,r[2].scale.setScalar(.95+.048*Math.sin(w*3));let U=R.x-M.x,v=R.z-M.z,S=U*Math.sin(A.yaw)+v*Math.cos(A.yaw),P=U*Math.cos(A.yaw)-v*Math.sin(A.yaw),N=S>0&&S<5&&Math.abs(P)<1.9?.34:1;for(let D of s.children)D.material.opacity=N;o.material.opacity*=.72+.2*Math.cos(w*2);let B=Math.max(0,Math.sin(w*.64))**3*(b==="wind"?1:.38);for(let[D,Z]of[[u,C],[h,b==="snow"],[d,b==="rain"],[l,B>.02]]){let{obj:nt,pos:J,n:ct}=D;if(nt.visible=A.weather&&Z,!nt.visible)continue;nt.material.opacity=D===l?.49*B:D===d?.54:D===h?.83:.91,nt.position.set(M.x,0,M.z);let V=32/A.zoom,k=A.quality==="low"?Math.ceil(ct*.55):ct;nt.geometry.setDrawRange(0,k*(nt.isLineSegments?2:1));for(let F=0;F<k;F++){let[Y,Q,st,ht]=c[F],mt=(Y-.5)*V,Et=(Q-.5)*V;if(D===l){let bt=((Y+w*.32)%1-.5)*V,kt=.5+3*st+.22*Math.sin(w*4+ht*7);J.setXYZ(2*F,bt,kt,Et),J.setXYZ(2*F+1,bt+.5+ht*1.5,kt+.08*Math.sin(w*4+ht*7),Et-.15)}else if(D===d){let bt=10-(st+w*(.89+ht*.18))%1*10;J.setXYZ(2*F,mt-.18*bt,bt,Et),J.setXYZ(2*F+1,mt-.18*bt-.062,bt+.35,Et)}else D===h?J.setXYZ(F,mt+Math.sin(w+ht*12)*.62+B,9-(st+w*(.14+ht*.055))%1*9,Et):J.setXYZ(F,mt+Math.cos(w*.68+ht*13),.42+4*((st+w*.072)%1),Et+Math.sin(w*.35+ht*12))}J.needsUpdate=!0}}}var wu=new Map;function Ec(n,t){if(!wu.has(n)){let i=function(o,a,c,f,u,h=0,l=0,d=0){o.rotateZ(h).rotateX(d).rotateY(l).translate(c,f,u),Qe(o,a),e.push(o.index?o.toNonIndexed():o)},e=[];t((o,a,c,f,u,h,l,...d)=>i(hn(u,h,l,10,7),o,a,c,f,...d),i);let r=Rr(e);wu.set(n,r),e.forEach(o=>o.dispose())}return new Zt(wu.get(n),new ke({roughness:.83,vertexColors:!0}))}var Tu="#313457",Ac="#fffaeb",Fp="#63f6ff",Au="#ffbe39";function Op(){return Ec("bot",(n,t)=>{n(Ac,0,0,0,.335,.292,.282),n(Tu,0,-.011,.123,.296,.231,.218),n("#2e4660",0,0,.161,.276,.197,.199),n(Au,0,-.258,0,.145,.068,.154),n(Fp,0,-.301,.006,.096,.056,.113);for(let e of[-1,1])n(Fp,e*.102,.014,.351,.031,.073,.014,0,.18*e),n(Au,e*.301,.023,.024,.086,.15,.128),n(Tu,e*.34,.041,.046,.063,.089,.071),n(Ac,e*.399,.163,-.004,.068,.176,.078,-.59*e);n(Tu,0,.289,0,.029,.113,.029),n(Au,0,.418,0,.065,.066,.066)})}var u2=[["#aa8bc6","#f3dac4","#e98873"],["#d48b9e","#ead4be","#ffbc81"],["#cd695e","#ffe1c5","#ef985d"],["#69a289","#ecdfbb","#e7c76b"],["#9781c0","#e4cfbf","#a7dfdb"],["#d97977","#f3d5ab","#fff0a7"],["#666988","#a1a2ba","#ffc379"],["#597eb3","#d2e2ea","#ffd589"],["#856baf","#edcfbf","#b49adc"],["#6655a1","#aa93d8","#f6c18a"],["#478d96","#95ceb8","#e3c074"],["#954e91","#b781b3","#efb477"]];function f2(n,t,e,i){let s=[],r=[2,2,4,4,7,5,4,2,2,4,6,5][n],o=r>4;for(let a=0;a<r;a++){let c=a%2?1:-1,f=a>1?1:-1,u=2*Math.PI*a/r,h=n===8?.48:o?.43:.39,l=o?.37*Math.sin(u):c*(n===8?.35:.258),d=o?.34*Math.cos(u):r===4?.286*f:0,p=n===8?.266:r===2?.18:n===9?.103:o?.115:.141,_=Ec("leg"+n+"-"+t,(g,m)=>{g(i,0,-h*.38,0,p*.87,h*.66,p*.88),g(e,0,-h+p*.68,.045,p,p*.68,p*1.26),g(i,0,-h+p*.56,p*1.02,p*.77,p*.44,p*.56)});_.position.set(l,h,d),_.userData={hip:h,z:d,phase:o?a*2.51:c*f>0?0:Math.PI},_.castShadow=!0,s.push(_)}return s}function Bp(n,t,e,i,s){let{body:r,legs:o,group:a}=n,c=t.yaw-a.rotation.y;a.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-e*11)),n.phase+=Math.min(.3,s)*8/a.scale.x,n.motion=te.lerp(n.motion,t.walking?1:0,1-Math.exp(-e*13));let f=n.motion*Math.sin(n.phase),u=Math.sin(i*2.6+t.id),h=t.hp?0:te.clamp((t.respawn-t.dead)/.45,0,1),l=(t.elite?1.32:.956)*(1-.3*h);for(let p of a.children)p===n.shadow?p.material.opacity=n.shadowOpacity*(1-h*h):(p.material.transparent=h>0,p.material.opacity=1-h*h);a.scale.setScalar(l);let d=t.hit>0?11879989:0;r.material.emissive.setHex(d),r.position.y=.043+.016*u+.038*Math.abs(f),r.rotation.z=f*.081,r.rotation.x=t.cool>1.37?.27:.022*u+.042*Math.abs(f),r.scale.y=1+u*.016-(t.hit>0?.11:0);for(let p of o){let{hip:_,z:g,phase:m}=p.userData,E=n.phase+m,M=Math.max(0,Math.cos(E))*n.motion;p.position.y=_+M*.112,p.position.z=g+Math.sin(E)*.099*n.motion,p.rotation.x=-Math.sin(E)*.31*n.motion,p.material.emissive.setHex(d)}}function kp(n,t=0){let[e,i,s]=u2[n],r=t?new Mt(e).multiplyScalar(.46):e,o=t?new Mt(i).lerp(new Mt("#947cba"),.44):i,a=t?"#ffbd56":s,c=Ec("mob"+n+"-"+t,(l,d)=>{let p="#37283e",_=(w,x,A,C,b,T,R=0)=>d(new Ke(1).scale(C,b,C),T,w,x,A,R,.58),g=(w,x,A)=>d(Mi(x,A,7,1,7),w,0,0,0);function m(w,x,A,C,b,T,R=0){d(new qe(C,b,7,28),T,w,x,A,R,0,1.39)}function E(w,x,A=.176){for(let C of[-1,1])l(p,C*A,w,x,.044,.086,.042,C*.031),l(t?a:Ac,C*A-.009,w+.036,x+.036,.015,.021,.009);l(p,0,w-.044,x+.034,.044,.014,.018)}function M(w,x,A,C,b,T=a){let R=w+C,U=x+b;g(r,[[w,x,A],[w+C*.254,U-.111,A],[R,U,A]],[.072,.058,.053]),l(T,R,U,A,.114,.128,.118)}function y(w,x,A){let C=xe([[-.128,.01],[-.128,.6],[-.071,.91],[.01,1],[.123,.94],[.28,.75],[.462,.49],[.54,.21],[.556,.001]],30),b=C.attributes.position;for(let T=0;T<b.count;T++){let R=b.getX(T),U=b.getZ(T);b.setY(T,b.getY(T)+Math.cos(5*Math.atan2(R,U))*.109*(R*R+U*U))}C.computeVertexNormals(),d(C.scale(x,x,x),A,0,w,0);for(let T=0;T<7;T++){let R=T*Math.PI*2/7+.32;l(o,x*.624*Math.sin(R),w+x*(.369+.031*Math.cos(5*R)),x*.624*Math.cos(R),.094,.051,.109,0,R,-.42)}}if(n===0||n===1){l(o,0,.61,0,.561,.541,.46),l(o,0,1.055,.024,.525,.44,.438);for(let w of[-1,1]){if(l(r,w*.557,.568,0,.159,.28,.17,w*.479),n===0)g(r,[[w*.242,1.329,0],[w*.589,1.137,0],[w*.802,1.114,0],[w*1.03,1.243,0]],[.142,.225,.186,.004]),l(o,w*.608,1.266,.143,.079,.057,.041,w*.18);else for(let x=0;x<2;x++)l(r,w*.552,.827+.25*x,-.141,.311,.147,.238,-w*.59);M(w*.11,1.37,-.013,w*.176,n===1?.502:.42)}if(n===0){l(r,0,1.307,-.042,.53,.252,.412),M(0,1.412,-.038,0,.517);for(let w of[-1,1])l(Ac,w*.079,.965,.475,.027,.039,.024);l(a,0,.824,0,.604,.113,.519)}else y(1.31,.756,r);E(1.09,.434),g("#926856",[[-.435,.802,.291],[-.092,.636,.478],[.378,.424,.388]],[.043,.054,.057]),d(je(.352,.295,.146,.063),"#c9926c",.341,.432,.408,-.32,.332),l(a,.348,.473,.493,.094,.066,.036)}else if(n===2||n===3)if(l(o,0,.522,-.05,.463,.389,.671),n===2){l(o,0,.984,.323,.531,.419,.449);for(let w of[-1,1]){g(o,[[w*.25,1.127,.297],[w*.55,1.277,.274],[w*.787,1.597,.197]],[.143,.182,.004]),l(r,.54*w,1.326,.392,.093,.211,.083,-w*.707);for(let x=0;x<2;x++)l(x?r:a,w*(.16+x*.165),.602+.134*x,-.66,.178,.206,.506,0,-.544*w,.547);l(r,w*.271,.608,.368,.117,.196,.092,-.45*w)}_(0,1.192,.722,.087,.121,r),_(0,1.367,.348,.14,.29,r),E(.981,.739,.237)}else{g(o,[[0,.543,.276],[0,.877,.357],[0,1.244,.491]],[.281,.216,.183]),l(o,0,1.241,.489,.338,.27,.349),E(1.269,.796,.124);for(let w=0;w<6;w++){let x=w*.95;l(w%2?r:a,.271*Math.cos(x),.898,-.173+.301*Math.sin(x),.157,.397,.187,-.864*Math.cos(x),0,-.56)}for(let w=-1;w<2;w++)l(r,w*.146,1.465,.383,.111,.126,.219,0,0,.29)}else if(n===4)l(o,0,.752,0,.475,.559,.433),y(1.032,.831,r),E(.741,.411,.171),l(a,0,1.456,0,.154,.079,.161);else if(n===5){l(o,0,.588,0,.423,.535,.369);for(let w=0;w<5;w++){let x=w*1.25664;l(r,.42*Math.sin(x),.813+.42*Math.cos(x),.186,.234,.464,.239,-x),l(o,.572*Math.sin(x),.813+.572*Math.cos(x),.378,.048,.084,.031,-x)}l(r,0,.813,.174,.54,.538,.304),l("#753d62",0,.813,.423,.273,.273,.098);for(let w=0;w<2;w++)l(a,0,.813,.532,.057,.181,.038,w*1.571)}else if(n===6){d(new Ms(1).scale(.772,.542,.708),r,0,.603,0);for(let w of[-1,0,1])_(w*.397,1.081-Math.abs(w)*.179,-.044,.251,.518,a,-w*.623),d(new Ms(.315),o,w*.567,.71,-.295);E(.589,.608,.201)}else if(n===7){l(r,0,.852,0,.556,.554,.556),l(o,0,.944,.124,.512,.451,.476),m(0,.598,0,.823,.069,a,.26),M(0,1.294,0,.06,.336);for(let w=-1;w<=1;w+=2)l(a,w*.763,.99+w*.493,.259,.086,.086,.086);E(.998,.576,.155)}else if(n===8){l(o,0,.691,0,.767,.66,.606);for(let w of[-1,1])l(r,w*.67,.593,0,.206,.473,.293,w*.448),l(o,w*.78,.329,.072,.206,.2,.262),g(r,[[w*.351,1.091,.036],[w*.623,1.248,.039],[w*.603,1.533,.021]],[.231,.181,.006]),l(a,w*.608,1.396,.038,.093,.099,.093),l(r,w*.428,.715,.45,.132,.141,.101);E(.885,.561,.177),l(r,0,1.281,-.016,.348,.19,.336)}else if(n===9){l(r,0,.682,0,.479,.425,.625),l(o,0,.786,.451,.364,.303,.208),l(r,0,.799,.632,.141,.146,.072),l(a,.028,.856,.704,.046,.046,.027);for(let w of[-1,1]){M(w*.11,1,.194,.188*w,.427);for(let x of[-1,1])l(r,w*.471,.818,.309*x,.221,.091,.481,w*.42,w*x*.891),l(a,w*.468,.87,.312*x,.149,.081,.386,w*.42,w*x*.891)}}else if(n===10){l(o,0,.56,0,.621,.492,.544);for(let w of[-1,1])M(.21*w,.904,0,.232*w,.456),l(r,.497*w,.753,.177,.16,.213,.105,-w*.57),l(a,.386*w,.577,.418,.085,.091,.049);E(.637,.519)}else{l(r,0,.894,0,.55,.575,.48),l(o,0,.843,.361,.388,.275,.201);for(let w=0;w<5;w++){let x=1.2566*w,A=Math.sin(x),C=Math.cos(x);l(r,A*.43,.594,C*.363,.181,.214,.186),l(a,A*.488,.582,C*.5,.05,.059,.053)}for(let w of[-1,1])g(r,[[w*.349,1.174,0],[w*.658,1.285,-.01],[w*.812,1.525,.065],[w*.834,1.733,.09]],[.219,.168,.092,.018]),l(a,w*.791,1.547,.059,.097,.114,.108);_(0,1.358,.284,.128,.279,a),E(.87,.534,.139)}if(t){m(0,.172,0,.794,.027,a);for(let w of[-1,1]){for(let x=0;x<3;x++)_((.452+x*.17)*w,.977-x*.143,-.348,.12,.48,a,-w*(.427+x*.302));_(w*.934,1.341,.196,.072,.154,"#fff3b9")}}}),f=f2(n,t,r,o);c.castShadow=!0;let u=new Ce,h=yi(2.01,1.517);return u.add(c,...f,h),u.scale.setScalar(t?1.32:.956),{group:u,body:c,legs:f,shadow:h,shadowOpacity:h.material.opacity,phase:0,motion:0}}function zp(){let n=Ec("ore",(t,e)=>{for(let i=-1;i<=1;i++){let s=i?1:1.52,r=xe([[0,.145],[s*.179,.242],[s*.694,.215],[s,0]],5).toNonIndexed();r.computeVertexNormals(),e(r,["#47cacb","#54c7ff","#9c90ff"][i+1],i*.194,0,.09*i,-i*.355,.26),t("#8586ad",i*.318,.145,.069,.284,.221,.266)}});return n.castShadow=!0,n.add(yi(1.83,1.36)),n}var Pn=n=>60+4*(n-1),Ps=n=>60+24*(n-1),Ls=[17,18,19],Ds=["#ffffff","#92dcd7","#c8acf2","#faa9b5","#ffda88","#8aa5ce"],Fo=["hpSkill","hpItem","spSkill","spItem"],Vp=["\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E43\u0E0A\u0E49\u0E2A\u0E01\u0E34\u0E25"];function Eu(n){let t=Math.floor(n/1e3)%3600,e=t>=1800,i=["wind","clear","rain","wind","clear","snow"][Math.floor(t/300)%6];return{night:e,weather:i,remaining:1800-t%1800}}var Rc=(n,t)=>!!n.nocturnal===t.night,Hp=(n,t)=>Rc(n,t)?1.1:.9,Gp=(n,t)=>Rc(n,t)?1.05:.95;function Cc(n,t=Ct){if(n==="item")return[19];if(n==="hpItem")return[17];if(n==="spItem")return[18];let e=n==="hpSkill"?"hp":n==="spSkill"?"sp":n;return t.skills.filter(i=>i.role===e).map(i=>i.id)}function Oo(n={},t=Ct){let e={mode:[0,1,2].includes(n.mode)?n.mode:2,all:n.all!==!1,counter:n.counter!==!1,pickup:n.pickup===!0,idle:n.idle===!0,storage:n.storage===!0,targets:[],recovery:{}};Array.isArray(n.targets)&&(e.targets=[...new Set(n.targets.filter(i=>Number.isInteger(i)&&t.monsters[i]))]);for(let i of["active","buff","item"]){let s=Cc(i,t),r=n[i]??(i==="active"?[1,5]:[]);e[i]=Array.from({length:10},(o,a)=>s.includes(r[a])?r[a]:null)}for(let i of Fo){let s=n.recovery?.[i],r=Cc(i,t),o=Number.isInteger(s?.at)?Math.max(1,Math.min(100,s.at)):i.endsWith("Skill")?50:25;e.recovery[i]={id:s===void 0&&i.endsWith("Skill")?r[0]:r.includes(s?.id)?s.id:null,at:o}}return e}function Cu(n,t,e){let i=n.config[t];for(let s=0;s<10;s++){let r=(n.cursor[t]+s)%10,o=i[r];if(o!==null&&e(o))return{index:r,id:o}}}var Ir=[];function Wp(n){let t=[];function e(h,l,d=0,p=0,_=0,g=0){h.rotateZ(g).translate(d,p,_),Qe(h,l),t.push(h.index?h.toNonIndexed():h)}let i="#473c62",s="#e97a4e",r="#ffc363",o=n?Ds[n]:"#ffe3be",a=xe([[0,1.48],[.17,1.51],[.71,1.392],[1.12,1.216],[1.53,.991],[1.947,.668],[2.12,.324],[2.14,.002]],16);e(a,o),e(xe([[.02,1.51],[.13,1.544],[.42,1.497],[.51,1.452]],16),i),e(xe([[.43,1.5],[.527,1.47]],16),s),e(xe([[1.67,.92],[1.993,.68],[2.165,.328],[2.178,0]],16),"#e58159");for(let h=0;h<8;h++){let l=(h+.5)*Math.PI/4,d=new Hn([[0,1.546],[.61,1.45],[1.19,1.21],[1.83,.78],[2.082,.282]].map(([p,_])=>new z(Math.sin(l)*_,p,Math.cos(l)*_)));e(new Qa(d,11,.034,6,!1),i),e(je(.189,.165,.18),r,Math.sin(l)*1.54,.109,Math.cos(l)*1.54)}for(let[h,l,d]of[[.679,1.226,s],[.58,1.353,i],[.491,1.475,"#655171"]])e(je(h*2,1.095,.32,.11),d,0,.644,l),e(new Tn(h,h,.32,28).rotateX(1.571),d,0,1.052,l);e(je(.067,1.324,.054),r,0,.792,1.654),e(je(1.045,.128,.563),i,0,.096,1.73);for(let h of[-1,1])e(hn(.17,.322,.326),i,h*1.246,1.084,.03),e(hn(.12,.241,.244),"#83f3e2",h*1.329,1.084,.03),e(je(.129,.237,.095),r,.342*h,1.096,1.652);e(je(.741,.099,.151),i,0,2.177,0),e(hn(.131,.131,.131),r,0,2.315,0);let c=new Zt(Rr(t),new ke({vertexColors:!0,roughness:.86}));c.castShadow=!0;let f=new Ce,u=new Zt(je(.926,1.472,.052,.026),new Se({color:"#ffcd8a"}));return u.position.set(0,.896,1.699),f.add(c,yi(4.58,4.58,.51),u),f}function Xp(n,t,e,i,s){var h,l;if(!n.camp&&!t.sit)return!1;n.camp||(n.camp=(Ir[h=t.tent]??(Ir[h]=Wp(t.tent))).clone(),n.color=t.tent,e.add(n.camp),n.fold=0),n.color!==t.tent&&(n.color=t.tent,n.camp.children[0].geometry=(Ir[l=t.tent]??(Ir[l]=Wp(t.tent))).children[0].geometry);let r=n.camp,o=n.mesh,a=n.fold=te.clamp(n.fold+i*(t.sit?.765:-1.42),0,1),c=te.smoothstep(a,.435,1),f=te.smoothstep(a,0,.552);r.position.copy(n.group.position),r.position.x-=Math.sin(s)*1.41*(1-c),r.position.z-=Math.cos(s)*1.41*(1-c),r.rotation.y=s+.185,r.scale.setScalar(Math.max(.001,Math.sqrt(f))),r.scale.y=Math.max(.001,f);let u=te.smoothstep(a,.28,.51)-te.smoothstep(a,.81,1);return r.children[2].visible=u>.001,r.children[2].scale.x=u,o.position.set(Math.sin(s-t.yaw)*1.3,0,Math.cos(s-t.yaw)*1.3).multiplyScalar(Math.sin(c*Math.PI)),o.rotation.y=(s-t.yaw+Math.PI)%(Math.PI*2)*te.smoothstep(a,.27,.53),o.scale.setScalar(1-.61*c),o.visible=c<.83,n.group.children[1].visible=c<.8,a||(r.removeFromParent(),n.camp=null),a>0}var $n={neutral:{name:"\u0E44\u0E23\u0E49\u0E18\u0E32\u0E15\u0E38",color:"#e0e6ff"},fire:{name:"\u0E44\u0E1F",color:"#ff5738"},water:{name:"\u0E19\u0E49\u0E33",color:"#25c4ff"},wind:{name:"\u0E25\u0E21",color:"#38e8a5"},earth:{name:"\u0E14\u0E34\u0E19",color:"#ffb338"},spirit:{name:"\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13",color:"#f082f5"},dark:{name:"\u0E21\u0E37\u0E14",color:"#8355ed"},holy:{name:"\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C",color:"#fff275"}},d2={wind:{water:2,earth:.5},water:{fire:2,wind:.5},fire:{earth:2,water:.5},earth:{wind:2,fire:.5},spirit:{holy:2,neutral:2,dark:0},holy:{spirit:2,dark:2,neutral:0},dark:{holy:2,neutral:2,spirit:0},neutral:{dark:2,spirit:2,holy:0}},ts=(n,t)=>d2[n]?.[t]??1;function Ru(n,t,e){let i=ts(t,e);return i===0?0:Math.max(1,Math.round(n*i))}var Iu=8,qp=38,p2=.55,Ai=.022,m2=new Mt("#ffffff"),$p=new Mt("#ffd76a"),Yp=Object.fromEntries(Object.entries($n).map(([n,t])=>[n,new Mt(t.color)])),g2=`
  attribute vec4 head;
  attribute vec3 tail,tint;
  attribute vec2 spin;
  varying vec2 point;
  varying float span,alpha;
  varying vec3 color;
  void main(){
    vec3 p=(modelViewMatrix*vec4(head.xyz,1.)).xyz;
    color=tint;
    alpha=spin.y;
    if(alpha>=0.){
      float c=cos(spin.x),s=sin(spin.x);
      point=position.xy*vec2(1.,.7);
      p.xy+=mat2(c,s,-s,c)*point*head.w;
      span=-1.;
    }else{
      vec3 end=(modelViewMatrix*vec4(tail,1.)).xyz;
      vec2 v=end.xy-p.xy;
      float len=length(v);
      vec2 dir=len>.00001?v/len:vec2(1.,0.);
      span=len/head.w;
      point=vec2(mix(-2.5,span+2.5,position.x*.5+.5),position.y*2.5);
      p.xy+=mat2(dir,vec2(-dir.y,dir.x))*point*head.w;
      p.z=mix(p.z,end.z,clamp(point.x/max(span,.001),0.,1.));
    }
    gl_Position=projectionMatrix*vec4(p,1.);
  }
`,x2=`
  varying vec2 point;
  varying float span,alpha;
  varying vec3 color;
  void main(){
    if(span<0.){
      gl_FragColor=vec4(color,alpha);
    }else{
      float edge=length(point-vec2(clamp(point.x,0.,span),0.));
      float d=length(point);
      float head=1.-smoothstep(.88,1.1,d);
      float core=1.-smoothstep(.33,.57,d);
      float ray=.64*(1.-smoothstep(.4,.7,edge))+.28*exp(-edge*edge);
      vec3 light=mix(color,vec3(1.),max(core,(1.-head)*.33));
      gl_FragColor=vec4(light,max(head,ray));
    }
    #include <colorspace_fragment>
  }
`;function Zp(n){let t=new ic;t.setIndex([0,1,2,0,2,3]),t.setAttribute("position",new Bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));function e(M,y){let w=new _s(new Float32Array(Iu*qp*y),y);return t.setAttribute(M,w.setUsage(As)),w}let i=e("head",4),s=e("tail",3),r=e("spin",2),o=e("tint",3),a=new Zt(t,new yn({vertexShader:g2,fragmentShader:x2,transparent:!0,depthWrite:!1,toneMapped:!1}));a.visible=a.frustumCulled=!1,a.renderOrder=2,n.add(a);let c=new ln(2,2),f=Array.from({length:Iu},()=>{let M=new Zt(c,new yn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{tint:{value:new Mt},progress:{value:0},radius:{value:1}},vertexShader:`
        varying vec2 local;
        void main(){
          local=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 local;
        uniform vec3 tint;
        uniform float progress,radius;
        void main(){
          float d=abs(length(local)-progress*radius);
          float w=.011*(5.-4.*progress);
          gl_FragColor=vec4(tint,(1.-progress)*(1.-smoothstep(w-.01,w+.01,d)));
          #include <colorspace_fragment>
        }`}));return M.rotation.x=-Math.PI/2,M.visible=!1,n.add(M),M}),u=Cn(928),h=[],l=new z,d=new z,p=new z,_=new z(1,0,0);function g(M,y){let w=Yp[M.element]??Yp.neutral,x=M.elite?1.25:1,A=[w,w,m2,M.elite?$p:w],C=[];for(let b=0;b<(M.elite?qp:22);b++){let T=u()*Math.PI*2,R=(18+u()*42)*x*Ai;C.push({dx:Math.cos(T)*R,dz:Math.sin(T)*R,up:(14+u()*34)*Ai,y:64*x*(.15+u()*.7)*Ai,x:(u()-.5)*16*x*Ai,size:(2.6+u()*3*x)*Ai,rotation:u()*Math.PI*2,speed:(u()-.5)*14,color:A[b%4],launch:.45+u()*.3,phase:u()*Math.PI*2,bend:(u()-.5)*90*Ai})}h.push({x:M.x,z:M.z,time:y,stars:C,flash:M.elite?$p:w,radius:(M.elite?70:44)*Ai}),h.length>Iu&&h.shift()}function m(M,y){let w=Math.sin(M*Math.PI);d.copy(p).lerp(l,M*M).addScaledVector(_,y*w),d.y+=w*28*Ai}function E(M,y,w,x,A){w&&(h.length=0);let C=0,b=0;h.length&&y.localToWorld(l.set(0,.62,0)),A&&_.setFromMatrixColumn(A.matrixWorld,0);for(let T=h.length-1;T>=0;T--){let R=h[T],U=M-R.time;if(U>=1.3){h.splice(T,1);continue}if(!(U<=0)){if(U>=.95){let v=f[b++],S=(U-.95)/.35;v.visible=!0;let P=v.material.uniforms;P.tint.value.copy(R.flash),P.progress.value=S,P.radius.value=R.radius/(R.radius+.07),v.position.set(x.x,(x.y??0)+.06,x.z),v.scale.setScalar(R.radius+.07)}for(let v of R.stars){let S=(U-v.launch)/p2;if(S>=1)continue;let P=1-(1-Math.min(1,U/v.launch))**3;p.set(R.x+P*v.dx,v.y+P*v.up,R.z+P*v.dz).addScaledVector(_,v.x+Math.sin(U*7+v.phase)*5*Ai*P),S<0?(i.setXYZW(C,p.x,p.y,p.z,v.size),r.setXY(C,v.rotation+v.speed*U,Math.min(1,U*12))):(m(Math.max(0,S-.12),v.bend),s.setXYZ(C,d.x,d.y,d.z),m(S,v.bend),i.setXYZW(C,d.x,d.y,d.z,v.size*(1-S*.55)),r.setXY(C,0,-1)),o.setXYZ(C,v.color.r,v.color.g,v.color.b),C++}}}for(;b<f.length;b++)f[b].visible=!1;t.instanceCount=C,a.visible=C>0,C&&(i.needsUpdate=s.needsUpdate=r.needsUpdate=o.needsUpdate=!0)}return{emit:g,update:E}}var Jp=208;function Kp(n){let t=new vs(new Ke(1),new Se({toneMapped:!1}),Jp);t.instanceMatrix.setUsage(As),t.frustumCulled=!1,n.add(t);let e=Zp(n),i=new ve,s=new Mt,r=Cn(376),o=Array.from({length:121},()=>({x:-37+r()*74,t:r()*7,z:(r()-.5)*2.13})),a=[];function c(l,d){if(l.kind==="defeat")return e.emit(l,d);let p={level:16768097,heal:8912820,pulse:8844799,damage:16763755,hurt:16744804,loot:9694463}[l.kind];p&&(a.push({...l,color:p,time:d}),a.length>5&&a.shift())}let f=0;function u(l,d,p,_,g,m,E,M){f>=Jp||(i.position.set(l,d,p),i.scale.set(_,g,m),i.rotation.set(0,0,E),i.updateMatrix(),t.setMatrixAt(f,i.matrix),t.setColorAt(f++,s.setHex(M)))}function h(l,d,p,_,g=d,m){f=0,e.update(l,_,d.area,g,m);for(let E of o){let M=(E.x+37+l*.257)%74-37,y=ye(M)+E.z;if(En.some(x=>Math.abs(M-x)<1.63)||Math.abs(d.x-M)>15||Math.abs(d.z-y)>14)continue;let w=Math.sin(l*1.91+E.t)**6;u(M,.024,y,.209*w,.013,.039,0,13631481)}for(let E of p)if(!(E.time||Math.abs(d.x-E.x)>12||Math.abs(d.z-E.z)>13))for(let M=0;M<5;M++){let y=l+M*2.72,w=(l*.44+M*.21)%1,x=.607+.121*Math.cos(y),A=.038*Math.sin(w*Math.PI);u(E.x+Math.cos(y)*x,.282+1.57*w,E.z+Math.sin(y)*x,A,A*1.91,A,.22,14941695)}for(let E=a.length-1;E>=0;E--){let M=a[E],y=M.kind==="damage"||M.kind==="hurt",w=(l-M.time)/(y?.348:.85);if(w>=1){a.splice(E,1);continue}let x=y?.75*Math.sqrt(w):M.kind==="pulse"?w*4.1:.856;for(let A=0;A<16;A++){let C=A*Math.PI/8+w*(y?.13:1.8),b=y?.97+Math.sin(C)*x:A%5*.141+w*2.5,T=(1-w)*(y?.088:.06);u(M.x+Math.cos(C)*x,b,M.z+(y?(A%5-2)*.206:Math.sin(C)*x),T,T*(y?2.45:1.85),T,y?C+Math.PI/2:.29,A%3?M.color:16774600)}}t.count=f,f&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}return{emit:c,update:h}}var Ic=te.lerp,jp=new z,Qp=()=>{let n=new hr(-1,1,1,-1,.1,88);return n.position.set(0,0,26),n.lookAt(0,0,0),n};function Pu(n,t,e,i,s,r,o=27){let a=o*Math.cos(r);n.position.set(t+a*Math.sin(s),e+o*Math.sin(r),i+a*Math.cos(s)),n.lookAt(t,e,i),n.updateMatrixWorld()}function Lu(n,t,e,i){n.left=-(n.right=i*t/e*.5),n.bottom=-(n.top=i*.5),n.updateProjectionMatrix()}function Pr(n,t,e,i=.84,s=Math.PI*2){let r=new Zt(new ei(n-t,n,64,1,0,s),new Se({color:e,side:Je,transparent:!0,opacity:i,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}function tm(n){let t=matchMedia("(pointer: coarse)").matches||innerWidth<720,e=new Va({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"}),i=new fo,s=Qp();i.background=new Mt("#747da3"),i.fog=new Ha(8618153,28.7,49);let r=uu(i,!0);e.shadowMap.type=Kh,e.shadowMap.enabled=!t;let o=new Ce;i.add(o);let a=ip(o,t),c=Np(i,r),f=new Ce;f.add(Pr(1,.064,16739412,1),Pr(.91,.032,16773031,1));for(let rt=0;rt<4;rt++){let lt=Pr(1.12,.105,16768629,1,.44);lt.rotation.z=rt*Math.PI/2-.22,f.add(lt)}i.add(f);let u=new Map,h=[],l=[],d=Pr(.48,.072,16777215),p=Pr(.87,.027,16776693),_=Op(),g=yi(.947,.619),m=Pr(1,.063,5760767),E=[],M=Cn(73);for(let rt=0;rt<668;rt++)E.push(M()*76-38,.23+M()*2.12,M()*86-56);let y=new ie;y.setAttribute("position",new Bt(E,3));let w=new fr(y,new ys({color:10420213,size:.049,transparent:!0,opacity:.83,depthWrite:!1}));i.add(w,p,_,g,d,m),m.visible=d.visible=!1;let x=new sc,A=new Bn(new z(0,1,0),0),C=new fo,b=Qp(),T=yi(3.74,1.74,.34),R=Kp(i);C.add(T),uu(C);let U={weather:!0,quality:t?"low":"high",zoomPercent:100,get zoom(){return $d(this.zoomPercent)},yaw:0,studio:!1,angle:0,pose:"idle",elevation:0},v=0,S=0,P=0,N=-20,B=-20,D,Z,nt,J=1.27,ct=.06,V=0;function k(){S=innerWidth,P=innerHeight;let rt=U.quality==="low"?Math.min(1.34,devicePixelRatio):Math.min(1.85,devicePixelRatio);e.setPixelRatio(Math.min(rt,Math.sqrt(32e5/(S*P)))),e.setSize(S,P,!1),e.shadowMap.enabled=U.quality==="high"}k(),window.addEventListener("resize",k);function F(rt,lt,tt=0){let ut=jp.set(rt,tt,lt).project(s);return{x:S*(1+ut.x)/2,y:P*(1-ut.y)/2}}function Y(rt,lt){return x.setFromCamera({x:2*rt/S-1,y:1-2*lt/P},s),x.ray.intersectPlane(A,new z)}function Q(rt){d.position.set(rt.x,.143,rt.z),N=v}function st(rt){R.emit(rt,v),(rt.kind==="pulse"||rt.kind==="heal"||rt.kind==="level")&&(m.position.set(rt.x,.137,rt.z),m.material.color.set(rt.kind==="pulse"?7003903:rt.kind==="heal"?8519596:16768597),B=v)}let ht=rt=>[rt.suit,rt.skin,rt.hairId,rt.haircut,rt.faceId,...rt.gear].join(":");function mt(rt,lt){if(Z===ht(rt))return;Z=ht(rt),D?.dispose(),D=Su({...rt,studio:!0}),C.add(D.group),T.visible=!1,D.group.rotation.y=.257;let tt=Math.min(220,Math.floor(Math.min(S,P)*e.getPixelRatio()));e.setViewport(0,0,tt/e.getPixelRatio(),tt/e.getPixelRatio()),Lu(b,1,1,1.73),Pu(b,0,4.641,0,0,.048),e.render(C,b),lt.getContext("2d").drawImage(n,0,n.height-tt,tt,tt,0,0,lt.width,lt.height),e.setViewport(0,0,S,P),T.visible=!0}function Et(rt,lt,tt){let ut=lt.width,It=lt.height,pt=Math.min(1,n.width/ut,n.height/It),O=e.getPixelRatio();e.setViewport(0,0,ut*pt/O,It*pt/O);let I=tt?.close;Lu(b,ut,It,I?2.48:tt?6.1:Math.max(6.41,3.86*It/ut)),Pu(b,0,I?4.41:2.65,0,0,tt?.12:U.elevation||.065),D.group.rotation.y=tt?.angle??U.angle,Tc(D,U.pose,v,rt,v*.98%1),e.render(C,b);let q=lt.getContext("2d");q.clearRect(0,0,ut,It),q.drawImage(n,0,n.height-It*pt,ut*pt,It*pt,0,0,ut,It),e.setViewport(0,0,S,P)}function bt(rt,lt,tt,ut,It){v+=lt,mt(rt,tt),Et(lt,ut,It)}function kt(rt,lt,tt,ut,It){let pt=rt.players.find($=>$.id===lt);if(!pt)return;v+=tt,c(pt,rt.sky,v,tt,U),o.visible=w.visible=!pt.area,mt(pt,ut),U.studio&&It&&Et(tt,It),(!u.has(lt)||nt!==lt)&&(nt=lt,J=pt.x+1.28,ct=pt.z-.11);for(let[$,dt]of u)rt.players.some(Lt=>Lt.id===$)||(dt.dispose(),u.delete($));let O=1-Math.exp(-tt*20);for(let $ of rt.players){let dt=u.get($.id),Lt=Ht(pt,$),zt=U.quality==="low"?2:lt===$.id?0:Lt<(dt?.lod===1?10:8)?1:2,wt=!!$.tablet&&$.pose==="idle"&&!$.dead,Jt=ht($)+":"+zt+":"+wt;(!dt||dt.style!==Jt)&&(dt?.dispose(),dt=Su({...$,lod:zt,holding:wt}),dt.lod=zt,dt.style=Jt,dt.tilt=.24,dt.group.scale.setScalar(.515),dt.group.rotation.y=$.yaw,dt.group.position.set($.x,0,$.z),dt.group.add(yi(3.36,1.85,.44)),u.set($.id,dt),i.add(dt.group));let Vt=dt.group;if(Vt.visible=$.id===lt||Lt<Math.max(18,24/U.zoom),!Vt.visible)continue;let se=$.yaw-Vt.rotation.y;Vt.rotation.y+=Math.atan2(Math.sin(se),Math.cos(se))*O;let G=Ht($,Vt.position)>2.6;Vt.position.x=Ic(Vt.position.x,$.x,G?1:O),Vt.position.z=Ic(Vt.position.z,$.z,G?1:O),Vt.position.y=Math.abs($.z-ye($.x))<2.37&&En.some(St=>Math.abs($.x-St)<1.55)?.11:0;let vt=Xp(dt,$,i,tt,V),et=$.dead?"death":$.hit>0&&$.pose!=="attack"?"hit":vt?dt.fold>.32?"walk":"cast":wt?"tablet":$.pose,at=$.time?1-$.action/$.time:0;et==="attack"&&wi[dt.mode]&&$.time?(dt.remaining!==$.action&&(dt.remaining=$.action,dt.sampleTime=v),at=Math.min(1,at+Math.min(.05,v-dt.sampleTime)/$.time)):dt.remaining=null,Tc(dt,et,et==="walk"||et==="run"?v*1.3:v,tt,vt?dt.fold*2:$.dead?Math.min(1,(3-$.dead)*1.34):at),pp(dt,et,at),dt.mesh.material.color.setRGB(1,$.hit>0?.48:1,$.hit>0?.41:1)}let I=u.get(lt).group,{x:q,y:it,z:ft}=I.position,ot=Math.max(8.68,Math.min(10.58,16.4*P/S),S/P<.74?11.6:10.18)/U.zoom;Lu(s,S,P,ot);let Pt=Math.max(0,ot-24);i.fog.near=28.7+Pt,i.fog.far=49+Pt+Math.max(0,ot-11);let _t=Math.max(19,Math.hypot(s.right,s.top*1.94)+4),Rt=U.yaw-V;V+=Math.atan2(Math.sin(Rt),Math.cos(Rt))*(1-Math.exp(-tt*9)),Pu(s,q,1.127,ft,V,.543,27+Pt),pt.area||a(q,ft,V,s.right,s.top),f.visible=!1,r.position.set(q-8,14,ft+7),r.target.position.set(q,0,ft),p.position.set(q,it+.015,ft),p.visible=!pt.dead,p.scale.setScalar(1+.042*Math.sin(v*2.53));let Kt=Math.hypot(J-q,ct-ft)>8?1:1-Math.exp(-tt*4);J=Ic(J,q+1.339*Math.cos(V),Kt),ct=Ic(ct,ft-.089-1.339*Math.sin(V),Kt),_.position.set(J,1.474+.097*Math.sin(v*2.43),ct),_.rotation.set(.02,V-.349+.17*Math.sin(v*1.51),.095*Math.cos(v*2.43)),g.position.set(J,it+.017,ct),m.visible=v-B<.68,m.scale.setScalar(.83+(v-B)*5.77),m.material.opacity=_r(1-(v-B)*1.5,0,1),d.visible=v-N<1,d.material.opacity=_r(1-(v-N),0,1),d.scale.setScalar(1+Math.sin((v-N)*9)*.218),w.position.set(Math.sin(v*.65)*.38,Math.cos(v*.83)*.33,0);for(let $ of rt.enemies){if(Ht(pt,$)>_t+2&&!h[$.id])continue;h[$.id]||(h[$.id]=kp($.species,$.elite),i.add(h[$.id].group),h[$.id].group.position.set($.x,0,$.z));let dt=h[$.id],{group:Lt}=dt,zt=Lt.visible;if(Lt.visible=!pt.area&&($.hp>0||$.dead>$.respawn-.45)&&Ht(pt,$)<_t,!Lt.visible)continue;let wt=Ht(Lt.position,$);Lt.position.lerp(jp.set($.x,0,$.z),!zt||wt>3?1:O),Bp(dt,$,tt,v,wt*O),$.hp&&$.id===pt.selected&&(f.visible=!0,f.position.copy(Lt.position),f.position.y=.068,f.scale.setScalar(($.elite?1.3:1)*(1+.04*Math.sin(v*5))),f.rotation.y=v*.8)}for(let $ of rt.nodes){if(!l[$.id]){let dt=l[$.id]=zp();i.add(dt),dt.position.set($.x,0,$.z)}l[$.id].visible=!pt.area&&$.time<=0&&Ht(pt,$)<_t,l[$.id].material.emissive.setScalar(.056+.039*Math.sin(v*3+$.id))}R.update(v,pt,rt.nodes,u.get(lt).bones.chest,I.position,s),e.render(i,s)}function H(rt,lt,tt){let ut=u.get(rt)?.camp;return ut?(x.setFromCamera({x:2*lt/S-1,y:1-2*tt/P},s),!!x.intersectObject(ut.children[0]).length):!1}return{onTent:H,draw:kt,dress:bt,options:U,resize:k,place:F,unproject:Y,markerAt:Q,effect:st,actors:u,renderer:e}}var _2=["#ffe9d6","#ffc639","#ff686e","#ff953d","#c3ea36","#4ce1be","#66bcff","#b687fa","#de6df0","#ff8fcb"],v2=0;function em(n,t){let e=t.text.replace(/^[−-]/,"");if(!/^\d+$/.test(e))return;let i=t.overload?"overload":t.critical?"critical":"",s=t.kind==="hurt"||!!i;n.classList.add("clayHit"),n.setAttribute("aria-label",(i==="overload"?"\u0E42\u0E2D\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E42\u0E2B\u0E25\u0E14! ":i?"\u0E04\u0E23\u0E34\u0E15\u0E34\u0E04\u0E2D\u0E25! ":"")+t.text);let r=document.createElement("span");r.className="clayDigits",r.setAttribute("aria-hidden","true");let o=new Map,a=e.length>1?++v2:0;for(let[c,f]of[...e].entries()){let u=document.createElement("span"),h=o.get(f)||0;if(o.set(f,h+1),u.style.setProperty("--x",-.75*Number(f)+"em"),a){let l=.052+.065*((a*.618034+c*.381966+c*c*.073)%1);u.style.top=((a+c)%2?-l:l).toFixed(4)+"em"}u.style.setProperty("--delay",c*Math.min(48,300/e.length)+"ms"),u.style.setProperty("--clay",s?"#ff972b":_2[f]),h&&!s&&(u.style.filter="hue-rotate("+h*137+"deg) saturate(1.15) brightness(1.34)"),r.append(u)}if(s&&r.classList.add("warm"),i){let c=document.createElement("span");c.className="clayBadge "+i,r.append(c),r.classList.add(i)}n.replaceChildren(r)}var y2={dice:'<g transform="rotate(-13 16 16)"><rect x="4" y="4" width="24" height="24" rx="6"/><path stroke-width="4" d="M10.5 10.5h.1m10.9 0h.1M16 16h.1m-5.6 5.5h.1m10.9 0h.1"/></g>',inspect:'<circle cx="13" cy="13" r="9"/><path d="m20 20 8 8M9 13h8m-4-4v8"/>',auto:`<path class="play" fill="currentColor" d="M10 6 26 16 10 26Z"/>
    <g class="pause">
      <circle cx="16" cy="16" r="14" opacity=".22"/>
      <circle class="spinner" cx="16" cy="16" r="14" stroke-dasharray="56 32"/>
      <path stroke-width="4.5" d="M12 10.5v11m8-11v11"/>
    </g>`,back:'<path d="m20 7-9 9 9 9"/>',rotate:'<path d="M5 15a11 11 0 1 1 3 9M4 6v10h10"/>',heart:'<path fill="white" stroke="none" d="M16 28 4 17C-5 6 10-2 16 8 22-2 37 6 28 17Z"/>',next:'<path d="m12 7 9 9-9 9"/>',close:'<path d="m8 8 16 16M8 24 24 8"/>',bag:'<path d="M12 7V5q0-3 4-3t4 3v2M5 17H3v8q0 2 4 2m20-10h2v8q0 2-4 2"/><rect fill="#f5b76a" x="6" y="7" width="20" height="22" rx="6"/><path fill="#ffe8ad" d="M10 26v-6q0-2 3-2h6q3 0 3 2v6z"/><path d="M13 13h6"/>',skills:'<path fill="#9c93ee" d="m14 3 3.4 9.6L27 16l-9.6 3.4L14 29l-3.4-9.6L1 16l9.6-3.4Z"/><path d="M25 2v7m-3.5-3.5h7M25 23v6m-3-3h6"/>',sit:'<path fill="#efac6e" d="M2 26 13 6l8 20Z"/><path fill="#fff0cd" d="M13 6h8l9 20h-9z"/><path fill="#66496a" d="M8 26l5-12 3 12Z"/>',blade:'<path fill="#b9f7fa" d="M9 20 23 4l6-1-1 7-15 14Z"/><path d="M6 17l10 10M4 28l7-7"/>',stand:'<circle cx="16" cy="5" r="3"/><path d="M16 9v10L11 29M16 19l5 10M8 17l8-6 8 6"/>',chat:'<path d="M28 16c0 7-6 11-12 11q-3 0-5-1l-7 2 2-6q-3-3-3-7C3 0 28 0 28 16Z" fill="#a6dbed"/><path d="M10 16h.2m5.6 0h.2m5.6 0h.2" stroke-width="3.5"/>',audio:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q5 5 0 10m4-14q9 9 0 18"/>',mute:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="m22 13 7 7m0-7-7 7"/>',settings:'<path d="m13 3 6 0 1 3 3 2 3-.5 3 5-2.5 3v2l2.5 3-3 5-3-.5-3 1.5-1 3h-6l-1-3L9 25l-3 .5-3-5 2.5-3v-3L3 12l3-5 3 .5L12 6Z"/><circle cx="16" cy="16" r="4.5"/>',crystal:'<g stroke="#264c72" stroke-width="1.4"><path fill="#a495f2" d="m3 14 2-4 6 3 5 15-10-4Z"/><path fill="#55bde6" d="M8 10 18 2l6 7-6 20-7-2Z"/><path stroke="none" fill="#c9fcff" d="m10 10 7-6-2 9-3 11Z"/><path stroke="none" fill="#89f5fc" d="m17 13 5-4-4-5Z"/><path fill="#81e9e4" d="m19 19 9-5 1 8-11 7Z"/></g><path stroke="white" stroke-width="1.5" d="M5 3v5M2.5 5.5h5M27 6v4m-2-2h4"/>',heal:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z" stroke="white" fill="white"/><path stroke="#c2ffe0" d="M25 3v4m-2-2h4M5 25v3m-1.5-1.5h3"/>',pulse:'<path d="m16 3 3 9 9 4-9 3-3 10-3-10-9-3 9-4Z" stroke="white" fill="white"/><path stroke="#c4faff" stroke-width="2" d="M4 11a13 13 0 0 1 7-7m10 0a13 13 0 0 1 7 7m0 10a13 13 0 0 1-7 7m-10 0a13 13 0 0 1-7-7"/>',fist:'<g transform="rotate(28 16 16)" stroke="#b74738" stroke-width="1.26" fill="#fff7e8"><path d="M7 19V9q0-3 4-2 1-4 5-2 4-3 6 1 4-1 4 3v9l-4 5v4H10v-4Z"/><path d="M11.2 7v5m5-7v7m5.3-6v7M10 23q-5-3-5-9 0-2 2-2h8q2 0 2 2 0 3-6 3 3 2 3 4"/><path fill="#ffe798" d="M9 23h14v5H9z"/></g><path d="m6 6 2 3M3 12l3 1M11 3v2" stroke="#ffe196" stroke-width="2"/>'};function be(n){return'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+y2[n]+"</svg>"}function nm(){document.querySelectorAll("[data-icon]").forEach(n=>n.insertAdjacentHTML("afterbegin",be(n.dataset.icon)))}var Pc=30,Lr=45,M2=1.8,im=(n,t)=>Ht(n,t)<=M2&&So(n,t);function sm(n,t){let e=new Map,i=0,s=0,r=h=>Math.max(s-h.born,(t()-h.stamp)/1e3);function o(h,l){let d=[];for(let m of n.drops)if(m.monster===h.type){let E=m.chance*Gp(n.monsters[h.type],l)/100,M=Math.floor(E)+ +(Math.random()<E%1);M&&d.push({item:m.item,count:M})}if(!d.length)return;let p=null,_=0;for(let[m,E]of h.contributors)E>_&&(p=m,_=E);let g=++i;e.set(g,{id:g,x:h.x,z:h.z,items:d,owner:p,born:s,stamp:t()})}function a(h){s+=h;for(let l of e.values())r(l)>=Lr-1e-8&&e.delete(l.id)}function c(h,l){if(!h||l.area||l.dead)return!1;let d=r(h);return d<Lr-1e-8&&(h.owner===l.id||d>=Pc-1e-8)}function f(h){let l=8,d=null;for(let p of e.values()){let _=Ht(h,p);_<=l&&r(p)>=.45&&c(p,h)&&(l=_,d=p)}return d}function u(){let h=[];for(let l of e.values()){let d=Math.ceil(Lr-r(l)-1e-8);d>0&&h.push({id:l.id,x:l.x,z:l.z,items:l.items,seconds:d,owner:d>Lr-Pc?l.owner:null})}return h}return{piles:e,drop:o,step:a,available:c,nearest:f,snapshot:u}}var Dr=n=>60+(n-1)*36,Ln=n=>100+(n-1)*12,Gb=Ct.skills.map(n=>n.cooldown),Wb=Ct.monsters.map(n=>n.name),Xb=Ct.skills.map(n=>n.name);var rm=(n,t,e=1/0)=>t.reduce((i,s)=>s.hp>0&&Ht(n,s)<(i?Ht(n,i):e)?s:i,null),ko=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),om=2.05,zo=(n,t)=>n+Math.random()*(t-n),am={suit:4,skin:4,hairId:3,haircut:wr.length,faceId:Tr.length},cm=Object.keys(am),Vo=n=>typeof n=="string"&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(n),Du={skillLevel:1,skillExp:0,tent:0,worldUntil:0,party:"",guild:"",config:null,stock:null,vault:null,offlineSince:0,scandium:0,yttrium:0,name:"REO",job:0,haircut:0,faceId:0,issued:!1,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:yc,owned:Array.from({length:11},(n,t)=>t),kills:0,cores:0,cleared:[0,0,0]};function lm(n={}){let t={...Du,...n},e={name:t.name==="PHOENIX"?"REO":t.name,gear:[...t.gear]};for(let i of cm)e[i]=t[i];return e}function b2(n){let{scandium:t,yttrium:e,path:i,dir:s,task:r,auto:o,contrib:a,pendingHit:c,moveTTL:f,cursor:u,retaliate:h,offlineSince:l,chatAt:d,searchAt:p,planAt:_,...g}=n;return g}function Uu(n){let t={};for(let e of Object.keys(Du))t[e]=n[e];return t}function Nu(n=Ct,t=Date.now,e=!1){let i=Eu(t()),s=0,r=new Map,o=sm(n,t),a=n.nests??fu,c=(n.deposits??mc).map(([v,S,P=12],N)=>({x:v,z:S,id:N,item:P,duration:sp[P]??2,time:0})),f=[];for(let[v,S]of a.entries()){let[,,P,N]=S,B=P*2+N,D=n.monsters[B],Z=D.hp,{x:nt,z:J}=du(S,D.zone,f,c);f.push({id:v,x:nt,z:J,max:Z,hp:Z,type:B,species:P,elite:N,element:D.element,level:D.level,respawn:D.respawn,homeX:nt,homeZ:J,yaw:zo(-1,1),cool:1,dead:0,hit:0,contributors:new Map,target:null,roam:null,pause:zo(.3,3),walking:!1})}let u=[];function h(v,S={}){let P={...Du,ranks:[1,1,1],...S,id:v,x:0,z:0,yaw:.22,cd:n.skills.map(()=>0),itemCD:{},area:0,ward:0,boost:0,wardTime:0,boostTime:0,running:!1,selected:null,cursor:{active:0,buff:0,item:0},retaliate:null,searchAt:0,planAt:0,pose:"idle",sit:!1,action:0,hit:0,dead:0,path:[],dir:null,task:null,mining:null,auto:null,moveTTL:0,walk:0,time:0};return P.name==="PHOENIX"&&(P.name="REO"),P.owned=[...new Set(P.owned.filter(N=>Number.isInteger(N)&&n.items[N]?.slot))],P.gear=[...new Set(P.gear.filter(N=>P.owned.includes(N)&&Yi(N,P.job)))],P.cleared=[...P.cleared],P.ranks=n.skills.map(N=>P.ranks[N.id]??1),P.config=Oo(P.config??{},n),P.stock={17:5,18:5,19:2,...P.stock},P.vault={...P.vault},P.energy=Pn(P.lv),P.hp=Ln(P.lv),r.set(v,P),P}function l(v,S,P="info",N=v.x,B=v.z){u.push({id:v.id,text:S,kind:P,x:N,z:B,...["damage","pulse"].includes(P)?{area:v.area}:{privateTo:v.id}})}function d(v,S){v.xp+=S,l(v,"+"+S+" XP","xp");let P=Math.ceil(S/2);for(v.skillExp+=P,l(v,"+"+P+" Skill EXP","skillxp");v.skillExp>=Ps(v.skillLevel);)v.skillExp-=Ps(v.skillLevel),v.skillLevel++,v.sp++,l(v,"Skill Lv. "+v.skillLevel+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level");for(;v.xp>=Dr(v.lv);)v.xp-=Dr(v.lv),v.lv++,v.energy=Pn(v.lv),v.sp++,v.hp=Ln(v.lv),l(v,"\u0E40\u0E25\u0E40\u0E27\u0E25 "+v.lv+"  \u2022  \u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25","level")}function p(v){v.mining!==null&&(v.mining=null,v.action=0,v.pose="idle"),v.dir=null,v.path=[],v.task=v.auto=null,v.sit=!1}function _(v,S,P){v.pose=S,v.action=v.time=P,v.sit=!1}function g(v,S,P,N=v.config.storage){N?v.vault[S]=(v.vault[S]??0)+P:S===13?v.cores+=P:S===12?v.stone+=P:v.stock[S]=(v.stock[S]??0)+P,l(v,n.items[S].name+" +"+P+(N?"  \u2192 \u0E04\u0E25\u0E31\u0E07":""),"loot")}function m(v,S,P,N){if(!S.hp)return;let B=Ru(P,N,S.element);if(!B){l(v,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune",S.x,S.z);return}if(S.contributors.set(v.id,(S.contributors.get(v.id)??0)+Math.min(B,S.hp)),S.hp=Math.max(0,S.hp-B),S.hit=.24,S.target=v.id,l(v,"\u2212"+B,"damage",S.x,S.z),S.hp===0){let D=n.monsters[S.type];S.dead=D.respawn,o.drop(S,i);for(let Z of S.contributors.keys()){let nt=r.get(Z);nt&&!nt.dead&&Ht(nt,S)<12&&(e||u.push({kind:"defeat",id:nt.id,privateTo:nt.id,x:S.x,z:S.z,element:S.element,elite:S.elite}),d(nt,D.xp),nt.kills++)}S.contributors.clear()}}function E(v,S,P){v.task=S,v.path=To(v,P),v.planAt=s+.35,v.dir=null,v.sit=!1}function M(v,S){if(!S||v.dead)return;let{cmd:P,id:N}=S;if(P==="pickup"){let B=o.piles.get(N);if(!o.available(B,v)){p(v),v.running||l(v,B?"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14":"\u0E02\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27");return}if(!im(v,B)){(v.task?.cmd!=="pickup"||v.task.id!==N||!v.path.length)&&E(v,S,B);return}p(v),o.piles.delete(N);for(let{item:D,count:Z}of B.items)g(v,D,Z)}else if(P==="collect"){let B=c[N];if(!B||B.time){v.task=null;return}if(Ht(v,B)>1.8)return E(v,S,B);p(v),v.mining=N,v.yaw=ko(v,B),_(v,"cast",B.duration)}else if(P==="lab"){if(Ht(v,he)>2.12)return E(v,S,he);p(v);let B=n.quests[0];if(v.stone<B.goal)return l(v,"\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A "+B.goal+" \u0E01\u0E49\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22");v.stone-=B.goal,v.cleared[0]++,v.research++,_(v,"cast",.8),d(v,B.xp),l(v,"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08  \u2022  +"+B.xp+" XP","loot")}else if(P==="attack"){let B=S.skill??0,D=f[N];if(!D?.hp||v.area){p(v),v.selected=null;return}v.selected=D.id;let Z=B===1?4.2:B===5?5:om;if(Ht(v,D)>Z||Wn(v)||Xn(v)!==Xn(D)){!v.path.length||s>=v.planAt&&Ht(v.path.at(-1),D)>.85?E(v,S,D):v.task=S;return}if(v.path=[],v.dir=null,v.task=S,!y(v,B)||v.action>0)return;p(v),v.yaw=ko(v,D),w(v,B);let nt=Ti(v,B,n),J=Zi(v,B,n);if(B)if(_(v,"cast",.62),l(v,"","pulse"),B===1)for(let ct of f)v.running&&!A(v,ct)||Ht(v,ct)<4.4&&Xn(v)===Xn(ct)&&m(v,ct,J,nt);else m(v,D,J,nt);else{_(v,"attack",.495);let ct=Ao(v);wi[ct]?v.pendingHit={id:D.id,mode:ct,damage:J,element:nt}:m(v,D,J,nt),D.hp&&!v.running&&ts(nt,D.element)&&(v.auto=D.id)}}}function y(v,S){return v.cd[S]<=.01&&v.energy>=n.skills[S].cost}function w(v,S){v.cd[S]=n.skills[S].cooldown,v.energy-=n.skills[S].cost}function x(v,S,P=!1){if(v.action>0||(P?!Ls.includes(S)||!v.stock[S]||v.itemCD[S]>0:![2,3,4].includes(S)||!y(v,S)))return!1;let N=P?n.items[S].value:Zi(v,S,n);if(S===2||S===17){if(v.hp>=Ln(v.lv))return!1;let B=Math.min(Ln(v.lv)-v.hp,N);v.hp+=B,l(v,"+"+Math.ceil(B),"heal")}else if(S===3||S===18){if(v.energy>=Pn(v.lv))return!1;let B=Math.min(Pn(v.lv)-v.energy,N);v.energy+=B,l(v,"+"+Math.ceil(B)+" SP","heal")}else if(S===4){if(v.wardTime>0)return!1;v.ward=N,v.wardTime=30}else{if(v.boostTime>0)return!1;v.boost=N,v.boostTime=60}return P?(v.stock[S]--,v.itemCD[S]=n.items[S].cooldown):(w(v,S),_(v,"cast",.57)),!0}function A(v,S){return v.config.all||v.config.targets.includes(S.type)||v.config.counter&&S.id===v.retaliate&&S.target===v.id}function C(v){let S=v.config;for(let J of Fo){let{id:ct,at:V}=S.recovery[J],k=J.startsWith("hp")?v.hp/Ln(v.lv):v.energy/Pn(v.lv);if(ct!==null&&k*100<=V&&x(v,ct,J.endsWith("Item")))return}if(S.pickup){if(v.task?.cmd==="pickup"){if(o.available(o.piles.get(v.task.id),v))return M(v,v.task);p(v)}let J=o.nearest(v);if(J)return M(v,{cmd:"pickup",id:J.id})}let P=Ti(v,0,n),N=(J,ct)=>ts(n.skills[ct].element??P,J.element)>0,B=J=>J?.hp&&A(v,J)&&(S.mode!==1&&N(J,0)||S.mode!==0&&S.active.some(ct=>ct!==null&&N(J,ct))),D=f[v.retaliate],Z=S.counter&&D?.target===v.id&&B(D)?D:f[v.selected];if(!B(Z)){if(s<v.searchAt)return;if(Z=rm(v,f.filter(B)),!Z){v.searchAt=s+.5,p(v),v.selected=null;return}}Z.id!==v.selected&&(p(v),v.selected=Z.id);for(let J of["buff","item"]){if(J==="buff"?v.wardTime>0:v.boostTime>0)continue;let ct=Cu(v,J,V=>x(v,V,J==="item"));if(ct){v.cursor[J]=(ct.index+1)%10;return}}let nt=S.mode!==0&&Cu(v,"active",J=>y(v,J)&&N(Z,J));if(!nt&&(S.mode===1||!N(Z,0))){v.path=[];return}M(v,{cmd:"attack",id:Z.id,skill:nt?nt.id:0}),nt&&v.cd[nt.id]>0&&(v.cursor.active=(nt.index+1)%10)}function b(v,S){let P=t(),N=S.channel??"area";if(typeof S.text!="string"||!["world","area","party","guild"].includes(N))return;let B=["party","guild"].includes(N),D=B?v[N]:void 0;if(B&&!D)return;let Z=S.text.replace(/[\u0000-\u001f]/g," ").trim().slice(0,100);if(Z){if(N==="world"){if(P<v.worldUntil)return l(v,"\u0E41\u0E0A\u0E17\u0E42\u0E25\u0E01\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.ceil((v.worldUntil-P)/1e3)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35");v.worldUntil=P+3e5}else if(P-(v.chatAt??-1/0)<850)return;v.chatAt=P,u.push({id:v.id,kind:"chat",channel:N,area:v.area,group:D,name:v.name,text:Z})}}function T(v,S){if(!v||!S)return;if(S.cmd==="tablet"){v.tablet=S.open===!0;return}let{cmd:P,id:N}=S;if(P==="say")return b(v,S);if(P==="config"&&S.config&&typeof S.config=="object"){v.config=Oo(S.config,n),v.running&&(p(v),v.selected=null,v.searchAt=0,v.config.mode===1&&!v.config.active.some(B=>B!==null)&&(v.running=!1,l(v,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19")));return}if(P==="tent"&&Number.isInteger(N)&&Ds[N]&&(v.tent=N),P==="withdraw"&&[12,13,...Ls].includes(N)&&v.vault[N]){let B=v.vault[N];N===12?v.stone+=B:N===13?v.cores+=B:v.stock[N]+=B,delete v.vault[N],l(v,"\u0E16\u0E2D\u0E19 "+n.items[N].name+" \xD7 "+B,"loot")}if(!v.dead){if(P==="auto"&&typeof S.on=="boolean"){if(v.area&&S.on)return l(v,"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07");if(S.on&&v.config.mode===1&&!v.config.active.some(B=>B!==null))return l(v,"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 Active Skills \u0E01\u0E48\u0E2D\u0E19");p(v),v.running=S.on,v.selected=null,v.searchAt=0;return}if(P==="pickup"&&Number.isSafeInteger(N)&&!v.area)return v.running=!1,v.selected=null,p(v),M(v,{cmd:P,id:N});if(["go","move","sit","home","attack","collect","lab","job"].includes(P)&&(v.running=!1,v.selected=null),v.area&&["attack","collect","lab"].includes(P))return l(v,"\u0E01\u0E25\u0E31\u0E1A\u0E1C\u0E48\u0E32\u0E19\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E17\u0E34\u0E28\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E48\u0E2D\u0E19");if(P==="use"||P==="heal"){x(v,P==="heal"?2:N,S.item===!0)||l(v,"\u0E22\u0E31\u0E07\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2022 \u0E15\u0E23\u0E27\u0E08\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E25\u0E30\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C");return}if(P==="job"&&(N===0||N===1)&&N!==v.job){p(v),v.job=N,N&&!v.issued&&(v.owned.push(14,15,16),v.issued=!0),v.gear=v.gear.filter(B=>Yi(B,N));for(let B of N?[v.owned.includes(15)?15:14,16]:[5,6])v.owned.includes(B)&&v.gear.push(B);v.gear.sort((B,D)=>B-D)}if(P==="discard"&&S.confirm===!0&&Number.isInteger(N)&&(N===12&&v.stone?v.stone--:N===13&&v.cores?v.cores--:Ls.includes(N)&&v.stock[N]?v.stock[N]--:v.owned.includes(N)&&Yi(N,v.job)&&(v.gear=v.gear.filter(B=>B!==N),v.owned=v.owned.filter(B=>B!==N))),P==="gear"&&Yi(N,v.job)&&Number.isInteger(N)&&v.owned.includes(N)&&typeof S.equip=="boolean"){let B=n.items[N].slot;v.gear=v.gear.filter(D=>n.items[D].slot!==B),S.equip&&v.gear.push(N),v.gear.sort((D,Z)=>D-Z)}if(P==="claim"&&(N===1||N===2)){let B=n.quests[N];if(v[B.field]<B.goal)return;v[B.field]-=B.goal,v.cleared[N]++,d(v,B.xp),N===2&&!v.owned.includes(11)&&(v.owned.push(11),l(v,"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01 Aether Ring","loot"))}if(P==="look"){for(let B of cm)Number.isInteger(S[B])&&S[B]>=0&&S[B]<am[B]&&(v[B]=S[B]);Vo(S.name)&&(v.name=S.name)}if(P==="up"&&Number.isInteger(N)&&N>=0&&N<n.skills.length&&v.sp>0&&v.ranks[N]<n.skills[N].max_rank&&(v.ranks[N]++,v.sp--,l(v,n.skills[N].name+" Lv. "+v.ranks[N],"loot")),P==="sit"){let B=!v.sit;p(v),v.sit=B,B&&(v.action=0)}if(P==="move"&&Number.isFinite(S.x)&&Number.isFinite(S.z)){p(v);let B=Math.hypot(S.x,S.z);B>.02&&(v.action=0),B>.02&&(v.dir={x:S.x/B,z:S.z/B,run:!!S.run}),v.moveTTL=.55}if(P==="go"&&Number.isFinite(S.x)&&Number.isFinite(S.z)&&(p(v),v.action=0,v.path=To(v,S)),P==="home"&&(p(v),v.action=0,v.path=To(v,v.area?fn[1]:{x:0,z:0})),P==="attack"||P==="lab"||P==="collect"){if(P==="collect"&&v.mining===N||N!=null&&(!Number.isInteger(N)||N<0||N>=(P==="collect"?c.length:f.length)))return;let B=[1,5].includes(S.skill)?S.skill:0;if(P==="attack"){if(v.energy<n.skills[B].cost)return l(v,"SP \u0E44\u0E21\u0E48\u0E1E\u0E2D");let D=f[N]??rm(v,f);if(!D?.hp)return l(v,"\u0E23\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");p(v),M(v,{cmd:P,id:D.id,skill:B})}else p(v),M(v,{cmd:P,id:N})}}}function R(v){if(i=Eu(t()),s+=v,o.step(v),!e)for(let S of c)S.time=Math.max(0,S.time-v);for(let S of r.values()){if(S.dead){S.dead=Math.max(0,S.dead-v),S.dead||Object.assign(S,{x:0,z:0,yaw:.22,hp:Ln(S.lv),pose:"idle",hit:0,action:0});continue}S.cd=S.cd.map(Z=>Math.max(0,Z-v));for(let Z of Ls)S.itemCD[Z]&&(S.itemCD[Z]=Math.max(0,S.itemCD[Z]-v));S.wardTime=Math.max(0,S.wardTime-v),S.boostTime=Math.max(0,S.boostTime-v),S.wardTime||(S.ward=0),S.boostTime||(S.boost=0),S.energy=Math.min(Pn(S.lv),S.energy+v*(S.sit?6:Wn(S)?3:1.2)),S.selected!==null&&!f[S.selected]?.hp&&(S.selected=null),S.hit=Math.max(0,S.hit-v);let P=S.pendingHit;if(P){if(!S.action||S.pose!=="attack"||Ao(S)!==P.mode)S.pendingHit=null;else if(S.time-S.action+v>=S.time*wi[P.mode]){S.pendingHit=null;let Z=f[P.id];Z.hp&&Ht(S,Z)<=om&&Xn(S)===Xn(Z)&&m(S,Z,P.damage,P.element)}}if(S.action=S.action<=v+1e-8?0:S.action-v,S.mining!==null){let Z=c[S.mining];Z.time||S.area||Ht(S,Z)>1.8?p(S):S.action||(S.mining=null,Z.time=18,g(S,Z.item,1,!1),d(S,12))}if(S.moveTTL-=v,S.moveTTL<=0&&(S.dir=null),(S.sit||Wn(S))&&(S.hp=Math.min(Ln(S.lv),S.hp+v*(S.sit?8:2))),S.action>0||(S.running?C(S):S.task&&(S.task.cmd==="attack"||S.task.cmd==="pickup"||!S.path.length||Ht(S,S.path.at(-1))<1.31)?M(S,S.task):S.auto!=null&&M(S,{cmd:"attack",id:S.auto}),S.action>0))continue;let N=S.path[0],B=S.dir,D=!!N||B?.run;if(S.pose=S.sit?"sit":"idle",N||B){let Z=N?ko(S,N):Math.atan2(B.x,B.z),nt=v*1.3*(D?4.72:2.54)*(100+qi(S,"speed",n))/105;if(S.yaw=Z,N&&Ht(S,N)<=nt)S.x=N.x,S.z=N.z,S.path.shift();else{let J=N&&Ht(S,N);pu(S,Math.sin(Z)*nt,Math.cos(Z)*nt),N&&Ht(S,N)>=J-1e-6&&(S.path=To(S,S.path.at(-1)))}!S.running&&!S.task&&Ht(S,fn[S.area])<1.32&&(p(S),S.running=!1,S.selected=null,S.area=1-S.area,S.x=0,S.z=S.area?81:23,l(S,n.maps[S.area].name)),S.walk+=v,S.pose=D?"run":"walk"}}for(let S of f){if(S.dead){if(S.dead=Math.max(0,S.dead-v),!S.dead){let{x:J,z:ct}=du(a[S.id],n.monsters[S.type].zone,f,c,S);Object.assign(S,{x:J,z:ct,homeX:J,homeZ:ct,hp:S.max,hit:0,target:null,walking:!1,roam:null,pause:1})}continue}S.cool=Math.max(0,S.cool-v),S.hit=Math.max(0,S.hit-v);let P=r.get(S.target),N={x:S.homeX,z:S.homeZ},B=n.monsters[S.type];if((!P||!(J=>!J.area&&!J.dead&&!Wn(J)&&Xn(J)===B.zone&&Ht(J,N)<8.5)(P))&&(P=null,S.target=null),S.walking=!1,P)S.roam=null;else{if(e)continue;if(S.pause-=v,!S.roam&&S.pause<=0){let J=zo(0,Math.PI*2),ct=zo(1,3.3),V={x:N.x+Math.sin(J)*ct,z:N.z+Math.cos(J)*ct};!Wn(V)&&Xn(V)===B.zone&&un(V.x,V.z)?S.roam=V:S.pause=.7}if(!S.roam)continue}let Z=P??S.roam,nt=Ht(S,Z);if(nt>(P?1.41:.14)){S.yaw=ko(S,Z);let J=Math.min(nt,v*(P?1.09+B.zone*.19+S.elite*.31:.72+.07*(S.species%4))),ct=S.x,V=S.z;pu(S,Math.sin(S.yaw)*J,Math.cos(S.yaw)*J),(Wn(S)||Xn(S)!==B.zone)&&(S.x=ct,S.z=V),S.walking=Ht(S,Z)<nt-1e-4,S.walking||(S.roam=null,S.pause=1)}else if(!P)S.roam=null,S.pause=zo(1,4);else if(S.cool<=0){S.cool=1.61,S.yaw=ko(S,P);let J=Math.round(B.attack*Hp(B,i))+4-qi(P,"def",n)-P.ward,ct=Ru(Math.max(1,J),S.element,Ti(P,0,n));if(!ct){l(P,"\u0E44\u0E23\u0E49\u0E1C\u0E25","immune");continue}P.hp=Math.max(0,P.hp-ct),P.hit=.245,P.retaliate=S.id,l(P,"\u2212"+ct,"hurt"),P.hp<=0&&(p(P),P.dead=3,P.selected=null,P.pendingHit=null,P.pose="death")}}}function U(){return{sky:i,ground:o.snapshot(),players:[...r.values()].map(b2),enemies:f.map(({contributors:v,homeX:S,homeZ:P,pause:N,roam:B,...D})=>D),nodes:c,events:u.splice(0)}}return{add:h,players:r,enemies:f,nodes:c,events:u,step:R,input:T,snapshot:U}}function*S2(n,t=Ct,e=Date.now()){if(!n.offlineSince||!n.config?.idle)return;let i=Math.min(21600,Math.max(0,Math.floor((e-n.offlineSince)/1e3))),s=n.offlineSince;if(n.offlineSince=0,!i)return;let r=Nu(t,()=>s,!0),o=r.add("idle",n);r.input(o,{cmd:"auto",on:!0});let a=o.kills,c=0,f=0;for(let u=0;o.running&&u<i*4;u++){u%480===479&&(yield),s+=250,r.step(.25);for(let h of r.events)h.kind==="xp"&&(c+=parseInt(h.text)),h.kind==="skillxp"&&(f+=parseInt(h.text));r.events.length=0}return Object.assign(n,Uu(o)),{seconds:i,kills:o.kills-a,xp:c,skill:f}}function hm(...n){let t=S2(...n),e;do e=t.next();while(!e.done);return e.value}var um=n=>"Offline Idle \u2022 "+Math.floor(n.seconds/60)+" \u0E19\u0E32\u0E17\u0E35 \u2022 "+n.kills+" \u0E15\u0E31\u0E27 \u2022 +"+n.xp+" EXP \u2022 +"+n.skill+" Skill EXP";var Pe=(n,t)=>{try{return JSON.parse(localStorage.getItem("reo."+n))??t}catch{return t}},Yn=(n,t)=>{try{localStorage.setItem("reo."+n,JSON.stringify(t))}catch{}};function fm(n){let t,e,i,s=Pe("guest",null),r=0,o=0,a=0,c="";try{s=sessionStorage.getItem("reo.tab")||s}catch{}let f=location.protocol==="file:"||location.search.includes("solo"),u,h={state:null,id:null,mode:"connecting",wallet:null,preview:null,send:d,tick:M,enter:l};function l(y){!h.preview||u||h.mode==="reconnecting"||(u=y,h.mode="entering",e?d({cmd:"join",look:u}):m())}function d(y){t?t.input(i,y):e?.readyState===1&&e.send(JSON.stringify(y))}function p(y){if(y.patch){let w=h.state;w.sky=y.sky,y.ground&&(w.ground=y.ground);for(let x of["players","enemies","nodes"])for(let A of y[x]){let C=w[x].findIndex(b=>b.id===A.id);C<0?w[x].push(A):w[x][C]=A}w.players=w.players.filter(x=>y.online.includes(x.id))}else h.state=y;for(let w of y.events)n(w)}function _(){if(!t)return;let y=Uu(i),w=JSON.stringify(y);c!==w&&Yn("solo",y),c=w}function g(){e=null,h.mode="solo",h.preview=lm(Pe("solo",{}))}function m(){t=Nu(),h.id="solo";let y=Pe("solo",{}),w=hm(y);h.wallet=i=t.add(h.id,y),t.input(i,{...u,cmd:"look"}),_(),h.mode="solo",p(t.snapshot()),w&&t.events.push({id:i.id,kind:"loot",x:0,z:0,text:um(w)}),addEventListener("pagehide",()=>{i.config.idle&&(i.offlineSince=Date.now()),_()}),addEventListener("pageshow",()=>{i.offlineSince=0})}function E(){e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/world"),e.onopen=()=>d(h.id||u?{cmd:"join",token:s,look:u}:{cmd:"fitting",token:s}),e.onmessage=({data:y})=>{let w=JSON.parse(y);if(w.preview)h.preview=w.preview,h.mode="online",r=0;else if(w.id){u=void 0,op(w.catalog),h.wallet=w.wallet,h.id=w.id,h.mode="online",(!s||!Pe("guest",null)||s===w.token&&Pe("guest",null)===s)&&Yn("guest",w.token);try{sessionStorage.setItem("reo.tab",w.token)}catch{}s=w.token,r=0}else p(w)},e.onclose=()=>{if(!h.preview&&!h.id&&++r>=2){g();return}h.mode="reconnecting",o=performance.now()+1500}}function M(y){if(t){for(a+=y;a>=1/60;)t.step(1/60),a-=1/60;p(t.snapshot()),_()}else o&&performance.now()>o&&(o=0,E())}return f?g():E(),h}function dm(n){let t='<svg xmlns="http://www.w3.org/2000/svg" width="38" height="40" viewBox="0 0 38 40"><g stroke-linecap="round" stroke-linejoin="round" stroke="#392f52" stroke-width="1.85" fill="#fffdf2">'+n+"</g></svg>";return'url("data:image/svg+xml,'+encodeURIComponent(t)+'") 7 3, pointer'}var w2=["M13 32C9 28 1 19 4 16Q6 13 12 20L4 6C2 1 8 0 10 4L17 15Q17 10 22 12L24 15Q26 11 30 15L32 18Q36 17 36 23Q35 30 29 34Z","M11 31 3 22Q0 16 5 16L10 20 5 7Q4 2 9 3Q11 3 15 14L14 6Q15 1 19 4L21 15 23 8Q26 4 29 9L28 17Q32 11 35 15L33 25 28 33Z","M12 32 5 24Q0 17 6 15L8 11Q11 6 16 10Q19 5 24 10Q31 8 32 15Q37 17 34 24L28 33Z"],Fu=w2.map(n=>dm('<path d="'+n+'"/><path fill="none" stroke="#9289af" d="m16 21 3 5m2-7 3 5m2-7 3 5"/><rect x="11" y="30" width="20" height="7" rx="3.5" fill="#ffc376"/>')),T2=dm('<path d="M5 2 15 6 30 24 23 29 7 12Z" fill="#9bedff"/><path d="m10 8 14 15" stroke="white"/><path fill="#9369be" d="m24 27 4-3 8 10-4 3Z"/><path fill="#ffca6d" d="m17 28 13-12 4 4-14 12Z"/><circle cx="26" cy="24" r="3" fill="#f07e6b"/>');function pm(n){document.documentElement.style.setProperty("--hand",Fu[0]);let t="";return(e,i)=>{let s=e==="loot"?Fu[[0,1,2,1][Math.floor(i/155)%4]]:e==="enemy"?T2:e==="rotate"?"grabbing":Fu[0];t!==s&&(n.style.cursor=t=s)}}var mm=new Path2D("M0 -1.14 L.34 -.38 1.1 -.33 .55 .19 .69 .94 0 .59 -.69 .94 -.55 .19 -1.1 -.33 -.34 -.38Z"),gm=new Path2D("M0 1.36 L-.96 -.96 0 -.58 .96 -.96Z"),A2=mu.map(n=>{let t=new Path2D;for(let[e,i]of n)t.lineTo(e,i);return t}),Ou=new Path2D;for(let n=-37;n<=37;n+=.25)Ou.lineTo(n,ye(n));var Lc=new Path2D(Ou);Lc.lineTo(37,29);Lc.lineTo(-37,29);Lc.closePath();function Dc(n,t,e,i=0,s=!1){let r=n.width,o=n.height,a=n.getContext("2d"),c=e.area?s?r/34:r/27:s?Math.min(r/76,o/88):r/27,f=s?0:e.x,u=s?e.area?88:-13:e.z,h=(d,p,_,g)=>{a.fillStyle=g,a.beginPath(),a.arc(d,p,_,0,Math.PI*2),a.fill()};if(a.setTransform(1,0,0,1,0,0),a.fillStyle="#383150",a.fillRect(0,0,r,o),a.save(),a.translate(r/2,o/2),a.scale(c,c),a.rotate(i),a.translate(-f,-u),e.area){a.fillStyle="#89afb1",a.fillRect(-14,75,28,26),a.fillStyle="#d4bdad",a.fillRect(-2,75,4,26),a.fillRect(-14,86,28,4);for(let[d,p]of wo)h(d,p,2.4,"#4a4266"),h(d,p,2,"#eb9a70")}else{a.save(),a.beginPath(),a.rect(Si.left,Si.top,Si.right-Si.left,Si.bottom-Si.top),a.clip(),a.fillStyle="#778294",a.fillRect(-36,-55,72,84),a.fillStyle="#76658c",a.fillRect(-36,-55,72,27),a.fillStyle="#689595",a.fill(Lc),a.fillStyle="#bdfbd331",a.fillRect(-10.4,-6,20.8,14),a.lineJoin="round",a.lineCap="round",a.strokeStyle="#d6c3b7",a.lineWidth=1.18;for(let d of A2)a.stroke(d);a.strokeStyle="#326481",a.lineWidth=2.85,a.stroke(Ou);for(let d of En)a.fillStyle="#edd6ac",a.fillRect(d-1.38,ye(d)-2.03,2.76,4.06);for(let[d,p,_]of bi)h(d,p,_*1.19,"#353d626e"),h(d-.18,p-.29,_*.86,"#acc6cc5e");if(h(he.x,he.z,1.71,"#fff8e7"),h(he.x,he.z,1.41,"#db7658"),a.fillStyle="white",a.fillRect(he.x-.94,he.z-.26,1.88,.52),a.fillRect(he.x-.26,he.z-.94,.52,1.88),a.restore(),s){a.font="600 2.48px Fredoka",a.textAlign="center",a.lineWidth=.69,a.strokeStyle="#4b435c",a.fillStyle="#fff5df";for(let[d,p]of[11,-8.2,-30].entries()){let _=Ct.zones[d].name;a.strokeText(_,-7,p),a.fillText(_,-7,p)}}for(let d of t.nodes)d.time||(a.save(),a.translate(d.x,d.z),a.rotate(.785),a.fillStyle="#314364",a.fillRect(-.62,-.62,1.24,1.24),a.fillStyle="#8bfaff",a.fillRect(-.44,-.44,.88,.88),a.restore());for(let d of t.enemies)d.hp&&(d.elite?(a.save(),a.translate(d.x,d.z),a.fillStyle="#ffc554",a.strokeStyle="#553451",a.lineWidth=.32,a.stroke(mm),a.fill(mm),a.restore()):(h(d.x,d.z,.538,"#fff3d9"),h(d.x,d.z,.414,"#d94354")))}let l=fn[e.area];if(h(l.x,l.z,1.35,"#49326c"),h(l.x,l.z,.96,"#83fffd"),s){a.font="600 1.55px Fredoka",a.textAlign="center",a.lineWidth=.37,a.strokeStyle="#302847",a.fillStyle="#e4ffff";let d="\u2726 "+Ct.maps[1-e.area].name;a.strokeText(d,0,l.z-1.7),a.fillText(d,0,l.z-1.7)}for(let d of t.players)e.area===d.area&&e.id!==d.id&&h(d.x,d.z,.58,"white");a.translate(e.x,e.z),a.rotate(-e.yaw),a.strokeStyle="white",a.lineWidth=.35,a.fillStyle="#272644",a.stroke(gm),a.fill(gm),a.restore()}function es(n){let t=$n[n];return t?`<span class="elementTag" style="--element:${t.color}">${t.name}</span>`:""}var E2=["orbit-shell","halo-relay","echo-visor","thermal-collar","pioneer-vest","pulse-reader","prism-cell","drift-cargo","trek-boots","link-gloves","field-band","aether-ring","rare-earth-stone","elite-core","shard-knife","dusk-saber","orbit-guard"],C2=["1.25% 2%","49.75% 2%","98.2% 2%",".75% 99.4%","49.25% 98.65%","99.65% 97.7%"];function xm(n){return`<span class="fieldIcon gear-art" style="background-position:${C2[n]}"></span>`}function Uc(n){return n>=3?xm(n):`<img class="tablet-icon" src="public/tablet-${["star-punch","nova-pulse","regen"][n]}.png" alt="" draggable="false">`}function Ur(n){return n>=17?xm(n-17):`<img class="gear-art" src="./public/item-${E2[n]}.png" alt="" draggable="false">`}function Nr(n){let t=n?"r":"l";return`<svg viewBox="0 0 250 480" style="overflow:visible" class="grip ${n?"east":"west"}" aria-hidden="true">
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
  </svg>`}var Fe=n=>document.getElementById(n),R2=["1234567890","QWERTYUIOP[","ASDFGHJKL;'"],I2=n=>({"[":"BracketLeft",";":"Semicolon","'":"Quote"})[n]??(/\d/.test(n)?"Digit":"Key")+n,Fr=n=>n>=17?Ur(n):Uc(n),Or=n=>(n>=17?Ct.items:Ct.skills)[n].name;function vm(n,t,e){let i=Pe("bindings",{1:1,2:2,3:0,4:5,5:3,6:4,7:17,8:18,9:19}),s=Pe("rows",1),r=Fe("keys"),o=Fe("assign"),a=new Map;function c(d){let p=i[d],_=n();return p==null||!_?!1:(p>=17||["hp","sp","buff"].includes(Ct.skills[p].role)?t({cmd:"use",id:p,item:p>=17}):t({cmd:"attack",id:_.selected??void 0,skill:p}),!0)}function f(d){o.hidden=!1,o.replaceChildren();let p=document.createElement("strong");p.textContent="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07 \u2022 "+d,o.append(p);for(let _ of[...Ct.skills.map(g=>g.id),...Ls,null]){let g=document.createElement("button");_!==null&&(g.innerHTML=Fr(_)),g.append(_===null?"\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07":Or(_)),g.onclick=()=>{i[d]=_,Yn("bindings",i),o.hidden=!0,u()},o.append(g)}}function u(){r.replaceChildren(),a.clear();for(let p of R2.slice(0,s).reverse())for(let _ of p){let g=i[_],m=document.createElement("button");m.className="slot",m.dataset.key=_,m.title=g==null?"\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 "+_:Or(g)+" \u2022 "+_+" \u2022 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19",m.setAttribute("aria-label",m.title),m.innerHTML="<kbd>"+_+"</kbd>"+(g==null?"\uFF0B":Fr(g))+'<span class="cool"></span><small></small>',m.onclick=()=>{c(_)||f(_)},m.oncontextmenu=E=>{E.preventDefault(),f(_)},a.set(I2(_),m),r.append(m)}let d=document.createElement("button");d.id="rows",d.innerHTML="TAB<br>"+(s===3?"ALL":s+"/3"),d.onclick=()=>{s=s%3+1,Yn("rows",s),u()},r.append(d),document.documentElement.style.setProperty("--rows",s)}u(),addEventListener("pointerdown",d=>{o.contains(d.target)||(o.hidden=!0)}),Fe("autoPrefs").onclick=e,Fe("auto").onclick=()=>t({cmd:"auto",on:!n().running});function h(d){Fe("auto").setAttribute("aria-pressed",d.running);for(let p of a.values()){let _=i[p.dataset.key];if(_==null)continue;let g=_>=17?d.itemCD[_]:d.cd[_],m=g>.02?String(Math.ceil(g)):"",E=p.querySelector(".cool");E.textContent!==m&&(E.textContent=m),p.classList.toggle("empty",_>=17?!d.stock[_]:d.energy<Ct.skills[_].cost),_>=17&&(p.lastElementChild.textContent=d.stock[_])}}function l(d){let p=a.get(d.code);return!p||i[p.dataset.key]==null?!1:(d.repeat||p.click(),!0)}return{update:h,press:l}}var _m={world:"\u0E42\u0E25\u0E01",area:"\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48",party:"\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49",guild:"\u0E01\u0E34\u0E25",log:"\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19"},Nc={announcement:"\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28",system:"\u0E23\u0E30\u0E1A\u0E1A",gm:"GM"};function ym(n,t,e){let i=[],s=Fe("messages"),r=Fe("chatBox"),o=Fe("message"),a="area",c="";function f(){s.replaceChildren();for(let d of i){if(!Nc[d.channel]&&d.channel!==a||d.channel==="area"&&d.area!==t()?.area)continue;let p=document.createElement("div"),_=document.createElement("b");_.textContent=Nc[d.channel]??d.name??"",p.append(_,(_.textContent?"  ":"")+d.text),p.className=d.channel,s.append(p)}s.childElementCount||(s.textContent=a==="log"?"EXP \u0E41\u0E25\u0E30\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E17\u0E35\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E30\u0E41\u0E2A\u0E14\u0E07\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48":n.mode==="solo"?"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21"),s.scrollTop=s.scrollHeight}function u(){let d=t();if(!d)return;let p=Object.keys(_m).filter(_=>!["party","guild"].includes(_)||d[_]);p.includes(a)||(a="area"),Fe("channels").replaceChildren();for(let _ of p){let g=document.createElement("button");g.textContent=_m[_],g.dataset.channel=_,g.setAttribute("aria-pressed",_===a),g.onclick=()=>{a=_,u(),a!=="log"&&o.focus()},Fe("channels").append(g)}Fe("sendChat").hidden=a==="log",f(),h()}function h(){if(r.hidden||!t())return;let d=t(),p=[d.party,d.guild,d.area].join(":");if(c!==p){c=p,u();return}let _=a==="world"?Math.max(0,Math.ceil((d.worldUntil-Date.now())/1e3)):0;o.disabled=Fe("sendChat").lastElementChild.disabled=!!_,o.placeholder=_?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 "+Math.floor(_/60)+":"+String(_%60).padStart(2,"0"):a==="world"?"\u0E15\u0E30\u0E42\u0E01\u0E19\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01 \u2022 \u0E17\u0E38\u0E01 5 \u0E19\u0E32\u0E17\u0E35":"\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u2026"}Fe("chat").onclick=()=>{r.hidden=!r.hidden,Fe("chat").setAttribute("aria-expanded",!r.hidden),Fe("chat").classList.remove("unread"),r.hidden?o.blur():(dispatchEvent(new Event("stopmovement")),u(),a!=="log"&&o.focus())},o.onkeydown=d=>{d.key==="Escape"&&Fe("chat").click(),d.stopPropagation()},Fe("sendChat").onsubmit=d=>{d.preventDefault();let p=o.value.trim();p&&n.send({cmd:"say",channel:a,text:p}),o.value=""};function l(d){d.kind!=="chat"&&(d={channel:d.kind==="info"?"system":"log",text:d.text}),i.push(d),i.length>240&&i.shift(),r.hidden&&d.channel!=="log"&&Fe("chat").classList.add("unread"),Nc[d.channel]&&d.kind==="chat"&&e(Nc[d.channel]+" \u2022 "+d.text),r.hidden||f()}return{line:l,update:h}}var Fc=n=>document.getElementById(n),Br=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Oc=(n,t,e)=>`<button class="toggle" data-toggle="${n}" aria-pressed="${e}">${t}<b>${e?"ON":"OFF"}</b></button>`,P2=(n,t)=>`<button class="pick" data-pick="${n}">${t==null?"\uFF0B \u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19":Fr(t)+Br(Or(t))}</button>`;function Mm(n,t,e,i,s){let r=n?["\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C","\u0E02\u0E2D\u0E07\u0E15\u0E01\u0E41\u0E15\u0E48\u0E07","\u0E2D\u0E31\u0E1B\u0E40\u0E01\u0E23\u0E14"]:["Basic Setup","Monster Target","Recovery","VIP"],o=n?"My Tent":"Auto Setting",a=Oo(e().config);i("tablet",o,`
    ${Nr(!1)}${Nr(!0)}
    <div class="case"><div class="screen app">
      <header><h2>${be(n?"sit":"settings")}${o}</h2>
      <nav>${r.map((w,x)=>`<button data-page="${x}">${w}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${be("close")}</button></header>
      <section id="appPage"></section>
      <section id="register" hidden></section>
    </div></div>`),Fc("panel").dataset.theme=Pe("tabletTheme",0),Fc("sleep").onclick=s,t.send({cmd:"tablet",open:!0});let c=0,f=e().tent,u=Fc("appPage"),h=Fc("register"),l=()=>{t.send({cmd:"config",config:a}),M()};function d(w){let[x,A]=w.split("-"),C=Cc(x);h.hidden=!1,h.innerHTML=`<div><div class="row"><h3>\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19</h3><button aria-label="\u0E1B\u0E34\u0E14">${be("close")}</button></div>
      ${C.map(b=>`<button class="pick" data-id="${b}">${Fr(b)}${Br(Or(b))}${b>=17?" \xD7 "+e().stock[b]:""}</button>`).join("")}
      <button class="sub" data-id="">\u0E25\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07</button></div>`,h.onclick=b=>{let T=b.target.closest("button");if(!T&&b.target!==h||(h.hidden=!0,!T?.hasAttribute("data-id")))return;let R=T.dataset.id===""?null:+T.dataset.id;A===void 0?a.recovery[x].id=R:a[x][+A]=R,l()}}function p(){return c?`<div class="preview"><h3>${r[c]}</h3><p>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 \u2022 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</p>
      <div class="row">${(c===1?["\u0E42\u0E04\u0E21\u0E44\u0E1F","\u0E1E\u0E23\u0E21","\u0E18\u0E07\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E35\u0E21"]:["\u0E40\u0E15\u0E35\u0E22\u0E07\u0E1E\u0E31\u0E01","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1C\u0E25\u0E34\u0E15 SP","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07"]).map(w=>'<button disabled class="sub">'+w+"</button>").join("")}</div></div>`:`<div class="preview"><div class="tentView" style="--fabric:${f?Ds[f]:"#ffe3be"}">${be("sit")}</div>
      <h3>\u0E2A\u0E35\u0E1C\u0E49\u0E32\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C</h3><p>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2A\u0E35\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <div class="colors">${Ds.map((w,x)=>`<button data-color="${x}" aria-label="\u0E2A\u0E35\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C ${x+1}" style="background:${x?w:"#ffe3be"}" aria-pressed="${f===x}"></button>`).join("")}</div></div>`}function _(){let w=(x,A)=>`<section><h3>${A}</h3><div class="registerRow">${a[x].map((C,b)=>`<button class="slot" data-pick="${x}-${b}" title="${C===null?A+" "+(b+1):Br(Or(C))}"><kbd>${b+1}</kbd>${C===null?"\uFF0B":Fr(C)}</button>`).join("")}</div></section>`;return`<div class="row"><h3>\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E01\u0E32\u0E23\u0E15\u0E48\u0E2D\u0E2A\u0E39\u0E49</h3><button class="main" id="mode">${Vp[a.mode]} \u21BB</button></div>
    ${Oc("pickup","\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34",a.pickup)}
    ${w("active","Active Skills")}${w("buff","Buff Skills")}${w("item","Item Buff")}
    <p>\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19 \u2022 \u0E27\u0E19\u0E08\u0E32\u0E01\u0E0B\u0E49\u0E32\u0E22\u0E44\u0E1B\u0E02\u0E27\u0E32 \u0E02\u0E49\u0E32\u0E21\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E15\u0E34\u0E14\u0E04\u0E39\u0E25\u0E14\u0E32\u0E27\u0E19\u0E4C \u0E41\u0E25\u0E30\u0E15\u0E48\u0E2D\u0E1A\u0E31\u0E1F\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32</p>`}function g(){let w=new Set(t.state.enemies.map(A=>A.type)),x=e().area?[]:Ct.monsters.filter(A=>w.has(A.id));return`<div class="choices">${["\u0E2A\u0E39\u0E49\u0E21\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E43\u0E19\u0E41\u0E21\u0E1E","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E21\u0E2D\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E39\u0E49"].map((A,C)=>`<button data-all="${1-C}" aria-pressed="${a.all===!C}">${A}</button>`).join("")}</div>
      ${Oc("counter","\u0E2A\u0E39\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E42\u0E14\u0E19\u0E15\u0E35",a.counter)}
      <h3>${Br(Ct.maps[e().area].name)}</h3>
      <div class="mobList">${x.map(A=>`<button data-type="${A.id}" aria-pressed="${a.all||a.targets.includes(A.id)}"><span>${A.elite?"\u2605 ":""}${Br(A.name)} <small>Lv. ${A.level} ${A.nocturnal?"\u263E":"\u2600"}</small></span>${es(A.element)}</button>`).join("")||"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E21\u0E2D\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07"}</div>`}function m(){return Fo.map((w,x)=>{let{id:A,at:C}=a.recovery[w];return`${x%2?"":"<h3>"+(x?"SP":"HP")+"</h3>"}<div class="recover"><b>${x%2?"\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":"\u0E2A\u0E01\u0E34\u0E25"}</b>${P2(w,A)}
      <input type="range" data-at="${w}" min="1" max="100" value="${C}" aria-label="${w}"><output>\u2264 ${C}%</output></div>`}).join("")}function E(){let w=Object.entries(e().vault);return`${Oc("idle","Offline Idle",a.idle)}
      <p>\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22 \u0E04\u0E33\u0E19\u0E27\u0E13\u0E1C\u0E25 Auto \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 6 \u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21</p>
      ${Oc("storage","Auto storage",a.storage)}
      <p>\u0E2A\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E02\u0E49\u0E32\u0E04\u0E25\u0E31\u0E07 \u0E2B\u0E32\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E43\u0E2B\u0E49 Auto \u0E40\u0E14\u0E34\u0E19\u0E40\u0E01\u0E47\u0E1A \u0E43\u0E2B\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E43\u0E19 Basic Setup</p>
      <h3>\u0E04\u0E25\u0E31\u0E07\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25</h3><div class="mobList">${w.map(([x,A])=>`<button data-withdraw="${x}">\u0E16\u0E2D\u0E19 ${Br(Ct.items[x].name)} \xD7 ${A}</button>`).join("")||"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21"}</div>`}function M(){document.querySelectorAll("[data-page]").forEach(w=>w.setAttribute("aria-pressed",+w.dataset.page===c)),u.innerHTML=n?p():[_,g,m,E][c]()}for(let w of document.querySelectorAll("[data-page]"))w.onclick=()=>{c=+w.dataset.page,u.scrollTop=0,M()};u.onclick=w=>{let x=w.target.closest("button");if(!x)return;let A=x.dataset;if(A.color!==void 0){f=+A.color,t.send({cmd:"tent",id:f}),M();return}if(A.withdraw!==void 0){t.send({cmd:"withdraw",id:+A.withdraw}),x.disabled=!0;return}if(A.pick)return d(A.pick);if(A.toggle)a[A.toggle]=!a[A.toggle];else if(A.all!==void 0)a.all=!!+A.all;else if(A.type!==void 0){let C=+A.type;a.all?(a.all=!1,a.targets=[C]):a.targets.includes(C)?a.targets=a.targets.filter(b=>b!==C):a.targets.push(C)}else if(x.id==="mode")a.mode=(a.mode+1)%3;else return;l()},u.oninput=w=>{if(!w.target.dataset.at)return;let x=+w.target.value;a.recovery[w.target.dataset.at].at=x,w.target.nextElementSibling.textContent="\u2264 "+x+"%"},u.onchange=()=>t.send({cmd:"config",config:a}),M();let y=JSON.stringify(e().vault);return()=>{if(c!==3)return;let w=JSON.stringify(e().vault);w!==y&&(y=w,M())}}var en=n=>document.getElementById(n),Ei=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),L2=["\u0E42\u0E14\u0E21\u0E43\u0E2A\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E2D\u0E2D\u0E01\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E02\u0E15\u0E2A\u0E1B\u0E2D\u0E23\u0E4C","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07 Nova Pulse","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E2D\u0E38\u0E13\u0E2B\u0E20\u0E39\u0E21\u0E34\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E02\u0E49\u0E32\u0E21\u0E40\u0E02\u0E15\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E1A\u0E38\u0E41\u0E1C\u0E48\u0E19\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E49\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27\u0E25\u0E39\u0E01\u0E40\u0E23\u0E37\u0E2D \u0E0A\u0E48\u0E27\u0E22\u0E02\u0E22\u0E32\u0E22\u0E1E\u0E25\u0E31\u0E07 Nova Pulse","\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E1C\u0E25\u0E36\u0E01\u0E43\u0E2B\u0E49\u0E23\u0E30\u0E1A\u0E1A\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39 Regen","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E19\u0E31\u0E1A\u0E40\u0E02\u0E48\u0E32\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E44\u0E01\u0E25","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E43\u0E19\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E27\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1B\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E14\u0E38\u0E25\u0E01\u0E32\u0E23\u0E1F\u0E37\u0E49\u0E19\u0E1F\u0E39\u0E14\u0E49\u0E27\u0E22 Regen","\u0E2A\u0E48\u0E07 Elite Core \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 Quests \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19","\u0E40\u0E01\u0E47\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E25\u0E38\u0E48\u0E21\u0E1C\u0E25\u0E36\u0E01\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E19\u0E33\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E08\u0E32\u0E01\u0E01\u0E32\u0E23\u0E01\u0E33\u0E08\u0E31\u0E14 Elite \u0E43\u0E0A\u0E49\u0E2A\u0E48\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Dusk Saber \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E25\u0E31\u0E1A\u0E01\u0E31\u0E1A Shard Knife \u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 Mainhand-Gear","\u0E2A\u0E27\u0E21\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E21\u0E35\u0E14\u0E2B\u0E23\u0E37\u0E2D\u0E14\u0E32\u0E1A\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07\u0E41\u0E1A\u0E1A"],D2=["\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E02\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","Gears","\u0E02\u0E22\u0E30","\u0E02\u0E2D\u0E07\u0E40\u0E04\u0E27\u0E2A"],bm=["\u0E0A\u0E37\u0E48\u0E2D","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E23\u0E32\u0E04\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E23\u0E4C"],U2=[120,230,170,80,140,180,135,75,125,115,190,950,20,450,340,550,290],N2=[1,2,2,1,1,2,2,1,2,1,2,4,1,3,2,3,2],Bu=n=>Ct.items[n].price??U2[n]??0,ku=n=>Ct.items[n].rarity??N2[n]??1,Sm=n=>n.slot?2:{usable:1,junk:3,quest:4}[n.category]??4;function wm(n,t,e){let i=null,s=!1,r,o=0,a=0,c="",f=0,u=m=>m>=17?n().stock[m]:m===12?n().stone:m===13?n().cores:Number(n().owned.includes(m)),h=m=>Ur(m);function l(){let m=n();en("mounts").innerHTML=$i.map((E,M)=>{let y=m.gear.find(C=>Ct.items[C].slot===E),w=y!==void 0,x=E+" \xB7 "+(w?Ct.items[y].name:"\u0E27\u0E48\u0E32\u0E07"),A=y??(m.job&&M===5?15:m.job&&M===6?16:M);return`<button class="mount ${w?"on":""}" data-slot="${M}" ${w?'data-item="'+y+'"':""} title="${Ei(x)}" aria-label="${Ei(x)}">${h(A)}</button>`}).join(""),document.querySelectorAll(".mount").forEach(E=>E.onclick=()=>{let M=+E.dataset.slot,y=E.dataset.item??m.owned.find(w=>Yi(w,m.job)&&Ct.items[w].slot===$i[M])??(m.job&&M===5?15:m.job&&M===6?16:M);d(Number(y))})}function d(m){Date.now()<o||(i=m,s=!1,_())}function p(){i=null,s=!1}function _(){let m=n(),E=en("pageContent"),M=i;if(M!==null){let y=Ct.items[M],w=m.gear.includes(M),x=u(M),A=m.gear.find(R=>Ct.items[R].slot===y.slot&&R!==M),C=!x&&y.slot&&M!==11,b=y.slot?Mc[y.stat]+" +"+y.value:"\xD7 "+x,T=M>=17?"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E":M>=14?"Vanguard":M===5||M===6?"Beginner":"\u0E17\u0E38\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E";E.innerHTML=`<button class="return" id="inventoryBack">${be("back")} \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32</button>
      <article class="item-info"><div class="item-figure" ${x?'data-item="'+M+'"':""}>${h(M)}</div>
      <div><small>${y.slot||(M>=17?"Consumable":"Quest item")} \xB7 ${T}</small><h3>${Ei(y.name)}</h3>
      <b>${b}</b> ${es(y.element)}<p>${Ei(y.description)}</p><small>${Bu(M)} Scandium \xB7 ${["","Common","Uncommon","Rare","Epic"][ku(M)]}</small></div></article>
      <p class="description">${Ei(L2[M]||y.description)}${A!==void 0?" \xB7 \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E08\u0E30\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48 "+Ei(Ct.items[A].name):""}</p>
      ${s?`<div role="alertdialog" aria-label="\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E17\u0E34\u0E49\u0E07" class="discard-box"><b>\u0E17\u0E34\u0E49\u0E07 ${Ei(y.name)} 1 \u0E0A\u0E34\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48</b>
      <p>\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E08\u0E30\u0E16\u0E39\u0E01\u0E25\u0E1A\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E41\u0E25\u0E30\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32 \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</p><div class="row"><button class="sub" id="keep">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button class="main hot" id="discard">\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E17\u0E34\u0E49\u0E07</button></div></div>`:`<div class="row info-actions">${x?'<button id="askDrop" class="sub">\u0E17\u0E34\u0E49\u0E07\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21</button>':""}
      <button class="main" id="equip" ${C?"disabled":""}>${x&&M>=17?"\u0E43\u0E0A\u0E49\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21":C?"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32":!x||!y.slot?"\u0E14\u0E39\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08":w?"\u0E16\u0E2D\u0E14\u0E2D\u0E2D\u0E01":"\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"}</button></div>`}`,en("inventoryBack").onclick=()=>{p(),_()},s?(en("keep").onclick=()=>{s=!1,_()},en("discard").onclick=()=>{t({cmd:"discard",id:M,confirm:!0}),p(),_()},en("keep").focus()):(en("askDrop")&&(en("askDrop").onclick=()=>{s=!0,_()}),en("equip").onclick=()=>x&&M>=17?t({cmd:"use",id:M,item:!0}):x&&y.slot?t({cmd:"gear",id:M,equip:!w}):e(2))}else{let y=(b,T)=>Ct.items[b].name.localeCompare(Ct.items[T].name),w=b=>Sm(Ct.items[b])*100+$i.indexOf(Ct.items[b].slot),x=[y,(b,T)=>w(b)-w(T),(b,T)=>Bu(T)-Bu(b),(b,T)=>ku(T)-ku(b)],A=[...m.owned.filter(b=>Yi(b,m.job)),12,13,17,18,19].filter(b=>{let T=Ct.items[b];return u(b)&&(!a||Sm(T)===a)&&(a!==2||!c||T.slot===c)}).sort((b,T)=>x[f](b,T)||y(b,T)),C=b=>{let T=Ct.items[b],R=m.gear.includes(b);return`<button class="stored ${R?"equipped":""}" data-item="${b}" data-gear="${b}" title="${Ei(T.name)}" aria-label="${Ei(T.name)}${R?" \u0E2A\u0E27\u0E21\u0E2D\u0E22\u0E39\u0E48":""}">${h(b)}${T.slot?"":"<b>\xD7 "+u(b)+"</b>"}</button>`};E.innerHTML=`<div class="filters">${D2.map((b,T)=>`<button data-filter="${T}" aria-pressed="${a===T}">${b}</button>`).join("")}</div>
        <div class="sortRow">${a===2?`<select id="gearSlot" aria-label="\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48"><option value="">\u0E17\u0E38\u0E01\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07</option>${$i.map(b=>`<option ${c===b?"selected":""}>${b}</option>`).join("")}</select>`:`<small>${A.length} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</small>`}
        <button id="sortBag">\u0E40\u0E23\u0E35\u0E22\u0E07\u0E15\u0E32\u0E21${bm[f]}</button></div>
        ${A.length?`<div class="pack">${A.map(C).join("")}</div>`:'<p class="emptyBag">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E17\u0E47\u0E21\u0E43\u0E19\u0E2B\u0E21\u0E27\u0E14\u0E19\u0E35\u0E49</p>'}
        <p>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \xB7 \u0E25\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E27\u0E21\u0E43\u0E2A\u0E48</p>`,E.querySelectorAll("[data-item]").forEach(b=>b.onclick=()=>d(+b.dataset.item)),E.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{a=+b.dataset.filter,c="",_()}),en("gearSlot")&&(en("gearSlot").onchange=b=>{c=b.target.value,_()}),en("sortBag").onclick=()=>{f=(f+1)%bm.length,_()}}en("readout").scrollTop=0}function g(){let m=en("body");r=null,a=0,c="";let E=en("readout");E.addEventListener("click",y=>{Date.now()<o&&y.stopImmediatePropagation()},!0),m.onpointerdown=y=>{if(r||y.button!==0||y.target.closest("select"))return;o=0;let w=y.target.closest("[data-item]"),x=E.contains(y.target);if(!x&&!w)return;let A=w&&!s&&u(+w.dataset.item)?+w.dataset.item:null;y.target.setPointerCapture(y.pointerId),r={x:y.clientX,y:y.clientY,id:A,from:!!w?.hasAttribute("data-slot"),pid:y.pointerId,scroll:x,top:E.scrollTop,el:w}};let M=y=>{if(!r||y.pointerId!==r.pid)return;let w=r;if(r=null,!w.ghost&&!w.panning||(o=Date.now()+210,w.panning)||(w.ghost.remove(),m.classList.remove("dragging"),m.querySelectorAll(".valid,.over").forEach(A=>A.classList.remove("valid","over")),y.type!=="pointerup"))return;let x=document.elementFromPoint(y.clientX,y.clientY);if(x?.closest(".bio")){let A=x.closest("[data-slot]")?.dataset.slot;Ct.items[w.id].slot&&(A===void 0||$i[A]===Ct.items[w.id].slot)&&t({cmd:"gear",id:w.id,equip:!0})}else w.from&&x?.closest("#readout")&&t({cmd:"gear",id:w.id,equip:!1})};m.onpointermove=y=>{if(!r||y.pointerId!==r.pid)return;if(!r.ghost){if(!r.panning&&Math.hypot(y.clientX-r.x,y.clientY-r.y)<8)return;if(r.scroll&&(r.panning||r.id===null||E.scrollHeight>E.clientHeight&&Math.abs(y.clientY-r.y)>Math.abs(y.clientX-r.x))){r.panning=!0,E.setPointerCapture(y.pointerId),E.scrollTop=r.top+r.y-y.clientY;return}if(r.id===null)return;r.el.setPointerCapture(y.pointerId);let x=r.ghost=document.createElement("div");x.className="held-item",x.innerHTML=h(r.id),m.append(x),m.classList.add("dragging"),m.querySelector('[data-slot="'+$i.indexOf(Ct.items[r.id].slot)+'"]')?.classList.add("valid")}let w=m.getBoundingClientRect();r.ghost.style.transform="translate("+(y.clientX-w.left-31)+"px,"+(y.clientY-w.top-31)+"px)"},m.onpointercancel=m.onpointerup=M,m.onlostpointercapture=y=>{y.buttons||M(y)}}return{render:_,reset:p,ring:l,bind:g}}var we=n=>document.getElementById(n),F2=["Inventory","Stats","Quests","Skills"],O2=["Inventory","Stats","Research log","Skills"],Tm=n=>`<img class="tablet-icon" src="public/tablet-${n}.png" alt="" draggable="false">`,Bc=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function B2(){let n=["wind","water","fire","earth","spirit","holy","dark","neutral"],t=n.map(i=>`<th scope="col"><span>${$n[i].name}</span></th>`).join(""),e=n.map(i=>{let s=n.map(r=>{let o=ts(i,r);return`<td data-factor="${o}">${o===1?"\u2013":o===.5?"\xBD":"\xD7"+o}</td>`});return`<tr><th scope="row">${es(i)}</th>${s.join("")}</tr>`});return`<table><thead><tr><th>\u0E42\u0E08\u0E21\u0E15\u0E35 \u2193</th>${t}</tr></thead><tbody>${e.join("")}</tbody></table>`}function Am({view:n,client:t,self:e,close:i,navigate:s}){let r=n.options,o=t.send,a=0,c,f=!1,u=wm(e,o,g),h=()=>{let w=e();we("career").textContent=Mr[w.job],we("owner").textContent=w.name,we("level").textContent="Lv. "+w.lv;for(let x of["scandium","yttrium"])we(x).textContent=(t.wallet?.[x]??0).toLocaleString("en-US");we("mana")&&(we("mana").textContent=Math.floor(w.energy)+" / "+Pn(w.lv)),we("life")&&(we("life").textContent=Math.ceil(w.hp)+" / "+Ln(w.lv))};function l(w){let x=e(),A=t.state.enemies.filter(T=>T.hp&&!!T.elite==(w===2)),C=x.lv+(w===2?3:0),b=T=>Math.max(0,T.level-C)*120+Math.hypot(T.x-x.x,T.z-x.z);return A.sort((T,R)=>b(T)-b(R))[0]}function d(){let w=e();we("pageContent").innerHTML=`<div class="taskList">${Ct.quests.map(x=>{let A=w[x.field],C=A>=x.goal,b=x.id&&!C?l(x.id):null,T=b?" \xB7 "+Bc(Ct.monsters[b.type].name)+" Lv. "+b.level:"";return`<div class="record"><div class="row"><b>${Bc(x.name)}</b><strong>+${x.xp} XP</strong></div>
       <p>${Bc(x.objective)} \xB7 ${Math.min(A,x.goal)} / ${x.goal}${T}</p>
       <div class="row"><div class="meter"><i style="width:${Math.min(A/x.goal,1)*100}%"></i></div>
       <button class="main ${C?"hot":""}" ${x.id===0?'id="navigate"':""} data-job="${x.id}">${x.id===0?C?"\u0E44\u0E1B\u0E2A\u0E48\u0E07\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19":"\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19":C?"\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25":b?x.id===2?"\u0E04\u0E49\u0E19\u0E2B\u0E32 Elite":"\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22":"\u0E23\u0E2D\u0E40\u0E01\u0E34\u0E14\u0E43\u0E2B\u0E21\u0E48"}</button></div></div>`}).join("")}</div><p>\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27 ${w.research} \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 \u0E2A\u0E48\u0E07 Elite Core \u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A Aether Ring</p>`,we("navigate").onclick=s;for(let x of[1,2])document.querySelector('[data-job="'+x+'"]').onclick=()=>{let A=e(),C=Ct.quests[x];if(A[C.field]>=C.goal)o({cmd:"claim",id:x});else{let b=l(x);if(!b){E();return}o({cmd:"attack",id:b.id}),i()}}}function p(){let w=e();we("pageContent").innerHTML=`<div class="row"><b>\u0E41\u0E15\u0E49\u0E21\u0E2A\u0E01\u0E34\u0E25\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</b><strong>${w.sp} \u0E41\u0E15\u0E49\u0E21</strong></div>
      <div class="taskList">${Ct.skills.map(x=>`<div class="line">
       <div class="ability ability${x.id}">${Uc(x.id)}</div><div><b>${Bc(x.name)} \xB7 Lv. ${w.ranks[x.id]} / ${x.max_rank}</b> ${x.id===0||x.role==="active"?es(Ti(w,x.id)):""}
        <p>${["\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E1E\u0E25\u0E31\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E1F\u0E37\u0E49\u0E19 HP","\u0E1F\u0E37\u0E49\u0E19 SP","DEF 30 \u0E27\u0E34 +","\u0E42\u0E08\u0E21\u0E15\u0E35\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25"][x.id]} ${Zi(w,x.id)} \xB7 ${x.cost} SP \xB7 ${x.cooldown} \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</p></div>
       <button class="main upgrade" ${w.sp<1||w.ranks[x.id]>=x.max_rank?"disabled":""}>${w.ranks[x.id]>=x.max_rank?"MAX":"+1"}</button></div>`).join("")}</div>
      <p>\u0E40\u0E21\u0E37\u0E48\u0E2D Base Level \u0E2B\u0E23\u0E37\u0E2D Skill Level \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A 1 \u0E41\u0E15\u0E49\u0E21 \u0E2D\u0E31\u0E1B\u0E2A\u0E01\u0E34\u0E25\u0E44\u0E14\u0E49\u0E08\u0E19\u0E16\u0E36\u0E07\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14</p>`,document.querySelectorAll(".upgrade").forEach((x,A)=>x.onclick=()=>{o({cmd:"up",id:A}),x.disabled=!0})}function _(){let w=e(),x=ap(w),A=(C,b)=>`<div class="line"><span>${C}</span><b>${b}</b></div>`;we("pageContent").innerHTML=`<details id="elementChart" ${f?"open":""}>
      <summary><span>\u0E18\u0E32\u0E15\u0E38\u0E2D\u0E32\u0E27\u0E38\u0E18 ${es(Ti(w))}</span><span>\u0E15\u0E32\u0E23\u0E32\u0E07\u0E18\u0E32\u0E15\u0E38</span></summary>
      <p>\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E18\u0E32\u0E15\u0E38\u0E42\u0E08\u0E21\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E41\u0E25\u0E30\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19 \u0E2A\u0E01\u0E34\u0E25\u0E42\u0E08\u0E21\u0E15\u0E35\u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E2A\u0E01\u0E34\u0E25\u0E40\u0E2D\u0E07</p>
      ${B2()}
      <p>\u0E41\u0E16\u0E27\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E42\u0E08\u0E21\u0E15\u0E35 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E04\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A \xB7 \xD72 \u0E2A\u0E2D\u0E07\u0E40\u0E17\u0E48\u0E32 \xB7 \xBD \u0E04\u0E23\u0E36\u0E48\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \xB7 \xD70 \u0E44\u0E23\u0E49\u0E1C\u0E25 \xB7 \u2013 \u0E1B\u0E01\u0E15\u0E34</p>
    </details><h3>Basic Stats</h3>
      <div class="statGrid">${A("HP",'<span id="life"></span>')}${A("SP",'<span id="mana"></span>')}${A("Skill Lv. "+w.skillLevel,w.skillExp+" / "+Ps(w.skillLevel))}${A("XP",w.xp+" / "+Dr(w.lv))}
      ${A("ATK",x.atk)}${A("DEF",x.def)}${A("SPD",x.speed+"%")}${A("Skill Points",w.sp)}</div>
      <h3>Stats Info</h3><p>\u0E04\u0E48\u0E32\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19\u0E23\u0E27\u0E21\u0E40\u0E25\u0E40\u0E27\u0E25\u0E41\u0E25\u0E30\u0E2A\u0E01\u0E34\u0E25 + \u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E08\u0E32\u0E01\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      ${Object.entries(Mc).map(([C,b])=>{let T={atk:x.atk,def:x.def,speed:x.speed,pulse:Zi(w,1),heal:Zi(w,2)}[C],R=qi(w,C);return A(b,T-R+" + "+R+" = "+T)}).join("")}`,we("elementChart").ontoggle=C=>{f=C.target.open},h()}function g(w){u.reset(),a=w,r.pose="idle",r.elevation=0,we("sectionTitle").textContent=O2[w],document.querySelectorAll("[data-tab]").forEach(x=>x.setAttribute("aria-pressed",Number(x.dataset.tab)===w)),we("mounts").hidden=w!==0,we("pageContent").className="tab"+w,we("readout").scrollTop=0,E()}let m=w=>[...w.gear,"/",w.sp,...w.ranks,w.lv,w.xp,w.stone,w.cores,w.kills,w.research,w.owned.length,w.job,w.ward,w.boost,...Object.values(w.stock),a===2?t.state.enemies.filter(x=>x.hp).length:0].join(":");function E(){c=m(e()),u.ring(),[u.render,_,d,p][a]()}function M(){we("owner")&&(h(),m(e())!==c&&E())}function y(w=0){we("panel").dataset.theme=Pe("tabletTheme",0),we("body").innerHTML=`
    ${Nr(!1)}${Nr(!0)}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet</h2>
      <nav>${F2.map((x,A)=>`<button data-tab="${A}">${Tm(x.toLowerCase())}${x}</button>`).join("")}</nav>
      <button id="sleep" aria-label="\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15">${be("close")}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${["Scandium","Yttrium"].map(x=>`<div title="${x}">${Tm(x.toLowerCase())}<span>${x}</span><b id="${x.toLowerCase()}"></b></div>`).join("")}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`,u.bind(),r.angle=0,r.studio=!0,o({cmd:"tablet",open:!0}),we("sleep").onclick=i,document.querySelectorAll("[data-tab]").forEach(x=>x.onclick=()=>g(Number(x.dataset.tab))),h(),g(w)}return{open:y,update:M}}var xt=n=>document.getElementById(n);function Em(n,t,e,i,s,r){let o=xt("panel"),a=xt("body"),c=n.options,f=ym(t,e,i),u=t.send,h="",l;function d(U=!1){l=Mm(U,t,e,_,p)}function p(){if(h!=="tablet"||matchMedia("(prefers-reduced-motion: reduce)").matches)return o.close();o.classList.contains("lowering")||(o.classList.add("lowering"),Promise.allSettled(o.getAnimations().map(U=>U.finished)).then(()=>o.close()))}o.oncancel=U=>{U.preventDefault(),p()};function _(U,v,S){a.onpointerdown=a.onpointermove=a.onpointerup=a.onpointercancel=a.onlostpointercapture=null,h=U,o.className=U,o.querySelector("h2").textContent=v,a.innerHTML=S,o.open||o.showModal(),window.dispatchEvent(new Event("stopmovement"))}xt("close").onclick=p,o.onclose=()=>{h==="tablet"&&u({cmd:"tablet",open:!1}),c.studio=!1,h="",l=null,a.innerHTML=""},o.onclick=U=>{let v=o.getBoundingClientRect();(U.clientX<v.left||U.clientX>v.right||U.clientY<v.top||U.clientY>v.bottom)&&p()};function g(){let U=e();if(U.stone>=Ct.quests[0].goal)u({cmd:"lab"});else{let v=t.state.nodes.filter(S=>S.time<=0).sort((S,P)=>Ht(S,U)-Ht(P,U))[0];v?u({cmd:"collect",id:v.id}):i("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}p()}let m=Am({view:n,client:t,self:e,close:p,navigate:g});function E(U){_("tablet","My Tablet",""),m.open(U)}let M=()=>E(0),y=M,w=()=>E(2),x=()=>E(3);function A(){let U=e().area;_("mapPanel",Ct.maps[U].name,`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>\u0E41\u0E15\u0E30\u0E1A\u0E19\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19 \u0E27\u0E07\u0E2A\u0E35\u0E1F\u0E49\u0E32\u0E04\u0E37\u0E2D\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E31\u0E1A\u0E10\u0E32\u0E19</p>
      <button class="main" id="home">\u0E01\u0E25\u0E31\u0E1A Gadolinium Base</button>`),xt("home").onclick=()=>{u({cmd:"home"}),p()},xt("largeMap").onclick=v=>{let S=v.target.getBoundingClientRect(),P=Math.min(S.width/760,S.height/880)*(U?760/34:10),N=(v.clientX-S.left-S.width/2)/P,B=(v.clientY-S.top-S.height/2)/P+(U?88:-13),D=fn[U],Z=Ht({x:N,z:B},D)<2.6?D:{x:N,z:B};u({cmd:"go",...Z}),n.markerAt(Z),p()}}function C(){let U=e(),v=(S,P)=>P.map((N,B)=>`<button class="swatch ${U[S]===B?"current":""}" data-field="${S}" data-choice="${B}" style="background:${N}" aria-label="${S} ${B+1}"></button>`).join("");xt("appearance").innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19"><button id="rename" class="main">\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D</button></div>
      <div class="line">\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08<div class="row">${v("suit",ji.map(S=>S[0]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E21<div class="row">${v("hairId",No.map(S=>S[1]))}</div></div>
      <div class="line">\u0E2A\u0E35\u0E1C\u0E34\u0E27<div class="row">${v("skin",Qi)}</div></div>
      ${[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",wr],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",Tr],["job","\u0E2D\u0E32\u0E0A\u0E35\u0E1E",Mr]].map(([S,P,N])=>`<div class="line picker"><label for="${S}">${P}</label><div>
        <button aria-label="${P}\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32" data-step="-1">${be("back")}</button>
        <select id="${S}">${N.map((B,D)=>'<option value="'+D+'" '+(D===U[S]?"selected":"")+">"+(S==="job"?"":String(D+1).padStart(2,"0")+" \xB7 ")+B+"</option>").join("")}</select>
        <button aria-label="${P}\u0E16\u0E31\u0E14\u0E44\u0E1B" data-step="1">${be("next")}</button></div></div>`).join("")}
      <button class="main hot" id="done">\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E39\u0E48\u0E40\u0E01\u0E21</button></div>`;for(let S of["haircut","faceId","job"]){let P=xt(S);P.onchange=()=>u(S==="job"?{cmd:S,id:+P.value}:{cmd:"look",[S]:+P.value});for(let N of P.parentNode.querySelectorAll("button"))N.onclick=()=>{P.selectedIndex=(P.selectedIndex+ +N.dataset.step+P.length)%P.length,P.onchange()}}xt("name").value=U.name,xt("rename").onclick=()=>{let S=xt("name").value.trim();Vo(S)?(u({cmd:"look",name:S}),xt("rename").textContent="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27"):(xt("name").setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),xt("name").reportValidity())},xt("name").oninput=()=>{xt("name").setCustomValidity(""),xt("rename").textContent="\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D"},xt("done").onclick=p,document.querySelectorAll(".swatch").forEach(S=>S.onclick=()=>{let{field:P,choice:N}=S.dataset;u({cmd:"look",[P]:Number(N)}),S.parentElement.querySelector(".current")?.classList.remove("current"),S.classList.add("current")})}function b(){let U=["\u0E21\u0E48\u0E27\u0E07\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E1F\u0E49\u0E32\u0E17\u0E30\u0E40\u0E25","\u0E40\u0E02\u0E35\u0E22\u0E27\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E0A\u0E21\u0E1E\u0E39\u0E01\u0E38\u0E2B\u0E25\u0E32\u0E1A","\u0E2A\u0E49\u0E21\u0E2D\u0E33\u0E1E\u0E31\u0E19","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E21\u0E48\u0E27\u0E07\u0E25\u0E32\u0E22\u0E08\u0E38\u0E14","\u0E40\u0E02\u0E35\u0E22\u0E27\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07"];_("prefs","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",`
      <nav class="choices">${["\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E1A\u0E31\u0E0D\u0E0A\u0E35"].map((B,D)=>'<button data-pref="'+D+'">'+B+"</button>").join("")}</nav>
      <section id="graphics" class="col">
      <label class="line">\u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E20\u0E32\u0E1E\u0E2D\u0E32\u0E01\u0E32\u0E28 <input id="weather" type="checkbox"></label>
      <div class="line"><b>\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E\u0E20\u0E32\u0E1E</b><select id="quality"><option value="high">\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14</option><option value="low">\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19</option></select></div>
      <div class="line"><b>\u0E23\u0E30\u0E22\u0E30\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="minus" aria-label="\u0E0B\u0E39\u0E21\u0E2D\u0E2D\u0E01"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16"/></svg></button><b id="zoom"></b><button class="sub" id="plus" aria-label="\u0E0B\u0E39\u0E21\u0E40\u0E02\u0E49\u0E32"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16M12 4v16"/></svg></button></div>
      <div class="line"><b>\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07</b><button class="sub" id="leftTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E0B\u0E49\u0E32\u0E22">${be("rotate")}</button><button class="sub" id="reset">\u0E23\u0E35\u0E40\u0E0B\u0E47\u0E15</button><button class="sub" id="rightTurn" aria-label="\u0E2B\u0E21\u0E38\u0E19\u0E02\u0E27\u0E32">${be("rotate")}</button></div>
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
      <details><summary>\u0E2A\u0E35 My Tablet</summary><div class="themes">${U.map((B,D)=>`<button data-theme="${D}" aria-pressed="${Pe("tabletTheme",0)===D}">${B}</button>`).join("")}</div></details>
      <p>\u0E01\u0E14 WASD \u0E2B\u0E23\u0E37\u0E2D\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E01\u0E14 Shift \u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07 \u0E1A\u0E19\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E17\u0E32\u0E07\u0E0B\u0E49\u0E32\u0E22 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E34\u0E48\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</p>
      <p>\u0E41\u0E15\u0E30\u0E2A\u0E34\u0E48\u0E07\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 Space \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E42\u0E08\u0E21\u0E15\u0E35\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 \u0E40\u0E14\u0E34\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 \u0E01\u0E14 1 \u0E43\u0E0A\u0E49 Nova Pulse \u0E41\u0E25\u0E30 2 \u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07 \u0E01\u0E14 X \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E01\u0E32\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E01\u0E47\u0E1A\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E17\u0E35\u0E48\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E35 \u0E14\u0E31\u0E1A\u0E40\u0E1A\u0E34\u0E25\u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E37\u0E19\u0E21\u0E38\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19 \u0E0B\u0E39\u0E21\u0E14\u0E49\u0E27\u0E22\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27\u0E1A\u0E19\u0E08\u0E2D\u0E2A\u0E31\u0E21\u0E1C\u0E31\u0E2A</p>
      <p>\u0E41\u0E15\u0E30\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E2B\u0E34\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E48\u0E07\u0E27\u0E34\u0E08\u0E31\u0E22 \u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14 C \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E17\u0E47\u0E1A\u0E40\u0E25\u0E47\u0E15\u0E41\u0E25\u0E30\u0E08\u0E31\u0E14\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C</p>
      <p>\u0E04\u0E25\u0E34\u0E01\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19\u0E04\u0E35\u0E22\u0E4C\u0E25\u0E31\u0E14 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E41\u0E01\u0E49\u0E44\u0E02 \u0E41\u0E16\u0E27\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E30\u0E21\u0E35\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E30\u0E43\u0E0A\u0E49\u0E41\u0E17\u0E19\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E34\u0E21 \u0E01\u0E14\u0E25\u0E39\u0E01\u0E28\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49\u0E15\u0E25\u0E2D\u0E14</p></section>`),C();let v=["general","graphics","sound","account"];function S(B){v.forEach((D,Z)=>xt(D).hidden=Z!==B);for(let D of a.querySelectorAll("[data-pref]"))D.setAttribute("aria-pressed",+D.dataset.pref===B)}for(let B of a.querySelectorAll("[data-pref]"))B.onclick=()=>S(+B.dataset.pref);S(0),xt("weather").checked=c.weather,xt("weather").onchange=B=>{c.weather=B.target.checked,Yn("weather",c.weather)};function P(){xt("audio").innerHTML=be(r.enabled?"audio":"mute")+" \u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E01\u0E21 <b>"+(r.enabled?"ON":"OFF")+"</b>",xt("audio").setAttribute("aria-pressed",r.enabled)}P(),xt("audio").onclick=()=>{r.enabled=!r.enabled,Yn("sound",r.enabled),P(),s(580,822)},xt("volume").value=r.volume*100,xt("volume").oninput=B=>{r.volume=+B.target.value/100,Yn("volume",r.volume)};for(let B of a.querySelectorAll("[data-theme]"))B.onclick=()=>{Yn("tabletTheme",+B.dataset.theme);for(let D of B.parentElement.children)D.setAttribute("aria-pressed",D===B)};xt("quality").value=c.quality,xt("quality").onchange=B=>{c.quality=B.target.value,n.resize(),Yn("quality",c.quality)},xt("leftTurn").onclick=()=>c.yaw-=Math.PI/4,xt("rightTurn").onclick=()=>c.yaw+=Math.PI/4;function N(B){c.zoomPercent=hc(B),xt("zoom").textContent=c.zoomPercent+"%"}N(c.zoomPercent),xt("reset").onclick=()=>{N(100),c.yaw=0},xt("minus").onclick=()=>N(c.zoomPercent-20),xt("plus").onclick=()=>N(c.zoomPercent+20)}let T={bag:y,skills:x,profile:M,quest:w,settings:b,radar:A};for(let[U,v]of Object.entries(T))xt(U).onclick=v;function R(){if(f.update(),!o.open)return;if(l)return l();let U=e();h==="tablet"&&m.update(),h==="mapPanel"&&Dc(xt("largeMap"),t.state,U,0,!0),h==="prefs"&&(xt("online").textContent=t.mode==="online"?t.state.players.length+" \u0E04\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27")}return{update:R,line:f.line,app:d}}var He=n=>document.getElementById(n),zu=[["haircut","\u0E17\u0E23\u0E07\u0E1C\u0E21",wr],["faceId","\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32",Tr],["hairId","\u0E2A\u0E35\u0E1C\u0E21",["\u0E21\u0E48\u0E27\u0E07","\u0E01\u0E23\u0E21\u0E17\u0E48\u0E32","\u0E2A\u0E49\u0E21"],No.map(n=>n[1])],["skin","\u0E2A\u0E35\u0E1C\u0E34\u0E27",["\u0E1E\u0E35\u0E0A","\u0E19\u0E49\u0E33\u0E1C\u0E36\u0E49\u0E07","\u0E19\u0E49\u0E33\u0E15\u0E32\u0E25\u0E40\u0E02\u0E49\u0E21","\u0E04\u0E23\u0E35\u0E21"],Qi],["suit","\u0E0A\u0E38\u0E14\u0E2A\u0E33\u0E23\u0E27\u0E08",["\u0E04\u0E23\u0E35\u0E21","\u0E1F\u0E49\u0E32","\u0E21\u0E48\u0E27\u0E07","\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07"],ji.map(([n,,t])=>"linear-gradient(135deg,"+n+" 65%,"+t+" 65%)")]],k2=n=>String(n).padStart(2,"0");function Cm(n,t){let e=He("dressForm"),i=He("model"),s=He("dressName"),r=He("enterGame"),o=t.preview,a={...o},c,f,u=!1,h={angle:.22,close:!1},l=[];for(let[g,m,E,M]of zu){let A=function(C,b){let T=document.createElement("button");return T.type="button",T.setAttribute("aria-label",C),T.title=C,T.onclick=b,x.append(T),T},y=document.createElement("div");y.setAttribute("role","group"),y.setAttribute("aria-label",m);let w=document.createElement("span");w.textContent=m;let x=document.createElement("div");if(y.append(w,x),He("dressOptions").append(y),M){x.className="dyes";let C=E.map((b,T)=>{let R=A(m+" "+b,()=>{a[g]=T,d()});return R.style.background=M[T],R});l.push(()=>C.forEach((b,T)=>b.setAttribute("aria-pressed",a[g]===T)))}else{x.className="cycle";let C=T=>{a[g]=(a[g]+T+E.length)%E.length,d()};A(m+"\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",()=>C(-1)).innerHTML=be("back");let b=document.createElement("select");b.setAttribute("aria-label",m),E.forEach((T,R)=>b.add(new Option(k2(R+1)+"  \xB7  "+T,R))),b.onchange=()=>{a[g]=+b.value},x.append(b),A(m+"\u0E16\u0E31\u0E14\u0E44\u0E1B",()=>C(1)).innerHTML=be("next"),l.push(()=>b.value=a[g])}}function d(){for(let g of l)g()}s.oninput=()=>{s.setCustomValidity(""),He("nameLength").textContent=s.value.length+"/14"};function p(g){h.close=g,h.angle=g?0:.22,i.parentElement.classList.toggle("closeup",g),He("detail").setAttribute("aria-pressed",g),He("detail").innerHTML=g?"\u0E14\u0E39\u0E40\u0E15\u0E47\u0E21\u0E15\u0E31\u0E27":be("inspect")+" \u0E14\u0E39\u0E43\u0E1A\u0E2B\u0E19\u0E49\u0E32"}function _(){a={...o},s.value=o.name,s.oninput(),p(!1),d()}return He("restore").onclick=_,He("shuffle").onclick=()=>{for(let[g,,m]of zu)a[g]=Math.floor(Math.random()*m.length);d()},He("turnLeft").onclick=()=>h.angle-=Math.PI/4,He("turnRight").onclick=()=>h.angle+=Math.PI/4,He("detail").onclick=()=>p(!h.close),i.onpointerdown=g=>{!g.isPrimary||g.button!==0||(i.setPointerCapture(g.pointerId),c={id:g.pointerId,x:g.clientX,angle:h.angle})},i.onpointermove=g=>{c?.id===g.pointerId&&(h.angle=c.angle+(g.clientX-c.x)*Math.PI*2/i.clientWidth)},i.onlostpointercapture=()=>{c=null},e.onsubmit=g=>{if(g.preventDefault(),u||t.mode==="reconnecting")return;let m=s.value.trim();if(!Vo(m)){s.setCustomValidity("\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 \u0E2B\u0E23\u0E37\u0E2D _ \u0E08\u0E33\u0E19\u0E27\u0E19 2 \u0E16\u0E36\u0E07 14 \u0E15\u0E31\u0E27"),s.reportValidity();return}u=!0,e.inert=!0,r.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026";let E={name:m};for(let[M]of zu)E[M]=a[M];t.enter(E)},_(),He("load").hidden=!0,He("wardrobe").hidden=!1,g=>{if(f!==t.mode){f=t.mode;let y=He("dressMode");y.textContent={online:"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",solo:"\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27",reconnecting:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026",entering:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u2026"}[f],y.dataset.mode=f,r.disabled=f==="reconnecting"||u}if(o!==t.preview){let y=JSON.stringify(o)!==JSON.stringify(t.preview);o=t.preview,y&&_()}let m=Math.min(2,devicePixelRatio),E=Math.round(i.clientWidth*m),M=Math.round(i.clientHeight*m);!E||!M||((i.width!==E||i.height!==M)&&(i.width=E,i.height=M),n.dress(a,g,He("avatar"),i,h))}}nm();var Ee;try{Ee=tm(xt("game"))}catch(n){throw xt("load").textContent="\u0E40\u0E1B\u0E34\u0E14\u0E09\u0E32\u0E01 3D \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E42\u0E1B\u0E23\u0E14\u0E43\u0E0A\u0E49\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A WebGL 2",n}var Oe=Ee.options;Oe.weather=Pe("weather",!0);Oe.quality=Pe("quality",Oe.quality);Ee.resize();var Fm=matchMedia("(pointer:coarse)").matches||innerWidth<740,Ii,zc={enabled:Pe("sound",!0),volume:Pe("volume",1)};function Ci(n,t=n,e=.137,i=.063){if(!zc.enabled||!zc.volume||!Ii)return;i*=zc.volume;let s=Ii.createOscillator(),r=Ii.createGain(),o=Ii.currentTime;s.type="sine",s.frequency.setValueAtTime(n,o),s.frequency.exponentialRampToValueAtTime(t,o+e),r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(i,o+.011),r.gain.exponentialRampToValueAtTime(.001,o+e),s.connect(r).connect(Ii.destination),s.start(),s.stop(o+e)}function Om(){!Ii&&window.AudioContext&&(Ii=new AudioContext),Ii?.state==="suspended"&&Ii.resume()}addEventListener("pointerdown",n=>{Om(),n.target.closest("button")&&Ci(480,760,.096,.036)});var oe=fm(z2),Go,Pi=oe.send,pn=()=>oe.state?.players.find(n=>n.id===oe.id),Gr=Em(Ee,oe,pn,Wr,Ci,zc),Bm=vm(pn,Pi,()=>Gr.app()),Ri=null,Vc=!1,Rm="",Im=0,Wo=new Map;function Wr(n){let t=document.createElement("div");t.className="notice",t.textContent=n,xt("notices").appendChild(t),xt("notices").childElementCount>3&&xt("notices").firstChild.remove(),setTimeout(()=>t.remove(),2500)}function kr(n,t,e,i,s,r){let o=Wo.get(n);o||(o=document.createElement("div"),o.className="label "+t,xt("labels").appendChild(o),Wo.set(n,o)),o.dataset.text!==e&&(o.textContent=e,o.dataset.text=e);let a=Ee.place(i,r,s);return o.style.transform="translate("+Math.round(a.x)+"px,"+Math.round(a.y)+"px) translate(-50%,-100%)",o.hidden=!1,o}function z2(n){if(n.kind==="chat"){Gr.line(n);return}if(!(n.id!==oe.id&&n.kind!=="damage"&&n.kind!=="pulse")&&(["xp","skillxp","level","loot","info"].includes(n.kind)&&Gr.line(n),n.kind!=="skillxp"&&(Ee.effect(n),n.kind!=="defeat")))if(["xp","damage","hurt","heal","immune"].includes(n.kind)){let t=Symbol(),e=kr(t,"gain "+n.kind,n.text,n.x,n.kind==="damage"?1.82:n.kind==="xp"?3.63:3,n.z);(n.kind==="damage"||n.kind==="hurt")&&em(e,n),setTimeout(()=>{Wo.delete(t),e.remove()},950),n.kind==="damage"&&Ci(234,57,.158,.114),n.kind==="hurt"&&Ci(166,85),n.kind==="heal"&&Ci(315,977,.39)}else n.kind==="pulse"?Ci(877,155,.393):(Wr(n.text),(n.kind==="level"||n.kind==="loot")&&(Ci(661,674),setTimeout(()=>Ci(891,948,.2),127),n.kind==="level"&&setTimeout(()=>Ci(1347,1350,.4),266)))}function V2(n){if(n.dead||n.mining!=null)return null;if(n.sit)return{cmd:"tentApp",text:"\u0E41\u0E15\u0E48\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C"};if(!n.area){let i,s=2.1;for(let r of oe.state.ground??[]){if(r.owner!=null&&r.owner!==n.id)continue;let o=Ht(n,r);o<s&&(i=r,s=o)}if(i)return{cmd:"pickup",id:i.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07"}}let t=fn[n.area];if(Ht(n,t)<5)return{cmd:"go",x:t.x,z:t.z,text:"\u0E44\u0E1B "+Ct.maps[1-n.area].name};let e=oe.state.nodes.find(i=>!i.time&&Ht(i,n)<2.07);return e?{cmd:"collect",id:e.id,text:"\u0E40\u0E01\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:Ht(n,he)<2.37&&n.stone>=Ct.quests[0].goal?{cmd:"lab",text:"\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07"}:null}xt("action").onclick=()=>{Ri?.cmd==="tentApp"?Gr.app(!0):Ri&&Pi(Ri)};function km(n,t){!pn()||pn().dead||(Pi(n===2?{cmd:"heal"}:{cmd:"attack",id:t,skill:n}),n!==2&&Wn(pn())&&Wr("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"))}xt("sit").onclick=()=>Pi({cmd:"sit"});var si=xt("game"),Pm=pm(si),Zn=null,nn=null,zr=null,ns=null;function zm(n,t){if(pn()?.area)return null;let e=null,i=1/0,s=(r,o,a)=>{if(r.hp===0||r.time>0)return;let c=Ee.place(r.x,r.z,o),f=Ee.place(r.x,r.z,0),u=Math.max(Fm?24:12,Math.abs(f.y-c.y)*a),h=Math.hypot((c.x-n)*1.19,c.y-t)/u;h<=1&&h<i&&(i=h,e=r)};for(let r of oe.state.enemies)s(r,r.elite?1.12:.828,1.22);for(let r of oe.state.nodes)s(r,.71,1.17);return s(he,1,.78),e}var ii=new Map,Lm;function Hu(n){Oe.zoomPercent=hc(n);let t=xt("zoomBadge");t.textContent="\u0E0B\u0E39\u0E21 "+Oe.zoomPercent+"%",t.hidden=!1,clearTimeout(Lm),Lm=setTimeout(()=>t.hidden=!0,1200)}var Hr,Vm=()=>{let[n,t]=ii.values();return Math.hypot(n.x-t.x,n.y-t.y)};si.oncontextmenu=n=>n.preventDefault();si.onpointerdown=n=>{if(n.pointerType==="touch"&&(ii.set(n.pointerId,{x:n.clientX,y:n.clientY}),ii.size>=2)){Zn=null,Hr={size:Math.max(Vm(),8),zoom:Oe.zoomPercent};return}n.button===2?(Zn=null,nn={x:n.clientX,y:n.clientY,yaw:Oe.yaw,moved:!1},si.setPointerCapture(n.pointerId)):n.button===0&&pn()&&(n.pointerType==="mouse"?(Zn=null,Hm(n.clientX,n.clientY)):Zn=[n.clientX,n.clientY])};si.onpointermove=n=>{if(ii.has(n.pointerId)&&ii.set(n.pointerId,{x:n.clientX,y:n.clientY}),Hr&&ii.size>=2){let t=Hr.zoom*Vm()/Hr.size;Math.abs(t-Oe.zoomPercent)>=20/2+2&&Hu(t)}nn&&(Math.hypot(n.clientX-nn.x,n.clientY-nn.y)>5&&(nn.moved=!0),nn.moved&&(Oe.yaw=nn.yaw-(n.clientX-nn.x)*.008)),n.pointerType==="mouse"&&(zr={x:n.clientX,y:n.clientY})};si.onpointerleave=()=>{zr=null};si.onlostpointercapture=si.onpointercancel=n=>{ii.delete(n.pointerId),ii.size<2&&(Hr=null),nn=null,Zn=null};si.onpointerup=n=>{if(ii.delete(n.pointerId),ii.size<2&&(Hr=null),nn||n.button!==0){let i=n.clientX,s=n.clientY;nn&&!nn.moved&&n.button===2?pn()?.sit&&Ee.onTent(oe.id,i,s)?(ns=null,Gr.app(!0)):ns&&n.timeStamp-ns.at<420&&Math.hypot(i-ns.x,s-ns.y)<12?(Oe.yaw=0,Hu(100),ns=null):ns={x:i,y:s,at:n.timeStamp}:ns=null,nn=null,Zn=null;return}if(!Zn||!pn())return;let t=n.clientX,e=n.clientY;if(Math.hypot(Zn[0]-t,Zn[1]-e)>20){Zn=null;return}Zn=null,Hm(t,e)};function Hm(n,t){Xr.size&&Hc();let e=fn[pn().area],i=Ee.place(e.x,e.z,1.35),s=Ee.place(e.x,e.z),r=Math.hypot(i.x-n,i.y-t)<Math.abs(s.y-i.y)*1.2?e:Ee.unproject(n,t),o=zm(n,t);o?o===he?pn().stone<Ct.quests[0].goal?xt("quest").click():Pi({cmd:"lab"}):o.hp?km(0,o.id):Pi({cmd:"collect",id:o.id}):(Pi({cmd:"go",x:r.x,z:r.z}),Ee.markerAt(r))}si.onwheel=n=>{n.deltaY&&Hu(Oe.zoomPercent-Math.sign(n.deltaY)*20)};var Xr=new Set,H2=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"],is=xt("pad"),Vr=null,Dm="",Vu=0;function Xo(n=!1){let t=(f,u)=>Xr.has(f)||Xr.has(u)?1:0,e=Vr?.x??t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),i=Vr?.z??t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),s=Vr?.run??!!t("ShiftLeft","ShiftRight"),r=e*Math.cos(Oe.yaw)+i*Math.sin(Oe.yaw),o=i*Math.cos(Oe.yaw)-e*Math.sin(Oe.yaw),a={cmd:"move",x:r,z:o,run:s},c=r||o?JSON.stringify(a):"";c===Dm&&(!c||performance.now()-Vu<186)||!n&&Vr&&performance.now()-Vu<47||(Dm=c,Vu=performance.now(),Pi(a))}function Hc(){Xr.clear(),Vr=null,is.firstElementChild.style.transform="",Xo(!0)}function Gm(n){let t=is.getBoundingClientRect(),e=t.width*.364,i=(n.clientX-t.left-t.width/2)/e,s=(n.clientY-t.top-t.height/2)/e,r=Math.hypot(i,s),o=Math.max(1,r);Vr={x:i/o,z:s/o,run:r>.76},is.firstElementChild.style.transform="translate("+i/o*e+"px,"+s/o*e+"px)",Xo()}is.onpointerdown=n=>{is.setPointerCapture(n.pointerId),Gm(n)};is.onpointermove=n=>{is.hasPointerCapture(n.pointerId)&&Gm(n)};is.onlostpointercapture=Hc;addEventListener("blur",Hc);addEventListener("stopmovement",Hc);addEventListener("keydown",n=>{if(!pn()||xt("panel").open||n.target.closest("input,select,textarea")||n.ctrlKey||n.altKey||n.metaKey)return;if(Om(),Bm.press(n)){n.preventDefault();return}if(H2.includes(n.code)){n.preventDefault(),Xr.add(n.code),Xo();return}if(n.repeat)return;if(n.code==="Space"){n.preventDefault(),km(0,pn().selected??void 0);return}if(n.code==="Escape"&&!xt("chatBox").hidden){xt("chat").click();return}let t={KeyX:"sit",KeyB:"bag",KeyK:"skills",KeyM:"radar",KeyC:"profile",Enter:"chat",Escape:"settings",KeyF:"action"}[n.code];t&&(n.preventDefault(),xt(t).click())});addEventListener("keyup",n=>{Xr.delete(n.code)&&Xo()});var Te=(n,t)=>{xt(n).textContent!==t&&(xt(n).textContent=t)},kc=!1;function G2(n){if(Vc||(xt("load").hidden=!0,xt("hud").hidden=!1,xt("tip").innerHTML=Fm?"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E08\u0E2D\u0E22\u0E0B\u0E49\u0E32\u0E22":"<kbd>W A S D</kbd> \u0E40\u0E14\u0E34\u0E19 &nbsp; <kbd>Shift</kbd> \u0E27\u0E34\u0E48\u0E07 &nbsp; \xB7 &nbsp; \u0E04\u0E25\u0E34\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E19\u0E31\u0E49\u0E19",Vc=!0,Im=performance.now()),Rm!==oe.mode&&(oe.mode==="reconnecting"&&Wr("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48\u2026"),oe.mode==="solo"&&location.protocol!=="file:"&&Wr("\u0E42\u0E2B\u0E21\u0E14\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27"),Rm=oe.mode),xt("tip").style.opacity=n.walk>.25||n.sit||performance.now()-Im>17e3?0:1,Te("playerName",n.name),Te("jobName",Mr[n.job]),Bm.update(n),(zr||nn)&&!xt("panel").open){let r=zr&&zm(zr.x,zr.y);Pm(nn?"rotate":r?.hp?"enemy":r&&r!==he?"loot":"hand",performance.now())}else Pm("hand",0);Te("lv","Base Lv. "+n.lv),Te("skillLevel","Skill Lv. "+n.skillLevel),Te("hp",Math.ceil(n.hp)+" / "+Ln(n.lv)),Te("energy",Math.floor(n.energy)+" / "+Pn(n.lv)),Te("buffs",[n.ward?"DEF +"+n.ward+" \u2022 "+Math.ceil(n.wardTime)+"s":"",n.boost?"ATK +"+n.boost+" \u2022 "+Math.ceil(n.boostTime)+"s":""].filter(Boolean).join("   ")),xt("buffs").hidden=!(n.ward||n.boost);for(let[r,o,a]of[["hp",n.hp,Ln(n.lv)],["energy",n.energy,Pn(n.lv)],["xp",n.xp,Dr(n.lv)],["skillExp",n.skillExp,Ps(n.skillLevel)]]){let c=100*o/a,f=xt(r);f.parentElement.querySelector("i").style.width=c+"%",r==="xp"||r==="skillExp"?Te(r,c.toFixed(2).padStart(5,"0")+"%"):f.parentElement.style.setProperty("--shade",Math.max(0,1-c/65))}let t=oe.state.sky,e=oe.state.enemies[n.selected];if(xt("target").hidden=!e?.hp,e?.hp){let r=Ct.monsters[e.type];Te("monsterName",(e.elite?"\u2605 ":"")+r.name+" \u2022 Lv. "+e.level);let o=$n[e.element]??$n.neutral,a=ts(Ti(n),e.element);Te("monsterElement",o.name),xt("monsterElement").style.setProperty("--element",o.color),Te("matchup","\u0E15\u0E35\u0E1B\u0E01\u0E15\u0E34 "+a*100+"%"),xt("matchup").dataset.factor=a,Te("monsterHP",e.hp+" / "+e.max),Te("affinity",(r.nocturnal?"\u263E":"\u2600")+(Rc(r,t)?" ATK +10%":" ATK \u221210%")),xt("target").querySelector("i").style.width=e.hp/e.max*100+"%"}let i={rain:"\u0E1D\u0E19\u0E40\u0E1A\u0E32",wind:"\u0E25\u0E21\u0E41\u0E23\u0E07",snow:"\u0E2B\u0E34\u0E21\u0E30",clear:"\u0E42\u0E1B\u0E23\u0E48\u0E07"};if(Te("sky",(t.night?"\u263E \u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":"\u2600 \u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19")+"  "+Math.floor(t.remaining/60)+":"+String(t.remaining%60).padStart(2,"0")+"  \u2022  "+i[t.weather]),Te("qtitle",Ct.quests[0].name),Te("qcount",Math.min(n.stone,Ct.quests[0].goal)+"/"+Ct.quests[0].goal),Te("qdesc",n.stone<Ct.quests[0].goal?Ct.quests[0].objective:"\u0E2A\u0E48\u0E07\u0E2B\u0E34\u0E19\u0E17\u0E35\u0E48\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E27\u0E34\u0E08\u0E31\u0E22"),Te("location",Ct.maps[n.area].name),xt("location").dataset.zone=Wn(n)?"base":"wild",xt("sp").hidden=n.sp===0,Te("sp",String(n.sp)),n.sit!==kc&&(kc=n.sit,xt("sit").setAttribute("aria-label",kc?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C":"\u0E01\u0E32\u0E07\u0E40\u0E15\u0E47\u0E19\u0E17\u0E4C\u0E1E\u0E31\u0E01\u0E1F\u0E37\u0E49\u0E19"),xt("sit").innerHTML=be(kc?"stand":"sit")+"<kbd>X</kbd>"),Ri=V2(n),xt("action").hidden=!Ri,Ri&&xt("action").dataset.label!==Ri.text){xt("action").dataset.label=Ri.text;let r=document.createElement("kbd");r.textContent="F",xt("action").replaceChildren(r,Ri.text)}xt("respawn").hidden=!n.dead,n.dead&&Te("respawn","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E01\u0E25\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E43\u0E19 "+Math.ceil(n.dead)+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35"),Dc(xt("minimap"),oe.state,n,Oe.yaw);let s=xt("minimap").offsetWidth*.48;xt("north").style.transform="translate("+Math.sin(Oe.yaw)*s+"px,"+(1-Math.cos(Oe.yaw))*s+"px)",Gr.update()}function W2(n,t,e){let i="drop"+n.id,s=kr(i,"pile","",n.x,.05,n.z),r=s.firstElementChild;r||(r=document.createElement("button"),r.innerHTML="<small></small><span>"+n.items.map(({item:h,count:l})=>"<i>"+Ur(h)+(l>1?"<b>\xD7"+l+"</b>":"")+"</i>").join("")+"</span>",r.title=n.items.map(({item:h,count:l})=>Ct.items[h].name+" \xD7 "+l).join(" \u2022 "),r.onclick=()=>{r.dataset.state==="locked"?Wr("\u0E2A\u0E07\u0E27\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E17\u0E33\u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 \u2022 "+r.firstChild.textContent):Pi({cmd:"pickup",id:n.id})},s.appendChild(r));let o=Ee.place(n.x,n.z,.05),a=e.filter(h=>o.y>=h.top&&o.y<=h.bottom),c=h=>a.every(l=>Math.abs(h-l.x)>=l.gap),f=o.x;c(f)||(f=a.flatMap(l=>[l.x-l.gap-1,l.x+l.gap+1]).filter(l=>l>=42&&l<=innerWidth-42&&c(l)).sort((l,d)=>Math.abs(l-o.x)-Math.abs(d-o.x))[0]??f),e.push({x:f,top:o.y-58,bottom:o.y+58,gap:82}),s.style.translate=Math.round(f-o.x)+"px";let u=n.owner==null?"public":n.owner===t.id?"mine":"locked";if(r.dataset.state!==u||r.dataset.seconds!==String(n.seconds)){r.dataset.state=u,r.dataset.seconds=n.seconds;let h=u==="public"?n.seconds:n.seconds-Lr+Pc,l=u==="locked"?"\u0E23\u0E2D":u==="mine"?"\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32":"\u0E17\u0E38\u0E01\u0E04\u0E19";r.firstChild.textContent=l+" \xB7 "+h+" \u0E27\u0E34",r.setAttribute("aria-label",r.title+" \u2022 "+l+" "+h+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35")}return i}function X2(n){let t=new Set;if(xt("gather").hidden=n.mining==null,n.mining!=null){let i=oe.state.nodes[n.mining];xt("gatherBar").value=1-n.action/i.duration,Te("gatherTime",(Math.ceil(n.action*10)/10).toFixed(1)+" \u0E27\u0E34")}if(!n.area&&oe.state.ground?.length){let{x:i,y:s,z:r}=Ee.actors.get(n.id).group.position,o=Ee.place(i,r,s),a=Ee.place(i,r,s+2.65).y,c=[{x:o.x,top:a,bottom:o.y+52,gap:Math.min(79,38+(o.y-a)*.2)}];for(let f of oe.state.ground)Ht(n,f)<16&&t.add(W2(f,n,c))}let e=fn[n.area];Ht(n,e)<12&&Ht(n,e)>5&&(kr("gate","portal","\u2726 "+Ct.maps[1-n.area].name,e.x,3.23,e.z),t.add("gate"));for(let[i,s]of Ee.actors){let r=oe.state.players.find(f=>f.id===i);if(!r||r.dead||!s.group.visible)continue;let{x:o,y:a,z:c}=s.group.position;kr("p"+i,i===oe.id?"mine":"other",r.name,o,a+(r.sit?3.03:2.89),c),t.add("p"+i)}for(let i of oe.state.enemies){if(!i.hp||Ht(n,i)>(i.elite?8:5.4))continue;let s=kr("e"+i.id,i.elite?"enemy elite":"enemy",(i.elite?"\u2605 Elite ":"")+Ct.monsters[i.type].name+"  Lv. "+i.level,i.x,2.07+i.elite*.69,i.z);s.firstElementChild||(s.appendChild(document.createElement("i")),s.style.setProperty("--element",($n[i.element]??$n.neutral).color)),s.style.setProperty("--pc",i.hp/i.max*100+"%"),t.add("e"+i.id)}for(let i of oe.state.nodes){if(i.time||Ht(n,i)>11)continue;let s=kr("n"+i.id,"stone","",i.x,1.48,i.z);s.firstElementChild||(s.innerHTML="<em>\u2726</em>"),t.add("n"+i.id)}for(let[i,s]of Wo)typeof i=="string"&&!t.has(i)&&(s.remove(),Wo.delete(i))}var Um=performance.now(),Nm=0;function Wm(n){let t=Math.max(0,Math.min(.16,(n-Um)/1e3));Um=n,oe.tick(t);let e=pn();!Vc&&!e&&oe.preview&&(Go??(Go=Cm(Ee,oe)),Go(t)),e&&(Go&&(xt("wardrobe").remove(),Go=null),Xo(),Ee.draw(oe.state,oe.id,t,xt("avatar"),xt("studio")),(n-Nm>=62||!Vc)&&(G2(e),Nm=n),X2(e)),requestAnimationFrame(Wm)}requestAnimationFrame(Wm);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
